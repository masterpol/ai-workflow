# AI-Assisted Development Workflow

ShapeUp + agentic-coding pipeline. Five phases plus a periodic learning surface.

## Pipeline

```
(optional) brainstorm → /shape → /critique (auto) → bet → /plan → /build → /audit → /ship-pitch
                                                                                     → every 5 ships: /cooldown
```

**Pre-`/shape` thought partner (informal):** when a problem isn't framed yet, ask the active assistant to "search around and propose 2-3 options, don't write any files." An installed brainstorming skill is optional. This is a one-shot exploration, not a phase; output is verbal alignment that informs `/shape`, not an artifact. Skip when the problem is already clear.

| # | Phase | Purpose | Key mechanic |
|---|-------|---------|--------------|
| 0 | **/shape** | Frame problem, set appetite, name rabbit holes, write no-gos | Knowledge gate (mandatory first) + breadboard + bet/re-shape/pass |
| — | **/critique** | Pre-bet review (automatic for big-batch or AI-prompt scopes) | Applicable perspective roles from the five listed: knowledge-historian, skeptic, appetite-auditor, cross-pitch-projector, eval-regression-projector |
| 1 | **/plan** | Decompose into independent scopes with machine-checkable exits | Parallel-dispatch plan + hill chart initialized |
| 2 | **/build** | Execute scopes, hill-tracked, parallel where flagged | Verification-before-completion enforced; marking a scope done in `hill.md` requires evidence |
| 3 | **/audit** | Parallel fan-out of review/security/test/ux/i18n/eval/cross-pitch | Cycle ≤3; must-fix tier blocks /ship-pitch |
| 4 | **/ship-pitch** | Reconcile pitch ↔ implementation, extract knowledge, compact status | Final verification mandatory; status capped at ≤100 lines |
| 5 | **/cooldown** | Promote issue → pattern → rule; prune stale; triage backlog | Every 5 ships; per-item approval |

## Workflow variants

### Big-batch feature (full pipeline)
```
/shape → /critique → bet → /plan → /build → /audit → /ship-pitch
```

### Small-batch feature (light pipeline, fewer gates)
```
/shape → bet → /plan (1-screen mini) → /build (auto-advance) → /audit (auto-flow if clean) → /ship-pitch
```
`/critique` is skipped only for non-AI small-batch work; AI-prompt scopes still require critique. Per-scope confirmation is skipped.

### Lite shape (small task or user rejection)
```
/shape-lite → /build            (standalone: 0 active pitches)
/shape-lite → pitch's next phase (inline: patches the active pitch)
```
Compressed framing: graph-only knowledge gate, 4-line frame, one gate (Approve / Revise / Back / Stop). Inline mode keeps the target pitch's appetite and gate row from the table below; it never downgrades them. Escalates to full `/shape` on >2 files / >100 LOC, AI-prompt or LLM scopes, security-rules paths, or overlap with another active pitch. Full `/shape` is unchanged.

### Bug fix
```
/fix (triage) → /build → /audit → /ship-pitch
```
`/fix` searches knowledge and confirms the root cause, then hands off. Single implicit scope; mandatory `log.md` entry; full /audit fan-out still runs.

### Hotfix
```
/build → /audit (single pass) → /ship-pitch
```
One audit cycle only; anything beyond it is deferred to a follow-up. Rollback plan required at /ship-pitch; explicit residual-risk acceptance at the audit gate.

## Adaptive confirmation gate

This table is the single owner of gate applicability; phase specs and skills point at their rows instead of keeping
their own tables.

An audit is clean only when all required reviews are complete and there are zero must-fix findings. An incomplete
review keeps the audit open even when it reports no findings; follow "Incomplete reviews" in `phases/3-audit.md`.
The one exception is a hotfix: at its `/audit end` gate the owner may accept a named incomplete review as residual risk.

| Phase | small-batch | big-batch | bug-fix | hotfix |
|-------|-------------|-----------|---------|--------|
| /shape (bet) | gated | gated | n/a | n/a |
| /plan | gated (light) | gated (full) | n/a | n/a |
| /build start | auto | gated | gated | gated + rollback |
| /build per scope | auto | gated (evidence) | n/a | n/a |
| /build end | auto (flows into /audit) | gated | gated | gated |
| /audit end | auto if zero must-fix | gated | auto if clean | gated (residual risk) |
| /ship-pitch | gated (brief) | gated (full) | gated | gated |

## Hill chart

Per-pitch live tracking at `.project/pitches/{slug}/hill.md`. `/hill {scope} {position}` in the phase docs is shorthand for updating that scope's row in `hill.md` — it is not a separate command. Positions:

```
uphill 0%  → uphill 25%  → uphill 75%  → over-the-hill  → downhill 25%  → downhill 75%  → done
```

Stuck-uphill detector: a scope at the same uphill position across 3 session updates triggers a "rabbit hole?" warning. Direct application of ShapeUp's hill-chart insight.

## Pitch folder layout

