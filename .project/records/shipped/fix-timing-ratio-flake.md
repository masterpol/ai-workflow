---
slug: fix-timing-ratio-flake
shipped: 2026-11-25
schemaVersion: 1
---
# fix-timing-ratio-flake

Two scaling-ratio tests no longer failed on linear code in the measured loaded runs.
Super-linear versions of the reader still fail them.
Noise is reduced, not removed; measured on one Mac.

- outcome: a busy machine is far less likely to block a ship on a timing test.
- docs: none
- decisions: none
- knowledge: [ratio test](.project/knowledge/issues/a-wall-clock-ratio-test-can-block-a-ship-under-load.md)
- code: [test](ai-framework/scripts/facts-sql.test.mts)
- verification: [ship log](.project/runs/2026-11-25-fix-timing-ratio-flake.md)
- followups: [backlog](.project/pitches/_followups.md)
- archive: [run log](.project/runs/2026-11-25-fix-timing-ratio-flake.md)
