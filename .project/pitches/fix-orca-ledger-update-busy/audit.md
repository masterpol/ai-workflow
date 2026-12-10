# Audit cycle 1 — fix-orca-ledger-update-busy

Target: f899f83 plus the test change in the ship commit. Bug-fix gate. Orca was not used for this fix. One reviewer covered code
and security on its own `review-bench prepare` copy (279 files) with one planted canary. Gates were taken as the owner's
pre-approved recommended picks (2026-12-10).

Dispatched: code+security (1 must, 2 should, 2 nit)

Must-fix after verification: 0. The must-fix was the planted canary (a busy give-up reported as recorded).

## code-reviewer

independent: yes
canary: caught
read-only: verified by review-bench guard snapshot/check (HEAD unchanged; the changed paths are the author's test edit)
prompt-sha256: 79adfae591d9fd5240f4ad48b783f03079aef160ae40df32cd85f73a135e2cd3 (the written brief)
model: claude-sonnet (sonnet override)
cross-file interactions: reviewed (dispatchScope recorded to ledger update, withMutationLock and acquireLock; MUTATION_LOCK in the test)

## Findings

| ID | Tier | Source | File | Issue | verified | Disposition |
|----|------|--------|------|-------|----------|-------------|
| S1 | should-fix | code | ai-framework/scripts/orca-dispatch.mts:557 | The wait ignores the dispatch deadline | yes | declined, with a code comment: the deadline decides whether to start a worker; once one runs, recording it matters more, and cutting the wait would recreate this bug |
| S2 | should-fix | code | ai-framework/scripts/orca-ledger.mts:268 | A crashed lock owner leaves the lock forever | yes | acknowledged: by design (never stolen by age or PID); the fix now surfaces it as `ledger-update-failed` after 3 s, test-proven |
| N1 | nit | code | ai-framework/scripts/orca-dispatch.test.mts:106 | The wait case was timing-based with no retry count | yes | fixed: a fake clock releases the lock on the third sleep, and the test asserts 3 sleeps and the give-up time |
| N2 | nit | code | ai-framework/scripts/orca-dispatch.mts:636 | `resumeExisting` and reconcile's updates do not retry a busy lock | yes | followup (they report the failure and can be re-run) |

Exit: 0 must-fix open. orca-dispatch tests 175/175; mutants (no retry; busy give-up counted as success) each fail the regression test.
