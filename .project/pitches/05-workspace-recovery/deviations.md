# Deviations: workspace-local-data

- 2026-11-28 (S1, coordinator, on the worker's question): `workspace-report.mts` (303 lines before this change) takes a **cohesive-unit
  exception** to the 80-line utility module limit. **Cohesion:** the area totals and the local view come from one walk that shares the entry
  budget, the depth limit, the link and moved-folder refusals, the incomplete marking and the tracked-path set; the plan forbids a second walk.
  **Alternative considered:** a separate pure module for the note table is possible, but it needs a new script and also edits to the doctor's
  script list and the shipped list, which breaks the 5-file appetite. **Limits:** the note choice stays a pure function and each new function
  stays under 50 lines. Not covered: the file was already over the limit with no recorded exception.
- 2026-11-28 (audit cycle 1, owner chose option 1): the `can be made again` note is **removed**; the two parse-cache items now say `unknown`
  unless another note or the Git override applies. This replaces the plan's first note row and its unknown-tracking override, and the pitch's
  first table row. A listed folder the walk cannot reach now shows as `incomplete` instead of vanishing.
- 2026-11-28, owner: the stop limit is raised from 350 to **400** changed lines for this change (at 382 after the audit fixes; every test kept).
