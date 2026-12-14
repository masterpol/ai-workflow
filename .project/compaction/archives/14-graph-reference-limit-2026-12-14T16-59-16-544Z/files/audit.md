# Audit: 14-graph-reference-limit

**Date**: 2026-12-11  •  **Cycles**: 2 of 2  •  **Must-fix open**: 0

## code-reviewer (cycle 1)

independent: yes
canary: caught (cited ai-framework/scripts/graphify.mts:610)
read-only: verified by review-bench guard snapshot and check
prompt-sha256: 7863379c2598528ba155a1f03726e169707840121e05ab7dcb280c99328760fe
model: claude-sonnet-5-5
cross-file interactions: reviewed (workflow-doctor, setup-validator, pitch-compress)

## test-coverage-checker (cycle 1)

independent: yes
canary: caught (cited ai-framework/scripts/graphify.mts:539)
read-only: verified by review-bench guard snapshot and check
prompt-sha256: 5ab6165c3a830cb137bd58f2d9c73173940d8d3fd7aea63e2a52ff63d51803a2
model: claude-haiku-5-5
cross-file interactions: not reviewed

## security-reviewer (cycles 1 and 2)

independent: no (both reviewers described the planted defect, but cited lines 5 and 6 away; the window is 3)
read-only: verified by review-bench guard snapshot and check
prompt-sha256: dd514707912a5da6485e69e0c7daa1719a7218aab282691123a2f613595a4efc
model: claude-sonnet-5-5
cross-file interactions: not reviewed

Cycle 1 ended INCOMPLETE. A fresh reviewer answered every open question in cycle 2 and returned PASS. Cycle 1 prompt: cda6dab8de121561ba9110be907c437818db6de45ae3c691016efe0a494b8cb5.

## cross-pitch-conflict-checker (cycle 1)

independent: no (no canary was planted)
read-only: verified by review-bench guard snapshot and check
prompt-sha256: cd56f6a35057e6a972c1f2f055460bd4a4847312f2eb7e5af3b631751f09f8ae
model: claude-haiku-5-5
cross-file interactions: not reviewed

## Findings

| ID | Source | Severity | Finding | verified | Disposition |
|----|--------|----------|---------|----------|-------------|
| A1 | security | medium | A control character in a project file name reaches the terminal (`ai-framework/scripts/graphify.mts`, `report`) | yes, test fails without the fix | fixed |
| A2 | code, test, security | medium | "and N more" does not say where to see the hidden errors | yes | fixed: the line names the command that lists every error. The count covers all errors on purpose |
| A3 | security | low | U+2028 and U+2029 pass the filter | yes | fixed, with a test |
| A4 | security | medium | Shared targets do not count toward 400 | yes | acknowledged: this is the bet. One source still fails at more than 20 |
| A5 | cross-pitch | must-fix | Overlap with pitch 06 in two scripts | refuted | dropped: pitch 06 syncs the bundle into other projects and edits nothing here |
| A6 | security | medium | A linked or replaced docs folder: outside names listed, or an unhandled ENOTDIR | reported with output, older than this pitch | deferred to `_followups.md` |
| A7 | security | medium | `--json` stdout leaves U+009B, U+202E and U+2028 raw | reported with output, older than this pitch | deferred to `_followups.md` |
| A8 | security | low | A mention of `.project/compaction/` counts as a reference | reported with output, older than this pitch | deferred to `_followups.md` |
| A9 | code | low | Without a relations manifest, no reference count is printed | from code only | acknowledged: the check warns about the missing manifest |

A3 was fixed after cycle 2, so no reviewer has seen that one-line change. Its test and the full suite pass.
