# Issues

Open work on the Telugu Timeline, written so that an agent with no prior context can pick one up.
Each issue is one Markdown file with a small front matter block.

## How to work an issue

1. Pick the lowest-numbered issue with `status: open` whose `depends_on` issues are all `done`.
2. Set its `status: in-progress` before you start, so a parallel agent does not take it too.
3. Read [AGENTS.md](../AGENTS.md) first, then the issue, then any document the issue links.
   Verification issues also need the [verification playbook](verification-playbook.md).
4. Do the work, and run `npm run verify` until it passes.
5. In the same commit as the work, set `status: done` and add `done_in:` with a one-line note of what changed.
6. Work on a branch made from the latest `main`, named after the issue, for example `issue-006-events-36-40`.
   Commit with the message the issue asks for, push the branch, and open a pull request against `main`.
   `main` is protected: nothing is pushed to it directly, and the `verify` check must pass.
   Once the `verify` check passes, squash-merge the pull request and delete the branch: `gh pr merge <number> --squash --delete-branch`.
   Merging publishes the website, so then check that the `Website` run on `main` succeeds.
   If `verify` fails, fix it on the branch first; never bypass the check.
   Never add a co-author line.
   Never use the em dash; use "-".

If you find new work while on an issue, add a new file here with the next free number rather than widening the issue you are on.
If an issue turns out to be wrong or impossible, set `status: blocked` and say why under a `## Blocked` heading.
If the owner decides against an issue, set `status: closed` and say why under a `## Closed` heading.

## Index

| # | Issue | Depends on |
|---|---|---|
| 001 | [Verify events 11-15: Nāgārjunakoṇḍa to the Eastern Cāḷukyas](001-verify-events-11-15.md) | |
| 002 | [Verify events 16-20: the Telugu-Kannada script to Kavijanāśrayamu](002-verify-events-16-20.md) | |
| 003 | [Verify events 21-25: Rājarāja Narēndra to the Kākatīyas](003-verify-events-21-25.md) | |
| 004 | [Verify events 26-30: Pālkuriki Sōmanātha to the Reḍḍi kingdom](004-verify-events-26-30.md) | |
| 005 | [Verify events 31-35: Vijayanagara to Annamayya](005-verify-events-31-35.md) | |
| 006 | [Verify events 36-40: Pōtana to the Aṣṭadiggajas](006-verify-events-36-40.md) | |
| 007 | [Verify events 41-45: Molla to Talikota](007-verify-events-41-45.md) | |
| 008 | [Verify events 46-50: the Tanjavur Nāyakas to the fall of Golconda](008-verify-events-46-50.md) | |
| 009 | [Verify events 51-55: Schultze's Bible to Brown's Vemana](009-verify-events-51-55.md) | |
| 010 | [Verify events 56-60: Brown's dictionary to Rājaśēkhara Caritramu](010-verify-events-56-60.md) | |
| 011 | [Verify events 61-65: Kanyāśulkam to the Tāḷḷapāka plates](011-verify-events-61-65.md) | |
| 012 | [Verify events 66-70: Giḍugu's death to Andhra Pradesh](012-verify-events-66-70.md) | |
| 013 | [Verify events 71-75: the Official Language Act to Krishnamurti & Gwynn](013-verify-events-71-75.md) | |
| 014 | [Verify events 76-80: Telugu University to Telugu Wikipedia](014-verify-events-76-80.md) | |
| 015 | [Verify events 81-84: classical status to Telangana](015-verify-events-81-84.md) | |
| 016 | [Move the browser checks into the repo as E2E tests](016-e2e-tests.md) (closed) | |
| 017 | [Era names on the rim are cut short on small wheels](017-rim-era-labels.md) (closed) | |
| 018 | [The event picture pushes the panel down when it loads](018-image-layout-shift.md) (closed) | |

The verification issues are independent of each other, but doing them in order keeps the corpus documents consistent, because neighbouring events share documents and sources.
