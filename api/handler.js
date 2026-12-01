// Vercel serverless entry: every /api/* request is rewritten here (see vercel.json).
"use strict";

const { apiEntry } = require("../backend/lib/core");

module.exports = async (req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  const url = new URL(req.url, "http://localhost");
  // Original path is passed by the rewrite as ?__path=...
  const sub = url.searchParams.get("__path");
  const pathname = sub !== null ? "/api/" + sub.replace(/^\/+/, "") : url.pathname;
  await apiEntry(req, res, pathname);
};
