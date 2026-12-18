---
id: 015
title: "Verify events 81-84: classical status to Telangana"
status: open
depends_on: []
---

# Verify events 81-84: classical status to Telangana

Verify the next five unverified events against openly readable sources and bring them up to the website standard, as events 1-10 were.
This is batch 17 of the verification work; events 1-10 are done.

Read first: [AGENTS.md](../AGENTS.md), then the [verification playbook](verification-playbook.md).

## The events

| # | id | Title | Year | Cited now | Corpus document |
|---|---|---|---|---|---|
| 81 | `classical-language` | Telugu is declared a classical language | 2008 | `moc-classical2008` | [02-linguistic-states.md](../corpus/05-language-movements/02-linguistic-states.md) |
| 82 | `census-2011` | About 81 million first-language speakers | 2011 | `census2011-language` | none |
| 83 | `ravuri-jnanpith` | Rāvūri Bharadvāja wins the Jnanpith | 2012 | `jnanpith-laureates` | none |
| 84 | `telangana-formed` | Telangana becomes a separate state | 2014 | `ap-reorganisation-act2014` | [02-linguistic-states.md](../corpus/05-language-movements/02-linguistic-states.md) |

They live in `data/events/09-modern-age.yaml`.
The corpus document that makes the same claims: [corpus/05-language-movements/02-linguistic-states.md](../corpus/05-language-movements/02-linguistic-states.md).

None of the sources cited now has been checked.
Several of them are modern books that are not openly readable; for those, follow the playbook: find an open source for each claim, and move the unread book to `reading`.

## Leads

These are starting points, not checked facts.
Confirm each one in the source before relying on it.

- Classical language status (1 November 2008 announcement): the Press Information Bureau release.
- Census 2011: the C-16 language table on censusindia.gov.in gives the count of Telugu first-language speakers; cite the table and the figure.
- Rāvūri Bharadvāja's Jnanpith (for 2012, for Pākuḍurāḷḷu): the Bharatiya Jnanpith site.
- Telangana's formation on 2 June 2014: the Andhra Pradesh Reorganisation Act 2014 on India Code.

## Done when

- [ ] Each of the 4 events is `status: verified` with `verified_on`, and every citation, variants included, has a `loc` from a source you actually opened.
- [ ] Claims that could not be confirmed are removed or moved into variants with the source that makes them, and the commit body says which.
- [ ] Each event has a summary of a few short paragraphs, a `region`, the `terms` a newcomer needs (new ones added to `data/glossary.yaml`), and an `image` where Commons has a fitting file with a clear licence.
- [ ] The corpus bullets that make the same claims agree with the events.
- [ ] New sources in `data/sources.yaml` have an open `url`, and Wikipedia sources are pinned to an `oldid`.
- [ ] `npm run verify` passes.
- [ ] Each event panel has been looked at in the browser at desktop and phone widths, and looks right.
- [ ] One commit, subject `Verify events 81-84: classical status to Telangana`, with this file set to `status: done` in it, on its own branch, with a pull request against `main`, squash-merged once the `verify` check passes.
