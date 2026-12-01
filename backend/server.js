/**
 * JOM backend — zero-dependency Node.js server (requires Node >= 22.13).
 *
 * - Serves the static website from ../سياحه
 * - Stores visitor suggestions, the security audit log and visit counts in SQLite
 * - Verifies admin credentials server-side (PBKDF2-SHA256) with per-IP lockout
 * - Issues HttpOnly session cookies with a 15-minute sliding expiry
 */

"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { DatabaseSync } = require("node:sqlite");

/* --------------------------------------------------------------------------
   CONFIGURATION
   -------------------------------------------------------------------------- */
loadDotEnv(path.join(__dirname, ".env"));

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "0.0.0.0";
const SITE_ROOT = path.resolve(process.env.SITE_ROOT || path.join(__dirname, "..", "سياحه"));
const DB_PATH = path.resolve(process.env.DB_PATH || path.join(__dirname, "data", "jom.db"));
const TRUST_PROXY = process.env.TRUST_PROXY === "1";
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
// Override with ADMIN_USERNAME / ADMIN_PASSWORD in backend/.env.
const DEFAULT_CREDENTIALS = {
  saltUser: "8f8d8012931a304f830787ce3a029bda",
  hashUser: "61f699993953312c49bf5124e7d3a58415793dc4f203fb1727e091433a6d4261",
  saltPass: "ccc06bfab450259a8d05cab48e768ef0",
  hashPass: "e59db2409a3ba17ca3f6d9599be55ae400da38800277508decdcf0b3d427cf82"
};

