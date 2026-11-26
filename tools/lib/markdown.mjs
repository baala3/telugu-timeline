// Markdown helpers shared by the generator, the checker and the website:
// which files make up the corpus, how links are found, and how anchors are named.

import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./corpus.mjs";

/** Root-level Markdown files that belong to the corpus (CLAUDE.md is tooling, not content). */
export const ROOT_DOCS = ["README.md", "AGENTS.md", "TIMELINE.md", "SOURCES.md"];
export const CONTENTS_START = "<!-- contents:start -->";
export const CONTENTS_END = "<!-- contents:end -->";

function walk(dirRel) {
  const out = [];
  const abs = path.join(ROOT, dirRel);
  if (!fs.existsSync(abs)) return out;
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const rel = path.posix.join(dirRel, entry.name);
    if (entry.isDirectory()) out.push(...walk(rel));
    else if (entry.name.endsWith(".md")) out.push(rel);
  }
  return out;
}

/** Every corpus/**.md file, sorted, with README.md first in each directory. */
export function corpusFiles() {
  return walk("corpus").sort(compareDocPaths);
}

export function compareDocPaths(a, b) {
  const da = path.posix.dirname(a), db = path.posix.dirname(b);
  if (da !== db) return da < db ? -1 : 1;
  const ra = path.posix.basename(a) === "README.md", rb = path.posix.basename(b) === "README.md";
  if (ra !== rb) return ra ? -1 : 1;
  return a < b ? -1 : a > b ? 1 : 0;
}

/** The text of the first "# " heading, with Markdown emphasis removed. */
export function h1(text) {
  const line = text.split("\n").find((l) => l.startsWith("# "));
  return line ? line.slice(2).replace(/[*_`]/g, "").trim() : null;
}

/** Remove fenced code blocks and inline code so example links in them are not checked. */
function stripCode(text) {
  return text.replace(/^```[\s\S]*?^```/gm, "").replace(/`[^`\n]*`/g, "");
}

/** All inline Markdown links: [{ text, target }]. */
export function links(text) {
  const out = [];
  const re = /\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  for (const m of stripCode(text).matchAll(re)) out.push({ text: m[1], target: m[2] });
  return out;
}

export const isExternal = (t) => /^(https?:|mailto:)/.test(t);

/** GitHub-style heading slug, kept Unicode-aware so Telugu headings work. */
export function slug(heading) {
  return heading
    .toLowerCase()
    .replace(/[*_`]/g, "")
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s/g, "-");
}

/** Anchors a document defines: heading slugs plus explicit <a id="..."> tags. */
export function anchors(text) {
  const out = new Set();
  const counts = new Map();
  for (const line of stripCode(text).split("\n")) {
    const m = /^#{1,6}\s+(.*)$/.exec(line);
    if (!m) continue;
    const base = slug(m[1]);
    const n = counts.get(base) ?? 0;
    counts.set(base, n + 1);
    out.add(n === 0 ? base : `${base}-${n}`);
  }
  for (const m of text.matchAll(/<a id="([^"]+)"><\/a>/g)) out.add(m[1]);
  return out;
}

/** Resolve a relative link from a document to a repo-relative path and anchor. */
export function resolveLink(fromRel, target) {
  const [p, anchor = null] = target.split("#");
  if (p === "") return { path: fromRel, anchor };
  let rel = path.posix.normalize(path.posix.join(path.posix.dirname(fromRel), decodeURIComponent(p)));
  if (rel.endsWith("/")) rel = rel.slice(0, -1);
  return { path: rel, anchor };
}

/** Replace the generated contents block of a README, or return null when the markers are missing. */
export function replaceContents(text, body) {
  const start = text.indexOf(CONTENTS_START);
  const end = text.indexOf(CONTENTS_END);
  if (start < 0 || end < start) return null;
  return text.slice(0, start + CONTENTS_START.length) + "\n" + body + "\n" + text.slice(end);
}
