# Audit cycle 1 — 10-mcp-aware-routing (2026-12-08)

Scope: S1–S6 (MCP access read and pool filter, ledger fields, failure report, exclusion, coordinator fallback, CLI, docs, 2.73.0).
Orca bypassed for the audit (native subagents; this session is not an Orca terminal). Scratch copies made by `review-bench prepare`
(113 files each). Planted defect in every copy: the `mcp-unavailable` shape accepted a non-empty `filesModified`
(`ai-framework/scripts/orca-dispatch.mts:672`), which fails one scratch test. All three reviewers reported that defect as must-fix;
`canary-check` returned caught: true for code and security, and caught: false for tests, whose report cites lines 677-678 for the
same condition (line drift in its copy after its mutation sweep); recorded as caught by description, not by the tool.

Dispatched: code (9, independent: yes) | security (9, independent: yes) | test (7, independent: no: canary not confirmed by the tool) | ux (n/a, no UI) | eval (n/a, no AI-prompt scope: the brief line is a fixed string pinned by a test) | i18n (n/a) | cross-pitch (author-run, 0 conflicts: 09b shipped; 06 only shaped)

## code-reviewer

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under audit-reports/cycle-1
prompt-sha256: 08dab9d714fd7271d1dd59704edc3eb41f37909fb25004d0012b8b14fa98aa19
cross-file interactions: reviewed (holds versus ownsTask, loadOf versus reserve capacity, coordinator attempt lifecycle across dispatch, ledger and CLI, duplicated needs validation)
canary: caught
Report: `audit-reports/cycle-1/code.md`. Checklist (coding standards and boundaries) walked item by item.

## security-reviewer

model: claude-opus-5-5 (deep; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under audit-reports/cycle-1
prompt-sha256: 2f5d6187c839611dc776c8eca2012a4c1a76ed63b710dfc0a436850bc3b7438f
cross-file interactions: reviewed (routing gate, owner and resume, worker reports to exclusions, coordinator attempt, ledger invariants)
canary: caught
Report: `audit-reports/cycle-1/security.md`. Probes A–F with fake Orca runners and temp roots.

## test-coverage-checker

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: no (fresh native subagent on its own review copy, but canary-check did not confirm the planted defect: the report cites lines 677-678)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under audit-reports/cycle-1
prompt-sha256: 7d2d9d99f39055f5b893ce97c94bc347f25eb400723afbdce9e39eff16f8526e
cross-file interactions: reviewed (dispatch to ledger to CLI)
canary: missed (tool: false; the report names the defect at lines 677-678 against planted 672)
Report: `audit-reports/cycle-1/tests.md`. 75 mutants; 26 re-verified; 41 unverified (see report).

## Findings

| ID | Source | Tier | File | Issue | verified | Disposition |
|----|--------|------|------|-------|----------|-------------|
| C0 | all three | must-fix (canary) | ai-framework/scripts/orca-dispatch.mts:672 | the planted non-empty `filesModified` defect | canary | not in the real tree (`payload.filesModified.length === 0`, now line 704) |
| M1 | security | must-fix | ai-framework/scripts/orca-dispatch.mts:300-302,423-424 | a settled worker attempt counted as owner, then reserve claimed anew: a `needs` scope launched to an unproven vendor | yes (PoC, reproduced as a test first) | fixed: for `needs` only `ownsTask` is an owner; never claim over an unqualified owner; filtered pool or fallback applies; mutants fail |
| S1 | security, code | should-fix | ai-framework/scripts/orca-dispatch.mts:301,592 | settled coordinator attempt reported as running; task stuck; named vendor could relaunch finished work | yes (probe) | fixed: running only while claimed; `task-already-settled` and `attempt-already-finished` with truthful text; named-vendor case tested |
| S2 | security | should-fix | ai-framework/scripts/orca-dispatch.mts:671 | `unavailableServers` not tied to the attempt's needs (any worker could exclude its vendor for any server) | yes (PoC) | fixed: `needs` stored on the claim; subset required in dispatch and ledger |
| S3 | code, security | should-fix | ai-framework/scripts/orca-run.mts:376-380 | `prepareOpencode` kills `opencode serve` before the access gate | yes (test) | fixed: skipped for `needs` dispatches |
| S4 | code | should-fix | ai-framework/scripts/orca-dispatch.mts:173-187 | own `holds`/`live` instead of ledger predicates; stale comment | yes | fixed: derived from `ownsTask`/`isLiveAttempt`; pinned over every state |
| S5 | code | should-fix | orca-dispatch.mts:114, orca-ledger.mts:109, orca-run.mts:262 | `needs` validation written three times | yes | fixed: one `validServerIds` in `orca-ledger.mts` |
| S6 | code | should-fix | ai-framework/scripts/orca-dispatch.mts | function and file size without a recorded exception | yes | partly fixed (`accessPass`, `noWorkerQualifies` extracted); exception recorded in deviations.md; followup |
| T1 | tests | should-fix | ai-framework/scripts/orca-dispatch.mts:237-262 | surviving mutants (declared state, prototype names, missing homes entry) and a looping H1 test that masks cases | yes (mutants) | fixed: tests added; H1 split into 13 subtests; 24 of 25 mutants killed, 1 equivalent (`ACCESS_VENDOR` hasOwn) |
| N1 | security, code | nit | ai-framework/scripts/orca-dispatch.mts:437 | `basis: worker-proof` for an unqualified owner; stale evidence across passes | yes | fixed |
| N2 | security | nit | ai-framework/scripts/orca-dispatch.mts:407 | caller's vendor echoed before validation | yes | fixed |
| N3 | security | nit | ai-framework/scripts/orca-dispatch.mts:245 | home proof is the variable name, not its value | — | known limit (schema frozen), deviations.md |
| N4 | code | nit | ai-framework/scripts/orca-dispatch.mts:416 | coordinator qualification trusts the caller's coordinator string | — | known limit, deviations.md |
| N5 | security, code | nit | ai-framework/scripts/orca-dispatch.mts:404 | exclusion compares claim time | — | documented (S2 deviation) |
| N6 | tests | nit | ai-framework/scripts/orca-ledger.mts:417 | redundant patch shape check | yes | kept and pinned to `invalid` |

## Evidence (after fixes, coordinator)

- Whole suite (scripts, runtime, hooks): tests 3080, pass 3078, fail 0, skipped 2 (one earlier run showed one failure that two reruns did not reproduce; recorded in deviations.md).
- `git diff --quiet 5ccd4a1 -- ai-framework/scripts/mcp.mts ai-framework/scripts/mcp-vendors.mts ai-framework/scripts/runtime/config.mts`: exit 0.
- Validators rerun at ship.

Verdict: PASS after fixes (cycle 1). Fixes were mutation-checked by the fixer and rerun by the coordinator, not re-reviewed independently.
