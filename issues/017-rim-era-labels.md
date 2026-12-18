---
id: 017
title: "Era names on the rim are cut short on small wheels"
status: closed
depends_on: []
---

# Era names on the rim are cut short on small wheels

The era names drawn around the rim of the wheel are truncated with an ellipsis when the wheel is small.
On a 390 px phone screen most of them are unreadable: "Drav…", "Telugu in th…", "The Spoken…", "Print and the C…", "The South…", "The Prabandh…" and a bare "The…".
On a 1024 x 700 window several are cut too.
They are fine on a 1440 x 900 desktop.

Read first: [AGENTS.md](../AGENTS.md), then `draw()` and `arcText()` in `site/src/scripts/wheel.ts`.

## Cause

Each era's label is fitted to the arc its events span (`fit(era.title, arcLen - 10)`).
Eras are spaced by number of events, not by years, so an era with few events (Dravidian Roots has four) gets a short arc, and the long titles from `data/eras.yaml` do not fit.

## Options to weigh

- A `short` title per era in `data/eras.yaml` (for example "Roots", "Prakrit", "Inscriptions", "Kavitrayam"), used on the rim when the full title does not fit. This needs the schema, the checker and AGENTS.md updated.
- Show the full title only for the selected era, and short titles or none for the rest; the era tabs below the wheel already name every era.
- Let a label run past its own arc when its neighbours are short, as long as labels do not overlap.

Pick the one that reads best at all three sizes, and say why in the commit body.
A label must never be a lone article such as "The…".

## Done when

- [ ] At 390 x 844, 1024 x 700 and 1440 x 900, every era label on the rim is either a whole word or phrase or deliberately hidden, and none overlap.
- [ ] Screenshots at the three sizes have been looked at.
- [ ] `npm run verify` passes.
- [ ] One commit, subject `Keep era names on the rim readable on small wheels`, with this file set to `status: done` in it, on its own branch, with a pull request against `main`, squash-merged once the `verify` check passes.

## Closed

Closed without doing it: the owner decided against changing the era labels on the rim.
