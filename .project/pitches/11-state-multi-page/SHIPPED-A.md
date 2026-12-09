# Shipped: 11-state-multi-page, Track A

Bet: 2026-12-09  •  Shipped: 2026-12-09  •  Appetite: big-batch (Track A of an epic; Tracks B and C follow with their own plans)
Release: 2.74.0, plus audit fixes in `66c41ce`.

## Scopes
| ID | Status | Hill done | Notes |
|----|--------|-----------|-------|
| S0 | shipped | 2026-12-09 | spike; navigation by `drilldowns` and `parentHref`/`?from=`; the explainer has no in-page Back (deviation) |
| S1 | shipped | 2026-12-09 | `PAGE_DRAFTS` allow-list and per-page receipts (`receiptFor`) |
| S2 | shipped | 2026-12-09 | report map `state.html` (native architecture, map written last) and Overview split to `state-overview.html` |
| S3 | shipped | 2026-12-09 | deployment ownership page; owners never guessed ("owner not recorded"); CI environments as their own group (deviation) |
| S4 | shipped | 2026-12-09 | delivery workflow page from GitHub Actions only; no CI → no page (deviation) |
| S5 | shipped | 2026-12-09 | agent tool-call loop and incident runbook pages; evidence in `explanation`, not `sources` (deviation) |
| S6 | shipped | 2026-12-09 | playbook and mirrors, contract, per-page bundle-sync reset, 2.74.0; layout repair report-only (deviation) |

Ran on the coordinator, not Orca workers (S3/S4 deviation). Audit: 2 cycles, 3 must-fix found and fixed (`audit.md`).

## No-gos honored
- ✅ No change to the Overview page's content or facts contract (equality test in `facts-pages.test.mts`).
- ✅ No `preview`, `start` or local server; pages are static files.
- ✅ No project code run, no database, no network (update check stays off; parsers are line-based, no YAML library).
- ✅ No vendored or trimmed Archify (pinned v3.3.0 used as installed).
- ✅ `/state` does not edit `status.md`, `runs/` or pitch records.
- ✅ Story, video and `pr` modes not used; the Archify pin is unchanged.

## Rabbit holes
- ✅ Page linking: Archify's own `drilldowns` and `parentHref`; no custom HTML.
- ✅ Four-diagram cap: each view is its own page.
- ✅ "Only if the app has deployments": evidence decides; a skip states its reason on the map.
- ✅ `engineering_profile: deployment-ownership` left unset (fail-closed review mode).
- ✅ Partial delivery: every page is validated before any is delivered; children first, map last.
- ⚠️ CI and deploy parsing over real repos: budgets and "at least" held, but the audit found a cubic regex, a copied URL, duplicate
  node ids and silently dropped list forms. All fixed with regression tests; knowledge recorded.
- ⚠️ Not done: the manual browser click-through of `state.html` (pane refused `file://` and loopback) and a run on an installed project.

## Followups generated
- Owner click-through of `state.html` and each page, and Back from each (open; owner to run).
- Symlinked-directory tests for the collectors (audit S5).
- Shared `fit`/`scalar`/`indentOf` helpers; reviewers' scratch copies should include `ai-framework/rules/` (audit N6).
- Ignore `.claude/worktrees/` in `.gitignore`: agent worktrees of another session made the shipped-files check fail at ship time.
- Track B (dependency star map) and Track C (API request chain) need their own plans.

## Doc updates
Done in S6: `.claude/skills/state/SKILL.md` and mirrors, `ai-framework/integrations/state-report.md`, the reports README template,
`README.md`, `CHANGELOG.md`. No ADR needed: the page contract lives in `state-report.md`.

## Verification
`node ai-framework/hooks/scripts/pre-ship-verify.mts` in a worktree of this branch: required checks passed (tests 3103 pass,
0 fail, 11 skipped: the Archify validate tests skip where the Git-ignored Archify package is absent; they passed in the main checkout
during build and audit). Knowledge graph, process relations, workflow doctor and diff sanity passed.
