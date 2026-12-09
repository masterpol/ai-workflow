# Audit cycle 1 — 09b-manage-mcp track A2a (2026-12-08)

Scope: A2a S1–S3 and S5 (entry fingerprints, `managed.json` ledger and generalized writer, `sync` preview, contract). Orca bypassed
(`orca=normal`); native subagents on scratch copies made by `review-bench prepare` (25 files each). Planted defect in every copy: the
home guard loosened (`reading.home === record.home ||  record.home !== null`, `ai-framework/scripts/mcp-sync.mts:240`), which fails
two scratch tests. All three reviewers reported it at that line as must-fix; `canary-check` returned caught: true for each.

Dispatched: code (3, independent: yes) | security (5, independent: yes) | test (9, independent: yes) | ux (n/a, no UI) | eval (n/a, no AI-prompt scope) | i18n (n/a) | cross-pitch (author-run, 0 conflicts: 09b and 10 share files only by sequence; 10 builds after 09b)

## code-reviewer

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under audit-reports/a2a-cycle-1
prompt-sha256: 3bb429ac40fb1cdac85ecdcc866b1298704e2f02ca508a04c77bd92f5ccb3b30
cross-file interactions: reviewed (mcp-sync and mcp circular import, shared writer, readVendorEntries against readVendorConfigs)
canary: caught
Report: `audit-reports/a2a-cycle-1/code.md`. Checklist (coding standards and boundaries) walked item by item.

## security-reviewer

model: claude-opus-5-5 (deep; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under audit-reports/a2a-cycle-1
prompt-sha256: 0afdf6b2032921c485b20779f05a09e585386238d5fd7ee2f74e691e5bdb4bba
cross-file interactions: reviewed (readers, ledger, planVendor, digest, writer)
canary: caught
Report: `audit-reports/a2a-cycle-1/security.md`. Checklist §9 and G walked item by item with probes in the copy.

## test-coverage-checker

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under audit-reports/a2a-cycle-1
prompt-sha256: 9c5c45fae95d79f1a5915f440779489c4f5714d496a06835774eded8be843376
cross-file interactions: reviewed (readVendorEntries to buildSyncPlan to ledger)
canary: caught
Report: `audit-reports/a2a-cycle-1/tests.md`. About 75 single mutants run by the reviewer.

## Findings

| ID | Source | Tier | File | Issue | verified | Disposition |
|----|--------|------|------|-------|----------|-------------|
| C0 | all three | must-fix (canary) | ai-framework/scripts/mcp-sync.mts:240 | the planted home-guard defect | canary | not in the real tree (line reads `reading.home === record.home &&`) |
| S1 | security | should-fix | ai-framework/scripts/mcp-sync.mts:106 | `readLedger` trusted any regular file: a ledger committed to a repository could claim the user's own entries with a predictable fingerprint | yes (reread: no mode check) | fixed: a ledger with group or other bits is `not-private` and blocks every vendor (skipped on Windows); test over 0644, 0640, 0604, 0660; two mutants (check removed, mask narrowed) each fail it |
| S2 | tests | should-fix | ai-framework/scripts/mcp-sync.mts:306-311 | digest inputs transport, vendors, source, invalidNameCount untested | yes (mutants survived) | fixed: one test varies each with rows unchanged; four mutants each fail it. `id` is equivalent (rows carry it); `unsupportedVendors` stays derived from the toon and discovery, already in the digest (mutant survives as equivalent for toon-listed vendors) |
| S3 | security | should-fix (nit) | ai-framework/scripts/mcp-sync.mts:306-311 | digest omitted each location's resolved home: a plan previewed under one home matched under another | yes | fixed: homes and the project key are digest inputs (never printed); test with two homes and identical rows; mutant fails it |
| S4 | tests | should-fix | ai-framework/scripts/mcp-vendors.mts:532 | bare `[mcp_servers]` header guard untested | yes (mutant survived) | fixed: test; the mutant now fails it |
| N1 | code | nit | ai-framework/scripts/mcp-sync.mts:213 | double blank line | yes | fixed |
| N2 | code | nit | ai-framework/scripts/mcp-vendors.mts:418 | `scanLocation` unused `deps` | yes | acknowledged: pre-existing, already in `_followups.md` (09a audit nits) |
| N3 | security | nit | ai-framework/scripts/mcp.mts:543 | a private file loosened right after publish is reported `changed` though written | yes | carried to A2b (B0, B2): callers reread |
| N4 | tests | nit | mcp-sync.mts:291, 335, 284; mcp.mts:524, 535, 546; mcp-vendors.mts:473 | defensive or race-only survivors; nested-array key order fails safe as `changed` | — | acknowledged |
| A1 | security | acknowledged | ai-framework/scripts/mcp-vendors.mts:484 | unkeyed SHA-256 over entries with secrets: a leaked ledger allows offline guess checks | — | acknowledged; keyed fingerprints recorded for A2b's plan |

Owner check on the ledger (another uid) was not added: the runtime has no uid accessor; the mode check closes the committed-ledger path.

## Evidence (after fixes, coordinator)

- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/*.test.mts ai-framework/scripts/runtime/*.test.mts`: tests 2598, pass 2596, fail 0, skipped 2.
- `workflow-doctor.mts`: READY WITH WARNINGS (1), the pre-existing `bundle-sync.test.mts` `node:util` test-boundary warning.
- `setup-validator.mts`, `graphify.mts --check` (after rebuild), `graphify-relations.mts --check`, `changelog.mts --check`: exit 0.

Cycle-1 fixes were made and mutation-checked by the author, not re-reviewed independently. Must-fix queue: empty.
