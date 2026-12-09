# Spike B1-S4a: environment references per vendor (docs check, 2026-12-08)

How each vendor lets a config entry name an environment variable instead of holding a value. Docs read on 2026-12-08 through
a fetch tool (partly summarized, so a test add in a temporary home confirms Claude, Codex and OpenCode during S4).

| Vendor | Stdio env | Remote header | Form | Source |
|---|---|---|---|---|
| Claude Code | `env: { "NAME": "${NAME}" }` | `headers: { "Authorization": "Bearer ${NAME}" }` | `${VAR}`, `${VAR:-default}` in command, args, env, url, headers; an unset variable stays literal | code.claude.com/docs/en/mcp |
| Codex | `env_vars = ["NAME"]` (forwarded from the parent environment); `env` holds literals only | `bearer_token_env_var = "NAME"`; `env_http_headers = { "Header" = "NAME" }` (shape inferred) | no string interpolation; variables named in their own keys | learn.chatgpt.com/docs/extend/mcp?surface=cli |
| OpenCode | `environment: { "NAME": "{env:NAME}" }` under `mcp.servers.<id>` (`type: local`, `command` array) | `headers: { "Authorization": "Bearer {env:NAME}" }` (`type: remote`, `url`) | `{env:VAR}`; unset becomes empty | opencode.ai/docs/mcp-servers, /config |
| Cursor | unverified | unverified | docs URL redirected off-host; not followed | — |

## Decision for S4

- Claude Code, Codex, OpenCode: secrets written as references in the forms above. Codex custom headers use `env_http_headers`.
- Cursor: no verified reference form, so an install whose chosen form needs a secret refuses Cursor with `secret-unsupported`;
  forms with no secret install normally. Revisit when Cursor's docs or CLI can be checked.
- Server `enabled`/`disabled` flags are not written.
