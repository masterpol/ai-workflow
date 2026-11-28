---
id: greenfield-kickoff-ships-without-a-saved-draft
type: decision
status: accepted
created: 2026-11-28
updated: 2026-11-28
tags: [kickoff, greenfield, draft, resume, concurrency, scope]
related: [kickoff-recovery-is-offered-only-for-missing-files-before-code-or-shaping, a-writer-reinspects-the-target-at-the-publish-step, pin-the-descriptor-you-hashed-before-removing-or-replacing]
alternatives: [narrow-single-session-draft, full-draft-with-locking]
source: greenfield-kickoff
---

# Decision: the kickoff ships without a saved draft

## Summary
Saved draft and resume (part B2b) was cut. An interrupted interview starts over.

## Why
It spares one short interview (required: purpose, users, one behavior, non-goals), with no recorded sign of how often work is lost. B2a
already recovers an interrupted publication from the definition.

## What a later attempt has to solve
- A caller-side "has it changed" check does not stop two sessions: `writeData` in `runtime/data-file.mts` takes its baseline inside the call
  (confirmed by reading the code). Safe replacement and discard need one lock, and a way out of a stuck lock.
- Git lists a new `.project/kickoff/draft.toon` as untracked (probed). A `*` ignore file in that folder hid it. It did not appear in a rebuilt
  graph either way (one run). The review guard reads ignored files under `.project/` (from the critique, not probed).
- Nothing proves who made the folder or ignore file, so cleanup after a restart is undefined.
- A resumed copy-to-root run loses the unrecorded New project choice.
- Evidence needs the model's actual tool inputs, not only files and replies.

Start from the eval cases marked cut in `.project/evals/datasets/greenfield-kickoff.json`. The critique reports (`critique/b2b-*.md`) are in
the pitch's recovery archive under `.project/compaction/archives/` once it is compacted.
