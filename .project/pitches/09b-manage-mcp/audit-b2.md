# Audit cycle 1 — 09b-manage-mcp track B2 (2026-12-08)

Scope: B2 C1–C3 (`connect`, `check` server filter, `readVendorConfigTexts`, the `/manage-mcp` skill and its vendor mirrors,
contract, 2.72.0). Orca bypassed (`orca=normal`); native subagents on scratch copies made by `review-bench prepare` (36 files each).
Planted defect in every copy: an empty variable treated as set (`deps.proc.env[name] === undefined`,
`ai-framework/scripts/mcp-connect.mts:116`), which fails one scratch test. All three reviewers reported it at that line as must-fix;
`canary-check` returned caught: true for each.

Dispatched: code (7, independent: yes) | security (8, independent: yes) | test (5, independent: yes) | ux (n/a, no UI) | eval (n/a, no AI-prompt scope) | i18n (n/a) | cross-pitch (author-run, 0 conflicts: pitch 10 plans after 09b)

## code-reviewer

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under audit-reports/b2-cycle-1
prompt-sha256: ee5f90f9a1e9966af200cdcf4b9bfe980453fe3a06316eb5c204071c1a183ae6
cross-file interactions: reviewed (connect reusing buildCheck, readRegistry and writeAccessJson; import cycle; readVendorConfigTexts versus the entry scan; skill commands versus usage)
canary: caught
Report: `audit-reports/b2-cycle-1/code.md`. Checklist used as context, not walked item by item (recorded as unverified in the report).

## security-reviewer

model: claude-opus-5-5 (deep; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under audit-reports/b2-cycle-1
prompt-sha256: 2d1f247515ed672ac562c8a68cb0d48f11b59109ee21fe1453d0d67ca7eeca93
cross-file interactions: reviewed (Codex TOML scan, access.json merge, probe side effects through the skill, argument parsing)
canary: caught
Report: `audit-reports/b2-cycle-1/security.md`. Checklist §9 walked with hostile fixtures (deep and huge JSON, multi-line TOML, symlinks).

## test-coverage-checker

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: yes (fresh native subagent on its own review copy; planted defect caught)
read-only: verified by review-bench guard check against a snapshot taken before the three launches; the only changes are the coordinator's report files under audit-reports/b2-cycle-1
prompt-sha256: 01a7899aea4a062d40e701025fa4c462a6f6b2ae61b7ef070899c350d5751a8a
cross-file interactions: reviewed (connect to check filter to access.json merge)
canary: caught
Report: `audit-reports/b2-cycle-1/tests.md`. Ten single mutants; four survivors.

## Findings

| ID | Source | Tier | File | Issue | verified | Disposition |
|----|--------|------|------|-------|----------|-------------|
| C0 | all three | must-fix (canary) | ai-framework/scripts/mcp-connect.mts:116 | the planted empty-variable defect | canary | not in the real tree (line reads `!deps.proc.env[name]`) |
| S1 | security | should-fix | ai-framework/scripts/mcp-connect.mts:75-106 | Codex line scan ignored multi-line strings and unclosed arrays: could print a config value or another server's text | yes (PoC) | fixed: `scanTomlEnvNames` in `mcp-vendors.mts` runs only on a file the TOML line check accepts, reads strict shapes from the server's own tables (quoted, dotted, inline keys), and any malformed, multi-line or over-64-line referenced value drops every name; PoC fixture and smuggle cases tested; mutants fail |
| S2 | security, code | should-fix | .claude/skills/manage-mcp/SKILL.md | skill ran `check`/`connect` unasked (Claude probe starts servers, may rewrite `~/.claude.json`); guardrail contradicted the unpreviewed access.json write | yes | fixed: skill asks before the first probe in a session, offers `--vendor`, names access.json as the one derived write; contract says the same |
| S3 | code | should-fix | ai-framework/scripts/mcp-connect.mts:120-131 | merge duplicated `mergedAccessData` | yes | fixed: shared `mergeAccessRows` with a keep predicate; both callers' tests green; mutant fails |
| T1 | tests | should-fix | ai-framework/scripts/mcp-connect.mts:31,86,152,166 | untested guards (no-rows write, nesting and count caps, line bound, `label()`) and no direct `buildCheck({ server })` test | yes (mutants) | fixed: tests added; 11 of 11 mutants killed |
| N1 | security, code | nit | ai-framework/scripts/mcp-connect.mts:24 | `${NAME:-default}` listed; lowercase names dropped silently | — | documented in the contract |
| N2 | security | nit | .claude/skills/manage-mcp/SKILL.md:85 | `--json` carries the fix id only | yes | fixed: skill prefers text output, else the fix table; never paraphrase |
| N3 | security | nit | ai-framework/scripts/mcp-connect.mts:189-197 | `--root --json` and repeated flags accepted | yes | fixed: usage error, exit 2; tested |
| N4 | code | nit | ai-framework/scripts/mcp-connect.mts:4 | docstring said "lacks" | yes | fixed: "unset or empty" |
| N5 | code | nit | ai-framework/scripts/mcp.mts:18 | import cycle `mcp.mts` <-> `mcp-connect.mts` | — | acknowledged: no top-level use; followup to move shared constants to a leaf module |
| N6 | security | nit | ai-framework/scripts/mcp-connect.mts:123-127 | a refused previous access.json is overwritten fresh | — | acknowledged: same as `check --vendor`, derived data; followup |

## Evidence (after fixes, coordinator)

- `node --experimental-strip-types --disable-warning=ExperimentalWarning --test ai-framework/scripts/*.test.mts ai-framework/scripts/runtime/*.test.mts`: tests 2732, pass 2730, fail 0, skipped 2.
- `setup-validator.mts`, `graphify.mts --check` (after rebuild), `graphify-relations.mts --check`, `changelog.mts --check`: exit 0.
- `.cursor/skills/manage-mcp/SKILL.md` byte-identical to the Claude file after the skill fix (`cmp`).

Verdict: PASS after fixes (cycle 1).
