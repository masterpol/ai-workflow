# Shipped: fix-orca-ledger-update-busy

Found: 2026-12-10, by the pitch 11 Track B clean-clone verify  •  Shipped: 2026-12-10  •  Appetite: bug-fix
Release: 2.78.1. Gates taken as the owner's pre-approved recommended picks (2026-12-10).

## Fix
`dispatchScope` (`ai-framework/scripts/orca-dispatch.mts`) retries a post-launch ledger update that finds the mutation lock busy,
every 25 ms for up to 3 s, then reports `blocked / ledger-update-failed` as before. Before, one busy answer marked a running worker
as unrecorded, which the full suite hit whenever load put a second coordinator's reserve inside that moment.

## Evidence
- Regression test with a fake clock: the lock released on the third sleep ends `launched`; a lock that never frees ends
  `ledger-update-failed` after 3 s with the record still `claimed`. Both mutants (no retry; busy counted as success) fail it.
- orca tests 651/651; the concurrency test that failed 3 of 3 full-suite runs is covered by the clean-clone verify in the ship.

## Followups generated
- `resumeExisting` and orca-reconcile's two ledger updates do not retry a busy lock (they report the failure and can be re-run).