```
.project/pitches/
├── {slug}/
│   ├── pitch.md          ← /shape output
│   ├── plan.md           ← /plan output
│   ├── hill.md           ← live progress
│   ├── log.md            ← in-build incident notes
│   ├── deviations.md     ← plan ↔ reality drift
│   ├── checkpoint.md     ← latest /checkpoint (overwritten, < 300 tokens)
│   └── SHIPPED.md        ← /ship-pitch reconciliation
├── _followups.md         ← single-file backlog of deferred should-fixes
├── _parked/              ← passed pitches awaiting context shift
├── _archive/             ← shipped pitches that compacted out of status.md
└── _templates/           ← scaffolds for new pitches
```

## Status.md (≤100 lines hard cap)

Top-level `.project/status.md` is an **index**, not a log:

```markdown
## Active pitches
| Pitch | Hill | Phase | Appetite | Last touched |

## Parked pitches

## Recent ships (last 5)
- YYYY-MM-DD slug → runs/...

## Open rabbit holes across active pitches

## Followups backlog
→ .project/pitches/_followups.md ({N} items)

## /cooldown due in: {N} ships
```

Detail lives per-pitch in `pitches/{slug}/`; history lives in `.project/runs/`.

## Multi-pitch parallel work (first-class)

Each shaped pitch lives in its own folder. `/resume {slug}` loads only that pitch's context (~2K tokens). `/switch {slug}` checkpoints current and loads target. Worktrees-per-pitch are the default for big-batch (isolates parallel subagent file changes; orchestrator merges on completion); small-batch can share the main worktree when its scopes run one at a time, or in parallel only through Orca dispatch (see **Parallel subagents** in `phases/2-build.md`).

Cross-pitch contention is checked twice:
- **Pre-bet** at `/critique` by `cross-pitch-projector` (against breadboard's projected file set)
- **Post-build** at `/audit` by `cross-pitch-conflict-checker` (against actual diff)

## Response style (caveman mode)

Every skill, every dispatched agent, and the main session agent of every vendor resolves one
brevity level per invocation (`caveman`, default `full`) through a single precedence chain:
`caveman=<mode>` in the invocation > instance per-scope override > instance default > bundle
default. Phase commands pass their resolved mode to the agents they dispatch. The instruction is
carried by every canonical skill and agent and by the entry files, and is inert until the
`caveman` skill is installed (`/add-skill`); `workflow-doctor.mts` reports which state it is in.
Detail and the per-vendor notes: `ai-framework/integrations/skill-defaults.md`.

## Subagent model routing

| Where | Capability profile | Why |
|---|---|---|
| Parent orchestrator (/shape, /plan, /build) | deep / standard | High-leverage thinking and implementation |
| /critique perspectives | fast (3) + standard (2) | Mostly mechanical pre-mortem |
| /audit code-reviewer / test-coverage / i18n / eval-runner / cross-pitch | fast | Checklist-based |
| /audit security-reviewer / ux-reviewer | standard | Reasoning required |
| /ship-pitch | fast | Templated reconciliation |
| /cooldown | standard | Pattern-promotion judgment |

Select profiles using `ai-framework/integrations/harnesses.md`. Per-provider costs vary; no savings claim applies until the configured models and prices are known.

## Confirmation gate philosophy

Every gated phase: **Approve / Revise / Back / Stop**. Never auto-advance through a gated phase. Adaptive gate skips gates where they don't earn their keep (small-batch and bug-fix flow more autonomously; big-batch and hotfix keep tighter checkpoints).

## Phase details

See `workflow/phases/`:
- `0-shape.md`
- `1-plan.md`
- `2-build.md`
- `3-audit.md`
- `4-ship.md`
- `5-cooldown.md`

The portable bundle contains the current phase documents. Older phase names may appear in historical records, but no `workflow/phases/_legacy/` directory is included. Use the current pipeline for active work.

Hill updates and final verification are activities inside `/build` and `/ship-pitch`; they do not require separate `/hill` or `/verify` commands. Supporting skills such as `/impact`, `/ui-design`, and `/test-strategy` contribute to those phases without adding new pipeline stages.

## Process relations in the graph

The pipeline above is also in the knowledge graph, so an agent entering a phase can ask what that phase depends on instead of searching for it.
`ai-framework/workflow/relations.toon` declares, for each skill and agent, its `phase-doc`, the agents it `dispatches` and the rules it `reads`
(or a `standalone` reason). A project's own skills, agents and rules go in `.project/relations.toon`, which a bundle sync never writes.
Vendor adapters (`.opencode`, `.codex`, `.cursor`, `.agents`) are linked to their canonical `.claude` file with `mirrors`, and path mentions between docs
become `references` edges (a file named by more than 20 others is boilerplate and gets none). `node ai-framework/scripts/graphify.mts explain .claude/skills/audit/SKILL.md`
lists a phase's doc, roles and gating rules in one hop; `node ai-framework/scripts/graphify-relations.mts --check` (also part of `graphify.mts --check`) fails when a skill or agent
has no entry, a target is missing, or an adapter has no canonical file.
