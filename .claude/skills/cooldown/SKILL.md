---
name: cooldown
description: Periodic learning surface. Promotes recurring issues → patterns → rules, triages the followups backlog into candidate pitches, reviews parked pitches, archives stale knowledge. Runs every 5 ships.
---

# Cooldown

> **Recommended capability profile:** `standard` — pattern-promotion judgment. Select an available model using `ai-framework/integrations/harnesses.md`.

> **Caveman mode:** resolve with `node ai-framework/scripts/skill-defaults.mts resolve-mode --phase cooldown --args-text "$ARGUMENTS"` (the raw invocation text, as one argument). If the result is not `off` and the caveman skill is installed and enabled in `.project/skills/registry.json`, follow it at that level and pass the mode to every agent you dispatch; otherwise proceed normally.

## Execute

Runs automatically after 5 completed ships since the last cooldown, or manually: `/cooldown`, `--force` to run early, `--skip` to defer with a logged reason. Follow `ai-framework/workflow/phases/5-cooldown.md`. If that file or a named section is missing, stop and report it.

- Before starting, read **Adaptive frequency** (the counting rule) and **Activities (in order)**, and run them in order: knowledge health audit, issue → pattern → rule promotion, parked pitches review, followups triage, report.
- Before applying anything, read **Confirmation gate** and **Output** there: the user approves each promotion, archive, revival and followup bundle individually, and unapproved items stay as they are. Rebuild the graph with `node ai-framework/scripts/graphify.mts` after any knowledge change. The transition is user-directed.
