# Audit cycle 2 — 09a-mcp-access-check (2026-12-08)

Scope: the cycle-1 fixes (`access.json` writer, discovery from vetted text, PATH cleanup, output and TOML recognition, doctor pair
coverage). Orca run `run_ae3f573e894f`. Planted defect in every review copy: `pinDirectories` accepted a symlinked `.project` or
`.project/mcp` (`mcp.mts:336`). code-reviewer and test-coverage-checker cited it at that line (`canary-check` caught: true).
security-reviewer described the same defect as its first must-fix but cited line 326 (the start of `pinDirectories`), so
`canary-check` returned caught: false.

## code-reviewer

model: Codex default model (codex worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the reviewers' report files under critique-out/09a-audit2
prompt-sha256: efadf710af98ca0bf1c438520b40dd82a3bd1a2256148512221e4648b26a0d71
cross-file interactions: reviewed (writer, discovery, doctor, scanners)
canary: caught
Report: `audit-reports/cycle-2/code.md`.

## security-reviewer

model: Codex default model (codex worker; exact model name not recorded)
independent: no (fresh Orca worker on a review copy; described the planted defect at the wrong line, so the mechanical check failed and independence is not proven)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the reviewers' report files under critique-out/09a-audit2
prompt-sha256: 25fad1cccf8933586752a1d45be2f7c7da50f7981d435e8c8ff02a382ffbe334
cross-file interactions: reviewed (writer, discovery, child processes, doctor)
canary: missed (described at mcp.mts:326; planted at mcp.mts:336)
Report: `audit-reports/cycle-2/security.md`. Checklist (security.md section 9) walked item by item.

## test-coverage-checker

model: Claude (claude worker; exact model name not recorded)
independent: yes (fresh Orca worker on a review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the reviewers' report files under critique-out/09a-audit2
prompt-sha256: fe535cf11ac9d8c14f4e2d8400d32afcad674ba4042bfea10ec14a7ce0478215
cross-file interactions: not reviewed (guard coverage by in-memory mutants)
canary: caught
Report: `audit-reports/cycle-2/tests.md`.

## Findings

| ID | Source | File | Severity | Issue | verified | Disposition |
|----|--------|------|----------|-------|----------|-------------|
| P0 | all three | ai-framework/scripts/mcp.mts:336 | canary | Symlinked ancestor accepted | yes, planted | Planted; real code refuses it |
| M1 | code, security | ai-framework/scripts/mcp.mts:395 | must-fix | Temp file not rechecked before publish | yes, mutant | Fixed: the temp must be this call's file with the bytes written |
| M2 | code, security, tests | ai-framework/scripts/mcp.mts:365 | must-fix | Unsupported-link fallback renamed without a check | yes, mutant | Fixed: fallback only after the destination is still absent and the temp and folders unchanged |
| M3 | security | ai-framework/scripts/mcp.mts:398 | must-fix | Destination edited in place (same inode) passed | yes, mutant | Fixed: identity plus size and mtime |
| M4 | code, security | ai-framework/scripts/mcp-vendors.mts:329 | must-fix | Malformed TOML statements (`not an assignment`, `root = [}`) read as valid | yes, mutant | Fixed: every statement must be `key = value`; brackets matched by type |
| S1 | security | ai-framework/scripts/mcp-vendors.mts:604 | should-fix | Claude status marker matched by prefix | yes, mutant | Fixed: whole-word match |
| S2 | code, security | ai-framework/scripts/workflow-doctor.mts:1133 | should-fix | Counts included pairs no longer expected, and repeats | yes, mutant | Fixed: each expected pair counted once |
| S3 | code, security | ai-framework/scripts/skill-vendors.mts:63 | should-fix | Non-string vendor id coerced | yes, mutant | Fixed: refused |
| S4 | tests | ai-framework/scripts/mcp.mts:309 | should-fix | Four of five unsupported-link codes untested | yes | Fixed: all five tested |
| D1 | security | ai-framework/scripts/mcp.mts:342 | must-fix (reviewer) | An unrelated file already at access.json is overwritten | by reading | Downgraded to should-fix and deferred: the path is reserved by contract and Git-ignored; logged |
| D2 | security | ai-framework/scripts/skill-vendors.mts:73 | should-fix | Vendor detection follows project paths with existsSync | by reading | Deferred (pre-existing in skill discovery) |
| D3 | code | ai-framework/scripts/mcp-vendors.mts:248 | should-fix | Legal four-quote multiline string close is rejected | by reading | Deferred: fails safe (unreadable, never not-declared) |
| D4 | tests | ai-framework/scripts/mcp-vendors.mts:16, :481 | should-fix | OSC and 8-bit CSI branches and the 64-entry PATH cap untested | by reading | Deferred |
| D5 | code, tests | ai-framework/scripts/mcp.mts:91 | nit | Over-long discovered vendor ids dropped silently | by reading | Deferred |

Must-fix in this cycle's scope: 4, all fixed. Should-fix fixed: 4. Deferred: 5.

## Verification after fixes (author-run, not reviews)

- MCP, vendors, skill-vendors and doctor tests: 262 of 262 pass. Coordinator mutants each fail their test: in-place edit, temp
  recheck, fallback recheck, link EIO fallback, Claude marker boundary, TOML statement shape, TOML bracket type, doctor pair counting,
  vendor id type.
- Whole suite 2142 of 2144 pass, 2 skipped, 0 fail; `setup-validator`, `graphify --check`, `graphify-relations --check`,
  `changelog --check` and the doctor exit 0.
- The cycle-2 fixes have not had an independent review.
