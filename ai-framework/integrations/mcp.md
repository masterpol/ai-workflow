# MCP servers: server list and access contract

A project records which MCP servers it expects, and the workflow answers which vendor can reach
which server. Scripts: `ai-framework/scripts/mcp.mts` (commands) and
`ai-framework/scripts/mcp-vendors.mts` (vendor config locations, readers and probes).

```sh
node ai-framework/scripts/mcp.mts list [--json] [--root /absolute/project]
node ai-framework/scripts/mcp.mts check [--json] [--vendor <id>] [--root /absolute/project]
node ai-framework/scripts/mcp.mts migrate [--apply] [--json] [--root /absolute/project]
node ai-framework/scripts/mcp.mts sync [--json] [--root /absolute/project]
node ai-framework/scripts/mcp.mts sync --apply --plan <digest> [--confirm-user-scope] [--confirm-count <n>] [--json] [--root /absolute/project]
node ai-framework/scripts/mcp.mts recover [--json] [--root /absolute/project]
node ai-framework/scripts/mcp.mts find <query, 3+ characters> [--json]
node ai-framework/scripts/mcp.mts inspect <namespace/name>[@<version>] [--json]
node ai-framework/scripts/mcp.mts install <namespace/name>[@<version>] [--form npm|pypi|remote] [--id <id>] [--vendors a,b] [--scope project|user] [--json] [--root /absolute/project]
node ai-framework/scripts/mcp.mts install <namespace/name>[@<version>] ... --apply --plan <digest> [--confirm-user-scope] [--json]
node ai-framework/scripts/mcp.mts connect <id> [--vendor <id>] [--json] [--root /absolute/project]
```

The `/manage-mcp` skill (`.claude/skills/manage-mcp/SKILL.md`, with Codex, OpenCode and Cursor mirrors) walks these commands with
a preview and the human's approval before every write.

`list` is offline and read-only: no network, no child process, no writes. `check` probes each
vendor that has rows in the server list and writes `.project/mcp/access.json`. Agents run `list --json` or
`check --json`; they do not open the data files or vendor configs themselves.

`list` and `check` exit 0 normally, or 1 on a usage error, an unreadable server list, or (for
`check`) a refused `access.json` write. `sync` exits 0 when nothing needs action, 1 when its plan has action rows, and 2
on a refusal, a usage error or a failure. `sync --apply` exits 0 when applied, 1 when a removal was not confirmed `removed`,
and 2 when refused; `recover` exits 0 when nothing is pending or all settled, 1 when a target is left `changed`, and 2 when
blocked. `find` and `inspect` exit 0 when found, 1 when nothing is found and 2 on a usage or registry error;
`install` exits 0 when planned or every vendor was added, 1 when a vendor was not added and 2 when refused. `connect` exits 0
when every listed vendor is `connected`, 1 when one is not (or the `access.json` write is refused, or no vendor resolves) and 2 on
a usage error, an unknown id, an unreadable toon or a `--vendor` the server does not list. `migrate` exits 1 when it is refused or stops on a conflict. A vendor whose probe cannot run or says nothing usable is `unknown`
and never fails the check.

## Names only

- The server list holds no commands, URLs, arguments, environment values or headers.
- From a vendor config, only the key names of the MCP server map are taken. No other value is
  copied into text output, `--json` output or `access.json`.
- From vendor CLI output, only allow-listed server names and mapped states are taken. Every other
  byte of that output is discarded, and the fixed reason codes and fix ids carry no CLI text.
- Server names must match `^[a-z0-9][a-z0-9_-]{0,63}$`. Any other name found in a config or a probe
  output (including one with uppercase letters, and claude.ai connectors) is not printed; invalid
  names in configs add to `invalidNameCount`, connected invalid names in probe output add to the
  vendor-only count.
- Parser and filesystem error messages are never printed; output carries a fixed code.

## Vendor MCP configs are project instance data

The vendor MCP configs (`.mcp.json`, `.codex/config.toml`, `opencode.json`, `.cursor/mcp.json` and
their user-level equivalents) belong to the project or the user. The bundle never ships them, bundle sync
never owns them, and these commands never write them except `sync --apply`, which removes only entries the ledger owns, and
`install --apply`, which adds an entry only where none exists (below).

## Server list: `integrations.mcp` in `ai-workflow.toon`

Elsewhere in this contract, "registry" means this server list (the `--json` field keeps the name `registry`).

The expected servers live in the project's `ai-workflow.toon` (Git-ignored, so the list is per machine):

