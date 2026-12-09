# Plan: 09a-mcp-access-check

**Pitch**: pitch.md  •  **Appetite**: big-batch  •  **Hill**: hill.md

Projected: 13 files, about 1,400 LOC including tests. No UI scope and no AI-prompt scope.
Test command used below (`TEST`): `node --experimental-strip-types --disable-warning=ExperimentalWarning --test`.

## Scopes

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S1 | Probe spike (evidence only) | `.project/pitches/09a-mcp-access-check/spike/probes.md` | 120 (prose) | — | — | no: runs the owner's real vendor CLIs and needs the owner's approval per vendor | — |
| S2 | Contract, registry and config readers, `list` | `ai-framework/integrations/mcp.md` (new), `ai-framework/scripts/mcp-vendors.mts` (new, readers), `ai-framework/scripts/mcp-vendors.test.mts` (new), `ai-framework/scripts/mcp.mts` (new, registry + `list`), `ai-framework/scripts/mcp.test.mts` (new) | 650 | — (reader half does not need S1) | S1 | yes: new files only, contract fixed in this plan, clear tests | standard |
| S3 | Probes, `check`, `access.json` writer | `mcp-vendors.mts`, `mcp-vendors.test.mts`, `mcp.mts`, `mcp.test.mts`, `integrations/mcp.md` (probe rules) | 480 | S1, S2 | — | yes: same files as S2 so it runs after S2; security-sensitive child-process code | deep |
| S4 | Offline doctor check and ignore rule | `ai-framework/scripts/workflow-doctor.mts`, `ai-framework/scripts/workflow-doctor.test.mts`, `.gitignore` | 190 | S2 (contract); **07-archify-local-library shipped** (finding X1) | S3 | yes: disjoint from S3, reads `access.json` by contract only | standard |
| S5 | Release wiring | `ai-framework/templates/shipped-files.txt`, `ai-framework/docs/vendors.md`, `ai-framework/docs/workflow-doctor.md`, `CHANGELOG.md`, `VERSION` | 60 | S3, S4 | — | no: coordinator runs `/changelog`, the graph rebuild and the full verification | — |

## Decisions fixed by this plan

- **Data format (K12).** `.project/mcp/registry.json` and `.project/mcp/access.json` stay JSON. Agents are told to run
  `mcp.mts list --json` or `check --json`, never to open the files, so the "agent-loaded" test of `machine-data-format` fails.
  A registry that cannot be read or parsed is `registry-unreadable`; nothing recreates it.
- **Registry shape.** `{ schemaVersion: 1, servers: [{ id, transport: "stdio"|"http"|"sse", vendors: [..] | "all" }] }`.
  `id` matches `^[a-z0-9][a-z0-9_-]{0,63}$`. No command, URL, args, env or header field exists in the schema.
- **Access shape.** `{ schemaVersion: 1, checkedAt, results: [{ server, vendor, declared: { state, scope }, probe: { state, reason }, fix }] }`.
  Probe states: `connected`, `failed`, `needs-auth`, `needs-approval`, `unsupported`, `not-declared`, `unknown`.
  `declared.state`: `declared`, `not-declared`, `config-unreadable`. `scope`: `project`, `user` or `both`.
  `fix` is an id from a fixed template table in `mcp-vendors.mts`, rendered by the CLI; never CLI text.
- **Config readers take names only.** JSON configs: parse, then read only the key names of the MCP map. Codex TOML: a bounded line
  scan for `[mcp_servers.<name>]` headers; no value is parsed or kept. Vendor config locations (project and user) are constants in
  `mcp-vendors.mts`, confirmed in S1.
- **Vendors.** From `discoverVendors` (`skill-vendors.mts`); an id with no MCP adapter is `unsupported`.
- **Doctor.** Offline only: reads the registry and `access.json`. Absent `.project/mcp/` is `info`; a registry with missing or
  stale (`checkedAt` older than 7 days) access data is `warn` naming `node ai-framework/scripts/mcp.mts check`.

## Exit criteria per scope (machine-checkable, ≥1 per scope)

### S1 — Probe spike
- `test -s .project/pitches/09a-mcp-access-check/spike/probes.md`
- `grep -c "^## Vendor: " spike/probes.md` prints 4 (claude-code, codex, opencode, cursor), each with the fields: status command or
  "none", cwd/PWD rule, stdin rule, prompts (yes/no), side-effect result, output sample per state seen, user and project config path.
- Side-effect test recorded per vendor: command run with a temporary `HOME` and temporary project containing a marker plugin/server
  that writes a file if started; the record states whether the marker appeared (S1 finding) and child processes left after 10 s.
- Real-home capture is run only after the owner approves it per vendor; server names in the record are replaced with placeholders.
- A vendor whose CLI is absent (`cursor-agent` is not installed on this machine) or fails the side-effect test is recorded as
  "config-only: probe state `unknown`", and S3 implements exactly that.

### S2 — Contract, readers, `list`
- `TEST ai-framework/scripts/mcp-vendors.test.mts ai-framework/scripts/mcp.test.mts` exit 0.
- Tests cover, one each: symlinked config refused; FIFO or oversize config refused; config whose realpath leaves its root refused;
  unparseable config is `config-unreadable` and never `not-declared` (K4); a config holding a literal token in `env`, `args` and
  `headers` leaves no trace of the token in `list` text or `--json` output (K3, asserted by searching the output for the marker);
  same server at project and user scope reports `both` (S3 finding); hostile server name (control characters, 300 characters,
  `../`) is folded into one `invalid-name` bucket and never printed raw (K11, K13); corrupt registry is `registry-unreadable`.
