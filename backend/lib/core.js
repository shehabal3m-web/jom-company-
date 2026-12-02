/**
 * JOM API core — shared by the local server (backend/server.js) and the
 * Vercel function (api/handler.js). All state lives in the store
 * (SQLite locally, Upstash Redis on Vercel) so it works across instances.
 */

"use strict";

const crypto = require("node:crypto");
const { getStore } = require("./store");

const ON_VERCEL = Boolean(process.env.VERCEL);
const TRUST_PROXY = ON_VERCEL || process.env.TRUST_PROXY === "1";
const COOKIE_SECURE = process.env.COOKIE_SECURE === "1";
const VISITOR_BASELINE = Number(process.env.VISITOR_BASELINE ?? 14820) || 0;

const SESSION_TTL_MS = 15 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 5;
const LOCK_MINUTES = [2, 10, 30, 60];
const PBKDF2_ITERATIONS = 100000;
const MAX_BODY_BYTES = 16 * 1024;
const SESSION_COOKIE = "jom_admin_session";

// Default credentials = the same PBKDF2 digests the dashboard already used,
// so the existing admin username/password keep working.
// Override with ADMIN_USERNAME / ADMIN_PASSWORD environment variables.
const DEFAULT_CREDENTIALS = {
  saltUser: "19d048ea4a206ebe0453570bc2262a18",
  hashUser: "6733059fa42c30fc9dac9cd98afa3b98600ea55be9e77a4bb9a8f8307219d802",
  saltPass: "6e64a0ab03aa7b2a30d05adf860b08df",
  hashPass: "71aec88e8541cd5438757ef3d53581118238d5eaf9d6ae0f5181067f4df2bfca"
};

/* --------------------------------------------------------------------------
   HELPERS
   -------------------------------------------------------------------------- */
function safeEqual(a, b) {
  const ba = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  if (ba.length !== bb.length) {
    crypto.timingSafeEqual(ba, ba);
    return false;
  }
  return crypto.timingSafeEqual(ba, bb);
}

function sanitizeText(str, maxLen) {
  return String(str ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

function pbkdf2Hex(value, saltHex) {
  return new Promise((resolve, reject) => {
    crypto.pbkdf2(value, Buffer.from(saltHex, "hex"), PBKDF2_ITERATIONS, 32, "sha256", (err, key) => {
      if (err) reject(err); else resolve(key.toString("hex"));
    });
  });
}

function clientIp(req) {
  if (TRUST_PROXY) {
    const fwd = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
    if (fwd) return fwd;
  }
  return (req.socket && req.socket.remoteAddress) || "unknown";
}

function parseCookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || "").split(";")) {
    const idx = part.indexOf("=");
    if (idx > 0) {
      try { out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim()); } catch {}
    }
  }
  return out;
}

function sendJson(res, status, data, extraHeaders = {}) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders
  });
  res.end(JSON.stringify(data));
}

function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}

function readJsonBody(req) {
  const type = String(req.headers["content-type"] || "");
  if (!type.includes("application/json")) {
    return Promise.reject(httpError(415, "unsupported_media_type"));
  }
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", chunk => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(httpError(413, "payload_too_large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const text = Buffer.concat(chunks).toString("utf8");
        const parsed = text ? JSON.parse(text) : {};
        resolve(parsed && typeof parsed === "object" ? parsed : {});
      } catch {
        reject(httpError(400, "invalid_json"));
      }
    });
    req.on("error", reject);
  });
}

