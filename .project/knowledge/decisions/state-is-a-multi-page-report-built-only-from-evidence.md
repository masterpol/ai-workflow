---
id: state-is-a-multi-page-report-built-only-from-evidence
type: decision
status: accepted
created: 2026-12-10
updated: 2026-12-10
tags: [state-report, archify, reports, deployment, ci, code-analysis]
related: [archify-renders-the-state-report, state-project-depth-for-installed-projects, a-config-reader-over-an-untrusted-tree-counts-what-it-cannot-read, a-copied-owner-marker-does-not-prove-a-folder-is-yours, archify-code-analysis-ignores-gitignore, a-page-that-publishes-words-lifted-from-source-cannot-promise-no-secret-reaches-it]
alternatives: [one-explainer-page, parse-only-known-frameworks, model-traced-request-chain]
applies-to: [state]
source: 11-state-multi-page
---

# Decision: `/state` is a report map with one page per view, and each page exists only when evidence does

Contract: `ai-framework/integrations/state-report.md`. Spikes: `.project/analysis/2026-12-09-state-multi-page-spike.md` and
`.project/analysis/2026-12-star-map-spike.md`.

**Pages (2.74.0)**
- The entry page is a native Archify architecture "report map", because an explainer can link only HTTP(S) and Archify's own
  `drilldowns` link same-folder pages. So every page sits flat in `.project/reports/`.
- The earlier one-page report is kept unchanged as the Overview. The others are deployment ownership, delivery workflow, agent tool-call
  loop and incident runbook. One view per page also avoids the explainer's four-diagram cap.
- A page with no evidence is not built; the map shows its reason ("No deployments found"). Owners are never guessed ("owner not
  recorded"), and CI deploy environments are their own group because no file says which service a job deploys.
- Archify does not check that a linked page exists. The playbook validates every page first, then delivers the children and the map last,
  so a failure leaves the earlier map in place.
- Workflow and architecture pages get Back from the map's `?from=`; the Overview has no Back, so readers use the browser's.
- CI is read from GitHub Actions only. Evidence paths go in a node's hover text, because Archify's structured `sources` need a pinned Git
  revision, and the collector does not read Git. `deployment-ownership` engineering profile stays unset: it is a fail-closed review mode.
- Layout repair is report-only: drafts are collector output and are never hand-edited.
- Each page is owned, and reset by `bundle-sync`, through its own receipt hash.

**Dependency star map (2.79.0)**
- Opt-in per run. `state-star-map.mts --apply` is the only allowed use of Archify Code Analysis: `prepare` with fixed arguments, an
  allow-listed environment and the script's own exclude config, into a folder created fresh for that run. It runs no project code and
  makes no network call.
- The map links the page when it was built, otherwise it shows the recorded reason. `bundle-sync` does not reset it.
- The Archify install it runs is not hash-checked (open followup).

**API request chain: parked 2026-12-10**
- The owner chose a chain traced by the model with a citation on every step over parsing known frameworks only. It was built but not
  released: text from the source kept reaching the page. The lessons are in
  [[a-page-that-publishes-words-lifted-from-source-cannot-promise-no-secret-reaches-it]]; the safer design is in
  `_parked/11c-state-request-chain`.

**Standing limits.** No `preview`, `start` or local server. No project code, database or network. No vendored or trimmed Archify, and its
pin stays at v3.3.0 until a bump re-measures the 25 MiB install cap. `/state` never edits `status.md`, `runs/` or pitch records. Archify's
`story`, video and `pr` modes are not used.
