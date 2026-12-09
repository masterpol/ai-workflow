# ccusage 20.1.3 JSON shape per vendor (pitch 12, S2 spike)

**Run**: 2026-12-09 on the owner's Mac (darwin-arm64), binary installed by `token-tool install` (receipt verified).
**Command per vendor**: `ccusage <claude|codex|opencode> session --offline --json --config <pinned {}>`, cwd = empty temp
dir, env = `env -i HOME TZ=UTC DO_NOT_TRACK=1 CCUSAGE_TELEMETRY_DISABLED=1` (plus `PATH=/usr/bin:/bin` only for `--help`).
Each run exits 0 in ~0.5 s with empty stderr. Fixtures: `ai-framework/scripts/fixtures/ccusage/{claude,codex,opencode}.json`
(three real sessions per vendor, numbers and model names kept; ids, paths and file names replaced with synthetic values).

## Fields per vendor

| | Claude (`claude session`) | Codex (`codex session`) | OpenCode (`opencode session`) |
|---|---|---|---|
| Top level | `{sessions[], totals}` | `{sessions[], totals}` | `{sessions[], totals}` (`totals.unpricedModels[]`) |
| Session id | `sessionId`: UUID | `sessionId`: `YYYY/MM/DD/rollout-<timestamp>-<uuid>`; `sessionFile`: rollout file name | `sessionId`: `ses_…` |
| Project | `projectPath`: Claude's encoded project folder (`-Users-…-<repo>`; **holds the home path**) | none (`directory` is the `YYYY/MM/DD` log folder) | none |
| Time | `firstActivity`, `lastActivity` (ISO) | `lastActivity` only | none |
| Model | `modelsUsed[]`, `modelBreakdowns[]{modelName, cost, tokens…, cacheCreation1hTokens}` | `models{<name>: {tokens…, reasoningOutputTokens, isFallback, tierBreakdowns[]}}` (no per-model cost) | `modelsUsed[]`, `modelBreakdowns[]{modelName, cost, tokens…}` |
| Tokens | `inputTokens`, `outputTokens`, `cacheCreationTokens`, `cacheReadTokens`, `totalTokens` | same + `reasoningOutputTokens` | same as Claude |
| Cost | `totalCost` (USD) | `costUSD` (USD; `isFallback: true` = priced with a fallback model) | `totalCost` (USD); `0` for models in `totals.unpricedModels` |
| Sessions on this Mac | 420 (257 in this repo's project folder) | 468 | 186 (21 with cost 0) |
| Output size | 364 KB | 457 KB | 112 KB |

## Do the ids equal the raw ids the hooks see?

- **Claude: yes, confirmed.** `workflow-usage.json` keys sessions by `sha256(["session", vendor, rawId])`. Hashing every
  ccusage Claude `sessionId` that way matches **32 of 32** stored hook sessions. Claude hooks send the same UUID
  (`payload.session_id`).
- **OpenCode: format matches, not yet confirmed.** The plugin captures `data.sessionID` (`ses_…`), the same form as
  ccusage's `sessionId`; no OpenCode session is stored in `workflow-usage.json` today, so there was nothing to hash
  against. The S4 ledger confirms it on the first OpenCode run; until then a non-match stays `(unattributed)`.
- **Codex: not joinable.** Codex is not captured (no hook). Its ccusage id is the rollout path; the raw Codex session
  UUID is its last 36 characters. Codex rows stay `(unattributed)` (pitch C7: no time-window join).

## Offline and telemetry

- With network denied by the macOS sandbox (`sandbox-exec '(deny network*)'`), all three runs exit 0 with empty
  stderr; Codex and OpenCode output is byte-identical to the unsandboxed run (Claude differs by one session: the live
  build session itself grew). `--offline` with the pinned config needs no network for these subcommands.
- Behind a dead-end local proxy (all proxy env vars set), the three offline runs opened **0** connections.
- No `telemetry.json`, cache or config file was written under `~/.config`, `~/.cache`, `~/Library/Caches`,
  `~/Library/Application Support` or `~/.local`, and the temp cwd stayed empty.
- Not run: any call without `--offline` (outside the owner's approval).
- The binary embeds `https://telemetry.ccusage.com/v1/ping`, the LiteLLM pricing URL and `https://models.dev/api.json`,
  and auto-discovers `ccusage.json`: S3 keeps `--offline`, the pinned `--config` and the temp cwd on every call.

## Consequences for S3 and S5

1. **Project scoping**: only Claude carries a project. S5 filters Claude rows by `projectPath` equal to the project
   root encoded the way Claude encodes it, and never stores or prints `projectPath`. Codex and OpenCode have no
   project field: their sections are labelled "all projects on this machine".
2. **Join**: exact `(vendor, sessionId)` against the S4 ledger. Claude joins as is; OpenCode joins as is (pending
   confirmation); Codex is `(unattributed)`.
3. **Windows**: unattributed Claude rows show `firstActivity`–`lastActivity`; Codex shows `lastActivity`; OpenCode has
   no time field, so its window is "not reported".
4. **Unpriced**: an OpenCode model listed in `totals.unpricedModels` (cost `0`) is `Unpriced`, never `$0`. Codex
   `isFallback: true` is shown as "priced with a fallback model". Codex has no per-model cost: per-model cost is
   `Unreported` there.
5. **Size cap**: outputs run ~0.9 KB per session (≈ 4,600 sessions per 4 MiB). The 4 MiB cap holds today; S3 keeps
   it and reports a clear "output over the cap" error instead of a partial parse.
6. **Parsing**: ids differ per vendor, so S3's allow-lists are per vendor: Claude UUID, OpenCode
   `^ses_[A-Za-z0-9]{1,64}$`, Codex `^\d{4}/\d{2}/\d{2}/rollout-[A-Za-z0-9-]{1,96}$`.
