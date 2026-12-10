# fix-orca-ledger-update-busy

- Symptom: `orca-dispatch.test.mts` "concurrent coordinators cannot double-own a task or exceed the worker cap" fails in the full
  suite (3 of 3 clean-clone runs on the pitch 11 Track B branch; passes alone and on the base), with a launched worker reported as
  `blocked / ledger-update-failed`.
- Root cause: `ledger.update` takes the mutation lock with no wait. When a second coordinator holds the lock for a moment (its
  reserve, or the test's 400 ms barrier), the first coordinator's post-launch update returns `busy`, and `dispatchScope` reports
  a running worker as "repair the ledger record". Load decides the order, so it shows up as a flake.
- Planned fix: `dispatchScope` retries a `busy` ledger update for a bounded time (monotonic clock, short sleeps), then reports as
  today. Regression test: a lock held briefly by another holder during the post-launch update ends `launched`.

## Gates
- Triage: owner pre-approved recommended picks, 2026-12-10 (found by the pitch 11 Track B ship verify).
