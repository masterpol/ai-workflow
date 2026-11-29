---
slug: fix-bun-project-preload
shipped: 2026-11-27
schemaVersion: 1
---
# fix-bun-project-preload

The workflow's checks no longer run a checked project's code on the five routes found.
Bun skips parse checks, and the live OpenCode check is opt-in.
Open: `doctor --fix` follows template symlinks.

- outcome: a trusted copy of the checks reads a project without running it on the covered routes.
- docs: [workflow doctor](ai-framework/docs/workflow-doctor.md), [runtime](ai-framework/scripts/runtime/README.md)
- decisions: [project as data](.project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md)
- knowledge: [parse can run code](.project/knowledge/patterns/a-parse-check-can-run-the-code-it-reads.md), [Bun preload](.project/knowledge/issues/bun-runs-a-project-preload-before-any-workflow-script.md), [OpenCode plugins](.project/knowledge/issues/opencode-debug-config-loads-project-plugins.md)
- code: [launcher](ai-framework/scripts/runtime/entry.mts), [doctor](ai-framework/scripts/workflow-doctor.mts), [validator](ai-framework/scripts/setup-validator.mts)
- verification: [ship log](.project/runs/2026-11-27-fix-bun-project-preload.md)
- followups: [backlog](.project/pitches/_followups.md)
- archive: [run log](.project/runs/2026-11-27-fix-bun-project-preload.md)
