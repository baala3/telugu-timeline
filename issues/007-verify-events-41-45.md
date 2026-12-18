---
id: 007
title: "Verify events 41-45: Molla to Talikota"
status: done
done_in: "Events 41-45 verified; Molla's own preface read for her learning and her views on style, with her caste marked as tradition; Yayāti Caritramu moved from c. 1560 to c. 1578; the disputed points of Talikota recorded as variants"
depends_on: []
---

# Verify events 41-45: Molla to Talikota

Verify the next five unverified events against openly readable sources and bring them up to the website standard, as events 1-10 were.
This is batch 9 of the verification work; events 1-10 are done.

Read first: [AGENTS.md](../AGENTS.md), then the [verification playbook](verification-playbook.md).

## The events

| # | id | Title | Year | Cited now | Corpus document |
|---|---|---|---|---|---|
| 41 | `molla-ramayanamu` | Molla's Rāmāyaṇamu | 1550 (c.) | `arudra-samagra` | [02-court-poetry.md](../corpus/03-literature/02-court-poetry.md) |
| 42 | `ibrahim-qutb-shah` | Ibrāhīm Quṭb Shāh patronizes Telugu poets at Golconda | 1550 | `narayanarao-shulman2002` | [02-court-poetry.md](../corpus/03-literature/02-court-poetry.md) |
| 43 | `kalapurnodayamu` | Piṅgaḷi Sūranna's Kaḷāpūrṇōdayamu, an original plot | 1560 (c.) | `narayanarao-shulman2002` | [02-court-poetry.md](../corpus/03-literature/02-court-poetry.md) |
| 44 | `yayati-charitramu` | Yayāti Caritramu, a kāvya in pure Telugu | 1560 (c.) | `narayanarao-shulman2002` | [02-court-poetry.md](../corpus/03-literature/02-court-poetry.md) |
| 45 | `talikota` | The battle of Talikota | 1565 | `narayanarao-shulman2002` | none |

They live in `data/events/05-prabandha-age.yaml`.
The corpus document that makes the same claims: [corpus/03-literature/02-court-poetry.md](../corpus/03-literature/02-court-poetry.md).

None of the sources cited now has been checked.
Several of them are modern books that are not openly readable; for those, follow the playbook: find an open source for each claim, and move the unread book to `reading`.

## Leads

These are starting points, not checked facts.
Confirm each one in the source before relying on it.

- Molla's Rāmāyaṇamu: her dates are uncertain; record the range and its sources.
- Ibrāhīm Quṭb Shāh's patronage of Telugu poets (Addaṅki Gaṅgādhara, Ponnikanti Telaganarya): check the dedications in the poems.
- Kaḷāpūrṇōdayamu and Yayāti Caritramu: editions on archive.org; the claim that Yayāti Caritramu is in pure Telugu (accha telugu) can be checked in the text.
- Talikota (1565): primary accounts in translation (for example Ferishta via Briggs on archive.org) and a pinned Wikipedia revision.

## Done when

- [x] Each of the 5 events is `status: verified` with `verified_on`, and every citation, variants included, has a `loc` from a source you actually opened.
- [x] Claims that could not be confirmed are removed or moved into variants with the source that makes them, and the commit body says which.
- [x] Each event has a summary of a few short paragraphs, a `region`, the `terms` a newcomer needs (new ones added to `data/glossary.yaml`), and an `image` where Commons has a fitting file with a clear licence.
- [x] The corpus bullets that make the same claims agree with the events.
- [x] New sources in `data/sources.yaml` have an open `url`, and Wikipedia sources are pinned to an `oldid`.
- [x] `npm run verify` passes.
- [x] Each event panel has been looked at in the browser at desktop and phone widths, and looks right.
- [x] One commit, subject `Verify events 41-45: Molla to Talikota`, with this file set to `status: done` in it, on its own branch, with a pull request open against `main`.
