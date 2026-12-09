# Pitch: 12-ccusage-token-tracking

**Date**: 2026-12-09  •  **Appetite**: epic, decomposed: Track A (big-batch) then Track B as B1–B4 (each ≤ big-batch)
**Stack**: backend (Node `.mts` scripts, hooks, pinned third-party binary) + Archify rendering

> Status: **bet 2026-12-09** (Track A to /plan). Escalated from /shape-lite (>2 files; `ai-framework/rules/security.md` §9).
> Owner chose ccusage over tokscale and splitrail (comparison: project files `research/token-monitoring-tools.md`).
> Owner added 2026-12-09: render the report with Archify where possible; reports stay local and git-ignored; the new report replaces the old token artifacts.

## Problem

Bryan cannot tell what a pitch, a vendor or a model costs in tokens or money. The home-grown collector misses most of it:
on 2026-12-09, 855 of 1,572 Claude completions had no usage and Claude cost is never priced; Codex reported 0 tokens in
49 of 49; Cursor is not wired; 4,462 of 4,892 completions have no pitch. ~3,000 lines of collector, transcript reader and
report code carry that. Usage already recorded cannot be tied to pitches after the fact; attribution starts when Track A ships.

## Knowledge consulted

- [patterns/a-pinned-package-is-only-pinned-if-its-environment-cannot-redirect-it] exact semver, verify returned version, deny runner/loader/TLS env.
- [decisions/archify-renders-the-state-report] pinned, git-ignored instance data, only `validate`/`deliver explainer`, update check off.
- [decisions/token-metrics-dimensions-design] `Unreported`/`Unpriced` never read as 0. **Conflict:** it records that the owner
  reserved transcript reads; ccusage reads Claude/Codex/OpenCode logs (usage numbers only). Bet-time question.
- [patterns/join-metrics-by-exact-identity-and-disclose-evidence-windows], [issues/native-capture-needs-state-boundary-attribution] join on exact ids only.
- [issues/local-data-ignored-only-in-the-bundle-reaches-git-in-installed-projects] ignore rule + doctor + SETUP + fixture land together.
- [patterns/a-report-over-an-untrusted-tree-runs-only-bundle-code], [issues/backtracking-regex-over-untrusted-text-is-quadratic], [rules/security.md §9].
- [patterns/a-doctor-check-stays-offline-and-the-live-check-is-its-own-command] doctor reads receipt and hashes only.

## Solution sketch (breadboard)

**Places**: `.project/tools/ccusage/<version>/` (new, git-ignored) · `ai-framework/scripts/token-tool.mts` (install, verify, run, report)
· `workflow-capture` session ledger (new, append-only) · `.project/metrics/tokens.json` (data) · `.project/reports/tokens.explainer.json`
→ Archify → `.project/reports/tokens.html` (both already ignored by `.project/reports/*`) · doctor · hooks.

**Track A — add ccusage beside the old collector**
1. `token-tool install`: fetch the exact pinned `ccusage` + host `@ccusage/ccusage-<os>-<arch>` tarballs, check version and pinned
   sha512, unpack (no `npm install`, no lifecycle scripts), write a receipt. Add `.project/tools/` to `.gitignore`, the doctor's
   required-rule list, SETUP.md, and an installed-project fixture in the same change.
