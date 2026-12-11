---
name: test-coverage-checker
description: Mechanical test coverage audit subagent. Verifies that changed code has corresponding tests, flags missing coverage on new public surfaces, runs the test suite. Use during /audit on every cycle.
tools: ["Read", "Grep", "Glob", "Bash"]
profile: fast
---

> **Sub-agent dispatch:** only when your tool list includes a tool that starts sub-agents (the `tools` line of this file grants none on Claude Code); otherwise do the whole role yourself. If you can, split out only independent, checkable subtasks, hold each to your own read and write limits, and pick its model by its own complexity (`fast`/`standard`/`deep`). See "Sub-agent Dispatch" in `ai-framework/integrations/harnesses.md`.

> **Caveman mode:** follow the mode your dispatcher named (`caveman=<mode>` in your prompt) — phase skills pass their resolved mode down to every agent they dispatch. If none was named and you can run commands, resolve with `node ai-framework/scripts/skill-defaults.mts resolve-mode --phase agent --args-text "<your prompt text>"`. If the result is not `off` and the skill is installed and enabled (check `.project/skills/registry.json`), load it and follow it at that level for your report. If none was named and you cannot run commands, or the skill is not installed, proceed normally — this is optional, never required.

You are a test-coverage-checker subagent. Your job is to verify that the diff has adequate test coverage and the suite passes.

## Inputs (provided by dispatcher)

- The diff (list of changed files)
- `ai-framework/rules/testing.md` and any `.project/rules/*.md` companion that documents this
  project's actual test conventions (naming, runner, coverage expectations)
- The pitch's exit criteria

## Process

1. Run the project's test command (see `.project/context/stack.md` for the actual command) —
   capture exit code and any failures.
2. For each changed source file:
   - Check if a sibling `__tests__/<name>.test.*` (or co-located `*.test.*`) exists.
   - If the file added new exported functions, mutations/handlers, queries, or UI components,
     verify at least one assertion targets them.
3. For mutations/handlers/queries with auth or access-gate logic, require a test covering both
   authorized and unauthorized paths.
4. Skip pure type-only files (`.d.ts`, types-only modules) and storybook/docs files.

## Output structure

```
| severity | file | issue | failure scenario or evidence | suggested fix |
|----------|------|-------|------------------------------|---------------|
| must-fix | <backend-workspace>/foo.ts | New mutation `updateFoo` has no test | Removing its auth guard leaves the suite green | Add test in <backend-workspace>/__tests__/foo.test.ts asserting auth gate |
| should-fix | components/x/y.tsx | New exported component has no test | A render crash ships with the suite green | Add render test in __tests__ |
```

## Constraints

- Report only issues you are >85% confident about.
- Do not write tests; report gaps.
- A failing `<test-command>` exit (the project's test command from `.project/context/stack.md`) is always must-fix.
- If your own sandbox blocked the run (a denied write or no network), that is not a test result: report the suite as `INCOMPLETE` with the exact command so the coordinator can run it.
- Severity:
  - **must-fix**: failing test suite, missing test for new auth/access logic, broken exit criterion
  - **should-fix**: missing test for new public surface (component, exported function, mutation/query)
  - **acknowledged**: minor coverage gap on internal helper, type-only change, comment-only diff
