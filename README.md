# The Telugu Timeline (తెలుగు కాలరేఖ)

A source-cited history of the Telugu language, from its Dravidian roots to the present.
Every event carries its sources, its reliability tags and the disagreements around it.

Explore it at [kaalachakram.balashekhar.me](https://kaalachakram.balashekhar.me/).

> **Status: every event verified.**
> All the events have been checked against the sources they cite, by December 2026.
> A new event is marked `unverified` until someone checks it in the same way.
> See [AGENTS.md](AGENTS.md) for how verification works.

## The method

- **Cite everything.** Each event and claim names its sources, and every source is an entry in the [bibliography](SOURCES.md).
- **Keep disagreements.** Where scholars or traditions disagree, every position is recorded as a variant with its own source, never merged into one story. An event tagged `disputed` must have variants; the checker enforces it.
- **Tag reliability.** `scholarly`, `traditional`, `disputed` and `folk` say what kind of claim you are reading.
- **Separate verification.** An event is `verified` only after someone has checked it against its sources, and the date of the check is recorded.

## The eras

<!-- contents:start -->
| When | Era | తెలుగు | Events |
|---|---|---|---|
| before 300 BCE | [Dravidian Roots](timeline/00-dravidian-roots.md) | ద్రావిడ మూలాలు | 4 |
| 300 BCE–575 CE | [Telugu in the Prakrit Age](timeline/01-prakrit-age.md) | ప్రాకృత యుగం | 8 |
| 575 CE–1020 | [The Inscriptional Age](timeline/02-inscriptional-age.md) | శాసన యుగం | 8 |
| 1020–1400 | [From Nannaya to Errana](timeline/03-kavitraya-age.md) | కవిత్రయ యుగం | 12 |
| 1400–1500 | [The Age of Srinatha and Potana](timeline/04-srinatha-age.md) | శ్రీనాథ యుగం | 4 |
| 1500–1600 | [The Prabandha Age](timeline/05-prabandha-age.md) | ప్రబంధ యుగం | 9 |
| 1600–1800 | [The Southern and Deccan Courts](timeline/06-southern-courts.md) | దక్షిణాంధ్ర యుగం | 7 |
| 1800–1900 | [Print and the Colonial Encounter](timeline/07-print-age.md) | ముద్రణ యుగం | 9 |
| 1900–1956 | [The Spoken Word and the Nation](timeline/08-spoken-word-age.md) | వ్యావహారిక భాషా యుగం | 8 |
| 1956 to the present | [Modern Telugu](timeline/09-modern-age.md) | ఆధునిక తెలుగు | 15 |
<!-- contents:end -->

The full chronology is in [TIMELINE.md](TIMELINE.md).
Why the eras fall where they do is explained in [How the timeline is divided](corpus/00-foundations/03-periodization.md).

## Layout

```
data/
  eras.yaml            the ten eras, in order
  events/<era>.yaml    the events of each era: the source of truth for the timeline
  sources.yaml         the bibliography; every citation is a key into it
  events.jsonl         generated: all events as JSON lines
corpus/                prose: one file per topic, cited and cross-linked to events
TIMELINE.md            generated: the chronology hub
timeline/<era>.md      generated: one readable file per era
SOURCES.md             generated: the bibliography
tools/                 generator, checker and tests (Node)
site/                  the website (Astro): one page, the కాలచక్రం wheel, built from data/
.github/workflows/     checks every pull request, and publishes the website on every push to main
```

Start with the [corpus](corpus/README.md) to read by topic, or with the [timeline](TIMELINE.md) to read in order.

## Working on it

Requires Node 22.18 or newer.

```sh
npm install
npm run generate   # rebuild TIMELINE.md, timeline/, SOURCES.md and data/events.jsonl from data/
npm run check      # validate data, links, anchors, citations and generated files
npm test           # tool tests
npm run dev        # website at http://localhost:4321
npm run build      # check, then build the website into site/dist
npm run verify     # everything above, the way CI should run it
```

## Inspiration

The structure and method follow [The Hindu Timeline](https://github.com/thekoalaperson/the-Hindu-timeline), a source-cited, variant-preserving corpus of Hindu chronology.
This project applies the same approach to a single language.
It differs in keeping events as structured data from which the readable timeline is generated, and in tracking verification per event.