2. Session ledger: `workflow-capture` appends `vendor, raw session id, pitch, phase, scope, start/end` to a bounded, append-only,
   ignored file (today's workflow-usage keeps only hashed ids, 32 sessions).
3. `token-tool report`: run the binary per vendor with `--offline` on every subcommand, a pinned `--config`, env = allow-list
   (`HOME`, `TZ`, `DO_NOT_TRACK=1`, `CCUSAGE_TELEMETRY_DISABLED=1`, vendor dirs `CLAUDE_CONFIG_DIR`/`CODEX_HOME`/`OPENCODE_DATA_DIR`
   only when set), cwd outside the project; refuse `--jq` and `--no-offline`. Parse size-capped JSON linearly; join on exact
   session id; unmatched rows stay `(unattributed)` with their window shown; Cursor shown as `not tracked`.
4. Render: write `tokens.explainer.json` from parsed numbers only, then Archify `validate` + `deliver`. Without Archify, stop after
   a Markdown preview (same rule as `/state`).

**Track B — retire the old collector (after A has run on real logs; after pitch 11 S1–S2 and one pitch-06 rollout)**
- B1 unwire hooks (Claude, Codex, OpenCode plugin), move `resolvePhaseContext` into `workflow-capture`.
- B2 delete `token-consumption`, `token-report`, `transcript-usage` (+ tests). **Keep `metrics-lock`** (workflow-usage and flow-report use it).
- B3 consumers: `flow-report` (point to `tokens.json`; drop its dead `state.json` history read), doctor, `runtime/migrate`, bundle-sync prune rules, tests.
- B4 docs; remove old `token-consumption.{json,md,html}` from `.project/metrics/` once `tokens.html` exists (owner: replace old artifacts).

## Rabbit holes

**Resolved here**
- Telemetry/network → flags on every subcommand + env opt-outs + pinned config; a test with network blocked asserts no `telemetry.json`.
- Install shape → not `add-skill` (no skill repo); pinned tarballs like Archify's pin, ~6 MiB per platform.
- Cursor → no local token logs; only a session token works, which breaks the credentials rule. Shown as a gap.
- Lease → stays; only token code leaves.

**Pushed to /plan**
- S0 spike: ccusage `--json` fields per vendor (session id, project path, model, cost) and whether they match the ledger ids.
- Project scoping: per-project filter (path or session) or the report is global and says so.
- Archify explainer shape for tables of numbers (may need a `table` section or several diagrams).
- macOS quarantine on the unpacked binary; Linux CI uses recorded JSON fixtures (Mach-O cannot run there).
- File overlap with pitch 11 (`bundle-sync`, `facts-gather`, doctor) and pitch 06 (hook files): sequence, name each reset list.

**Pushed to no-go**
- Cursor token tracking. Back-filling past usage into pitches.

## No-gos (this pitch)

- ✗ Network, telemetry, update checks or pricing fetch at report time.
- ✗ Reading or storing any vendor credential or session token.
- ✗ `npx`/`latest`, or committing the binary or any report to Git.
- ✗ Migrating old `token-consumption.json` totals into the new report.
- ✗ Removing the old collector before Track A's report has run on real logs.
- ✗ bundle-sync shipping or resetting `.project/tools/` or `.project/metrics/`.

## Critique findings

| ID | Perspective | Severity | Type | Disposition |
|----|-------------|----------|------|-------------|
| C1 | skeptic | high | rabbit-hole | workflow-usage stores only hashed session ids (32 kept, 74 evicted) → added session ledger (A2); past usage unattributed. Addressed |
| C2 | skeptic | high | rabbit-hole | `metrics-lock` still used by workflow-usage and flow-report → kept; lease-flake claim dropped. Addressed |
| C3 | skeptic | medium | rabbit-hole | env scrub hides vendor dirs; auto-discovered `ccusage.json` can turn network on → allow-listed dirs + pinned `--config` + hostile-config test. Addressed |
| C4 | skeptic | medium | rabbit-hole | `--offline` default differs by subcommand; binary holds litellm, models.dev, telemetry URLs; `--jq` → flag on every call, refuse `--jq`/`--no-offline`, network-blocked test. Addressed |
| C5 | knowledge-historian | high | missed-decision | transcript-read reservation in token-metrics-dimensions-design → owner allowed usage-only log reads at bet. Addressed |
| C6 | knowledge-historian | high | missed-issue | ignore rule must land with doctor, SETUP, fixture → in A1. Addressed |
| C7 | knowledge-historian | medium | missed-pattern | exact-id join, disclosed windows; linear capped parse; offline doctor → in A2–A3. Addressed |
| C8 | knowledge-historian | medium | followup-gap | flow-report reads a dead `state.json` history → fix in B3. Addressed |
| C9 | appetite-auditor | high | scope-overrun | Track B ~42 files / ~6,000 LOC → split into B1–B4. Addressed |
| C10 | appetite-auditor | low | estimate | Track A ~11 files / ~1,100 LOC (+ ledger, explainer) — near the cap; plan may split A. Acknowledged |
| C11 | cross-pitch-projector | high | conflict | `bundle-sync`, `facts-gather`, doctor shared with pitch 11 → Track B after pitch 11 S1–S2. Addressed |
| C12 | cross-pitch-projector | medium | conflict | hook files shared with pitch 06; migrate/bundle-sync need prune rules → B after one 06 rollout; prune in B3. Addressed |

## Bet decision

☑ **Bet** (→ /plan Track A), 2026-12-09. Owner allowed ccusage to read local agent logs for usage numbers only (lifts the transcript-read reservation in `token-metrics-dimensions-design` for this tool; no prompt or response text stored). C5 closed; C10 acknowledged.  
☐ Re-shape — named gap: {…}  
☐ Pass — moved to `.project/pitches/_parked/12-ccusage-token-tracking/`; reason: {…}
