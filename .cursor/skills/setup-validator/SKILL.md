---
name: setup-validator
description: Verify that workflow setup generated complete project context, entry files, knowledge graph, and harness mirrors.
---

# Setup Validator

> **Recommended capability profile:** `fast` — deterministic validation of generated setup artifacts. Use the `standard` route, not a fast one, for confidential source or project context; the bundled OpenCode command is already pinned to it.

> **Caveman mode:** resolve via `node ai-framework/scripts/skill-defaults.mts resolve-mode --phase utility --args-text "$ARGUMENTS"` (pass the raw, unparsed invocation text — the script extracts a `caveman=<mode>` token if present and ignores everything else; no `caveman=` mention is not an error, it just falls through to the instance/bundle default). If not `off` and the skill is installed and enabled (check `.project/skills/registry.json`), load it and follow it at that level before this skill's other instructions; pass the same resolved mode to any subagent this skill dispatches. If not installed, proceed normally — this is optional, never required.

Run `node ai-framework/scripts/setup-validator.mts` from the target project root after `/setup`.
It is read-only and validates the generated `.project/` layer, project-specific `AGENTS.md` and
`CLAUDE.md`, knowledge graph, pitch scaffold, Cursor mirrors, and the portable workflow doctor.

If it reports failures in the generated setup artifacts, re-run `/setup` and use its confirmation gates. A `Workflow doctor`
failure comes from the doctor it runs inside: run `/workflow-doctor` for those checks. Do not hand-write
generated context documents, entry-file mirrors, or knowledge graph artifacts to satisfy the
validator. Use `--json` for automation or `--no-color` for plain text.
