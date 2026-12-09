---
id: a-machine-local-ownership-file-proves-its-writer-by-mode
type: pattern
created: 2026-12-08
updated: 2026-12-08
tags: [security, ownership, file-reads, mcp, workflow-tooling]
related: [a-writer-reinspects-the-target-at-the-publish-step, a-gate-must-not-trust-its-own-author, the-mcp-access-check-reads-vendors-and-never-grants-on-doubt]
source: 09b-manage-mcp track A2a audit (2026-12-08)
confidence: low
---

# Pattern: a machine-local ownership file proves its writer by its mode

## Summary

09b's `managed.json` records which vendor MCP entries the workflow owns, so a later sync may remove them. The reader first
accepted any regular file at that path. A repository could commit its own `managed.json` naming a user-scope entry with the
predictable SHA-256 of a common public server config, and the preview planned to remove the user's own entry. Git ignore rules do
not help: the repository controls its own `.gitignore`.

## Do

- Write the ownership file with a mode no checkout produces (0600) and refuse, at read, any file with group or other bits, with a
  fixed code that blocks every action the file would authorize (never "nothing is owned").
- Keep the check where the authority is used (the reader), not only in the writer.
- Treat unkeyed content hashes as guessable: they prove "unchanged", not "ours".

## Don't

- Don't trust a data file inside the analyzed project just because the tool's own writer is careful.
- Don't rely on `.gitignore` to keep hostile copies out.

## Limits

Mode bits are skipped on Windows; an owner (uid) check needs a runtime accessor the bundle does not have yet. A keyed fingerprint
(HMAC with a machine secret outside the project) would also stop offline guessing; recorded for 09b track A2b.
