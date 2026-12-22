---
name: shape
description: Frame a problem before engineering. Set appetite, surface knowledge, breadboard the solution, name rabbit holes, write no-gos. Runs /critique before bet for big-batch pitches or pitches with an AI-prompt scope.
---

# Shape

> **Recommended capability profile:** `deep` — problem framing, breadboarding, decomposition. Select an available model using `ai-framework/integrations/harnesses.md`.

> **Caveman mode:** resolve with `node ai-framework/scripts/skill-defaults.mts resolve-mode --phase shape --args-text "$ARGUMENTS"` (the raw invocation text, as one argument). If the result is not `off` and the caveman skill is installed and enabled in `.project/skills/registry.json`, follow it at that level and pass the mode to every agent you dispatch; otherwise proceed normally.

## Execute

When a user describes a need or feature (bug-fix and hotfix skip this phase and enter at `/build`), follow `ai-framework/workflow/phases/0-shape.md`. If that file or a named section is missing, stop and report it.

- Before writing anything, read **Activities (in order)** and run them in order, starting with the **Knowledge gate (mandatory, FIRST)**: surface 3-5 hits from `graphify-out/graph.json`, `.project/knowledge/`, `ai-framework/rules/` and the `.project/rules/*.md` companions.
- A pitch with an AI-prompt scope (changed model behavior wherever the files live; see **AI-prompt scope (definition)** there) needs ≥1 golden eval case at `.project/evals/datasets/` before bet (hard gate) and runs `/critique` regardless of appetite. Big-batch pitches run `/critique` too.
- Before the bet, read **Output**, **Confirmation gate** and **Transition** there, and the `/shape (bet)` row of **Adaptive confirmation gate** in `ai-framework/workflow/overview.md`. Outcomes: Bet → `/plan`; Re-shape → loop in `/shape`; Pass → `.project/pitches/_parked/{slug}/`.
