# Status

> Index only — hard cap **100 lines**. Detail lives per-pitch in `pitches/{slug}/`; history in `runs/`.

## Active pitches
| Pitch | Hill | Phase | Appetite | Last touched |
|-------|------|-------|----------|--------------|
| 06-workflow-v3-rollout | shaped; amended 2026-10-21 | shape | small-batch | 2026-10-21 |
| 11-state-multi-page | Track A shipped (2.74.0); Tracks B, C need plans | ship → plan | big-batch (epic, tracks A/B/C) | 2026-12-09 |
| 12-ccusage-token-tracking | Track A shipped (2.75.0); Track B not planned | shape (B1–B4) | epic (A, then B1–B4) | 2026-12-09 |
| 13-archify-local-reports | Track A built (S0-S5 done), audit cycle 1 passed: 0 must-fix, 5 should-fix fixed, 2 deferred | audit | epic (Track A, then B after 12 B3) | 2026-12-09 |

Folder numbers are the **implementation order** (lower first, ranked 2026-11-25 by impact and dependencies):
- **00** package-less-ship-verification: shipped 2026-11-25 (v2.57.0); other numbers unchanged.
- **01** review-bench-hardening: shipped 2026-11-26 (v2.58.1).
- **02** workspace-slim: shipped 2026-11-26 (v2.59.1).
- **03** knowledge-distill: passed and parked 2026-11-27 (see Parked pitches).
- **04** greenfield-kickoff: closed 2026-11-28 (A v2.60.0, B1 v2.61.0, B2a v2.63.0; saved draft and resume cut). Compacted; see `records/shipped/04-greenfield-kickoff.md`.
- **05** workspace-recovery: shipped 2026-11-28 (v2.64.0) as a read-only local-data view; archive removal was dropped.
- **06** workflow-v3-rollout: Sync installed projects to a pinned release, so it follows the next version.
- **07** archify-local-library: shipped 2026-12-08 (v2.66.0).
- **09a** mcp-access-check: shipped 2026-12-08 (v2.67.0).
- **09b** manage-mcp: shipped 2026-12-08 in five tracks (A1 2.68.0, A2a 2.69.0, A2b 2.70.0, B1 2.71.0, B2 2.72.0).
- **10** mcp-aware-routing: shipped 2026-12-08 (v2.73.0); workers need a proof entry (S0 spike pending), so MCP scopes run on the coordinator or stop.
- **11** state-multi-page: Track A shipped 2026-12-09 (v2.74.0): multi-page `/state` (report map, Overview, deployment, delivery, agent loop, incident runbook); Track B star map, Track C API request chain follow.
- **12** ccusage-token-tracking: Track A shipped 2026-12-09 (v2.75.0): pinned ccusage (offline, telemetry off), session ledger, report joined to pitches and rendered by Archify; Track B retires the old collector after pitch 11 S1–S2.
- **13** archify-local-reports: workflow-usage and flow-report pages rendered by Archify like `/state` and `tokens.html`; shared Archify draft module (also closes pitch 12 followup S9).
- **Before 00, two small bug fixes with no pitch** (`_followups.md`): installed skill packages are committed and indexed (the largest size win); new installs inherit this repository's identity.

## Parked pitches
- **03-knowledge-distill** (passed 2026-11-27; compacted 2026-12-09): summaries loaded more text; a single-topic loader does not fit real gate questions, which miss cards rather than load too many words. See `done-work.md` and decision `knowledge-distill-passed-condensing-loads-more-and-finding-cards-is-the-gap`.

