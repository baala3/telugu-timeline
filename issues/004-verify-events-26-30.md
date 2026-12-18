---
id: 004
title: "Verify events 26-30: Pālkuriki Sōmanātha to the Reḍḍi kingdom"
status: done
done_in: "Events 26-30 verified against the poems' own texts (Basavapurāṇamu, Raṅganātha Rāmāyaṇamu, Tikkana's Virāṭa parva), Veeresalingam, Parabrahma Sastry 1975, Venkataramanayya 1942, Somasekhara Sarma 1948 and Barani; Sōmanātha moved to c. 1190, the Raṅganātha Rāmāyaṇamu to c. 1230 and Tikkana to c. 1270"
depends_on: []
---

# Verify events 26-30: Pālkuriki Sōmanātha to the Reḍḍi kingdom

Verify the next five unverified events against openly readable sources and bring them up to the website standard, as events 1-10 were.
This is batch 6 of the verification work; events 1-10 are done.

Read first: [AGENTS.md](../AGENTS.md), then the [verification playbook](verification-playbook.md).

## The events

| # | id | Title | Year | Cited now | Corpus document |
|---|---|---|---|---|---|
| 26 | `palkuriki-somanatha` | Pālkuriki Sōmanātha's Basavapurāṇamu in dvipada | 1250 (c.) | `narayanarao-shulman2002` | [01-kavitrayam.md](../corpus/03-literature/01-kavitrayam.md) |
| 27 | `tikkana-bharatamu` | Tikkana renders fifteen parvas of the Mahābhārata | 1260 (c.) | `narayanarao-shulman2002` | [01-kavitrayam.md](../corpus/03-literature/01-kavitrayam.md) |
| 28 | `ranganatha-ramayanamu` | Raṅganātha Rāmāyaṇamu, the first Telugu Rāmāyaṇa | 1300 (c.) | `narayanarao-shulman2002`, `arudra-samagra` | [01-kavitrayam.md](../corpus/03-literature/01-kavitrayam.md) |
| 29 | `kakatiya-fall` | The fall of Orugallu | 1323 | `talbot2001` | none |
| 30 | `reddi-kingdom` | Prōlaya Vēma founds the Reḍḍi kingdom | 1325 (c.) | `talbot2001` | none |

They live in `data/events/03-kavitraya-age.yaml`.
The corpus document that makes the same claims: [corpus/03-literature/01-kavitrayam.md](../corpus/03-literature/01-kavitrayam.md).

None of the sources cited now has been checked.
Several of them are modern books that are not openly readable; for those, follow the playbook: find an open source for each claim, and move the unread book to `reading`.

## Leads

These are starting points, not checked facts.
Confirm each one in the source before relying on it.

- Basavapurāṇamu and Raṅganātha Rāmāyaṇamu editions are on archive.org (DLI) and Telugu Wikisource; dvipada metre can be checked in the text.
- Tikkana's fifteen parvas: check the count and the patron (Manumasiddhi) in an edition.
- The fall of Orugallu (1323) and Prōlaya Vēma's Reḍḍi kingdom (1325): look for primary records (inscriptions, Persian chronicles in translation) and pinned Wikipedia revisions. Dates for the Reḍḍi founding vary; record the spread.

## Done when

- [x] Each of the 5 events is `status: verified` with `verified_on`, and every citation, variants included, has a `loc` from a source you actually opened.
- [x] Claims that could not be confirmed are removed or moved into variants with the source that makes them, and the commit body says which.
- [x] Each event has a summary of a few short paragraphs, a `region`, the `terms` a newcomer needs (new ones added to `data/glossary.yaml`), and an `image` where Commons has a fitting file with a clear licence.
- [x] The corpus bullets that make the same claims agree with the events.
- [x] New sources in `data/sources.yaml` have an open `url`, and Wikipedia sources are pinned to an `oldid`.
- [x] `npm run verify` passes.
- [x] Each event panel has been looked at in the browser at desktop and phone widths, and looks right.
- [x] One commit, subject `Verify events 26-30: Pālkuriki Sōmanātha to the Reḍḍi kingdom`, with this file set to `status: done` in it, pushed to `origin main`.
