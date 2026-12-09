# Plan: 09b-manage-mcp — Track B (install and connect), split into B1 and B2

**Pitch**: pitch.md  •  **Appetite**: big-batch per track (15 files, 1,500 changed lines)  •  **Hill**: hill.md  •  **Date**: 2026-12-08
**Builds on**: A1 (toon list, block writer), A2a (fingerprints, ledger, digest), A2b (held lock, CLI runner, guarded JSON writer,
`sync --apply`, journal, `recover`), 2.70.0.

## Sizing result: B ships as two tracks

Track B as written (registry `find`/`inspect`, `install` into four vendors, `connect`, and the `/manage-mcp` skill with three
mirrors) sizes to about 2,300 changed lines over 22 files. The bundle has no HTTP client yet (`NetDeps` only leases a loopback
port), so B also adds the first outbound request path. The plan splits on the line between *getting a server* and *using one*:

- **B1 — find, inspect, install (2.71.0):** a bounded HTTPS GET in the runtime, the registry client and its strict projection,
  `find` and `inspect`, and `install` (preview, digest, apply into the toon, each vendor and the ledger).
- **B2 — connect and the skill (2.72.0):** `connect`, the `/manage-mcp` skill describing the whole flow (sync, apply, recover,
  find, inspect, install, connect) and its Codex, OpenCode and Cursor mirrors (K24), `relations.toon`, README.

The pitch allowed `connect` to move to a later pitch; it stays in 09b as B2 because the skill needs it to describe one flow.
This split needs the owner's approval at this gate.

## Registry facts (checked 2026-12-08)

Official registry `https://registry.modelcontextprotocol.io`, API prefix `/v0.1` (live GET returned 200; `/v0` also answers).
Reads need no auth. `GET /v0.1/servers?search=&limit=&cursor=&version=latest` returns `{ servers: [{ server, _meta }],
metadata: { count, nextCursor } }`; `search` is a name substring and needs at least 3 characters (422 otherwise); `limit` 1–100.
`GET /v0.1/servers/{name, percent-encoded with the slash}/versions/{version|latest}` returns one `{ server, _meta }`. Names match
`^[a-zA-Z0-9.-]+/[a-zA-Z0-9._-]+$` (3–200). `packages[]` carry `registryType` (npm, pypi, cargo, oci, nuget, mcpb), `identifier`,
`version`, `transport.type` (stdio, streamable-http, sse), `environmentVariables[]` (`name`, `isRequired`, `isSecret`,
`default`); `remotes[]` carry `type`, `url`, `headers[]` (`name`, `isSecret`). `_meta["io.modelcontextprotocol.registry/official"]`
has `status` (active, deprecated, deleted) and `isLatest`; a deprecated version can still be latest. No rate limit documented.

## Decisions taken in this plan

- **One fixed origin, GET only (K22).** The runtime gains `net.httpsGet({ url, timeoutMs, maxBytes })`: HTTPS only, redirects not
  followed (a 3xx is an error), body capped, no cookies, no proxy credentials, response headers not exposed beyond status and
  content type. The registry client builds every URL from the fixed origin and encoded parts; `find` reads at most 3 pages of 30.
  `list`, `check`, `sync` and the doctor stay offline.
- **A strict projection, never the raw document (R6, R9, K5).** Registry JSON is parsed into an allow-listed projection: name,
  version, title, description (control characters dropped, length capped), status, and the installable forms. Every value that
  reaches a config or the terminal is checked against a grammar; anything else drops that form, never the whole check.
- **Installable forms in B1:** `npm` (`npx -y <identifier>@<version>`), `pypi` (`uvx <identifier>==<version>`) and `remotes` of
  type `streamable-http` (toon `http`) or `sse`. `oci`, `nuget`, `cargo` and `mcpb` are shown by `inspect` and refused by
  `install` (`form-unsupported`): they need a container runtime or a binary download this pitch does not take on. Package
  arguments with `{variables}`, and remote URLs with `{variables}`, are refused in B1.
