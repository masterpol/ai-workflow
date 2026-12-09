# Audit cycle 2 — 07-archify-local-library (2026-12-08)

Scope: the shared skill transaction fix in `ai-framework/scripts/skill-registry.mts` (owner chose to fix the write window inside
this pitch). Orca run `run_1622bd8e4e50`. Planted defect in every review copy: after a refused destination, the trimmed journal
kept that destination (`prepared.slice(0, inFlight + 1)`), so rollback was refused or could restore over the other writer's file.
All three reviewers reported it first; `review-bench canary-check` returned `caught: true` for each.

## code-reviewer

model: Codex default model (codex worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the reviewers' report files under critique-out/07-audit2 and the coordinator's own later fix edits
prompt-sha256: a5ca75ac7d4f95831c70177a58c2f509d412e354369072489e798ca8a00f94f7
cross-file interactions: reviewed (transact, writeAtomic, recoverJournal, add-skill caller, recover)
canary: caught
Report: `audit-reports/cycle-2/code.md`.

## security-reviewer

model: Codex default model (codex worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the reviewers' report files under critique-out/07-audit2 and the coordinator's own later fix edits
prompt-sha256: c2f19abd576576bd7c1195c885a54a047a76d91ba53d877d8f421057bbfdef89
cross-file interactions: reviewed (publication, rollback and recovery paths)
canary: caught
Report: `audit-reports/cycle-2/security.md`. Checklist walked item by item.

## test-coverage-checker

model: Claude (claude worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the reviewers' report files under critique-out/07-audit2 and the coordinator's own later fix edits
prompt-sha256: c1f412de22b91f9e3e79a28c9937064b7d1773f1dd18f8aa8b928a82c81d9661
cross-file interactions: not reviewed (test coverage of the transaction guards, in-memory mutants)
canary: caught
Report: `audit-reports/cycle-2/tests.md`.

## Findings

| ID | Source | File | Severity | Issue | verified | Disposition |
|----|--------|------|----------|-------|----------|-------------|
| P0 | all three | ai-framework/scripts/skill-registry.mts:312 | canary | Trimmed journal kept the refused destination | yes, planted | Planted; real code uses `slice(0, inFlight)` |
| M1 | code, security, tests | ai-framework/scripts/skill-registry.mts:297 | must-fix | Errors other than a content mismatch (non-file, symlink, ancestor swap, temp preparation) raised before the destination was touched were unmarked, so rollback was refused; a cleanup error could hide the marker | yes, reviewers' probes | Fixed: `writeAtomic` marks every error raised before mutation; cleanup errors never replace the first error |
| M2 | code, security, tests | ai-framework/scripts/skill-registry.mts:259 | must-fix | Rollback and recover restored without a last-moment recheck | yes, reviewers' probe; new test fails without it | Fixed: each restore passes the state seen in the preflight; unchanged files are skipped |
| M3 | code, security, tests | ai-framework/scripts/skill-registry.mts:313 | must-fix | The journal listed every operation from the start, so a crash or failed trim left untouched later files in it | yes, reviewers' probes; new test fails without it | Fixed: the journal grows one operation at a time; a failed trim reports and keeps the journal for `recover` |
| M4 | code, security, tests | ai-framework/scripts/skill-registry.mts:196 | must-fix | Cleanup removed the temporary path even when another file held it | yes, reviewers' probe; new test fails without it | Fixed: only a temporary this call created is removed |
| M5 | code, security, tests | ai-framework/scripts/skill-registry.mts:190 | must-fix | Any link error fell back to an unchecked rename | yes, by reading; new test pins EIO | Fixed: fallback only for unsupported-link codes, after one more check |
| S1 | tests | ai-framework/scripts/skill-registry.mts:178 | should-fix | Delete-path recheck untested | yes | Fixed: test added; mutant fails it |
| S2 | tests | ai-framework/scripts/skill-registry.mts:185 | should-fix | Exclusive creation untested | yes | Fixed: link-time collision and fallback tests; mutant fails them |
| D1 | code, security | ai-framework/scripts/skill-registry.mts:192 | must-fix (reviewers) | One system call between the last check and rename or removal; same-bytes inode swap passes | by reading | Residual, logged in `_followups.md`: no portable compare-and-swap |
| D2 | code, security, tests | ai-framework/scripts/skill-registry.mts:186 | must-fix (reviewers) | A crash can leave a temporary file that recovery never removes | by reading | Deferred, logged in `_followups.md` |
| D3 | tests | ai-framework/scripts/skill-registry.mts:311 | should-fix | The `untouched &&` condition has no test that fails when it is removed | by reading | Acknowledged: needs an error after publication with the operation still in flight; noted in `_followups.md` |

Must-fix in this cycle's scope: 5, all fixed. Residuals: 2, logged.

## Verification after fixes (author-run, not reviews)

- `skill-registry.test.mts`: 22 pass. Mutants each fail their test: delete recheck, EEXIST refusal, recovery recheck, progressive
  journal, temp ownership; a no-op control mutant passes.
- `skill-registry` and `add-skill` tests together: 59 pass before the new tests were added.
- Whole suite: 2086 of 2089 pass, 2 skipped; the one failure is `the shipped manifest matches Git`, caused only by 09a's
  uncommitted MCP files (see deviations.md). `setup-validator`, `graphify --check`, `graphify-relations --check` and
  `changelog --check` exit 0 (a first run overlapped edits to CHANGELOG.md and failed; the rerun passed).
- Guard check: changes are the coordinator's fix and record edits, the reviewers' report files, and `ai-framework/.DS_Store`
  (macOS Finder); no reviewer edited source.
- The cycle-2 fixes themselves have not had an independent review.
