"use strict";

/**
 * Upstash Redis store (REST API, no dependencies).
 *
 * Keys:
 *   jom:suggestions          hash  id -> JSON
 *   jom:audit                list  JSON entries (newest first, capped at 1000)
 *   jom:visits:total         int
 *   jom:visits:day:<date>    int   (expires after 3 days)
 *   jom:secret               string
 *   jom:sess:<tokenHash>     "1"   (TTL = session lifetime)
 *   jom:lock:<ip>            JSON  (TTL 24h)
 *   jom:rate:sug:<ip>        JSON  timestamps (TTL 1h)
 *   jom:rate:visit:<ip>      "1"   (TTL 30 min)
 */

const crypto = require("node:crypto");

const P = "jom:";

function createRedisStore(baseUrl, token) {
  const url = baseUrl.replace(/\/+$/, "");

  async function cmd(...args) {
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(args)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.error) throw new Error(`Redis ${args[0]} failed: ${data.error || res.status}`);
    return data.result;
  }

  async function pipeline(commands) {
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands)
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !Array.isArray(data)) throw new Error(`Redis pipeline failed: ${res.status}`);
    return data.map(d => d.result);
  }

  const parse = (s) => { try { return s ? JSON.parse(s) : null; } catch { return null; } };

  let secretPromise = null;

  return {
    kind: "redis",

    getSecret() {
      if (process.env.JOM_SECRET) return Promise.resolve(process.env.JOM_SECRET);
      if (!secretPromise) {
        secretPromise = (async () => {
          await cmd("SET", P + "secret", crypto.randomBytes(32).toString("hex"), "NX");
          return cmd("GET", P + "secret");
        })().catch(err => { secretPromise = null; throw err; });
      }
      return secretPromise;
    },

    // Suggestions
    async insertSuggestion(row) { await cmd("HSET", P + "suggestions", row.id, JSON.stringify(row)); },
    async updateSuggestion(row) { await cmd("HSET", P + "suggestions", row.id, JSON.stringify(row)); },
    async getSuggestion(id) { return parse(await cmd("HGET", P + "suggestions", id)); },
    async deleteSuggestion(id) { return (await cmd("HDEL", P + "suggestions", id)) > 0; },
    async listSuggestions() {
      const flat = (await cmd("HGETALL", P + "suggestions")) || [];
      const out = [];
      for (let i = 1; i < flat.length; i += 2) {
        const row = parse(flat[i]);
        if (row) out.push(row);
      }
      return out;
    },

    // Places (admin-managed)
    async putPlace(p) { await cmd("HSET", P + "places", p.id, JSON.stringify(p)); },
    async putPlaces(list) {
      if (!list.length) return;
      await cmd("HSET", P + "places", ...list.flatMap(p => [p.id, JSON.stringify(p)]));
    },
    async getFlag(key) { return cmd("GET", P + "flag:" + key); },
    async setFlag(key, value) { await cmd("SET", P + "flag:" + key, String(value)); },
    async getPlace(id) { return parse(await cmd("HGET", P + "places", id)); },
    async deletePlace(id) { return (await cmd("HDEL", P + "places", id)) > 0; },
    async listPlaces() {
      const flat = (await cmd("HGETALL", P + "places")) || [];
      const out = [];
      for (let i = 1; i < flat.length; i += 2) {
        const p = parse(flat[i]);
        if (p) out.push(p);
      }
      return out;
    },

    // Audit log
    async addAudit(entry) {
      await pipeline([["LPUSH", P + "audit", JSON.stringify(entry)], ["LTRIM", P + "audit", "0", "999"]]);
    },
    async listAudit(limit) {
      return ((await cmd("LRANGE", P + "audit", "0", String(limit - 1))) || []).map(parse).filter(Boolean);
    },
    async clearAudit() { await cmd("DEL", P + "audit"); },

    // Visits
    async claimVisit(ip, windowMs) {
      return (await cmd("SET", P + "rate:visit:" + ip, "1", "NX", "PX", String(windowMs))) === "OK";
    },
    async bumpVisit(day) {
      await pipeline([
        ["INCR", P + "visits:total"],
        ["INCR", P + "visits:day:" + day],
        ["EXPIRE", P + "visits:day:" + day, String(120 * 86400)]
      ]);
    },
    async getVisitsByDays(days) {
      const vals = await cmd("MGET", ...days.map(d => P + "visits:day:" + d));
      return (vals || []).map(v => Number(v) || 0);
    },
    async getVisits(day) {
      const [total, today] = await pipeline([["GET", P + "visits:total"], ["GET", P + "visits:day:" + day]]);
      return { total: Number(total) || 0, today: Number(today) || 0 };
    },

    // Sessions
    async createSession(key, ttlMs) { await cmd("SET", P + "sess:" + key, "1", "PX", String(ttlMs)); },
    async touchSession(key, ttlMs) { return (await cmd("PEXPIRE", P + "sess:" + key, String(ttlMs))) === 1; },
    async deleteSession(key) { await cmd("DEL", P + "sess:" + key); },

    // Login lockout
    async getLock(ip) { return parse(await cmd("GET", P + "lock:" + ip)); },
    async setLock(ip, lock) { await cmd("SET", P + "lock:" + ip, JSON.stringify(lock), "EX", String(86400)); },
    async deleteLock(ip) { await cmd("DEL", P + "lock:" + ip); },

    // Suggestion rate limit
    async getRate(ip) { return parse(await cmd("GET", P + "rate:sug:" + ip)) || []; },
    async setRate(ip, timestamps) { await cmd("SET", P + "rate:sug:" + ip, JSON.stringify(timestamps), "EX", "3600"); }
  };
}

module.exports = { createRedisStore };