```
integrations:
  mcp:
    servers:
      docs:
        transport: http
        vendors[2]: claude-code,codex
      search:
        transport: stdio
        vendors: all
```

| Field | Value |
|---|---|
| server id | matches `^[a-z0-9][a-z0-9_-]{0,63}$`; not `constructor`, `prototype` or `__proto__`; at most 64 servers |
| `transport` | `stdio`, `http` or `sse` |
| `vendors` | `all` (every vendor discovered in the project) or a non-empty list of vendor ids |
| `scope` (optional) | `project`, `user` or `local` |
| `source` (optional) | `adopted`, or `registry:<namespace/name>@<exact version>` for a server installed from the official registry (the A1 no-slash form stays valid) |

No other field exists, so no command, URL, argument, environment value or header can be stored. The section is validated by
`runtime/config.mts` itself, so every reader of the toon (doctor, Orca, `skill-defaults`, `config-migrate`) accepts it.

`registry.status` in `list --json` and `check --json`: `ok` (read from the toon); `absent` (no toon, or no `integrations.mcp`;
`legacy: true` when a legacy `.project/mcp/registry.json` is still on disk); `registry-unreadable` (the toon was refused or has
problems; `code` is the config's fixed problem or refusal code, never its text). An absent or unreadable list is never "every
server deleted".

### `migrate` from the legacy registry

`.project/mcp/registry.json` (an earlier tracked list) is no longer read as the list; the doctor warns while it is the only list.
`migrate` previews by default; `--apply` adds its servers to `integrations.mcp`:

- only adds; a server already in the toon with the same fields is `present`, one with different fields is a `conflict` and
  nothing is written;
- edits only the `integrations.mcp` block: every other byte of the toon (comments, line endings, final newline) is kept; an
  existing block that is not in canonical form (a comment or hand formatting inside it) is refused, not rewritten;
- under the config lock, with the toon, its temporary file and the project root version-checked just before the rename; a toon
  changed during the run is refused (`CONFIG-MCP-WRITE-CHANGED`);
- a missing toon is refused (`toon-missing`): create it with `node ai-framework/scripts/config-migrate.mts --apply`;
- `registry.json` is never modified or deleted; migrated servers carry no `scope` or `source` and gain no removal authority.

## Vendors and config locations

Project vendors come from `discoverVendors` (`skill-vendors.mts`). A vendor id without an MCP
adapter is `unsupported`. The locations are constants in `mcp-vendors.mts`. The Cursor row and the
OpenCode `.jsonc` files are **unverified**.

| Vendor | Project scope | User scope | Server map |
|---|---|---|---|
| `claude-code` | `.mcp.json` | `~/.claude.json`, or `$CLAUDE_CONFIG_DIR/.claude.json` | `mcpServers` |
| `codex` | `.codex/config.toml` | `~/.codex/config.toml`, or `$CODEX_HOME/config.toml` | `[mcp_servers.<name>]` |
| `opencode` | `opencode.json`, `.opencode/opencode.json`, `opencode.jsonc` | `opencode.json` and `opencode.jsonc` in `~/.config/opencode/`, or in `$XDG_CONFIG_HOME/opencode/` | `mcp.servers.<name>` (OpenCode 2.4+, confirmed in the real capture); the flat `mcp.<name>` form is read only when `mcp` has no `servers` object |
| `cursor` | `.cursor/mcp.json` | `~/.cursor/mcp.json` | `mcpServers` |

Claude Code also has a **local** scope: `projects.<realpath of the project>.mcpServers` inside the
user config (where `claude mcp add -s local` writes). It is read as names only, reported with scope
`local`, and honours `CLAUDE_CONFIG_DIR`.

When a relocation variable is set, it replaces the default user path. A relative value is
`config-unreadable` (`bad-override`). The variable's value is never printed; `access.json` records
only which variable (or `HOME`) was used, per vendor, in `homes`.

Known limits:

- JSON configs are parsed as strict JSON, so a `.jsonc` file with comments or trailing commas is
  `config-unreadable`.
- TOML is a line scan for table headers, not a parser. Servers written as an inline table or a
  dotted key are `config-unreadable`.

## Reading rules

Every registry and vendor config read goes through one guarded reader. It refuses a symlinked file,
a non-regular file, an oversize file (8 MiB for vendor configs) and a path whose real location
leaves its root (the project, the home directory or the relocated directory). Only a missing file
counts as absent. A
refused or unparseable config is `config-unreadable` with one of these codes: `symlink`,
`not-regular-file`, `oversize`, `outside-root`, `changed`, `unreadable`, `encoding`, `no-home`,
`bad-override`, `unparseable`, `unsupported-form`.

## `list --json`

| Field | Value |
|---|---|
| `schemaVersion` | `1` |
| `registry` | `status`: `ok`, `absent` or `registry-unreadable`; `code`: reason or `null` |
| `vendors` | `status`: `ok`, `unresolved` or `not-checked`; `ids`: discovered vendor ids |
| `servers` | the validated registry entries |
| `results` | one row per expected server and vendor: `server`, `vendor`, `supported`, `declared`, `configs` |
| `unlisted` | servers found in vendor configs but not in the registry: `server`, `vendor`, `scope`, `configs` |
| `invalidNameCount` | names rejected by the allow-list |
| `unreadableConfigs` | `vendor`, `config`, `code` |

- `declared.state` is `declared`, `not-declared` or `config-unreadable`. A server not found while
  any config of that vendor is unreadable is `config-unreadable`, never `not-declared`.
- `declared.scope` is `project`, `user`, `local` or `both` when declared, otherwise `null`. `both`
  means more than one scope declares the server; it does not say which definition the vendor uses.
- An unsupported vendor has `supported: false` and `declared: null`.
- `configs` are labels such as `project:.mcp.json` or `user:~/.codex/config.toml`.
- Without a usable registry no vendor config is opened, and the result lists are empty.
- `unresolved` means vendor discovery failed. Servers that name their vendors are still evaluated;
  servers with `"all"` get no rows.

## `check`: probes

`check` reuses `list` to read the server list and configs, runs one status command per vendor that has
rows (filtered by `--vendor`), maps each row to a probe state, and writes
`access.json`. With `--vendor <id>` only that vendor's rows are replaced: rows of other vendors are
kept from a valid previous file (an unreadable or invalid one means only the new rows are written). It never runs the doctor, and it is never run automatically: probing has side
effects.

Claude's own status command may update its user config and start servers you already approved.
Whenever `check` probes Claude it prints one fixed line saying so to stderr, before the results.

| Vendor | Status command | Side effects (S1) | What the probe yields |
|---|---|---|---|
| `claude-code` | `claude mcp list` | **Starts the approved servers** (it health-checks them; HTTP servers are contacted) and **rewrites the user config**, adding a backup under the vendor's backups directory. In an untrusted folder it starts nothing. | The only real connection state: `connected`, `needs-auth`, `needs-approval`, `failed` per server. |
| `codex` | `codex mcp list --json` | None seen in S1 (no server is started, no file written). | Configuration only: `enabled`, `auth_status`; there is no connection state. |
| `opencode` | `opencode mcp list --standalone` — **only** this form; the default mode starts a background `opencode serve --service` on a loopback port and creates a database, log and `service.json`. | `--standalone` starts nothing. | Usually wrong: S1 saw it print `No MCP servers configured` while a config declared servers. It never yields more than `unknown`. |
| `cursor` | `cursor-agent mcp list`, only when the executable resolves | Not tested; `cursor-agent` is not installed here. | No output format on record: any output is `unknown`. |

Parsing rules, per the S1 capture:

- **claude-code**: one line per server, `<name>: <command or URL> - <status>`. The name is the text
  before the first `': '`, the status the text after the last `' - '`; the middle — the server's
  full command line or URL, which can hold tokens — is never kept. Statuses map by fixed prefix:
  `✔ Connected` → `connected`; `! Needs authentication` → `needs-auth`; `⏸ Pending approval` and
  `Not checked (folder not trusted` → `needs-approval`; `✘ Failed to connect` → `failed`; anything
  else → `unknown`. Account connectors named `claude.ai <Name>` fail the name allow-list: connected
  ones are reported as a count of vendor-only connected servers, never by name.
- **codex**: a JSON array; only `name`, `enabled`, `auth_status` and `transport.type` are read
  (`args`, `env` and headers stay untouched). `enabled: false` → `failed` (`disabled`);
  `auth_status: "not_logged_in"` → `needs-auth`; otherwise `unknown`
  (`vendor-reports-config-only`). Output that is not a JSON array of named entries is
  `unknown` (`unrecognised-output`).
- **opencode**: `No MCP servers configured` while the configs declare the server → `unknown`
  (`vendor-list-disagrees`); a row that is not declared while no config is unreadable →
  `not-declared`; any other output → `unknown` (`unrecognised-output`).
- **cursor**: executable missing → `unknown` (`vendor-cli-missing`); anything else → `unknown`.
- A vendor with no MCP adapter is `unsupported` and is never probed.

Row mapping: a probe entry for the server wins (even when a config was unreadable). Without an
entry, a `not-declared` row stays `not-declared`; a declared (or possibly-declared) row is `unknown`
(`probe-not-listed`). A vendor-level probe failure makes every row of that vendor `unknown`.

## Probe child process policy

Every probe child goes through the injected runtime, with:

- **Executable resolution on absolute PATH entries only** (the `orca-preflight.mts`
  `selectExecutable`/`executablePresent` policy): empty and relative PATH entries resolve nothing,
  and the winner is flattened to its realpath before spawning. An executable whose realpath is
  inside the project root is a forged or project-local binary: that entry is skipped, so it is never
  spawned.
- **An allow-listed environment**: the sanitized PATH (absolute entries whose realpath is outside the project root, so a vendor
  launcher that looks up a helper on PATH never finds project code), `HOME` when absolute, the
  probed vendor's home variable (`CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `XDG_CONFIG_HOME`) when it
  names an absolute directory, and `PWD` pinned to the project. Nothing else is passed.
- **stdin closed**, and **cwd and PWD set to the project root** (OpenCode follows `PWD`).
- **A timeout** (30 s) and **an output cap** (256 KiB).

A timeout, a signal exit, a cap overflow, a non-zero exit, a launch
failure or unparseable output gives `unknown` with the matching reason code — never `connected`.

## Access data: `.project/mcp/access.json`

Machine-local, Git-ignored probe results. Written only by `check` and `connect`, through a temp file
opened `wx` in the same directory, then published by one rename (a first write by an exclusive hard
link, where the filesystem has them): a failed write leaves the previous file byte-identical. The
ancestors and the destination are inspected again just before publishing, and only a temp file that
write created is removed. An unreadable registry skips the write entirely.

At most 8 MiB (`MAX_ACCESS_BYTES`, shared by the writer and the doctor). A refused write has one of
these codes: `symlink` (`.project`, `.project/mcp` or the destination), `no-directory`,
`not-regular-file`, `oversize`, `changed` (something moved between inspection and publishing) or
`write-failed`.

The readers are the doctor and Orca dispatch. Orca dispatch treats the file as stale, and so as no access for any vendor, when
`checkedAt` is more than 24 hours old or older than the modification time of `ai-workflow.toon`. Only a full `check` resets
`checkedAt` and drops rows of servers no longer listed; `connect` and `check --vendor` keep the older time while older rows
remain, so they never refresh it. See "MCP routing" in `ai-framework/integrations/orca-vendors.md`.

The doctor warns unless there is a row for every expected server and vendor pair (`"all"` means the
vendors discovered in the project). Rows for servers no longer in the registry are not counted.

```json
{
  "schemaVersion": 1,
  "checkedAt": "2026-01-01T00:00:00.000Z",
  "homes": {
    "claude-code": "CLAUDE_CONFIG_DIR",
    "codex": "HOME",
    "cursor": null
  },
  "results": [
    {
      "server": "docs",
      "vendor": "codex",
      "declared": { "state": "declared", "scope": "project" },
      "probe": { "state": "unknown", "reason": "vendor-reports-config-only" },
      "fix": null
    }
  ]
}
```

| Field | Value |
|---|---|
| `schemaVersion` | `1`; a reader refuses any other value |
| `checkedAt` | ISO 8601 UTC time of the oldest check run whose rows the file holds (a `--vendor` run that keeps older rows keeps the older time, so the 7-day warning still sees them) |
| `homes` | per vendor with rows: the label of the home its user config was read from — `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `XDG_CONFIG_HOME` or `HOME` — or `null` (no usable home, or a vendor without an adapter). Orca sessions use their own vendor homes, so a result is only meaningful together with this label; the path value itself is never written. |
| `results[].server`, `results[].vendor` | allow-listed ids |
| `results[].declared.state` | `declared`, `not-declared`, `config-unreadable`; `null` for a vendor with no MCP adapter |
| `results[].declared.scope` | `project`, `user`, `local`, `both`, or `null` when not declared or unreadable |
| `results[].probe.state` | `connected`, `failed`, `needs-auth`, `needs-approval`, `unsupported`, `not-declared`, `unknown` |
| `results[].probe.reason` | fixed reason code (below) or `null`; never CLI text |
| `results[].fix` | id from the fix table below, or `null`; never CLI text |

Reason codes: `cli-missing` (no executable on an absolute PATH entry), `vendor-cli-missing` (the
same, reported for cursor, whose CLI is known to be absent here), `probe-failed`, `probe-timeout`,
`probe-signal`, `probe-output-overflow`, `probe-exit`,
`unrecognised-output` (a line or payload with no mapping), `probe-not-listed` (the probe ran and did
not name the server), `vendor-reports-config-only` (codex has no connection state),
`vendor-list-disagrees` (opencode says none are configured while a config declares the server),
`disabled` (codex `enabled: false`).

`check --json` prints the same rows plus context: `registry`, `vendors`, `vendorOnly` (connected
servers a vendor reports outside the registry and readable configs, as a count per vendor, names
never kept) and `access` (`written`, `refused` with a code, or `skipped` when the registry was
unreadable).

## `sync`: preview of adopt and remove

`sync` without `--apply` is read-only: it writes nothing (no toon, ledger, vendor config or temp file) and starts no child
process. It compares three inputs and prints one row per target (`server`, `vendor`, `scope`, `config` label):

- the server list in `ai-workflow.toon`, which must be present, valid and have `integrations.mcp`; otherwise `sync` refuses with
  `toon-missing`, `toon-invalid` (plus the config problem code), `no-mcp-section` or `vendors-unresolved` (vendor discovery
  failed, so `all` and adopt scanning are unknown), prints a fixed fix line and no rows;
- each vendor's config entries, read through the same guarded readers as `list`, fingerprinted per entry (below);
- the ownership ledger `.project/mcp/managed.json` (below).

| Group | Meaning |
|---|---|
| `adopt` | a vendor config has a server the toon does not list for that vendor |
| `own` | the toon lists it and the vendor has it, but the ledger does not own that exact target |
| `remove` | the ledger owns the target and the toon no longer lists the server for that vendor |
| `missing` | the toon lists the server for the vendor and no location of that vendor has it (an owned entry that disappeared is reported here too, with its recorded target) |
| `changed` | the ledger owns the target but the live fingerprint differs from the recorded one |
| `blocked` | some input for that vendor is unreadable (a config location, or the ledger, which blocks every vendor): that vendor gets only blocked rows, never adopt or remove |
| `skipped-other-home` | a ledger record made under another home (`CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `XDG_CONFIG_HOME` or `HOME` differ, or another project path for Claude local scope): never `remove` |
| `unchanged` | owned, present, same fingerprint, still listed |

