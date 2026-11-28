---
slug: 01-review-bench-hardening
shipped: 2026-11-26
schemaVersion: 1
---
# 01-review-bench-hardening

`review-bench` inspects a repository without running its Git programs on the covered routes.
The ways its gates passed wrongly are closed. It is not a sandbox.
The last executable-bit fix was not re-reviewed.

- outcome: an audit's guard, count and record claims are harder to earn by mistake.
- docs: [audit playbook](ai-framework/workflow/phases/3-audit.md)
- decisions: [isolation boundary](.project/knowledge/decisions/review-bench-isolation-boundary.md)
- knowledge: [configured Git hooks](.project/knowledge/issues/config-defined-git-hooks-ignore-core-hookspath.md)
- code: [bench](ai-framework/scripts/review-bench.mts)
- verification: [ship log](.project/runs/2026-11-26-review-bench-hardening.md)
- followups: [backlog](.project/pitches/_followups.md)
- archive: [run log](.project/runs/2026-11-26-review-bench-hardening.md)
