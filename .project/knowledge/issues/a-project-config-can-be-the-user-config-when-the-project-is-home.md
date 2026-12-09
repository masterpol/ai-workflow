---
id: a-project-config-can-be-the-user-config-when-the-project-is-home
type: issue
created: 2026-12-08
updated: 2026-12-08
tags: [security, mcp, scope, file-identity, workflow-tooling]
related: [a-machine-local-ownership-file-proves-its-writer-by-mode, a-gate-must-not-trust-its-own-author]
source: 09b-manage-mcp track A2b audit (2026-12-08)
confidence: medium
---

# Issue: a project config can be the user config when the project is the home folder

## Summary

09b's `sync --apply` asks for `--confirm-user-scope` before touching a machine-wide config, and treated every project-scope
target as project-local. Cursor's project file is `<project>/.cursor/mcp.json` and its user file is `~/.cursor/mcp.json`: with
the project opened at the home folder they are one file. The security reviewer's PoC removed entries from the machine-wide file
as "project" scope with no confirmation. The preview even showed the same entry as both `adopt` (user) and `remove` (project).

## Fix

Decide scope by file identity, not by label: a project-scope target whose config resolves (realpath, then device and inode) to
one of the vendor's user-scope locations is user scope (`isUserWide` in `mcp-sync.mts`).

## Lesson

Any rule keyed on "project vs user" paths must check whether the two paths are the same file. Labels come from where a path was
found, not from what it is.
