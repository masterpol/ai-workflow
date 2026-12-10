# Parked: 11c-state-request-chain (Track C of 11-state-multi-page)

**Passed**: 2026-12-10, by the owner ("Park Track C, close pitch 11")  •  **Appetite when bet**: big-batch, AI-prompt scope

## Problem (still open)
From `/state` an owner cannot see how a request travels through their app (route → handler → service → store). No deterministic tracer
works across stacks, so the model has to trace it, and every step must be checkable.

## Why it was parked
The page published names and words lifted from source lines. Five security cycles could not make that safe:
see [[a-page-that-publishes-words-lifted-from-source-cannot-promise-no-secret-reaches-it]].

## Re-shape idea (start here)
- The page shows **only** `file:line` citations and fixed labels from a closed list ("entry", "handler", "service", "store", "call",
  "return"). It never shows a symbol, a model-written label or the route path.
- The reader opens the cited line in their editor. The check that the model cited real lines stays; its result never prints text.
- File paths are still text from the project. Decide at /shape whether to show them through the existing scrubbing or as numbered
  references.
- Then the key-shape rule, label scrubbing and "defined or called" check are no longer what protects the page.

## Reusable from the parked build
Nonce handshake (`--begin` / `--apply`), one attempt with no retry, the page rebuilt from the checked input and never from the draft, the
13 fixture cases, and the grader that rebuilds each run on a pristine fixture. The golden eval was never completed: no baseline.
The code and its audit record (`audit-C.md`) are on two **local, unpushed** branches of the owner's Mac:
`claude/pitch-11-track-c-1796922000` (cycles 1-2) and `claude/pitch-11-track-c-cycle3-1796930000` (cycles 3-4 and the audit record).

## Revive when
The owner wants the request chain on the citation-only design. It needs its own `/shape`, `/critique`, golden eval and audit.
