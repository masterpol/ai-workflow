# Model Routing Strategy

Route tasks to the cheapest model that can do the job well: cheap API → capable API → powerful API, escalating only when the cheaper tier demonstrably fails.

---

## Tier Overview

| Tier | Capability | When to Use |
|---|---|---|
| **1 — fast** | Cheapest available capable model | Checklist phases, structured analysis, mechanical patches |
| **2 — standard** | Default capable implementation model | Feature development, security, most workflow phases |
| **3 — deep** | Strongest available reasoning model | Complex architecture decisions only |

Harness mappings, the per-vendor model table and role assignments: `ai-framework/integrations/harnesses.md`. The
model identifiers themselves live in the project-root `ai-workflow.toon` `models` block.

---

## Recommended-tier banners (advisory)

Each pipeline phase's `SKILL.md` opens with a capability-profile banner (for example, `/shape` → `deep`, `/ship-pitch` → `fast`). When a phase starts, choose an available model for that profile using `ai-framework/integrations/harnesses.md`.

This is **advisory only — a nudge, not a gate:**

- In a harness with model selection, use that harness's supported model switch or role configuration. The user decides.
- In a harness without per-agent selection, keep the available current model and preserve the role separation.

There is no enforcement hook and no logging event backing this — it lives entirely in the phase skills' opening lines, which keeps it portable and dependency-free.

### Rule of thumb
Start each phase on the recommended profile. Upgrade only when the current model produces noticeably wrong output (bad architecture decisions, misunderstood requirements). Most sessions do not need the deep profile.

---

## Cost Optimization Rules

### Context budget discipline
See `rules/context-management.md` for token budgets per phase.
Smaller context = lower cost regardless of model tier.

### Don't over-front-load context
- Load only what the current phase needs
- Search `knowledge/` instead of bulk-loading all ADRs

---

## Cost Measurement

Compare actual configured-provider prices and token usage before claiming savings. Deterministic checks (formatting, type checking, boundary validation) use no model and should remain preferred where applicable.
