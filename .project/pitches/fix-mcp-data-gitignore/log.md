# Log: fix-mcp-data-gitignore

## Triage (2026-12-08)

- Symptom: in an installed project that updates through `bundle-sync`, `.project/mcp/access.json`, `managed.json` and
  `journal.json` are not Git-ignored. After `mcp.mts check`, `sync` or `install` they show as untracked and can be committed;
  a committed `managed.json` clones without 0600 and is then refused as not-private, which blocks every vendor.
- Root cause: 09a and 09b added the three local-data files to the bundle's own `.gitignore` only. `bundle-sync` never edits a
  project's `.gitignore`, `SETUP.md` step 2's minimum list omits them, and no doctor check requires them, against
  `patterns/local-eval-data-is-gitignored` ("a new local-instance directory under `.project/`: extend `.gitignore` and the doctor's
  required-patterns list in the same change").
- Planned fix: a doctor check `.gitignore (MCP data)` that fails when a literal rule for any of the three files is missing (Git's
  line rules via `missingSkillIgnoreRules`), with the lines to add and the `git rm --cached` note; add the three paths to
  `SETUP.md` step 2. Regression test first.

## Build (2026-12-08)

- Regression tests first (3 failed before the fix). `missingSkillIgnoreRules` treats every line as a folder, so a file rule never
  matched; a file-aware `missingFileIgnoreRules` was added. A missing `.gitignore` fails (not info, unlike the eval check). Fixtures
  in `orca-preflight.test.mts`, `installed-upgrade.test.mts` and `runtime/upgrade.test.mts` model the post-sync ignore merge.

## Audit cycle 1 (2026-12-09)

- Fixed from security and test findings: negations (a covering line counts only after the last negation that could re-include
  the file), linear trailing-space trim, tests for trailing spaces, sibling prefixes and a symlinked `.gitignore`. A first,
  blanket "after the last `!`" rule failed the bundle's own `.gitignore` and was narrowed. Nested `.gitignore` files are a
  documented limit. Record: `audit.md`.
