# Token Consumption

← [Back to README](../../README.md)

## ccusage report

The token report reads usage numbers that your agents already keep in their local logs, with a pinned copy of
[ccusage](https://github.com/ryoppippi/ccusage).

```sh
node ai-framework/scripts/token-tool.mts install   # once per machine: pinned ccusage, checksums checked
node ai-framework/scripts/token-tool.mts verify    # offline: re-hashes the installed files
node ai-framework/scripts/token-usage-report.mts   # runs ccusage, joins to pitches, writes the draft
```

`install` fetches the exact version in `ai-framework/integrations/ccusage.pin.json` (the `ccusage` package and the
binary for your platform) from the npm registry. It checks each package's pinned sha512 before writing anything,
unpacks the tarballs itself, and never runs npm or an install script. Files land in `.project/tools/ccusage/<version>/`
with a receipt of every file's hash. That folder is Git-ignored; the doctor's `.gitignore (token tool)` and
`token tool` checks report a missing rule or a changed file.

**What `report` reads and what it never does**

- It runs ccusage once each for Claude Code, Codex and OpenCode, always with `--offline --json` and the pinned empty
  config `ai-framework/integrations/ccusage.config.json`. It runs from an empty temp folder, so no `ccusage.json` is
  picked up from the project.
- Telemetry is off: the environment holds only `HOME`, `TZ`, `DO_NOT_TRACK=1`, `CCUSAGE_TELEMETRY_DISABLED=1` and the
  vendor folders `CLAUDE_CONFIG_DIR`, `CODEX_HOME` and `OPENCODE_DATA_DIR` when you set them. Proxies, `NODE_OPTIONS`
  and `PATH` are dropped. No network is used at report time.
- ccusage reads your agents' local logs for usage numbers only: tokens, cost, model, session id and time. The report
  keeps no prompt or response text and never stores the Claude project path.
- It never reads or stores a vendor credential or session token.

**Outputs** (all Git-ignored, local to this machine)

- `.project/metrics/tokens.toon`: the joined numbers, by pitch and vendor. There is no phase split.
- `.project/reports/tokens.explainer.json` and `tokens.chart.json`: the Archify draft. The report never overwrites one
  it did not write.
- `.project/reports/tokens.html`: the page. With [Archify](../integrations/state-report.md) installed, `report` prints
  the two commands to run, `validate explainer` then `deliver explainer`, with `ARCHIFY_UPDATE_CHECK_DISABLED=1`.
  Without Archify it writes `.project/reports/tokens.md` as a preview instead.

**Reading the numbers**

- Claude is filtered to this project. Codex and OpenCode logs carry no project, so their totals cover all projects on
  this machine, and the page says so.
- A session counts toward a pitch only when the session ledger (`.project/metrics/session-ledger.jsonl`) names its exact
  vendor and session id. The ledger is written by the workflow hooks when a phase starts. **Attribution starts when
  the ledger starts**; earlier usage stays `(unattributed)` with its date window. Sessions are never matched by time.
- Codex has no capture hook yet, so its sessions stay `(unattributed)`. OpenCode logs carry no timestamps, so its
  window is "not reported".
- `Unpriced` (ccusage has no price for the model) and `Unreported` (the log has no value) are counted apart and never
  read as zero. A Codex session priced with a fallback model is marked as such.
- **Cursor is not tracked.** It keeps no local token log, and reading its session token would break the credentials
  rule.
- Prices come from the pinned ccusage version. Bumping the pin in `ccusage.pin.json` is a normal reviewed change.

## Upgrading from the old collector

The old hook-based collector is gone. Run bundle-sync with `--apply` to update an instance. It removes direct hook
commands that ran the old collector from `.claude/settings.json` and `.codex/hooks.json`, reports wrapped ones for
manual merge, and points `.opencode/opencode.json` at `./plugins/workflow-capture.ts`. If the old plugin file is
still there, rerun `--apply --prune` with the original `--base-ref`.

Old `.project/metrics/token-consumption.{json,md,html}` and `.token-consumption.lock` files are no longer read or
written and block nothing. Leave them or move them aside. Their totals are not migrated; usage numbers come only from
the ccusage report above.

For sessions, agents, skills, phases, pitches, gates and audits, see the
[workflow usage collector](../integrations/workflow-metrics.md).
