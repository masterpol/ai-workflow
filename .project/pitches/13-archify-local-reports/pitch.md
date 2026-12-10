# Pitch: 13-archify-local-reports

**Date**: 2026-12-09  •  **Appetite**: epic in two big-batch tracks (escalated from /shape-lite: 3 renderers, ~812 lines, overlap with pitch 12 Track B).
Track A: shared Archify draft module + workflow-usage page (~13 files, ~800 LOC). Track B: flow-report page, after pitch 12 B3 (~6 files, ~300 LOC).
**Stack**: backend (Node `.mts` scripts), local HTML reports

## Problem

The owner opens several local reports and they look like three different products: `/state` and `tokens.html` are Archify
pages (themes, panels, charts, dark/light, export), while `workflow-usage.html` and `flow-report.html` are hand-styled tables
with their own CSS. The owner wants every local report the workflow renders to look like Archify output.

## Knowledge consulted

- [decisions/archify-renders-the-state-report] — constrains: Archify is pinned instance data, run only as `validate` and
  `deliver` for `explainer` with `ARCHIFY_UPDATE_CHECK_DISABLED=1`; every string is made inert; a failing validate is a failed report.
- [patterns/a-report-never-overwrites-a-file-it-did-not-write] — applies: drafts are owned by receipt or `.written-sha256`.
- [patterns/join-metrics-by-exact-identity-and-disclose-evidence-windows] — applies: the reports keep their units, windows and gaps
  visible; restyling must not drop disclosures.
- Followup (pitch 12 audit S9): the owned-write is copied in `facts-gather.mts` and `token-usage-report.mts`; a third and fourth copy
  would make the drift worse, so this pitch shares it (marker written before the data).
- [patterns/a-writer-reinspects-the-target-at-the-publish-step] — its checklist is the shared owned-write's acceptance criteria.
- [patterns/allow-list-untrusted-labels-at-ingest-and-at-render], [patterns/parse-untrusted-values-and-re-emit-them],
  [issues/counting-untrusted-labels-in-a-plain-object-inherits-prototype-keys] — draft and chart text built from parsed values,
  re-checked at render, counted in prototype-free maps.
- [issues/a-real-schema-breaks-a-naive-erd] — Archify validate refuses whole drafts on awkward shapes; test real shapes through it.
- [issues/metrics-ancestor-swap-during-async-lease], [decisions/collector-metrics-lease-design] — draft writes pin the
  `.project/reports` chain; Archify never runs while the metrics lease is held.
- [decisions/state-project-depth-for-installed-projects] — ownership of delivered pages is by recorded hash, never by name.

## Solution sketch (breadboard)

**Places**
- `ai-framework/scripts/workflow-metrics-report.mts` (`workflow-metrics.mts report`): today writes `workflow-usage.{md,html}` into
  `.project/metrics/`.
- `ai-framework/scripts/flow-render.mts` / `flow-report.mts --apply`: today writes `flow-report.{json,md,html}` with generation markers.
- A shared Archify draft module (new): owned-write of drafts and chart data into `.project/reports/`, the explainer helpers
  (`inert`, number formats), and the fixed validate/deliver command text. Single owner of these helpers (pitch 11 B/C import it).
- `token-usage-report.mts` and `facts-gather.mts`: move onto the shared module (no visible change; draft names and receipts
  byte-identical, their tests stay green).
- Docs: `ai-framework/docs/token-consumption.md` (workflow usage section), the flow-report doc lines, `SETUP.md`.

**Affordances**
- Each report writes an explainer draft (`workflow-usage.explainer.json`, `flow-report.explainer.json`) plus chart data where a
  series exists, built only from parsed numbers and allow-listed labels, into the Git-ignored `.project/reports/`.
- The Markdown output stays as the fallback and the agent-readable copy; the hand-styled HTML is removed.
- The command prints the Archify validate and deliver lines (as `token-tool report` does); without Archify it says it is missing
  and the Markdown is the report.

**Connections**
metrics stores (unchanged, under the metrics lease) → report data (unchanged) → explainer draft + Markdown → Archify validate →
deliver → `.project/reports/<name>.html`.

## Rabbit holes

**Resolved here**
- Empty data (critique S1) → every Archify array needs at least one item, so an empty table or gap list becomes a callout that names
  the window and unit ("no events between X and Y"); a report from an empty store must still validate.
- Who runs Archify → the command prints the validate and deliver lines, as `token-tool report` does; no script spawns Archify, so
  nothing external runs under the metrics lease.