// Reject cross-site state-changing requests (in addition to SameSite=Strict cookies)
function sameOriginOk(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function sessionCookie(req, token, maxAgeSec) {
  const secure = COOKIE_SECURE || String(req.headers["x-forwarded-proto"] || "") === "https";
  return `${SESSION_COOKIE}=${token}; Path=/api; HttpOnly; SameSite=Strict; Max-Age=${maxAgeSec}${secure ? "; Secure" : ""}`;
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function newSuggestionId() {
  return "SUG-" + crypto.randomBytes(4).toString("hex").toUpperCase();
}

/* --------------------------------------------------------------------------
   CREDENTIALS & SIGNING
   -------------------------------------------------------------------------- */
let credentialsPromise = null;

function getCredentials() {
  if (!credentialsPromise) {
    credentialsPromise = (async () => {
      const u = process.env.ADMIN_USERNAME;
      const p = process.env.ADMIN_PASSWORD;
      if (!u || !p) return DEFAULT_CREDENTIALS;
      const saltUser = crypto.randomBytes(16).toString("hex");
      const saltPass = crypto.randomBytes(16).toString("hex");
      return {
        saltUser,
        saltPass,
        hashUser: await pbkdf2Hex(u, saltUser),
        hashPass: await pbkdf2Hex(p, saltPass)
      };
    })();
  }
  return credentialsPromise;
}

async function verifyCredentials(username, password) {
  const c = await getCredentials();
  const [u, p] = await Promise.all([pbkdf2Hex(username, c.saltUser), pbkdf2Hex(password, c.saltPass)]);
  const userOk = safeEqual(u, c.hashUser);
  const passOk = safeEqual(p, c.hashPass);
  return userOk && passOk;
}

async function signSuggestion(store, row) {
  const secret = await store.getSecret();
  return crypto.createHmac("sha256", secret)
    .update(`${row.id}|${row.name}|${row.message}|${row.createdAt}`)
    .digest("hex");
}

async function ipHash(store, ip) {
  const secret = await store.getSecret();
  return crypto.createHmac("sha256", secret).update(ip).digest("hex").slice(0, 16);
}

async function publicSuggestion(store, row) {
  const expected = await signSuggestion(store, row);
  return {
    id: row.id,
    name: row.name,
    message: row.message,
    lang: row.lang,
    createdAt: row.createdAt,
    status: row.status,
    starred: Boolean(row.starred),
    verified: safeEqual(row.sig, expected)
  };
}

/* --------------------------------------------------------------------------
   SESSIONS, RATE LIMITS & LOCKOUT
   -------------------------------------------------------------------------- */
async function getSession(store, req) {
  const token = parseCookies(req)[SESSION_COOKIE];
  if (!token) return null;
  const key = hashToken(token);
  const ok = await store.touchSession(key, SESSION_TTL_MS);
  return ok ? { key } : null;
}

async function requireAdmin(store, req, res) {
  const s = await getSession(store, req);
  if (!s) {
    sendJson(res, 401, { error: "unauthorized" });
    return null;
  }
  return s;
}

async function checkSuggestionRate(store, ip) {
  const now = Date.now();
  const recent = (await store.getRate(ip)).filter(t => now - t < 3600000);
  const last = recent[recent.length - 1] || 0;
  if (now - last < 8000) return { ok: false, error: "cooldown", waitSec: Math.ceil((8000 - (now - last)) / 1000) };
  if (recent.length >= 30) return { ok: false, error: "hourly_limit", waitSec: 60 };
  recent.push(now);
  await store.setRate(ip, recent);
  return { ok: true };
}

async function visitorStats(store) {
  const { total, today } = await store.getVisits(todayStr());
  return { total: total + VISITOR_BASELINE, today };
}

/* --------------------------------------------------------------------------
   SYSTEM STATISTICS (admin)
   -------------------------------------------------------------------------- */
const STATS_DAYS = 30;

function lastDays(n) {
  const out = [];
  const now = Date.now();
  for (let i = n - 1; i >= 0; i--) out.push(new Date(now - i * 86400000).toISOString().slice(0, 10));
  return out;
}

function countBy(items, keyFn) {
  const out = {};
  items.forEach(it => {
    const k = keyFn(it);
    out[k] = (out[k] || 0) + 1;
  });
  return out;
}

async function systemStats(store) {
  await ensurePlacesSeeded(store);
  const days = lastDays(STATS_DAYS);
  const [visitCounts, visitors, suggestions, places, auditLog] = await Promise.all([
    store.getVisitsByDays(days),
    visitorStats(store),
    store.listSuggestions(),
    store.listPlaces(),
    store.listAudit(1000)
  ]);

  const sugPerDay = countBy(suggestions, s => String(s.createdAt).slice(0, 10));
  const weekAgo = Date.now() - 7 * 86400000;
  const recentAudit = auditLog.filter(e => Date.parse(e.at) >= weekAgo);
  const isLogin = e => e.level === "ok" && e.message.includes("تسجيل دخول");
  const isLockout = e => e.level === "warn" && e.message.includes("قفل بوابة الدخول");

  return {
    generatedAt: new Date().toISOString(),
    visitors: {
      ...visitors,
      last7: visitCounts.slice(-7).reduce((a, b) => a + b, 0),
      last30: visitCounts.reduce((a, b) => a + b, 0),
      daily: days.map((day, i) => ({ day, count: visitCounts[i] }))
    },
    suggestions: {
      total: suggestions.length,
      new: suggestions.filter(s => s.status === "new").length,
      reviewed: suggestions.filter(s => s.status === "reviewed").length,
      starred: suggestions.filter(s => s.starred).length,
      byLang: countBy(suggestions, s => s.lang || "ar"),
      daily: days.map(day => ({ day, count: sugPerDay[day] || 0 }))
    },
    places: {
      total: places.length,
      published: places.filter(p => p.published).length,
      hidden: places.filter(p => !p.published).length,
      builtIn: places.filter(p => p.builtIn).length,
      custom: places.filter(p => !p.builtIn).length,
      onMap: places.filter(p => p.published && p.showOnMap).length,
      inLandmarks: places.filter(p => p.published && p.showInLandmarks).length,
      byCategory: countBy(places, p => p.category),
      byGovernorate: countBy(places, p => p.governorate)
    },
    security: {
      logins7: recentAudit.filter(isLogin).length,
      failed7: recentAudit.filter(e => e.level === "fail").length,
      lockouts7: recentAudit.filter(isLockout).length,
      events7: recentAudit.length
    }
  };
}

/* --------------------------------------------------------------------------
   PLACES (admin-managed locations shown on the map / landmarks section)
   -------------------------------------------------------------------------- */
const PLACE_CATEGORIES = ["wadis", "mountains", "caves", "heritage", "souqs", "agriculture", "desert", "coast"];
const LANDMARK_CATEGORIES = ["wadis", "caves", "souqs", "agriculture"];
const GOVERNORATES = ["muscat", "dhofar", "wusta", "dakhiliyah", "sharqiyah", "batinah", "dhahirah", "buraimi", "musandam"];
const MAX_PLACES = 1000;

function bilingual(v, maxLen) {
  const o = v && typeof v === "object" ? v : {};
  return { ar: sanitizeText(o.ar, maxLen), en: sanitizeText(o.en, maxLen) };
}

// Sort: built-in places keep their original order, then admin-added ones by creation time
function placeSortKey(p) {
  return [Number.isFinite(p.order) ? p.order : 1e9, String(p.createdAt || "")];
}
function comparePlaces(a, b) {
  const [oa, ca] = placeSortKey(a);
  const [ob, cb] = placeSortKey(b);
  return oa - ob || ca.localeCompare(cb);
}

/* ---- One-time import of the places that used to be hard-coded in js/data.js ---- */
let seedPromise = null;

function loadBuiltinData() {
  // Bundled with the Vercel function via vercel.json "includeFiles"
  const path = require("node:path");
  return require(path.join(__dirname, "..", "..", "سياحه", "js", "data.js"));
}

function builtinPlaces() {
  const data = loadBuiltinData();
  const plannerMap = {
    // iconic card -> related map point (same table as js/planner.js iconicToMapId)
    "place-wadi-darbat": "map-darbat", "place-wadi-shab": "map-wadi-shab", "place-wadi-bani-khalid": "map-bani-khalid",
    "place-wadi-dayqah": "map-dayqah", "place-snake-gorge": "map-snake-gorge", "place-wadi-al-hawqayn": "map-wadi-hawqayn",
    "place-al-hoota-cave": "map-al-hoota", "place-majlis-al-jinn": "map-majlis-al-jinn", "place-marnif-cave": "map-mughsail",
    "place-teeq-cave": "map-tawi-atair", "place-muqal-cave": "map-bani-khalid", "place-jebel-shams-caves": "map-jebel-shams",
    "place-mutrah-souq": "map-mutrah", "place-nizwa-souq": "map-nizwa", "place-haffa-souq": "map-haffa-souq",
    "place-bahla-souq": "map-bahla", "place-rustaq-souq": "map-rustaq-fort", "place-mall-of-oman": "map-grand-mosque",
    "place-jebel-akhdar-terraces": "map-jebel-akhdar", "place-misfat-al-abriyeen": "map-misfat",
    "place-salalah-tropical-farms": "map-salalah-farms", "place-falaj-daris-oasis": "map-nizwa",
    "place-wakan-village": "map-wakan-village", "place-bahla-green-oasis": "map-bahla"
  };
  const now = new Date().toISOString();
  const mapById = new Map(data.mapPoints.map(p => [p.id, p]));
  const out = [];

  data.mapPoints.forEach((p, i) => {
    out.push({
      id: p.id, builtIn: true, order: i,
      mapId: p.id, landmarkId: null, linkedMapId: null,
      showOnMap: true, showInLandmarks: false,
      name: bilingual(p.name, 80), category: p.category, governorate: p.governorate.key,
      lat: p.lat, lng: p.lng, image: p.image || "",
      description: bilingual(p.description, 600), badge: bilingual(p.badge, 60),
      highlights: (p.highlights || []).map(h => bilingual(h, 40)),
      temp: sanitizeText(p.temp, 12), tempDesc: bilingual(p.tempDesc, 60),
      region: { ar: "", en: "" }, elevation: { ar: "", en: "" }, bestTime: { ar: "", en: "" },
      published: true, createdAt: now, updatedAt: now
    });
  });

  data.iconicPlaces.forEach((p, i) => {
    const linked = mapById.get(plannerMap[p.id]);
    out.push({
      id: p.id, builtIn: true, order: 100 + i,
      mapId: null, landmarkId: p.id, linkedMapId: linked ? linked.id : null,
      showOnMap: false, showInLandmarks: true,
      name: bilingual(p.name, 80), category: p.category,
      governorate: linked ? linked.governorate.key : "muscat",
      lat: linked ? linked.lat : 23.588, lng: linked ? linked.lng : 58.3829,
      image: p.image || "",
      description: bilingual(p.description, 600), badge: bilingual(p.badge, 60),
      highlights: (p.highlights || []).map(h => bilingual(h, 40)),
      temp: sanitizeText(p.temperature && p.temperature.val, 12),
      tempDesc: bilingual(p.temperature && p.temperature.display, 60),
      region: bilingual(p.region, 80), elevation: bilingual(p.elevation, 40), bestTime: bilingual(p.bestTime, 80),
      published: true, createdAt: now, updatedAt: now
    });
  });
  return out;
}

// Imports the built-in places once. Never overwrites admin edits afterwards.
function ensurePlacesSeeded(store) {
  if (!seedPromise) {
    seedPromise = (async () => {
      if (await store.getFlag("builtin_places_seeded")) return;
      const existing = new Set((await store.listPlaces()).map(p => p.id));
      const toAdd = builtinPlaces().filter(p => !existing.has(p.id));
      if (toAdd.length) await store.putPlaces(toAdd);
      await store.setFlag("builtin_places_seeded", new Date().toISOString());
      console.log(`[jom] Imported ${toAdd.length} built-in places into the database.`);
    })().catch(err => { seedPromise = null; throw err; });
  }
  return seedPromise;
}

// Validates admin input; returns { place } or { error }
function validatePlace(body, existing) {
  const name = bilingual(body.name, 80);
  if (name.ar.length < 2 && name.en.length < 2) return { error: "name_required" };
  if (!PLACE_CATEGORIES.includes(body.category)) return { error: "invalid_category" };
  if (!GOVERNORATES.includes(body.governorate)) return { error: "invalid_governorate" };
  const showOnMap = body.showOnMap === undefined ? true : Boolean(body.showOnMap);
  const showInLandmarks = Boolean(body.showInLandmarks);
  if (!showOnMap && !showInLandmarks) return { error: "placement_required" };
  if (showInLandmarks && !LANDMARK_CATEGORIES.includes(body.category)) return { error: "landmark_category" };

  const lat = Number(body.lat);
  const lng = Number(body.lng);
  // Oman's bounding box (with a small margin)
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < 16 || lat > 27 || lng < 51 || lng > 60.5) {
    return { error: "invalid_coordinates" };
  }

  let image = sanitizeText(body.image, 600);
  if (image) {
    try {
      const u = new URL(image);
      if (u.protocol !== "https:") return { error: "invalid_image_url" };
      image = u.href;
    } catch {
      return { error: "invalid_image_url" };
    }
  }

  const highlights = (Array.isArray(body.highlights) ? body.highlights : [])
    .map(h => bilingual(h, 40))
    .filter(h => h.ar || h.en)
    .slice(0, 6);

  const now = new Date().toISOString();
  const id = existing ? existing.id : "c" + crypto.randomBytes(5).toString("hex");
  const builtIn = Boolean(existing && existing.builtIn);
  // Public ids used by the site (and saved trips) never change once assigned
  const mapId = showOnMap ? ((existing && existing.mapId) || (builtIn ? id : "map-" + id)) : null;
  const landmarkId = showInLandmarks ? ((existing && existing.landmarkId) || (builtIn ? id : "place-" + id)) : null;
  return {
    place: {
      id,
      builtIn,
      order: existing && Number.isFinite(existing.order) ? existing.order : null,
      mapId,
      landmarkId,
      linkedMapId: (existing && existing.linkedMapId) || null,
      showOnMap,
      showInLandmarks,
      name,
      category: body.category,
      governorate: body.governorate,
      lat: Math.round(lat * 1e6) / 1e6,
      lng: Math.round(lng * 1e6) / 1e6,
      image,
      description: bilingual(body.description, 600),
      badge: bilingual(body.badge, 60),
      highlights,
      temp: sanitizeText(body.temp, 12),
      tempDesc: bilingual(body.tempDesc, 60),
      region: bilingual(body.region, 80),
      elevation: bilingual(body.elevation, 40),
      bestTime: bilingual(body.bestTime, 80),
      published: body.published === undefined ? true : Boolean(body.published),
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now
    }
  };
}

// Admin listing with search, filters and pagination
function queryPlaces(all, params) {
  const q = sanitizeText(params.get("q"), 80).toLowerCase();
  const category = params.get("category") || "";
  const governorate = params.get("governorate") || "";
  const placement = params.get("placement") || "";   // map | landmarks
  const source = params.get("source") || "";         // builtin | custom
  const status = params.get("status") || "";         // published | hidden
  const limit = Math.min(50, Math.max(1, parseInt(params.get("limit"), 10) || 12));

  const filtered = all.filter(p => {
    if (category && p.category !== category) return false;
    if (governorate && p.governorate !== governorate) return false;
    if (placement === "map" && !p.showOnMap) return false;
    if (placement === "landmarks" && !p.showInLandmarks) return false;
    if (source === "builtin" && !p.builtIn) return false;
    if (source === "custom" && p.builtIn) return false;
    if (status === "published" && !p.published) return false;
    if (status === "hidden" && p.published) return false;
    if (q) {
      const hay = `${p.name.ar} ${p.name.en} ${p.description.ar} ${p.description.en} ${p.region ? p.region.ar + " " + p.region.en : ""} ${p.id}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }).sort(comparePlaces);

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(pages, Math.max(1, parseInt(params.get("page"), 10) || 1));
  return {
    items: filtered.slice((page - 1) * limit, page * limit),
    total,
    page,
    pages,
    limit,
    overall: all.length
  };
}

/* --------------------------------------------------------------------------
   API ROUTES
   -------------------------------------------------------------------------- */
async function handleApi(req, res, pathname) {
  const store = getStore();
  const method = req.method;
  const ip = clientIp(req);
  const audit = (level, message) => store.addAudit({ level, message, ip, at: new Date().toISOString() });

  if (method !== "GET" && method !== "HEAD" && !sameOriginOk(req)) {
    return sendJson(res, 403, { error: "forbidden_origin" });
  }

  // ---- Health -------------------------------------------------------------
  if (pathname === "/api/health" && method === "GET") {
    return sendJson(res, 200, { ok: true, service: "jom-backend", store: store.kind });
  }

  // ---- Public: submit a suggestion ---------------------------------------
  if (pathname === "/api/suggestions" && method === "POST") {
    const body = await readJsonBody(req);
    const name = sanitizeText(body.name, 60);
    const message = sanitizeText(body.message, 600);
    const lang = sanitizeText(body.lang || "ar", 8) || "ar";

    // Honeypot: pretend success for bots
    if (body.hp) return sendJson(res, 201, { ok: true, item: { id: newSuggestionId(), name } });
    if (name.length < 2) return sendJson(res, 400, { ok: false, error: "name_short" });
    if (message.length < 5) return sendJson(res, 400, { ok: false, error: "msg_short" });

    const rate = await checkSuggestionRate(store, ip);
    if (!rate.ok) return sendJson(res, 429, { ok: false, error: rate.error, waitSec: rate.waitSec });

    const row = { id: newSuggestionId(), name, message, lang, createdAt: new Date().toISOString(), status: "new", starred: false };
    row.ipHash = await ipHash(store, ip);
    row.sig = await signSuggestion(store, row);
    await store.insertSuggestion(row);
    return sendJson(res, 201, { ok: true, item: { id: row.id, name: row.name, createdAt: row.createdAt } });
  }

  // ---- Public: visitor counter -------------------------------------------
  if (pathname === "/api/visits" && method === "POST") {
    const body = await readJsonBody(req).catch(() => ({}));
    if (body.newSession && await store.claimVisit(ip, 30 * 60000)) {
      await store.bumpVisit(todayStr());
    }
    return sendJson(res, 200, await visitorStats(store));
  }

  // ---- Auth ---------------------------------------------------------------
  if (pathname === "/api/auth/login" && method === "POST") {
    const lock = (await store.getLock(ip)) || { failed: 0, lockCount: 0, lockedUntil: 0 };
    if (lock.lockedUntil > Date.now()) {
      return sendJson(res, 429, { ok: false, error: "locked", lockedUntil: lock.lockedUntil });
    }

    const body = await readJsonBody(req);
    const username = String(body.username || "").trim().slice(0, 200);
    const password = String(body.password || "").slice(0, 200);
    if (!username || !password) return sendJson(res, 400, { ok: false, error: "missing_fields" });

    if (await verifyCredentials(username, password)) {
      await store.deleteLock(ip);
      const token = crypto.randomBytes(32).toString("base64url");
      await store.createSession(hashToken(token), SESSION_TTL_MS);
      await audit("ok", "تم تسجيل دخول المسؤول بنجاح (تحقق من الخادم PBKDF2-SHA256)");
      return sendJson(res, 200, { ok: true, expiresAt: Date.now() + SESSION_TTL_MS }, {
        "Set-Cookie": sessionCookie(req, token, SESSION_TTL_MS / 1000)
      });
    }

    await new Promise(r => setTimeout(r, 750));
    lock.failed += 1;
    if (lock.failed >= MAX_FAILED_ATTEMPTS) {
      lock.lockCount += 1;
      const mins = LOCK_MINUTES[Math.min(LOCK_MINUTES.length - 1, lock.lockCount - 1)];
      lock.lockedUntil = Date.now() + mins * 60000;
      lock.failed = 0;
      await store.setLock(ip, lock);
      await audit("warn", `تم قفل بوابة الدخول تلقائياً لمدة ${mins} دقيقة بعد محاولات فاشلة متكررة`);
      return sendJson(res, 429, { ok: false, error: "locked", lockedUntil: lock.lockedUntil });
    }
    await store.setLock(ip, lock);
    await audit("fail", `محاولة دخول فاشلة (${lock.failed}/${MAX_FAILED_ATTEMPTS})`);
    return sendJson(res, 401, { ok: false, error: "invalid_credentials", remaining: MAX_FAILED_ATTEMPTS - lock.failed });
  }

  if (pathname === "/api/auth/logout" && method === "POST") {
    const s = await getSession(store, req);
    if (s) {
      await store.deleteSession(s.key);
      await audit("ok", "تم تسجيل خروج المسؤول وإغلاق الجلسة");
    }
    return sendJson(res, 200, { ok: true }, { "Set-Cookie": sessionCookie(req, "", 0) });
  }

  if (pathname === "/api/auth/me" && method === "GET") {
    const s = await getSession(store, req);
    if (!s) return sendJson(res, 401, { ok: false });
    return sendJson(res, 200, { ok: true, expiresAt: Date.now() + SESSION_TTL_MS });
  }

  if (pathname === "/api/auth/lock-status" && method === "GET") {
    const lock = await store.getLock(ip);
    return sendJson(res, 200, { lockedUntil: lock && lock.lockedUntil > Date.now() ? lock.lockedUntil : 0 });
  }

  // ---- Admin-only ---------------------------------------------------------
  if (pathname === "/api/suggestions" && method === "GET") {
    if (!await requireAdmin(store, req, res)) return;
    const rows = await store.listSuggestions();
    rows.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    return sendJson(res, 200, { items: await Promise.all(rows.map(r => publicSuggestion(store, r))) });
  }

  const sugMatch = pathname.match(/^\/api\/suggestions\/(SUG-[A-F0-9]{8})$/);
  if (sugMatch && method === "PATCH") {
    if (!await requireAdmin(store, req, res)) return;
    const row = await store.getSuggestion(sugMatch[1]);
    if (!row) return sendJson(res, 404, { error: "not_found" });
    const body = await readJsonBody(req);
    if (body.status !== undefined) row.status = body.status === "reviewed" ? "reviewed" : "new";
    if (body.starred !== undefined) row.starred = Boolean(body.starred);
    await store.updateSuggestion(row);
    return sendJson(res, 200, { ok: true, item: await publicSuggestion(store, row) });
  }

  if (sugMatch && method === "DELETE") {
    if (!await requireAdmin(store, req, res)) return;
    if (!await store.deleteSuggestion(sugMatch[1])) return sendJson(res, 404, { error: "not_found" });
    await audit("warn", `تم حذف الاقتراح رقم ${sugMatch[1]}`);
    return sendJson(res, 200, { ok: true });
  }

  if (pathname === "/api/audit" && method === "GET") {
    if (!await requireAdmin(store, req, res)) return;
    return sendJson(res, 200, { items: await store.listAudit(200) });
  }

  if (pathname === "/api/audit" && method === "DELETE") {
    if (!await requireAdmin(store, req, res)) return;
    await store.clearAudit();
    await audit("ok", "تمت إعادة تصفير سجل الأمان بواسطة المسؤول");
    return sendJson(res, 200, { ok: true });
  }

  // ---- Places -------------------------------------------------------------
  if (pathname === "/api/places" && method === "GET") {
    await ensurePlacesSeeded(store);
    const params = new URL(req.url, "http://x").searchParams;
    const all = await store.listPlaces();
    if (params.get("all") === "1") {
      if (!await requireAdmin(store, req, res)) return;
      return sendJson(res, 200, queryPlaces(all, params));
    }
    // Public: every published place; the site uses this list instead of its hard-coded data
    const items = all.filter(p => p.published).sort(comparePlaces);
    return sendJson(res, 200, { source: "db", items }, { "Cache-Control": "public, max-age=30, s-maxage=30" });
  }

  if (pathname === "/api/places" && method === "POST") {
    if (!await requireAdmin(store, req, res)) return;
    await ensurePlacesSeeded(store);
    const { place, error } = validatePlace(await readJsonBody(req));
    if (error) return sendJson(res, 400, { ok: false, error });
    if ((await store.listPlaces()).length >= MAX_PLACES) return sendJson(res, 400, { ok: false, error: "too_many_places" });
    await store.putPlace(place);
    await audit("ok", `تمت إضافة موقع جديد: ${place.name.ar || place.name.en}`);
    return sendJson(res, 201, { ok: true, item: place });
  }

  const placeMatch = pathname.match(/^\/api\/places\/([a-z0-9][a-z0-9-]{1,79})$/);
  if (placeMatch && method === "PUT") {
    if (!await requireAdmin(store, req, res)) return;
    const existing = await store.getPlace(placeMatch[1]);
    if (!existing) return sendJson(res, 404, { error: "not_found" });
    const { place, error } = validatePlace(await readJsonBody(req), existing);
    if (error) return sendJson(res, 400, { ok: false, error });
    await store.putPlace(place);
    await audit("ok", `تم تعديل الموقع: ${place.name.ar || place.name.en}`);
    return sendJson(res, 200, { ok: true, item: place });
  }

  if (placeMatch && method === "DELETE") {
    if (!await requireAdmin(store, req, res)) return;
    const existing = await store.getPlace(placeMatch[1]);
    if (!existing) return sendJson(res, 404, { error: "not_found" });
    await store.deletePlace(existing.id);
    await audit("warn", `تم حذف الموقع: ${existing.name.ar || existing.name.en}`);
    return sendJson(res, 200, { ok: true });
  }

  if (pathname === "/api/stats" && method === "GET") {
    if (!await requireAdmin(store, req, res)) return;
    return sendJson(res, 200, await systemStats(store));
  }

  return sendJson(res, 404, { error: "not_found" });
}

// Wraps handleApi with error handling; used by both entry points
async function apiEntry(req, res, pathname) {
  try {
    await handleApi(req, res, pathname);
  } catch (err) {
    const status = err.status || 500;
    if (status === 500) console.error("[jom] error:", err);
    if (!res.headersSent) sendJson(res, status, { error: status === 500 ? "server_error" : err.message });
    else res.end();
  }
}

module.exports = { apiEntry, getCredentials };
