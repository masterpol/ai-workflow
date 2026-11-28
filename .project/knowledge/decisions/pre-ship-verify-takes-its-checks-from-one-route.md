---
id: pre-ship-verify-takes-its-checks-from-one-route
type: decision
status: accepted
created: 2026-11-27
updated: 2026-11-27
tags: [workflow, ship, verification, portability]
related: [package-less-bundle-ship-wrapper-cannot-select-checks, a-wall-clock-ratio-test-can-block-a-ship-under-load]
source: package-less-ship-verification
---

# Decision: the ship verifier takes its check list from one route

## Summary
`pre-ship-verify.mts` can pass in a project without a `package.json`, and in one that has only `verify:base` (2.57.0).

## Decision
- `.project/context/checks.toon`, when present, is the whole list of `argv` arrays, with no shell. An unreadable or invalid file fails with no fallback.
  A symlinked manifest path fails even when no manifest exists: stricter than before, kept fail-closed on purpose.
- Otherwise `package.json`. Document-viewer checks are added only when the viewer exists; recognised test scripts get the long timeout.
- With neither, a distinct "no checks configured" failure names the manifest path. Each check prints its source and result.
- A missing executable becomes a required-failure or optional-warning only for manifest checks. Converting it on `package.json` routes would let a
  project whose only check is optional pass with a missing package manager.

## Alternatives rejected
Parsing `stack.md` (prose would become commands); a new `ai-workflow.toon` key; removing the viewer fallback (it would silently drop one
project's document checks).

## Limits
- No temporary or generated `package.json`, no weaker required check for a project that passed before, no change to the ship gate.
- Running the verifier runs the programs the manifest and `package.json` name.
- Installed projects get this only after a sync; those without `package.json` need their own manifest.
- One audit cycle, no confirmed must-fix. Its own fixes were not independently re-reviewed; the test-coverage review was not independent. Three
  findings rated must-fix by the security reviewer were lowered because the code predated the change; they are in the backlog, as is a
  `diff-sanity` gap for projects below the Git root. Windows was not run.

## References
- `ai-framework/hooks/scripts/pre-ship-verify.mts`, `ai-framework/workflow/phases/4-ship.md`
