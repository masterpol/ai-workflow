---
id: a-stopped-orca-worker-stays-launched-in-the-local-ledger
type: issue
created: 2026-11-30
updated: 2026-11-30
confidence: medium
tags: [orca, ledger, concurrency, opencode]
related: [orca-model-preflight-can-leave-unproven-ledger-ownership, a-leftover-opencode-service-stalls-the-workflow-doctor]
source: fix-sync-worktree-and-installed-tests
severity: medium
resolved: false
---

# Issue: a cancelled worker keeps using a concurrency slot

## Summary
A dispatch was refused with `max-concurrent-workers` while only two workers were live, under a limit of four.

## Root Cause
`worker-stop` does not update `.project/metrics/orca-ledger/`. Two cancelled attempts stayed `launched` and were counted. The count was read
from the ledger files and the ledger's `reserve` code.

## Solution
The owner approved one retry after the live workers settled. The ledger was not edited, so the two stale entries remain.

## Prevention
- After a `worker-stop`, expect one slot fewer until the attempt is settled in the ledger.

## Also seen
An OpenCode reviewer again showed "Seaglass Alpha Free" instead of the requested Kimi model, this time with the port freed only before the
first launch. So freeing the port under a live worker does not explain every case. Cause unknown. Check each worker's on-screen model.
