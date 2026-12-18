---
id: 018
title: "The event picture pushes the panel down when it loads"
status: closed
depends_on: []
---

# The event picture pushes the panel down when it loads

When an event with an `image` is opened, the detail panel first renders with no space for the picture: the caption and credit sit directly under the title.
When the Commons thumbnail arrives, a second or so later, everything below the title jumps down by the height of the picture (about 280 px at 1440 x 900).
It happens on every event with an image, at desktop and phone widths, and is easy to see on a slow connection or on the first visit.
Seen while checking `#kurkyala-inscription` in batch 4 (issue 002).

Read first: [AGENTS.md](../AGENTS.md), then the image markup in `site/src/pages/index.astro` (the `Special:FilePath` URL is built near the top).

## Approach

The page does not know the picture's size before it loads, so it cannot reserve the right height.
Two ways out:

- Record each image's width and height (from the Commons API, `prop=imageinfo&iiprop=size`) in the build, and set `width`/`height` or `aspect-ratio` on the `<img>` so the browser reserves the space.
  The generator could fetch and cache these, or they could live in the event data beside `file`.
- Or give the picture frame a fixed aspect ratio with `object-fit: contain`, accepting letterboxing for unusual shapes.

The first is better: no letterboxing, and no jump.

## Done when

- [ ] Opening any event with an image shows the picture's space reserved from the first paint; nothing below it moves when the image arrives.
- [ ] Checked in the browser at 1440 x 900 and 390 x 844, with a throttled network.
- [ ] `npm run verify` passes.
- [ ] One commit, with this file set to `status: done` in it, on its own branch, with a pull request against `main`, squash-merged once the `verify` check passes.

## Closed

Closed without doing it: the owner decided against changing how the event picture loads.
