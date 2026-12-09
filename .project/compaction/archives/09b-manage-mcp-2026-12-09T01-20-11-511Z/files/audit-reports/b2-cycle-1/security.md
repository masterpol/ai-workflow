# security-reviewer — 09b track B2 (2.72.0), cycle 1

Verdict: BLOCK. Suite red (1 of 6 connect tests fails: the canary). Hostile fixtures under the copy's `tmp-review/` only,
injected `runSync`, temp HOME, stub PATH; no real CLI, no network.

## Findings
| tier | file:line | issue | scenario | fix |
|---|---|---|---|---|
| must-fix | `mcp-connect.mts:116` | empty value treated as set (contract: "unset or empty") | `mcp-connect.test.mts` pass 5 fail 1 at :132 | `!deps.proc.env[name]`; docstring line 4 |
| should-fix | `mcp-connect.mts:75-106` | `codexNames` line scan ignores `"""`/`'''` strings and keeps collecting an unclosed `env_vars = [` across headers and statements: can print a config value and names from another server's text | fixture: `[mcp_servers.other]` `description = """` `[mcp_servers.figma]` `bearer_token_env_var = "SMUGGLED_FROM_STRING"` `"""` `[mcp_servers.figma]` `env_vars = ["A_OK",` `TOKEN = "SECRETINARRAYUPPER"` `]` → `unsetVariables: ["A_OK","SECRETINARRAYUPPER","SMUGGLED_FROM_STRING"]` | track multi-line strings; abort a pending array at a header or statement; or read names from the parsed entries; add both fixtures as tests |
| should-fix | `.claude/skills/manage-mcp/SKILL.md:34-38,83-88` | skill runs `check`/`connect` unasked; the Claude probe starts approved servers and rewrites `~/.claude.json` (knowledge: a vendor status command is not a read-only probe); warning printed only after the probe | every hostile run with claude-code shows the warning on stderr after the fact | tell the human and get approval before the first `check`/`connect`; offer `--vendor` to leave Claude out |
| nit | SKILL.md:85 | `--json` carries the fix id, not its text; agent may paraphrase | — | show text mode or the fix table |
| nit | `mcp-connect.mts:94-102` | misses inline-table, quoted-key and dotted `env_http_headers.X =` names; lowercase names dropped silently (no leak) | `codexInline` → `["SUB_OK"]` only | same switch as above |
| nit | `mcp-connect.mts:189-197` | `--root --json figma` takes `--json` as the root (ENOENT, exit 2); repeated flags keep the last | `tmp-review/root.mts` | reject `--`-prefixed values and repeats |
| nit | `mcp-connect.mts:123-127` | a refused or invalid previous access.json is overwritten fresh (drops other rows); same as `check --vendor` | read only | optionally refuse the write |
| nit | `mcp.test.mts` | no direct `buildCheck({ server })` case | — | add one |

## Checked, no problem
Id in the Codex RegExp only after `SERVER_NAME`; 200k-deep JSON 37 ms, nothing found; 7.6 MB JSON 270 ms under the 8 MB cap;
`__proto__` and bidi names filtered; output limited to labelled ids, fixed states, `FIX_TEMPLATES`; symlinked access.json and
symlinked `.project/mcp` refused; previous rows pass `isMcpAccessData`; refusals before any probe; skill commands exist, every
`--apply` after a preview and gate; skill forbids secrets, login, `.env`; `.cursor` copy identical.

## Not verified
Real vendor CLIs; oversize or non-UTF-8 previous access.json overwrite path; `.agents`/`.opencode` loader contents.
