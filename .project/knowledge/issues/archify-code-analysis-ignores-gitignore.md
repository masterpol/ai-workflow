---
id: archify-code-analysis-ignores-gitignore
type: issue
created: 2026-12-10
updated: 2026-12-10
confidence: high
tags: [archify, code-analysis, performance, memory, third-party-tool]
related: [a-copied-owner-marker-does-not-prove-a-folder-is-yours]
source: 11-state-multi-page
severity: medium
resolved: true
---

# Issue: Archify Code Analysis maps Git-ignored folders and can run out of memory

`code-analysis prepare` walks the whole tree with its own globs and does not read `.gitignore`. On this bundle it mapped the
installed Archify package (337 files instead of 96 in a clean clone) and, on the working checkout, died at 4 GB and 8 GB heaps:
the TypeScript adapter captured about 10,000 eval-run `.ts` copies, and it reads every `.json` for resolution whatever the excludes say.

A config's arrays replace Archify's defaults, so an exclude-only config must repeat the bundled default excludes. The star map
writes its own config: Archify's `config/defaults.json` excludes plus the workflow's folders (skill packages, reports, compaction,
eval runs, metrics, nested worktrees, `graphify-out`). Result: 95 files in about 6 s. A project with huge generated JSON can still
exceed the heap; the run then records `analysis/prepare-failed`.
