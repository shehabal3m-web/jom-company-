/**
 * JOM backend — local / VPS server (requires Node >= 22.13).
 *
 * - Serves the static website from ../سياحه
 * - Serves the /api endpoints from lib/core.js
 *   (SQLite by default; Upstash Redis if KV_REST_API_URL/KV_REST_API_TOKEN are set)
 *
 * On Vercel the same API runs from api/handler.js instead.
 */

"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

loadDotEnv(path.join(__dirname, ".env"));

const { apiEntry, getCredentials } = require("./lib/core");
const { getStore } = require("./lib/store");

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "0.0.0.0";
const SITE_ROOT = path.resolve(process.env.SITE_ROOT || path.join(__dirname, "..", "سياحه"));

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
const server = http.createServer((req, res) => {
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

  if (pathname.startsWith("/api/")) {
    apiEntry(req, res, pathname);
  } else {
    serveStatic(req, res, pathname);
  }
});

getStore();
getCredentials().then(() => {
  console.log(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD
    ? "[jom] Using admin credentials from environment."
    : "[jom] Using the dashboard's existing admin credentials (set ADMIN_USERNAME/ADMIN_PASSWORD to override).");
  server.listen(PORT, HOST, () => {
    console.log(`[jom] Serving ${SITE_ROOT}`);
    console.log(`[jom] http://localhost:${PORT}  (admin: /jomcompanyadmindashboard/)`);
  });
});
