// Loads and validates the structured data layer
// (data/eras.yaml, data/sources.yaml, data/glossary.yaml, data/events/*.yaml).
// Every other tool and the website read the data through this module, so the rules live in one place.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

export const TAGS = {
  scholarly: "Modern historical or linguistic scholarship.",
  traditional: "Held by tradition; not independently established.",
  disputed: "Contested. The disagreement is recorded in the variants.",
  folk: "Oral or popular tradition outside the written record.",
};
// Each kind is one ring of the wheel, listed from the inside out.
export const KINDS = {
  language: "Language",
  script: "Script & inscriptions",
  scholarship: "Grammar & scholarship",
  literature: "Literature",
  song: "Song & performance",
  polity: "States & movements",
};
export const STATUSES = ["unverified", "verified"];
export const SOURCE_KINDS = ["primary", "secondary", "reference"];

const ERA_KEYS = new Set(["id", "title", "te", "start", "end", "summary"]);
const EVENT_KEYS = new Set([
  "id", "kind", "year", "end", "approx", "title", "te", "summary", "actors", "tags",
  "variants", "sources", "reading", "region", "terms", "image", "detail", "status", "verified_on",
]);
const IMAGE_KEYS = new Set(["file", "caption", "credit", "license"]);
const TERM_KEYS = new Set(["key", "term", "te", "note"]);
const SOURCE_KEYS = new Set(["key", "short", "kind", "author", "title", "te", "publisher", "year", "url", "note"]);
const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ERA_ID_RE = /^\d\d-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TELUGU_RE = /[ఀ-౿]/;
// Letters that only scholarly romanization uses: names are written in Telugu script instead.
const ROMANIZED_RE = /[āīūēōṛṭḍṇḷḻṟṅñśṣṁḥ]|r\u0325/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Human-readable year: -300 -> "300 BCE", 575 -> "575 CE", 1509 -> "1509". */
export function formatYear(y) {
  if (y < 0) return `${-y} BCE`;
  if (y < 1000) return `${y} CE`;
  return String(y);
}

/** Display date for an event or era span. */
export function formatWhen({ year, end, approx }) {
  if (year === undefined) return "Undated";
  const c = approx ? "c. " : "";
  if (end === undefined) return c + formatYear(year);
  // Keep a shared era marker on the end only: "1022–1061", "300 BCE–575 CE".
  return `${c}${formatYear(year)}–${formatYear(end)}`;
}

export function formatEraSpan(era) {
  if (era.start === undefined) return `before ${formatYear(era.end)}`;
  if (era.end === undefined) return `${formatYear(era.start)} to the present`;
  return `${formatYear(era.start)}–${formatYear(era.end)}`;
}

/** True when a name is romanized with diacritics ("Śrīnātha") rather than written as "శ్రీనాథుడు (Srinatha)". */
export const isRomanized = (s) => ROMANIZED_RE.test(String(s).normalize("NFC"));

/** A source citation can be "key" or { key, loc }. */
function normalizeCitation(c) {
  return typeof c === "string" ? { key: c } : c;
}

function readYaml(root, rel, errors) {
  const abs = path.join(root, rel);
  try {
    const doc = YAML.parseDocument(fs.readFileSync(abs, "utf8"), { uniqueKeys: true });
    if (doc.errors.length) {
      for (const e of doc.errors) errors.push(`${rel}: ${e.message}`);
      return [];
    }
    const value = doc.toJS();
    if (value === null) return [];
    if (!Array.isArray(value)) {
      errors.push(`${rel}: top level must be a list`);
      return [];
    }
    return value;
  } catch (e) {
    errors.push(`${rel}: ${e.message}`);
    return [];
  }
}

function unknownKeys(obj, allowed, where, errors) {
  for (const k of Object.keys(obj)) if (!allowed.has(k)) errors.push(`${where}: unknown field "${k}"`);
}

const isInt = (v) => Number.isInteger(v);
const isText = (v) => typeof v === "string" && v.trim().length > 0;

