---
name: workflow-doctor
description: Diagnose the installed AI workflow and safely restore missing project-template artifacts without overwriting project files.
---

# Workflow Doctor

> **Recommended capability profile:** `fast` for deterministic diagnostics. Use the `standard` route, not a fast one, for confidential source or project context; the bundled OpenCode command is already pinned to it.

> **Caveman mode:** resolve with `node ai-framework/scripts/skill-defaults.mts resolve-mode --phase utility --args-text "$ARGUMENTS"` (the raw invocation text, as one argument). If the result is not `off` and the caveman skill is installed and enabled in `.project/skills/registry.json`, follow it at that level and pass the mode to every agent you dispatch; otherwise proceed normally.

Run `node ai-framework/scripts/workflow-doctor.mts` from the project root. It validates phase skills, canonical role prompts, native adapters, configured model routes, hooks, templates, and the knowledge graph. It uses its own Graphify script to check the project. Under Bun, the doctor and setup validator parse TypeScript with macros disabled. They warn about files they could not parse safely, and about every file on older Node versions without type stripping. Set `AI_WORKFLOW_RUNNER=node` with a Node version that supports type stripping to check those files.

OpenCode adapter checks are static by default. Use `--live-opencode` with Node only in a trusted project. It runs `opencode debug config`, which can load and run project plugins and leave an OpenCode service running. When no OpenCode worker is active, use `node ai-framework/scripts/opencode-service.mts free` to stop the service.

Use `--fix` only after the user approves restoring missing `.project` files from `ai-framework/templates/project/`. The repair mode never overwrites existing files, does not create `.project` when setup has not been approved, and does not change credentials or provider configuration.

Report the script's readiness verdict first, then failures, repairs, and any manual setup action still required. The default output includes the full per-artifact report.
