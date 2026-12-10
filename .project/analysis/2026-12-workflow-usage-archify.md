# Spike S0 (pitch 13 Track A): workflow-usage through Archify

**Date**: 2026-12-09  •  **Archify**: installed package at `.project/skills/packages/tt-a1i/archify/archify/` (validate, deliver; update check off)

## Method

A throwaway script (not committed) called `createReports` on the real store `.project/metrics/workflow-usage.json` and on no
store (`null`, the empty case), turned every table into one explainer `comparison` block (an empty table into a `callout`),
and ran `archify validate explainer` and `deliver` on the draft. The drafts and the page were deleted afterward.

## Results

| Question | Answer |
|---|---|
| Largest table | `By vendor`, `By pitch`, `Daily activity`: 12 columns (label + 11). `By pitch` has the most rows today: 19. Schema caps are 500 columns, 500 rows, 500 cells per row. |
| Longest label or header | 50 characters (cap 100, `$defs/short`); longest cell 24 characters. No truncation needed today; S4 still truncates visibly at 100 and the Markdown keeps the full value. |
| Real store draft | `validate`: ok, 0 errors, 0 warnings. `deliver`: ok. Page is `lang="en"`, 11 tables. |
| Empty store draft | `validate`: ok, 0 errors, 0 warnings. With no store, `createReports` returns only Activity, Collection health and Pending; the per-dimension tables are absent, as on today's page. |
| Empty tables | `By provider/model` and `By agent role` have 0 rows on the real store. A `callout` naming the daily window validates. Every Archify array needs at least one item, so an empty `comparison` is never emitted. |
| Wide tables | Four tables (three of 12 columns, one of 9) are wider than the 950px panel; Archify wraps them in a horizontal-scroll container (`overflow-x: auto`), like today's page. Acceptable; no split. |

## Decisions for S4

- One panel per today's section, in today's order; a `comparison` per non-empty table, a `callout` (level `note`) per empty one,
  naming the daily window and the unit ("No events recorded between <from> and <to>.").
- Header facts (collection status, capture, counted since, last recorded, generated, workflow version, evidence) become a `facts`
  block; retention and collection limits become a `list` panel. The first-use example stays in the Markdown and the callout text.
- One chart: daily `Phase finishes` and `Session starts` from the `Daily activity` table (`kind: "bar"`, `x: "day"`), written as a
  chart data file beside the draft. Skipped when the daily table is empty.
- Labels pass through `inert()` and are cut at 100 characters with a visible `…`.
