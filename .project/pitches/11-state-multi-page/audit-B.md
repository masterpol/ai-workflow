# Audit — 11-state-multi-page (Track B, dependency star map)

Target: commits c9cabf1, 41a9ad2, 2a6fc18, e86f996 and 1dfa54f (base 143e2d2), then the audit fixes in 75eaa81 and the cycle-2 nit
fixes. Whole-file review of `ai-framework/scripts/state-star-map.mts`, `facts-pages.mts`, `facts-gather.mts`, their tests, the
"Dependency star map (Track B)" section of `ai-framework/integrations/state-report.md` and Step 3a of the state playbook. There is
no UI, i18n or AI-prompt scope, so ux-reviewer, i18n-checker and eval-runner did not apply. Orca start returned `ready`; no Orca
worker edited this track, so the reviewers ran as native read-only subagents on their own `review-bench prepare` copies (521
files) with one planted canary each. Gates were taken as the owner's pre-approved recommended picks (2026-12-10).

Cycle 1 dispatched: code (1 must, 2 should, 2 nit) | security (2 must, 1 should, 2 acknowledged) | test (1 must, 3 should, 2 nit)
Cycle 2 (security only, on the fixes): 0 must, 0 should, 2 nit, 1 acknowledged.

Must-fix after verification: 1, fixed. The code and test reviewers' must-fixes, and the security reviewer's first, were their
planted canaries (the page check in `starMapPage`, the marker-content check in `workFolder`, the env spread in `starMapEnv`).
The security reviewer's second must-fix was real and is fixed (M1).

## code-reviewer

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (HEAD moved only by the author's own fix commits; no reviewer write)
prompt-sha256: 79683b33f8fac8be1daf45e58ecd8038ce4b91b34df7c8017a22721cbdcf6393 (shared brief; the role prompt adds the coding-standards checklist and owner items A-C)
model: claude-sonnet (sonnet override)
cross-file interactions: reviewed (state-star-map to archify-draft helpers; the result shape and reason regex against starMapPage; facts-gather linked line)

## security-reviewer

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (as above); PoC files in its own scratch folder, removed
prompt-sha256: 79683b33f8fac8be1daf45e58ecd8038ce4b91b34df7c8017a22721cbdcf6393 (shared brief; the role prompt adds the security checklist and owner items A-C)
model: claude-opus (opus override)
cross-file interactions: reviewed (report folder pins against the work folder; readPinned last-component limit; writeOwned ownership; record reader)

## test-coverage-checker

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (as above); mutants only in its own copy, restored
prompt-sha256: 79683b33f8fac8be1daf45e58ecd8038ce4b91b34df7c8017a22721cbdcf6393 (shared brief; the role prompt adds the testing checklist and the exit-criteria-to-test mapping)
model: claude-sonnet (sonnet override)
cross-file interactions: reviewed (runner imports from archify-draft; result and page names against the facts-gather fixtures)

## security-reviewer (cycle 2)

independent: no (a focused re-review of the fixes; no canary was planted, so independence is not proven)
read-only: verified by git status on its own scratch clone of 75eaa81 (empty afterwards); PoC folder removed
prompt-sha256: 05e77fec5d6d850095fee44c117de813a0bef168e55630af78e6eeb7c0b9a20f (the written cycle-2 brief)
model: claude-opus (opus override)
cross-file interactions: reviewed (state-star-map pins and cleanup against archify-draft readPinned; facts-pages record reader)

## cross-pitch-conflict-checker

independent: no (author-run)
read-only: verified by read-only git commands
prompt-sha256: 131b8a6e5fe99c4d170cf419ed3c64419db6c2a319d058e411d555066bc1603b (the author's written check description)
model: author
cross-file interactions: reviewed (this branch stacks on PR #31; Track C has no files yet)

## Owner-flagged items

- **A, link only a real page.** An ok record links only when the page reads as a regular file; a missing or linked page gives
  "Star map page missing" (test-proven; it was the code canary).
- **B, every failure recorded.** Every `apply` failure records an allow-listed reason and keeps the earlier page; a half-made
  work folder is removed (S1); after cycle 2 the only unrecorded path is the result write itself failing, which says so.
- **C, environment and arguments.** The child gets only the allow-list; the arguments are fixed, and the only `--config` is the
  script's own file in a fresh run folder.

## Findings

| ID | Tier | Source | File | Issue | verified | Disposition |
|----|------|--------|------|-------|----------|-------------|
| M1 | must-fix | security | ai-framework/scripts/state-star-map.mts:105 | A shipped work folder with a copied marker and an `analysis` link steered Archify's writes outside, and the page was read back through it | yes (PoC) | fixed: a fresh `mkdtemp` run folder for `--out`, work and run folders pinned and re-checked, a link at `analysis` fails `work-folder-changed`; two tests added, mutants killed; cycle 2 held |
| S1 | should-fix | code | ai-framework/scripts/state-star-map.mts:97 | A raw throw after `mkdir` left an unmarked work folder that refused every later run | yes | fixed: mapped to `work-folder-not-created` and the folder removed; test added, mutant killed |
| S2 | should-fix | security | ai-framework/scripts/facts-pages.mts:84 | A `null` record threw and aborted the whole page gather | yes (PoC) | fixed: non-object records read as unreadable; `null` and `[1]` cases added |
| S3 | should-fix | test | ai-framework/scripts/state-star-map.test.mts | `recheckDirectory` had no test | yes (mutant) | fixed: a reports-folder swap during the run is a recorded failure |
| S4 | should-fix | test | ai-framework/scripts/state-star-map.test.mts | `maxBufferBytes` was not asserted | yes (mutant) | fixed: asserted |
| N1 | nit | test | ai-framework/scripts/state-star-map.mts | The defaults read limit was untested | yes (mutant) | fixed: oversize defaults stop the run before spawning |
| N2 | nit | test | .project/pitches/11-state-multi-page/plan.md | Exit criterion names `report-not-owned`; the code records `page-not-owned` | yes | logged as a deviation |
| N3 | nit | code | ai-framework/scripts/state-star-map.mts:161 | An old page in the work folder could be copied under a new ok record | yes | fixed by M1 (each run's folder is fresh) |
| N4 | nit | code | ai-framework/scripts/state-star-map.mts:54 | Windows allow-list unverified on Windows | no | acknowledged; followup |
| N5 | nit | security (c2) | ai-framework/scripts/state-star-map.mts:146 | `lstat` after `mkdtemp` unguarded | yes | fixed |
| N6 | nit | security (c2) | ai-framework/scripts/state-star-map.mts:195 | A failed config write left the run folder | yes | fixed: the write is inside the cleanup `finally` |
| A1 | acknowledged | security | ai-framework/scripts/archify-draft.mts:74 | The Archify install inside the project is not hash-pinned | yes (PoC) | acknowledged, shared with validate/deliver; documented in state-report.md; followup |
| A2 | acknowledged | security (c2) | — | Two concurrent runs: one may remove the other's run folder | yes | acknowledged (fails safely) |

Exit: 0 must-fix open; all should-fix fixed. Verified by the three suites (76 pass, 0 fail) and the live runs below.
