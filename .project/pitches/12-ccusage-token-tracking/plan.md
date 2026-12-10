# Plan: 12-ccusage-token-tracking — Track A (add ccusage beside the old collector)

**Pitch**: pitch.md  •  **Appetite**: big-batch (Track A of an epic; Track B planned after A runs on real logs)  •  **Hill**: hill.md
**Test runner** (`.project/context/stack.md`): `node --experimental-strip-types --disable-warning=ExperimentalWarning --test <file>` (`T` below). No build, typecheck or lint command exists; build gates are skipped and say so.

## Scopes

| ID | Name | Files | LOC est | Depends on | Parallel with | Subagent? | Dispatch model |
|----|------|-------|---------|------------|---------------|-----------|----------------|
| S1 | Pinned install + ignore rule + doctor | `ai-framework/tools/ccusage.pin.json` (new), `ai-framework/scripts/token-tool.mts` (new: `install`, `verify`), `token-tool.test.mts` (new), `.gitignore`, `workflow-doctor.mts` + test, `templates/shipped-files.txt` | ~600 | — | S4 | yes: disjoint files, fixture-only tests, clear exit | standard |
| S2 | Spike: ccusage JSON per vendor | `ai-framework/scripts/fixtures/ccusage/{claude,codex,opencode}.json` (new, numbers + synthetic ids only), `.project/analysis/2026-12-ccusage-json-shape.md` (new) | ~0 code | S1 | S4 | no: must run the real binary on Bryan's Mac (Remote Control), offline | — |
| S3 | Hardened runner + parser | `token-tool.mts` (`run`), `token-tool.test.mts` | ~350 | S2 | S4 | yes: one module, fixture-driven | standard |
| S4 | Session ledger | `ai-framework/hooks/scripts/session-ledger.mts` (new) + test, `workflow-capture.mts` + test, `shipped-files.txt` | ~350 | — | S1, S2, S3 | yes: disjoint from S1/S3 | standard |
| S5 | Report: join + `tokens.json` + Archify page | `token-tool.mts` (`report`), `token-tool.test.mts` | ~400 | S3, S4 | — | no: joins S3 and S4 outputs and needs the live Archify run on the Mac | — |
| S6 | Docs | `ai-framework/docs/token-consumption.md` (new "ccusage report" section; legacy text kept until Track B), `SETUP.md`, `README.md` row | ~80 | S5 | — | no: short, needs final behavior | — |

Track A total: ~15 files, ~1,800 LOC incl. tests. Over the big-batch LOC line (1,500) by tests; if S1 or S5 runs long at /build, split `token-tool.mts` into `token-install.mts` and `token-report.mts` and log a deviation.

## Exit criteria per scope (machine-checkable)

### S1 — Pinned install + ignore rule + doctor
- `T ai-framework/scripts/token-tool.test.mts` exit 0, covering: exact-semver pin only (`20.1.3` ok; `20.1`, `^20`, `latest`, `20.1.3a1` refused); registry version mismatch refused; sha512 integrity mismatch refused and nothing written; tar entries with `..`, absolute paths, symlinks or hardlinks refused; install never runs `npm`/lifecycle scripts (spy deps assert no spawn other than none); receipt lists every file's sha256; unsupported platform stops with a fixed message.
- `T ai-framework/scripts/workflow-doctor.test.mts` exit 0 with new check `.gitignore (token tool)` (missing rule → fail with fix text; installed-project fixture without the rule → fail) and `token tool` (offline: receipt present and hashes match, or `info: not installed`; never runs the binary).
- `grep -qx '.project/tools/' .gitignore` exit 0.
- `node ai-framework/scripts/token-tool.mts verify` on the Mac after a real install exits 0 (S1 manual, via Remote Control).

### S2 — Spike
- `test -f .project/analysis/2026-12-ccusage-json-shape.md` and it answers: per vendor, the field holding session id, project path, model, token fields and cost; whether ids equal the raw ids the hooks see; whether `--offline` holds with network off (`DO_NOT_TRACK=1`, run under a blocked proxy, no `telemetry.json` written).
- Fixtures contain no home paths, prompts or real session ids: `! grep -E '/Users/|/home/|"content"|"prompt"' ai-framework/scripts/fixtures/ccusage/*.json`.
- If ids cannot be matched for a vendor, the note says so and S5 shows that vendor as `(unattributed)`; no time-window join (pitch C7).

