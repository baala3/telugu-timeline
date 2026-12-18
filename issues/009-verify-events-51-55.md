---
id: 009
title: "Verify events 51-55: Schultze's Bible to Brown's Vemana"
status: done
done_in: "Verified events 51-55, with six new background notes and the song, grammar and language-family documents updated."
depends_on: []
---

# Verify events 51-55: Schultze's Bible to Brown's Vemana

Verify the next five unverified events against openly readable sources and bring them up to the website standard, as events 1-10 were.
This is batch 11 of the verification work; events 1-10 are done.

Read first: [AGENTS.md](../AGENTS.md), then the [verification playbook](verification-playbook.md).

## The events

| # | id | Title | Year | Cited now | Corpus document |
|---|---|---|---|---|---|
| 51 | `schultze-bible` | Benjamin Schultze translates the Bible into Telugu | 1727 (c.) | `schmitthenner2001` | none |
| 52 | `tyagaraja` | Tyāgarāja is born | 1767 | `jackson1991` | [03-song-traditions.md](../corpus/03-literature/03-song-traditions.md) |
| 53 | `carey-grammar` | William Carey's Telugu grammar is printed at Serampore | 1814 | `carey1814` | [01-grammatical-tradition.md](../corpus/04-grammar-and-lexicography/01-grammatical-tradition.md) |
| 54 | `ellis-dravidian-proof` | Ellis argues that Telugu is not derived from Sanskrit | 1816 | `campbell1816`, `trautmann2006` | [01-language-family.md](../corpus/00-foundations/01-language-family.md) |
| 55 | `brown-vemana` | C. P. Brown publishes the Verses of Vemana | 1829 | `brown1829`, `schmitthenner2001` | [01-grammatical-tradition.md](../corpus/04-grammar-and-lexicography/01-grammatical-tradition.md) |

They live in `data/events/06-southern-courts.yaml` and `data/events/07-print-age.yaml`.
The corpus documents that make the same claims: [corpus/03-literature/03-song-traditions.md](../corpus/03-literature/03-song-traditions.md), [corpus/04-grammar-and-lexicography/01-grammatical-tradition.md](../corpus/04-grammar-and-lexicography/01-grammatical-tradition.md), [corpus/00-foundations/01-language-family.md](../corpus/00-foundations/01-language-family.md).

None of the sources cited now has been checked.
Several of them are modern books that are not openly readable; for those, follow the playbook: find an open source for each claim, and move the unread book to `reading`.

## Leads

These are starting points, not checked facts.
Confirm each one in the source before relying on it.

- Schultze's Telugu Bible translation: the Bible Society records and Wikipedia on Benjamin Schultze; check the year and what was printed versus what stayed in manuscript.
- Tyāgarāja's birth year is disputed (1759 and 1767 are both cited); the event uses 1767, so record the alternative.
- Carey 1814, Campbell 1816 and Brown 1829 are 19th-century books; look for each on archive.org or Google Books and cite pages.
- Ellis's note in Campbell's grammar is the "Dravidian proof"; Trautmann 2006 is not openly readable, but the note itself is in Campbell 1816.

## Done when

- [x] Each of the 5 events is `status: verified` with `verified_on`, and every citation, variants included, has a `loc` from a source you actually opened.
- [x] Claims that could not be confirmed are removed or moved into variants with the source that makes them, and the commit body says which.
- [x] Each event has a summary of a few short paragraphs, a `region`, the `terms` a newcomer needs (new ones added to `data/glossary.yaml`), and an `image` where Commons has a fitting file with a clear licence.
- [x] The corpus bullets that make the same claims agree with the events.
- [x] New sources in `data/sources.yaml` have an open `url`, and Wikipedia sources are pinned to an `oldid`.
- [x] `npm run verify` passes.
- [x] Each event panel has been looked at in the browser at desktop and phone widths, and looks right.
- [x] One commit, subject `Verify events 51-55: Schultze's Bible to Brown's Vemana`, with this file set to `status: done` in it, on its own branch, with a pull request open against `main`.
