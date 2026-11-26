# AGENTS.md: How to Read and Extend the Telugu Timeline

This file is for agents and people who query or extend the corpus.
Back to the [README](README.md).

## 1. Where things are

| Question | Look in |
|---|---|
| What happened, and when | [TIMELINE.md](TIMELINE.md), then the era file in `timeline/` |
| The same, as data | `data/events.jsonl` (generated) or `data/events/<era>.yaml` (source) |
| What something means or how it fits | [corpus/](corpus/README.md): one file per topic |
| Who says so | [SOURCES.md](SOURCES.md), generated from `data/sources.yaml` |
| Why the eras are cut where they are | [How the timeline is divided](corpus/00-foundations/03-periodization.md) |

Every event with a `detail` field links to the corpus file that treats it in depth, and corpus files link back to events with `→ [event](...)`.

## 2. Reading claims

- **Tags.** `scholarly` is modern scholarship; `traditional` is held by tradition and not independently established; `disputed` is contested, with the disagreement in the variants; `folk` is oral or popular tradition.
- **Variants are deliberate.** When sources disagree, each position is recorded with its own source. Report the variants; do not pick one silently.
- **Status.** `unverified` means drafted but not yet checked against the cited sources. `verified` means checked, on the date in `verified_on`. Say which you are relying on.
- **Approximate dates.** `approx: true` (shown as "c.") means the year is a convention or estimate. Era placement of a disputed date is itself disputed.
- **Cite the path** you used, for example `corpus/03-literature/kavitrayam.md` or `timeline/02-inscriptional-age.md#addanki-inscription`.

## 3. Event schema

Events live in `data/events/<era-id>.yaml`, one list per era, kept in year order with undated events first.

```yaml
- id: addanki-inscription          # kebab-case, unique across all eras; becomes the #anchor
  kind: script                     # language, script, scholarship, literature, song or polity (the wheel's rings)
  year: 848                        # integer; negative is BCE; omit when undated
                                   # end: 1061 would make it a span; must be after year
  approx: true                     # optional; shown as "c."
  title: The Addanki inscription, the earliest Telugu verse
  te: అద్దంకి శాసనం                 # optional; must be Telugu script
  summary: >-
    One sentence per line.
    Plain, specific prose.
  actors: [Paṇḍaraṅga]             # optional
  tags: [scholarly]                # any of: scholarly, traditional, disputed, folk
  variants:                        # required when tagged disputed
    - claim: What the other position says.
      sources: [some-key]
  sources: [krishnamurti2003, { key: salomon1998, loc: "ch. 4" }]
  detail: corpus/02-inscriptions/early-telugu-inscriptions.md   # optional
  status: unverified               # or verified, with verified_on: YYYY-MM-DD
```

Sources live in `data/sources.yaml`: `key`, `short` (the citation label), `kind` (`primary`, `secondary` or `reference`), `title`, and optionally `author`, `te`, `publisher`, `year`, `url`, `note`.

## 4. Corpus documents

- **Shape.** An H1 title, a short blockquote saying where the file sits with an up-link, dense bullets (one claim per bullet, with its citation), and a final `## Sources` section.
- **One sentence per line** in prose paragraphs, for clean diffs.
- **Citations** are links to the bibliography whose text is the source's `short` label: `([Krishnamurti 2003](../../SOURCES.md#krishnamurti2003))`. The checker rejects any other link text.
- **Event links** point at the generated era file and the event id: `→ [event](../../timeline/02-inscriptional-age.md#kalamalla-inscription)`.
- **Canonical home.** Treat each topic in depth in one file; elsewhere, summarize and link to it.
- **Section READMEs** contain a `<!-- contents:start -->` / `<!-- contents:end -->` block that the generator fills. Do not edit inside it.

## 5. Changing things

1. Edit `data/*.yaml` or `corpus/`. Never edit generated files: `TIMELINE.md`, `timeline/`, `SOURCES.md`, `data/events.jsonl`, or the contents blocks.
2. Run `npm run generate`.
3. Run `npm run check`. It enforces:
   - the event and source schemas, unique ids, year order, and that each year falls inside its era;
   - that every citation key exists and every source is cited somewhere;
   - that `disputed` events record variants;
   - that every internal link and `#anchor` resolves, and that citation links use the `short` label;
   - that every document is reachable from `README.md` and has the standard shape;
   - that generated files match the data.
4. Run `npm test` after changing anything in `tools/`.

## 6. Verifying an event

Verification is the main open work on this corpus.

1. Open each cited source and confirm the claim, the date and the names, including diacritics.
2. Add a `loc` (page, chapter or verse) to each citation you checked.
3. Correct the event if needed. If a claim cannot be confirmed, remove it or move it into a variant with the source that does support it.
4. Set `status: verified` and `verified_on: YYYY-MM-DD`, then regenerate and check.
5. Apply the same check to the corpus bullets that make the same claim.
