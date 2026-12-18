---
id: 005
title: "Verify events 31-35: Vijayanagara to Annamayya"
status: done
done_in: "Events 31-35 verified; Errana moved to c. 1330 and Annamayya to 1424, the Kāśīkhaṇḍamu given to its real patron at Rājamahēndravaram, and 'the Italian of the East' traced to Campbell 1816, with nothing in Conti"
depends_on: []
---

# Verify events 31-35: Vijayanagara to Annamayya

Verify the next five unverified events against openly readable sources and bring them up to the website standard, as events 1-10 were.
This is batch 7 of the verification work; events 1-10 are done.

Read first: [AGENTS.md](../AGENTS.md), then the [verification playbook](verification-playbook.md).

## The events

| # | id | Title | Year | Cited now | Corpus document |
|---|---|---|---|---|---|
| 31 | `vijayanagara-founded` | Vijayanagara is founded | 1336 | `narayanarao-shulman2002` | none |
| 32 | `errana-completes-bharatamu` | Errana completes the Mahābhārata, and the Kavitrayam is whole | 1350 (c.) | `narayanarao-shulman2002` | [01-kavitrayam.md](../corpus/03-literature/01-kavitrayam.md) |
| 33 | `srinatha-court-poet` | Śrīnātha at the Reḍḍi court | 1410 (c.) | `narayanarao-shulman2002` | [02-court-poetry.md](../corpus/03-literature/02-court-poetry.md) |
| 34 | `niccolo-conti-italian` | "The Italian of the East", a claim without a source | 1420 (c.) | `mitchell2009` | none |
| 35 | `annamayya-sankirtanas` | Annamayya's sankīrtanas at Tirumala | 1430 (c.) | `narayanarao-shulman2005` | [03-song-traditions.md](../corpus/03-literature/03-song-traditions.md) |

They live in `data/events/03-kavitraya-age.yaml` and `data/events/04-srinatha-age.yaml`.
The corpus documents that make the same claims: [corpus/03-literature/01-kavitrayam.md](../corpus/03-literature/01-kavitrayam.md), [corpus/03-literature/02-court-poetry.md](../corpus/03-literature/02-court-poetry.md), [corpus/03-literature/03-song-traditions.md](../corpus/03-literature/03-song-traditions.md).

None of the sources cited now has been checked.
Several of them are modern books that are not openly readable; for those, follow the playbook: find an open source for each claim, and move the unread book to `reading`.

## Leads

These are starting points, not checked facts.
Confirm each one in the source before relying on it.

- Vijayanagara's founding date of 1336 is traditional; the scholarly range should go in a variant.
- Errana's completion of the Mahābhārata and his patron Prōlaya Vēma: check in an edition of the Araṇya Parvaśēṣamu and in an openly readable history of Telugu literature.
- Śrīnātha: his works name his patrons; editions are on archive.org and Telugu Wikisource.
- `niccolo-conti-italian` is titled "a claim without a source". The task is to search for the claim in Conti's account as recorded by Poggio Bracciolini (English translation in *India in the Fifteenth Century*, Hakluyt Society 1857, on archive.org). If it is not there, keep the event as an explicit record that the attribution is unsourced, and say where the phrase is first found if you can.
- Annamayya: the copper-plate sankīrtanas and the Tirumala dates. Check against an openly readable source; Narayana Rao & Shulman 2005 is not openly readable.

## Done when

- [x] Each of the 5 events is `status: verified` with `verified_on`, and every citation, variants included, has a `loc` from a source you actually opened.
- [x] Claims that could not be confirmed are removed or moved into variants with the source that makes them, and the commit body says which.
- [x] Each event has a summary of a few short paragraphs, a `region`, the `terms` a newcomer needs (new ones added to `data/glossary.yaml`), and an `image` where Commons has a fitting file with a clear licence.
- [x] The corpus bullets that make the same claims agree with the events.
- [x] New sources in `data/sources.yaml` have an open `url`, and Wikipedia sources are pinned to an `oldid`.
- [x] `npm run verify` passes.
- [x] Each event panel has been looked at in the browser at desktop and phone widths, and looks right.
- [x] One commit, subject `Verify events 31-35: Vijayanagara to Annamayya`, with this file set to `status: done` in it, pushed to `origin main`.
