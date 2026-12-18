---
id: 006
title: "Verify events 36-40: Pōtana to the Aṣṭadiggajas"
status: done
done_in: "Events 36-40 verified; Pōtana's refusal of a royal dedication found in his own preface, an older 'dēśabhāṣalandu tenugu lessa' found in the Krīḍābhirāmamu, and the Aṣṭadiggajas marked disputed, with the Tippalūru inscription that names no poets"
depends_on: []
---

# Verify events 36-40: Pōtana to the Aṣṭadiggajas

Verify the next five unverified events against openly readable sources and bring them up to the website standard, as events 1-10 were.
This is batch 8 of the verification work; events 1-10 are done.

Read first: [AGENTS.md](../AGENTS.md), then the [verification playbook](verification-playbook.md).

## The events

| # | id | Title | Year | Cited now | Corpus document |
|---|---|---|---|---|---|
| 36 | `potana-bhagavatamu` | Bammera Pōtana's Āndhra Mahābhāgavatamu | 1450 (c.) | `narayanarao-shulman2002`, `arudra-samagra` | [02-court-poetry.md](../corpus/03-literature/02-court-poetry.md) |
| 37 | `krishnadevaraya-reign` | Kṛṣṇadēvarāya rules Vijayanagara | 1509 | `narayanarao-shulman2002`, `reddy2010` | none |
| 38 | `amuktamalyada` | Āmuktamālyada and "dēśa bhāṣalandu telugu lessa" | 1520 (c.) | `amuktamalyada`, `reddy2010` | [02-court-poetry.md](../corpus/03-literature/02-court-poetry.md) |
| 39 | `manucharitramu` | Allasāni Peddana's Manucaritramu, the model prabandha | 1520 (c.) | `narayanarao-shulman2002` | [02-court-poetry.md](../corpus/03-literature/02-court-poetry.md) |
| 40 | `ashtadiggajas` | The Aṣṭadiggajas, the eight elephants of the court | 1520 (c.) | `narayanarao-shulman2002` | [02-court-poetry.md](../corpus/03-literature/02-court-poetry.md) |

They live in `data/events/04-srinatha-age.yaml` and `data/events/05-prabandha-age.yaml`.
The corpus document that makes the same claims: [corpus/03-literature/02-court-poetry.md](../corpus/03-literature/02-court-poetry.md).

None of the sources cited now has been checked.
Several of them are modern books that are not openly readable; for those, follow the playbook: find an open source for each claim, and move the unread book to `reading`.

## Leads

These are starting points, not checked facts.
Confirm each one in the source before relying on it.

- Pōtana's Bhāgavatamu is on Telugu Wikisource.
- Kṛṣṇadēvarāya's reign (1509-1529): the dates are well attested in inscriptions; Reddy 2010 is not openly readable, so use an open source such as Sewell's *A Forgotten Empire* (1900, on archive.org, with Paes and Nuniz in translation) or a pinned Wikipedia revision.
- Āmuktamālyada's line "dēśa bhāṣalandu telugu lessa" must be checked in the text itself, with canto and verse number.
- Manucaritramu's dedication to Kṛṣṇadēvarāya is in its opening; check it in an edition.
- The Aṣṭadiggajas as a group of eight court poets is a later tradition; record which names different lists include, and say it is traditional where it is.

## Done when

- [x] Each of the 5 events is `status: verified` with `verified_on`, and every citation, variants included, has a `loc` from a source you actually opened.
- [x] Claims that could not be confirmed are removed or moved into variants with the source that makes them, and the commit body says which.
- [x] Each event has a summary of a few short paragraphs, a `region`, the `terms` a newcomer needs (new ones added to `data/glossary.yaml`), and an `image` where Commons has a fitting file with a clear licence.
- [x] The corpus bullets that make the same claims agree with the events.
- [x] New sources in `data/sources.yaml` have an open `url`, and Wikipedia sources are pinned to an `oldid`.
- [x] `npm run verify` passes.
- [x] Each event panel has been looked at in the browser at desktop and phone widths, and looks right.
- [x] One commit, subject `Verify events 36-40: Pōtana to the Aṣṭadiggajas`, with this file set to `status: done` in it, on its own branch, with a pull request open against `main`.
