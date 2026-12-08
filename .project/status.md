# Status

> Index only — hard cap **100 lines**. Detail lives per-pitch in `pitches/{slug}/`; history in `runs/`.

## Active pitches
| Pitch | Hill | Phase | Appetite | Last touched |
|-------|------|-------|----------|--------------|
| 06-workflow-v3-rollout | shaped; amended 2026-10-21 | shape | small-batch | 2026-10-21 |
| 09b-manage-mcp | A1 (2.68.0), A2a (2.69.0), A2b (2.70.0), B1 (2.71.0) shipped; B2 to build | build | epic (3 tracks; A2 split) | 2026-12-08 |
| 10-mcp-aware-routing | bet 2026-12-08 (critique findings carried to plan); plans after 09b | plan | big-batch | 2026-12-07 |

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
- **09b** manage-mcp: A1 2.68.0, A2a 2.69.0, A2b 2.70.0, B1 2.71.0 (2026-12-08); B2 to go.
- **10** mcp-aware-routing: Orca routes scopes that need an MCP only to vendors with proven access; after 09a.
- **Before 00, two small bug fixes with no pitch** (`_followups.md`): installed skill packages are committed and indexed (the largest size win); new installs inherit this repository's identity.

## Parked pitches
- **03-knowledge-distill** (2026-11-27, kept at `pitches/03-knowledge-distill/` because records link to it): summaries loaded more text; a single-topic loader does not fit real gate questions, which miss cards rather than load too many words. See `parking-decision.md` and `pilot/gate-comparison.md`.

## Recent ships (last 5)
| Pitch | Shipped | Notes |
|-------|---------|-------|
| manage-mcp track B1 (09b) | 2026-12-08 | v2.71.0. `mcp.mts find`, `inspect` (official MCP registry via a bounded HTTPS GET, allow-listed projection) and `install` (preview, digest, pinned npm/PyPI/remote into the toon, vendors and ledger; secrets as references; strict npm semver; env deny-list). 1 audit cycle, fixes author-checked. See `pitches/09b-manage-mcp/SHIPPED-B1.md` and `runs/2026-12-08-09b-manage-mcp-b1.md` |
| manage-mcp track A2b (09b) | 2026-12-08 | v2.70.0. `mcp.mts sync --apply --plan` adopts hand-added servers (new ones with `source: adopted`) and removes ledger-owned entries via the Claude/Codex CLIs or a guarded JSON remover, decided by reread; `--confirm-user-scope`, `--confirm-count`; intent-only journal and `recover`. 1 audit cycle, fixes author-checked. See `pitches/09b-manage-mcp/SHIPPED-A2b.md` and `runs/2026-12-08-09b-manage-mcp-a2b.md` |
| manage-mcp track A2a (09b) | 2026-12-08 | v2.69.0. `mcp.mts sync` read-only preview (adopt, own, remove, missing, changed, blocked, skipped-other-home, unchanged; plan digest); entry fingerprints; `managed.json` ledger (0600, non-private refused) and shared writer. Adoption apply moved to A2b. 1 audit cycle, fixes author-checked. See `pitches/09b-manage-mcp/SHIPPED-A2a.md` and `runs/2026-12-08-09b-manage-mcp-a2a.md` |
| manage-mcp track A1 (09b) | 2026-12-08 | v2.68.0. MCP server list moves into `ai-workflow.toon` (`integrations.mcp`); readers moved; `mcp.mts migrate` edits only that block; `check --vendor` keeps other vendors' rows; writer hardened over 2 audit cycles (cycle-2 fixes not independently reviewed). See `pitches/09b-manage-mcp/SHIPPED-A1.md` and `runs/2026-12-08-09b-manage-mcp-a1.md` |
| mcp-access-check (09a) | 2026-12-08 | v2.67.0. MCP registry, offline `list`, live per-vendor `check` into Git-ignored `access.json`, offline doctor check; writer and parsers hardened over 3 audit cycles (cycle-3 fixes not independently reviewed). Compacted; see `done-work.md`, decision `the-mcp-access-check-reads-vendors-and-never-grants-on-doubt` and `runs/2026-12-08-09a-mcp-access-check.md` |
| archify-local-library (07) | 2026-12-08 | v2.66.0. add-skill appends skill-package ignore rules in its transaction; doctor checks them; shared skill transaction hardened over 3 audit cycles (cycle-3 fixes not independently reviewed). Compacted; see `done-work.md`, decision `add-skill-git-ignores-installed-skill-packages` and `runs/2026-12-08-07-archify-local-library.md` |
| fix-installed-project-tests | 2026-11-30 | v2.65.1. Six installed-project tests fixed; Orca collect accepts an object payload (1.4.253 not reproduced). Preflight test no longer checks project-owned skills or rules. Compacted; see `done-work.md`, decision `the-2-65-1-fix-tests-installed-projects-by-the-shipped-list` and `runs/2026-11-30-fix-installed-project-tests.md` |
| fix-sync-worktree-and-installed-tests | 2026-11-30 | v2.65.0. Sync finishes in a Git worktree; three contract tests no longer need the bundle's `SETUP.md`; two tests skip as root. Six other installed-copy test failures open. Compacted; see `done-work.md`, decision `the-2-65-0-fix-covers-three-reported-bugs-only` and `runs/2026-11-30-fix-sync-worktree-and-installed-tests.md` |

## Open rabbit holes across active pitches
- Legacy source access, content and media totals, and school-site ownership.
- Identity, privacy, data residency, infrastructure, and operational vendor decisions.
- Canonical paths and redirect treatment for current school domains.

## Followups backlog
→ `.project/pitches/_followups.md` (includes six orca-balanced-role-pools followups, six state-project-sources followups, five state-project-depth followups, seven orca-api-currency-and-opencode2 followups, eight orca-bounded-control-receipts followups, nine archify-replaces-state followups and a "Superseded by archify-replaces-state" section; prior backlog retained)

## /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped)
Forced report: `runs/cooldown-2026-10-21-forced.md` (promoted C5, C8 rules; closed C4, C9 as already codified; bundled C6, C7 as candidate pitches). Earlier: `runs/cooldown-2026-10-21.md`. Corrected the stale October 8 counter: nine completed pitches followed the preserved October 17 review. C4–C9 decided; C1–C3 and the October 17 candidates approved 2026-10-22 (C1 closed as already implemented; C2, C3 and the 10-17 bundles are candidate pitches; C6, C7 are pitch drafts). No promotions, archives, revivals or backlog bundles applied; individual approval required.

## /cooldown due now (24 releases since the 2026-10-23 forced cooldown; the 08 study released no version)
Review first: "For /cooldown: sync and doctor on untrusted projects" in the backlog (sync, preview included, runs project code).
