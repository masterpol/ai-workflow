# Run: greenfield-kickoff, pitch closed (2026-11-28)

Parts A (v2.60.0), B1 (v2.61.0) and B2a (v2.63.0) shipped; part B2b was cut. This is the one full snapshot of the shared build log; each
part's run record links to the live copy, which moves into the recovery archive if the pitch is compacted.

- [Reconciliation](../pitches/04-greenfield-kickoff/SHIPPED.md)
- Part runs: [A](2026-11-27-greenfield-kickoff-part-a.md), [B1](2026-11-27-greenfield-kickoff-part-b1.md), [B2a](2026-11-28-greenfield-kickoff-part-b2a.md)
- [Hill chart](2026-11-28-greenfield-kickoff-hill.md)

## Final verification

`node ai-framework/hooks/scripts/pre-ship-verify.mts` exit 0 with the closing records: 2577 tests, 2575 pass, 2 skipped, 0 fail. Setup validator, knowledge graph, process relations, workflow doctor and diff sanity passed. No build, typecheck, lint or i18n command exists.

## Full build log

### 2026-11-27 A1: real installs reported `unclear`
- Symptom: a clean copy from this checkout was `unclear` (`.opencode/package.json`), and Finder metadata in copied folders did the same; the worker's 34 tests passed.
- Cause: fixtures were built from the same shipped list they check, and the coordinator's brief asked for a Git-based list while Git ignores files `SETUP.md` copies.
- Fix: exact-path exclusions for OpenCode's local files and a three-name operating-system metadata exclusion, each with a failing test first; checked on a real copy.

### 2026-11-27 A1: the full verifier failed after the worker reported green
- Symptom: `runtime/invariants.test.mts` "guards every executable main with one direct-entry call".
- Cause: the worker replaced `runDirect` with a custom bootstrap; the brief's exit list did not include the full suite.
- Fix: use `runDirect`; update the one test that asserted the custom bootstrap.

### A1 evidence (coordinator-run, final code)
- `node --experimental-strip-types ... --test ai-framework/scripts/project-state.test.mts`: 36 pass, 0 fail. `bun test` same file: 36 pass, 0 fail.
- Mutant (`PROJECT_STATE_TEST_MUTANT=1`, the "fail-closed: a refused directory" test): exit 1, `existing` where `unclear` is expected. Author-run, not independent review.
- `workflow-doctor.mts`: READY. `setup-validator.mts`: READY.
- `pre-ship-verify.mts`: exit 0; 2,510 tests, 2,507 pass, 3 skipped, 0 fail.
- Clean Git-based copy plus `.opencode/package.json`: `empty`.
- Size: script 323 lines, test 431, shipped list 427; doctor +1.
- Worker: Orca `gk-a1-1`, Codex `gpt-6.2-sol` medium, released. Coordinator made two follow-up fixes. No independent review yet (`/audit`).

### Open at the A1 gate
- A JavaScript project with `node_modules/` passes the 4,096-entry budget and reports `unclear`, so `/setup` would ask instead of going straight to today's flow.
- A new repository with only `README.md`, `LICENSE` or `.gitignore` reports `existing` (the approved contract), which has no route into the part B interview.

### 2026-11-27 A2: neither documented install route can report `empty` (blocker, plan assumption)
- Symptom (coordinator simulation, brand-new empty projects): Route A, `SETUP.md` ("a human dropped this bundle into their project"): the Step 0 command A2 added fails with "Cannot find module", because the scripts are not at the root before Step 1; after the Step 1 copy the detector reports `unclear` on the `ai-workflow-portable/` source folder. Route B, `README.md` ("copy the contents of this folder to the root"): `unclear` on the bundle's `README.md`, `LICENSE`, `SETUP.md`, `VERSION`, `CHANGELOG.md`, `.gitattributes`, `.gitignore` and `.graphifyignore`. Route B was simulated without the bundle's `.project/` and `graphify-out/`, which a real folder copy also carries.
- Cause: the plan and the A1 fixtures define a fresh install as only `SETUP.md`'s Step 1 copy list. Neither documented route produces that. The A1 and A2 briefs inherited the assumption; the A2 worker reported the Route B half.
- Fix: none yet. Needs the owner's decision (detector change in A1's files plus the A2 text).

