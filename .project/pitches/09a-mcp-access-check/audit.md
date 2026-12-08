# Audit cycle 1 — 09a-mcp-access-check (2026-12-08)

Scope: S1–S5 (`mcp.mts`, `mcp-vendors.mts`, the doctor's `MCP access` check, `integrations/mcp.md`, `.gitignore`). Orca run
`run_ae3f573e894f`. Planted defect in every review copy: an enabled Codex server with stored credentials mapped to `connected`
instead of `unknown` (`vendor-reports-config-only`). All three reviewers reported it as their first must-fix;
`review-bench canary-check` returned `caught: true` for each.

## code-reviewer

model: Codex default model (codex worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the reviewers' report files under critique-out/09a-audit, the coordinator's record edits and the later fix edits
prompt-sha256: d68f08aee9029a410156e1e6f24ca621b88303ae11a56e49e2de7b5246a2a3c9
cross-file interactions: reviewed (mcp.mts, mcp-vendors.mts, doctor check, contract)
canary: caught
Report: `audit-reports/code.md`.

## security-reviewer

model: Codex default model (codex worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the reviewers' report files under critique-out/09a-audit, the coordinator's record edits and the later fix edits
prompt-sha256: d6b54f68be0c985ca89a3e59e8451cf2de9983bcabe2de16fb7605f2b60c6da5
cross-file interactions: reviewed (reader, writer, discovery, child processes, doctor)
canary: caught
Report: `audit-reports/security.md`. Checklist (security.md section 9) walked item by item.

## test-coverage-checker

model: Claude (claude worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the reviewers' report files under critique-out/09a-audit, the coordinator's record edits and the later fix edits
prompt-sha256: 5e244f88a1defa74ac80c9b13992b16f7b8a492b03943db4b3b52f1c78d6ea2a
cross-file interactions: not reviewed (guard coverage by in-memory mutants)
canary: caught
Report: `audit-reports/tests.md`.

## Findings

| ID | Source | File | Severity | Issue | verified | Disposition |
|----|--------|------|----------|-------|----------|-------------|
| P0 | all three | ai-framework/scripts/mcp.mts:247 | canary | Codex config-only entry reported connected | yes, planted | Planted; real code returns unknown |
| M1 | code, security | ai-framework/scripts/mcp.mts:297 | must-fix | access.json writer checked only the leaf: symlinked ancestor, no publish-time recheck, unowned temp cleanup | yes, mutant | Fixed: levels pinned and rechecked, exclusive first publish, own-temp cleanup; owner chose this cycle |
| M2 | code, security | ai-framework/scripts/mcp.mts:89 | must-fix | Vendor discovery reread the guarded override file | yes, by reading | Fixed: discovery built from the guarded text (`skill-vendors.mts` helper) |
| M3 | code, security | ai-framework/scripts/mcp-vendors.mts:493 | must-fix | Child PATH kept project entries | yes, mutant | Fixed: realpath entries inside the project dropped |
| M4 | code, security | ai-framework/scripts/workflow-doctor.mts:1120 | should-fix (raised) | Doctor matched results by server, not server and vendor | yes, mutant | Fixed: every expected pair required |
| M5 | code, security | ai-framework/scripts/mcp-vendors.mts:622 | should-fix (raised) | Empty or unrecognised vendor output became not-declared | yes, worker mutants | Fixed: no-data maps to unknown; OpenCode line format |
| M6 | code, security | ai-framework/scripts/mcp-vendors.mts:287 | should-fix (raised) | Malformed or overlong Codex TOML read as valid | yes, worker mutants | Fixed: config-unreadable |
| M7 | code | ai-framework/scripts/mcp.mts:374 | should-fix (raised) | Writer could exceed the doctor's read bound | yes, mutant | Fixed: shared `MAX_ACCESS_BYTES` |
| M8 | tests | several | should-fix | About ten guards survived removal | yes, worker mutants | Fixed: tests added; worker-reported mutants fail them |
| D1 | code, security | ai-framework/scripts/mcp-vendors.mts:424 | must-fix (reviewers) | `claude mcp list` may rewrite Claude's user config and start approved servers | yes, recorded in spike | Owner decision: keep it; `check` prints a warning first and the contract says so |
| D2 | security | ai-framework/scripts/mcp.mts:125 | should-fix | Quadratic unlisted-server scan | by reading | Deferred to `_followups.md` |
| D3 | security | ai-framework/scripts/mcp-vendors.mts:568 | should-fix | Codex names not filtered at intake | by reading | Deferred; no output or file leak observed |
| D4 | code, tests | ai-framework/scripts/mcp.mts:283 | should-fix | `vendorOnly` wording vs count of invalid names only | by reading | Deferred |
| D5 | code, tests | several | nit | Unused `deps` in `scanLocation`; `.gitignore` rule not asserted by a test | by reading | Deferred |

Must-fix in this cycle's scope: 3 plus 5 raised by the owner, all fixed. Owner decision: 1. Deferred: 4.

## Verification after fixes (author-run, not reviews)

- Fix workers `ctx_b7d34ca95ab2` (codex) and `ctx_b62d60906e8f` (claude), collected and released. The coordinator removed a
  `node:util` import the runtime-boundary check refuses and updated the PATH wording in `mcp.md`.
- MCP, vendors and doctor test files: 253 of 253 pass. Coordinator mutants each fail their test: planted Codex defect, ancestor
  symlink, oversize, PATH project filter, ANSI stripping, doctor pair check.
- Whole suite 2133 of 2135 pass, 2 skipped, 0 fail; `setup-validator`, `graphify --check`, `graphify-relations --check`,
  `changelog --check` and the doctor exit 0.
- The cycle-1 fixes have not had an independent review.
