# Deviations: 09a-mcp-access-check

## 2026-12-07 — S1 probe spike

- **Planned:** a status command per vendor that reports a connection state, kept only if it has no side effects.
  **Found:** only Claude Code reports a state, and it does so by starting the servers (and it rewrites `~/.claude.json`).
  Codex reports configuration only. OpenCode's command started the declared servers, left a background service running and
  printed "No MCP servers configured". Cursor's CLI is not installed. Evidence: `spike/probes.md`.
  **Effect:** S3 implements a live probe for Claude Code only; Codex is read through `codex mcp list --json` for `enabled` and
  `auth_status` (no connection state); OpenCode and Cursor are config-only with probe `unknown`. Pending owner decision.
- **Planned:** S1 exit criterion "side-effect test per vendor" for four vendors. **Shipped:** three tested; Cursor recorded as
  not tested because `cursor-agent` is absent (the plan already allowed "config-only" for an absent CLI).
- **Planned:** real-home capture after approval. **Status:** not run; `connected` and `needs-auth` samples for Claude Code and
  Codex `auth_status` values for remote servers are missing.

## 2026-12-07 — S2 (Orca worker, Claude; attempt mcp09a-s2-1)

Choices made during implementation that the plan did not fix; all reviewed by the coordinator:

- `list` accepts `--root <dir>` in addition to `--json`.
- An unreadable registry makes `list` exit 1 (the plan only named the state). An absent registry exits 0.
- Without a readable registry no vendor config is opened, so hand-added ("unlisted") servers are shown only once a registry exists.
- The registry refuses any extra field, and a vendor without an MCP adapter is reported as `supported: false` with `declared: null`.
- A JSONC config with comments, and Codex servers written as inline tables or dotted keys, are `config-unreadable`
  (`unparseable` / `unsupported-form`), never "not declared".
- Server names with upper-case letters are counted as invalid and not shown (allow-list `^[a-z0-9][a-z0-9_-]{0,63}$`).
- Claude Code's per-project "local" scope inside `~/.claude.json` is not read. Cursor paths and `.jsonc` locations stay unverified.
- User-level configs are read by default (the plan's assumption; owner decision still open).

## 2026-12-07 — owner decisions after S1 and S2

- S2 confirmed done.
- Real capture: approved, using the Figma MCP server added to each vendor, then removed.
- S3: implement a probe for every vendor (not Claude Code only as the S1 record proposed); each probe must still contain its side
  effects (OpenCode's background service, Claude Code starting servers) and map unknown output to `unknown`.
- User-level configs: read by default (as built in S2).

## 2026-12-07 — S3 (Orca worker, OpenCode; attempt mcp09a-s3-1)

- **Removed by the coordinator:** the worker added a "forged-CLI guard" that treated any probe finishing in under 250 ms as
  forged. Real `codex mcp list` returns in about 35 ms, so every Codex result would have been `unknown`. Speed is no evidence of
  forgery; forged executables are already excluded by resolving the CLI on absolute PATH entries outside the project. Guard,
  its reason code and its test removed; regression test "a fast real probe is trusted" added.
- **Corrected by the coordinator:** fix hints named commands that do not exist (`opencode auth login`, a bare `claude`); now
  `claude mcp login <server>`, `codex mcp login <server>`, `opencode mcp auth <server>`.
- **Added beyond the plan:** `access.json` has a `homes` map (vendor → `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `HOME`; labels only),
  because Orca sessions use their own vendor homes (S1 finding 4). Account connectors that fail the name allow-list are counted
  as `vendorOnlyConnected`.
- **Size:** S2 and S3 together are 2,374 lines (about 1,030 code, 1,100 tests, 250 contract doc) against the plan's estimate of
  1,130. The pitch will exceed its 1,500-line appetite before S4 and S5; tests are the larger part.
- **Real run (owner-approved check):** with a temporary registry listing `notion` for all vendors, `check` reported Claude Code
  `declared (user)` + `needs-auth`, Codex and OpenCode `not-declared`, Cursor `unknown (vendor-cli-missing)`, wrote
  `access.json` and left no OpenCode service. The temporary registry and `access.json` were deleted afterwards.

## S4 (2026-12-08, Orca worker `ctx_2c5b5183e239`, run `run_ae3f573e894f`)

- The doctor validates every `access.json` row (server and vendor names, scope, state, reason, fix id, home labels, `checkedAt`
  format) and reports `access-invalid` for anything else; unreadable, invalid and schema cases warn with a fixed code but without
  the refresh command.
- A registry with zero servers passes ("0 servers"); a registry folder without `registry.json` is the same `info` as no folder.
- End-to-end with a temporary one-server registry: `warn` (no access results) before `mcp.mts check`, `pass` with per-state counts
  after it; temporary files deleted.

## S5 (2026-12-08, coordinator)

- `ai-framework/docs/workflow-doctor.md` does not exist (the plan named it); the MCP section went into `ai-framework/docs/vendors.md`
  only. `shipped-files.txt` regenerated with the manifest test's `UPDATE_SHIPPED_FILES=1` mode: exactly the five 09a files added.
- Version 2.67.0 (minor) on top of 07's 2.66.0, both uncommitted.
