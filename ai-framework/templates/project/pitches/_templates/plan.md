# Plan: {slug}

**Pitch**: pitch.md  •  **Appetite**: {small-batch | big-batch}  •  **Hill**: hill.md

## Scopes

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S1 | … | … | … | — | — | yes/no + reason | fast/standard/deep (— if no) |

Needs (optional, per scope): `S1 needs: mcp:<id>, ...` lists the MCP servers (1 to 8 ids from `integrations.mcp` in
`ai-workflow.toon`) the scope's tools must reach; omit it when the scope uses none.

## Exit criteria per scope (machine-checkable, ≥1 per scope)

### S1 — {name}
- {real command verified from .project/context/stack.md and project configuration} exit 0
- {relevant content, link, hash or artifact check}
- (UI scope) actual build/artifact check for the changed surface passes
- Non-applicable checks: {check + concrete reason}; never omit a failed available required check
- (Backend scope) relevant test suite passes; no untyped/`any`-equivalent validators introduced
- (AI scope) golden eval case from pitch passes ≥ defined threshold
- Manual: {smoke test, optional}

## Risks (inherited from pitch rabbit holes)

| Risk | Scope | Spike needed? | Mitigation |
|------|-------|---------------|------------|
| {description} | S{N} | yes/no | {strategy} |

## Parallel dispatch plan

- {scope sequencing and parallelism reasoning}

## Wireframes (UI scopes only, light)

ASCII layout + Mermaid state diagram. No component-flow mermaid (the scope table covers it). No pixel-perfect.

```
┌─ Screen ──────────────┐
│ [Header]              │
└───────────────────────┘
```

```mermaid
stateDiagram-v2
    [*] --> Initial
    Initial --> Loaded
    Loaded --> [*]
```

## Living-spec deviations log

(Empty at /plan time. /build appends as plan diverges from reality.)