Project-scope rows have `shared: true`: their files (`.mcp.json`, `.codex/config.toml`, `opencode.json`, `.cursor/mcp.json`)
are tracked in Git and shared with everyone on the project. The plan ends with `digest` (`sha256:` and 16 hex), computed over the
toon list, the rows, the fingerprints and ledger hashes they rest on, and the home each location resolved under (never printed):
the same inputs give the same digest, and a plan previewed under one home does not match under another.

`sync --json` prints `{ schemaVersion: 1, status: "planned" | "refused", refusal: { code, configCode } | null, digest, rows,
invalidNameCount, unsupportedVendors }`, each row `{ group, server, vendor, scope, config, shared, code }`. Fingerprints, homes
and project paths are never printed.

### Entry fingerprints

A fingerprint is the SHA-256 of one server entry: a JSON entry with its object keys sorted recursively; a Codex entry as the
normalized `[mcp_servers.<id>]` table with its subtables (blank lines, full-line comments and indentation dropped). Any value
change, a secret included, changes it; it is stored only in the Git-ignored ledger and never printed. A Codex table holding a
multi-line string, or an entry too deep to canonicalize, makes that location `unsupported-form`. A reflowed value or an edited
trailing comment also changes a Codex fingerprint: that reads as `changed`, never as unchanged.