### S3 — Hardened runner + parser
- `T ai-framework/scripts/token-tool.test.mts` exit 0, covering: every spawn carries `--offline --json` and the pinned `--config`; argv never contains `--jq`, `--no-offline`, `--config` from elsewhere; env equals the allow-list exactly (`HOME`, `TZ`, `DO_NOT_TRACK=1`, `CCUSAGE_TELEMETRY_DISABLED=1`, and `CLAUDE_CONFIG_DIR`/`CODEX_HOME`/`OPENCODE_DATA_DIR` only when set); `NODE_OPTIONS`, `NPM_CONFIG_*`, `DYLD_*`, proxies dropped; cwd is a fresh temp dir (a hostile `ccusage.json` in project root and cwd is ignored); binary path comes only from the receipt and is re-hashed before spawn; stdout capped (4 MiB) and timed out; parse is linear and size-capped; labels allow-listed; stderr never copied into output.
- Unknown model or missing cost → `Unpriced`; missing tokens → `Unreported`; never 0.

### S4 — Session ledger
- `T ai-framework/hooks/scripts/session-ledger.test.mts` and `T ai-framework/hooks/scripts/workflow-capture.test.mts` exit 0, covering: one row per (vendor, raw session id, pitch, phase, scope, start, end); append-only with a bounded size (rotate to one `.1` file); ids allow-listed (`[A-Za-z0-9_-]{1,96}`); file under `.project/metrics/` (already ignored), mode 0600, symlink refused; capture still never blocks or prints on failure.
- `T ai-framework/hooks/scripts/opencode-plugin.test.mts` exit 0 (consumer of `captureWorkflowEvent`).
- Codex is not captured today; ledger covers Claude and OpenCode, and the note says Codex rows stay `(unattributed)` until a Codex capture hook exists.

### S5 — Report
- `T ai-framework/scripts/token-tool.test.mts` exit 0, covering: join only on exact `(vendor, session id)`; unmatched rows grouped `(unattributed)` with their date window; per-vendor units stated; Cursor row `not tracked`; `tokens.json` written via `writeData` under `.project/metrics/`; explainer JSON written to `.project/reports/tokens.explainer.json` with a `.written-sha256` receipt (never overwrites a file it did not write); explainer text built only from parsed numbers and allow-listed labels.
- On the Mac: `ARCHIFY_UPDATE_CHECK_DISABLED=1 node .project/skills/packages/tt-a1i/archify/archify/bin/archify.mjs validate explainer .project/reports/tokens.explainer.json --json` exit 0, then `deliver … .project/reports/tokens.html --json` exit 0.
- Without Archify installed: `token-tool report` exits 0, writes `.project/reports/tokens.md`, and says Archify is missing.
- `git check-ignore -q .project/reports/tokens.html .project/metrics/tokens.json .project/tools/ccusage` exit 0.

### S6 — Docs
- `grep -q "token-tool.mts report" ai-framework/docs/token-consumption.md SETUP.md` exit 0; doc states: offline, telemetry off, what is read, Cursor gap, attribution starts at install.
- `node ai-framework/scripts/workflow-doctor.mts` exit 0 on the Mac.

## Risks (inherited from pitch rabbit holes and critique)

| Risk | Scope | Spike needed? | Mitigation |
|------|-------|---------------|------------|
| ccusage JSON lacks session ids or uses different ids than hooks | S2 → S5 | yes (S2) | Vendor shown `(unattributed)`; no time-window guess |
| Report is global (all projects) | S2, S5 | yes (S2) | Filter by project path if the JSON has it; otherwise label the page "all projects on this machine" |
| `--offline` not total; config auto-discovery | S3 | partly (S2 network-off run) | Flags per call, pinned `--config`, temp cwd, hostile-config test |
| macOS quarantine on the unpacked binary | S1 | no | Unpacked by our code, not downloaded by a browser; `verify` reports a spawn failure plainly |
| Linux CI cannot run the Mach-O binary | S3, S5 | no | Tests use recorded fixtures and spy deps; live runs only in S2/S5 manual steps |
| Archify explainer limits (tables, charts) | S5 | no | Two/three-column tables and one `xychart-beta` per view, per `references/explainer-authoring.md` |
| Overlap with pitch 11 (doctor, shipped-files) | S1, S4 | no | Track A only appends checks and lines; rebase on pitch 11 S1–S2 if they land first |
| Pinned pricing ages | S5 | no | Page prints the pinned ccusage version and its pricing date; bumping the pin is a normal change |

## Parallel dispatch plan

- Wave 1: S1 and S4 in parallel (normal subagents, disjoint files except `shipped-files.txt`: S4 appends after S1 lands, or the coordinator merges the two lines).
- Wave 2: S2 on the Mac through Remote Control after S1 (real install, offline runs, record fixtures).
- Wave 3: S3 (subagent) after S2; S4 may still be running.
- Wave 4: S5 on the coordinator (needs S3 + S4, then the live Archify run on the Mac); then S6.

