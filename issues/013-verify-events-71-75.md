---
id: 013
title: "Verify events 71-75: the Official Language Act to Krishnamurti & Gwynn"
status: done
done_in: "All five events verified. The 1966 Act is described as gradual, with English kept until ordered otherwise; the Jnanpith for 1970 was presented in November 1971; the 1985 grammar was read and its 1986 publication recorded as a variant. Mitchell 2009 moved to further reading."
depends_on: []
---

# Verify events 71-75: the Official Language Act to Krishnamurti & Gwynn

Verify the next five unverified events against openly readable sources and bring them up to the website standard, as events 1-10 were.
This is batch 15 of the verification work; events 1-10 are done.

Read first: [AGENTS.md](../AGENTS.md), then the [verification playbook](verification-playbook.md).

## The events

| # | id | Title | Year | Cited now | Corpus document |
|---|---|---|---|---|---|
| 71 | `official-language-act` | Telugu becomes the official language of Andhra Pradesh | 1966 | `ap-official-language-act1966` | [02-linguistic-states.md](../corpus/05-language-movements/02-linguistic-states.md) |
| 72 | `telugu-akademi` | The Telugu Akademi is founded | 1968 | `mitchell2009` | none |
| 73 | `viswanatha-jnanpith` | Viśvanātha Satyanārāyaṇa wins the first Jnanpith for Telugu | 1970 | `jnanpith-laureates` | none |
| 74 | `world-telugu-conference` | The first World Telugu Conference in Hyderabad | 1975 | `mitchell2009` | none |
| 75 | `krishnamurti-gwynn-grammar` | A Grammar of Modern Telugu | 1985 | `krishnamurti-gwynn1985` | [01-grammatical-tradition.md](../corpus/04-grammar-and-lexicography/01-grammatical-tradition.md) |

They live in `data/events/09-modern-age.yaml`.
The corpus documents that make the same claims: [corpus/05-language-movements/02-linguistic-states.md](../corpus/05-language-movements/02-linguistic-states.md), [corpus/04-grammar-and-lexicography/01-grammatical-tradition.md](../corpus/04-grammar-and-lexicography/01-grammatical-tradition.md).

None of the sources cited now has been checked.
Several of them are modern books that are not openly readable; for those, follow the playbook: find an open source for each claim, and move the unread book to `reading`.

## Leads

These are starting points, not checked facts.
Confirm each one in the source before relying on it.

- The Andhra Pradesh Official Language Act 1966: India Code or the AP state gazette.
- Telugu Akademi (1968) and the first World Telugu Conference (1975): the Akademi's own site and contemporary reports.
- Viśvanātha Satyanārāyaṇa's Jnanpith (for 1970, for Rāmāyaṇa Kalpavṛkṣamu): the Bharatiya Jnanpith site lists laureates by year.
- Krishnamurti & Gwynn 1985 is not openly readable; cite the publisher's catalogue record for the bibliographic facts and keep content claims to what an open source supports.

## Done when

- [x] Each of the 5 events is `status: verified` with `verified_on`, and every citation, variants included, has a `loc` from a source you actually opened.
- [x] Claims that could not be confirmed are removed or moved into variants with the source that makes them, and the commit body says which.
- [x] Each event has a summary of a few short paragraphs, a `region`, the `terms` a newcomer needs (new ones added to `data/glossary.yaml`), and an `image` where Commons has a fitting file with a clear licence.
- [x] The corpus bullets that make the same claims agree with the events.
- [x] New sources in `data/sources.yaml` have an open `url`, and Wikipedia sources are pinned to an `oldid`.
- [x] `npm run verify` passes.
- [x] Each event panel has been looked at in the browser at desktop and phone widths, and looks right.
- [x] One commit, subject `Verify events 71-75: the Official Language Act to Krishnamurti & Gwynn`, with this file set to `status: done` in it, on its own branch, with a pull request against `main`, squash-merged once the `verify` check passes.