- **Secrets are references, never values (no-go).** A required environment variable or header is written as a reference to an
  environment variable of the same name in that vendor's own expansion form, never a value: Claude Code `${NAME}`, Codex
  `env_vars = ["NAME"]` (and `bearer_token_env_var` for a bearer header), OpenCode `{env:NAME}`, Cursor `${env:NAME}`. A default
  marked not secret may be written as a value. `install` prints the variable names to set; `connect` (B2) checks them. A header
  form the vendor cannot reference (a non-bearer header for Codex) refuses that vendor with `header-unsupported`.
- **Source grammar widens (A2a followup):** `source: registry:<name>@<version>` accepts the registry's reverse-DNS name with one
  slash, so an installed server records where it came from. Adopted servers keep `adopted`.
- **Install mirrors removal.** `install <name>[@<version>] [--vendors a,b] [--scope project|user]` previews per vendor (entry
  shape with references, shared-file flags, variables to set) and a digest; `install ... --apply --plan <digest>` re-fetches and
  refuses if the plan differs. Under one toon lock: refuse if the toon already lists the id or any target vendor already has it
  (Codex and OpenCode `add` silently replace: S0); write the toon line, then each vendor through `claude mcp add -s <scope>`,
  `codex mcp add` (user scope only, needs `--confirm-user-scope` like removal; stdin closed, timeout, a timeout is `unknown`), or
  a guarded JSON entry adder (OpenCode, Cursor) that adds only when the key is absent. Each write is confirmed by reread; only a
  confirmed entry gets a ledger record with its live fingerprint. An `unknown` add is not recorded, so the next `sync` shows it as
  `own` for an explicit adoption: nothing is owned without a reread.
- **The JSON writer is shared.** A2b's guarded JSON remover becomes a guarded JSON entry editor (`mcp-json-entry.mts`) with
  remove and add-if-absent; `mcp-remove.mts` keeps its CLI path and calls it.
- **Server id:** the part of the registry name after the slash, lowercased, mapped to the toon's id grammar; `--id` overrides;
  a clash with an existing id refuses (K9: same-name never resolved silently).

## Scopes — Track B1

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S1 | Bounded HTTPS GET in the runtime | `runtime/types.mts`, `runtime/node.mts`, `runtime/bun.mts`, `runtime/runtime.test.mts`, `runtime/test-helpers.mts` | 200 | — | S3 | yes: runtime boundary, clear contract | deep |
| S2 | Registry client, projection, `find` and `inspect` | `mcp-registry.mts` (new), `mcp-registry.test.mts` (new), `mcp.mts`, `mcp.test.mts` | 550 | S1 | — | yes, after S1 | deep |
| S3 | Shared guarded JSON entry editor | `mcp-json-entry.mts` (new), `mcp-json-entry.test.mts` (new), `mcp-remove.mts`, `mcp-remove.test.mts` | 250 | — | S1 | yes: move plus add-if-absent | standard |
| S4 | `install` preview and apply | `mcp-install.mts` (new), `mcp-install.test.mts` (new), `runtime/config.mts`, `runtime/config.test.mts`, `mcp.mts` | 550 | S2, S3 | — | yes, after S2 and S3 | deep |
| S5 | Contract and release | `ai-framework/integrations/mcp.md`, `ai-framework/templates/shipped-files.txt`, `CHANGELOG.md`, `VERSION` | 100 | S4 | — | no: coordinator | — |

Distinct files: 19, over the 15-file cap by four small edits (`bun.mts`, `test-helpers.mts`, two release files); lines about
1,650. If S2 passes 650 lines, `find` moves to B2 and B1 keeps `inspect` (install needs only the exact name). This overrun needs
the owner's approval at this gate.

## Exit criteria per scope (machine-checkable)

`T=node --experimental-strip-types --disable-warning=ExperimentalWarning --test`. No test touches the network, a real vendor CLI
or the real home: requests and child runs are injected; homes are temp directories.

### S1 — bounded HTTPS GET
- `$T ai-framework/scripts/runtime/*.test.mts` exit 0 with cases: a non-HTTPS URL, a 3xx, a body over `maxBytes`, a timeout and a
  connection error each return a fixed error code with no body; a 200 returns status, content type and text; the Bun and Node
  adapters satisfy the same contract test (Bun skipped when not installed).