function loadDotEnv(file) {
  let text;
  try { text = fs.readFileSync(file, "utf8"); } catch { return; }
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/i);
    if (!m || line.trim().startsWith("#")) continue;
    const val = m[2].replace(/^(['"])(.*)\1$/, "$2");
    if (process.env[m[1]] === undefined) process.env[m[1]] = val;
  }
}

/* --------------------------------------------------------------------------
   DATABASE
   -------------------------------------------------------------------------- */
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
const db = new DatabaseSync(DB_PATH);
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS suggestions (
    id         TEXT PRIMARY KEY,
    name       TEXT NOT NULL,
    message    TEXT NOT NULL,
    lang       TEXT NOT NULL DEFAULT 'ar',
    created_at TEXT NOT NULL,
    status     TEXT NOT NULL DEFAULT 'new',
    starred    INTEGER NOT NULL DEFAULT 0,
    ip_hash    TEXT,
    sig        TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS audit_log (
    id      INTEGER PRIMARY KEY AUTOINCREMENT,
    level   TEXT NOT NULL,
    message TEXT NOT NULL,
    ip      TEXT,
    at      TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS visits (
    day   TEXT PRIMARY KEY,
    count INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS meta (
    key   TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
`);

const SECRET = (() => {
  if (process.env.JOM_SECRET) return process.env.JOM_SECRET;
  const row = db.prepare("SELECT value FROM meta WHERE key = 'secret'").get();
  if (row) return row.value;
  const s = crypto.randomBytes(32).toString("hex");
  db.prepare("INSERT INTO meta (key, value) VALUES ('secret', ?)").run(s);
  return s;
})();

const stmt = {
  insertSuggestion: db.prepare(`INSERT INTO suggestions (id, name, message, lang, created_at, status, starred, ip_hash, sig)
                                VALUES (?, ?, ?, ?, ?, 'new', 0, ?, ?)`),
  listSuggestions: db.prepare("SELECT * FROM suggestions ORDER BY created_at DESC"),
  getSuggestion: db.prepare("SELECT * FROM suggestions WHERE id = ?"),
  updateSuggestion: db.prepare("UPDATE suggestions SET status = ?, starred = ? WHERE id = ?"),
  deleteSuggestion: db.prepare("DELETE FROM suggestions WHERE id = ?"),
  insertAudit: db.prepare("INSERT INTO audit_log (level, message, ip, at) VALUES (?, ?, ?, ?)"),
  listAudit: db.prepare("SELECT level, message, ip, at FROM audit_log ORDER BY id DESC LIMIT 200"),
  clearAudit: db.prepare("DELETE FROM audit_log"),
  trimAudit: db.prepare("DELETE FROM audit_log WHERE id NOT IN (SELECT id FROM audit_log ORDER BY id DESC LIMIT 1000)"),
  bumpVisit: db.prepare("INSERT INTO visits (day, count) VALUES (?, 1) ON CONFLICT(day) DO UPDATE SET count = count + 1"),
  visitsToday: db.prepare("SELECT count FROM visits WHERE day = ?"),
  visitsTotal: db.prepare("SELECT COALESCE(SUM(count), 0) AS total FROM visits")
};

function audit(level, message, ip) {
  stmt.insertAudit.run(level, message, ip || null, new Date().toISOString());
  stmt.trimAudit.run();
}

function signSuggestion(row) {
  return crypto.createHmac("sha256", SECRET)
    .update(`${row.id}|${row.name}|${row.message}|${row.created_at}`)
    .digest("hex");
}

function publicSuggestion(row) {
  const expected = signSuggestion(row);
  return {
    id: row.id,
    name: row.name,
    message: row.message,
    lang: row.lang,
    createdAt: row.created_at,
    status: row.status,
    starred: Boolean(row.starred),
    verified: safeEqual(row.sig, expected)
  };
}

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
  return req.socket.remoteAddress || "unknown";
}

function ipHash(ip) {
  return crypto.createHmac("sha256", SECRET).update(ip).digest("hex").slice(0, 16);
}

function parseCookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || "").split(";")) {
    const idx = part.indexOf("=");
    if (idx > 0) out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  }
  return out;
}

function sendJson(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const type = String(req.headers["content-type"] || "");
    if (!type.includes("application/json")) {
      return reject(Object.assign(new Error("unsupported_media_type"), { status: 415 }));
    }
    let size = 0;
    const chunks = [];
    req.on("data", chunk => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("payload_too_large"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const text = Buffer.concat(chunks).toString("utf8");
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(Object.assign(new Error("invalid_json"), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

// Reject cross-site state-changing requests (in addition to SameSite=Strict cookies)
function sameOriginOk(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

/* --------------------------------------------------------------------------
   RATE LIMITING, LOCKOUT & SESSIONS (in memory)
   -------------------------------------------------------------------------- */
const suggestionRate = new Map(); // ip -> [timestamps]
const visitRate = new Map();      // ip -> last counted timestamp
const loginLocks = new Map();     // ip -> { failed, lockCount, lockedUntil }
const sessions = new Map();       // sha256(token) -> { expiresAt, ip }

function checkSuggestionRate(ip) {
  const now = Date.now();
  const recent = (suggestionRate.get(ip) || []).filter(t => now - t < 3600000);
  const last = recent[recent.length - 1] || 0;
  if (now - last < 8000) return { ok: false, error: "cooldown", waitSec: Math.ceil((8000 - (now - last)) / 1000) };
  if (recent.length >= 30) return { ok: false, error: "hourly_limit", waitSec: 60 };
  recent.push(now);
  suggestionRate.set(ip, recent);
  return { ok: true };
}

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function createSession(ip) {
  const token = crypto.randomBytes(32).toString("base64url");
  const expiresAt = Date.now() + SESSION_TTL_MS;
  sessions.set(hashToken(token), { expiresAt, ip });
  return { token, expiresAt };
}

function sessionCookie(req, token, maxAgeSec) {
  const secure = COOKIE_SECURE || String(req.headers["x-forwarded-proto"] || "") === "https";
  return `${SESSION_COOKIE}=${token}; Path=/api; HttpOnly; SameSite=Strict; Max-Age=${maxAgeSec}${secure ? "; Secure" : ""}`;
}

// Returns the session (and slides its expiry) or null
function getSession(req) {
  const token = parseCookies(req)[SESSION_COOKIE];
  if (!token) return null;
  const key = hashToken(token);
  const s = sessions.get(key);
  if (!s) return null;
  if (Date.now() > s.expiresAt) {
    sessions.delete(key);
    return null;
  }
  s.expiresAt = Date.now() + SESSION_TTL_MS;
  return { key, ...s };
}

setInterval(() => {
  const now = Date.now();
  for (const [k, s] of sessions) if (now > s.expiresAt) sessions.delete(k);
  for (const [ip, ts] of suggestionRate) if (!ts.some(t => now - t < 3600000)) suggestionRate.delete(ip);
  for (const [ip, t] of visitRate) if (now - t > 30 * 60000) visitRate.delete(ip);
  for (const [ip, l] of loginLocks) if (!l.failed && now > l.lockedUntil + 24 * 3600000) loginLocks.delete(ip);
}, 5 * 60000).unref();

/* --------------------------------------------------------------------------
   CREDENTIALS
   -------------------------------------------------------------------------- */
let credentials = DEFAULT_CREDENTIALS;

async function initCredentials() {
  const u = process.env.ADMIN_USERNAME;
  const p = process.env.ADMIN_PASSWORD;
  if (u && p) {
    const saltUser = crypto.randomBytes(16).toString("hex");
    const saltPass = crypto.randomBytes(16).toString("hex");
    credentials = {
      saltUser,
      saltPass,
      hashUser: await pbkdf2Hex(u, saltUser),
      hashPass: await pbkdf2Hex(p, saltPass)
    };
    console.log("[jom] Using admin credentials from environment.");
  } else {
    console.log("[jom] Using the dashboard's existing admin credentials (set ADMIN_USERNAME/ADMIN_PASSWORD to override).");
  }
}

async function verifyCredentials(username, password) {
  const [u, p] = await Promise.all([
    pbkdf2Hex(username, credentials.saltUser),
    pbkdf2Hex(password, credentials.saltPass)
  ]);
  const userOk = safeEqual(u, credentials.hashUser);
  const passOk = safeEqual(p, credentials.hashPass);
  return userOk && passOk;
}

/* --------------------------------------------------------------------------
   API ROUTES
   -------------------------------------------------------------------------- */
function requireAdmin(req, res) {
  const s = getSession(req);
  if (!s) {
    sendJson(res, 401, { error: "unauthorized" });
    return null;
  }
  return s;
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function visitorStats() {
  const total = Number(stmt.visitsTotal.get().total) + VISITOR_BASELINE;
  const today = Number(stmt.visitsToday.get(todayStr())?.count || 0);
  return { total, today };
}

async function handleApi(req, res, pathname) {
  const method = req.method;
  const ip = clientIp(req);

  if (method !== "GET" && method !== "HEAD" && !sameOriginOk(req)) {
    return sendJson(res, 403, { error: "forbidden_origin" });
  }

  // ---- Health -------------------------------------------------------------
  if (pathname === "/api/health" && method === "GET") {
    return sendJson(res, 200, { ok: true, service: "jom-backend" });
  }

  // ---- Public: submit a suggestion ---------------------------------------
  if (pathname === "/api/suggestions" && method === "POST") {
    const body = await readJsonBody(req);
    const name = sanitizeText(body.name, 60);
    const message = sanitizeText(body.message, 600);
    const lang = sanitizeText(body.lang || "ar", 8) || "ar";

    // Honeypot: pretend success for bots
    if (body.hp) {
      return sendJson(res, 201, { ok: true, item: { id: "SUG-" + crypto.randomBytes(4).toString("hex").toUpperCase(), name } });
    }
    if (name.length < 2) return sendJson(res, 400, { ok: false, error: "name_short" });
    if (message.length < 5) return sendJson(res, 400, { ok: false, error: "msg_short" });

    const rate = checkSuggestionRate(ip);
    if (!rate.ok) return sendJson(res, 429, { ok: false, error: rate.error, waitSec: rate.waitSec });

    const row = {
      id: "SUG-" + crypto.randomBytes(4).toString("hex").toUpperCase(),
      name,
      message,
      lang,
      created_at: new Date().toISOString()
    };
    stmt.insertSuggestion.run(row.id, row.name, row.message, row.lang, row.created_at, ipHash(ip), signSuggestion(row));
    return sendJson(res, 201, { ok: true, item: { id: row.id, name: row.name, createdAt: row.created_at } });
  }

  // ---- Public: visitor counter -------------------------------------------
  if (pathname === "/api/visits" && method === "POST") {
    const body = await readJsonBody(req).catch(() => ({}));
    const last = visitRate.get(ip) || 0;
    if (body.newSession && Date.now() - last > 30 * 60000) {
      stmt.bumpVisit.run(todayStr());
      visitRate.set(ip, Date.now());
    }
    return sendJson(res, 200, visitorStats());
  }

  // ---- Auth ---------------------------------------------------------------
  if (pathname === "/api/auth/login" && method === "POST") {
    const lock = loginLocks.get(ip) || { failed: 0, lockCount: 0, lockedUntil: 0 };
    if (lock.lockedUntil > Date.now()) {
      return sendJson(res, 429, { ok: false, error: "locked", lockedUntil: lock.lockedUntil });
    }

    const body = await readJsonBody(req);
    const username = String(body.username || "").trim().slice(0, 200);
    const password = String(body.password || "").slice(0, 200);
    if (!username || !password) return sendJson(res, 400, { ok: false, error: "missing_fields" });

    if (await verifyCredentials(username, password)) {
      loginLocks.delete(ip);
      const { token, expiresAt } = createSession(ip);
      audit("ok", "تم تسجيل دخول المسؤول بنجاح (تحقق من الخادم PBKDF2-SHA256)", ip);
      return sendJson(res, 200, { ok: true, expiresAt }, {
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
      loginLocks.set(ip, lock);
      audit("warn", `تم قفل بوابة الدخول تلقائياً لمدة ${mins} دقيقة بعد محاولات فاشلة متكررة`, ip);
      return sendJson(res, 429, { ok: false, error: "locked", lockedUntil: lock.lockedUntil });
    }
    loginLocks.set(ip, lock);
    audit("fail", `محاولة دخول فاشلة (${lock.failed}/${MAX_FAILED_ATTEMPTS})`, ip);
    return sendJson(res, 401, { ok: false, error: "invalid_credentials", remaining: MAX_FAILED_ATTEMPTS - lock.failed });
  }

  if (pathname === "/api/auth/logout" && method === "POST") {
    const s = getSession(req);
    if (s) {
      sessions.delete(s.key);
      audit("ok", "تم تسجيل خروج المسؤول وإغلاق الجلسة", ip);
    }
    return sendJson(res, 200, { ok: true }, { "Set-Cookie": sessionCookie(req, "", 0) });
  }

  if (pathname === "/api/auth/me" && method === "GET") {
    const s = getSession(req);
    if (!s) return sendJson(res, 401, { ok: false });
    return sendJson(res, 200, { ok: true, expiresAt: Date.now() + SESSION_TTL_MS });
  }

  if (pathname === "/api/auth/lock-status" && method === "GET") {
    const lock = loginLocks.get(ip);
    return sendJson(res, 200, { lockedUntil: lock && lock.lockedUntil > Date.now() ? lock.lockedUntil : 0 });
  }

  // ---- Admin-only ---------------------------------------------------------
  if (pathname === "/api/suggestions" && method === "GET") {
    if (!requireAdmin(req, res)) return;
    return sendJson(res, 200, { items: stmt.listSuggestions.all().map(publicSuggestion) });
  }

  const sugMatch = pathname.match(/^\/api\/suggestions\/(SUG-[A-F0-9]{8})$/);
  if (sugMatch && method === "PATCH") {
    if (!requireAdmin(req, res)) return;
    const row = stmt.getSuggestion.get(sugMatch[1]);
    if (!row) return sendJson(res, 404, { error: "not_found" });
    const body = await readJsonBody(req);
    const status = body.status === undefined ? row.status : (body.status === "reviewed" ? "reviewed" : "new");
    const starred = body.starred === undefined ? row.starred : (body.starred ? 1 : 0);
    stmt.updateSuggestion.run(status, starred, row.id);
    return sendJson(res, 200, { ok: true, item: publicSuggestion(stmt.getSuggestion.get(row.id)) });
  }

  if (sugMatch && method === "DELETE") {
    if (!requireAdmin(req, res)) return;
    const result = stmt.deleteSuggestion.run(sugMatch[1]);
    if (!result.changes) return sendJson(res, 404, { error: "not_found" });
    audit("warn", `تم حذف الاقتراح رقم ${sugMatch[1]}`, ip);
    return sendJson(res, 200, { ok: true });
  }

  if (pathname === "/api/audit" && method === "GET") {
    if (!requireAdmin(req, res)) return;
    return sendJson(res, 200, { items: stmt.listAudit.all() });
  }

  if (pathname === "/api/audit" && method === "DELETE") {
    if (!requireAdmin(req, res)) return;
    stmt.clearAudit.run();
    audit("ok", "تمت إعادة تصفير سجل الأمان بواسطة المسؤول", ip);
    return sendJson(res, 200, { ok: true });
  }

  if (pathname === "/api/stats" && method === "GET") {
    if (!requireAdmin(req, res)) return;
    return sendJson(res, 200, { visitors: visitorStats() });
  }

  return sendJson(res, 404, { error: "not_found" });
}

/* --------------------------------------------------------------------------
   STATIC FILES
   -------------------------------------------------------------------------- */
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".mp4": "video/mp4",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8"
};

const BLOCKED_DIRS = new Set(["scratch"]);

function serveStatic(req, res, pathname) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    return res.end();
  }

  let rel;
  try {
    rel = decodeURIComponent(pathname);
  } catch {
    res.writeHead(400);
    return res.end();
  }

  const segments = rel.split("/").filter(Boolean);
  if (segments.some(s => s.startsWith(".")) || BLOCKED_DIRS.has(segments[0])) {
    res.writeHead(404);
    return res.end("Not found");
  }

  let filePath = path.join(SITE_ROOT, ...segments);
  if (!filePath.startsWith(SITE_ROOT)) {
    res.writeHead(403);
    return res.end();
  }

  fs.stat(filePath, (err, stat) => {
    if (!err && stat.isDirectory()) {
      if (!pathname.endsWith("/")) {
        res.writeHead(301, { Location: pathname + "/" });
        return res.end();
      }
      filePath = path.join(filePath, "index.html");
    }
    fs.stat(filePath, (err2, stat2) => {
      if (err2 || !stat2.isFile()) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Not found");
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        "Content-Type": MIME[ext] || "application/octet-stream",
        "Content-Length": stat2.size,
        "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=3600"
      });
      if (req.method === "HEAD") return res.end();
      fs.createReadStream(filePath).pipe(res);
    });
  });
}

/* --------------------------------------------------------------------------
   SERVER
   -------------------------------------------------------------------------- */
const server = http.createServer(async (req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");

  let pathname;
  try {
    pathname = new URL(req.url, "http://localhost").pathname;
  } catch {
    res.writeHead(400);
    return res.end();
  }

  try {
    if (pathname.startsWith("/api/")) {
      await handleApi(req, res, pathname);
    } else {
      serveStatic(req, res, pathname);
    }
  } catch (err) {
    const status = err.status || 500;
    if (status === 500) console.error("[jom] error:", err);
    if (!res.headersSent) sendJson(res, status, { error: status === 500 ? "server_error" : err.message });
    else res.end();
  }
});

initCredentials().then(() => {
  server.listen(PORT, HOST, () => {
    console.log(`[jom] Serving ${SITE_ROOT}`);
    console.log(`[jom] Database: ${DB_PATH}`);
    console.log(`[jom] http://localhost:${PORT}  (admin: /jomcompanyadmindashboard/)`);
  });
});
