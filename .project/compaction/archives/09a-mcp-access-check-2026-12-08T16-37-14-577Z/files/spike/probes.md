# S1 probe spike: vendor MCP status commands

**Date**: 2026-12-07 • Machine: macOS (Darwin 27.2.0) • Method: each command was run with `env -i`, a temporary `HOME`
(and XDG / `CODEX_HOME` pointing into it), a temporary project as cwd and `PWD`, stdin closed (`</dev/null`), and marker MCP
servers (`/bin/sh -c "touch <marker>; sleep 2"`) declared at user and project scope. A marker file appearing means the vendor
CLI started that server. No real-home capture has been run yet; it needs the owner's approval per vendor (see the end).

## Summary

| Vendor | Status command | Starts declared servers? | Other side effects | Gives a connection state? | S3 decision |
|---|---|---|---|---|---|
| claude-code | `claude mcp list` | **Yes** in a trusted folder (both markers appeared; HTTP servers are contacted). No in an untrusted folder. | Rewrites `~/.claude.json` and adds a backup under `~/.claude/backups/` | Yes, per server | Probe allowed only as the explicit `check`; documented as "Claude Code starts the servers itself". |
| codex | `codex mcp list --json` | No (no marker, no child left) | None seen | **No**: only `enabled` and `auth_status` | Config-level answer only: connection state is `unknown`, with `enabled` and auth mapped where present. |
| opencode | `opencode mcp list` | **Yes** (both markers appeared) while printing "No MCP servers configured" | Left `opencode serve --service` listening on a loopback port; created a database, log and `service.json` | Not reliably (output contradicted what it started) | **Config-only, probe `unknown`.** Do not run it from `check`. |
| cursor | none available (`cursor-agent` is not installed) | not tested | not tested | not tested | Config-only, probe `unknown`. |

## Vendor: claude-code

- **Version**: 2.1.337. **Status command**: `claude mcp list` (text only; no JSON flag in `claude mcp --help`).
- **cwd / PWD rule**: reads the project from the working directory; run with cwd and `PWD` set to the project root.
- **stdin rule**: returned with stdin closed. **Prompts**: none seen.
- **Config paths**: user `~/.claude.json` (`mcpServers`, and per-project state under `projects.<abs path>`); project `.mcp.json`
  (`mcpServers`). `CLAUDE_CONFIG_DIR` relocates the user config (this Orca session uses a profile directory), so the reader must
  honour it. **To confirm in S3**: where `--scope local` servers live inside `projects.<path>`.
- **Side-effect result**:
  - Untrusted folder: exit 0 in 1 s, no marker, no child left. The user config file was rewritten and a backup was created.
  - Trusted folder (`hasTrustDialogAccepted` and the project server enabled in the temporary config): exit 0 in 5 s, **both marker
    files created**, and the dead HTTP server was contacted. No child left after 8 s.
  - The CLI's own help states this: approved servers are health-checked; in a folder that is not trusted, stdio servers are not started.
- **Output samples** (placeholders for names and paths; one line per server, `<name>: <command or URL> - <status>`):
  - `srv: <command line> - - Not checked (folder not trusted; run \`claude\` here)` → `needs-approval`
  - `srv: <command line> - ⏸ Pending approval (run \`claude\` to approve)` → `needs-approval`
  - `srv: <command line> - ✘ Failed to connect — CONNECTION_CLOSED: Connection closed` → `failed`
  - `srv: <url> (HTTP) - ✘ Failed to connect — ECONNREFUSED: …` → `failed`
  - Connected and needs-auth lines were **not captured** (they need a real server); S3 must treat any line it does not recognise
    as `unknown`.
- **Hazard for the parser**: every line prints the server's full command line or URL, which can hold tokens. Parse the name (text
  before the first `: `) and the status after the last ` - `; never store or print the middle.

## Vendor: codex

- **Version**: codex-cli 0.174.0. **Status command**: `codex mcp list --json`.
- **cwd / PWD rule**: a `[mcp_servers.*]` table in the temporary project's `.codex/config.toml` was **not** listed (untrusted
  project); only the user config was. Whether a trusted project's table is listed is unconfirmed.
