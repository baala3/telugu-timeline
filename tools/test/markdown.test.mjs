import { test } from "node:test";
import assert from "node:assert/strict";
import { links, anchors, slug, resolveLink, replaceContents, h1 } from "../lib/markdown.mjs";
import { runChecks } from "../check.mjs";

test("links ignores code spans and fenced code", () => {
  const md = "See [a](a.md).\n`[b](b.md)`\n```\n[c](c.md)\n```\n[d](d.md#x \"title\")";
  assert.deepEqual(links(md).map((l) => l.target), ["a.md", "d.md#x"]);
});

test("slug keeps Telugu letters and drops punctuation", () => {
  assert.equal(slug("The Kavitrayam: Nannaya, Tikkana"), "the-kavitrayam-nannaya-tikkana");
  assert.equal(slug("తెలుగు లిపి"), "తెలుగు-లిపి");
});

test("anchors include duplicate-heading suffixes and explicit ids", () => {
  const a = anchors("# T\n## Notes\n## Notes\n<a id=\"evt\"></a>\n```\n## Not a heading\n```");
  assert.ok(a.has("notes") && a.has("notes-1") && a.has("evt"));
  assert.ok(!a.has("not-a-heading"));
});

test("resolveLink handles relative paths, anchors and same-file anchors", () => {
  assert.deepEqual(resolveLink("corpus/03-literature/01-kavitrayam.md", "../../SOURCES.md#x"), { path: "SOURCES.md", anchor: "x" });
  assert.deepEqual(resolveLink("corpus/README.md", "00-foundations/"), { path: "corpus/00-foundations", anchor: null });
  assert.deepEqual(resolveLink("TIMELINE.md", "#eras"), { path: "TIMELINE.md", anchor: "eras" });
});

test("replaceContents swaps only the marked block", () => {
  const md = "before\n<!-- contents:start -->\nold\n<!-- contents:end -->\nafter";
  assert.equal(replaceContents(md, "new"), "before\n<!-- contents:start -->\nnew\n<!-- contents:end -->\nafter");
  assert.equal(replaceContents("no markers", "x"), null);
});

test("h1 strips emphasis", () => {
  assert.equal(h1("intro\n# The **Bold** Title\n"), "The Bold Title");
});

test("the repository itself passes every check", () => {
  const { errors } = runChecks();
  assert.deepEqual(errors, []);
});
