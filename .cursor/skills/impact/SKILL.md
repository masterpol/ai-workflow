---
name: impact
description: Impact analysis before development. Scans the codebase to identify files, tests, patterns, and downstream consumers affected by planned changes. Run during /plan, before scopes are finalized.
---

# /impact — Impact Analysis

> **Recommended capability profile:** `fast` — repository/dependency-graph scan, mechanical blast-radius mapping. Select an available model using `ai-framework/integrations/harnesses.md`.

> **Caveman mode:** resolve via `node ai-framework/scripts/skill-defaults.mts resolve-mode --phase utility --args-text "$ARGUMENTS"` (pass the raw, unparsed invocation text — the script extracts a `caveman=<mode>` token if present and ignores everything else; no `caveman=` mention is not an error, it just falls through to the instance/bundle default). If not `off` and the skill is installed and enabled (check `.project/skills/registry.json`), load it and follow it at that level before this skill's other instructions; pass the same resolved mode to any subagent this skill dispatches. If not installed, proceed normally — this is optional, never required.

> Run during `/plan`, before scopes are finalized, to understand the blast radius of the planned changes.

You are in the **IMPACT ANALYSIS** phase.

## Your Goal
Before writing code, systematically identify every file, test, consumer, and pattern that will be affected by the planned changes. This prevents surprises during `/audit` and reduces rework.

## When to Run
- **Recommended**: During `/plan` for big-batch pitches, before scope exit criteria are fixed
- **Required**: When the plan modifies 5+ existing files or touches shared code
- **Optional**: For small changes confined to a single feature folder

## Context Budget
~5K tokens:
- The draft `plan.md` (from `.project/pitches/{slug}/`)
- `ai-framework/rules/boundaries.md` (import matrix)
- File list from the draft plan's scopes

## Steps

### 1. Load the design plan
Read the draft pitch plan and extract:
- Files to create (new)
- Files to modify (existing)
- Schema changes (if any)

### 2. Trace downstream consumers
For each **modified** file, search for:
- **Direct imports**: search for the module path, its aliases, and its exported identifiers. Verify references using the project's resolver conventions.
- **Re-exports**: Check if the file is re-exported via `index.ts` barrel files
- **Type consumers**: If types/interfaces change, find all consumers of those types
- **Test files**: Find existing tests for each modified file

Present as a dependency table:

```markdown
### Downstream Impact

| Modified File | Consumers | Tests | Risk |
|---|---|---|---|
| [modified path] | [observed consumers] | [related tests] | [risk and reason] |
```

### 3. Check boundary violations
For each **new** file, validate:
- Correct layer placement per `boundaries.md`
- No planned cross-feature imports
- Import direction follows the dependency rule (inward only)

```markdown
### Boundary Check

| New File | Layer | Imports From | Valid? |
|---|---|---|---|
| [planned path] | [layer] | [imports] | [verdict and reason] |
```

### 4. Identify affected tests
Search for test files that cover the modified code:

```markdown
### Tests to Update/Verify

| Test File | Covers | Action Needed |
|---|---|---|
| [test path or none] | [behavior] | [action and reason] |
```

### 5. Check knowledge graph for relevant warnings
Query the knowledge graph for related issues and patterns, then inspect the referenced entries for evidence:
- Any known gotchas for the files being modified?
- Any patterns that should be applied?

```markdown
### Knowledge Alerts

| Entry | Relevance |
|---|---|
| [knowledge entry] | [relevance to the planned scope] |
```

### 6. Risk summary

```markdown
### Impact Summary

- **Files affected (direct)**: N modified + M new
- **Files affected (downstream)**: K consumers found
- **Tests to update**: X existing + Y to create
- **Boundary violations**: [findings] / [files checked]
- **Knowledge alerts**: Z relevant entries
- **Risk level**: LOW / MEDIUM / HIGH

### Recommendation
[Specific advice: development order, what to test first, which files are highest risk]
```

## Output
Impact analysis document appended to the design plan or presented inline.

## Record

Add the risk level and the downstream-consumer list to the draft `plan.md` (under the affected scopes), not to `status.md`.

## Confirmation Gate

```
Impact Analysis complete.

- Direct files: N modified, M new
- Downstream consumers: K affected
- Tests: X to update, Y to create
- Risk level: [LOW/MEDIUM/HIGH]

Options:
1. Proceed — finalize the plan
2. Revise the plan (impact revealed issues)
3. Stop — need to discuss risk
```

**Do not finalize the plan until the user acknowledges the impact.**

