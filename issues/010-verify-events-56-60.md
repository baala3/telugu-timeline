---
id: 010
title: "Verify events 56-60: Brown's dictionary to Rājaśēkhara Caritramu"
status: done
done_in: "Verified events 56-60, with three new background notes and the grammar and language-family documents updated."
depends_on: []
---

# Verify events 56-60: Brown's dictionary to Rājaśēkhara Caritramu

Verify the next five unverified events against openly readable sources and bring them up to the website standard, as events 1-10 were.
This is batch 12 of the verification work; events 1-10 are done.

Read first: [AGENTS.md](../AGENTS.md), then the [verification playbook](verification-playbook.md).

## The events

| # | id | Title | Year | Cited now | Corpus document |
|---|---|---|---|---|---|
| 56 | `brown-dictionary` | Brown's Telugu-English dictionary | 1852 | `brown1852`, `schmitthenner2001` | [01-grammatical-tradition.md](../corpus/04-grammar-and-lexicography/01-grammatical-tradition.md) |
| 57 | `chinnayasuri-balavyakaranamu` | Cinnayasūri's Bāla Vyākaraṇamu | 1855 (c.) | `chinnayasuri-balavyakaranamu`, `krishnamurti-gwynn1985` | [01-grammatical-tradition.md](../corpus/04-grammar-and-lexicography/01-grammatical-tradition.md) |
| 58 | `caldwell-comparative-grammar` | Caldwell's Comparative Grammar names the Dravidian family | 1856 | `caldwell1856`, `trautmann2006` | [01-language-family.md](../corpus/00-foundations/01-language-family.md) |
| 59 | `viveka-vardhini` | Kandukūri Vīrēśaliṅgam starts Vivēka Vardhini | 1874 | `narayanarao-shulman2002` | none |
| 60 | `rajasekhara-charitramu` | Rājaśēkhara Caritramu, the "first Telugu novel" | 1878 | `arudra-samagra` | none |

They live in `data/events/07-print-age.yaml`.
The corpus documents that make the same claims: [corpus/04-grammar-and-lexicography/01-grammatical-tradition.md](../corpus/04-grammar-and-lexicography/01-grammatical-tradition.md), [corpus/00-foundations/01-language-family.md](../corpus/00-foundations/01-language-family.md).

None of the sources cited now has been checked.
Several of them are modern books that are not openly readable; for those, follow the playbook: find an open source for each claim, and move the unread book to `reading`.

## Leads

These are starting points, not checked facts.
Confirm each one in the source before relying on it.

- Brown 1852 and Caldwell 1856 are on archive.org (`caldwell1856` already has a url). Check the year of each edition you cite.
- Cinnayasūri's Bāla Vyākaraṇamu: an edition is on archive.org (DLI); check the year of first publication, which sources give differently.
- Vivēka Vardhini's founding year (1874) and Rājaśēkhara Caritramu's status as the first Telugu novel are both contested; record the alternatives (for example Narahari Gopala Krishnamma Setti's Śrīraṅgarāja Caritra).

## Done when

- [x] Each of the 5 events is `status: verified` with `verified_on`, and every citation, variants included, has a `loc` from a source you actually opened.
- [x] Claims that could not be confirmed are removed or moved into variants with the source that makes them, and the commit body says which.
- [x] Each event has a summary of a few short paragraphs, a `region`, the `terms` a newcomer needs (new ones added to `data/glossary.yaml`), and an `image` where Commons has a fitting file with a clear licence.
- [x] The corpus bullets that make the same claims agree with the events.
- [x] New sources in `data/sources.yaml` have an open `url`, and Wikipedia sources are pinned to an `oldid`.
- [x] `npm run verify` passes.
- [x] Each event panel has been looked at in the browser at desktop and phone widths, and looks right.
- [x] One commit, subject `Verify events 56-60: Brown's dictionary to Rājaśēkhara Caritramu`, with this file set to `status: done` in it, on its own branch, with a pull request open against `main`.
