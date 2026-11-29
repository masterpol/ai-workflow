---
slug: 05-workspace-recovery
shipped: 2026-11-28
schemaVersion: 1
---
# 05-workspace-recovery

`workspace-report --local` shows what takes space in local workflow folders (2.64.0).
It deletes nothing and calls nothing recreatable. Archive removal was dropped.
The last audit fix has no independent review.

- outcome: a person can see large local entries with a cautious note for each.
- docs: [what you get](ai-framework/docs/what-you-get.md)
- decisions: [report reads and never acts](.project/knowledge/decisions/workspace-report-reads-and-never-acts.md)
- knowledge: [Git listing](.project/knowledge/issues/a-git-listing-can-miss-tracked-files-so-it-cannot-prove-a-file-untracked.md), [refused is not absent](.project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md)
- code: [report](ai-framework/scripts/workspace-report.mts)
- verification: [ship log](.project/runs/2026-11-28-workspace-local-data.md)
- followups: [backlog](.project/pitches/_followups.md)
- archive: [run log](.project/runs/2026-11-28-workspace-local-data.md)