function validateEras(eras, errors) {
  const seen = new Set();
  eras.forEach((era, i) => {
    const where = `data/eras.yaml[${i}]${era?.id ? ` (${era.id})` : ""}`;
    if (typeof era !== "object" || era === null) return errors.push(`${where}: must be a mapping`);
    unknownKeys(era, ERA_KEYS, where, errors);
    if (!isText(era.id) || !ERA_ID_RE.test(era.id)) errors.push(`${where}: id must look like "03-kavitraya-age"`);
    else if (!era.id.startsWith(String(i).padStart(2, "0") + "-")) errors.push(`${where}: id must start with its position "${String(i).padStart(2, "0")}-"`);
    if (seen.has(era.id)) errors.push(`${where}: duplicate id`);
    seen.add(era.id);
    for (const f of ["title", "summary"]) if (!isText(era[f])) errors.push(`${where}: missing ${f}`);
    if (!isText(era.te) || !TELUGU_RE.test(era.te)) errors.push(`${where}: te must be Telugu script`);
    for (const f of ["start", "end"]) if (era[f] !== undefined && !isInt(era[f])) errors.push(`${where}: ${f} must be an integer year`);
    if (i > 0 && era.start === undefined) errors.push(`${where}: only the first era may have an open start`);
    if (i < eras.length - 1 && era.end === undefined) errors.push(`${where}: only the last era may have an open end`);
    if (era.start !== undefined && era.end !== undefined && era.start >= era.end) errors.push(`${where}: start must be before end`);
    if (i > 0 && eras[i - 1].end !== era.start) errors.push(`${where}: start (${era.start}) must equal the previous era's end (${eras[i - 1].end})`);
  });
}

