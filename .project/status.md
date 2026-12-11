# Status

> Index only — hard cap **100 lines**. Detail lives per-pitch in `pitches/{slug}/`; history in `runs/`.

## Active pitches
| Pitch | Hill | Phase | Appetite | Last touched |
|-------|------|-------|----------|--------------|
| 06-workflow-v3-rollout | shaped; amended 2026-10-21 | shape | small-batch | 2026-10-21 |
| 14-graph-reference-limit | planned, awaiting approval to build | plan | small-batch | 2026-12-11 |
| 15-prompt-audit-decisions | Track A bet 2026-12-11, planned after 14; B to E not shaped | plan | big-batch (Track A) | 2026-12-11 |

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
- **11** state-multi-page: Track A shipped 2026-12-09 (v2.74.0): multi-page `/state` (report map, Overview, deployment, delivery, agent loop, incident runbook); Track B star map shipped 2026-12-10 (v2.79.0); Track C API request chain parked 2026-12-10. Closed and compacted.
- **12** ccusage-token-tracking: complete. Track A 2026-12-09 (v2.75.0): pinned ccusage report by pitch and vendor. Track B 2026-12-10 (v2.77.0): old collector retired; flow-report reads `tokens.toon`.
- **13** archify-local-reports: complete 2026-12-10. Track A (v2.76.0) shared `archify-draft.mts` and workflow-usage on Archify; Track B (v2.78.0) flow-report on Archify.
- **14** graph-reference-limit and **15** prompt-audit-decisions: shaped 2026-12-11 from the 2.81.0 audit. Ship both before 06, so the rollout carries their text.
- **Before 00, two small bug fixes with no pitch** (`_followups.md`): installed skill packages are committed and indexed (the largest size win); new installs inherit this repository's identity.

## Parked pitches
- **03-knowledge-distill** (passed 2026-11-27; compacted 2026-12-09): summaries loaded more text; a single-topic loader does not fit real gate questions, which miss cards rather than load too many words. See `done-work.md` and decision `knowledge-distill-passed-condensing-loads-more-and-finding-cards-is-the-gap`.

- **11c-state-request-chain** (Track C of 11; passed 2026-12-10): five security cycles kept finding source text, secrets included, reaching the page. Re-shape idea: `file:line` citations and fixed labels only. See `pitches/_parked/11c-state-request-chain/pitch.md`.

## Recent ships (last 5)
| Pitch | Shipped | Notes |
|-------|---------|-------|
| state-multi-page (11), Track B | 2026-12-10 | v2.79.0. Opt-in dependency star map: `state-star-map.mts --apply` runs Archify Code Analysis with fixed arguments, an allow-listed environment and its own exclude config in a fresh run folder; the report map links it or shows the recorded reason. 2 audit cycles, 1 must-fix fixed (planted-folder write redirect). Compacted; see done-work.md and `runs/2026-12-10-11-state-multi-page-b.md` |
| fix-orca-ledger-update-busy | 2026-12-10 | v2.78.1. A post-launch Orca ledger update now waits up to 3 s for a busy mutation lock instead of reporting a running worker as unrecorded; found as a full-suite flake by the pitch 11 Track B verify. Compacted; see done-work.md and `runs/2026-12-10-fix-orca-ledger-update-busy.md` |
| archify-local-reports (13), Track B (complete) | 2026-12-10 | v2.78.0. flow-report renders through Archify: `--format explainer`, draft written after the metrics lease through the shared owned write, generation id as a visible fact; old metrics HTML left as found; glued secret keys now redacted. Compacted; see done-work.md and `runs/2026-12-10-13-archify-local-reports-b.md` |
| ccusage-token-tracking (12), Track B (complete) | 2026-12-10 | v2.77.0. Old token collector retired: hooks unwired, 4,152 lines deleted, OpenCode plugin now capture-only; flow-report reads `tokens.toon` (joined and unattributed rows whole, no phase split); sync prunes provable old hook lines and reports the rest. 1 audit cycle, 0 must-fix, 5 should-fix fixed. Compacted; see `done-work.md`, decision `ccusage-is-the-only-token-source-and-reports-by-pitch-and-vendor` and `runs/2026-12-10-12-ccusage-token-tracking-b.md` |
| archify-local-reports (13), Track A | 2026-12-10 | v2.76.0. Shared `archify-draft.mts` owned write (pinned reports chain, marker before data, compare-and-swap marker) used by the token report, `/state` and workflow-usage; workflow-usage is now an Archify explainer with a daily chart (Markdown still written). 1 audit cycle, 0 must-fix, 5 should-fix fixed. Compacted; see done-work.md and `runs/2026-12-10-13-archify-local-reports-a.md` |

## Open rabbit holes across active pitches
- Legacy source access, content and media totals, and school-site ownership.
- Identity, privacy, data residency, infrastructure, and operational vendor decisions.
- Canonical paths and redirect treatment for current school domains.

## Followups backlog
→ `.project/pitches/_followups.md` (includes six orca-balanced-role-pools followups, six state-project-sources followups, five state-project-depth followups, seven orca-api-currency-and-opencode2 followups, eight orca-bounded-control-receipts followups, nine archify-replaces-state followups and a "Superseded by archify-replaces-state" section; prior backlog retained)

## /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped)
Forced report: `runs/cooldown-2026-10-21-forced.md` (promoted C5, C8 rules; closed C4, C9 as already codified; bundled C6, C7 as candidate pitches). Earlier: `runs/cooldown-2026-10-21.md`. Corrected the stale October 8 counter: nine completed pitches followed the preserved October 17 review. C4–C9 decided; C1–C3 and the October 17 candidates approved 2026-10-22 (C1 closed as already implemented; C2, C3 and the 10-17 bundles are candidate pitches; C6, C7 are pitch drafts). No promotions, archives, revivals or backlog bundles applied; individual approval required.

## /cooldown due now (31 releases since the 2026-10-23 forced cooldown; the 08 study released no version)
Review first: "For /cooldown: sync and doctor on untrusted projects" in the backlog (sync, preview included, runs project code).