- `node ai-framework/scripts/workflow-doctor.mts` reports no new runtime-boundary violation.

### S2 — registry client, `find`, `inspect`
- `$T ai-framework/scripts/mcp-registry.test.mts ai-framework/scripts/mcp.test.mts` exit 0 with cases: URLs are built from the fixed
  origin with the name percent-encoded; `search` under 3 characters is a usage error with no request; at most 3 pages are read;
  a hostile document (control characters, oversize strings, prototype keys, non-HTTPS remote URLs, shell-shaped identifiers,
  unknown registry types) projects to allow-listed fields only; `deleted` is hidden, `deprecated` is flagged; output and `--json`
  never carry raw registry text outside the projection; a fetch error is a fixed code (exit 2), never the transport message.

### S3 — shared JSON entry editor
- `$T ai-framework/scripts/mcp-json-entry.test.mts ai-framework/scripts/mcp-remove.test.mts` exit 0: every A2b remover test still
  passes unchanged; add-if-absent refuses an existing key (`exists`), a `.jsonc` with comments, a symlink and a swapped ancestor;
  it creates a missing `.cursor/mcp.json` or `opencode.json` only under the pinned project or home; mode and other keys kept.

### S4 — `install`
- `$T ai-framework/scripts/mcp-install.test.mts ai-framework/scripts/mcp.test.mts ai-framework/scripts/runtime/config.test.mts`
  exit 0 with cases: the entry per vendor for npm, pypi, http and sse forms with secrets as references (no value appears in any
  written file or output); unsupported forms and variable templates refused; an existing toon id or vendor entry refuses before
  any write; Codex without `--confirm-user-scope` refused; a different digest refused; toon, then vendors, then ledger; an add
  confirmed by reread gets a ledger record with the live fingerprint, an `unknown` add gets none; the widened `source` grammar
  accepts `registry:io.github.user/name@1.2.3` and still refuses quotes, spaces and two slashes.

### S5 — contract and release
- `grep -q "mcp.mts install" ai-framework/integrations/mcp.md && grep -q "mcp.mts find" ai-framework/integrations/mcp.md`.
- Whole suite exit 0; `setup-validator`, `graphify --check` (after rebuild), `graphify-relations --check`, `changelog --check`
  exit 0; `workflow-doctor` only the pre-existing warning; `VERSION` 2.71.0.

## Track B2 outline (planned after B1 ships)

- **C1 `connect <id>`:** runs 09a's probe for that server, and for each vendor not `connected` prints the fixed fix line plus
  the environment variable names the entry references that are unset in this process (names only); `--recheck` re-probes once.
  No OAuth is run (no-go); the human runs the vendor login.
- **C2 `/manage-mcp` skill:** canonical `.claude/skills/manage-mcp/SKILL.md`, `.agents/skills/manage-mcp/SKILL.md`,
  `.opencode/commands/manage-mcp.md`, `.cursor/skills/manage-mcp/SKILL.md` (byte copy), `relations.toon`, README and docs; checks
  host built-ins first (Claude Code `/mcp`, K14).
- **C3 contract and release** (2.72.0).

## Risks

| Risk | Scope | Spike needed? | Mitigation |
|------|-------|---------------|------------|
| First outbound network path in the bundle | S1, S2 | no | Fixed origin, GET, no redirects, byte and time caps; offline commands unchanged |
| Hostile or malformed registry documents | S2, S4 | no | Allow-listed projection, grammar per field, forms dropped not guessed |
| Vendor env-reference syntax differs from this plan | S4 | **yes, small (first step of S4)** | Check each vendor's docs and, for Claude, Codex and OpenCode, an add in a temp home; Cursor unverified, documented |
| Codex and OpenCode `add` silently replace | S4 | no (S0) | Refuse when the id exists anywhere before any write |
| `codex mcp add --url` blocks on OAuth | S4 | no (09a capture) | stdin closed, timeout, `unknown`, not recorded |
| Registry API drift (`/v0.1`, fields) | S2 | no | Contract test on a recorded fixture; unknown fields ignored; missing required fields refuse |
| Package supply chain (a registry name that points at a hostile package) | S4 | no | Version pinned in the entry; preview shows package, version and registry; install only after approval; no `latest` in a written command |
| Size overrun | S2, S4 | no | `find` moves to B2 if S2 passes 650 lines |

