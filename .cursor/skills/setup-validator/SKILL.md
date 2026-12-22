---
name: setup-validator
description: Verify that workflow setup generated complete project context, entry files, knowledge graph, and harness mirrors.
---

# Setup Validator

> **Recommended capability profile:** `fast` — deterministic validation of generated setup artifacts. Use the `standard` route, not a fast one, for confidential source or project context; the bundled OpenCode command is already pinned to it.

> **Caveman mode:** resolve with `node ai-framework/scripts/skill-defaults.mts resolve-mode --phase utility --args-text "$ARGUMENTS"` (the raw invocation text, as one argument). If the result is not `off` and the caveman skill is installed and enabled in `.project/skills/registry.json`, follow it at that level and pass the mode to every agent you dispatch; otherwise proceed normally.

Run `node ai-framework/scripts/setup-validator.mts` from the target project root after `/setup`.
It is read-only and validates the generated `.project/` layer, project-specific `AGENTS.md` and
`CLAUDE.md`, knowledge graph, pitch scaffold, Cursor mirrors, and the portable workflow doctor.

If it reports failures in the generated setup artifacts, re-run `/setup` and use its confirmation gates. A `Workflow doctor`
failure comes from the doctor it runs inside: run `/workflow-doctor` for those checks. Do not hand-write
generated context documents, entry-file mirrors, or knowledge graph artifacts to satisfy the
validator. Use `--json` for automation or `--no-color` for plain text. In a tool call it prints only non-passing lines and the summary; add `--verbose` only when you need every line.
