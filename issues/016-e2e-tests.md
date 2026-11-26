---
id: 016
title: "Move the browser checks into the repo as E2E tests"
status: closed
depends_on: []
---

# Move the browser checks into the repo as E2E tests

The website has no end-to-end tests in the repo.
Every UI check so far was a throwaway Playwright script run by hand against `astro preview`, so each verification batch re-checks the panels by eye and regressions can slip through.
Bring those checks into the repo so any agent can run them with one command.

Read first: [AGENTS.md](../AGENTS.md), `site/src/pages/index.astro`, `site/src/scripts/wheel.ts`, `site/src/styles/wheel.css`.

## What the hand-run scripts checked

Each of these was found to matter at least once; keep every one.

- **No errors:** no page errors, no console errors and no failed requests on load and while moving around.
- **Deep links:** opening `/#<event-id>` selects that event, and the hash follows the selection.
- **The wheel:** arrow keys, the list, the era tabs, search and the kind filters all move or filter the selection; "First", "Latest" and "Surprise me" work; the Method dialog opens and closes and focus returns to the page.
- **The event panel**, for a few verified events (`proto-dravidian`, `megasthenes-andarae`, `ashoka-andhras`, `nagabu-claim`):
  - the image loads (`naturalWidth > 0`), and its credit and licence line is present;
  - the summary has more than one paragraph;
  - the background notes, the Region/Era/Position list and the source groups (Primary sources, Scholarship, Reference, Further reading) render;
  - each source appears once even when an event and its variant cite it (a fixed regression);
  - "Travel onward to related moments" buttons select another event;
  - Earlier and Later step through events; Earlier is disabled on the first event, and the last offers "Begin again";
  - "Copy link" puts the event's URL on the clipboard.
- **Phone width (390 x 844):** no horizontal overflow on the page, and the image and sources sections fit.
- **The hub:** the centre of the wheel shows the selected event's date, with the era and position when there is room.

## What to build

- Add `@playwright/test` as a pinned dev dependency of the `site` workspace, with a config that builds the site, serves it with `astro preview`, and runs Chromium at desktop (1440 x 900) and phone (390 x 844) sizes.
- Put the tests in `site/e2e/`, and add `npm run e2e` at the root and in `site`.
- Decide whether `npm run verify` should run the E2E tests. It should if they are fast and stable; if not, document why and make `e2e` a separate required step in AGENTS.md.
- Add visual snapshots only where they are stable: the canvas is animated, so wait for the wheel to settle (or use reduced motion) before taking one.
- Make the tests robust: wait on real conditions (image `complete`, `document.fonts.ready`), never on fixed sleeps.
- Update AGENTS.md section 5 and the [verification playbook](verification-playbook.md) "Checking the result" section to point at the new command.

## Done when

- [ ] `npm run e2e` passes from a clean checkout after `npm ci` and `npx playwright install chromium`.
- [ ] Every check in the list above is covered, at both sizes where it applies.
- [ ] The tests pass ten runs in a row (`--repeat-each=10`) with no flakes.
- [ ] AGENTS.md and the playbook say how to run them.
- [ ] One commit, subject `Add end-to-end tests for the website`, with this file set to `status: done` in it, pushed to `origin main`.

## Closed

Closed without doing it: the owner decided not to add end-to-end tests for now.
UI checks stay by hand, as the verification playbook describes.
