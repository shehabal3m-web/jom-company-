"use strict";

/**
 * Picks the storage backend:
 *  - Upstash Redis when its REST URL/token are set (always the case on Vercel)
 *  - SQLite file otherwise (local / VPS)
 */
let store = null;

function getStore() {
  if (store) return store;
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    store = require("./store-redis").createRedisStore(url, token);
  } else if (process.env.VERCEL) {
    throw new Error("Upstash Redis is not configured: set KV_REST_API_URL and KV_REST_API_TOKEN (Vercel → Storage → Upstash).");
  } else {
    store = require("./store-sqlite").createSqliteStore();
  }
  return store;
}

module.exports = { getStore };