- **stdin rule**: returned with stdin closed in under 1 s. **Prompts**: none.
- **Config paths**: user `$CODEX_HOME/config.toml` (default `~/.codex/config.toml`), tables `[mcp_servers.<name>]`; project
  `.codex/config.toml`, same tables, read only for trusted projects.
- **Side-effect result**: no marker, no child left, no new file.
- **Output sample** (JSON array; fields per server): `name`, `enabled`, `disabled_reason`, `transport.type`, `transport.command`,
  `transport.args`, `transport.env`, `transport.env_vars`, `transport.cwd`, `startup_timeout_sec`, `tool_timeout_sec`,
  `auth_status` (seen: `"unsupported"` for a stdio server).
- **State mapping**: there is no connection state. Listed and enabled → probe `unknown` with reason `vendor-reports-config-only`;
  `enabled: false` → `failed` with reason `disabled`; an `auth_status` meaning "not logged in" → `needs-auth` (value not captured
  yet; unknown values stay `unknown`).
- **Hazard**: the JSON carries `args` and `env`. Read `name`, `enabled`, `auth_status` and `transport.type` only.

## Vendor: opencode

- **Version**: v2.4.5. **Status command tried**: `opencode mcp list` and `opencode mcp list --standalone`.
- **cwd / PWD rule**: OpenCode reads `PWD` (known issue `a-headless-cli-follows-pwd-not-the-process-cwd`); both were set.
- **stdin rule**: returned with stdin closed in 1 s. **Prompts**: none.
- **Config paths**: user `$XDG_CONFIG_HOME/opencode/opencode.json` (default `~/.config/opencode/opencode.json`), key `mcp`;
  project `opencode.json` at the project root (this repository keeps `.opencode/opencode.json`), key `mcp`. **To confirm in S3**:
  which of the two project locations OpenCode 2 reads.
- **Side-effect result**:
  - Default mode: printed `No MCP servers configured`, exit 0, yet **both marker files were created** within seconds, and a
    background `opencode serve --service` process stayed listening on a loopback port. It also created a database, a log and
    `service.json` in the temporary home. The service was stopped with `opencode service stop` in the same environment, and
    `opencode-service.mts free` then reported `free`.
  - `--standalone`: printed `No MCP servers configured`, exit 0, no marker, no process left. It reported nothing useful.
- **Decision**: no side-effect-free status command that reports a state was found. OpenCode is config-only; probe state `unknown`
  with reason `no-safe-status-command`. A leftover service would also block the next Orca OpenCode worker
  (`orca-vendors.md`, "OpenCode port before the first OpenCode worker").

## Vendor: cursor

