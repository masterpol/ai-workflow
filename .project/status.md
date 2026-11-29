# Status

> Index only — hard cap **100 lines**. Detail lives per-pitch in `pitches/{slug}/`; history in `runs/`.

## Active pitches
| Pitch | Hill | Phase | Appetite | Last touched |
|-------|------|-------|----------|--------------|
| 06-workflow-v3-rollout | shaped; amended 2026-10-21 | shape | small-batch | 2026-10-21 |
| 07-archify-local-library | shaped: gitignore skill packages so Archify does not commit as source; builds on the v2.62.0 doctor (merge pending) | shape | small-batch | 2026-11-26 |

Folder numbers are the **implementation order** (lower first, ranked 2026-11-25 by impact and dependencies):
- **00** package-less-ship-verification: shipped 2026-11-25 (v2.57.0); other numbers unchanged.
- **01** review-bench-hardening: shipped 2026-11-26 (v2.58.1).
- **02** workspace-slim: shipped 2026-11-26 (v2.59.1).
- **03** knowledge-distill: passed and parked 2026-11-27 (see Parked pitches).
- **04** greenfield-kickoff: closed 2026-11-28 (A v2.60.0, B1 v2.61.0, B2a v2.63.0; saved draft and resume cut). Compacted; see `records/shipped/04-greenfield-kickoff.md`.
- **05** workspace-recovery: shipped 2026-11-28 (v2.64.0) as a read-only local-data view; archive removal was dropped.
- **06** workflow-v3-rollout: Sync installed projects to a pinned release, so it follows the next version.
- **07** archify-local-library: Enforce `.gitignore` rules for installed skill packages so Archify stays local instance data instead of tracked source.
- **Before 00, two small bug fixes with no pitch** (`_followups.md`): installed skill packages are committed and indexed (the largest size win); new installs inherit this repository's identity.

## Parked pitches
- **03-knowledge-distill** (2026-11-27, kept at `pitches/03-knowledge-distill/` because records link to it): summaries loaded more text; a single-topic loader does not fit real gate questions, which miss cards rather than load too many words. See `parking-decision.md` and `pilot/gate-comparison.md`.

## Recent ships (last 5)
| Pitch | Shipped | Notes |
|-------|---------|-------|
| fix-doctor-fix-follows-template-links | 2026-11-29 | v2.64.1, not yet committed or published. Six reproduced link cases and two import-time JSON leaks fixed. Trusted projects only: sync preview runs project code; sync can still write through a hard-linked file. 2.64.0 notes lack the preview warning. See `pitches/fix-doctor-fix-follows-template-links/SHIPPED.md` and `runs/2026-11-29-fix-doctor-fix-follows-template-links.md` |
| knowledge-query-recall (08, study) | 2026-11-28 | No version; no product change. 6 of 7 tasks missed a note judged decisive; rule says shape a search change as a new bet. See `records/shipped/08-knowledge-query-recall.md` and `runs/2026-11-28-knowledge-query-recall.md`. |
| workspace-local-data (05) | 2026-11-28 | v2.64.0. `workspace-report --local` lists local data with cautious notes; deletes nothing and calls nothing recreatable. Last audit fix not independently reviewed. See `records/shipped/05-workspace-recovery.md` and `runs/2026-11-28-workspace-local-data.md`. |
| greenfield-kickoff part B2a | 2026-11-28 | v2.63.0. New `/project-kickoff` interview and recovery; instructions only. Five new-interview behavior cases unrun, no live owner run, command name unchecked. See `records/shipped/04-greenfield-kickoff.md` and `runs/2026-11-28-greenfield-kickoff-part-b2a.md`. Pitch 04 is closed; saved draft and resume were cut. |
| fix-bun-project-preload | 2026-11-27 | v2.62.0. Read-only checks no longer run a project's code through Bun, its Graphify script or OpenCode plugins; Bun skips parse checks. Open: `doctor --fix` follows template symlinks. Draft PR #18, not merged. See `records/shipped/fix-bun-project-preload.md` and `runs/2026-11-27-fix-bun-project-preload.md`. |

## Open rabbit holes across active pitches
- Legacy source access, content and media totals, and school-site ownership.
- Identity, privacy, data residency, infrastructure, and operational vendor decisions.
- Canonical paths and redirect treatment for current school domains.

## Followups backlog
→ `.project/pitches/_followups.md` (includes six orca-balanced-role-pools followups, six state-project-sources followups, five state-project-depth followups, seven orca-api-currency-and-opencode2 followups, eight orca-bounded-control-receipts followups, nine archify-replaces-state followups and a "Superseded by archify-replaces-state" section; prior backlog retained)

## /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped)
Forced report: `runs/cooldown-2026-10-21-forced.md` (promoted C5, C8 rules; closed C4, C9 as already codified; bundled C6, C7 as candidate pitches). Earlier: `runs/cooldown-2026-10-21.md`. Corrected the stale October 8 counter: nine completed pitches followed the preserved October 17 review. C4–C9 decided; C1–C3 and the October 17 candidates approved 2026-10-22 (C1 closed as already implemented; C2, C3 and the 10-17 bundles are candidate pitches; C6, C7 are pitch drafts). No promotions, archives, revivals or backlog bundles applied; individual approval required.

## /cooldown due now (19 releases since the 2026-10-23 forced cooldown; the 08 study released no version)
Review first: "For /cooldown: sync and doctor on untrusted projects" in the backlog (sync, preview included, runs project code).
