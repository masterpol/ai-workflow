---
id: edit-one-block-of-an-owner-edited-file
type: pattern
created: 2026-12-08
updated: 2026-12-08
tags: [file-writes, config, workflow-tooling, toon]
related: [a-writer-reinspects-the-target-at-the-publish-step, a-gate-must-not-trust-its-own-author]
source: 09b-manage-mcp
confidence: medium
---

# Pattern: a tool that edits one block of an owner-edited file keeps every other byte and refuses a block it did not write

## Summary

`ai-workflow.toon` is edited by hand and by tools. `writeMcpSection` (09b track A1) changes only the `integrations.mcp` block:

- Find the block by indentation, replace or insert only that span, and keep the line endings, comments and final newline.
  Refuse a file with mixed line endings.
- Render the block with one shared function (`mcpBlockLines`) from the validated value. Every writer (`config-migrate`,
  `migrate`) then produces the same bytes, and a block can be recognised as one a tool wrote.
- An existing block that is not exactly the canonical rendering of what it loads to was edited by hand (a comment, other
  formatting). Refuse to rewrite it rather than drop the owner's text; a model comparison alone cannot see comments.
- Reparse the candidate. Require zero problems, the intended section, and every other section unchanged. Then publish it under
  [[a-writer-reinspects-the-target-at-the-publish-step]].
- A canonical order that differs from the stored order (for example, sorting a list) would make every existing block count as
  hand-edited. Choose the canonical form before the first write and keep it.