- **Status command**: none. `cursor-agent` is not on `PATH` on this machine, so nothing was run.
- **cwd / PWD rule, stdin rule, prompts, side-effect result, output sample**: not tested.
- **Config paths** (from Cursor's documentation, unverified here): user `~/.cursor/mcp.json`, project `.cursor/mcp.json`, key
  `mcpServers`.
- **Decision**: config-only; probe state `unknown` with reason `vendor-cli-missing`.

## What this changes in the plan

1. Only Claude Code yields a real connection state, and it gets it by starting the servers. The pitch's no-go "starting MCP
   servers" holds for our scripts, but `check` on Claude Code causes the vendor to start them. `integrations/mcp.md` and the
   `check` output must say so, and `check` must stay an explicit command (never the doctor, never automatic).
2. Codex, OpenCode and Cursor are config-level only. For them `access.json` records `declared` plus probe `unknown` with a
   reason. Part B (`10-mcp-aware-routing`) must decide whether "declared, state unknown" is enough to route to those vendors;
   under its current rule ("unknown is not access") only Claude Code would ever qualify.
3. `claude mcp list` rewrites the user's `~/.claude.json`. That is a write to a user file caused by a read-only command.

## Real-home capture (not run)

Still missing: the `connected` and `needs-auth` lines for Claude Code, and Codex's `auth_status` values for a remote server.
Capturing them means running `claude mcp list` in a trusted project with the owner's real config, which starts every one of the
owner's approved MCP servers once. Not run without approval.

## Real capture with the Figma MCP server (2026-12-07, owner-approved)

The owner approved one real capture: add the remote Figma server (`https://mcp.figma.com/mcp`, HTTP, OAuth) to each vendor, read
each status command, then remove it. Run inside an Orca coordinator session, so the vendor homes were Orca's profile directories
(`CLAUDE_CONFIG_DIR` and `CODEX_HOME` point under `~/Library/Application Support/orca/…`), not `~/.claude.json` and `~/.codex`.

| Vendor | Added with | Status output for Figma (not logged in) | Maps to | Removed with |
|---|---|---|---|---|
| claude-code | `claude mcp add -s local -t http figma <url>` (written to `projects.<abs path>.mcpServers` in `$CLAUDE_CONFIG_DIR/.claude.json`) | `figma: <url> (HTTP) - ! Needs authentication`; `claude mcp get figma` prints `Scope: Local config (private to you in this project)` and `Status: ! Needs authentication` | `needs-auth` | `claude mcp remove figma -s local` |
| codex | `codex mcp add figma --url <url>`: wrote `[mcp_servers.figma]` with `url = …`, then **blocked waiting for an OAuth browser login** (killed after 60 s; the entry stayed) | `codex mcp list --json`: `enabled: true`, `auth_status: "not_logged_in"`, `transport.type: "streamable_http"` | `needs-auth` | `codex mcp remove figma`; config hash identical to before |
| opencode | `opencode mcp add figma --url <url> --global`: wrote `~/.config/opencode/opencode.jsonc` with the server under **`mcp.servers.figma`** (`type: "remote"`) | `opencode mcp list` and `--standalone`: `No MCP servers configured` (wrong); the default mode started `opencode serve --service` again | `unknown` (`vendor-list-disagrees`) | no `mcp remove` command; the `mcp` block was deleted by hand, other keys kept |
| cursor | not run (no CLI) | — | `unknown` | — |

Other samples from the same `claude mcp list` (names and status only): eight `claude.ai <Name>` connectors printed
`✔ Connected` → `connected`; a configured `notion` server printed `! Needs authentication`.

### Findings that change S2 and S3

1. **OpenCode 2.4.5 nests servers under `mcp.servers.<name>`.** The S2 reader takes the keys of `mcp`, so it would report a
   server called `servers`. S3 must read `mcp.servers` (and keep `mcp.<name>` only if an older OpenCode is still found to use it).
2. **Claude Code "local" scope is where `claude mcp add` writes by default**: `projects.<absolute project path>.mcpServers`
   inside the user config. S2 does not read it. S3 should read that one project's entry (names only) as scope `local`.
3. **claude.ai connectors** (`claude.ai Gmail`, …) are account-level, appear only in `claude mcp list`, and their names fail the
   allow-list (spaces and a dot). `check` must report them as vendor-only servers without breaking the name rules (for example
   count them, or normalise to a separate allow-listed form).
4. **Orca sessions use their own vendor homes.** A worker reads the config under the profile Orca gives it, which may differ from
   the user's normal home. `access.json` must record which home each result came from; pitch 10 must probe in the worker's
   environment, not the coordinator's.
5. **Codex `mcp add` for an OAuth server blocks on a browser login.** Not an S3 issue; `09b-manage-mcp` must run it with a
   timeout or a no-login option and tell the user to run `codex mcp login`.
6. **OpenCode has no `mcp remove`.** `09b-manage-mcp` must edit the config itself.

## Second Figma run through `mcp.mts check` (2026-12-07, owner-requested)

Figma added again to claude-code (local), codex (user) and opencode (user); temporary registry listed it for all four vendors.
This time the owner completed the Codex OAuth login in the browser. `list` found all three declarations at the right scope and
home, and reported the hand-added `notion` as unlisted. `check` gave: claude-code `needs-auth` with the `claude-login` fix;
codex `unknown (vendor-reports-config-only)`; opencode `unknown (vendor-list-disagrees)`; cursor `unknown (vendor-cli-missing)`.
Removed afterwards (`claude mcp remove`, `codex mcp logout` + `codex mcp remove`, OpenCode config restored from backup); Codex and
OpenCode config hashes match the pre-test backups; OpenCode port free.

7. **Codex `auth_status: "o_auth"` after login means credentials are stored, not that the server answered.** `codex mcp list`
   never connects, so a logged-in Codex server stays `unknown`. Correct under "unknown is not access", but pitch 10 will never
   route an MCP scope to Codex unless a Codex command that really connects is found, or the state model gains an
   "authenticated, unverified" level. Carry to `10-mcp-aware-routing` critique.