function validateSources(sources, errors) {
  const keys = new Set();
  sources.forEach((s, i) => {
    const where = `data/sources.yaml[${i}]${s?.key ? ` (${s.key})` : ""}`;
    if (typeof s !== "object" || s === null) return errors.push(`${where}: must be a mapping`);
    unknownKeys(s, SOURCE_KEYS, where, errors);
    if (!isText(s.key) || !ID_RE.test(s.key)) errors.push(`${where}: key must be kebab-case`);
    if (keys.has(s.key)) errors.push(`${where}: duplicate key`);
    keys.add(s.key);
    if (!isText(s.short)) errors.push(`${where}: missing short`);
    if (!isText(s.title)) errors.push(`${where}: missing title`);
    if (!SOURCE_KINDS.includes(s.kind)) errors.push(`${where}: kind must be one of ${SOURCE_KINDS.join(", ")}`);
    if (s.year !== undefined && !isInt(s.year)) errors.push(`${where}: year must be an integer`);
    if (s.url !== undefined && !/^https:\/\//.test(s.url)) errors.push(`${where}: url must be https`);
    if (s.te !== undefined && !TELUGU_RE.test(s.te)) errors.push(`${where}: te must be Telugu script`);
  });
  return keys;
}

function validateCitations(list, where, sourceKeys, errors) {
  if (!Array.isArray(list) || list.length === 0) return errors.push(`${where}: needs at least one source`);
  for (const raw of list) {
    const c = normalizeCitation(raw);
    if (!c || !isText(c.key)) { errors.push(`${where}: malformed source citation`); continue; }
    if (!sourceKeys.has(c.key)) errors.push(`${where}: unknown source "${c.key}" (add it to data/sources.yaml)`);
    if (c.loc !== undefined && !isText(c.loc)) errors.push(`${where}: loc must be text`);
  }
}

function validateGlossary(glossary, errors) {
  const keys = new Set();
  glossary.forEach((g, i) => {
    const where = `data/glossary.yaml[${i}]${g?.key ? ` (${g.key})` : ""}`;
    if (typeof g !== "object" || g === null) return errors.push(`${where}: must be a mapping`);
    unknownKeys(g, TERM_KEYS, where, errors);
    if (!isText(g.key) || !ID_RE.test(g.key)) errors.push(`${where}: key must be kebab-case`);
    if (keys.has(g.key)) errors.push(`${where}: duplicate key`);
    keys.add(g.key);
    for (const f of ["term", "note"]) if (!isText(g[f])) errors.push(`${where}: missing ${f}`);
    if (g.te !== undefined && (!isText(g.te) || !TELUGU_RE.test(g.te))) errors.push(`${where}: te must be Telugu script`);
    if (isText(g.term) && isRomanized(g.term)) errors.push(`${where}: write term in plain English letters and the Telugu in te`);
  });
  return keys;
}

/** An image is a Wikimedia Commons file, credited as its licence requires. */
function validateImage(img, where, errors) {
  if (typeof img !== "object" || img === null) return errors.push(`${where}: image must be a mapping`);
  unknownKeys(img, IMAGE_KEYS, `${where} image`, errors);
  for (const f of IMAGE_KEYS) if (!isText(img[f])) errors.push(`${where}: image needs ${f}`);
  if (isText(img.file) && (/^File:/i.test(img.file) || !/\.(jpe?g|png|svg|gif|tiff?|webp)$/i.test(img.file))) {
    errors.push(`${where}: image file must be a Commons file name such as "Map.png", without "File:"`);
  }
}

function validateEvent(root, ev, era, where, sourceKeys, termKeys, errors) {
  if (typeof ev !== "object" || ev === null) return errors.push(`${where}: must be a mapping`);
  unknownKeys(ev, EVENT_KEYS, where, errors);
  if (!isText(ev.id) || !ID_RE.test(ev.id)) errors.push(`${where}: id must be kebab-case`);
  for (const f of ["title", "summary"]) if (!isText(ev[f])) errors.push(`${where}: missing ${f}`);
  if (!(ev.kind in KINDS)) errors.push(`${where}: kind must be one of ${Object.keys(KINDS).join(", ")}`);
  if (ev.te !== undefined && (!isText(ev.te) || !TELUGU_RE.test(ev.te))) errors.push(`${where}: te must be Telugu script`);

  if (ev.year !== undefined && !isInt(ev.year)) errors.push(`${where}: year must be an integer`);
  if (ev.end !== undefined) {
    if (ev.year === undefined) errors.push(`${where}: end needs a year`);
    else if (!isInt(ev.end) || ev.end <= ev.year) errors.push(`${where}: end must be an integer after year`);
  }
  if (ev.approx !== undefined && typeof ev.approx !== "boolean") errors.push(`${where}: approx must be true or false`);
  if (ev.approx && ev.year === undefined) errors.push(`${where}: approx needs a year`);
  if (isInt(ev.year)) {
    if (era.start !== undefined && ev.year < era.start) errors.push(`${where}: year ${ev.year} is before the era starts (${era.start})`);
    if (era.end !== undefined && ev.year >= era.end) errors.push(`${where}: year ${ev.year} is not before the era ends (${era.end})`);
  }

  if (ev.actors !== undefined && (!Array.isArray(ev.actors) || !ev.actors.every(isText))) errors.push(`${where}: actors must be a list of names`);
  for (const s of [ev.title, ev.region, ev.image?.caption, ...(Array.isArray(ev.actors) ? ev.actors : [])]) {
    if (isText(s) && isRomanized(s)) errors.push(`${where}: write names in Telugu script with plain English in brackets, not "${s}"`);
  }
  const tags = ev.tags ?? [];
  if (!Array.isArray(tags)) errors.push(`${where}: tags must be a list`);
  else for (const t of tags) if (!(t in TAGS)) errors.push(`${where}: unknown tag "${t}" (allowed: ${Object.keys(TAGS).join(", ")})`);

  if (ev.region !== undefined && !isText(ev.region)) errors.push(`${where}: region must be text`);
  if (ev.image !== undefined) validateImage(ev.image, where, errors);
  if (ev.terms !== undefined) {
    if (!Array.isArray(ev.terms)) errors.push(`${where}: terms must be a list`);
    else for (const t of ev.terms) if (!termKeys.has(t)) errors.push(`${where}: unknown term "${t}" (add it to data/glossary.yaml)`);
  }
  if (ev.reading !== undefined) {
    if (!Array.isArray(ev.reading)) errors.push(`${where}: reading must be a list of source keys`);
    else for (const k of ev.reading) if (!sourceKeys.has(k)) errors.push(`${where}: unknown reading source "${k}"`);
  }

  validateCitations(ev.sources, `${where} sources`, sourceKeys, errors);
  if (ev.variants !== undefined) {
    if (!Array.isArray(ev.variants)) errors.push(`${where}: variants must be a list`);
    else ev.variants.forEach((v, j) => {
      const w = `${where} variants[${j}]`;
      if (!isText(v?.claim)) errors.push(`${w}: missing claim`);
      validateCitations(v?.sources, w, sourceKeys, errors);
    });
  }
  // The core rule of the corpus: disagreement is recorded, never silently resolved.
  if (Array.isArray(tags) && tags.includes("disputed") && !(ev.variants?.length > 0)) {
    errors.push(`${where}: tagged disputed but records no variants`);
  }

  if (ev.detail !== undefined) {
    if (!isText(ev.detail) || !ev.detail.startsWith("corpus/") || !ev.detail.endsWith(".md")) errors.push(`${where}: detail must be a corpus/*.md path`);
    else if (!fs.existsSync(path.join(root, ev.detail))) errors.push(`${where}: detail file ${ev.detail} does not exist`);
  }
  if (!STATUSES.includes(ev.status)) errors.push(`${where}: status must be one of ${STATUSES.join(", ")}`);
  if (ev.status === "verified" && !(isText(ev.verified_on) && DATE_RE.test(ev.verified_on))) {
    errors.push(`${where}: verified events need verified_on: YYYY-MM-DD`);
  }
  if (ev.status !== "verified" && ev.verified_on !== undefined) errors.push(`${where}: verified_on is only for verified events`);
  // Verified means each cited source was opened, so each citation says where the claim is found.
  if (ev.status === "verified") {
    const all = [...(ev.sources ?? []), ...(ev.variants ?? []).flatMap((v) => v?.sources ?? [])].map(normalizeCitation);
    for (const c of all) if (c && !isText(c.loc)) errors.push(`${where}: verified, but the citation of "${c.key}" has no loc`);
  }
}

/**
 * Load everything and validate it. `root` defaults to the repository; tests point it at fixtures.
 * Returns { eras, sources, glossary, events, errors }. Each era carries its own `events` list in file order;
 * each event carries `era` (the era id). Sources carry `citedBy` and `readBy` (event ids);
 * glossary terms carry `usedBy`.
 */
export function loadData({ root = ROOT } = {}) {
  const errors = [];
  const eras = readYaml(root, "data/eras.yaml", errors);
  validateEras(eras, errors);
  const sources = readYaml(root, "data/sources.yaml", errors);
  const sourceKeys = validateSources(sources, errors);
  const glossary = fs.existsSync(path.join(root, "data/glossary.yaml")) ? readYaml(root, "data/glossary.yaml", errors) : [];
  const termKeys = validateGlossary(glossary, errors);

  const eventDir = path.join(root, "data/events");
  const expected = new Set(eras.map((e) => `${e.id}.yaml`));
  for (const f of fs.readdirSync(eventDir)) {
    if (!expected.has(f)) errors.push(`data/events/${f}: no era with this id in data/eras.yaml`);
  }

  const ids = new Map();
  const events = [];
  for (const era of eras) {
    const rel = `data/events/${era.id}.yaml`;
    if (!fs.existsSync(path.join(root, rel))) {
      errors.push(`${rel}: missing (every era needs an events file, even an empty list)`);
      era.events = [];
      continue;
    }
    const list = readYaml(root, rel, errors);
    let prev = -Infinity;
    list.forEach((ev, i) => {
      const where = `${rel}[${i}]${ev?.id ? ` (${ev.id})` : ""}`;
      validateEvent(root, ev, era, where, sourceKeys, termKeys, errors);
      if (ev?.id) {
        if (ids.has(ev.id)) errors.push(`${where}: duplicate id, also in ${ids.get(ev.id)}`);
        ids.set(ev.id, rel);
      }
      // Files are kept in display order: undated events first, then by year.
      const key = isInt(ev?.year) ? ev.year : -Infinity;
      if (key < prev) errors.push(`${where}: out of order; keep events sorted by year (undated first)`);
      prev = Math.max(prev, key);
      ev.era = era.id;
      ev.sources = (ev.sources ?? []).map(normalizeCitation);
      for (const v of ev.variants ?? []) v.sources = (v.sources ?? []).map(normalizeCitation);
      ev.when = formatWhen(ev);
    });
    era.events = list;
    era.span = formatEraSpan(era);
    events.push(...list);
  }

  const byKey = new Map(sources.map((s) => [s.key, { ...s, citedBy: [], readBy: [] }]));
  const terms = new Map(glossary.map((g) => [g.key, { ...g, usedBy: [] }]));
  for (const ev of events) {
    const keys = new Set([...ev.sources, ...(ev.variants ?? []).flatMap((v) => v.sources)].map((c) => c.key));
    for (const k of keys) byKey.get(k)?.citedBy.push(ev.id);
    for (const k of new Set(Array.isArray(ev.reading) ? ev.reading : [])) byKey.get(k)?.readBy.push(ev.id);
    for (const t of new Set(Array.isArray(ev.terms) ? ev.terms : [])) terms.get(t)?.usedBy.push(ev.id);
  }
  for (const g of terms.values()) if (!g.usedBy.length) errors.push(`data/glossary.yaml (${g.key}): no event uses this term`);
  return { eras, sources: [...byKey.values()], glossary: [...terms.values()], events, errors };
}
