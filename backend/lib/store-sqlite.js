"use strict";

/**
 * SQLite store for local / VPS use (requires Node >= 22.13 for node:sqlite).
 * Sessions, lockouts and rate limits are kept in memory (single process).
 */

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

function createSqliteStore() {
  const { DatabaseSync } = require("node:sqlite");
  const dbPath = path.resolve(process.env.DB_PATH || path.join(__dirname, "..", "data", "jom.db"));
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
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
    CREATE TABLE IF NOT EXISTS places (
      id   TEXT PRIMARY KEY,
      data TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS meta (
      key   TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);
  console.log(`[jom] SQLite database: ${dbPath}`);

  const secret = (() => {
    if (process.env.JOM_SECRET) return process.env.JOM_SECRET;
    const row = db.prepare("SELECT value FROM meta WHERE key = 'secret'").get();
    if (row) return row.value;
    const s = crypto.randomBytes(32).toString("hex");
    db.prepare("INSERT INTO meta (key, value) VALUES ('secret', ?)").run(s);
    return s;
  })();

  const stmt = {
    insertSuggestion: db.prepare(`INSERT INTO suggestions (id, name, message, lang, created_at, status, starred, ip_hash, sig)
                                  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`),
    listSuggestions: db.prepare("SELECT * FROM suggestions"),
    getSuggestion: db.prepare("SELECT * FROM suggestions WHERE id = ?"),
    updateSuggestion: db.prepare("UPDATE suggestions SET status = ?, starred = ? WHERE id = ?"),
    deleteSuggestion: db.prepare("DELETE FROM suggestions WHERE id = ?"),
    putPlace: db.prepare("INSERT INTO places (id, data) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data"),
    getPlace: db.prepare("SELECT data FROM places WHERE id = ?"),
    deletePlace: db.prepare("DELETE FROM places WHERE id = ?"),
    listPlaces: db.prepare("SELECT data FROM places"),
    insertAudit: db.prepare("INSERT INTO audit_log (level, message, ip, at) VALUES (?, ?, ?, ?)"),
    listAudit: db.prepare("SELECT level, message, ip, at FROM audit_log ORDER BY id DESC LIMIT ?"),
    clearAudit: db.prepare("DELETE FROM audit_log"),
    trimAudit: db.prepare("DELETE FROM audit_log WHERE id NOT IN (SELECT id FROM audit_log ORDER BY id DESC LIMIT 1000)"),
    bumpVisit: db.prepare("INSERT INTO visits (day, count) VALUES (?, 1) ON CONFLICT(day) DO UPDATE SET count = count + 1"),
    visitsToday: db.prepare("SELECT count FROM visits WHERE day = ?"),
    visitsTotal: db.prepare("SELECT COALESCE(SUM(count), 0) AS total FROM visits")
  };

  const fromRow = (r) => r && ({
    id: r.id, name: r.name, message: r.message, lang: r.lang, createdAt: r.created_at,
    status: r.status, starred: Boolean(r.starred), ipHash: r.ip_hash, sig: r.sig
  });

  // In-memory, single-process state
  const sessions = new Map();     // key -> expiresAt
  const locks = new Map();        // ip -> lock
  const rates = new Map();        // ip -> timestamps
  const visitClaims = new Map();  // ip -> until

  setInterval(() => {
    const now = Date.now();
    for (const [k, exp] of sessions) if (now > exp) sessions.delete(k);
    for (const [ip, until] of visitClaims) if (now > until) visitClaims.delete(ip);
    for (const [ip, ts] of rates) if (!ts.some(t => now - t < 3600000)) rates.delete(ip);
    for (const [ip, l] of locks) if (!l.failed && now > l.lockedUntil + 86400000) locks.delete(ip);
  }, 5 * 60000).unref();

  return {
    kind: "sqlite",

    async getSecret() { return secret; },

    async insertSuggestion(r) {
      stmt.insertSuggestion.run(r.id, r.name, r.message, r.lang, r.createdAt, r.status, r.starred ? 1 : 0, r.ipHash || null, r.sig);
    },
    async updateSuggestion(r) { stmt.updateSuggestion.run(r.status, r.starred ? 1 : 0, r.id); },
    async getSuggestion(id) { return fromRow(stmt.getSuggestion.get(id)); },
    async deleteSuggestion(id) { return stmt.deleteSuggestion.run(id).changes > 0; },
    async listSuggestions() { return stmt.listSuggestions.all().map(fromRow); },

    async putPlace(p) { stmt.putPlace.run(p.id, JSON.stringify(p)); },
    async putPlaces(list) {
      db.exec("BEGIN");
      try {
        list.forEach(p => stmt.putPlace.run(p.id, JSON.stringify(p)));
        db.exec("COMMIT");
      } catch (err) {
        db.exec("ROLLBACK");
        throw err;
      }
    },
    async getFlag(key) { return db.prepare("SELECT value FROM meta WHERE key = ?").get("flag:" + key)?.value || null; },
    async setFlag(key, value) {
      db.prepare("INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run("flag:" + key, String(value));
    },
    async getPlace(id) { const r = stmt.getPlace.get(id); return r ? JSON.parse(r.data) : null; },
    async deletePlace(id) { return stmt.deletePlace.run(id).changes > 0; },
    async listPlaces() { return stmt.listPlaces.all().map(r => JSON.parse(r.data)); },

    async addAudit(e) { stmt.insertAudit.run(e.level, e.message, e.ip || null, e.at); stmt.trimAudit.run(); },
    async listAudit(limit) { return stmt.listAudit.all(limit); },
    async clearAudit() { stmt.clearAudit.run(); },

    async claimVisit(ip, windowMs) {
      if ((visitClaims.get(ip) || 0) > Date.now()) return false;
      visitClaims.set(ip, Date.now() + windowMs);
      return true;
    },
    async bumpVisit(day) { stmt.bumpVisit.run(day); },
    async getVisitsByDays(days) {
      return days.map(d => Number(stmt.visitsToday.get(d)?.count || 0));
    },
    async getVisits(day) {
      return {
        total: Number(stmt.visitsTotal.get().total) || 0,
        today: Number(stmt.visitsToday.get(day)?.count || 0)
      };
    },

    async createSession(key, ttlMs) { sessions.set(key, Date.now() + ttlMs); },
    async touchSession(key, ttlMs) {
      const exp = sessions.get(key);
      if (!exp || Date.now() > exp) { sessions.delete(key); return false; }
      sessions.set(key, Date.now() + ttlMs);
      return true;
    },
    async deleteSession(key) { sessions.delete(key); },

    async getLock(ip) { return locks.get(ip) ? { ...locks.get(ip) } : null; },
    async setLock(ip, lock) { locks.set(ip, { ...lock }); },
    async deleteLock(ip) { locks.delete(ip); },

    async getRate(ip) { return [...(rates.get(ip) || [])]; },
    async setRate(ip, ts) { rates.set(ip, ts); }
  };
}

module.exports = { createSqliteStore };
