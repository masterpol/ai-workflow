---
id: a-migration-removes-only-a-command-it-can-prove-is-entirely-its-own
type: pattern
created: 2026-12-10
updated: 2026-12-10
tags: [migration, hooks, bundle-sync, config, workflow-tooling]
related: [edit-one-block-of-an-owner-edited-file, a-gate-must-not-trust-its-own-author]
source: 12-ccusage-token-tracking
confidence: medium
---

# Pattern: a migration removes a hook only when the whole command is provably the bundle's own

## Summary

Pitch 12 Track B retired the token collector. Sync then had to remove its hook lines from projects' `.claude/settings.json`
and `.codex/hooks.json`. The first version of `runtime/migrate.mts` matched the collector's file name anywhere in a command.
It refused only `;`, `|` and `&&`. The audit showed that it deleted commands that also ran the owner's own work:
- `… & mine.sh`, `$(…)` and backticks
- redirections
- an env prefix such as `FOO=$(x)`
- an absolute path
- a file such as `token-report.mjs.wrapper.mjs`

The rule:

- Prune only when the entire command is a plain `node`/`bun` run (optional literal env prefix and `--flags`), and its
  operand is exactly the bundle's relative script path (`$CLAUDE_PROJECT_DIR/`, `./`). Anchor the path at both ends.
- Treat any shell control, redirection or substitution as compound. The one allowed substitution is a fixed spelling the
  bundle itself shipped, such as `$(git rev-parse --show-toplevel)`. Replace it with a placeholder before the test, never by
  widening the test.
- Keep everything else and report it as manual. Never drop it silently. The same rule covers other shapes of the same entry,
  such as an OpenCode plugin listed as a tuple or an object.
- Remove only groups or events that this prune emptied. Keep a group the owner had already left empty.
- Test each refused shape, including the bundle's own old spelling, so that tightening the rule cannot break the upgrade
  path.

See [[edit-one-block-of-an-owner-edited-file]] for the matching rule on writes.