### Ownership ledger: `.project/mcp/managed.json`

Machine-local and Git-ignored. It records what the skill owns, one record per target, and never a config value:

| Field | Value |
|---|---|
| `server`, `vendor` | allow-listed ids |
| `scope`, `config` | `project`, `user` or `local`, and the config label the vendor readers report for that scope |
| `home` | the directory the user or local config was resolved under; `null` for project scope |
| `projectKey` | Claude local scope only: the project realpath the entry sits under |
| `hash` | the entry fingerprint when it was adopted (64 hex) |
| `adoptedAt` | ISO 8601 UTC |

`{ "schemaVersion": 1, "records": [...] }`, one compact record per line, at most 1,280 records and 256 KiB. Absent means nothing
is owned; any unreadable or invalid file blocks every vendor, never "nothing is owned". A ledger with group or other permission
bits is refused as `not-private` (also blocking every vendor): the writer keeps it 0600 and a Git checkout never does, so a ledger
committed to a repository cannot claim the user's own entries (the check is skipped on Windows). The writer takes the
toon's lock, refuses to replace a file that is not a valid ledger (`foreign`), publishes through a same-directory temp file and
keeps the file at mode 0600. `access.json` and `managed.json` share that writer (`writeMcpDataFile`); `access.json` stays 0644.

