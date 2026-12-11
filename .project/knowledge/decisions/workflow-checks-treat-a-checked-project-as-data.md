---
id: workflow-checks-treat-a-checked-project-as-data
type: decision
status: accepted
created: 2026-11-27
updated: 2026-12-10
tags: [security, bun, opencode, graphify, trust-boundary, doctor]
related: [a-parse-check-can-run-the-code-it-reads, bun-runs-a-project-preload-before-any-workflow-script, opencode-debug-config-loads-project-plugins, a-report-over-an-untrusted-tree-runs-only-bundle-code]
alternatives: [find-a-trusted-node-for-parsing-under-bun, add-more-bun-flags, remove-the-bun-runner]
source: fix-bun-project-preload
---

# Decision: workflow checks treat the checked project as data

## Summary
A check never runs a script from the folder it checks and never lets Bun's parser run project code. From 2.62.0 no project source went to
that parser; from 2.80.0 it may, with macros disabled (see the amendment).

## Amendment (2026-12-10, owner-approved)
Under Bun, the doctor and setup validator now check syntax in-process with `Bun.Transpiler` and `macro: false` (`parseUntrusted` in
`runtime/bun.mts`). The ban left every Bun run with a permanent warning and missed syntax errors.
- Probe on Bun 1.4.5: eight macro forms that ran by default were all refused without running. `--no-macros`, the flag rejected earlier, is a
  different switch and still does not stop the transpiler.
- A fixed canary must be refused as a disabled macro before any project source is parsed. If it is not, files stay "not parse-checked".
- A source that calls a macro, a link, a special file or a file over 1 MiB also stays "not parse-checked", never "parsed".
- Still no Node search and no new launch. This replaces only the "parse only when the checking process is Node" rule below.

## Decision
- Workflow-started Bun script, eval and build launches use the bundle's empty Bun and TypeScript configs, `--no-env-file` and `--no-install`.
  Bun test runs and project check commands keep running project code by design.
- The setup validator and workflow doctor parse only when the checking process is Node, with that executable. Otherwise a "not parse-checked"
  warning: it does not block, and those files are never counted as parsed. No Node search or new launch was added.
- The doctor runs the Graphify script beside it. The live OpenCode check needs `--live-opencode`.

## Why not the alternatives
Finding a trusted Node needs rules for `PATH` entries, links, wrappers and a project's `node_modules/.bin/node` (a fake one won under `bun run`
in a probe). More flags missed the Bun transpiler. Removing the Bun runner would break projects that use it.

## Limits and open items
- Not covered: a project whose own bundle, hooks or harness settings are hostile; a direct `bun <script>`; `NODE_OPTIONS`, `BUN_OPTIONS`; tools and
  the runner switch found by bare name on `PATH`. Bun 1.4.5 and OpenCode 2.4.2 on macOS only.
- Open at ship: `doctor --fix` follows template symlinks and can copy an outside file into `.project/` (also in earlier releases).
- The last README and setup-validator guide edits were not independently reviewed. Behavior cases passed once each on Claude only, without a case
  that asks for the live check.
- Process: a two-cycle bug-fix audit ended with macros open, so the work was re-shaped. The ship exceeded the 15-file cap with the owner's
  acceptance (22 files).

## References
- `ai-framework/scripts/runtime/entry.mts`, `setup-validator.mts`, `workflow-doctor.mts`
- `.project/evals/datasets/workflow-doctor-live-flag.json`
