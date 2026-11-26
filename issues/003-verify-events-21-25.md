---
id: 003
title: "Verify events 21-25: Rājarāja Narēndra to the Kākatīyas"
status: done
done_in: "Events 21-25 verified against Venkataramanayya 1950, the 1968 Osmania critical edition of Nannaya and the 1928 Araṇya parva, Veeresalingam's Āndhra Kavula Caritramu, the 1994 Kumārasambhavamu and Parabrahma Sastry 1975; the Kākatīya event moved from Orugallu to Anumakoṇḍa"
depends_on: []
---

# Verify events 21-25: Rājarāja Narēndra to the Kākatīyas

Verify the next five unverified events against openly readable sources and bring them up to the website standard, as events 1-10 were.
This is batch 5 of the verification work; events 1-10 are done.

Read first: [AGENTS.md](../AGENTS.md), then the [verification playbook](verification-playbook.md).

## The events

| # | id | Title | Year | Cited now | Corpus document |
|---|---|---|---|---|---|
| 21 | `rajaraja-narendra` | Rājarāja Narēndra rules from Rājamahēndravaram | 1022 | `narayanarao-shulman2002` | [01-kavitrayam.md](../corpus/03-literature/01-kavitrayam.md) |
| 22 | `nannaya-bharatamu` | Nannaya begins the Telugu Mahābhārata | 1050 (c.) | `nannaya-bharatamu`, `narayanarao-shulman2002` | [01-kavitrayam.md](../corpus/03-literature/01-kavitrayam.md) |
| 23 | `andhra-shabdachintamani` | Āndhra Śabdacintāmaṇi, a grammar of Telugu in Sanskrit | 1050 (c.) | `arudra-samagra`, `krishnamurti2003` | [01-grammatical-tradition.md](../corpus/04-grammar-and-lexicography/01-grammatical-tradition.md) |
| 24 | `nannechoda-kumarasambhavamu` | Nannecōḍa's Kumārasambhavamu and "jānu tenugu" | 1150 (c.) | `narayanarao-shulman2002`, `arudra-samagra` | [01-kavitrayam.md](../corpus/03-literature/01-kavitrayam.md) |
| 25 | `kakatiya-rise` | The Kākatīyas become independent at Orugallu | 1163 (c.) | `talbot2001` | none |

They live in `data/events/03-kavitraya-age.yaml`.
The corpus documents that make the same claims: [corpus/03-literature/01-kavitrayam.md](../corpus/03-literature/01-kavitrayam.md), [corpus/04-grammar-and-lexicography/01-grammatical-tradition.md](../corpus/04-grammar-and-lexicography/01-grammatical-tradition.md).

None of the sources cited now has been checked.
Several of them are modern books that are not openly readable; for those, follow the playbook: find an open source for each claim, and move the unread book to `reading`.

## Leads

These are starting points, not checked facts.
Confirm each one in the source before relying on it.

- Nannaya's Āndhra Mahābhāratamu is on Telugu Wikisource and archive.org; the opening verses name Rājarāja Narēndra as patron and are the source for the commission.
- Āndhra Śabdacintāmaṇi: its attribution to Nannaya is traditional and contested; look for an edition on archive.org and for a scholarly discussion that is openly readable.
- Nannecōḍa's Kumārasambhavamu was published by Manavalli Ramakrishna Kavi; check the "jānu tenugu" phrase in the text itself.
- The Kākatīyas' independence date (1163) comes from inscriptions such as the Hanumakonda inscription of Rudradeva; the Hyderabad Archaeological Series volumes on archive.org may have it. Talbot 2001 is not openly readable.

## Done when

- [x] Each of the 5 events is `status: verified` with `verified_on`, and every citation, variants included, has a `loc` from a source you actually opened.
- [x] Claims that could not be confirmed are removed or moved into variants with the source that makes them, and the commit body says which.
- [x] Each event has a summary of a few short paragraphs, a `region`, the `terms` a newcomer needs (new ones added to `data/glossary.yaml`), and an `image` where Commons has a fitting file with a clear licence.
- [x] The corpus bullets that make the same claims agree with the events.
- [x] New sources in `data/sources.yaml` have an open `url`, and Wikipedia sources are pinned to an `oldid`.
- [x] `npm run verify` passes.
- [x] Each event panel has been looked at in the browser at desktop and phone widths, and looks right.
- [x] One commit, subject `Verify events 21-25: Rājarāja Narēndra to the Kākatīyas`, with this file set to `status: done` in it, pushed to `origin main`.
