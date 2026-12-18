---
id: 014
title: "Verify events 76-80: Telugu University to Telugu Wikipedia"
status: done
done_in: "All five events verified. Telugu University is set against the abolition of the state academies; the Jnanpith for 1988 was no longer tied to one book; Unicode 1.0 was read in the original scan; Krishnamurti's preface disclaims a comparative grammar; the first Telugu Wikipedia main page is dated 10 December 2003. Mitchell 2009 moved to further reading."
depends_on: []
---

# Verify events 76-80: Telugu University to Telugu Wikipedia

Verify the next five unverified events against openly readable sources and bring them up to the website standard, as events 1-10 were.
This is batch 16 of the verification work; events 1-10 are done.

Read first: [AGENTS.md](../AGENTS.md), then the [verification playbook](verification-playbook.md).

## The events

| # | id | Title | Year | Cited now | Corpus document |
|---|---|---|---|---|---|
| 76 | `telugu-university` | Telugu University is founded | 1985 | `mitchell2009` | none |
| 77 | `cnr-jnanpith` | C. Nārāyaṇa Reḍḍi wins the Jnanpith | 1988 | `jnanpith-laureates` | none |
| 78 | `unicode-telugu` | Telugu is encoded in Unicode | 1991 | `unicode-telugu` | [01-script-evolution.md](../corpus/01-script/01-script-evolution.md) |
| 79 | `krishnamurti-dravidian-languages` | Krishnamurti's The Dravidian Languages | 2003 | `krishnamurti2003` | [01-language-family.md](../corpus/00-foundations/01-language-family.md) |
| 80 | `telugu-wikipedia` | Telugu Wikipedia is launched | 2003 | `wikimedia-te` | none |

They live in `data/events/09-modern-age.yaml`.
The corpus documents that make the same claims: [corpus/01-script/01-script-evolution.md](../corpus/01-script/01-script-evolution.md), [corpus/00-foundations/01-language-family.md](../corpus/00-foundations/01-language-family.md).

None of the sources cited now has been checked.
Several of them are modern books that are not openly readable; for those, follow the playbook: find an open source for each claim, and move the unread book to `reading`.

## Leads

These are starting points, not checked facts.
Confirm each one in the source before relying on it.

- Telugu University was founded in 1985 by an Act of the Andhra Pradesh legislature; the university's site and the Act.
- C. Nārāyaṇa Reḍḍi's Jnanpith (for 1988, for Viśvambhara): the Bharatiya Jnanpith site.
- Unicode: the Telugu block arrived with Unicode 1.0 (1991); the Unicode chart (`unicode-telugu`) and the Unicode version history.
- Krishnamurti 2003: the Cambridge catalogue record for the date and publisher.
- Telugu Wikipedia's launch date: Wikimedia's own records (meta.wikimedia.org) and the first revision of te.wikipedia.org's main page.

## Done when

- [x] Each of the 5 events is `status: verified` with `verified_on`, and every citation, variants included, has a `loc` from a source you actually opened.
- [x] Claims that could not be confirmed are removed or moved into variants with the source that makes them, and the commit body says which.
- [x] Each event has a summary of a few short paragraphs, a `region`, the `terms` a newcomer needs (new ones added to `data/glossary.yaml`), and an `image` where Commons has a fitting file with a clear licence.
- [x] The corpus bullets that make the same claims agree with the events.
- [x] New sources in `data/sources.yaml` have an open `url`, and Wikipedia sources are pinned to an `oldid`.
- [x] `npm run verify` passes.
- [x] Each event panel has been looked at in the browser at desktop and phone widths, and looks right.
- [x] One commit, subject `Verify events 76-80: Telugu University to Telugu Wikipedia`, with this file set to `status: done` in it, on its own branch, with a pull request against `main`, squash-merged once the `verify` check passes.
