---
id: a-git-listing-can-miss-tracked-files-so-it-cannot-prove-a-file-untracked
type: issue
created: 2026-11-28
updated: 2026-11-28
confidence: high
tags: [git, ls-files, security, workspace-report, labels, filesystem]
related: [workspace-report-reads-and-never-acts, hardening-a-shared-reader-made-its-writer-destructive]
source: workspace-local-data
severity: high
resolved: true
---

# Issue: "not in the Git listing" does not mean "untracked"

## Symptoms
Tracked files got a "can be made again" label (reproduced) when the index spelled a parent folder in another letter case on a
case-insensitive disk, when the folder was its own repository, and when a parent was a gitlink. A reviewer also reported Unicode case
folding on APFS (not rerun).

## Root Cause
`git ls-files -- <folder>` matches case-sensitively and does not look inside another repository. The label required "tracked is false", which
was really "not found".

## Solution
The positive label was removed (2.64.0). A missed tracked file now only yields another cautious note.

## Prevention
Let a Git listing add caution, never remove it. A label that invites deletion needs proof the listing cannot give.
