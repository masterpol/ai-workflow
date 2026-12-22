---
name: plan
description: Turn a bet pitch into an executable spec. Decompose into independent scopes with machine-checkable exit criteria, identify parallel-dispatch opportunities, initialize hill chart.
---

# Plan

> **Recommended capability profile:** `deep` for big-batch, `standard` for small-batch. Select an available model using `ai-framework/integrations/harnesses.md`.

> **Caveman mode:** resolve with `node ai-framework/scripts/skill-defaults.mts resolve-mode --phase plan --args-text "$ARGUMENTS"` (the raw invocation text, as one argument). If the result is not `off` and the caveman skill is installed and enabled in `.project/skills/registry.json`, follow it at that level and pass the mode to every agent you dispatch; otherwise proceed normally.

## Execute

After `/shape` reaches a Bet decision (bug-fix and hotfix skip this phase and enter at `/build`), follow `ai-framework/workflow/phases/1-plan.md`. If that file or a named section is missing, stop and report it.

- Before decomposing, read **Activities (in order)** and run them in order: scopes with their `needs: mcp:<id>` declarations, machine-checkable exit criteria from `.project/context/stack.md`, parallelism with each scope's own dispatch model, inherited risks plus constraints from `ai-framework/rules/` and `.project/rules/*.md`, light wireframes (`/ui-design` for UI-heavy scopes), `/impact` blast radius, and the hill chart.
- Before asking for approval, read **Verification at /plan exit**, **Adaptive plan size**, **Output** and **Confirmation gate** there, and the `/plan` row of **Adaptive confirmation gate** in `ai-framework/workflow/overview.md`. Approve → `/build`.
