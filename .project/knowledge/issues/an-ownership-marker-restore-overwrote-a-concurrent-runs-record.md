---
id: an-ownership-marker-restore-overwrote-a-concurrent-runs-record
type: issue
created: 2026-12-10
updated: 2026-12-10
tags: [file-writes, concurrency, ownership, workflow-tooling, metrics]
related: [a-writer-reinspects-the-target-at-the-publish-step, metrics-ancestor-swap-during-async-lease, collector-metrics-lease-design]
source: 13-archify-local-reports
severity: medium
resolved: true
---

# Issue: an ownership-marker restore overwrote a concurrent run's record

When the workflow-usage drafts moved out of the metrics lease, two `report` runs could interleave in the shared owned-write.
Run B read the marker (`old`). Run A then finished, leaving the data `A` and the marker `A`. B published its own marker over
A's, failed its publish recheck, and restored `old`. The file now held `A` but the marker proved only `old`, so every later run
refused it until someone deleted both by hand. Both an audit security probe and a test probe reproduced it.

Fix: the marker publish is a compare-and-swap. It replaces the marker only while the marker still holds what this call read,
and the restore and the collapse are checked the same way. The losing run fails with "changed while it was written" and the
winning run's file stays owned. Lesson: work moved out from under a lock needs its own serialisation or a compare-and-swap,
including in its failure path.
