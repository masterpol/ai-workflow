---
id: a-config-reader-over-an-untrusted-tree-counts-what-it-cannot-read
type: pattern
created: 2026-12-09
updated: 2026-12-09
tags: [state-report, yaml, untrusted-input, parsing, archify]
related: [a-source-scanner-fails-closed-on-what-it-cannot-read, backtracking-regex-over-untrusted-text-is-quadratic, a-report-over-an-untrusted-tree-runs-only-bundle-code]
source: ship-pitch
confidence: low
---

# Pattern: a config reader over an untrusted tree keeps only names and counts every shape it skips

## Context
`/state` draws deployment and delivery pages from a project's compose files, Kubernetes manifests, `render.yaml` and GitHub
Actions workflows, with no YAML library and no project code run (pitch `11-state-multi-page`).

## Pattern
- Read line by line with an indent state machine and anchored per-line regexes; every list, file and directory has a budget.
- Keep a value only when it is a plain name (`KEY`/`NAME` allow-list). A flow mapping, an expression (`${{ }}`), an anchor or alias,
  a duplicate key or a list at an unexpected indent is never copied: it raises `notUnderstood`, and the page then says "at least".
- Node ids are positional, never derived from names, because real trees repeat names (a Kubernetes Deployment and Service `web`).
- Accept both YAML list indents (`needs:` then `- a` deeper, or at the key's own indent); the audit found the second form dropped silently.

## Evidence
The cycle-1 audit found a URL copied through an inline `environment: {name, url}`, duplicate node ids and silently dropped lists;
regression tests in `facts-ci.test.mts` and `facts-deploy.test.mts` fail on the old code and pass on the fix.
