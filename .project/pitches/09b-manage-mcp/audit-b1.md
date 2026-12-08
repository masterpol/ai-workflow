# Audit cycle 1 — 09b-manage-mcp track B1 (2026-12-08)

Scope: B1 S1–S5 (bounded HTTPS GET, registry client with `find` and `inspect`, shared guarded JSON entry editor, `install`,
contract, 2.71.0). Orca bypassed (`orca=normal`); native subagents on scratch copies made by `review-bench prepare` (34 files each).
Planted defect in every copy: the vendor `exists` refusal disabled (`reading.entries.has(id.toUpperCase())`,
`ai-framework/scripts/mcp-install.mts:203`), which fails one scratch test. All three reviewers reported it at that line as must-fix;
`canary-check` returned caught: true for each.

Dispatched: code (8, independent: yes) | security (7, independent: yes) | test (10, independent: yes) | ux (n/a, no UI) | eval (n/a, no AI-prompt scope) | i18n (n/a) | cross-pitch (author-run, 0 conflicts: pitch 10 plans after 09b)

## code-reviewer

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under audit-reports/b1-cycle-1
prompt-sha256: 57a586729b63afd681bf92babdf87396c03016b9440a5d177617ac20ed38b0aa
cross-file interactions: reviewed (install with registry projection, JSON editor, ledger and lock; duplicated user-wide check; copied grammars; promise-returning main)
canary: caught
Report: `audit-reports/b1-cycle-1/code.md`. Checklist (coding standards and boundaries) walked item by item.

## security-reviewer

model: claude-opus-5-5 (deep; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under audit-reports/b1-cycle-1
prompt-sha256: eba7fd40b0e58fcf76909af968890c9c3497ba253356374ebba5b09e7d31273d
cross-file interactions: reviewed (registry client, projection, install, CLI argv, JSON adder, ledger, digest)
canary: caught
Report: `audit-reports/b1-cycle-1/security.md`. Checklist §9 walked with PoCs (injected fetch, stub CLIs, temp homes).

## test-coverage-checker

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under audit-reports/b1-cycle-1
prompt-sha256: 97e02372880041530e4594d3c053fbab3d3ac202b8e558a9de5212985fdd6677
cross-file interactions: reviewed (registry to install to vendor writes to ledger)
canary: caught
Report: `audit-reports/b1-cycle-1/tests.md`. About 146 single mutants across install, registry, JSON editor and makeHttpsGet.

## Findings

| ID | Source | Tier | File | Issue | verified | Disposition |
|----|--------|------|------|-------|----------|-------------|
| C0 | all three | must-fix (canary) | ai-framework/scripts/mcp-install.mts:203 | the planted `exists` defect | canary | not in the real tree (line reads `reading.entries.has(id)`) |
| S1 | security, code | should-fix | ai-framework/scripts/mcp-install.mts:244-317 | non-zero CLI status ignored; the reread could own an entry it did not write | yes (PoC) | fixed: `cli-failed` never recorded; id re-confirmed absent before each write; JSON vendors need the reread fingerprint to equal the written entry (`entry-differs`), CLI vendors absent-before, status 0, present-after; mutants fail |
| S2 | security | should-fix | ai-framework/scripts/mcp-registry.mts:26 | npm accepted `1.2`, `1.2.3.4`, `1.2.3a1` (range or dist-tag resolution) | yes (PoC) | fixed: strict semver for npm (`NPM_VERSION`), PEP 440 for PyPI only; `getServer` refuses another version than asked; mutants fail |
| S3 | security, code | should-fix | ai-framework/scripts/mcp-registry.mts:39,110 | env names that redirect the package manager or runtime (`NPM_CONFIG_*`, `UV_*`, `NODE_OPTIONS`, `PATH`, `LD_*`) were writable | yes (PoC) | fixed: case-insensitive deny-list (required → `need-invalid`, optional dropped); preview marks a referenced variable `already set` (name only, outside the digest); mutants fail |
| S4 | code | should-fix | ai-framework/scripts/mcp-install.mts:134-148 | user-file check duplicated with different logic | yes | fixed: shared `isUserConfigFile` in `mcp-sync.mts` (dev:ino, else nearest existing ancestor); test; mutants fail |
| S5 | code | should-fix | ai-framework/scripts/mcp-install.mts:302-316 | toon line kept when no vendor was added, silently | yes | fixed: output says so (`toonKept`); ordering documented |
| T1 | tests | should-fix | mcp-install.mts, mcp-json-entry.mts | untested guards (write failures, overflow, signal, cap, id, vendors, toon, optional env, digest terms, spawn options, publish rechecks, directory creation) | yes (mutants) | fixed: 11 tests added; 28 of 30 mutants killed, 2 equivalent (`hasOwn` after the scan refuses non-objects; `close` handler shadowed by `error`) |
| N1 | security | nit | ai-framework/scripts/mcp-registry.mts:180-189 | remote URLs to loopback or link-local hosts installable | — | acknowledged: the MCP client connects, not this tool; followup |
| N2 | security | nit | ai-framework/scripts/mcp-install.mts:93,105 | ambient secret names forward existing values | — | mitigated: `already set` mark in the preview |
| N3 | code | nit | ai-framework/scripts/mcp-registry.mts:227 | content type unchecked | — | acknowledged: JSON parse and shape checks refuse anything else |
| N4 | code | nit | ai-framework/scripts/mcp-registry.mts:36 | stacked comment | yes | fixed |

## Evidence (after fixes, coordinator)

- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/*.test.mts ai-framework/scripts/runtime/*.test.mts`: tests 2718, pass 2716, fail 0, skipped 2.
- `setup-validator.mts`, `graphify.mts --check` (after rebuild), `graphify-relations.mts --check`, `changelog.mts --check`: exit 0.
- `workflow-doctor.mts`: READY WITH WARNINGS (1), the pre-existing `bundle-sync.test.mts` `node:util` test-boundary warning.
