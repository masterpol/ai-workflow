# Audit cycle 1 — fix-sync-worktree-and-installed-tests (2026-11-30)

Orca run `run_c7a6a0de2a98`. Planted defect in every review copy: the old-hook marker check in `ai-framework/scripts/bundle-sync.mts`
changed from either marker to both. The shipped code keeps the original check. Each reviewer's only must-fix was this planted defect.

## code-reviewer

model: gpt-6.2-sol (codex, medium)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken just after the first three launches, clean after all reviews
prompt-sha256: 21c7d29db4162071ffb523242a875a195fc9ecc2cded922c000c7ccf3bf5beb8
cross-file interactions: reviewed (other readers of paths under .git, isBundleSetup callers, bundle-sync importers, graphify hooks in a worktree)
canary: caught
Report: `audit-reports/code.md`. Replaces the cancelled reviewer below.
## security-reviewer

model: gpt-6.2-sol (codex, medium)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken just after the first three launches, clean after all reviews
prompt-sha256: 7381114def58da61c3e012721fabe452acabd0335b794e2976270c3fb13c0e2f
cross-file interactions: not reviewed (changed lines and their reads only)
canary: caught
Report: `audit-reports/security.md`. Security checklist walked item by item.
## test-coverage-checker

model: opencode-go/minimax-m3 (model name seen on screen)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken just after the first three launches, clean after all reviews
prompt-sha256: 1de2f24c09f2ee17e1d01a477332d4999873e6ddb0cea67cd73c1720f336c83d
cross-file interactions: not reviewed (test coverage of the three rules)
canary: caught
Report: `audit-reports/tests.md`. It could not run `project-state.test.mts` whole in its copy.
## Findings

| ID | Source | File | Severity | Issue | verified | Disposition |
|----|--------|------|----------|-------|----------|-------------|
| S1 | all three | ai-framework/scripts/workflow-contracts.test.mts:14 | should-fix | Without the bundle's `SETUP.md`, no test fails; the content checks just stop | yes, author-run: contract and validator tests 73 pass, 2 skipped, 0 fail with the file deleted; `setup-validator` and `workflow-doctor` both exit 1 | Deferred: both commands are required steps of the full verifier |
| S2 | code, security | ai-framework/scripts/workflow-contracts.test.mts:13 | should-fix | The module-level read makes the whole test file fail when `SETUP.md` is a folder; it is also not a bounded, link-refusing read | folder case yes, author-run (`EISDIR`); link and size cases by reading | Deferred: unusual setup |
| A1 | security | ai-framework/scripts/bundle-sync.mts:556 | acknowledged | A plain file at `.git/hooks` also gives `ENOTDIR`, so the advice is silently omitted | reviewer's run | Advice only |
| A2 | security | ai-framework/scripts/bundle-sync.mts:554 | acknowledged | Present before this change: the hook read is unguarded and its other errors print a full path | reviewer's run | Follow-up |
| A3 | tests | ai-framework/scripts/bundle-sync.mts:554 | acknowledged | No test that other read errors still stop the sync | by reading | Noted |

Must-fix in the shipped code: 0.

## Other checks (author-run, not reviews)

- Cross-pitch: pitches 06 and 07 are shaped only; a search of both folders found no planned edit to the four changed files.
- Eval, UX, i18n: not applicable. Build, type check, lint: no command exists.
- Real root on Linux, full verifier: see `log.md`. No source file changed after those runs.

## Incidents

- The first code reviewer was dispatched as `opencode-go/kimi-k2.7-code`, but its screen showed "Seaglass Alpha Free". Cause unknown; OpenCode's
  port was freed once, before the first launch. The owner chose to cancel it and use Codex. No report from it was used. Its review copy held
  tracked repository files including the uncommitted fix and the planted defect; its prompt held local paths with the account name.
- The guard snapshot command first failed (snapshot path inside the project) and was taken after the first three launches.
- The replacement was first refused with `max-concurrent-workers`: the local ledger still counted two cancelled attempts
  (`link-aud-code-1`, `wt-aud-code-1`) as launched. The owner approved one retry after the live reviewers settled; it launched. The ledger was not edited.