## `sync --apply --plan <digest>`

`--plan` must equal the digest the preview printed; the plan is recomputed and any difference refuses with no write. Under one
toon lock, `--apply` then:

- **adopts** each `adopt` row: a server the toon already lists gets that vendor added to its `vendors`; a server it does not list
  is added with `source: adopted`, the transport its entries' structure gives (JSON `type`, else `url` for http, else `command`
  for stdio; Codex `url`, else `command`) and `scope` only when all its rows share one. Rows not applied are reported with a
  reason: `transport-unknown` (vendors disagree, or no transport can be told), `vendors-all`, `ledger-conflict` or
  `not-in-this-step`. The toon is written first, then the ledger records for every adopted and `own` target;
- **removes** each `remove` row, only while the live fingerprint equals the recorded one (else `changed`, untouched). Claude Code
  entries go through `claude mcp remove <id> -s <scope>` and Codex entries through `codex mcp remove <id>` (user scope only);
  OpenCode and Cursor entries through a guarded JSON remover that deletes only that server's key and refuses a file with
  comments. That remover re-emits the whole parsed file (`JSON.stringify`, two-space indent): formatting is normalized,
  integers beyond 2^53 elsewhere in the file lose precision and duplicate keys collapse to the last one; a file that cannot be
  re-emitted is refused (`unsupported-form`). The config is reread afterwards and that reread, never the CLI's exit status, decides `removed`, `still-present`,
  `changed` or `unknown`. `skipped-other-home`, `blocked`, `missing` and `changed` rows are never touched.

