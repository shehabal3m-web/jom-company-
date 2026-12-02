// Copies the website (سياحه/) into public/ for Vercel, leaving out dev-only folders.
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..", "..");
const src = path.join(root, "سياحه");
const out = path.join(root, "public");
const SKIP = new Set(["scratch"]);

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, {
  recursive: true,
  filter: (p) => {
    const rel = path.relative(src, p);
    const first = rel.split(path.sep)[0];
    return !SKIP.has(first) && !path.basename(p).startsWith(".");
  }
});
console.log(`Built static site: ${path.relative(root, out)}/`);
