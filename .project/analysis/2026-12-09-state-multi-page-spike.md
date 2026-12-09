# Spike S0: Archify v3.3.0 multi-page navigation (pitch 11-state-multi-page)

**Date**: 2026-12-09 • **Archify**: v3.3.0, pinned commit `af3aaf3c`, installed package • **Fixtures**: scratch only, not committed

Fixtures: an architecture report map (`map.architecture.json` → `state.html`) whose API node has two drilldowns, one to a
workflow child (`child-workflow.html`, `diagram_type: workflow`) and one to an explainer (`overview.html`, no `diagram_type`);
the workflow child adapted from `examples/agent-tool-call.workflow.json`; the explainer copied from this checkout's
`.project/reports/state.explainer.json`. Every command ran with `ARCHIFY_UPDATE_CHECK_DISABLED=1`.

## Evidence

| Command | Exit | `ok` |
|---|---|---|
| `validate workflow child.workflow.json --json` | 0 | true |
| `validate architecture map.architecture.json --json` (targets not yet on disk) | 0 | true |
| `validate explainer overview.explainer.json --json` | 0 | true |
| `deliver architecture map.architecture.json state.html --json` (before the children existed) | 0 | true |
| `deliver workflow child.workflow.json child-workflow.html --json` | 0 | true |
| `deliver explainer overview.explainer.json overview.html --json` | 0 | true |
| `deliver workflow …` again to the same output | 0 | true |

Each delivery wrote `<output-stem>.delivery.json` beside its HTML (`state.delivery.json`, `child-workflow.delivery.json`,
`overview.delivery.json`).

## Answers

- **(a) Does `validate` or `deliver` require a drilldown target to exist?** No. Both pass with missing targets. So
  the order does not matter to Archify; the playbook still delivers children first and the map last, so a failed child
  never leaves a map that links to it.
- **(b) Does a workflow child get a Back without `parentHref`?** Yes, by code reading the rendered pages. The map rewrites
  every `data-archify-drilldown` anchor to `<child>.html?from=<current page>`, and the workflow page's `resolveParentHref()`
  reads `from` (checked by `isSafeRelativeHtmlHref`) before any authored `parentHref`. Both functions are present in
  `child-workflow.html` and `state.html`. Not checked in a live browser: the browser pane refused both `file://` and a
  loopback server here. The manual check in S6 opens it for real.
- **(c) Can the map drill into an explainer page?** Yes. A drilldown with no `diagram_type` validates and renders. The
  explainer page has no Back control (`resolveParentHref` is absent and explainer links are HTTP(S) only), so a reader
  returns from the Overview with the browser's Back. Recorded as a plan deviation.
- **(d) Does `deliver` overwrite its own earlier output in place?** Yes, the second delivery to the same path passed and
  rewrote the receipt.

## Consequences for the plan

- No fallback "Report map" node is needed in workflow pages.
- Receipt naming is `<html stem>.delivery.json`: for `state-agents.html` it is `state-agents.delivery.json`. S1 and S6 key
  ownership on that name.
- `state.delivery.json` keeps its name but will now describe the map (architecture), not the explainer. The reset in S6
  must still prove an older explainer `state.html` by its own receipt hash, which it already does.
