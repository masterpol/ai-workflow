---
id: local-reports-render-through-archify-from-one-owned-draft-writer
type: decision
status: accepted
created: 2026-12-10
updated: 2026-12-10
tags: [archify, reports, rendering, metrics, ownership, security]
related: [archify-renders-the-state-report, a-writer-reinspects-the-target-at-the-publish-step, an-ownership-marker-restore-overwrote-a-concurrent-runs-record, allow-list-untrusted-labels-at-ingest-and-at-render, a-word-boundary-secret-pattern-misses-a-glued-key]
alternatives: [hand-styled-html-per-report, copy-archify-css]
applies-to: [workflow-metrics, flow-report, token-usage-report, state]
source: 13-archify-local-reports
---

# Decision: every local report the workflow renders is an Archify page built from one owned draft writer

The owner asked that local reports look exactly like Archify output (2026-12-09). Copying Archify's CSS would fork a third-party
theme, so the reports stop rendering HTML themselves.

**What holds now**
- `ai-framework/scripts/archify-draft.mts` is the only writer into `.project/reports/`: a pinned directory chain, owned write
  (Archify receipt `specification.sha256` or a `.written-sha256` record; marker before data, compare-and-swap marker), `inert` /
  `inertProse` for untrusted text, `emptyCallout` so an empty table still validates, and the printed validate/deliver lines.
- workflow-usage (`--format explainer`) and flow-report (`--format explainer`; `--format html` exits 2) write an explainer draft
  after the metrics lease; JSON and Markdown keep their markers and are published as before. `/state` and the token report use
  the same module.
- No script runs Archify, so nothing external runs under the lease and there is no network or update check. Without Archify the
  Markdown is the report.
- A delivered page cannot carry a generation marker: the generation id is a visible fact in the draft, and `--apply` says when an
  existing page shows an earlier generation. It never reads, compares or deletes a page.
- Old hand-styled HTML (`.project/metrics/workflow-usage.html`, `flow-report.html`) is left as found. bundle-sync does not reset
  these local metrics pages.
- Archify limits that shape drafts: labels ≤100 characters (cut visibly with "…"), every array non-empty, links only from
  `[label](href)` (so `[` made inert means no link), drilldowns same-folder only.
