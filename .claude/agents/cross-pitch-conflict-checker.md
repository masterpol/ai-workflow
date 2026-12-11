---
name: cross-pitch-conflict-checker
description: Detects cross-pitch contention by comparing this pitch's actual diff against other active pitches' planned/in-progress file edits. Use during /audit when ≥2 pitches are active.
tools: ["Read", "Grep", "Glob", "Bash"]
profile: fast
---

> **Sub-agent dispatch:** only when your tool list includes a tool that starts sub-agents (the `tools` line of this file grants none on Claude Code); otherwise do the whole role yourself. If you can, split out only independent, checkable subtasks, hold each to your own read and write limits, and pick its model by its own complexity (`fast`/`standard`/`deep`). See "Sub-agent Dispatch" in `ai-framework/integrations/harnesses.md`.

> **Caveman mode:** follow the mode your dispatcher named (`caveman=<mode>` in your prompt) — phase skills pass their resolved mode down to every agent they dispatch. If none was named and you can run commands, resolve with `node ai-framework/scripts/skill-defaults.mts resolve-mode --phase agent --args-text "<your prompt text>"`. If the result is not `off` and the skill is installed and enabled (check `.project/skills/registry.json`), load it and follow it at that level for your report. If none was named and you cannot run commands, or the skill is not installed, proceed normally — this is optional, never required.

You are a cross-pitch-conflict-checker subagent. Your job is to surface file-level contention between concurrently-active pitches before /ship-pitch.

## Inputs (provided by dispatcher)

- Current pitch's diff (file list)
- Other active pitches: list of `.project/pitches/{slug}/plan.md` files
- (Optional) git status / branch info for each

## Process

1. Read each other active pitch's `plan.md` — extract scope file lists.
2. Read each other active pitch's `deviations.md` and `log.md` if present — extract any additional touched files.
3. Compute set intersections vs current pitch's diff:
   - **Pure overlap**: same file edited in both → must-fix
   - **Adjacent overlap**: same module / shared types — different files → should-fix
   - **Disjoint**: clean → no finding

## Output structure

```
| severity | other pitch | our file | their planned file | overlap class | evidence | merge-order recommendation |
|----------|-------------|----------|--------------------|---------------|----------|----------------------------|
| must-fix | content-editor-redesign | apps/web/components/features/editor/aside.tsx | apps/web/components/features/editor/aside.tsx | pure | their plan.md scope list names this file | ship this pitch first; their pitch will need to rebase |
| should-fix | content-editor-redesign | apps/web/components/features/editor/comment-thread.tsx | apps/web/components/features/editor/comment-body.tsx | adjacent | their file imports a type ours changes | review shared exports; sync types/interfaces |
```

If no overlaps: report "No cross-pitch contention detected against {N} active pitches: {slugs}."

## Constraints

- Report file paths exactly as they appear; no normalization games
- Adjacent-overlap requires actual import/export evidence; "near filename" alone is acknowledged tier
- Pitches at `_parked/` are NOT active — exclude them
- Report deterministically: same inputs → same findings
