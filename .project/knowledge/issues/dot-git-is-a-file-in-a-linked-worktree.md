---
id: dot-git-is-a-file-in-a-linked-worktree
type: issue
created: 2026-11-30
updated: 2026-11-30
confidence: high
tags: [git, worktree, sync, filesystem]
related: [sync-tools-refuse-symlinks-in-source-and-destination, fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds]
source: fix-sync-worktree-and-installed-tests
severity: medium
resolved: true
---

# Issue: a path under .git fails with ENOTDIR in a linked worktree

## Summary
`bundle-sync` stopped with `ENOTDIR` in a Git worktree, where `.git` is a file.

## Root Cause
It read `<root>/.git/hooks/post-commit` and treated only `ENOENT` as absent.

## Solution
That one advisory lookup also treats `ENOTDIR` as absent (2.65.0).

## Prevention
- To find Git's own folders, ask Git (`rev-parse --git-path`), as the hook installer does. A fixed `.git/...` path needs a real worktree test.
- Sync fixtures were ordinary checkouts only; include a linked worktree when a tool reads under `.git`.
