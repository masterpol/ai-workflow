# Run: fix-orca-ledger-update-busy (2026-12-10)

Branch `claude/fix-orca-ledger-busy-1796920000` (cut from cc6a929, the pitch 13 Track B tip). Commits: f899f83 (fix and test),
and the ship commit (deterministic test, records). Found by the pitch 11 Track B clean-clone verify: one Orca concurrency test
failed 3 of 3 full-suite runs on that branch and passed alone and on the base. Records (log, audit, SHIPPED) were compacted; the archive is
`.project/compaction/archives/fix-orca-ledger-update-busy-2026-12-10T16-07-59-257Z/`.

## Evidence

- Regression test (fake clock): a lock released on the third sleep ends `launched` after exactly 3 sleeps; a lock that never frees
  ends `blocked / ledger-update-failed` after 3 s with the record still `claimed`. Mutants (no retry; a busy give-up counted as
  success) each fail it. orca tests 651/651.

## Audit (one cycle, bug-fix gate)

One code+security reviewer (sonnet) on a canaried copy: canary caught; 0 real must-fix. Declined: cutting the wait by the dispatch
deadline (the deadline decides whether to start a worker; once one runs, recording it matters more). Acknowledged: a crashed
lock owner keeps the lock (by design); it now surfaces as `ledger-update-failed` after 3 s. Fixed: the wait test made
deterministic. Followup: `resumeExisting` and orca-reconcile's updates do not retry a busy lock.

## Followups

- `resumeExisting` (orca-dispatch) and orca-reconcile's two ledger updates fail at once on a busy mutation lock; re-runnable, but a bounded retry would avoid needless failures (also in `pitches/_followups.md`).
