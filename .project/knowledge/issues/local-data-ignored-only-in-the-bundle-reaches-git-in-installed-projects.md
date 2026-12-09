---
id: local-data-ignored-only-in-the-bundle-reaches-git-in-installed-projects
type: issue
created: 2026-12-09
updated: 2026-12-09
tags: [gitignore, instance-data, bundle-sync, workflow-doctor, mcp, workflow-tooling]
related: [local-eval-data-is-gitignored, a-literal-gitignore-check-must-follow-gits-line-rules, a-machine-local-ownership-file-proves-its-writer-by-mode, the-toon-mcp-list-is-the-control-for-every-vendor]
source: fix-mcp-data-gitignore (2.73.1)
severity: medium
resolved: true
---

# Issue: local data ignored only in the bundle's `.gitignore` reaches Git in installed projects

## Summary
Pitches 09a and 09b added `.project/mcp/access.json`, `managed.json` and `journal.json` to this bundle's own `.gitignore` only.
`bundle-sync` never edits a project's `.gitignore`, `SETUP.md` did not list the files, and no doctor check required them, so an
installed project that synced could commit them. A committed `managed.json` clones without its 0600 mode and is then refused as
not-private, which blocks every vendor ([[a-machine-local-ownership-file-proves-its-writer-by-mode]]).

## Root cause
The step in [[local-eval-data-is-gitignored]] ("a new local-instance path under `.project/`: extend `.gitignore` **and** the
doctor's required list in the same change") was skipped. The bundle's own tree hid the gap: its `.gitignore` had the lines, so every
check here passed.

## Fix (2.73.1)
- Doctor check `.gitignore (MCP data)` fails when any of the three files has no literal ignore rule; the paths come from the
  writers' own constants (`ACCESS_PATH`, `LEDGER_PATH`, `JOURNAL_PATH`), so the list cannot drift. A missing `.gitignore` fails.
- `missingFileIgnoreRules` is file-aware (the skill matcher treats every line as a folder, so a file rule never matched), linear (a
  backtracking trailing-space regex took 673 ms on 40,000 spaces), and negation-aware: per file, a covering line counts only after the
  last negation that could re-include it. A blanket "after the last `!`" rule failed ordinary files with unrelated negations
  (`!.env.example`). Compared with `git check-ignore` on 33 contents: 0 false passes ([[a-literal-gitignore-check-must-follow-gits-line-rules]]).
- `SETUP.md` step 2 lists the paths; test fixtures that model an installed project add the lines as the upgrade note says.

## Prevention
- When a script starts writing a new Git-ignored file under `.project/`, add the doctor's required rule in the same change and test
  it against a project whose `.gitignore` lacks the line, not against this checkout.
- Shipping such a check makes every existing install fail until it adds the lines: say so in the changelog upgrade note.
- Limits: only the root `.gitignore` is read (a nested one can re-include a file); `missingSkillIgnoreRules` still has the
  quadratic trim and no negation handling (followup).
