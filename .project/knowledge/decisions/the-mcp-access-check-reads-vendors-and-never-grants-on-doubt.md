---
id: the-mcp-access-check-reads-vendors-and-never-grants-on-doubt
type: decision
status: accepted
created: 2026-12-08
updated: 2026-12-08
tags: [mcp, vendors, probes, workflow-doctor, access-check, workflow-tooling]
related: [a-vendor-status-command-is-not-a-read-only-probe, a-writer-reinspects-the-target-at-the-publish-step, allow-list-untrusted-labels-at-ingest-and-at-render, untrusted-text-reaches-the-terminal-through-error-messages, local-eval-data-is-gitignored]
alternatives: [one-pitch-for-access-install-and-routing, live-probes-from-the-doctor, probe-claude-code-only]
source: 09a-mcp-access-check
---

# Decision: the MCP access check reads vendor configs and CLIs, and every doubtful answer is `unknown` (2.67.0)

## Summary
2.67.0 (2026-12-08), the read-only first part of the MCP work. A project lists the servers it expects in
`.project/mcp/registry.json` (moved into `ai-workflow.toon` by 2.68.0). `mcp.mts list` shows offline which vendor configs
declare each server; `mcp.mts check` asks each installed vendor CLI and saves one state per server and vendor in
`.project/mcp/access.json` (Git-ignored, like [[local-eval-data-is-gitignored]]). The doctor's `MCP access` check is offline: it
warns when results are missing, stale, incomplete or unreadable, and requires every expected server and vendor pair.

## Decision
- **Split from the original pitch** at critique: access check here, install and connect in `09b-manage-mcp`, routing in
  `10-mcp-aware-routing`. The first version is kept in the archive as `pitch-v1-before-split.md`.
- **Probe spike before any parser** in temporary homes, then two owner-approved real runs with the Figma server. The vendor
  status commands do more or less than their names say; see [[a-vendor-status-command-is-not-a-read-only-probe]].
- **A probe for every vendor** (owner, after S1 and S2), each containing its side effects and mapping unknown output to
  `unknown`. Codex configuration-only rows (`auth_status: "o_auth"` means stored credentials, not a reachable server) and OpenCode
  2.4.5 are `unknown`; Cursor is `unknown (vendor-cli-missing)` with no CLI. Unknown never grants access.
- **`claude mcp list` kept with a warning** (owner): it can rewrite Claude's user config and start already-approved servers, so
  two no-gos (no vendor config writes, no server starts) hold only partly. `check` prints a warning first and the contract says so.
- **Unreadable is its own outcome.** A JSONC config with comments, Codex inline tables or dotted keys, malformed TOML and oversize
  files are `config-unreadable`, never "not declared". Empty or unrecognised vendor output is `unknown`.
- **Only names and states are kept.** No args, env or headers are copied; no `.env` reads; CLI text is never echoed raw. Server
  names follow `^[a-z0-9][a-z0-9_-]{0,63}$`; account connectors that fail it (claude.ai's) are counted as vendor-only. See
  [[allow-list-untrusted-labels-at-ingest-and-at-render]] and [[untrusted-text-reaches-the-terminal-through-error-messages]].
- **Vendor CLIs are resolved on absolute PATH entries outside the project;** the child PATH drops project entries. A worker's
  "faster than 250 ms means forged" guard was removed: real `codex mcp list` answers in about 35 ms, and speed is no evidence.
- **`access.json` records each vendor's home** (`CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `HOME`, labels only), because Orca sessions use
  their own vendor homes. Pitch 10 must probe in the worker's environment, not the coordinator's.
- **The `access.json` writer is confined and version-checked** (audit cycles 1 to 3): folder levels and the project root pinned
  and rechecked, the temporary file and destination compared by identity, size and mtime before the rename, fallback rename only
  after every recheck. See [[a-writer-reinspects-the-target-at-the-publish-step]].
- Fix hints name real commands: `claude mcp login <server>`, `codex mcp login <server>`, `opencode mcp auth <server>`.

## Findings carried to later pitches
- OpenCode 2.4.5 nests servers under `mcp.servers.<name>`; Claude Code's default `local` scope lives in
  `projects.<absolute path>.mcpServers` in the user config.
- `09b`: Codex `mcp add` for an OAuth server blocks on a browser login; OpenCode has no `mcp remove`, so its config is edited.
- `10`: still needs a Codex command that really connects, and maybe a read-only Claude alternative.

## Limits and open items
- Size: S2 and S3 alone were about 2,370 lines against a 1,500-line appetite, mostly tests. `ai-framework/docs/workflow-doctor.md`
  does not exist; the MCP section went into `docs/vendors.md`.
- The cycle-3 fixes were not independently reviewed (loop limit). In cycle 2 the security reviewer placed the planted defect at the
  wrong line, so that review is recorded as not independent.
- Writer limits: an edit within one file-system time tick with the same size is not detected; one system call before the rename.
- Deferred audit items (quadratic unlisted-server scan, Codex names not filtered at intake, `vendorOnly` wording, ownership marker
  before replacing `access.json`, TOML four-quote strings, untested guards) live in the pitches followups file, section
  "From the 09a-mcp-access-check audit (2026-12-08)".

## References
- Ship-time log: `.project/runs/2026-12-08-09a-mcp-access-check.md`
- Contract: `ai-framework/integrations/mcp.md`; vendor notes `ai-framework/docs/vendors.md`