## Parallel dispatch plan

S1 and S3 touch disjoint files but share one worktree, so writers run one at a time: S1, S3, S2, S4; S5 by the coordinator, then
`/audit`.

Applicable rules folded into exits: `ai-framework/rules/security.md` §9 (untrusted input, injection, secrets), `testing.md`,
`boundaries.md` (runtime deps only; the HTTP client lives in the runtime adapters), `machine-data-format.md`.

## Wireframes

None (CLI only). `inspect` output sketch:

```
io.github.example/weather 1.2.0  active
  forms:  npm @example/weather-mcp 1.2.0 (stdio)   installable
          remote streamable-http https://weather.example.com/mcp   installable
          oci ghcr.io/example/weather:1.2.0          not supported here
  needs:  WEATHER_API_KEY (secret, required)
```

## Track B2 plan (2026-12-08, after B1 shipped as 2.71.0; covered by the owner's advance approval)

| ID | Name | Files | LOC est | Depends on | Subagent? | Dispatch model |
|----|------|-------|---------|------------|-----------|----------------|
| C1 | `connect <id>` | `mcp-connect.mts` (new), `mcp-connect.test.mts` (new), `mcp.mts`, `mcp.test.mts` | 300 | — | yes: probe reuse, clear exits | standard |
| C2 | `/manage-mcp` skill and mirrors | `.claude/skills/manage-mcp/SKILL.md`, `.agents/skills/manage-mcp/SKILL.md`, `.opencode/commands/manage-mcp.md`, `.cursor/skills/manage-mcp/SKILL.md`, `ai-framework/workflow/relations.toon`, `ai-framework/docs/what-you-get.md` | 220 | — | no: coordinator (prose; mirrors follow the add-skill pattern) | — |
| C3 | Contract and release | `ai-framework/integrations/mcp.md`, `ai-framework/templates/shipped-files.txt`, `CHANGELOG.md`, `VERSION` | 80 | C1, C2 | no: coordinator | — |

### C1 — `connect`
- `connect <id> [--vendor <v>] [--json] [--root]` runs 09a's probe for that one server (no other server, no network beyond the
  probe 09a already runs), and for each listed vendor not `connected` prints the fixed fix line (09a fix table) and the names of
  environment variables the vendor's entry references that are unset in this process (names only; read from the entry's
  structure, never values). No OAuth is run. `--recheck` is the same command run again after the human acts. Exit 0 when every
  listed vendor is `connected`, 1 when some are not, 2 on usage or an unknown id.
- `$T ai-framework/scripts/mcp-connect.test.mts ai-framework/scripts/mcp.test.mts` exit 0 with: unknown id refused; only the named
  server probed; fix lines are constants; unset reference names listed, set ones not, values never printed; `access.json` rows for
  other servers kept.

### C2 — skill
- The canonical skill walks: check host built-ins first (Claude Code `/mcp`, K14); `list`/`check`; `sync` preview → approval →
  `sync --apply --plan`; `recover`; `find` → `inspect` → `install` preview → approval → `install --apply`; `connect`. Every write
  step shows the preview and passes `--apply` only after the human approves; never chooses scope, vendors or confirmations for them.
- Mirrors: `.agents` and `.opencode` load the canonical file (add-skill pattern); `.cursor` is a byte copy (K15).
- `node ai-framework/scripts/graphify-relations.mts --check` and `setup-validator.mts` exit 0; `cmp` of the Cursor copy.

### C3 — release
- `grep -q "mcp.mts connect" ai-framework/integrations/mcp.md`; whole suite exit 0; validators exit 0; `VERSION` 2.72.0.
