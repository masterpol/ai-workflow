---
name: critique
description: Pre-bet red-team via parallel perspective subagents. Runs automatically before bet for big-batch pitches or pitches with an AI-prompt scope. Surfaces missed knowledge, additional rabbit holes, appetite mismatches, cross-pitch conflicts, and eval blind spots. Findings advisory, not gating.
---

# Critique

Pre-bet step inside `/shape`. See `ai-framework/workflow/phases/0-shape.md` activity #6.
> **Caveman mode:** resolve via `node ai-framework/scripts/skill-defaults.mts resolve-mode --phase critique --args-text "$ARGUMENTS"` (pass the raw, unparsed invocation text — the script extracts a `caveman=<mode>` token if present and ignores everything else; no `caveman=` mention is not an error, it just falls through to the instance/bundle default). If not `off` and the skill is installed and enabled (check `.project/skills/registry.json`), load it and follow it at that level before this phase's other instructions; pass the same resolved mode to any subagent this phase dispatches. If not installed, proceed normally — this is optional, never required.


## When to use

- Auto-fires inside `/shape` when appetite is `big-batch` OR the pitch has an AI-prompt scope (changed model behavior wherever it lives, e.g. `lib/ai/prompts/`; definition in `ai-framework/workflow/phases/0-shape.md`)
- Skipped for non-AI small-batch work inside `/shape`. Within `/shape`, an AI-prompt scope requires critique regardless of appetite.
- Bug-fix and hotfix use the direct workflows in `ai-framework/workflow/overview.md` and skip this pre-bet step.
  Their AI-prompt scopes still require the evaluation checks in `/audit`; skipping `/shape` does not waive those checks.

## Perspective subagents (parallel fan-out)

| Perspective | Triggers | Profile |
|---|---|---|
| `knowledge-historian` | always | fast |
| `skeptic` | always | standard |
| `appetite-auditor` | always | fast |
| `cross-pitch-projector` | ≥2 active pitches | fast |
| `eval-regression-projector` | AI-prompt scopes | standard |

Each receives the current `pitch.md` as input. Each returns structured findings.

## Output

A "Critique findings" section appended to `pitch.md`:

```markdown
## Critique findings

| ID | Perspective | Severity | Type | Suggestion |
|----|-------------|----------|------|------------|
| C1 | knowledge-historian | medium | missed-knowledge | Reference `issues/wizard-lossy-round-trip` for echo-back rule |
| C2 | skeptic | high | rabbit-hole | Mobile sheet auto-open is a render-cycle trap — see `useState-during-render` |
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
