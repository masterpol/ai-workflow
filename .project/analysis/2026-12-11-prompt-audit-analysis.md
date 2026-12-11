# Prompt audit of agents, rules, skills and vendor adapters

Baseline: commit `a16d8c5` (2.80.0). Five units, 150 findings. The approved fixes ship in 2.81.0; 48 findings are owner decisions and stay open.
Finding ids (A-01 to E-32) come from the unit reports, which were kept locally and are not in Git.

The new text was checked against the scripts and config files it describes. How models behave with it was not measured.

**Reference limit.** The graph allows 400 references between documents. A checkout with two external skills installed had 382 before this release and has 397 with it. The unit patches together reached 410 and failed the graph check; the unit tests did not show it. Little room is left, so a few more path mentions can fail the doctor. The first installed skill adds 49 references and a second adds none, so a checkout that already has a skill does not grow when it installs another. Pitch `14-graph-reference-limit` covers the fix, and pitch `15-prompt-audit-decisions` covers the decisions below.

## Owner decisions

### Decide first

1. **Simplicity (H8) pass score.** The rule says 3; the `ux-reviewer` agent and the audit phase say 2. (A-23, B-16, C-01)
2. **Codex reviewer sandbox.** Read-only blocks temporary files and the network, so tests, evals and dependency audits cannot run there. Keep it and let the coordinator run them, or loosen it. 2.81.0 only makes a blocked run report `INCOMPLETE`. (A-01, A-02, E-26)
3. **Eval pass rules.** Track averages, a 2.0 floor and regression limits disagree, and nothing says which wins. A direct AI bug fix also has no stated source of golden cases. (A-24, B-25, C-04)
4. **Ship entry condition.** The skill accepts "zero must-fix"; the gate owner also requires every required review to be complete. (B-17)
5. **Notion sync.** Full sync pushes before it looks at Notion, so it can overwrite edits, and `/resume` pulls without asking. (B-22, D-27)
6. **Parallel writers.** `harnesses.md` forbids them in one worktree; Orca dispatch allows them with separate file sets. (E-22)
7. **Approval before `mcp recover`.** New in 2.81.0: the command writes without a preview, so the skill now asks first. (D-03)

### Gates and review rules

- Independent review when a host cannot dispatch reviewers (B-18)
- Gate menus that differ between phases, including a hotfix offered a second cycle (B-20)
- Cooldown promotion criteria and approvals differ between two playbooks (B-21)
- Refuted findings: drop, or downgrade to should-fix (B-27)
- Pure file overlap is must-fix without ownership evidence (A-25)
- Missing rate limiting is rated both must-fix and should-fix (A-26)
- Coverage targets and tests for trivial code (C-22, D-30)
- Whether internal admin tools skip UX review (C-23)
- When `security.md` loads (C-20, B-26)

### Vendors and models

- Cursor has no accepted Orca coordinator id (B-19)
- OpenCode and Codex adapters choose different models or agents for `/plan` and `/fix` (B-23)
- `changelog` is pinned to a model that its own banner does not describe (D-28)
- Codex and OpenCode effort settings differ from the toon (E-27)
- Some adapters skip cautions in the main skill; check `bundle-sync` first (D-33)
- Nested dispatch wording and a Bun-only command example (E-29, E-30)

### Scope and cleanup

- Remove or move `tool-use.md`; merge `data-modeling.md`; move two internal rules (C-10, C-11, C-24)
- Every skill and agent points at all of `harnesses.md` (E-23)
- Split the operating text of `orca-vendors.md` and `mcp.md` from the reference text (E-25)
- The Codex Orca section and the caveman paragraph load everywhere (A-29, A-30)
- Overlap between the code and security reviewers, and leftover security sections (A-27, A-28)
- `refactor-cleaner` forbids the case `/fix` uses it for (A-18)
- `shape-lite` pitch selection (B-24); `ui-design` files before approval (D-31)
- Notion phase names (D-29); staging deletion in `pitch-compress` (D-32)
- `bundle-sync` approval also runs newly synced code (D-34); `changelog.mts` writes two files separately (D-35)
- Grader dataset path in installed projects (E-31)
