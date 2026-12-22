# Phase 1: Plan

## Purpose

Turn the bet pitch into an executable spec: independent **scopes** with **machine-checkable exit criteria** and an explicit **parallel-dispatch plan**. Initialize the **hill chart** for live progress tracking.

## Trigger

- Completion of `/shape` with a Bet decision
- `/plan` command

## Activities (in order)

### 1. Decompose into scopes

A scope is an **independent, completable slice** — not a task list item. Each scope can ship on its own.

| Property | Required |
|---|---|
| ID (S1, S2, …) | yes |
| Files touched | yes (specific paths) |
| LOC estimate | yes |
| Dependencies (other scopes) | yes (or "—") |
| Parallelizable with | yes (or "—") |
| Subagent dispatchable? | yes/no with reasoning |
| Dispatch model (if yes) | `fast` / `standard` / `deep` — this scope's own complexity, not `/plan`'s |

For each scope, ask which of them need an MCP server. A scope that does records `needs: mcp:<id>, ...` (1 to 8 ids from
`integrations.mcp` in `ai-workflow.toon`, checked against that list before the plan is approved) in the plan's scope table.
Orca dispatch routes only by that field, so a scope that uses a server without declaring it can be handed to a vendor that
lacks it.

If a candidate "scope" can't ship without another's commits, it's not a scope — fold them. If a scope can be split, split it.

### 2. Define machine-checkable exit criteria per scope

**Strict rule**: every scope requires ≥1 *machine-checkable* command, selected from `.project/context/stack.md` and actual project configuration. Use the relevant build, content, link, hash or artifact check; do not assume a package manager, shell utility or application that is absent. Manual checks are smoke tests on top, not substitutes. Record a reason when a check does not apply. A missing prerequisite or failed check required by the scope is a failure, not a reason to skip it.

Mandatory inclusions:
- **Every UI scope**: the actual build/artifact check for the changed surface passes (a type-check alone does not replace an existing required build). Documentation-only work uses content/link/integrity checks rather than a nonexistent application build.
- **Every backend scope**: relevant test suite passes; no untyped/`any`-equivalent validators introduced
- **Every AI-prompt scope**: golden eval case from pitch passes ≥ defined threshold; no regression > 0.3 on any criterion vs baseline

### 3. Identify parallelism

For each scope flagged `Subagent dispatchable? = yes`, justify:
- File set is disjoint from other parallel scopes (check)
- Domain is self-contained (no cross-scope mid-build decisions)
- Exit criteria are clear (subagent has a target)
- **Dispatch model matches the scope, not the phase** — a mechanical, well-specified scope
  dispatches at `fast`; only escalate to `standard`/`deep` if the scope itself carries ambiguous
  trade-offs. `/plan` running at `deep` doesn't mean every scope it dispatches should.
- Only where the active harness supports nested dispatch from within `/build` (see "Sub-agent
  Dispatch" in `ai-framework/integrations/harnesses.md`) — mark dispatch `no` with reasoning
  "harness lacks nested dispatch" if it's unclear whether it does, and `/build` falls back to a
  sequential pass instead.

Document the **parallel dispatch plan** as an ordered list: which scopes go sequential, which fan out after which dependency lands, and each dispatched scope's model.

### 4. Inherit risks from pitch

Pitch's rabbit-hole list (specifically items pushed to "/plan as risk") becomes the plan's risks table. Each risk gets:
- Scope it affects
- Spike needed? (yes/no)
- Mitigation strategy

Also scan `ai-framework/rules/` for promoted rules and `.project/rules/*.md` for this project's
stack-specific companions touching the changed files, and fold applicable constraints into the
affected scopes' exit criteria — the generic rule states the principle, the companion states
this project's concrete convention for it.

### 5. Wireframes (UI scopes only, light)

ASCII layout + state diagram (Mermaid). Component-flow Mermaid is **not** required — the scope table covers component hierarchy. Pixel-perfect wireframes are explicitly out of scope here. For UI-heavy scopes, run `/ui-design` to produce the component hierarchy and skeletons and attach them to the scope.

### 6. Blast-radius analysis

Run `/impact` for big-batch plans, plans touching at least five existing files, or plans touching shared code. Use the downstream callers and required test updates to finalize the affected scopes and their exit criteria.

### 7. Initialize hill chart

Create `hill.md` with all scopes at `uphill 0%`. Hill positions: `uphill 0%/25%/75%` → `over-the-hill` → `downhill 25%/75%` → `done`.

## Output

- `.project/pitches/{slug}/plan.md` from the template at `.project/pitches/_templates/plan.md`
- `.project/pitches/{slug}/hill.md` (initialized)

## Verification at /plan exit

Before betting to `/build`:
- Every scope has ≥1 machine-checkable exit criterion
- Every UI scope includes its verified build/artifact check; non-applicable checks have a reason and available required checks are not omitted
- Every AI-prompt scope's exit criteria includes the golden eval case
- Subagent-dispatch decisions are made (yes/no per scope, with reasoning + dispatch model if yes)
- Hill chart populated, all scopes at `uphill 0%`

## Adaptive plan size

| Appetite | Plan template |
|---|---|
| **small-batch** | 1-screen mini-plan: 1-2 scopes, exit criteria, no wireframe if no UI |
| **big-batch** | Full plan template (scopes table + exit criteria + risks + parallel dispatch + wireframes) |

## Confirmation gate

Plan is build-ready when verification passes and user approves. Options: Approve / Revise / Back to /shape / Stop.

## Transition

→ Phase 2: `/build`
