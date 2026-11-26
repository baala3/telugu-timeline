---
id: 001
title: "Verify events 11-15: Nāgārjunakoṇḍa to the Eastern Cāḷukyas"
status: done
done_in: "Events 11-15 verified against Vogel 1929 (EI 20), Nilakanta Sastri & Venkataramayya 1947 (EI 27), Budaraju 1971 and Venkataramanayya 1950; Kalamalla retitled, as it is undated"
depends_on: []
---

# Verify events 11-15: Nāgārjunakoṇḍa to the Eastern Cāḷukyas

Verify the next five unverified events against openly readable sources and bring them up to the website standard, as events 1-10 were.
This is batch 3 of the verification work; events 1-10 are done.

Read first: [AGENTS.md](../AGENTS.md), then the [verification playbook](verification-playbook.md).

## The events

| # | id | Title | Year | Cited now | Corpus document |
|---|---|---|---|---|---|
| 11 | `ikshvaku-nagarjunakonda` | Ikṣvāku inscriptions at Nāgārjunakoṇḍa | 250 (c.) | `salomon1998` | [01-early-telugu-inscriptions.md](../corpus/02-inscriptions/01-early-telugu-inscriptions.md) |
| 12 | `shift-to-sanskrit` | Royal records move from Prakrit to Sanskrit | 400 (c.) | `salomon1998` | [01-early-telugu-inscriptions.md](../corpus/02-inscriptions/01-early-telugu-inscriptions.md) |
| 13 | `kalamalla-inscription` | The Kalamalla inscription, the earliest dated record in Telugu | 575 (c.) | `krishnamurti2003` | [01-early-telugu-inscriptions.md](../corpus/02-inscriptions/01-early-telugu-inscriptions.md) |
| 14 | `renati-chola-records` | Reṇāṭi Cōḷa records establish Telugu prose | 600 (c.) | `krishnamurti2003` | [01-early-telugu-inscriptions.md](../corpus/02-inscriptions/01-early-telugu-inscriptions.md) |
| 15 | `eastern-chalukyas-vengi` | The Eastern Cāḷukyas establish themselves at Vēṅgi | 624 (c.) | `narayanarao-shulman2002`, `talbot2001` | [01-early-telugu-inscriptions.md](../corpus/02-inscriptions/01-early-telugu-inscriptions.md) |

They live in `data/events/01-prakrit-age.yaml` and `data/events/02-inscriptional-age.yaml`.
The corpus document that makes the same claims: [corpus/02-inscriptions/01-early-telugu-inscriptions.md](../corpus/02-inscriptions/01-early-telugu-inscriptions.md).

None of the sources cited now has been checked.
Several of them are modern books that are not openly readable; for those, follow the playbook: find an open source for each claim, and move the unread book to `reading`.

## Leads

These are starting points, not checked facts.
Confirm each one in the source before relying on it.

- Budaraju 1971 (`budaraju1971`, archive.org `in.ernet.dli.2015.493129`) prints the Kalamalla and Reṇāṭi Cōḷa texts in its A series and discusses their dates in the introduction; it also cites their first editions.
- The Wikipedia article on Old Telugu (`wp-old-telugu`, already a source) quotes the Kalamalla text; check whether its reading matches Budaraju's.
- The Ikṣvāku inscriptions of Nāgārjunakoṇḍa were first edited by J. Ph. Vogel in *Epigraphia Indica* 20; look for that volume on archive.org. Check what, if anything, they contain that is Telugu (place or personal names), rather than assuming it.
- For the move from Prakrit to Sanskrit in royal records, D. C. Sircar's *Indian Epigraphy* (1965) may be on archive.org. Salomon 1998 is not openly readable: keep it as `reading` unless you can open it.
- Krishnamurti 2003 and Narayana Rao & Shulman 2002 are not openly readable either. The Eastern Cāḷukya founding date (Kubja Viṣṇuvardhana, c. 624) should be checked against an open edition or the Wikipedia article, and the claim that their court is "the cradle of Telugu literature" either sourced or softened.
- The `kalamalla-inscription` variant about Erragudipadu needs a source that actually makes the comparison.

## Done when

- [x] Each of the 5 events is `status: verified` with `verified_on`, and every citation, variants included, has a `loc` from a source you actually opened.
- [x] Claims that could not be confirmed are removed or moved into variants with the source that makes them, and the commit body says which.
- [x] Each event has a summary of a few short paragraphs, a `region`, the `terms` a newcomer needs (new ones added to `data/glossary.yaml`), and an `image` where Commons has a fitting file with a clear licence.
- [x] The corpus bullets that make the same claims agree with the events.
- [x] New sources in `data/sources.yaml` have an open `url`, and Wikipedia sources are pinned to an `oldid`.
- [x] `npm run verify` passes.
- [x] Each event panel has been looked at in the browser at desktop and phone widths, and looks right.
- [x] One commit, subject `Verify events 11-15: Nāgārjunakoṇḍa to the Eastern Cāḷukyas`, with this file set to `status: done` in it, pushed to `origin main`.
