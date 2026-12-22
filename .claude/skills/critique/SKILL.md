---
name: critique
description: Pre-bet red-team via parallel perspective subagents. Runs automatically before bet for big-batch pitches or pitches with an AI-prompt scope. Surfaces missed knowledge, additional rabbit holes, appetite mismatches, cross-pitch conflicts, and eval blind spots. Findings advisory, not gating.
---

# Critique

Pre-bet step inside `/shape`. See `ai-framework/workflow/phases/0-shape.md` activity #6.
> **Caveman mode:** resolve with `node ai-framework/scripts/skill-defaults.mts resolve-mode --phase critique --args-text "$ARGUMENTS"` (the raw invocation text, as one argument). If the result is not `off` and the caveman skill is installed and enabled in `.project/skills/registry.json`, follow it at that level and pass the mode to every agent you dispatch; otherwise proceed normally.


## When to use

- Auto-fires inside `/shape` when appetite is `big-batch` OR the pitch has an AI-prompt scope (changed model behavior wherever it lives, e.g. `lib/ai/prompts/`; definition in `ai-framework/workflow/phases/0-shape.md`)
- Skipped for non-AI small-batch work inside `/shape`. Within `/shape`, an AI-prompt scope requires critique regardless of appetite.
- Bug-fix and hotfix use the direct workflows in `ai-framework/workflow/overview.md` and skip this pre-bet step.
  Their AI-prompt scopes still require the evaluation checks in `/audit`; skipping `/shape` does not waive those checks.

## Perspective subagents (parallel fan-out)

Dispatch the perspectives whose trigger applies, at the profile listed, from the table in `ai-framework/workflow/phases/0-shape.md` §6. Each receives the current `pitch.md` and returns structured findings.

## Output

A "Critique findings" section appended to `pitch.md`:

```markdown
## Critique findings

| ID | Perspective | Severity | Type | Suggestion |
|----|-------------|----------|------|------------|
| C1 | knowledge-historian | medium | missed-knowledge | Reference `issues/<entry-id>` for <rule> |
| C2 | skeptic | high | rabbit-hole | <unnamed risk> — see `patterns/<entry-id>` |
| C3 | appetite-auditor | high | scope-overrun | Projected 22 files for big-batch (cap 15); decompose recommended |
```

## Disposition (advisory, not gating)

User reviews findings before bet. Three actions:
- **Address** — revise pitch (loop in /shape)
- **Acknowledge** — accept finding, bet anyway, reason logged in pitch's Bet decision
- **Override** — explicitly reject finding, reason logged

Findings do **not** block bet. The user decides.

## Transition

All three dispositions return control to `/shape`'s Bet decision — critique is a sub-step, not
a phase of its own, and never advances the pipeline by itself.
