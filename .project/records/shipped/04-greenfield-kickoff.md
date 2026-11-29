---
slug: 04-greenfield-kickoff
shipped: 2026-11-28
schemaVersion: 1
---
# 04-greenfield-kickoff

An empty project can now be interviewed at setup and get an approved definition,
project documents and a first-version draft (2.60.0, 2.61.0, 2.63.0).
Saved draft and resume were cut. Instructions only; no live owner run.

- outcome: setup tells new from existing where it can, asks where it cannot, and offers the interview for new projects.
- docs: [setup guide](ai-framework/docs/setup.md), [readme](README.md)
- decisions: [detection](.project/knowledge/decisions/project-state-detection-asks-when-it-cannot-be-sure.md), [kickoff and recovery](.project/knowledge/decisions/kickoff-recovery-is-offered-only-for-missing-files-before-code-or-shaping.md), [no saved draft](.project/knowledge/decisions/greenfield-kickoff-ships-without-a-saved-draft.md)
- knowledge: [check before writing](.project/knowledge/patterns/check-a-project-before-an-install-writes-into-it.md), [install fixtures](.project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md), [behavior runs](.project/knowledge/patterns/give-a-behavior-run-one-user-turn-at-a-time-and-record-files-between-turns.md)
- code: [detector](ai-framework/scripts/project-state.mts), [kickoff skill](.claude/skills/project-kickoff/SKILL.md), [setup skill](.claude/skills/setup/SKILL.md)
- verification: [ship log](.project/runs/2026-11-28-greenfield-kickoff.md)
- followups: [backlog](.project/pitches/_followups.md)
- archive: [run log](.project/runs/2026-11-28-greenfield-kickoff.md)
