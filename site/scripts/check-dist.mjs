#!/usr/bin/env node
// Checks the built website: every internal href must resolve to a built page or file,
// and every #anchor must exist on the target page. Run after `astro build`.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist");
const base = (process.env.SITE_BASE ?? "/").replace(/\/$/, "");

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? htmlFiles(p) : e.name.endsWith(".html") ? [p] : [];
  });
}

const pages = new Map();
for (const file of htmlFiles(dist)) {
  const html = fs.readFileSync(file, "utf8");
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  pages.set(file, { html, ids });
}

function resolveTarget(fromFile, href) {
  const [p, anchor] = href.split("#");
  let abs;
  if (p === "") abs = fromFile;
  else if (p.startsWith("/")) {
    if (base && !p.startsWith(base + "/")) return { error: "does not start with the site base" };
    abs = path.join(dist, p.slice(base.length));
  } else abs = path.resolve(path.dirname(fromFile), p);
  if (fs.existsSync(abs) && fs.statSync(abs).isDirectory()) abs = path.join(abs, "index.html");
  if (!fs.existsSync(abs)) return { error: "is broken" };
  return { abs, anchor: anchor ? decodeURIComponent(anchor) : null };
}

const errors = [];
let checked = 0;
for (const [file, { html }] of pages) {
  const rel = path.relative(dist, file);
  for (const [, href] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(href)) continue;
    checked++;
    const t = resolveTarget(file, href);
    if (t.error) { errors.push(`${rel}: ${href} ${t.error}`); continue; }
    if (t.anchor && t.abs.endsWith(".html") && !pages.get(t.abs)?.ids.has(t.anchor)) {
      errors.push(`${rel}: ${href} points at a missing anchor`);
    }
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} broken link(s) in the built site:`);
  for (const e of [...new Set(errors)]) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ ${checked} internal links across ${pages.size} pages resolve.`);
