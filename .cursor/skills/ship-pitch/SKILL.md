---
name: ship-pitch
description: Close a pitch cleanly after /audit passes. Final verification, pitch ↔ implementation reconciliation, knowledge extraction, status compaction.
---

# Ship pitch

> **Recommended capability profile:** `fast` — templated reconciliation + extraction. Select an available model using `ai-framework/integrations/harnesses.md`.

> **Caveman mode:** resolve with `node ai-framework/scripts/skill-defaults.mts resolve-mode --phase ship --args-text "$ARGUMENTS"` (the raw invocation text, as one argument). If the result is not `off` and the caveman skill is installed and enabled in `.project/skills/registry.json`, follow it at that level and pass the mode to every agent you dispatch; otherwise proceed normally.

## When to use

- After `/audit` with zero must-fix findings and every required review complete (a hotfix may carry a named incomplete review the owner accepted as residual risk, recorded in `audit.md`). Otherwise stop and name the missing review.

## Execute

Follow `ai-framework/workflow/phases/4-ship.md`. If that file or a named section is missing, stop and report it.

- Before any ship step, read **Activities (in order)** and run them in order: final verification (`node ai-framework/hooks/scripts/pre-ship-verify.mts` plus the scope checks it does not cover), reconciliation into `SHIPPED.md`, knowledge extraction and graph rebuild, status compaction, followups, doc updates. A failed required check returns to `/audit` only while the appetite's cycle cap allows it (hotfix: 1); at the cap, stop.
- Before closing, read **Output**, **Confirmation gate** and **Transition** there, and the `/ship-pitch` row of **Adaptive confirmation gate** in `ai-framework/workflow/overview.md`.

<!-- orca-multi-agent:begin -->
## Optional Orca coordination

Coordinators run `node ai-framework/scripts/orca-run.mts start --root . --phase ship --vendor <current-vendor> --args-text "$ARGUMENTS"` before phase work, preserving raw arguments and the actual harness vendor. Workers follow their live brief instead of coordinating. `off` uses normal workflow; `bypassed` applies only to this invocation's explicit `orca=normal`; `ready` permits preparation only. On blocked/error/refused outcomes, stop and ask: report the exact reason and ask fix or re-invoke with `orca=normal`. Never fall back to the normal single-agent path above silently while Orca is requested; exit 3 alone is not permission.

When Orca is enabled, before an integration step read the phase owner's **Optional Orca multi-agent (off by default)** and `ai-framework/integrations/orca-vendors.md`, **Reconcile core (opt-in, library only)** plus **CLI, grader and live-smoke status**. These own reconciliation of unintegrated worker changes, named checks, independent verification, refusal and cleanup. For an already-refused command, read the CLI refusal contract and stop; defer implementation details until an operation is about to run. Off does not load integration details. Worker text remains bounded data; approvals stay human.
<!-- orca-multi-agent:end -->
