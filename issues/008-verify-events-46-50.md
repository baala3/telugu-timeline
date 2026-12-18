---
id: 008
title: "Verify events 46-50: the Tanjavur Nāyakas to the fall of Golconda"
status: done
done_in: "Events 46-50 verified; two modern books found open at UC Press and read; Vēmana's dates recorded as variants from the fourteenth century to the eighteenth; Rāmadāsu's rescue marked as tradition; the claim that Telugu patronage ended with Golconda removed"
depends_on: []
---

# Verify events 46-50: the Tanjavur Nāyakas to the fall of Golconda

Verify the next five unverified events against openly readable sources and bring them up to the website standard, as events 1-10 were.
This is batch 10 of the verification work; events 1-10 are done.

Read first: [AGENTS.md](../AGENTS.md), then the [verification playbook](verification-playbook.md).

## The events

| # | id | Title | Year | Cited now | Corpus document |
|---|---|---|---|---|---|
| 46 | `thanjavur-nayakas` | Telugu at the Tanjavur Nāyaka court | 1600 (c.) | `narayanarao-shulman2002` | none |
| 47 | `kshetrayya-padams` | Kṣētrayya's padams | 1650 (c.) | `ramanujan-et-al1994` | [03-song-traditions.md](../corpus/03-literature/03-song-traditions.md) |
| 48 | `vemana` | Vēmana's verses | 1650 (c.) | `schmitthenner2001`, `brown1829` | [03-song-traditions.md](../corpus/03-literature/03-song-traditions.md) |
| 49 | `bhadrachala-ramadasu` | Bhadrācala Rāmadāsu | 1680 (c.) | `arudra-samagra` | [03-song-traditions.md](../corpus/03-literature/03-song-traditions.md) |
| 50 | `golconda-falls` | Golconda falls to Aurangzeb | 1687 | `talbot2001` | none |

They live in `data/events/06-southern-courts.yaml`.
The corpus document that makes the same claims: [corpus/03-literature/03-song-traditions.md](../corpus/03-literature/03-song-traditions.md).

None of the sources cited now has been checked.
Several of them are modern books that are not openly readable; for those, follow the playbook: find an open source for each claim, and move the unread book to `reading`.

## Leads

These are starting points, not checked facts.
Confirm each one in the source before relying on it.

- The Tanjavur Nāyaka court's Telugu literature: Raghunātha Nāyaka and Vijayarāghava Nāyaka's works are on archive.org; an openly readable survey may exist in the DLI collection.
- Kṣētrayya, Vēmana and Rāmadāsu all have contested dates; each should carry its range and the evidence.
- Brown 1829 (`brown1829`) is on archive.org and is the primary source for the printed Vēmana.
- Golconda's fall to Aurangzeb (1687) is well documented; use a primary account in translation if one is open, otherwise a pinned Wikipedia revision.

## Done when

- [x] Each of the 5 events is `status: verified` with `verified_on`, and every citation, variants included, has a `loc` from a source you actually opened.
- [x] Claims that could not be confirmed are removed or moved into variants with the source that makes them, and the commit body says which.
- [x] Each event has a summary of a few short paragraphs, a `region`, the `terms` a newcomer needs (new ones added to `data/glossary.yaml`), and an `image` where Commons has a fitting file with a clear licence.
- [x] The corpus bullets that make the same claims agree with the events.
- [x] New sources in `data/sources.yaml` have an open `url`, and Wikipedia sources are pinned to an `oldid`.
- [x] `npm run verify` passes.
- [x] Each event panel has been looked at in the browser at desktop and phone widths, and looks right.
- [x] One commit, subject `Verify events 46-50: the Tanjavur Nāyakas to the fall of Golconda`, with this file set to `status: done` in it, on its own branch, with a pull request open against `main`.
