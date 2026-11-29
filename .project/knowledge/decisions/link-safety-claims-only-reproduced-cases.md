---
id: link-safety-claims-only-reproduced-cases
type: decision
status: accepted
created: 2026-11-29
updated: 2026-11-29
tags: [security, filesystem, bundle-sync, doctor, trust-boundary]
related: [workflow-checks-treat-a-checked-project-as-data, sync-tools-refuse-symlinks-in-source-and-destination, a-static-json-import-prints-the-file-before-any-handler-runs, subprocess-revalidation-against-on-disk-code]
alternatives: [one-guarded-chokepoint-with-an-all-paths-link-sweep, ship-only-the-doctor-repair-fix]
source: fix-doctor-fix-follows-template-links
---

# Decision: the 2.64.1 link fix claims only reproduced cases

## Summary
2.64.1 fixes the link cases that were reproduced on 2.64.0. It does not claim that sync or the doctor is safe on a project that is not trusted.

## Decision
- Fixed: `doctor --fix` through linked templates; sync overwriting through a linked status file, copying through a linked source folder or
  `VERSION`, and renaming outside before refusing; the doctor printing a linked or broken JSON file, the two statically imported ones included.
- Sync is for trusted projects only: preview and apply run the **project's own** `skill-sync.mts` (verified on 2.64.0, with a trusted copy of sync).
- An upgrade has the fixes only when started with the new release's sync tool. A 2.64.0 project's own tool, and the `/bundle-sync` skill that
  calls it, do not.
- No new option, dependency or script; no change to which files sync or to conflict handling.

## Why not the alternatives
A broader guarantee was designed and red-teamed first. A parent check cannot limit the child script it runs; a Git checkout can run
configuration before any file check; the doctor reads indirectly; sync has late steps, so "all or nothing" was false; and a one-link-at-a-time
sweep misses new paths, other branches and discarded reads. The owner chose the narrow release and left the rest for `/cooldown`.

## Limits and open items
- **Sync can still write outside the project through a hard-linked project file** (reproduced on 2.64.0 and 2.64.1).
- Preview lists through a linked parent; a pipe can hang sync; sync JSON carries a failed child's raw error output.
- Some doctor results and crash traces carry system messages or the user's own full path, without file content.
- Behavior changes: refusals for linked or wrong-type sync paths; the doctor fails on linked, hard-linked or over-64 KiB templates.
- Not tested: Windows, Node 22.12 to 22.17, a first sync with `--base-ref`.
- Process: the owner raised the limits to 700 lines and 10 files during audit. The final code review was thin (it found little beyond its
  planted defect), and the deeper cross-file review ran before the last fixes.

## References
- `ai-framework/scripts/bundle-sync.mts`, `workflow-doctor.mts`, `skill-defaults.mts`, `skill-vendors.mts`
- Backlog: "For /cooldown: sync and doctor on untrusted projects" and "Left open by the 2.64.1 audit".