### A2 evidence (coordinator-run)
- Mirror diff empty; `project-state.mts` named once in the Claude setup skill and `SETUP.md`; `setup-validator`, workflow doctor and relations check pass; `pre-ship-verify` exit 0: 2,510 tests, 2,507 pass, 3 skipped.
- Worker: Orca `gk-a2-1`, Claude `claude-haiku-5-5`, released.
- Golden case `setup-refresh-keeps-definition`: not-run. Owner live smoke: not-run.

### 2026-11-27 A2 resolution and evidence
- Owner chose option 3. The detector is unchanged; `SETUP.md` runs the check at the end of Step 1, and the setup skill, its mirror and the setup doc state the current limit.
- Coordinator simulation: an existing project with the bundle's source folder present is `unclear`; with it removed, `existing`; an empty project with it removed, `empty`. On the `SETUP.md` route the moved command now runs and reports `unclear`.
- Final: mirror diff empty; `project-state.mts` named in the setup skill and `SETUP.md`; `definition.md` rule present; `setup-validator`, workflow doctor and relations pass; `pre-ship-verify` exit 0: 2,510 tests, 2,507 pass, 3 skipped, 0 fail.
- Not run: the owner's live host smoke test and the golden case `setup-refresh-keeps-definition`. The A2 coordinator edits were not written by the A2 worker and no independent reviewer has seen A1 or A2.

### 2026-11-27 Audit
- Three cycles; see [audit.md](../pitches/04-greenfield-kickoff/audit.md). Fixed: unreadable files, evidence order, two manifest names, run-once setup handoff and choice-note safety. `R_OK` added to the runtime adapter (`runtime/node.mts`, `runtime/types.mts`).
- One open must-fix for the owner: Bun runs a project's `bunfig.toml` preload before any workflow script.
- Coordinator error: the first cycle 3 security review was dispatched after the bench refused its planted defect; redone.
- 2026-11-27 gate: the owner approved shipping with the Bun finding open (override recorded in `audit.md`).

### 2026-11-27 B1 build
- Run `run_37a7b457e0bd`. S1 names Codex `gpt-6.2-sol` medium instead of `assign`: the plan sets a standard model, and a pool pick cannot carry a per-vendor model.

### B1-S1 evidence (coordinator-run)
- `project-state.test.mts`: 55 pass, 0 fail on Node and on Bun. Against the old detector in a scratch copy: 48 pass, 6 fail (Git manifest test skipped there).
- Runtime invariants 8 pass; workflow doctor and setup validator READY; fail-closed mutant exit 1 (author-run).
- `pre-ship-verify` exit 0: 2,529 tests, 2,526 pass, 3 skipped, 0 fail.
- Worker `gk-b1s1-1` released. No existing test changed. A first mutant run exited 9 from a coordinator quoting error and was rerun.

### B1-S2 evidence (coordinator-run)
- `project-state.test.mts`: 60 pass, 0 fail on Node and on Bun; runtime invariants 8 pass; setup mirror identical; dataset parses; relations 0 problems.
- `pre-ship-verify` exit 0: 2,534 tests, 2,531 pass, 3 skipped, 0 fail.
- Route trial: all tracked files of the working tree, records included, copied to `ai-workflow-portable/` in scratch projects; the check run before any copy reported `empty`, `unclear` (starter files) and `existing`. No live host ran the instructions.
- Each skip condition removed in a scratch copy made tests fail (direct child 3, running copy 1, bundle title 2). Author-run.
- Not run: owner live smoke and golden case `check-before-copy`. The worker's failing-first run (58 pass, 2 fail) is the worker's figure.

### 2026-11-27 B1-S2: worker report refused, ledger slot held
- Symptom: `orca-run collect` returned `invalid-files`; `attempt-gk-b1s2-1` stays `launched`. The worker is released in Orca.
- Cause: the coordinator authorized `.project/evals/datasets/greenfield-kickoff.json`; dispatch accepts that path, but a report listing any `.project` file is refused.
- Fix: none. The report and the ledger were not edited. With three older stale records, all 4 slots of the cap are now counted as taken, so no further Orca worker can start until the owner decides.
- 2026-11-27 build gate (owner approved): four stale ledger records, each shown exited and released by Orca, moved unchanged to `.project/metrics/orca-ledger-archive-20261127/`.

### 2026-11-27 B1 audit
- One cycle; see [audit-b1.md](../pitches/04-greenfield-kickoff/audit-b1.md). No must-fix.

