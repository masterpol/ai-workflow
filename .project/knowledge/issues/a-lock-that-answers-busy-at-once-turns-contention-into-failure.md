---
id: a-lock-that-answers-busy-at-once-turns-contention-into-failure
type: issue
created: 2026-12-10
updated: 2026-12-10
confidence: high
tags: [orca, ledger, lock, concurrency, flaky-test]
related: [recheck-an-optimistic-pick-under-the-claim-lock]
source: fix-orca-ledger-update-busy
severity: medium
resolved: true
---

# Issue: a lock that answers "busy" at once turns brief contention into a failure

The Orca ledger's mutation lock never waits: a second holder gets `busy` immediately, by design (a lock is never stolen by age or
PID). `dispatchScope` treated one `busy` on its post-launch update as final, so a worker that was running got reported as
`ledger-update-failed` whenever another coordinator's reserve overlapped. It showed up as a full-suite flake that only load
exposed; the base passed by luck.

Fix: a caller that must record a fact it cannot undo (a worker is already running) retries `busy` for a bounded time on the
monotonic clock, then reports as before. Callers whose failure is safe to re-run can keep failing fast. Prove it with a fake clock
that frees the lock on the Nth sleep, plus a lock that never frees.
