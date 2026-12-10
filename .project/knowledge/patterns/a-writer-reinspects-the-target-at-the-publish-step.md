---
id: a-writer-reinspects-the-target-at-the-publish-step
type: pattern
created: 2026-10-19
updated: 2026-12-10
tags: [security, toctou, file-writes, workflow-tooling]
related: [an-ownership-marker-restore-overwrote-a-concurrent-runs-record, a-vendor-status-command-is-not-a-read-only-probe, a-literal-gitignore-check-must-follow-gits-line-rules, hardening-a-shared-reader-made-its-writer-destructive, sync-tools-refuse-symlinks-in-source-and-destination, a-gate-must-not-trust-its-own-author, backtracking-regex-over-untrusted-text-is-quadratic]
source: toon-machine-data
confidence: medium
---

# Pattern: a writer re-inspects the target at the publish step, and cleans up only what it wrote

## Summary

A data writer that checked the path, wrote a temp file, then renamed it could be raced at three points: a file created in the last instant was replaced, an existing target edited in place was overwritten, and a directory swapped for a symlink moved the write outside the root. A converter's cleanup then deleted another writer's file by path.

## Do

- Re-run the full no-follow inspection immediately before publishing and compare identity (dev, ino) plus size and mtime for an existing target.
- Publish a new file with a hard link (it fails if anything appeared) instead of rename; use rename only to replace a file that was just verified.
- Return the inode that was published. Cleanup and deletion check that inode first and leave anything else alone.
- Judge the bytes that will be on disk, not the in-memory string, and continue or refuse on short writes.
- Prove each guard with an injected-hook test (a hook on `fsync`, `link` or `open` that changes the world), then remove the guard to see the test fail.

## Applied again: token-time-report (2026-10-21)

An injected staging-directory substitution after successful hard-link publication redirected the subsequent cleanup unlink outside the project. The report publisher now pins and verifies the stage chain before every filesystem call, checks staged bytes and records successful publication before fallible cleanup. The same outside-file fixture is preserved after the fix. This reinforces per-operation checking for cleanup as well as publication; a one-time stage check is insufficient. The unavoidable OS check-to-syscall race remains explicit. Confidence increases to medium.

## A limit to remember (2026-11-28, greenfield-kickoff)

These checks protect one write call. They do not let a caller say "replace only the version I showed earlier": the writer's baseline is taken
inside the call, so a comparison made before it can be stale. See [[greenfield-kickoff-ships-without-a-saved-draft]].

## Applied again: the skill transaction (2026-12-08, 07-archify-local-library)

`skill-registry.mts` `transact` compared each destination before staging, then renamed without a recheck; three audit cycles found
the same gaps this pattern names, once pitch 07 made it write a user-edited file (`.gitignore`). Two additions for a multi-file
transaction: an error raised before a destination is touched must be marked so rollback skips that destination (otherwise the
other writer's bytes block rollback of every earlier write), and the journal should list only operations that may have started.
Rollback is a writer too: each restore rechecks the state its preflight saw. Remaining limits are in `_followups.md`.

## Applied again: the MCP access.json writer (2026-12-08, 09a-mcp-access-check)

Three audit cycles on a small single-file writer each found one more gap, in this order: a symlinked ancestor; no recheck of the
writer's own temp file; an in-place edit (same inode) passing an identity-only comparison; an unpinned project root; a no-hard-link
fallback that looked up the destination before its other rechecks. The checklist that closed them: pin every directory from the
project root down; compare a "version" (device, inode, size, mtime), not identity alone; record the temp file's stat right after
writing and require that version at publish; look up the destination last, right before rename. Limit: an edit within one
file-system time tick with the same size is invisible to stat.

## Applied again: the toon `integrations.mcp` block writer (2026-12-08, 09b-manage-mcp track A1)

Two audit cycles added three items to the checklist. Record the temp file's identity (device, inode) right after `open`, before
any write: a write that fails half way otherwise leaves a temp file the writer cannot prove it made; if even that `fstat` fails,
remove only an empty single-link regular file. Clean up only when the file under the temp name is still the one created and, once
written, still holds what was written. Copy the destination's permission bits to the temp file, and compare the mode at the
publish recheck as well, or a `chmod` made during the write is undone. See [[edit-one-block-of-an-owner-edited-file]].

## Applied again: the shared report writer (2026-12-10, 13-archify-local-reports)

`archify-draft.mts` `writeOwned` became the one owned-write for three report writers. The ownership marker is now written
before the data, as a two-hash record (`new`, then `old`) that is collapsed after the publish. Audit added one item: a sidecar
record is a writer too, so its publish is a compare-and-swap on what this call read. A restore must not put back a stale
record over another run's (see [[an-ownership-marker-restore-overwrote-a-concurrent-runs-record]]). Without a receipt to fall
back on, a foreign record is refused up front, naming that record, instead of letting the data publish and then refusing every
later run.
