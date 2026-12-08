# Audit cycle 3 — 09a-mcp-access-check (2026-12-08)

Scope: the cycle-2 fixes (writer rechecks and fallback, TOML statement rule and bracket types, whole-word Claude marker, doctor pair
counting, vendor id type). Orca run `run_ae3f573e894f`. Planted defect in every review copy: the destination comparison used
identity only (`isSameFile` instead of `isSameVersion`, `mcp.mts:415`), so an in-place edit was overwritten. All three reviewers
reported it first at that line; `canary-check` returned caught: true for each. This is the last cycle the loop allows.

## code-reviewer

model: Codex default model (codex worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the reviewers' report files under critique-out/09a-audit3, the coordinator's status edit and ai-framework/.DS_Store (macOS Finder)
prompt-sha256: 578b23a43b72bd7899df5463592505cc71f682a52523ffaad251dc85d97340f3
cross-file interactions: reviewed (writer, scanners, doctor)
canary: caught
Report: `audit-reports/cycle-3/code.md`.

## security-reviewer

model: Codex default model (codex worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the reviewers' report files under critique-out/09a-audit3, the coordinator's status edit and ai-framework/.DS_Store (macOS Finder)
prompt-sha256: 37d41a1ab64e2fa7e5156141ebe586b901a569496d3ae415ed347c79306f98ed
cross-file interactions: reviewed (writer publication and fallback, TOML reading contract)
canary: caught
Report: `audit-reports/cycle-3/security.md`. Checklist (security.md section 9) walked item by item.

## test-coverage-checker

model: Claude (claude worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the reviewers' report files under critique-out/09a-audit3, the coordinator's status edit and ai-framework/.DS_Store (macOS Finder)
prompt-sha256: d62fd9986417325f6017d9ed245287edff144c4df7c5a22e4bfff252cfe156b9
cross-file interactions: not reviewed (guard coverage by in-memory mutants)
canary: caught
Report: `audit-reports/cycle-3/tests.md`.

## Findings

| ID | Source | File | Severity | Issue | verified | Disposition |
|----|--------|------|----------|-------|----------|-------------|
| P0 | all three | ai-framework/scripts/mcp.mts:415 | canary | Destination compared by identity only | yes, planted | Planted; real code compares size and mtime too |
| M1 | all three | ai-framework/scripts/mcp.mts:361 | must-fix | Temp file rewritten in place with the same length was published | yes, mutant | Fixed: compared with its stat right after the write (size and mtime) |
| M2 | code, security | ai-framework/scripts/mcp.mts:378 | must-fix | Fallback looked up the destination before the other rechecks | yes, mutant | Fixed: rechecks first, destination last, right before the rename |
| M3 | code | ai-framework/scripts/mcp.mts:330 | must-fix | Project root not pinned; moved and linked back, the write followed the link | yes, mutant | Fixed: root pinned and rechecked |
| M4 | security, code | ai-framework/scripts/mcp-vendors.mts:342 | must-fix | Invalid TOML values (`model = defaults`, `false false`, `root == true`) read as valid | yes, mutant | Fixed: bare scalars and one-line strings validated |
| S1 | code | ai-framework/scripts/mcp-vendors.mts:610 | should-fix | Combining mark after `Connected` passed the word boundary | yes, mutant | Fixed: marks included |
| S2 | tests | ai-framework/scripts/mcp.mts:315, :378; mcp-vendors.mts:610 | should-fix | mtime comparison, fallback recheck, digit or `_` boundary untested | yes, mutants | Fixed: tests added |
| S3 | tests | ai-framework/scripts/mcp-vendors.mts:344 | should-fix | `depth < 0` early return survives removal | yes, mutant | Acknowledged as a redundant layer: the end-of-file check refuses the same files |
| D1 | security | ai-framework/scripts/mcp.mts:373 | should-fix | Writer does not return the published inode | by reading | Deferred: no caller needs it |

Must-fix in this cycle's scope: 4, all fixed. Should-fix fixed: 2; acknowledged: 1; deferred: 1.

## Verification after fixes (author-run, not reviews)

- MCP and vendors tests: 95 of 95 pass. Coordinator mutants each fail their test: destination mtime, `isSameVersion` mtime, temp
  version, fallback recheck order, root pin, TOML value check, digit or `_` boundary, mark boundary. `depth < 0` survives (redundant).
- Whole suite 2146 of 2148 pass, 2 skipped, 0 fail; `setup-validator`, `graphify --check`, `graphify-relations --check`,
  `changelog --check` and the doctor exit 0.
- Known limits (CHANGELOG): an edit within one file-system time tick with the same size is not detected; one system call between
  the last check and the rename.
- The cycle-3 fixes have not had an independent review (loop limit reached).
