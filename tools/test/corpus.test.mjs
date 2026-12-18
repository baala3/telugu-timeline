import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import YAML from "yaml";
import { loadData, formatWhen, formatEraSpan, isRomanized } from "../lib/corpus.mjs";

const ERAS = [
  { id: "00-early", title: "Early", te: "ప్రాచీన", end: 0, summary: "Before." },
  { id: "01-late", title: "Late", te: "ఆధునిక", start: 0, summary: "After." },
];
const SOURCES = [
  { key: "src-a", short: "A 2000", kind: "secondary", title: "Book A", year: 2000 },
  { key: "src-b", short: "B 2001", kind: "primary", title: "Text B" },
];
const event = (over = {}) => ({
  id: "an-event", kind: "literature", year: 10, title: "Something", summary: "It happened.",
  sources: ["src-a"], status: "unverified", ...over,
});

/** Write a throwaway repository with the given data and return its root. */
function fixture({ eras = ERAS, sources = SOURCES, glossary, events = {}, files = {} } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "telugu-timeline-test-"));
  fs.mkdirSync(path.join(root, "data/events"), { recursive: true });
  fs.writeFileSync(path.join(root, "data/eras.yaml"), YAML.stringify(eras));
  fs.writeFileSync(path.join(root, "data/sources.yaml"), YAML.stringify(sources));
  if (glossary) fs.writeFileSync(path.join(root, "data/glossary.yaml"), YAML.stringify(glossary));
  for (const era of eras) {
    fs.writeFileSync(path.join(root, `data/events/${era.id}.yaml`), YAML.stringify(events[era.id] ?? []));
  }
  for (const [rel, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), text);
  }
  return root;
}

const errorsFor = (opts) => loadData({ root: fixture(opts) }).errors;
const expectError = (opts, pattern) => {
  const errors = errorsFor(opts);
  assert.ok(errors.some((e) => pattern.test(e)), `expected an error matching ${pattern}, got:\n${errors.join("\n")}`);
};

test("valid fixture loads cleanly and links sources back to events", () => {
  const data = loadData({ root: fixture({ events: { "01-late": [event()] } }) });
  assert.deepEqual(data.errors, []);
  assert.equal(data.events[0].era, "01-late");
  assert.equal(data.events[0].when, "10 CE");
  assert.deepEqual(data.sources.find((s) => s.key === "src-a").citedBy, ["an-event"]);
});

test("rejects an unknown source key", () => {
  expectError({ events: { "01-late": [event({ sources: ["nope"] })] } }, /unknown source "nope"/);
});

test("rejects unknown fields so typos do not pass silently", () => {
  expectError({ events: { "01-late": [event({ summery: "typo" })] } }, /unknown field "summery"/);
});

test("disputed events must record variants", () => {
  expectError({ events: { "01-late": [event({ tags: ["disputed"] })] } }, /disputed but records no variants/);
  const ok = errorsFor({ events: { "01-late": [event({ tags: ["disputed"], variants: [{ claim: "Other view.", sources: ["src-b"] }] })] } });
  assert.deepEqual(ok, []);
});

test("event years must fall inside their era", () => {
  expectError({ events: { "01-late": [event({ year: -5 })] } }, /before the era starts/);
  expectError({ events: { "00-early": [event({ year: 0 })] } }, /not before the era ends/);
});

test("events must be in year order, undated first", () => {
  const a = event({ id: "a", year: 20 }), b = event({ id: "b", year: 10 });
  expectError({ events: { "01-late": [a, b] } }, /out of order/);
  const undated = event({ id: "c", year: undefined });
  expectError({ events: { "01-late": [a, undated] } }, /out of order/);
});

test("ids are unique across eras", () => {
  expectError({ events: { "00-early": [event({ year: -1 })], "01-late": [event()] } }, /duplicate id/);
});

test("verified events need a verification date", () => {
  expectError({ events: { "01-late": [event({ status: "verified" })] } }, /verified_on/);
  const sources = [{ key: "src-a", loc: "p. 4" }];
  assert.deepEqual(errorsFor({ events: { "01-late": [event({ status: "verified", verified_on: "2026-11-26", sources })] } }), []);
});

test("verified events give a location for every citation, variants included", () => {
  const base = { status: "verified", verified_on: "2026-11-26" };
  expectError({ events: { "01-late": [event({ ...base })] } }, /citation of "src-a" has no loc/);
  const variants = [{ claim: "Other view.", sources: ["src-b"] }];
  expectError({ events: { "01-late": [event({ ...base, sources: [{ key: "src-a", loc: "p. 1" }], variants })] } }, /citation of "src-b" has no loc/);
});