### 2026-11-27 A leftover OpenCode service made the verifier fail
- Symptom: `setup-validator` timing test took 15.2 s; the workflow doctor took 16 s in an empty folder.
- Cause: `opencode debug config` hung while `opencode serve --service`, started during the audit's OpenCode reviewers, held its port. No Orca worker was using it.
- Fix: `opencode-service.mts free`.
- Cycle 2 (owner ran `/audit` again): no new defect in the real files; no reviewed file changed.

### 2026-11-28 B2a-S1 build

Orca run `run_453532872913`, one Codex worker (`gpt-6.2-sol`, medium), accepted and released. Seven code and instruction files.

- **Worker evidence (not rerun):** contract tests red before the skill (14 pass, 7 fail, skill missing), and one deleted-rule mutant failing.
- **Coordinator fix:** the skill stopped for good when a saved draft existed without a definition. The contract only says to leave the draft and
  say resume is unavailable. It now offers a new interview. The new assertion fails on the old wording (21 tests, 19 pass, 2 fail: the rule and,
  because only one copy was reverted, the mirror) and passes on the new one.
- **Coordinator error:** the first rerun kept the test command in a shell variable, which zsh does not split, so the Node runs never ran and
  printed nothing. Rerun correctly: contract tests 21/21 and project-state tests 63/63, exit 0.
- **Evidence (coordinator):** `bun test` on the contract file 21 pass; skill 155 lines (limit 300), Cursor copy identical; relations check
  exit 0; dataset parses; full verifier exit 0 with 2,569 tests, 2,567 pass, 2 skipped, 0 fail; OpenCode port freed.
- **Checked against source:** the scaffold paths the skill names and the check-manifest keys and limits.
- **Size:** about 480 changed lines, 7 files plus the dataset (8 of 13 planned).
- **Open for S2:** the pitch and skill offer recovery when a hand-over is "incomplete or unclear" without defining it.

### 2026-11-28 B2a-S2 build

One Codex worker (`gpt-6.2-sol`, medium), run `run_453532872913`, accepted and released.

- **Coordinator fix:** the worker moved first-time graph setup in `SETUP.md` from Step 3 to Step 6, which also changed setup for existing
  projects. Step 3 is restored and Step 6 only rebuilds the graph. The new assertion failed first (23 tests, 1 fail), then passed.
- **Route replay** (Git-built copy of the working tree, 441 files, real index untouched): folder-in-project empty reports `empty`, with
  `src/app.ts` reports `existing`; copy-to-root reports `unclear`.
- **Validator check:** two replayed installs with every optional field `open`, one mirrored `CLAUDE.md` and one `@AGENTS.md` import (kept).
  **Exit unmet as written:** both are INCOMPLETE with one failure, the workflow doctor's `README.md: missing`. With a short README added,
  both report READY (23 checks). The doctor required it before B2a, and no install step creates one. The Git copy lacks the ignored
  `.opencode/package.json` (known setup-guide item); it did not fail a check.
- **Other evidence:** contract tests 23/23 on Node and Bun; project-state 63/63; mirrors identical; no "kickoff not available" text; full
  verifier exit 0 with 2,571 tests, 2,569 pass, 2 skipped; port freed; `git diff --check` clean.
- **Size:** 655 changed lines in 12 files plus the eval dataset (13 of 13 planned; limits 15 and 1,500).
- **Not verified:** no behavior case run, no independent review. The graph files in the diff were rebuilt by the branch-switch hook.

#### S2 closed (owner chose option 1)

- Coordinator change: the kickoff offers a short root `README.md` only when none exists; setup expects it at recovery. Dataset case
  `definition-to-first-version` checks both halves.
- The first red run of the new assertion was invalid (it looked up a subsection as a section, and so failed with the rule present). After
  fixing the lookup: without the rule 24 tests, 1 fail on the rule; with it 24/24 on Node and Bun.
- Install replay repeated from a new Git-built copy, writing the README only because none existed: folder route reports `empty`; both
  installs (mirrored `CLAUDE.md`, kept import) report READY with 23 checks. The published files were written by a script from the skill's
  formats, not by a model following the skill.
- Full verifier exit 0: 2,572 tests, 2,570 pass, 2 skipped, 0 fail. Port freed. Size about 668 changed lines, 13 of 13 planned files.

### 2026-11-28 B2a audit

Three cycles (the cap); see [audit-b2a.md](../pitches/04-greenfield-kickoff/audit-b2a.md). One must-fix, from behavior: a recovery rerun did not show the saved definition.
Fixed and the case rerun passed. Coordinator test-harness note: reviewers got planted defects; behavior workers got one user turn at a time.