## Recent ships (last 5)
| Pitch | Shipped | Notes |
|-------|---------|-------|
| ccusage-token-tracking (12), Track A | 2026-12-09 | v2.75.0. Pinned ccusage 20.1.3 (sha512, offline, telemetry off, pinned config), session ledger of raw ids, report joined to pitches on exact ids and rendered by Archify (Git-ignored). 1 audit cycle, 0 must-fix. See `pitches/12-ccusage-token-tracking/SHIPPED-A.md` and `runs/2026-12-09-12-ccusage-token-tracking-a.md` |
| state-multi-page (11) track A | 2026-12-09 | v2.74.0. `/state --pages` writes a report map plus Overview, deployment ownership, delivery workflow, agent tool-call loop and incident runbook pages; per-page receipts and bundle-sync reset; line-based CI and deploy readers keep names only and count what they skip. 2 audit cycles, 3 must-fix fixed (cubic regex, copied URL, duplicate ids). See `pitches/11-state-multi-page/SHIPPED-A.md` and `runs/2026-12-09-11-state-multi-page-a.md` |
| fix-mcp-data-gitignore | 2026-12-09 | v2.73.1. Doctor check `.gitignore (MCP data)`: installed projects must ignore `.project/mcp/access.json`, `managed.json`, `journal.json` (sync never edits `.gitignore`); negation-aware, linear, compared with `git check-ignore`. 1 audit cycle, fixes author-checked. Compacted; see `done-work.md`, issue `local-data-ignored-only-in-the-bundle-reaches-git-in-installed-projects` and `runs/2026-12-09-fix-mcp-data-gitignore.md` |
| mcp-aware-routing (10) | 2026-12-08 | v2.73.0. Scopes declare `needs`; Orca dispatch sends them only to a vendor with a fresh `connected` row for every server, else a ledger-recorded coordinator attempt (`coordinator-done`), else stop with fix ids; never route `normal`. Worker proof table empty (S0 not run from an Orca terminal). 1 audit cycle (real must-fix: settled attempt reopened a gated task), fixes author-checked. Compacted; see `done-work.md`, decision `mcp-routing-sends-a-needs-scope-only-to-proven-access` and `runs/2026-12-08-10-mcp-aware-routing.md` |
| manage-mcp (09b) | 2026-12-08 | v2.68.0 to v2.72.0 in five tracks: server list in `ai-workflow.toon` (A1); `sync` preview and `managed.json` ledger (A2a); guarded `sync --apply`, journal and `recover` (A2b); official-registry `find`, `inspect`, `install` (B1); `connect` and the `/manage-mcp` skill (B2). One audit cycle per track after A1, fixes author-checked. Compacted; see `done-work.md`, decision `the-toon-mcp-list-is-the-control-for-every-vendor` and `runs/2026-12-08-09b-manage-mcp.md` |

## Open rabbit holes across active pitches
- Legacy source access, content and media totals, and school-site ownership.
- Identity, privacy, data residency, infrastructure, and operational vendor decisions.
- Canonical paths and redirect treatment for current school domains.

## Followups backlog
→ `.project/pitches/_followups.md` (includes six orca-balanced-role-pools followups, six state-project-sources followups, five state-project-depth followups, seven orca-api-currency-and-opencode2 followups, eight orca-bounded-control-receipts followups, nine archify-replaces-state followups and a "Superseded by archify-replaces-state" section; prior backlog retained)

## /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped)
Forced report: `runs/cooldown-2026-10-21-forced.md` (promoted C5, C8 rules; closed C4, C9 as already codified; bundled C6, C7 as candidate pitches). Earlier: `runs/cooldown-2026-10-21.md`. Corrected the stale October 8 counter: nine completed pitches followed the preserved October 17 review. C4–C9 decided; C1–C3 and the October 17 candidates approved 2026-10-22 (C1 closed as already implemented; C2, C3 and the 10-17 bundles are candidate pitches; C6, C7 are pitch drafts). No promotions, archives, revivals or backlog bundles applied; individual approval required.

## /cooldown due now (26 releases since the 2026-10-23 forced cooldown; the 08 study released no version)
Review first: "For /cooldown: sync and doctor on untrusted projects" in the backlog (sync, preview included, runs project code).