## Living-spec deviations log

(Empty at /plan time. /build appends as plan diverges from reality.)

- 2026-12-09 S4: ledger rows are append-only "touch" rows (start = end = event instant) written on `phase.started` and on finish events, folded by `readSessionLedger` into spans per (vendor, session id, pitch, phase, scope). Hooks are short-lived processes, so there is no open/close pairing. A session with no known context writes nothing and joins as `(unattributed)`.
- 2026-12-09 S4: the runtime `FsDeps` has no `O_APPEND`/`O_CREAT` constants, so the append opens with `"a"` mode 0600 after an lstat check (small check-to-open window); reads use `O_NOFOLLOW`. Candidate for /audit.
- 2026-12-09 S1/S4: worktree subagents branched from `main`, not the build branch; their commits are cherry-picked without the worktree's regenerated `graphify-out/` files. `shipped-files.txt` is regenerated by the coordinator with `UPDATE_SHIPPED_FILES=1`.
- 2026-12-09 S1: the pin lives at `ai-framework/integrations/ccusage.pin.json`, not `ai-framework/tools/`: `ai-framework/tools` is not in bundle-sync's `SYNCED_DIRS`, and editing bundle-sync would overlap pitch 11 (C11). `integrations/` is already synced.
- 2026-12-09 S1: no `node:zlib`/`node:crypto` (the runtime invariant forbids `node:*` in production code): gunzip uses `DecompressionStream`, sha512 uses `crypto.subtle`, file hashes use `deps.crypto.sha256Hex`. Extra refusals: case-insensitive duplicate paths, >256 MiB unpacked, >4096 entries.
- 2026-12-09 S1: installed-project fixtures in `installed-upgrade.test.mts` and `runtime/upgrade.test.mts` now carry `.project/tools/` in their hand-merged `.gitignore` (needed by the new doctor check).
- 2026-12-09 S2: only Claude has a project field (`projectPath`, encoded, holds the home path). Codex and OpenCode sections are labelled "all projects on this machine"; OpenCode has no time field, so its window is "not reported". Codex ids are rollout paths and stay `(unattributed)`. OpenCode id equality is format-only until the ledger sees an OpenCode session.
- 2026-12-09 S2: the network-off check used the macOS sandbox (`deny network*`) and a dead-end proxy instead of a non-offline control run (not approved).
- 2026-12-09 S3: Claude's project folder encoding turns every character outside `[A-Za-z0-9]` into `-` (checked against `~/.claude/projects`: `.` and `_` too), not only `/`. Rows with negative, string or non-finite numbers are dropped and counted instead of becoming `Unreported`. The 4 MiB cap is enforced at spawn (`maxBufferBytes`), on stdout and in the parser. Pinned config: `ai-framework/integrations/ccusage.config.json` (`{}`). Module stays one file (823 lines), no split.
- 2026-12-09 S5: the data file is `.project/metrics/tokens.toon`, not `tokens.json`: `writeData` writes only `.toon` (rules/machine-data-format.md). Track B's flow-report pointer follows this name.
- 2026-12-09 S5: the report lives in `ai-framework/scripts/token-usage-report.mts` (token-tool `report` loads it on demand, avoiding an import cycle); token-tool was already 823 lines. Its owned-write of drafts copies facts-gather's contract (receipt or `.written-sha256`, hard-link publish) instead of sharing it, so pitch 11's `facts-gather.mts` is untouched; dedupe is a follow-up.
- 2026-12-09 S5: the explainer carries one bar chart (tokens by vendor) through Archify's `chart` block with a `tokens.chart.json` data file beside the draft, instead of a `xychart-beta` fence (the JSON draft has no fence). A session that the ledger names under several pitches is shown under all of them joined (`a + b`), never split by time.
- 2026-12-09 S5: on the first live run the ledger had no rows (phases are captured from slash commands and Skill calls, which this build did not use), so every session shows `(unattributed)`; the page says attribution starts at the first ledger entry.
- 2026-12-09 audit: Claude per-model breakdowns carry the four token parts but no `totalTokens`, so the per-model total is derived
  as their sum only when all four are reported (it stays `Unreported` otherwise). Before this, every Claude model showed 0 tokens.
- 2026-12-09 audit: the ledger append now checks the opened file (`fstat`: regular, one link, same dev/ino as the lstat) before
  the mode change and the write, closing the S4 window. The page and Markdown list measured gaps per vendor (unreadable rows,
  other folders, "no ledger entry yet" versus "ledger ids never matched") and each vendor row shows how many sessions are tied.
