---
id: 012
title: "Verify events 66-70: Giḍugu's death to Andhra Pradesh"
status: done
done_in: "All five events verified. Giḍugu's death is marked disputed (20 January per his son, 22 January in most accounts); Andhra State is now the first linguistic state of independent India, since Orissa came earlier; Kurnool was a temporary capital."
depends_on: []
---

# Verify events 66-70: Giḍugu's death to Andhra Pradesh

Verify the next five unverified events against openly readable sources and bring them up to the website standard, as events 1-10 were.
This is batch 14 of the verification work; events 1-10 are done.

Read first: [AGENTS.md](../AGENTS.md), then the [verification playbook](verification-playbook.md).

## The events

| # | id | Title | Year | Cited now | Corpus document |
|---|---|---|---|---|---|
| 66 | `gidugu-dies` | Giḍugu Rāmamūrti dies | 1940 | `mitchell2009` | [01-spoken-language-movement.md](../corpus/05-language-movements/01-spoken-language-movement.md) |
| 67 | `mahaprasthanam` | Śrī Śrī's Mahāprasthānam is published | 1950 | `narayanarao2003` | none |
| 68 | `potti-sriramulu` | Poṭṭi Śrīrāmulu dies fasting for an Andhra state | 1952 | `mitchell2009` | [02-linguistic-states.md](../corpus/05-language-movements/02-linguistic-states.md) |
| 69 | `andhra-state` | Andhra State is formed, India's first linguistic state | 1953 | `andhra-state-act1953`, `mitchell2009` | [02-linguistic-states.md](../corpus/05-language-movements/02-linguistic-states.md) |
| 70 | `andhra-pradesh-formed` | Andhra Pradesh unites the Telugu-speaking regions | 1956 | `states-reorganisation-act1956` | [02-linguistic-states.md](../corpus/05-language-movements/02-linguistic-states.md) |

They live in `data/events/08-spoken-word-age.yaml` and `data/events/09-modern-age.yaml`.
The corpus documents that make the same claims: [corpus/05-language-movements/01-spoken-language-movement.md](../corpus/05-language-movements/01-spoken-language-movement.md), [corpus/05-language-movements/02-linguistic-states.md](../corpus/05-language-movements/02-linguistic-states.md).

None of the sources cited now has been checked.
Several of them are modern books that are not openly readable; for those, follow the playbook: find an open source for each claim, and move the unread book to `reading`.

## Leads

These are starting points, not checked facts.
Confirm each one in the source before relying on it.

- Giḍugu Rāmamūrti died on 22 January 1940; check the date.
- Mahāprasthānam's publication year (1950) against the first edition.
- Poṭṭi Śrīrāmulu's fast (19 October to 15 December 1952) and the announcement of Andhra State: Lok Sabha debates and PIB records may be online.
- The Andhra State Act 1953 and the States Reorganisation Act 1956 are on India Code; cite sections.

## Done when

- [x] Each of the 5 events is `status: verified` with `verified_on`, and every citation, variants included, has a `loc` from a source you actually opened.
- [x] Claims that could not be confirmed are removed or moved into variants with the source that makes them, and the commit body says which.
- [x] Each event has a summary of a few short paragraphs, a `region`, the `terms` a newcomer needs (new ones added to `data/glossary.yaml`), and an `image` where Commons has a fitting file with a clear licence.
- [x] The corpus bullets that make the same claims agree with the events.
- [x] New sources in `data/sources.yaml` have an open `url`, and Wikipedia sources are pinned to an `oldid`.
- [x] `npm run verify` passes.
- [x] Each event panel has been looked at in the browser at desktop and phone widths, and looks right.
- [x] One commit, subject `Verify events 66-70: Giḍugu's death to Andhra Pradesh`, with this file set to `status: done` in it, on its own branch, with a pull request against `main`, squash-merged once the `verify` check passes.
