# Audit cycle 3 — 07-archify-local-library (2026-12-08)

Scope: the cycle-2 rewrite of the shared skill transaction (`ai-framework/scripts/skill-registry.mts`). Orca run `run_1622bd8e4e50`.
Planted defect in every review copy: the last-moment recheck removed from the delete path. All three reviewers reported it as
their first must-fix; `review-bench canary-check` returned `caught: true` for each. This is the last audit cycle allowed.

## code-reviewer

model: Codex default model (codex worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the reviewers' report files under critique-out/07-audit3, the coordinator's own later fix edits, and ai-framework/.DS_Store (macOS Finder)
prompt-sha256: 7e38e27b21996f6a807f2266714bd75f959633388d871f9406b46ef53b7a11dc
cross-file interactions: reviewed (transact, writeAtomic, recoverJournal, acquire, add-skill caller)
canary: caught
Report: `audit-reports/cycle-3/code.md`.

## security-reviewer

model: Codex default model (codex worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the reviewers' report files under critique-out/07-audit3, the coordinator's own later fix edits, and ai-framework/.DS_Store (macOS Finder)
prompt-sha256: 9984b440be16a7c8de2da614d0ed74320ead27a5d2c7a33cf1e2dd76af0c1cca
cross-file interactions: reviewed (publication, rollback, recovery, lock and snapshot reads)
canary: caught
Report: `audit-reports/cycle-3/security.md`. Checklist walked item by item.

## test-coverage-checker

model: Claude (claude worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the reviewers' report files under critique-out/07-audit3, the coordinator's own later fix edits, and ai-framework/.DS_Store (macOS Finder)
prompt-sha256: 25ae90bbad565ace6d4e578ed24e219c4bd08b01d10b318def9d9c57db02698c
cross-file interactions: not reviewed (test coverage of the transaction guards, 20 in-memory mutants)
canary: caught
Report: `audit-reports/cycle-3/tests.md`.

## Findings

| ID | Source | File | Severity | Issue | verified | Disposition |
|----|--------|------|----------|-------|----------|-------------|
| P0 | all three | ai-framework/scripts/skill-registry.mts:186 | canary | Delete path without the last-moment recheck | yes, planted | Planted; real code rechecks |
| M1 | code, security | ai-framework/scripts/skill-registry.mts:332 | must-fix | A later destination that turns into a folder threw unmarked in the loop's pre-check, so rollback was refused | yes, reviewers' probe; new test fails under the mutant | Fixed: pre-check errors are marked untouched |
| M2 | security | ai-framework/scripts/skill-registry.mts:189 | must-fix | Rename fallback skipped the ancestor identity check | by reading | Fixed: `check()` before the fallback rename |
| M3 | code | ai-framework/scripts/skill-registry.mts:207 | must-fix | A thrown non-Error or frozen Error was not marked untouched | yes, reviewer's probe; new test fails under the mutant | Fixed: wrapped in a marked Error with the original as cause |
| M4 | code, security | ai-framework/scripts/skill-registry.mts:214 | must-fix | After a rename, cleanup could delete a file another process put at the old temporary name | yes, reviewer's probe; new test fails under the mutant | Fixed: the staged name is dropped once rename consumes it |
| D1 | code | ai-framework/scripts/skill-registry.mts:255 | must-fix (reviewer) | Failed lock write leaves `lock.json` | reviewer's probe | Deferred, `_followups.md` (pre-existing in `acquire`) |
| D2 | code | ai-framework/scripts/skill-registry.mts:323 | must-fix (reviewer) | Journal persist that publishes then fails cleanup before `inFlight` is set | reviewer's probe | Deferred, `_followups.md` |
| D3 | security | ai-framework/scripts/skill-registry.mts:181 | must-fix (reviewer) | Same-bytes inode swap passes; staged file tracked by path, not inode | by reading | Residual, `_followups.md` |
| D4 | security | ai-framework/scripts/skill-registry.mts:100 | must-fix (reviewer) | `snapshot` stat-then-read race | by reading | Deferred with the unbounded-read follow-up from cycle 1 |
| S1 | code, security, tests | ai-framework/scripts/skill-registry.mts:190 | should-fix | Close error can mask the first error; recover validates `created` late; 7 untested guards; function size | reviewers' probes and mutants | Deferred, `_followups.md` |

Must-fix fixed this cycle: 4. Deferred or residual: 4, plus should-fix items, all in `_followups.md`.

## Verification after fixes (author-run, not reviews)

- `skill-registry` and `add-skill` tests: 67 pass. New tests each fail under their mutant (folder pre-check, non-Error, temp ownership).
- Whole suite: 2089 of 2092 pass, 2 skipped; the one failure is `the shipped manifest matches Git`, caused only by 09a's uncommitted
  MCP files. `setup-validator`, `graphify --check`, `graphify-relations --check`, `changelog --check`: exit 0.
- The cycle-3 fixes have not had an independent review; the audit loop limit (3 cycles) is reached.
