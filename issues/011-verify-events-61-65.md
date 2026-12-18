---
id: 011
title: "Verify events 61-65: Kanyāśulkam to the Tāḷḷapāka plates"
status: done
done_in: "All five events verified. Bapatla (1913) put off the demand for a province instead of making it; bhāva kavitvam is anchored to Tr̥ṇakaṅkaṇamu (1913); the 1922 find of the copper plates is marked disputed."
depends_on: []
---

# Verify events 61-65: Kanyāśulkam to the Tāḷḷapāka plates

Verify the next five unverified events against openly readable sources and bring them up to the website standard, as events 1-10 were.
This is batch 13 of the verification work; events 1-10 are done.

Read first: [AGENTS.md](../AGENTS.md), then the [verification playbook](verification-playbook.md).

## The events

| # | id | Title | Year | Cited now | Corpus document |
|---|---|---|---|---|---|
| 61 | `kanyasulkam` | Gurajāḍa's Kanyāśulkam is staged | 1892 | `narayanarao2007` | [01-spoken-language-movement.md](../corpus/05-language-movements/01-spoken-language-movement.md) |
| 62 | `vyavaharika-movement` | Giḍugu Rāmamūrti's campaign for spoken Telugu | 1910 (c.) | `krishnamurti-gwynn1985`, `mitchell2009` | [01-spoken-language-movement.md](../corpus/05-language-movements/01-spoken-language-movement.md) |
| 63 | `andhra-mahasabha-1913` | The first Andhra Mahāsabha meets at Bapatla | 1913 | `mitchell2009` | [02-linguistic-states.md](../corpus/05-language-movements/02-linguistic-states.md) |
| 64 | `bhava-kavitvam` | Bhāva kavitvam, romantic poetry | 1915 (c.) | `narayanarao2003` | none |
| 65 | `tallapaka-plates-found` | The Tāḷḷapāka copper plates come to light | 1922 | `narayanarao-shulman2005` | [03-song-traditions.md](../corpus/03-literature/03-song-traditions.md) |

They live in `data/events/07-print-age.yaml` and `data/events/08-spoken-word-age.yaml`.
The corpus documents that make the same claims: [corpus/05-language-movements/01-spoken-language-movement.md](../corpus/05-language-movements/01-spoken-language-movement.md), [corpus/05-language-movements/02-linguistic-states.md](../corpus/05-language-movements/02-linguistic-states.md), [corpus/03-literature/03-song-traditions.md](../corpus/03-literature/03-song-traditions.md).

None of the sources cited now has been checked.
Several of them are modern books that are not openly readable; for those, follow the playbook: find an open source for each claim, and move the unread book to `reading`.

## Leads

These are starting points, not checked facts.
Confirm each one in the source before relying on it.

- Kanyāśulkam: the first staging (1892) and the 1909 revised edition are different events; the text is on Telugu Wikisource.
- Giḍugu Rāmamūrti's campaign: his own pamphlets may be on archive.org; dates of the campaign's start vary.
- The Andhra Mahāsabha at Bapatla (1913): contemporary newspaper reports or an openly readable history.
- Bhāva kavitvam: a movement, not a single event; the year needs a stated anchor (a first collection or manifesto).
- The Tāḷḷapāka copper plates were found in 1922 at Tirumala; check the year and the circumstances in the TTD publications or an openly readable source.

## Done when

- [x] Each of the 5 events is `status: verified` with `verified_on`, and every citation, variants included, has a `loc` from a source you actually opened.
- [x] Claims that could not be confirmed are removed or moved into variants with the source that makes them, and the commit body says which.
- [x] Each event has a summary of a few short paragraphs, a `region`, the `terms` a newcomer needs (new ones added to `data/glossary.yaml`), and an `image` where Commons has a fitting file with a clear licence.
- [x] The corpus bullets that make the same claims agree with the events.
- [x] New sources in `data/sources.yaml` have an open `url`, and Wikipedia sources are pinned to an `oldid`.
- [x] `npm run verify` passes.
- [x] Each event panel has been looked at in the browser at desktop and phone widths, and looks right.
- [x] One commit, subject `Verify events 61-65: Kanyāśulkam to the Tāḷḷapāka plates`, with this file set to `status: done` in it, on its own branch, with a pull request against `main`, squash-merged once the `verify` check passes.
