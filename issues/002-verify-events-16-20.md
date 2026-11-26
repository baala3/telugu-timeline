---
id: 002
title: "Verify events 16-20: the Telugu-Kannada script to Kavijanāśrayamu"
status: done
done_in: "Events 16-20 verified against Burnell 1878, Budaraju 1971, the Epigraphia Indica editions (EI 15, EI 19), Parabrahma Sastry 1974 and the 1917 and 1950 editions of Kavijanāśrayamu; Bezawada, Kurkyāla and Kavijanāśrayamu dates recorded as disputed"
depends_on: []
---

# Verify events 16-20: the Telugu-Kannada script to Kavijanāśrayamu

Verify the next five unverified events against openly readable sources and bring them up to the website standard, as events 1-10 were.
This is batch 4 of the verification work; events 1-10 are done.

Read first: [AGENTS.md](../AGENTS.md), then the [verification playbook](verification-playbook.md).

## The events

| # | id | Title | Year | Cited now | Corpus document |
|---|---|---|---|---|---|
| 16 | `telugu-kannada-script` | The shared Telugu-Kannada script | 700 (c.) | `salomon1998` | [01-script-evolution.md](../corpus/01-script/01-script-evolution.md) |
| 17 | `addanki-inscription` | The Addanki inscription, the earliest Telugu verse | 848 (c.) | `krishnamurti2003`, `narayanarao-shulman2002` | [01-early-telugu-inscriptions.md](../corpus/02-inscriptions/01-early-telugu-inscriptions.md) |
| 18 | `yuddhamalla-bezawada` | Yuddhamalla's Bezawada inscription in madhyākkara verse | 930 (c.) | `narayanarao-shulman2002` | [01-early-telugu-inscriptions.md](../corpus/02-inscriptions/01-early-telugu-inscriptions.md) |
| 19 | `kurkyala-inscription` | The Kurkyāla inscription's Telugu kanda verses | 945 (c.) | `narayanarao-shulman2002` | [01-early-telugu-inscriptions.md](../corpus/02-inscriptions/01-early-telugu-inscriptions.md) |
| 20 | `kavijanasrayam` | Kavijanāśrayamu, a manual of Telugu prosody | 950 (c.) | `arudra-samagra`, `narayanarao-shulman2002` | [01-kavitrayam.md](../corpus/03-literature/01-kavitrayam.md) |

They live in `data/events/02-inscriptional-age.yaml`.
The corpus documents that make the same claims: [corpus/01-script/01-script-evolution.md](../corpus/01-script/01-script-evolution.md), [corpus/02-inscriptions/01-early-telugu-inscriptions.md](../corpus/02-inscriptions/01-early-telugu-inscriptions.md), [corpus/03-literature/01-kavitrayam.md](../corpus/03-literature/01-kavitrayam.md).

None of the sources cited now has been checked.
Several of them are modern books that are not openly readable; for those, follow the playbook: find an open source for each claim, and move the unread book to `reading`.

## Leads

These are starting points, not checked facts.
Confirm each one in the source before relying on it.

- For the shared script, the Wikipedia articles on the Telugu script (`wp-telugu-script`, already a source) and on the Kadamba script are a start; Bühler's *Indian Palaeography* (1904 English translation) is on archive.org.
- Addanki, Bezawada and Kurkyāla: Budaraju 1971 prints these texts and names their first editions (several in *Epigraphia Indica*). Check the verse metres named in the titles (taruvōja, madhyākkara, kanda) against the editions.
- The Addanki inscription's date and its claim to be the earliest Telugu verse are both open to dispute; record competing dates as variants.
- Kavijanāśrayamu: look for an edition on archive.org (DLI) or Telugu Wikisource, and check the author's name and date, which are disputed in the secondary literature.

## Done when

- [x] Each of the 5 events is `status: verified` with `verified_on`, and every citation, variants included, has a `loc` from a source you actually opened.
- [x] Claims that could not be confirmed are removed or moved into variants with the source that makes them, and the commit body says which.
- [x] Each event has a summary of a few short paragraphs, a `region`, the `terms` a newcomer needs (new ones added to `data/glossary.yaml`), and an `image` where Commons has a fitting file with a clear licence.
- [x] The corpus bullets that make the same claims agree with the events.
- [x] New sources in `data/sources.yaml` have an open `url`, and Wikipedia sources are pinned to an `oldid`.
- [x] `npm run verify` passes.
- [x] Each event panel has been looked at in the browser at desktop and phone widths, and looks right.
- [x] One commit, subject `Verify events 16-20: the Telugu-Kannada script to Kavijanāśrayamu`, with this file set to `status: done` in it, pushed to `origin main`.
