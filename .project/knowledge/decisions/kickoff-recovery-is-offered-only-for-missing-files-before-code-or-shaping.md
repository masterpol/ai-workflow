---
id: kickoff-recovery-is-offered-only-for-missing-files-before-code-or-shaping
type: decision
status: accepted
created: 2026-11-28
updated: 2026-11-28
tags: [setup, kickoff, recovery, greenfield, instructions]
related: [check-a-project-before-an-install-writes-into-it, give-a-behavior-run-one-user-turn-at-a-time-and-record-files-between-turns, one-owner-per-instruction-topic-guarded-by-contract-tests]
alternatives: [save-a-draft-or-receipt-in-the-first-slice, treat-any-difference-as-incomplete, script-enforced-publication]
source: greenfield-kickoff
---

# Decision: setup offers kickoff recovery only for missing files, before code or shaping

## Summary
The `project-kickoff` interview publishes instructions-only, with no saved draft (2.63.0).

## Decision
- Nothing the kickoff owns is written before approval; install steps keep their own approvals. `definition.md` is written first and never rewritten.
- A definition cannot prove what was approved, so a rerun prints it, shows a new plan and writes only after fresh approval against current files.
- With a definition, setup offers Recover / Continue with ordinary setup / Cancel only when an expected file is missing, no application code
  exists and `/shape` has not started on `first-version`. A different file, such as a declined change, is not missing.
- The kickoff adds a short root `README.md` only when none exists, because the doctor requires one.

## Why not the alternatives
"Incomplete or unclear" had no definition: any declined change or later growth would keep recovery in front of normal setup. A draft or receipt
needs a script and exceeded the slice; saved draft and resume are planned as B2b.

## Accepted costs
Wrong content in files that all exist is not offered for recovery (`/project-kickoff` still shows it). No script enforces any rule. On
copy-to-root the bundle's own README stays.

## References
- `.claude/skills/project-kickoff/SKILL.md`, `.claude/skills/setup/SKILL.md` (Step 0), `SETUP.md` (Step 4)