Refused before any write: a different digest; any user- or local-scope removal, any Codex removal (machine-wide), or a
project-scope removal whose config is the same file as one of that vendor's user configs (a project opened at the home
directory; compared by device and inode after resolving links), without `--confirm-user-scope` (`user-scope-unconfirmed`);
removing more than half of the ledger's records without `--confirm-count <n>` naming the exact count (`count-unconfirmed`).
The denominator is every ledger record, including records skipped as another home's, a documented choice; an unreadable journal (`journal-unreadable`). After a removal the output names
`node ai-framework/scripts/mcp.mts check` as the next step and does not run it. Output stays a projection: no fingerprint, home,
entry value or CLI text.

### Removal journal: `.project/mcp/journal.json`

Machine-local, Git-ignored, 0600, written through the same writer as the ledger and refused as `not-private` with group or
other bits. Before each removal it records the target and its recorded fingerprint (never the entry); the ledger record is
dropped only after the reread says `removed`, and the journal entry is cleared after the ledger write. A failed journal write before a removal stops the run
(`journal-write-failed`); a failed final clear after removals ran is `journal-clear-failed`, and `recover` settles what it left. An `unknown` result keeps
both and exits 1. An emptied journal is `{"schemaVersion":1,"pending":[]}`; a journal left by an earlier run is merged.

## `recover`

`recover` settles a journal left by an interrupted or `unknown` removal, under the toon lock, by rereading each pending target's
config (never a vendor CLI): gone → the journal entry is dropped, and the ledger record too when it was made under the same home and Claude project key (`removed`); present with the recorded
fingerprint → kept owned, journal entry dropped (`kept`); anything else (a different fingerprint, an unreadable config, another
home or Claude project key) → `changed`, left journaled for the owner. No journal or an empty one is nothing to do. An unreadable
journal or ledger, or a busy lock, blocks with nothing written. The ledger is written before the journal.

## Official MCP registry: `find`, `inspect`, `install`

These are the only commands that use the network. Each request is an HTTPS `GET` to the fixed origin
`https://registry.modelcontextprotocol.io/v0.1` through the runtime's `net.httpsGet`: no redirects (a 3xx is an error), 10 s and
1 MiB per response, no cookies or credentials, a generic `User-Agent`. Errors are fixed codes (`not-found`, `registry-status`,
`registry-invalid`, `timeout`, `network`, `redirect`, `too-large`, `bad-encoding`); transport text is never printed.

