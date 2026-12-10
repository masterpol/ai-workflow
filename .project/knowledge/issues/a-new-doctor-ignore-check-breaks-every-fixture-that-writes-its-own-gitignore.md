---
id: a-new-doctor-ignore-check-breaks-every-fixture-that-writes-its-own-gitignore
type: issue
created: 2026-12-09
updated: 2026-12-09
tags: [gitignore, workflow-doctor, testing, fixtures, workflow-tooling]
related: [local-data-ignored-only-in-the-bundle-reaches-git-in-installed-projects, local-eval-data-is-gitignored, an-install-fixture-copies-the-shipped-list-not-the-host-tree]
source: 12-ccusage-token-tracking (2.75.0)
severity: low
resolved: true
---

# Issue: a new doctor ignore check breaks every fixture that writes its own `.gitignore`

## Summary
Pitch 12 S1 added the doctor check `.gitignore (token tool)` for `.project/tools/`. Tests that build an installed project write a
hand-merged `.gitignore` and expect the doctor to pass. S1 found and fixed two of them (`installed-upgrade.test.mts`,
`runtime/upgrade.test.mts`). A third, in `orca-preflight.test.mts`, surfaced only at `/ship-pitch`, when the whole suite ran: the
per-scope runs had covered the doctor's own tests and the files the scope named.

## Root cause
The required ignore lines are listed once in the doctor, but every fixture copies them by hand. Adding a line to the doctor's
list silently changes the contract of every fixture that writes `.gitignore` (same shape as
[[local-data-ignored-only-in-the-bundle-reaches-git-in-installed-projects]], from the test side).

## Fix
- Added `.project/tools/` to the `orca-preflight` fixture.
- When adding a doctor ignore rule, grep the tests for fixtures that write `.gitignore` (for example
  `grep -rln '\.project/mcp/' ai-framework --include=*.test.mts`) and run the whole suite before the scope's gate, not at ship.
- Candidate for `/cooldown`: a shared fixture helper that writes the doctor's own required lines.
