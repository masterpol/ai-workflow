# Plan: 13-archify-local-reports — Track A (shared Archify draft module + workflow-usage page)

**Pitch**: pitch.md  •  **Appetite**: big-batch (Track A of a two-track epic; Track B, flow-report, is planned after pitch 12 B3)  •  **Hill**: hill.md
**Test runner** (`.project/context/stack.md`): `node --experimental-strip-types --disable-warning=ExperimentalWarning --test <file>` (`T` below).
No build, typecheck or lint command exists; build gates are skipped and say so. Archify: `ARCHIFY_UPDATE_CHECK_DISABLED=1 node
.project/skills/packages/tt-a1i/archify/archify/bin/archify.mjs` (`ARCHIFY` below), `validate` and `deliver` for `explainer` only.

## Scopes

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S0 | Spike: workflow-usage through Archify | `.project/analysis/2026-12-workflow-usage-archify.md` (new); throwaway draft in `.project/reports/` (ignored) | ~0 code | — | S1 | no: runs the real Archify and the real store on the Mac | — |
| S1 | Shared Archify draft module | `ai-framework/scripts/archify-draft.mts` (new), `archify-draft.test.mts` (new), `ai-framework/templates/shipped-files.txt` | ~450 | — | S0 | yes: new files only, fixture tests, clear exit | standard |
| S2 | token report onto the module | `ai-framework/scripts/token-usage-report.mts`, `token-tool.test.mts` | ~120 (net −) | S1 | S3 | yes: one consumer, its 47 tests are the guard | standard |
| S3 | /state onto the module | `ai-framework/scripts/facts-gather.mts`, `facts-gather.test.mts` | ~120 (net −) | S1 | S2 | yes: one consumer; `PAGE_DRAFTS` and receipts unchanged | standard |
| S4 | workflow-usage as an Archify page | `ai-framework/scripts/workflow-metrics-report.mts` + test, `workflow-metrics.mts` + test | ~350 | S0, S1 | — | no: needs S0's table decisions and the live Archify run | — |
| S5 | Docs | `ai-framework/integrations/workflow-metrics.md`, `ai-framework/docs/token-consumption.md` (workflow-usage lines only), `SETUP.md`, `README.md` (one line) | ~60 | S4 | — | no: short, needs final behavior | — |

Track A total: ~13 files, ~1,100 LOC incl. tests (net smaller in S2 and S3).

## Exit criteria per scope (machine-checkable)

### S0 — Spike
- `test -f .project/analysis/2026-12-workflow-usage-archify.md`, answering: the largest real table (rows × columns, longest label) of
  today's `workflow-usage` report; whether a `comparison` block holding it passes `ARCHIFY validate explainer` (labels capped at
  100 characters, `$defs/short`); how an empty table is shown (callout); which series, if any, becomes a chart.
- A draft built from the real store and one from an empty store both pass `ARCHIFY validate` (0 errors), recorded in the note.

### S1 — Shared Archify draft module
- `T ai-framework/scripts/archify-draft.test.mts` exit 0, covering:
  - owned-write (from `facts-gather.mts` `writeReport` and `token-usage-report.mts` `writeOwned`): a file not proven ours by the
    Archify receipt (`specification.sha256`) or `<name>.written-sha256` is never overwritten; a symlinked `.project` or `reports` is
    refused; the reports chain is pinned (dev, ino) and re-checked before every write
    (`issues/metrics-ancestor-swap-during-async-lease`);
  - `patterns/a-writer-reinspects-the-target-at-the-publish-step` checklist: temp file identity recorded after open, a swap injected
    at publish and at cleanup is refused, cleanup removes only the inode it wrote;
  - the marker is written before the data is published, so a crash in between leaves a file the next run still owns (12 followup S9);
  - `inert()` and the number formats move here unchanged; labels are re-checked at render and counted in prototype-free maps (a label
    named `__proto__`, `constructor` or `toString` is counted, not lost);
  - an empty list or table helper returns a callout block naming the window and unit, never an empty array.
- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/runtime/invariants.test.mts` exit 0 (no `node:*` import).
- `UPDATE_SHIPPED_FILES` regenerated; `T ai-framework/scripts/project-state.test.mts` exit 0.

### S2 — token report onto the module
- `T ai-framework/scripts/token-tool.test.mts` exit 0 with no change to its assertions except imports (47 tests).
- `grep -c "function writeOwned\|function readPinned" ai-framework/scripts/token-usage-report.mts` prints 0.
- Live: `node ai-framework/scripts/token-tool.mts report`, then `ARCHIFY validate` and `deliver` exit 0; the draft name, the receipt
  and the `.written-sha256` marker are unchanged.

### S3 — /state onto the module
- `T ai-framework/scripts/facts-gather.test.mts` and `T ai-framework/scripts/facts-pages.test.mts` exit 0 with unchanged assertions.
- `grep -c "function ownedDraft" ai-framework/scripts/facts-gather.mts` prints 0; `PAGE_DRAFTS` and `receiptFor` names unchanged
  (`git diff` of those lines empty).
- Live: `node ai-framework/scripts/facts-gather.mts --pages` exit 0 and every page validates.

### S4 — workflow-usage as an Archify page
- `T ai-framework/scripts/workflow-metrics-report.test.mts` and `T ai-framework/scripts/workflow-metrics.test.mts` exit 0, covering:
  `report` writes `workflow-usage.md` (unchanged content contract) and `.project/reports/workflow-usage.explainer.json` (plus chart
  data if S0 chose one) and no hand-styled HTML; every table, window, retention line and collection limit of today's page appears
  in the draft; an empty store produces a draft whose every section is present (callouts, not dropped); hostile pitch, phase and
  vendor labels reach the draft only as inert text (a grep over every generated file); the metrics lease is released before the
  draft is written and no Archify process runs from the script; without Archify the command says so and the Markdown is the report.
- Live: `node ai-framework/scripts/workflow-metrics.mts report`, `ARCHIFY validate` (0 errors) and `deliver` exit 0;
  `git check-ignore -q .project/reports/workflow-usage.html` exit 0.
- An old `.project/metrics/workflow-usage.html` is left in place (not ours to delete) and the doc says it is no longer updated.

### S5 — Docs
- `node ai-framework/scripts/docs-links.mts ai-framework/integrations/workflow-metrics.md ai-framework/docs/token-consumption.md SETUP.md README.md` reports 0 broken links.
- `grep -q "workflow-usage.html" ai-framework/integrations/workflow-metrics.md` names the new path under `.project/reports/`.
- Track A verify: `node ai-framework/hooks/scripts/pre-ship-verify.mts` exit 0.

## Risks (inherited from pitch rabbit holes and critique)

| Risk | Scope | Spike needed? | Mitigation |
|------|-------|---------------|------------|
| The largest workflow-usage table or a long label fails Archify validate (100-character `short` cap) | S0, S4 | yes (S0) | Real store and empty store through `ARCHIFY validate` before S4; visible truncation with the full value in the Markdown |
| Archify refuses a whole draft on an awkward shape (`issues/a-real-schema-breaks-a-naive-erd`) | S4 | yes (S0) | Explainer blocks only (comparison, list, facts, callout, chart); fixtures from real shapes through the real validate |
| Moving the owned-write changes /state or token behaviour | S2, S3 | no | Consumer tests unchanged; draft names, receipts and markers byte-identical; live runs of both |
| Ancestor swap between the lease and the draft write | S1, S4 | no | Pin the reports chain; write after the lease is released; re-check before publish |
| bundle-sync reset of the new `workflow-usage` page (by hash, like `/state`) | S4 | no | Decide at S4: leave it out of the reset (local metrics view) and say so in the doc; revisit with Track B |
| facts-gather overlap with pitch 11 Tracks B/C | S3 | no | S3 lands first; 11 B/C plan against `archify-draft.mts` |
| Docs overlap with pitch 12 B4 (`token-consumption.md`, `SETUP.md`) | S5 | no | Edit only the workflow-usage lines; 12 B4 rebases |

Rules folded in: `ai-framework/rules/security.md` (bounded reads, no symlink follow, atomic writes, no third-party code run by the
script), `ai-framework/rules/machine-data-format.md` (no new machine data file; the draft is Archify's JSON input),
`ai-framework/rules/testing.md` (guard tests proven with an in-memory mutant). No `.project/rules/` companion touches these files.

## Parallel dispatch plan

- S0 (on the Mac) and S1 run in parallel. S2 and S3 run in parallel after S1 (disjoint files). S4 after S0 and S1. S5 last.
- Subagents run in their own worktree branched from this branch, not `main`; the coordinator re-runs every exit command.

## Impact (blast radius, from /impact)

- `workflow-usage.html` is named in `ai-framework/integrations/workflow-metrics.md`, `workflow-metrics-report.mts` and its test only
  (pitch records and archives are history and are not edited).
- The owned-write helpers are local to `facts-gather.mts` and `token-usage-report.mts`; the facts-* tests exercise `writeReport`
  through `facts-gather` (`facts-pages`, `facts-ci`, `facts-deploy` tests), so S3 re-runs all four suites.
- `inert` and `formatTokens` are imported from `token-usage-report.mts` only by `token-tool.test.mts`; S2 re-exports them.

## Living-spec deviations log

(Empty at /plan time. /build appends as plan diverges from reality.)
- S1 (2026-12-09): the marker holds `<new sha>` and `<old sha>` while a replace is in flight (limit 130 bytes, was 128), so a crash
  between marker and data leaves both files provably ours; a failed publish restores the previous marker, a success collapses it
  to one hash (steady state byte-identical to today). `reportDirectory` returns a pinned `{ path, chain }` that `writeOwned` takes;
  the receipt moved to `options.receipt`; `archifyCommands` returns `{ validate, deliver }`. S2 and S3 change call sites, not only imports.
- S1: `runtime/invariants.test.mts` fails in this shared checkout only because another thread's worktree
  (`.claude/worktrees/readme-pro`) is scanned; it passes 8/8 in a clean clone of this branch.
- S3 (2026-12-10): two facts-gather race tests injected at `writeFileSync` of the temp file; the shared module creates it with
  `openSync("wx")`, so their hooks moved to `openSync` (assertions unchanged; each still fails when its guard is removed).
  S2 and S3 subagent commits carried pre-commit `graphify-out` churn; only the source changes were taken.
- S4 (2026-12-10): `--format html` is replaced by `--format explainer` (prints the draft); `--format html` now fails with
  "invalid command arguments". The Archify next step goes to stderr so stdout stays the chosen format. Labels are already capped
  at 80 characters by the store's allow-list (longer ones fold into "Other"), so the 100-character visible cut only guards headers.
  `inert` maps `_` to `-` (inherited from the token report), so a label like `do_it` reads `do-it` on the page; the Markdown keeps
  the original. Added `inertProse` to the shared module for long fixed prose (notes, reasons), which `inert` would cut at 200.
- S4: the old `.project/metrics/workflow-usage.html` is left in place (no longer written); the doc says so.
- S5 (2026-12-10): only `ai-framework/integrations/workflow-metrics.md` named the hand-styled page; `token-consumption.md` (a
  link only), `SETUP.md` and `README.md` had no workflow-usage text, so they are unchanged (README's metrics bullet is being
  rewritten by the open README PR). The ship verifier ran in a clean clone of this branch (with the local `ai-workflow.toon`)
  because this shared checkout also holds another thread's worktree that the runtime invariants test scans.
- Audit cycle 1 (2026-12-10): `writeOwned` stays one function of about 90 lines (cohesion exception): the marker, the publish, the
  restore and the collapse share one transaction's state, and splitting it would pass that state through helpers. The marker
  publish became compare-and-swap. A foreign marker is refused up front only when the caller has no receipt, which keeps pitch
  11's /state contract. A workflow-usage draft failure is reported beside the output instead of in place of it.

---

# Plan: Track B (flow-report as an Archify page), 2026-12-10

**Preconditions**: pitch 12 B3 shipped (2.77.0), so flow-report already reads `tokens.toon`. Track A's shared module
`archify-draft.mts` is the only writer into `.project/reports/`. Gates are taken as the owner's pre-approved recommended picks
(2026-12-10). `T`, `ARCHIFY` as above. No build, typecheck or lint command exists.

**Decisions taken here (recommended picks)**
- Same shape as Track A's workflow-usage:
  - `--format html` is replaced by `--format explainer`, which prints the draft. `--format html` fails with a fixed message
    naming `explainer`.
  - `--apply` publishes `flow-report.{json,md}` into `.project/metrics/` exactly as today (staging, owner markers, one file at a
    time). It then releases the metrics lease and writes `.project/reports/flow-report.explainer.json` through `writeOwned`,
    with receipt `flow-report.delivery.json`, plus `flow-report.chart.json` when a series exists.
  - It prints the Archify validate and deliver lines. No script spawns Archify.
- The page cannot carry the generation marker (critique C2). The generation id becomes a visible facts entry in the draft. The
  JSON and Markdown keep their markers.
  - `--apply` says when `.project/reports/flow-report.html` already exists: the page shows an earlier generation until deliver
    runs. It never compares or deletes the page.
- An old `.project/metrics/flow-report.html` is left in place (no longer written). The doc says so.
- bundle-sync does not reset the flow-report page, matching workflow-usage (Track A S4). It is a local metrics view.
- The JSON output and what is counted are unchanged (no-go).

## Scopes

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| T1 | flow-report explainer draft | `ai-framework/scripts/flow-render.mts`, `flow-report.mts` | ~200 | — | — | yes: two files, the shared module is the contract, tests are the exit | standard |
| T2 | Tests move from HTML to the draft | `flow-render.test.mts`, `flow-report.test.mts` | ~150 | T1 | — | same subagent as T1 | standard |
| T3 | Live run and docs | `ai-framework/integrations/workflow-metrics.md` (flow-report section) | ~30 | T2 | — | no: runs the real Archify on this Mac | — |

## Exit criteria per scope (machine-checkable)

**T1**
- `T ai-framework/scripts/flow-render.test.mts ai-framework/scripts/flow-report.test.mts` exit 0.
- `grep -c "renderHtml\|<style\|Content-Security-Policy" ai-framework/scripts/flow-render.mts` is 0.
- `grep -q "writeOwned" ai-framework/scripts/flow-report.mts` exit 0, and no `.project/reports` path is written any other way.

**T2**
- A draft test fills every array the explainer schema requires with at least one item for an empty store (`emptyCallout`).
- A hostile-label test finds each planted label only as inert text in the draft, never raw.
- A test asserts `--format html` exits 2 naming `explainer`.
- An `--apply` test proves the order: the metrics files are published under the lease, the draft is written after it, and a
  refused draft reports beside a successful publish (exit 1, published files named).
- When Archify is installed: `ARCHIFY validate explainer` exit 0 on the draft from a full fixture and from an empty store
  (skipped, and saying so, without Archify).

**T3**
- Live: `node ai-framework/scripts/flow-report.mts --root . --apply` exit 0. The printed `validate` line exits 0 on the real
  draft and `deliver` writes `.project/reports/flow-report.html`. `git check-ignore -q .project/reports/flow-report.html`
  exit 0.
- `grep -q "explainer" ai-framework/integrations/workflow-metrics.md`, and the doc no longer lists `--format html`.
- `node ai-framework/scripts/docs-links.mts ai-framework/integrations` reports 0 broken links.

## Risks

| Risk | Scope | Spike? | Mitigation |
|------|-------|--------|------------|
| A wide pitch/phase/scope table hits Archify's 100-character label cap | T1 | no | Track A's `short()` visible cut; the full value stays in the Markdown |
| An empty section fails validate | T1 | no | `emptyCallout` with the window and unit (critique C1) |
| Tests that assert HTML (`lang`, `th`, CSP, escaping) disappear | T2 | no | Re-expressed on the draft JSON plus the hostile-label test (C3) |
| Draft written while the lease is held | T1 | no | Write after `withMetricsLease` returns, as Track A does (C8) |

## Dispatch plan

T1 and T2 go to one in-session subagent (standard). T3 runs here, because it needs the real Archify.

## Impact

Consumers: only `workflow-metrics.md` names flow-report's formats, and `shipped-files.txt` already lists the files. No other
script imports `flow-render`.
