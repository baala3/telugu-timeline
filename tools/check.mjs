#!/usr/bin/env node
// Verifies the repository's invariants. Exits non-zero on any violation.
//   1. data/*.yaml is valid (schema, ids, ordering, citations; see tools/lib/corpus.mjs)
//   2. generated files are up to date with the data (run `npm run generate` to fix)
//   3. every internal Markdown link resolves, including #anchors into SOURCES.md and timeline/
//   4. citation links use the source's short label
//   5. every corpus document has the standard shape and is reachable from README.md
//   6. every source in the bibliography is cited somewhere

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT, loadData } from "./lib/corpus.mjs";
import { buildOutputs, staleTimelineFiles } from "./generate.mjs";
import {
  ROOT_DOCS, CONTENTS_START, CONTENTS_END,
  corpusFiles, links, isExternal, anchors, resolveLink,
} from "./lib/markdown.mjs";

export function runChecks() {
  const errors = [];
  const data = loadData();
  if (data.errors.length) return { errors: data.errors, data };

  const outputs = buildOutputs(data);
  for (const [rel, text] of outputs) {
    const abs = path.join(ROOT, rel);
    const current = fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : null;
    if (current !== text) errors.push(`${rel}: out of date with data/ (run \`npm run generate\`)`);
  }
  for (const rel of staleTimelineFiles(outputs)) errors.push(`${rel}: no longer matches an era (run \`npm run generate\`)`);

  // Check the documents as they will be after generation, so one run reports everything.
  const docs = new Map();
  const read = (rel) => outputs.get(rel) ?? fs.readFileSync(path.join(ROOT, rel), "utf8");
  for (const rel of ROOT_DOCS) {
    if (outputs.has(rel) || fs.existsSync(path.join(ROOT, rel))) docs.set(rel, read(rel));
    else errors.push(`${rel}: missing`);
  }
  for (const rel of outputs.keys()) if (rel.startsWith("timeline/")) docs.set(rel, read(rel));
  for (const rel of corpusFiles()) docs.set(rel, read(rel));

  const sourcesByKey = new Map(data.sources.map((s) => [s.key, s]));
  const eraIds = new Set(data.eras.map((e) => e.id));
  const anchorCache = new Map();
  const anchorsOf = (rel) => {
    if (!anchorCache.has(rel)) anchorCache.set(rel, anchors(docs.get(rel)));
    return anchorCache.get(rel);
  };
  const citedInDocs = new Set();
  const edges = new Map();

  for (const [rel, text] of docs) {
    const targets = [];
    for (const { text: label, target } of links(text)) {
      if (isExternal(target)) continue;
      const where = `${rel}: link to ${target}`;
      if (target.startsWith("/")) { errors.push(`${where} must be relative`); continue; }
      const { path: to, anchor } = resolveLink(rel, target);
      const abs = path.join(ROOT, to);
      if (!fs.existsSync(abs) && !docs.has(to)) { errors.push(`${where} is broken`); continue; }
      let doc = to;
      if (!docs.has(to) && fs.statSync(abs).isDirectory()) {
        const readme = path.posix.join(to, "README.md");
        doc = docs.has(readme) ? readme : null;
      }
      if (doc) targets.push(doc);
      if (anchor === null) continue;
      if (!doc || !docs.has(doc)) { errors.push(`${where}: anchors are only checked in corpus Markdown`); continue; }
      if (!anchorsOf(doc).has(anchor)) { errors.push(`${where}: no anchor #${anchor} in ${doc}`); continue; }
      if (doc === "SOURCES.md") {
        citedInDocs.add(anchor);
        const s = sourcesByKey.get(anchor);
        if (s && label !== s.short) errors.push(`${where}: citation text should be "${s.short}", found "${label}"`);
      }
    }
    edges.set(rel, targets);
  }

  // Shape of corpus documents.
  for (const [rel, text] of docs) {
    if (!rel.startsWith("corpus/")) continue;
    if (!text.startsWith("# ")) errors.push(`${rel}: must start with an H1 title`);
    const isReadme = path.posix.basename(rel) === "README.md";
    if (isReadme) {
      if (!text.includes(CONTENTS_START) || !text.includes(CONTENTS_END)) {
        errors.push(`${rel}: section READMEs need ${CONTENTS_START} and ${CONTENTS_END} markers`);
      }
    } else if (!/^## Sources$/m.test(text)) {
      errors.push(`${rel}: needs a "## Sources" section`);
    }
  }
  const sectionDirs = fs.readdirSync(path.join(ROOT, "corpus"), { withFileTypes: true }).filter((d) => d.isDirectory());
  for (const d of sectionDirs) {
    if (!fs.existsSync(path.join(ROOT, "corpus", d.name, "README.md"))) errors.push(`corpus/${d.name}: missing README.md`);
  }

  // Reachability from the README.
  const seen = new Set(["README.md"]);
  const queue = ["README.md"];
  while (queue.length) for (const next of edges.get(queue.shift()) ?? []) {
    if (!seen.has(next) && docs.has(next)) { seen.add(next); queue.push(next); }
  }
  for (const rel of docs.keys()) if (!seen.has(rel)) errors.push(`${rel}: not reachable from README.md`);

  // Every source earns its place.
  for (const s of data.sources) {
    if (!s.citedBy.length && !s.readBy.length && !citedInDocs.has(s.key)) errors.push(`data/sources.yaml (${s.key}): never cited`);
  }

  const unverified = data.events.filter((e) => e.status !== "verified").length;
  return {
    errors,
    data,
    summary: `${data.events.length} events in ${eraIds.size} eras, ${data.sources.length} sources, ${docs.size} documents; ${unverified} events awaiting verification.`,
  };
}

function main() {
  const { errors, summary } = runChecks();
  if (errors.length) {
    console.error(`✗ ${errors.length} problem(s):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`✓ All checks passed. ${summary}`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
