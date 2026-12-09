# Shipped: fix-mcp-data-gitignore (2.73.1)

## Summary
Installed projects could commit `.project/mcp/access.json`, `managed.json` and `journal.json`: 09a and 09b ignored them only in the
bundle's own `.gitignore`, and `bundle-sync` never edits a project's `.gitignore`. A new doctor check, `.gitignore (MCP data)`, fails
until each file has a literal ignore rule (a `.project/mcp/` line covers all three) with no later negation that could re-include it;
a missing or symlinked `.gitignore` fails too. `SETUP.md` step 2 lists the paths.

## Reconciliation
| Planned (`log.md` triage) | Shipped |
|---|---|
| Regression test first | 3 tests failed before the fix |
| Doctor check reusing `missingSkillIgnoreRules` | New file-aware `missingFileIgnoreRules` (the skill matcher treats every line as a folder); paths from the writers' constants |
| `SETUP.md` step 2 | As planned, plus the note that sync never edits `.gitignore` |
| (audit cycle 1) | Negation-aware per file; linear trailing-space trim; tests for trailing spaces, near-miss folders, negations, symlink and speed; nested `.gitignore` documented as a limit |
| (not planned) | Fixtures in `orca-preflight.test.mts`, `installed-upgrade.test.mts`, `runtime/upgrade.test.mts` add the lines, as the upgrade note says |

Owner decision at triage: a missing rule fails in every project (consistent with the eval-data check).

## Evidence
`log.md`, `audit.md`. Final verify: no build, typecheck, lint or i18n command exists; whole suite 3,102 of 3,104 pass, 2 skipped,
0 fail; `setup-validator`, `changelog --check`, `graphify-relations --check` exit 0; doctor PASS on this checkout with 1
pre-existing warning; matcher compared with `git check-ignore` on 33 contents (99 pairs), 0 false passes; 8 of 8 mutants killed.
`git diff` checked: no secret files or debug output. About 110 changed lines in code and tests.

## Limits
- Upgrade note: every installed project fails the new check until it adds the lines.
- Only the root `.gitignore` is read; negations are not interpreted, only treated conservatively.
- Audit fixes were mutation-checked and compared with Git by the coordinator, not re-reviewed independently; two of three reviewers
  cited the planted defect at the wrong line (`independent: no`).

## Followups
`_followups.md`, "From the fix-mcp-data-gitignore audit". Knowledge:
`issues/local-data-ignored-only-in-the-bundle-reaches-git-in-installed-projects`.
