# Audit cycle 1 — fix-mcp-data-gitignore (2026-12-09)

Scope: 2.73.1, doctor check `.gitignore (MCP data)` (`missingFileIgnoreRules`, `checkMcpGitignore`), its tests, the three test
fixtures, `SETUP.md` step 2 and `ai-framework/docs/workflow-doctor.md`. Orca bypassed for this audit by the owner (`orca=normal`;
the terminal was bound to an unrelated 09a run). Scratch copies made by `review-bench prepare` (457 files each), scratch test
`workflow-doctor.test.mts` filtered to the MCP data tests. Planted defect in every copy: the folder-line branch compared
`file.startsWith(line.slice(0, -1))` (`ai-framework/scripts/workflow-doctor.mts:44`), which fails one scratch test.

Dispatched: code (3, independent: no) | security (7, independent: yes) | test (3, independent: no) | ux (n/a, no UI) | eval (n/a, no AI-prompt scope) | i18n (n/a) | cross-pitch (author-run, 0: 06 is shaped only and names none of these files)
Independence: code and test reviewers described the planted defect exactly but cited line 25 (an import line in their copies) instead of 44; `canary-check` returned caught: false for both, so they are recorded `no`. The citation mismatch is a measurement-over-assertion case for `/cooldown`.

## code-reviewer

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: no (canary described exactly, cited at line 25 instead of 44; canary-check false)
read-only: verified by review-bench guard check against a snapshot taken before the three launches (clean, head and status unchanged)
prompt-sha256: 5221d3270385f8776359909fc63d93fda33745be8e40a90cbe4bc52e905b88ea
cross-file interactions: reviewed (doctor matcher versus `missingSkillIgnoreRules`, path constants from `mcp.mts` and `mcp-sync.mts`, fixtures)
canary: missed (tool: false; described at the wrong line)
Checklist `coding-standards.md` and `boundaries.md` walked item by item.

## security-reviewer

model: claude-opus-5-5 (deep; explicit override on the dispatch)
independent: yes (fresh native subagent on its own copy; planted defect cited at line 44)
read-only: verified by review-bench guard check against a snapshot taken before the three launches (clean); the reviewer reported briefly creating a probe folder in the session scratchpad outside its copy and moving it in, never in the repository
prompt-sha256: 48b28272c813516beb8bccf9918e85c906d060a75e4f365f4190c11c9c4e56fc
cross-file interactions: reviewed (path constants, `SETUP.md`, doc, three test fixtures, shared `snapshot` reader)
canary: caught
Checklist `security.md` section 9 and checklist G walked item by item; matcher compared with `git check-ignore` (28 cases).

## test-coverage-checker

model: claude-sonnet-5-5 (standard; explicit override on the dispatch)
independent: no (canary described exactly, cited at line 25 instead of 44; canary-check false)
read-only: verified by review-bench guard check against a snapshot taken before the three launches (clean)
prompt-sha256: eed681d251bd31e0b653d950b52b63d75e65f26f047c26a2cfe92e9c3b6dd907
cross-file interactions: reviewed (fixtures in `orca-preflight.test.mts`, `installed-upgrade.test.mts`, `runtime/upgrade.test.mts`; not run)
canary: missed (tool: false; described at the wrong line)
Checklist `testing.md` walked item by item; 12 mutants (7 killed, 2 survived, 3 equivalent).

## Findings

| ID | Source | Tier | File | Issue | verified | Disposition |
|----|--------|------|------|-------|----------|-------------|
| C0 | all three | must-fix (canary) | ai-framework/scripts/workflow-doctor.mts:44 | planted folder-prefix defect | canary | not in the real tree (`file.startsWith(line)`); sibling prefixes `.project/m/`, `.proj/`, `./`, `//` give 3 missing on the real code |
| S1 | security | should-fix | ai-framework/scripts/workflow-doctor.mts:41-44 | a later negation (`!.project/mcp/access.json`) re-includes a file while the check passes | yes (real code returned no missing files) | fixed: per file, covering lines count only after the last negation that could re-include it (glob or backslash negation, or a literal naming the file, a parent or one of their names); a blanket "after the last `!`" first try failed the bundle's own `.gitignore` (unrelated `!.env.example`) and was replaced |
| S2 | security | should-fix | ai-framework/scripts/workflow-doctor.mts:41 | quadratic trailing-space regex on an untrusted `.gitignore` | yes (40,000 spaces: 673 ms) | fixed: linear loop (40,000 spaces: 0 ms; test with 200,000 spaces under 1 s) |
| S3 | tests | should-fix | ai-framework/scripts/workflow-doctor.mts:41 | trailing-space strip had no test | yes (mutant survived) | fixed: row "unescaped trailing spaces are stripped" |
| S4 | tests | should-fix | ai-framework/scripts/workflow-doctor.mts:1068-1071 | symlinked `.gitignore` had no test | yes (mutant survived) | fixed: symlink test; the catch mutant now fails it |
| T1 | tests, security | should-fix | ai-framework/scripts/workflow-doctor.test.mts:716 | sibling-prefix rows missing | yes | fixed: `.project/m/`, `.proj/`, `.project/mcp/access/`, `./`, `//` rows |
| A1 | code | acknowledged | ai-framework/scripts/skill-vendors.mts:127-133 | line-cleaning duplicated with the skill matcher | yes | followup; same quadratic regex there (pre-existing) |
| A2 | security | acknowledged | ai-framework/scripts/workflow-doctor.mts:1059 | nested `.gitignore` files are not read | yes (git check-ignore -v) | documented in `workflow-doctor.md` |
| A3 | security | acknowledged | ai-framework/scripts/skill-registry.mts:92-104 | lstat/read race in the shared `snapshot` helper | — | pre-existing |
| A4 | security | acknowledged | ai-framework/scripts/workflow-doctor.mts:1001 | eval-data check follows a symlinked `.gitignore` | — | pre-existing |
| A5 | security | acknowledged | ai-framework/scripts/workflow-doctor.mts:1069 | failure text always names a symlink | — | fails closed; wording kept |

## Evidence (after fixes, coordinator)

- MCP data tests: 5 pass, 0 fail. Mutants of the matcher: 7 of 7 fail a test (glob or backslash negation, segment name, path or parent,
  negation index, covering-after-negation, trailing-space loop, empty pattern); the MCP check's catch branch mutant fails the symlink test.
- Matcher against `git -c core.excludesFile=/dev/null check-ignore`: 33 `.gitignore` contents, 99 file pairs, 0 false passes.
- Whole suite (scripts, runtime, hooks): tests 3104, pass 3102, fail 0, skipped 2. `setup-validator`, `changelog --check`,
  `graphify-relations --check` exit 0; doctor PASS on this checkout's `.gitignore`, 1 pre-existing warning.

Verdict: PASS after fixes (cycle 1). Fixes were mutation-checked and compared with Git by the coordinator, not re-reviewed independently.
