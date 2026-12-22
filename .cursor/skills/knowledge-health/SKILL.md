---
name: knowledge-health
description: Audit knowledge graph. Checks for stale entries, unused patterns, issue-to-rule promotion candidates, and overall health. Run periodically or after every 3-5 features.
---

# /knowledge-health — Knowledge Graph Audit

> **Recommended capability profile:** `standard` — staleness/promotion judgment on top of graphify.mts's mechanical checks. Select an available model using `ai-framework/integrations/harnesses.md`.

> **Caveman mode:** resolve with `node ai-framework/scripts/skill-defaults.mts resolve-mode --phase utility --args-text "$ARGUMENTS"` (the raw invocation text, as one argument). If the result is not `off` and the caveman skill is installed and enabled in `.project/skills/registry.json`, follow it at that level and pass the mode to every agent you dispatch; otherwise proceed normally.

You are performing a **knowledge health check** — auditing the knowledge graph for quality, staleness, and improvement opportunities.

## When to Run
- After completing 3-5 features (periodic health check)
- When `/search` returns irrelevant results
- When the same issue recurs despite being in `.project/knowledge/issues/`
- When the user asks "is our knowledge graph useful?"

## Context Budget
~4K tokens:
- `.project/knowledge/index.md`
- `.project/knowledge/meta/usage-log.md` (if exists)
- Recent completions in `.project/status.md`

## Steps

### 1. Inventory all knowledge entries
Read `.project/knowledge/index.md` and count entries by type:
```markdown
## Knowledge Inventory
- Decisions: N entries
- Patterns: N entries
- Entities: N entries
- Issues: N entries
- Total: N entries
```

### 2. Check for staleness
Run `node ai-framework/scripts/graphify.mts --check --json` first; it reports dead links, orphans and duplicate ids. Do not open every entry: read only entries it flags, plus entries whose frontmatter `updated` (one grep per folder) is older than 60 days. For those, check:
- **Age**: Entries older than 60 days without updates may be stale
- **Referenced files**: Do the files mentioned in `## Examples in Codebase` still exist?
- **Related entries**: Are the `related:` links still valid?

```markdown
## Staleness Report

| Entry | Type | Last Updated | Status |
|-------|------|-------------|--------|
| [entry] | [type] | [date from source] | [status and evidence] |
```

### 3. Check usage (pattern references)
Count references with one search per folder (`.project/pitches/*/` and `.project/runs/*.md`) for all entry ids at once, not one search per entry:

```markdown
## Usage Report

| Entry | Times Referenced | Last Used | Verdict |
|-------|-----------------|-----------|---------|
| [entry] | [count from search] | [latest matching reference or never] | [verdict] |
```

### 4. Issue-to-Rule Promotion Check
Scan `.project/knowledge/issues/` for patterns that should graduate to rules:

**Promotion criteria** (any TWO of these):
- The same class of issue has occurred 2+ times
- The issue has a clear, automatable prevention rule
- The prevention is broadly applicable (not a one-off edge case)

```markdown
## Promotion Candidates

| Issue | Occurrences | Proposed Rule | Target File |
|-------|-------------|---------------|-------------|
| [issue] | [count and evidence] | [proposed rule] | [target file] |
```

### 5. Cross-reference validation
Run `node ai-framework/scripts/graphify.mts --check --json --tags` and use its report directly instead of
re-deriving this by hand — it already computes:
- Orphaned entries (no `related`/`[[wiki-links]]` and no `tags`)
- Broken links (a `related`/wiki-link target that doesn't resolve to any known entry id)
- Duplicate ids
- Frontmatter `type` that doesn't match its folder

That leaves judgment calls for you: missing links (entries that *should* be related but aren't —
the script can't infer intent) and circular dependencies (not itself a problem, but worth noting
if the loop obscures which entry is authoritative).

### 6. Tag coverage
Take the tags from the same `--check --json --tags` report used in step 5: its `tagIndex` maps each tag to the entry ids that carry it,
so a tag's count is the length of its list. Do not count tags from `index.md`; it lists no tags. Check that tags are consistent
and cover the codebase:
```markdown
## Tag Distribution
| Tag | Count | Coverage |
|-----|-------|----------|
| [tag] | [count from tagIndex] | [assessment] |
```

### 7. Generate recommendations

```markdown
## Health Summary

### Score: [Good / Needs Attention / Critical]

### Actions Recommended
1. **Remove** [stale-entry] — referenced files no longer exist
2. **Promote** [issue-name] to rule in [rule-file] — recurring pattern
3. **Update** [entry-name] — related links broken
4. **Add** test-related knowledge — gap in coverage
5. **Link** [entry-a] ↔ [entry-b] — should be related

### Stats
- Healthy entries: N / M total (N%)
- Stale entries: X
- Unused entries: Y
- Promotion candidates: Z
- Broken links: W
```

### 8. Update usage log
Create/update `.project/knowledge/meta/usage-log.md`:
```markdown
# Knowledge Usage Log

| Date | Audit | Healthy | Stale | Unused | Promoted |
|------|-------|---------|-------|--------|----------|
| [audit date] | [audit scope] | [measured healthy/total] | [stale count] | [unused count] | [actual promotions] |
```

## Confirmation Gate

```
Knowledge health audit complete.

Score: [Good / Needs Attention / Critical]
- N healthy, X stale, Y unused
- Z entries recommended for promotion to rules

Actions:
1. Apply recommended changes (remove stale, promote, fix links)
2. Review individual entries before changing
3. Skip — just wanted the report
```