- `find <query>` searches names (the registry's substring match; 3+ characters), latest versions only, at most 3 pages of 30.
  Rows: name, version, status flag, title and the kinds of installable forms. Deleted servers are hidden; `deprecated` and an
  unknown status are flagged.
- `inspect <name>[@<version>]` shows one server: name, version, status, title, description and its forms, each `installable` or
  not with a fixed reason (`kind-unsupported`, `transport-unsupported`, `arguments-unsupported`, `identifier-invalid`,
  `version-invalid`, `need-invalid`, `url-invalid`, `url-not-https`, `url-template`, `url-credentials`), plus the environment
  variables and headers each form needs (names and flags only).

Registry text is never printed raw: every field goes through an allow-listed projection (name and version grammars, npm and PyPI
identifier grammars, exact versions only, HTTPS remote URLs without user info or `{templates}`, environment and header name
grammars; titles and descriptions lose control and bidi characters and are capped at 100). A field that fails is withheld and
its form is not installable; only a record whose name fails is dropped. npm versions must be strict semver (`MAJOR.MINOR.PATCH`,
no leading zeros, optional `-pre` and `+build`: `1.2` would resolve a range); PyPI versions follow PEP 440. `inspect` and
`install` with an exact version refuse a record for any other version (`registry-invalid`).

Environment names that would redirect the package manager, the runtime, the loader, TLS trust or the proxy are denied, whether
the entry would hold a literal or a reference: prefixes `NPM_CONFIG_` (any case), `UV_`, `PIP_`, `LD_`, `DYLD_`, `SSL_CERT_`, and
`NODE_OPTIONS`, `NODE_PATH`, `PATH`, `PYTHONPATH`, `PYTHONSTARTUP`, `PYTHONHOME`, `HTTP_PROXY`, `HTTPS_PROXY`, `ALL_PROXY`,
`NO_PROXY`, `NODE_TLS_REJECT_UNAUTHORIZED`, `NODE_EXTRA_CA_CERTS`, `HOME`. A required denied name makes the form not installable
(`need-invalid`); an optional one is dropped.

### `install`

Installable forms: `npm` (`npx -y <id>@<version>`), `pypi` (`uvx <id>==<version>`), and remotes of type `streamable-http` (toon
`http`) or `sse`, all stdio packages pinned to an exact version. The first installable form in registry order is chosen (packages
before remotes); `--form` filters. `oci`, `nuget`, `cargo`, `mcpb`, packages that need arguments and templated URLs are refused.
The server id is the part of the name after the slash, lowercased and mapped to the id grammar; `--id` overrides it.

**Secrets are references, never values.** A required environment variable is written as a reference to a variable of the same
name: Claude Code `${NAME}`, OpenCode `{env:NAME}`. A required non-secret variable with a default may be written as that literal.
A required header reads `MCP_<ID>_TOKEN` (an `Authorization: Bearer` header) or `MCP_<ID>_<HEADER>`. Optional variables and headers
are not written. Install prints every name to set and marks one that is `already set` in the current environment (the name only;
a reference to an ambient variable such as `GITHUB_TOKEN` hands the server the value already there). Per vendor:

| Vendor | Write path | Refused |
|---|---|---|
| claude-code | `claude mcp add-json <id> <json> -s project\|user` | — |
| codex | `codex mcp add <id> -- <command>` or `--url <url> [--bearer-token-env-var <NAME>]`; always user scope | any env reference (`env-unsupported`), SSE (`transport-unsupported`), a non-bearer header (`header-unsupported`): its CLI has no flag for them |
| opencode | guarded JSON adder, `mcp.servers.<id>` (`type: local` command array, or `type: remote`) | a scope holding only `opencode.jsonc` (`jsonc-present`) |
| cursor | guarded JSON adder, `mcpServers.<id>` | any reference (`secret-unsupported`): Cursor's reference syntax is unverified |

The preview (without `--apply`) lists each vendor's config label, the shared-file flag, the entry shape with references, the names
to set, and a digest over the registry projection, the chosen form, the toon line, every entry, the homes and the current toon
and ledger. It refuses, before any write, when the toon is missing or invalid, the id is in the toon or the ledger, the server
cap is reached, or any target vendor already has the id or cannot be read (Codex and OpenCode `add` would silently replace it).

`install ... --apply --plan <digest>` re-fetches and re-plans under one toon lock and refuses if the digest differs. A user-scope
target (user scope, any Codex write, or a project file that is also a user config, such as Cursor with the project at the home
folder) needs `--confirm-user-scope`. It writes the toon line (`transport`, `vendors`, `scope`, `source:
registry:<name>@<version>`), then each vendor, then the ledger. Right before each vendor write the id is re-confirmed absent from
every config of that vendor (`exists`, `config-unreadable` otherwise). Each write is then confirmed by rereading the config, and
only the entry written gets a ledger record (its live fingerprint): for OpenCode and Cursor the reread fingerprint must equal the
written entry's (`entry-differs`, `unknown`, otherwise); for Claude Code and Codex the id was absent before, the CLI exited 0
and the entry is present after. A non-zero CLI exit is `not-added` / `cli-failed`, whatever it left behind; a timeout, signal,
output overflow or a write that throws is `unknown`. None of these get a record, so the next `sync` shows a leftover entry as
`own` for an explicit adoption. The output names `node ai-framework/scripts/mcp.mts check` as the next step.

The toon line is written first on purpose: a crash after it leaves a listed server that `sync` reports as `missing`, never a
vendor entry nothing lists. When no vendor was added, the output says `toon line kept: run sync or remove the line` (`toonKept`
in `--json`); the line stays until the owner settles it.

The JSON adder adds a key only when absent, refuses `.jsonc` files, symlinks and swapped ancestors, keeps other keys and the file
mode, and creates a missing config (mode 0644) only in the vendor's own directory under an existing project or home directory,
never replacing a file created meanwhile.

## `connect`

`connect <id>` probes one listed server, for its vendors or the one `--vendor`, with `check`'s probes, and merges the rows into
`access.json` (other servers' rows, and with `--vendor` this server's other vendors, are kept). For each vendor not `connected` it
prints the constant fix text and the names of environment variables that vendor's entry references and that are unset or empty in
this process, read from the entry's structure only: Claude Code and Cursor `${NAME}`, `${NAME:-...}`, `${env:NAME}` in `command`,
`args`, `env` values, `url` and `headers`; OpenCode `{env:NAME}` there and in `environment`; Codex `env_vars`,
`bearer_token_env_var` and `env_http_headers` values in `[mcp_servers.<id>]`. Names must match `^[A-Z_][A-Z0-9_]{0,63}$`; when a
vendor declares the server in several configs the names are the union. Values are never read into output. A reference with a default
(`${NAME:-value}`) is listed too, since the default may not be what the server needs. A name outside the grammar (lowercase, for
example) is not printed. Codex names come from its server tables only, in a file the TOML line check accepts; a referenced value of the
wrong shape, inside a multi-line string or over 64 lines drops every Codex name in that file rather than risk a wrong one. A repeated
flag, or a `--root` value starting with `--`, is a usage error.

Like `check`, `connect` runs Claude Code's own status command when Claude is a vendor, which starts approved servers and may rewrite
`~/.claude.json`; `/manage-mcp` asks the human before the first probe in a session. The merged `access.json` is a derived snapshot,
written without a preview.

No login or OAuth is run: the human sets the variables and runs the vendor's own login, then runs `connect` again (that is the
recheck). `--json` prints `{ schemaVersion: 1, server, rows: [{ vendor, status, fix, unsetVariables }] }`.

## Fix table

`results[].fix` is an id; the CLI renders the constant text, so no vendor CLI output can enter it.

| Id | Rendered text | Produced by |
|---|---|---|
| `claude-login` | run `claude mcp login <server>` (or `/mcp` inside Claude Code) and complete the server's authentication | claude-code `needs-auth` |
| `codex-login` | run `codex mcp login <server>` and complete the server's authentication | codex `needs-auth` |
| `codex-enable` | remove the disabled flag from the server's Codex MCP config | codex `failed` with `disabled` |
| `opencode-auth` | run `opencode mcp auth <server>` and complete the server's authentication | reserved for a future OpenCode auth line |
| `approve-in-claude` | run `claude` in the project and approve the pending server | claude-code `needs-approval` |
| `vendor-cli-missing` | install the vendor CLI, or put it on an absolute PATH entry | `cli-missing`, `vendor-cli-missing` |

No fix template adds a server to a vendor: `not-declared` and `unknown` rows carry no fix. `install` (through `/manage-mcp`)
adds a registry server whose id is not yet listed; `sync` adopts or removes entries and never adds one to a vendor.
