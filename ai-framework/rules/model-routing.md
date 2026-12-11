# Model Routing Strategy

Route tasks to the cheapest model that can do the job well: cheap API → capable API → powerful API, escalating only when the cheaper tier demonstrably fails.

---

## Tier Overview

| Tier | Capability | When to Use |
|---|---|---|---|
| **1 — fast** | Cheapest available capable model | Checklist phases, structured analysis, mechanical patches |
| **2 — standard** | Default capable implementation model | Feature development, security, most workflow phases |
| **3 — deep** | Strongest available reasoning model | Complex architecture decisions only |

Harness mappings and role assignments: `ai-framework/integrations/harnesses.md`.

## Portable Provider Defaults

| Profile | Claude Code | OpenCode | Codex |
|---|---|---|---|
| `fast` | Claude Haiku | `opencode-go/minimax-m3.1-flash` | `gpt-6-luna`, high reasoning |
| `standard` | Claude Sonnet, medium effort | `opencode-go/minimax-m3` | `gpt-6.2-sol`, medium reasoning |
| `deep` | Claude Opus, high effort | `opencode-go/kimi-k2.7-code`, xhigh effort | `gpt-6.2-astra`, high reasoning |

Verify OpenCode ids with `opencode models | grep opencode-go`; the catalog changes over time.

OpenCode's routes all use OpenCode Go, so one provider connection covers them. Use the standard
route instead of the fast one for confidential source or data. There is no silent fallback:
connect the required provider in OpenCode first, and let a missing configured model fail rather
than downgrading a security or architecture task.

The actual model identifiers live in the project-root `ai-workflow.toon` `models` block (see
[Capability Profiles](../integrations/harnesses.md#capability-profiles)). The table above is
the shipped default; the example toon encodes it. To change a route, update the toon
and the OpenCode and Codex adapters that pin a model together; under bundle routing the doctor
fails a mismatch. Three OpenCode commands are pinned outside the toon block;
`ai-framework/integrations/harnesses.md` lists them and says where the pin is set.

---

## Phase-to-Model Mapping (new pipeline)

| Phase / Subagent | Profile | Notes |
|---|---|---|
| `/shape` orchestrator | deep | Creative reasoning: problem framing, breadboarding, decomposing epics |
| `/plan` orchestrator (big-batch) | deep | Architecture trade-offs, parallel-dispatch decisions |
| `/plan` orchestrator (small-batch) | standard | Mechanical scope decomposition |
| `/build` orchestrator | standard | Default coding workhorse |
| `/audit` orchestrator | standard | Synthesis of subagent findings |
| `/ship-pitch` orchestrator | fast | Templated reconciliation + extraction + compaction |
| `/cooldown` orchestrator | standard | Pattern-promotion judgment |
| **/critique perspective subagents** | | (parallel fan-out) |
| `knowledge-historian` | fast | Mechanical search of knowledge graph |
| `skeptic` | standard | Stack-aware reasoning about missed rabbit holes |
| `appetite-auditor` | fast | Math/comparison projection |
| `cross-pitch-projector` | fast | File-set comparison |
| `eval-regression-projector` | standard | Reasoning about regression types and golden-case gaps |
| **/audit subagents** | | (parallel fan-out) |
| `code-reviewer` | fast | Pattern matching against coding-standards + boundaries |
| `security-reviewer` | standard | Reasoning about attack vectors + OWASP |
| `test-coverage-checker` | fast | Mechanical coverage analysis |
| `ux-reviewer` | standard | Heuristic judgment (Nielsen 0–3 rubric) |
| `i18n-checker` | fast | Mechanical: missing keys, locale parity |
| `eval-runner` | fast | Runs commands, parses scores |
| `cross-pitch-conflict-checker` | fast | File-set comparison vs other active pitches |
| **/build coding subagents** | | (when dispatched) |
| `build-error-resolver` | standard | Build/type diagnostics |
| `refactor-cleaner` | fast | Mechanical rename/delete/move |
| `architect` | deep | Ambiguous architecture trade-offs (dispatched by `/fix`) |
| `planner` | deep | Scope decomposition with parallel-dispatch choices (OpenCode's `/plan` command dispatches it for big-batch) |
| Hooks (post-edit) | — | Deterministic checks (format, typecheck, boundary) — no model |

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
- Use transition summaries in `status.md` instead of re-reading full docs

---

## Cost Measurement

Compare actual configured-provider prices and token usage before claiming savings. Deterministic checks (formatting, type checking, boundary validation) use no model and should remain preferred where applicable.