- `grep -q "schemaVersion" ai-framework/integrations/mcp.md` and the doc names every state listed under "Access shape".
- `node ai-framework/scripts/mcp.mts list --json` in this repository exits 0 with no registry (prints an empty, valid result).
- `grep -n "readFileSync(" ai-framework/scripts/mcp*.mts` shows no read outside the one guarded reader.

### S3 — Probes, `check`, access writer
- `TEST ai-framework/scripts/mcp-vendors.test.mts ai-framework/scripts/mcp.test.mts` exit 0.
- Tests cover, one each: forged executable in the project root, a relative PATH entry and an empty PATH entry are never spawned
  (K6); child environment is an allow-list; stdin closed and cwd/`PWD` set per the S1 record (K7); each S1 output sample maps to
  its state; unrecognised output, a timeout, a signal exit and an exit within the "too fast" bound map to `unknown` (never
  `connected`); CLI output containing a marker string never reaches stdout, `--json` or `access.json` (K11); a missing CLI yields
  `unknown` for that vendor and exit 0 overall; `access.json` is written with a temp file opened `wx` plus rename, a symlinked
  destination is refused, and a failed write leaves the previous file byte-identical.
- A sentinel test proves `list` spawns no child process.
- `git check-ignore -q .project/mcp/access.json` is asserted by S4; S3 writes only to that path.

### S4 — Doctor and ignore rule
- `TEST ai-framework/scripts/workflow-doctor.test.mts` exit 0, including new cases: no `.project/mcp/` → `info` (X4); registry with
  no `access.json` → `warn`; stale `checkedAt` → `warn`; unreadable registry → `warn` with a code, not the error text; a sentinel
  case asserting the MCP check spawns no child process (K1).
- `git check-ignore -q .project/mcp/access.json` exit 0; `git check-ignore -q .project/mcp/registry.json` exit 1.
- `node ai-framework/scripts/workflow-doctor.mts` exit 0 in this repository.
- Precondition checked before starting: `.project/status.md` lists 07-archify-local-library under Recent ships.

### S5 — Release wiring
- `TEST ai-framework/scripts/` (whole suite) exit 0.
- `node ai-framework/scripts/setup-validator.mts`, `node ai-framework/scripts/graphify.mts --check` and
  `node ai-framework/scripts/graphify-relations.mts --check` exit 0 (graph rebuilt first).
- `grep -c "ai-framework/scripts/mcp" ai-framework/templates/shipped-files.txt` prints 4; `grep -q "integrations/mcp.md"` in the same file.
- `VERSION` and `CHANGELOG.md` written by `ai-framework/scripts/changelog.mts` (minor bump).

## Risks (inherited from pitch rabbit holes)

| Risk | Scope | Spike needed? | Mitigation |
|------|-------|---------------|------------|
| Vendor status commands differ, prompt, or start background work (S1, K7, K8) | S1, S3 | yes (S1) | Temp-home side-effect test first; real capture only with owner approval; a failing vendor is config-only and `unknown`. |
| Probe child runs a forged or project-local executable (K6) | S3 | no | Reuse the absolute-PATH policy of `orca-preflight.mts` (`selectExecutable` / `executablePresent`); forgery tests are exit criteria. |
| Same server name at project and user scope (S3 finding) | S2, S3 | covered by S1 | Report `both`; S1 records which definition each vendor's CLI reports; `check` copies that scope into the result. |
| User-level configs hold unrelated sensitive data (`~/.claude.json` carries account and history fields) | S2 | no | Names-only extraction through the guarded reader with a size bound; the token-marker test covers it. **Owner decision at the gate:** read user scope by default, or only with `--user`. Plan assumes default on. |
| 07 and 09a both edit `workflow-doctor.mts` (X1) | S4 | no | S4 has 07's ship as a checked precondition. S1–S3 can be built before it. |
| Sync flags `.codex/config.toml` and `.opencode/opencode.json` (X5) | S2 | no | `integrations/mcp.md` states vendor MCP configs are project instance data; this pitch writes none of them. |
| Collect refuses a `.project` report path (this session's lesson) | S2–S4 dispatch | no | Authorized paths are the code files only; workers write no report under `.project`. |
| Hidden consumers of new shipped scripts (hidden-consumers issue) | S5 | no | Whole suite plus validator in S5; `orca-preflight.test.mts` and `project-state.test.mts` read `shipped-files.txt`. |

Rules folded in: `ai-framework/rules/security.md` §9 (S2, S3 criteria), `machine-data-format.md` (decision above),
`testing.md` (behavior tests with injected deps, as in `skill-vendors.test.mts`). `.project/rules/` holds only its README.

## Blast radius

Existing files changed: `workflow-doctor.mts` and its test (also projected by 07), `.gitignore`, `shipped-files.txt`
(read by `orca-preflight.test.mts`, `project-state.mts` and its test), two docs, `CHANGELOG.md`, `VERSION`. No canonical skill,
template or mirror changes, so `PREVIOUS_TEMPLATE_HASHES` and `cursor-mirrors` are not involved. New scripts import
`skill-vendors.mts` (`discoverVendors`) read-only and the runtime deps; nothing imports the new scripts except the doctor.

## Parallel dispatch plan

1. S1 (coordinator with the owner) and S2 (one Orca worker, `standard`, `assign` implementation pool) start together.
2. S3 after S1 and S2 (one worker, `deep`).
3. S4 in parallel with S3 if 07 has shipped, otherwise after it ships (one worker, `standard`); disjoint files from S3.
4. S5 by the coordinator after S3 and S4, then `/audit`.

If 07 has not shipped when S3 is done, the pitch pauses with S4 and S5 open rather than building the doctor change early.

## Living-spec deviations log

(Empty at /plan time. /build appends as plan diverges from reality.)