- Ignore rule → `.project/reports/*` is already ignored (`.gitignore:22`); the doctor check for it is pitch 12 followup S8.
- Which reports → `workflow-usage` and `flow-report`. `token-consumption.html` (legacy collector) is deleted by pitch 12 Track B2,
  so it is not restyled. `/state` and `tokens.html` are already Archify.
- Look and feel → Archify's own output, not CSS copied from it: copying its stylesheet would fork a third-party theme.

**Pushed to /plan as risk**
- Table shape: `comparison` allows 500 columns, rows and cells but labels are capped at 100 characters (`$defs/short`); S0 renders
  the real report's largest table through `archify validate` and decides visible truncation.
- Track B: flow-report's generation markers and CSP: the delivered page cannot carry the marker, so the owner token moves to the
  draft (generation id in a visible field) and `--apply` warns when the draft is newer than the page; its apply tests are rewritten.
  Track B starts after pitch 12 B3 (which rewires flow-report inputs and owns the token-file change).
- Whether bundle-sync resets the new drafts and pages (by hash, like `/state`) or leaves them alone; decide in /plan.
- Tests that assert today's HTML (`lang`, `th`, escaping, CSP) move to the draft JSON; a per-field grep test proves hostile labels
  reach the draft only as inert text.

**Pushed to no-go**
- Restyling the legacy `token-consumption.html` (deleted in pitch 12 B2).

## No-gos (this pitch)

- ✗ Copying or vendoring Archify CSS or code into the bundle.
- ✗ Changing what the reports count, their stores, the metrics lease or the JSON outputs.
- ✗ Network, telemetry or update checks when rendering.
- ✗ Committing any draft or page (all under Git-ignored `.project/reports/` or `.project/metrics/`).
- ✗ Making Archify a hard dependency: without it, the Markdown report still works.

## Critique findings

| ID | Perspective | Severity | Type | Disposition |
|----|-------------|----------|------|-------------|
| C1 | skeptic | high | rabbit-hole | Archify arrays need ≥1 item; empty sections would fail validate → callout with window and unit. Addressed |
| C2 | skeptic | high | rabbit-hole | flow-report markers cannot live in an Archify page → owner token moves to the draft; Track B, after 12 B3. Addressed |
| C3 | skeptic | medium | rabbit-hole | HTML assertions (CSP, escaping, `th`) become obsolete → move to draft tests plus a hostile-label grep test. Pushed to /plan |
| C4 | appetite-auditor | medium | scope-overrun | 16–19 files projected for one big-batch (cap 15) → split into Track A (~13 files) and Track B (~6). Addressed |
| C5 | appetite-auditor | medium | ambiguity | facts-gather in or out → in Track A (shared owned-write closes 12 S9 and gives 11 B/C one module). Addressed |
| C6 | knowledge-historian | high | missed-pattern | writer re-inspects at publish; labels re-checked at render; parse and re-emit → cited, acceptance criteria. Addressed |
| C7 | knowledge-historian | high | missed-issue | Archify refuses whole drafts on awkward shapes → S0 runs real shapes through validate. Addressed |
| C8 | knowledge-historian | high | missed-pattern | ancestor swap across the async lease → pin `.project/reports` chain; Archify never under the lease. Addressed |
| C9 | knowledge-historian | medium | missed-decision | ownership by recorded hash; bundle-sync reset of new pages → pushed to /plan |
| C10 | knowledge-historian | medium | missed-pattern | `.project/reports/` ignore rule and doctor check → rule exists (`.gitignore:22`); doctor check is 12 followup S8. Acknowledged |
| C11 | cross-pitch-projector | high | conflict | flow-report and flow-render vs 12 B3 → Track B after 12 B3; B3 owns the input change. Addressed |
| C12 | cross-pitch-projector | high | conflict | facts-gather vs 11 Tracks B/C → extraction lands first in Track A; 11 B/C plan against the shared module. Addressed |
| C13 | cross-pitch-projector | medium | conflict | `token-consumption.md`, `SETUP.md` vs 12 B4 → Track A edits its own workflow-usage section only. Addressed |
| C14 | cross-pitch-projector | low | drift | pitch 12 B3 text says `tokens.json`; the shipped file is `tokens.toon` → fix at 12 B3's /plan. Acknowledged |

## Bet decision

☑ **Bet** (→ /plan Track A), 2026-12-09 (bet card, 04:12 UTC). Critique C9 and C3 go to /plan; C10 and C14 acknowledged.  
☐ Re-shape — named gap: {…}  
☐ Pass — moved to `.project/pitches/_parked/13-archify-local-reports/`; reason: {…}
