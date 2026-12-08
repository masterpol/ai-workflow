# Spike S0: vendor CLI MCP writes in temporary homes (2026-12-08)

Versions: Claude Code 2.1.339, codex-cli 0.174.0, opencode v2.4.5; `cursor-agent` not installed. Every run used a temporary `HOME`,
`CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `XDG_CONFIG_HOME` and project, closed stdin, and a timeout. Script and raw output (not kept):
the session scratchpad `spike09b/run.py`, `out.txt`. Server URL `https://example.invalid/mcp`; no server was started.

**Real configs unchanged:** SHA-256 (first 12) before and after were identical for `~/.claude.json` `f78f51068064`,
`$CLAUDE_CONFIG_DIR/.claude.json` `2ca6e32798ea`, `~/.codex/config.toml` `8bd499a73ef0`, `$CODEX_HOME/config.toml` `c28cdeefde0c`,
`~/.config/opencode/opencode.jsonc` `310c9982eb1a`; `~/.cursor/mcp.json`, `~/.config/opencode/opencode.json` and this repository's
`.mcp.json` stayed absent.

## Results

| Vendor | Case | Exit | Non-interactive | On-disk outcome |
|---|---|---|---|---|
| claude-code | add stdio, `-s project` | 0 | yes | writes `<project>/.mcp.json` `mcpServers.docs` |
| claude-code | add http, `-s project` | 0 | yes | same file, `type: http`, URL stored |
| claude-code | add stdio, `-s local` | 0 | yes | `$CLAUDE_CONFIG_DIR/.claude.json` → `projects.<abs project>.mcpServers` |
| claude-code | add stdio, `-s user` | 0 | yes | `$CLAUDE_CONFIG_DIR/.claude.json` → top-level `mcpServers` |
| claude-code | add a name that exists | **1** | yes | refused: "already exists in .mcp.json"; file unchanged |
| claude-code | remove `-s project` / `-s local` / `-s user` | 0 | yes | entry removed; an empty `.mcp.json` stays as `{"mcpServers": {}}` |
| claude-code | remove a missing name | **1** | yes | "No MCP server named …"; nothing changed |
| claude-code | remove without `-s` | 0 | yes | removed from the first scope that had it (project here): scope must always be passed |
| codex | add stdio | 0 | yes | `$CODEX_HOME/config.toml` only ("global"); **no project scope** |
| codex | add a name that exists | **0** | yes | **silently replaced** the existing entry |
| codex | add `--url` (unresolvable host) | 0 | yes | added at once with "may or may not require login"; the 09a capture showed a real OAuth server **blocks** in `add` until killed, with the entry left |
| codex | remove | 0 | yes | entry removed; the file is left at 0 bytes |
| codex | remove a missing name | **0** | yes | "No MCP server named …": exit status does not say whether anything was removed |
| opencode | add stdio / url, project | 0 | yes | writes `<project>/opencode.json` `mcp.servers.<name>` (`type: local` with `command` array, or `type: remote` with `url`) |
| opencode | add a name that exists | **0** | yes | **silently replaced** (command changed) |
| opencode | add `--global` | 0 | yes | `$XDG_CONFIG_HOME/opencode/opencode.json` (`.json`, even when the user has `.jsonc`) |
| opencode | remove | 1 | — | **no remove command** (prints help) |
| cursor | all | — | — | `cursor-agent` absent; no CLI write path verified |

Limit: "interruption" was not reproduced here (the unresolvable URL never blocked); the 09a real capture is the evidence that
`codex mcp add --url` can block on OAuth and leave its entry after a kill.

## Recommendations for A2 (sizing)

1. **Claude Code:** use `claude mcp add/remove -s <scope>` for all three scopes; always pass `-s`; treat exit 1 on add as "exists"
   and on remove as "missing", then reread the file to confirm (K18). Its writes to `.claude.json` are Claude's own, which also
   answers R5 for Claude.
2. **Codex:** use `codex mcp add/remove` for its single (global) scope, but **never trust the exit status**: before add, refuse if
   the name exists (the CLI would silently replace it); after remove, reread `config.toml` to confirm. URL adds must run with a
   timeout and stdin closed, and a timeout means "pending, reread". There is no project scope, so a Codex server is always
   machine-wide: removal needs the user-scope confirmation.
3. **OpenCode:** `add` works for project and global scopes but silently replaces; there is no `remove`. Removal (and any edit)
   needs our own guarded JSON writer for `opencode.json`/`opencode.jsonc` that patches only `mcp.servers.<name>`; note `add
   --global` writes `.json` beside an existing `.jsonc`, so A2 should write through our writer for OpenCode in both directions.
4. **Cursor:** no CLI here: our own guarded writer for `.cursor/mcp.json` (project) and `~/.cursor/mcp.json` (user), unverified
   against a real Cursor until one is installed.

Sizing effect: A2 needs one shared JSON entry writer (OpenCode and Cursor) and CLI wrappers for Claude and Codex with reread
confirmation; no TOML writer (Codex goes through its CLI).
