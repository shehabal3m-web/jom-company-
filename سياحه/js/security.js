/**
 * JOM Security & Permanent Integrity Vault Module
 * - Frame-busting anti-clickjacking protection
 * - WebCrypto PBKDF2-HMAC-SHA256 with RFC-compliant pure-JS fallback (works on HTTPS, localhost & file://)
 * - Constant-time hash comparison
 * - XSS-safe text sanitization & permanent, integrity-signed Suggestions Vault:
 *   * Zero expiration / zero auto-deletion (suggestions stay permanently)
 *   * Dual durable browser storage: IndexedDB + localStorage + navigator.storage.persist()
 *   * Real-time cross-tab sync via BroadcastChannel + storage events
 *   * Built-in permanent Cloud Sync (Firebase Realtime DB / Supabase / Custom API)
 *     so ALL connected visitors see every suggestion 24/7 on GitHub Pages / Netlify / Vercel
 */

(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
     PERMANENT CLOUD SYNC CONFIGURATION (للربط السحابي الدائم لجميع الزوار)
     --------------------------------------------------------------------------
     لجعل الاقتراحات تظهر دائماً لدى جميع الزوار من كل الأجهزة على GitHub Pages / Netlify / Vercel:
     أنشئ قاعدة بيانات Firebase Realtime Database مجانية وضع رابطها هنا، مثال:
     firebaseDbUrl: "https://your-project-id-default-rtdb.firebaseio.com"
     (أو استخدم Supabase بوضع supabaseUrl و supabaseAnonKey)
     -------------------------------------------------------------------------- */
  const CLOUD_SYNC_CONFIG = {
    firebaseDbUrl: "",   // مثال: "https://jom-oman-default-rtdb.firebaseio.com"
    supabaseUrl: "",     // مثال: "https://xxxx.supabase.co"
    supabaseAnonKey: "", // مفتاح Supabase anon العام
    supabaseTable: "jom_suggestions",
    customApiUrl: ""     // اختياري: رابط API مخصص
  };

  // 1. Clickjacking / Frame-Busting Guard
  try {
    if (global.top !== global.self) {
      global.top.location = global.self.location.href;
    }
  } catch (e) {
    if (typeof document !== "undefined" && document.documentElement) {
      document.documentElement.style.display = "none";
    }
  }

  /* --------------------------------------------------------------------------
     CRYPTOGRAPHIC PRIMITIVES (SHA-256, HMAC-SHA256, PBKDF2-HMAC-SHA256)
     -------------------------------------------------------------------------- */
  const SHA256_K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);

  function utf8ToBytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(str);
    }
    const out = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 128) out.push(c);
      else if (c < 2048) out.push((c >> 6) | 192, (c & 63) | 128);
      else out.push((c >> 12) | 224, ((c >> 6) & 63) | 128, (c & 63) | 128);
    }
    return new Uint8Array(out);
  }

  function hexToBytes(hex) {
    const out = new Uint8Array(hex.length / 2);
    for (let i = 0; i < out.length; i++) {
      out[i] = parseInt(hex.substr(i * 2, 2), 16);
    }
    return out;
  }

  function bytesToHex(bytes) {
    let hex = "";
    for (let i = 0; i < bytes.length; i++) {
      hex += bytes[i].toString(16).padStart(2, "0");
    }
    return hex;
  }

  function sha256Bytes(msgBytes) {
    const len = msgBytes.length;
    const bitLen = len * 8;
    const paddedLen = Math.ceil((len + 9) / 64) * 64;
    const padded = new Uint8Array(paddedLen);
    padded.set(msgBytes);
    padded[len] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(paddedLen - 4, bitLen >>> 0, false);

    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const w = new Uint32Array(64);

    for (let offset = 0; offset < paddedLen; offset += 64) {
      for (let i = 0; i < 16; i++) {
        w[i] = view.getUint32(offset + i * 4, false);
      }
      for (let i = 16; i < 64; i++) {
        const s0 = ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^ ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^ (w[i - 15] >>> 3);
        const s1 = ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^ ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let i = 0; i < 64; i++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }

    const out = new Uint8Array(32);
    const outView = new DataView(out.buffer);
    outView.setUint32(0, h0, false); outView.setUint32(4, h1, false);
    outView.setUint32(8, h2, false); outView.setUint32(12, h3, false);
    outView.setUint32(16, h4, false); outView.setUint32(20, h5, false);
    outView.setUint32(24, h6, false); outView.setUint32(28, h7, false);
    return out;
  }

  function hmacSha256Bytes(keyBytes, msgBytes) {
    let k = keyBytes;
    if (k.length > 64) k = sha256Bytes(k);
    const block = new Uint8Array(64);
    block.set(k);
    const oPad = new Uint8Array(64);
    const iPad = new Uint8Array(64);
    for (let i = 0; i < 64; i++) {
      oPad[i] = block[i] ^ 0x5c;
      iPad[i] = block[i] ^ 0x36;
    }
    const inner = new Uint8Array(64 + msgBytes.length);
    inner.set(iPad);
    inner.set(msgBytes, 64);
    const innerHash = sha256Bytes(inner);
    const outer = new Uint8Array(64 + 32);
    outer.set(oPad);
    outer.set(innerHash, 64);
    return sha256Bytes(outer);
  }

  function pbkdf2FallbackHex(password, saltHex, iterations) {
    const passBytes = utf8ToBytes(password);
    const saltBytes = hexToBytes(saltHex);
    const block1 = new Uint8Array(saltBytes.length + 4);
    block1.set(saltBytes);
    block1[saltBytes.length + 3] = 1;

    let u = hmacSha256Bytes(passBytes, block1);
    const t = new Uint8Array(u);
    for (let i = 1; i < iterations; i++) {
      u = hmacSha256Bytes(passBytes, u);
      for (let j = 0; j < 32; j++) t[j] ^= u[j];
    }
    return bytesToHex(t);
  }

  async function pbkdf2Sha256Hex(password, saltHex, iterations) {
    if (global.crypto && global.crypto.subtle && typeof global.crypto.subtle.importKey === "function") {
      try {
        const keyMaterial = await global.crypto.subtle.importKey(
          "raw",
          utf8ToBytes(password),
          { name: "PBKDF2" },
          false,
          ["deriveBits"]
        );
        const derived = await global.crypto.subtle.deriveBits(
          {
            name: "PBKDF2",
            salt: hexToBytes(saltHex),
            iterations: iterations,
            hash: "SHA-256"
          },
          keyMaterial,
          256
        );
        return bytesToHex(new Uint8Array(derived));
      } catch (e) {
        // Fall through to pure-JS RFC 2898 fallback
      }
    }
    return pbkdf2FallbackHex(password, saltHex, iterations);
  }

  function sha256HexSync(str) {
    return bytesToHex(sha256Bytes(utf8ToBytes(str)));
  }

  function timingSafeEqual(a, b) {
    if (typeof a !== "string" || typeof b !== "string") return false;
    const len = Math.max(a.length, b.length);
    let diff = a.length ^ b.length;
    for (let i = 0; i < len; i++) {
      diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
    }
    return diff === 0;
  }

  function randomHex(byteLen = 16) {
    const arr = new Uint8Array(byteLen);
    if (global.crypto && typeof global.crypto.getRandomValues === "function") {
      global.crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < byteLen; i++) arr[i] = Math.floor(Math.random() * 256);
    }
    return bytesToHex(arr);
  }

  /* --------------------------------------------------------------------------
     XSS SANITIZATION & PERMANENT MULTI-LAYER SUGGESTIONS VAULT
     -------------------------------------------------------------------------- */
  function sanitizeText(str, maxLen = 600) {
    return String(str || "")
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, maxLen);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const VAULT_KEY = "jom_suggestions_vault_v1";
  const DELETED_KEY = "jom_suggestions_deleted_v1";
  const CLOUD_URL_KEY = "jom_cloud_sync_url_v1";
  const RATE_KEY = "jom_suggestions_rate_v1";
  const VAULT_PEPPER = "JOM::OMAN::VAULT::2026::INTEGRITY";
  const IDB_NAME = "jom_permanent_vault_db";
  const IDB_STORE = "suggestions";

  const listeners = new Set();
  let broadcastChannel = null;

  try {
    if (typeof BroadcastChannel !== "undefined") {
      broadcastChannel = new BroadcastChannel("jom_suggestions_sync_v1");
      broadcastChannel.onmessage = () => notifyListeners();
    }
  } catch (e) {
    // Ignore if unavailable
  }

  // Ask browser for persistent non-evictable storage
  try {
    if (global.navigator && global.navigator.storage && typeof global.navigator.storage.persist === "function") {
      global.navigator.storage.persist().catch(() => {});
    }
  } catch (e) {
    // Ignore
  }

  function notifyListeners() {
    listeners.forEach(fn => {
      try { fn(); } catch (e) {}
    });
  }

  function broadcastUpdate() {
    notifyListeners();
    try {
      if (broadcastChannel) broadcastChannel.postMessage({ type: "updated", at: Date.now() });
    } catch (e) {}
  }

  function signSuggestion(item) {
    const payload = `${item.id}|${item.name}|${item.message}|${item.createdAt}|${VAULT_PEPPER}`;
    return sha256HexSync(payload);
  }

  function normalizeItem(raw) {
    if (!raw || typeof raw !== "object" || !raw.id || !raw.message) return null;
    const item = {
      id: String(raw.id),
      name: sanitizeText(raw.name || "زائر", 60) || "زائر",
      message: sanitizeText(raw.message, 600),
      lang: sanitizeText(raw.lang || "ar", 8) || "ar",
      createdAt: raw.createdAt || new Date().toISOString(),
      status: raw.status === "reviewed" ? "reviewed" : "new",
      starred: Boolean(raw.starred),
      sig: raw.sig || ""
    };
    if (!item.sig) item.sig = signSuggestion(item);
    return item;
  }

  function sortNewestFirst(items) {
    return items.sort((a, b) => {
      const ta = Date.parse(a.createdAt || "") || 0;
      const tb = Date.parse(b.createdAt || "") || 0;
      return tb - ta;
    });
  }

  function readDeletedIds() {
    try {
      const raw = localStorage.getItem(DELETED_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function markDeletedId(id) {
    try {
      const set = readDeletedIds();
      set.add(id);
      localStorage.setItem(DELETED_KEY, JSON.stringify(Array.from(set)));
    } catch (e) {}
  }

  function readLocalVault() {
    try {
      const raw = localStorage.getItem(VAULT_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(normalizeItem).filter(Boolean) : [];
    } catch (e) {
      return [];
    }
  }

  function writeLocalVault(items) {
    try {
      const clean = sortNewestFirst(items.map(normalizeItem).filter(Boolean));
      localStorage.setItem(VAULT_KEY, JSON.stringify(clean));
      return true;
    } catch (e) {
      return false;
    }
  }

  /* --------------------------------------------------------------------------
     INDEXEDDB PERMANENT MIRROR (Survives localStorage clears / quota issues)
     -------------------------------------------------------------------------- */
  function openVaultDb() {
    return new Promise((resolve) => {
      if (typeof indexedDB === "undefined") return resolve(null);
      try {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE, { keyPath: "id" });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
  }

  async function idbReadAll() {
    const db = await openVaultDb();
    if (!db) return [];
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, "readonly");
        const store = tx.objectStore(IDB_STORE);
        const req = store.getAll();
        req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result.map(normalizeItem).filter(Boolean) : []);
        req.onerror = () => resolve([]);
      } catch (e) {
        resolve([]);
      }
    });
  }

  async function idbPutMany(items) {
    const db = await openVaultDb();
    if (!db || !Array.isArray(items)) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, "readwrite");
        const store = tx.objectStore(IDB_STORE);
        items.forEach(item => {
          const norm = normalizeItem(item);
          if (norm) store.put(norm);
        });
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (e) {
        resolve();
      }
    });
  }

  async function idbDelete(id) {
    const db = await openVaultDb();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (e) {
        resolve();
      }
    });
  }

  async function idbClear() {
    const db = await openVaultDb();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (e) {
        resolve();
      }
    });
  }

  /* --------------------------------------------------------------------------
     PERMANENT CLOUD SYNC ENGINE (Firebase RTDB / Supabase / Custom REST API)
     -------------------------------------------------------------------------- */
  function getActiveCloudConfig() {
    let savedFirebase = "";
    try {
      savedFirebase = (localStorage.getItem(CLOUD_URL_KEY) || "").trim();
    } catch (e) {}

    const firebaseDbUrl = (CLOUD_SYNC_CONFIG.firebaseDbUrl || savedFirebase || "").trim().replace(/\/+$/, "");
    const supabaseUrl = (CLOUD_SYNC_CONFIG.supabaseUrl || "").trim().replace(/\/+$/, "");
    const supabaseAnonKey = (CLOUD_SYNC_CONFIG.supabaseAnonKey || "").trim();
    const customApiUrl = (CLOUD_SYNC_CONFIG.customApiUrl || "").trim().replace(/\/+$/, "");

    if (firebaseDbUrl) return { provider: "firebase", url: firebaseDbUrl };
    if (supabaseUrl && supabaseAnonKey) {
      return {
        provider: "supabase",
        url: supabaseUrl,
        key: supabaseAnonKey,
        table: CLOUD_SYNC_CONFIG.supabaseTable || "jom_suggestions"
      };
    }
    if (customApiUrl) return { provider: "custom", url: customApiUrl };
    return { provider: "local", url: "" };
  }

  async function cloudFetchAll() {
    const cfg = getActiveCloudConfig();
    if (cfg.provider === "local" || typeof fetch !== "function") return null;

    try {
      if (cfg.provider === "firebase") {
        const res = await fetch(`${cfg.url}/jom_suggestions.json`, { cache: "no-store" });
        if (!res.ok) return null;
        const data = await res.json();
        if (!data || typeof data !== "object") return [];
        const arr = Array.isArray(data) ? data : Object.values(data);
        return arr.map(normalizeItem).filter(Boolean);
      }

      if (cfg.provider === "supabase") {
        const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}?select=*&order=createdAt.desc`, {
          headers: {
            apikey: cfg.key,
            Authorization: `Bearer ${cfg.key}`
          },
          cache: "no-store"
        });
        if (!res.ok) return null;
        const data = await res.json();
        return Array.isArray(data) ? data.map(normalizeItem).filter(Boolean) : [];
      }

      if (cfg.provider === "custom") {
        const res = await fetch(cfg.url, { cache: "no-store" });
        if (!res.ok) return null;
        const data = await res.json();
        const arr = Array.isArray(data) ? data : (Array.isArray(data.items) ? data.items : []);
        return arr.map(normalizeItem).filter(Boolean);
      }
    } catch (e) {
      return null;
    }
    return null;
  }

  async function cloudUpsertItem(item) {
    const cfg = getActiveCloudConfig();
    if (cfg.provider === "local" || typeof fetch !== "function") return false;
    try {
      if (cfg.provider === "firebase") {
        const res = await fetch(`${cfg.url}/jom_suggestions/${encodeURIComponent(item.id)}.json`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(item)
        });
        return res.ok;
      }

      if (cfg.provider === "supabase") {
        const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: cfg.key,
            Authorization: `Bearer ${cfg.key}`,
            Prefer: "resolution=merge-duplicates"
          },
          body: JSON.stringify(item)
        });
        return res.ok;
      }

      if (cfg.provider === "custom") {
        const res = await fetch(cfg.url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(item)
        });
        return res.ok;
      }
    } catch (e) {
      return false;
    }
    return false;
  }

  async function cloudDeleteItem(id) {
    const cfg = getActiveCloudConfig();
    if (cfg.provider === "local" || typeof fetch !== "function") return false;
    try {
      if (cfg.provider === "firebase") {
        const res = await fetch(`${cfg.url}/jom_suggestions/${encodeURIComponent(id)}.json`, {
          method: "DELETE"
        });
        return res.ok;
      }
      if (cfg.provider === "supabase") {
        const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}?id=eq.${encodeURIComponent(id)}`, {
          method: "DELETE",
          headers: {
            apikey: cfg.key,
            Authorization: `Bearer ${cfg.key}`
          }
        });
        return res.ok;
      }
      if (cfg.provider === "custom") {
        const res = await fetch(`${cfg.url}/${encodeURIComponent(id)}`, { method: "DELETE" });
        return res.ok;
      }
    } catch (e) {
      return false;
    }
    return false;
  }

  function mergeLists(lists, deletedSet) {
    const byId = new Map();
    lists.forEach(list => {
      if (!Array.isArray(list)) return;
      list.forEach(raw => {
        const item = normalizeItem(raw);
        if (!item) return;
        if (deletedSet && deletedSet.has(item.id)) return;
        if (!byId.has(item.id)) {
          byId.set(item.id, item);
        }
      });
    });
    return sortNewestFirst(Array.from(byId.values()));
  }

  async function hydrateAndSync() {
    const deleted = readDeletedIds();
    const localItems = readLocalVault();
    const idbItems = await idbReadAll();
    const cloudItems = await cloudFetchAll();

    // Merge localStorage + IndexedDB + Cloud without ever dropping items on network error
    const merged = mergeLists(
      [localItems, idbItems, Array.isArray(cloudItems) ? cloudItems : []],
      deleted
    );

    writeLocalVault(merged);
    await idbPutMany(merged);

    // If cloud is configured and reachable, push any local-only items up to cloud permanently
    if (Array.isArray(cloudItems)) {
      const cloudIds = new Set(cloudItems.map(x => x.id));
      const missingInCloud = merged.filter(x => !cloudIds.has(x.id));
      for (const item of missingInCloud) {
        await cloudUpsertItem(item);
      }
    }

    notifyListeners();
    return merged;
  }

  function checkRateLimit() {
    const now = Date.now();
    try {
      const raw = localStorage.getItem(RATE_KEY);
      const data = raw ? JSON.parse(raw) : { timestamps: [] };
      const recent = (Array.isArray(data.timestamps) ? data.timestamps : []).filter(t => now - t < 3600000);
      const last = recent.length > 0 ? recent[recent.length - 1] : 0;

      if (now - last < 8000) {
        const waitSec = Math.ceil((8000 - (now - last)) / 1000);
        return { ok: false, reason: "cooldown", waitSec };
      }
      if (recent.length >= 30) {
        return { ok: false, reason: "hourly_limit", waitSec: 60 };
      }
      return { ok: true, recent };
    } catch (e) {
      return { ok: true, recent: [] };
    }
  }

  function recordSubmissionTimestamp(recent) {
    try {
      const next = [...(recent || []), Date.now()].slice(-35);
      localStorage.setItem(RATE_KEY, JSON.stringify({ timestamps: next }));
    } catch (e) {}
  }

  /* --------------------------------------------------------------------------
     JOM BACKEND API (used automatically when the site is served by backend/server.js)
     -------------------------------------------------------------------------- */
  const API_BASE = (global.JOM_API_BASE || "/api").replace(/\/+$/, "");
  let serverProbe = null;

  function detectServer() {
    if (serverProbe) return serverProbe;
    const proto = global.location ? global.location.protocol : "";
    if ((proto !== "http:" && proto !== "https:") || typeof fetch !== "function") {
      serverProbe = Promise.resolve(false);
      return serverProbe;
    }
    serverProbe = (async () => {
      try {
        const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), 3000) : null;
        const res = await fetch(`${API_BASE}/health`, { cache: "no-store", signal: ctrl ? ctrl.signal : undefined });
        if (timer) clearTimeout(timer);
        if (!res.ok) return false;
        const data = await res.json();
        return Boolean(data && data.ok && data.service === "jom-backend");
      } catch (e) {
        return false;
      }
    })();
    return serverProbe;
  }

  async function apiRequest(method, path, body) {
    const opts = { method, credentials: "same-origin", cache: "no-store", headers: {} };
    if (body !== undefined) {
      opts.headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(body);
    }
    const res = await fetch(`${API_BASE}${path}`, opts);
    let data = null;
    try { data = await res.json(); } catch (e) { data = null; }
    return { status: res.status, ok: res.ok, data: data || {} };
  }

  const api = {
    available: detectServer,
    request: apiRequest
  };

  const JomSecurity = {
    pbkdf2Sha256Hex,
    sha256HexSync,
    timingSafeEqual,
    randomHex,
    sanitizeText,
    escapeHtml,
    api,

    vault: {
      /**
       * Submit a visitor suggestion. Sends it to the JOM backend when available,
       * otherwise falls back to the browser-only vault (addSuggestion).
       */
      async submitSuggestion({ name, message, lang = "ar" }) {
        if (await detectServer()) {
          try {
            const res = await apiRequest("POST", "/suggestions", { name, message, lang });
            if (res.ok && res.data.ok) return { ok: true, item: res.data.item };
            if (res.data && res.data.error) {
              return { ok: false, error: res.data.error, waitSec: res.data.waitSec };
            }
            return { ok: false, error: "server_error" };
          } catch (e) {
            return { ok: false, error: "network_error" };
          }
        }
        return JomSecurity.vault.addSuggestion({ name, message, lang });
      },

      storageKey: VAULT_KEY,

      getCloudStatus() {
        const cfg = getActiveCloudConfig();
        return {
          enabled: cfg.provider !== "local",
          provider: cfg.provider,
          url: cfg.url
        };
      },

      setFirebaseUrl(url) {
        const clean = String(url || "").trim().replace(/\/+$/, "");
        try {
          if (clean) localStorage.setItem(CLOUD_URL_KEY, clean);
          else localStorage.removeItem(CLOUD_URL_KEY);
        } catch (e) {}
        return hydrateAndSync();
      },

      subscribe(fn) {
        if (typeof fn === "function") listeners.add(fn);
        return () => listeners.delete(fn);
      },

      sync() {
        return hydrateAndSync();
      },

      addSuggestion({ name, message, lang = "ar" }) {
        const cleanName = sanitizeText(name, 60);
        const cleanMsg = sanitizeText(message, 600);

        if (cleanName.length < 2) return { ok: false, error: "name_short" };
        if (cleanMsg.length < 5) return { ok: false, error: "msg_short" };

        const rate = checkRateLimit();
        if (!rate.ok) return { ok: false, error: rate.reason, waitSec: rate.waitSec };

        const item = {
          id: "SUG-" + randomHex(4).toUpperCase(),
          name: cleanName,
          message: cleanMsg,
          lang: sanitizeText(lang, 8) || "ar",
          createdAt: new Date().toISOString(),
          status: "new",
          starred: false
        };
        item.sig = signSuggestion(item);

        const list = readLocalVault();
        list.unshift(item);
        const saved = writeLocalVault(list);
        if (!saved) return { ok: false, error: "storage_failed" };

        // Mirror permanently to IndexedDB + Cloud Database (non-blocking)
        idbPutMany([item]).catch(() => {});
        cloudUpsertItem(item).catch(() => {});

        recordSubmissionTimestamp(rate.recent);
        broadcastUpdate();
        return { ok: true, item };
      },

      getAll() {
        return readLocalVault().map(item => ({
          ...item,
          verified: Boolean(item.sig && timingSafeEqual(item.sig, signSuggestion(item)))
        }));
      },

      updateStatus(id, status) {
        const list = readLocalVault();
        const target = list.find(x => x.id === id);
        if (!target) return false;
        target.status = status === "reviewed" ? "reviewed" : "new";
        const ok = writeLocalVault(list);
        idbPutMany([target]).catch(() => {});
        cloudUpsertItem(target).catch(() => {});
        broadcastUpdate();
        return ok;
      },

      toggleStar(id) {
        const list = readLocalVault();
        const target = list.find(x => x.id === id);
        if (!target) return false;
        target.starred = !target.starred;
        const ok = writeLocalVault(list);
        idbPutMany([target]).catch(() => {});
        cloudUpsertItem(target).catch(() => {});
        broadcastUpdate();
        return ok;
      },

      deleteById(id) {
        markDeletedId(id);
        const list = readLocalVault().filter(x => x.id !== id);
        const ok = writeLocalVault(list);
        idbDelete(id).catch(() => {});
        cloudDeleteItem(id).catch(() => {});
        broadcastUpdate();
        return ok;
      },

      clearAll() {
        const ok = writeLocalVault([]);
        idbClear().catch(() => {});
        broadcastUpdate();
        return ok;
      }
    }
  };

  global.JomSecurity = Object.freeze(JomSecurity);
})(window);