test("further reading must name known sources and counts as use", () => {
  expectError({ events: { "01-late": [event({ reading: ["nope"] })] } }, /unknown reading source "nope"/);
  const data = loadData({ root: fixture({ events: { "01-late": [event({ reading: ["src-b"] })] } }) });
  assert.deepEqual(data.errors, []);
  assert.deepEqual(data.sources.find((s) => s.key === "src-b").readBy, ["an-event"]);
});

test("terms must exist in the glossary, and every glossary term must be used", () => {
  const glossary = [{ key: "brahmana", term: "Brahmana", note: "A Vedic prose text." }];
  expectError({ glossary, events: { "01-late": [event({ terms: ["nope"] })] } }, /unknown term "nope"/);
  expectError({ glossary, events: { "01-late": [event()] } }, /brahmana\): no event uses this term/);
  assert.deepEqual(errorsFor({ glossary, events: { "01-late": [event({ terms: ["brahmana"] })] } }), []);
});

test("images are credited Commons files", () => {
  const image = { file: "Map.png", caption: "A map.", credit: "Someone", license: "CC BY-SA 4.0" };
  assert.deepEqual(errorsFor({ events: { "01-late": [event({ image })] } }), []);
  expectError({ events: { "01-late": [event({ image: { ...image, file: "File:Map.png" } })] } }, /Commons file name/);
  expectError({ events: { "01-late": [event({ image: { ...image, credit: undefined } })] } }, /image needs credit/);
});

test("detail must point at an existing corpus file", () => {
  expectError({ events: { "01-late": [event({ detail: "corpus/missing.md" })] } }, /does not exist/);
  const ok = errorsFor({ events: { "01-late": [event({ detail: "corpus/x.md" })] }, files: { "corpus/x.md": "# X\n" } });
  assert.deepEqual(ok, []);
});

test("every event needs a known kind", () => {
  expectError({ events: { "01-late": [event({ kind: "poetry" })] } }, /kind must be one of/);
  expectError({ events: { "01-late": [event({ kind: undefined })] } }, /kind must be one of/);
});

test("te fields must contain Telugu script", () => {
  expectError({ events: { "01-late": [event({ te: "not telugu" })] } }, /te must be Telugu script/);
});

test("eras must be contiguous and numbered by position", () => {
  expectError({ eras: [ERAS[0], { ...ERAS[1], start: 5 }] }, /must equal the previous era's end/);
  expectError({ eras: [ERAS[0], { ...ERAS[1], id: "05-late" }] }, /must start with its position "01-"/);
});

test("every era needs an events file and no orphan files are allowed", () => {
  const root = fixture();
  fs.rmSync(path.join(root, "data/events/00-early.yaml"));
  fs.writeFileSync(path.join(root, "data/events/99-ghost.yaml"), "[]\n");
  const { errors } = loadData({ root });
  assert.ok(errors.some((e) => /00-early.yaml: missing/.test(e)));
  assert.ok(errors.some((e) => /99-ghost.yaml: no era/.test(e)));
});

test("date formatting", () => {
  assert.equal(formatWhen({ year: -300, approx: true }), "c. 300 BCE");
  assert.equal(formatWhen({ year: 575, approx: true }), "c. 575 CE");
  assert.equal(formatWhen({ year: 1022, end: 1061 }), "1022–1061");
  assert.equal(formatWhen({}), "Undated");
  assert.equal(formatEraSpan({ end: -300 }), "before 300 BCE");
  assert.equal(formatEraSpan({ start: 1956 }), "1956 to the present");
});

test("isRomanized finds scholarly romanization, composed or not", () => {
  for (const s of ["Śrīnātha", "Kr\u0325ṣṇa", "S\u0301ri\u0304"]) assert.ok(isRomanized(s), s);
  for (const s of ["శ్రీనాథుడు (Srinatha)", "Krishna", "Niccolò de' Conti", "Bühler"]) assert.ok(!isRomanized(s), s);
});

test("a romanized name in an event is refused", () => {
  const root = fixture({ events: { "01-late": [event({ actors: ["Śrīnātha"] })] } });
  assert.ok(loadData({ root }).errors.some((e) => e.includes("write names in Telugu script")));
});
