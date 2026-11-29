---
id: project-state-detection-asks-when-it-cannot-be-sure
type: decision
status: accepted
created: 2026-11-28
updated: 2026-11-28
tags: [setup, detection, greenfield, install, fail-closed]
related: [check-a-project-before-an-install-writes-into-it, fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds, kickoff-recovery-is-offered-only-for-missing-files-before-code-or-shaping]
alternatives: [move-the-bundle-source-folder-out, one-install-route-only, never-exclude-by-base-name]
source: greenfield-kickoff
---

# Decision: setup detects the project state and asks when it cannot be sure

## Summary
`project-state.mts` reports `empty`, `existing`, `unclear` or `resume` (2.60.0, 2.61.0). It reads names and metadata, runs no Git, shell or
project program, and never reports `empty` from an incomplete scan. Its output is data for the setup instructions.

## Rules and owner choices
- A saved `.project/kickoff/draft.toon` gives `resume` before any scan, so that result says nothing about application code.
- Bundle files are excluded by path from a committed list (`ai-framework/templates/shipped-files.txt`), checked against Git by a test and
  regenerated whenever a bundle file is added or removed. `.git/` and `.opencode/node_modules/` are skipped; some locally created OpenCode
  files are excluded by exact path. **Owner exception to "never by base name":** `.DS_Store`, `Thumbs.db`, `desktop.ini`, regular files only.
- Anything unreadable, linked, unrecognised in a harness folder or over the scan budget gives `unclear`.
- Only root starter files (README, LICENSE or LICENCE, bare, `.md` or `.txt`, and `.gitignore`, any letter case) give `unclear` and are listed.
- **Check before copying** (replaced "move the source folder out" after a spike): on the folder-in-project route the check runs from the
  bundle's folder and skips it only if it is a direct child, the running copy and carries the bundle's title. A source path holding a quote,
  backslash, `$` or backtick is never put in a command. **Both install routes stay:** copy-to-root reports `unclear` and asks.
- Run only on a first-time setup. `unclear` asks New or Existing and records the choice with file names in an indented code block, never
  overwriting `status.md`.
- The detector may restart itself under the runner the bundle's config selects (owner accepted; narrows "spawns no process").

## Limits
- An installed JavaScript project passes the 4,096-entry budget and reports `unclear` (left as is by the owner).
- Setup for an existing project is not unchanged: copy-to-root asks one extra question.
- Never run live by the owner on either route; `check-before-copy` was only partly observed. Windows quoting and the 64 KiB marker limit are
  untested. A clean installer (`starter-install`) is not built.
- Part A first shipped with a Bun preload security high by owner override; closed for workflow-started Bun in 2.62.0.

## References
- `ai-framework/scripts/project-state.mts` and its test; Step 0 of `SETUP.md` and of `.claude/skills/setup/SKILL.md`
