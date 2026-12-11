# Graph Report - prompt-audit-pitches  (2026-12-11)

## Corpus Check
- 845 files · ~956,950 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 32 file(s) not represented in the graph (top: .toml 18, (none) 10, .toon 4)

## Summary
- 8972 nodes · 18324 edges · 464 communities (323 shown, 141 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 950 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dc3253bc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md
- mcp.mts
- Issue: a skill installed in the source checkout ships to every synced project as a broken orphan
- .project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md
- .project/knowledge/decisions/opencode-agent-id-comes-from-the-installed-agent-list.md
- Followups
- orca-dispatch.mts
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- stack.md
- config-migrate.mts
- Codex handoff — start here
- Nielsen's 10 Usability Heuristics for Evaluation
- Component Architecture Patterns
- token-tool.mts
- Context Management
- Coding Standards
- .project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- State multipage report: retained source detail
- review-bench.mts
- token-usage-report.mts
- .project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md
- graphify.mts
- FsDeps
- Eval Harness Skill
- index.md
- review-bench.test.mts
- toon-machine-data
- workspace-report.mts
- Observability Rules
- Performance Rules
- validUsage
- workflow-metrics-state.test.mts
- CI/CD & Deployment Rules
- workflow-metrics-state.mts
- orca-diff-admit.mts
- orca-contract.mts
- orca-eval-grader.test.mts
- facts-sql.mts
- orca-diff-admit.test.mts
- /setup — Project Setup & Context Generation
- session-ledger.mts
- mcp-remove.mts
- .project/knowledge/patterns/a-writer-reinspects-the-target-at-the-publish-step.md
- mcp-install.mts
- mcp-sync.mts
- state-star-map.mts
- createTestDeps
- /impact — Impact Analysis
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- _followups.md
- orca-eval-grader.mts
- orca-reconcile.test.mts
- spawnSync
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- Entity: Graphify (knowledge-graph front end)
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- skill-source.mts
- Knowledge Graph
- Knowledge Graph
- MCP servers: server list and access contract
- Model Routing Strategy
- flow-report.test.mts
- graphify-relations.mts
- metrics-lock.test.mts
- facts-gather.mts
- token-tool.test.mts
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- /sync — Sync Tasks with Notion
- Security Reviewer
- .claude/agents/planner.md
- mcp-json-entry.test.mts
- files
- facts-gather.test.mts
- orca-start-codex-hook.mts
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- semver-range.mts
- createFactsGather
- test-helpers.mts
- runtime.test.mts
- toon-data.mts
- skill-registry.mts
- PitchCompressApi
- setup-validator.mts
- README.md
- archify-draft.mts
- workflow-doctor.test.mts
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- Source-review supplement: token-time-report
- skill-defaults.test.mts
- config.mts
- ledger-schema.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- upgrade.test.mts
- project-state.mts
- Refactor & Dead Code Cleaner
- Steps
- .project/knowledge/decisions/effective-sync-bases-and-bounded-font-discovery.md
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- /setup — Project Setup & Context Generation
- mcp-vendors.mts
- sync
- outcome-record.mts
- orca-run.test.mts
- Harness Integration Guide
- Source-review supplement: workflow-usage-capture
- Pattern: When aggregates can be undone, store where each record was counted, and never clamp
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- convertV2
- config.test.mts
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- legacy-upgrade.test.mts
- mcp-registry.mts
- orca-ledger.mts
- Phase 4: Ship
- entry.mts
- own
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- /test-strategy — Smart Testing
- Source-review supplement: state-ai-authoring
- Steps
- done-work-index.mts
- node.mts
- facts-project.mts
- data-file.mts
- facts-sql.test.mts
- Source-review supplement: workflow-usage-state
- hooks
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- browser-runtime.mts
- facts-deploy.mts
- Entity: Name
- facts-project.test.mts
- Compaction record: independent-rereview-catch-up
- Compaction record: state-quoted-fonts
- Internationalization (i18n) Rules
- Compaction record: fix-workflow-runner-env
- oexLock
- Bug: [Short Description]
- createProjectFacts
- installed-upgrade.test.mts
- skill-vendors.mts
- pitch-archive.test.mts
- orca-apply.mts
- Issue: Title
- Pattern: Title
- orca-launch-gate.test.mts
- .claude/agents/cross-pitch-conflict-checker.md
- Pitch Compress
- .claude/skills/ship-pitch/SKILL.md
- plan
- config-migrate.test.mts
- skill-sync.mts
- Issue: Title
- Pattern: Title
- Decision: how `/pitch-compress` decides a deletion is safe
- docs-links.mts
- .claude/agents/eval-regression-projector.md
- reconcile
- Decision Title
- facts-ci.mts
- Steps
- .claude/skills/dependency-security/SKILL.md
- Testing Rules
- .claude/skills/workflow-doctor/SKILL.md
- Compaction record: workflow-usage-metrics
- mcp-registry.test.mts
- /sync — Sync Tasks with Notion
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- .claude/skills/critique/SKILL.md
- Build Error Resolver
- AGENTS.md
- Phase 2: Build
- legacy-upgrade.mts
- bundle-sync.mts
- connected-memory-consolidation
- Decision Title
- Activities (in order)
- /test-strategy — Smart Testing
- .cursor/agents/planner.md
- Refactor & Dead Code Cleaner
- validate.test.mts
- orca-apply.test.mts
- add-skill.test.mts
- harnesses.md
- .claude/skills/changelog/SKILL.md
- AI Workflow
- PitchArchiveApi
- .claude/agents/appetite-auditor.md
- Feature: [Feature Name]
- .claude/agents/build-error-resolver.md
- collect
- Project Kickoff
- Project Kickoff
- changelog.test.mts
- Source-review supplement: instruction-compression
- Pitch Compress
- Steps
- parseRange
- OpenCode + Orca Handoff
- Source-review supplement: token-attribution
- Architectural Boundaries
- .claude/agents/knowledge-historian.md
- Compaction record: orca-vendor-dispatch
- .claude/agents/cross-pitch-projector.md
- Event contract
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- .claude/skills/knowledge-health/SKILL.md
- Bundle Sync
- project-state.test.mts
- ADR-NNNN: [Decision Title]
- orca-vendors.md
- AGENTS.md
- workflow
- Activities (in order)
- Source-review supplement: state-report-redesign
- legacy-upgrades/unified-toon-config.md
- Source-review supplement: toon-machine-data
- Shipped: connected-process-graph
- Workflow variants
- secret-patterns.mts
- .project/status.md
- workflow-contracts.test.mts
- StatLike
- workflow-capture.mts
- pitch-compress.mts
- Source-review supplement: unified-toon-config
- Phase 1: Plan
- AI-Assisted Development Workflow
- /fix — Bug-Fix Entry
- Runs
- Pitch: connected-memory-consolidation
- RuntimeDeps
- mcp-install.test.mts
- flow-render.mts
- Instance-managed skills
- Metrics report dimensions: retained source detail
- prepare
- createNodeDeps
- Done Work
- fail
- [2.58.1] - 2026-11-26
- .claude/skills/setup/SKILL.md
- project/records/shipped/_template.md
- .cursor/agents/code-reviewer.md
- [2.16.0] - 2026-10-08
- Pitch: 15-prompt-audit-decisions
- flow-report.mts
- Plan: connected-memory-consolidation
- guard
- SETUP — Portable AI Development Workflow
- types.mts
- workflow-capture.ts
- /search — Search Project Knowledge
- [2.24.0] - 2026-10-16
- Parked: 11c-state-request-chain (Track C of 11-state-multi-page)
- .claude/agents/eval-runner.md
- skill-sync.test.mts
- Pitch: 14-graph-reference-limit
- Pitch: {slug}
- Plan: {slug}
- Compaction record: orca-vendor-reconcile-integration
- orca-start.test.mts
- Compaction record: readme-split
- .project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md
- standalone
- Shipped: consolidation-schemas
- .claude/agents/test-coverage-checker.md
- Shipped: installed-sync
- Optional Orca vendor policy
- [2.16.1] - 2026-10-08
- Shipped: legacy-upgrade
- [2.2.0] - 2026-09-23
- Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine
- consolidation
- Source-review supplement: runner-aware-runtime-boundary-validator
- Pitch: workflow-v3-rollout
- [2.35.0] - 2026-10-20
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- Shape
- Rollout readiness: workflow-v3-rollout
- [2.31.2] - 2026-10-18
- Phase 5: Cooldown
- Shape
- [2.40.0] - 2026-10-21
- [2.21.0] - 2026-10-09
- [2.48.1] - 2026-10-22
- .claude/agents/code-reviewer.md
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- unified-toon-config leftovers (2026-10-16)
- [2.37.0] - 2026-10-20
- [2.23.0] - 2026-10-16
- Collector robustness: retained implementation history
- [2.50.3] - 2026-11-23
- Bundle Sync
- [2.26.0] - 2026-10-16
- Source-review supplement: fix-instruction-conflicts
- [2.55.0] - 2026-11-25
- [2.8.2] - 2026-09-26
- [2.62.0] - 2026-11-28
- [2.31.0] - 2026-10-17
- [2.68.0] - 2026-12-08
- .claude/agents/skeptic.md
- [2.80.0] - 2026-12-10
- Critique
- .project/context/README.md
- Project specifics
- [2.22.4] - 2026-10-09
- .claude/skills/cooldown/SKILL.md
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Project specifics
- [2.30.1] - 2026-10-17
- Cooldown
- [2.32.0] - 2026-10-19
- [2.8.4] - 2026-09-26
- [2.31.5] - 2026-10-18
- [2.36.0] - 2026-10-20
- Critique
- [2.0.1] - 2026-09-23
- [2.34.0] - 2026-10-19
- [2.72.0] - 2026-12-08
- [2.15.1] - 2026-10-08
- .claude/skills/setup-validator/SKILL.md
- Cooldown
- [2.11.1] - 2026-10-08
- [2.18.0] - 2026-10-08
- Source-review supplement: fix-orca-dispatch-resume-gate
- knowledge
- [2.47.1] - 2026-10-22
- [2.48.0] - 2026-10-22
- [2.59.2] - 2026-11-26
- [2.31.6] - 2026-10-19
- [2.79.1] - 2026-12-10
- Source-review supplement: shape-lite
- [2.13.0] - 2026-10-08
- [2.8.0] - 2026-09-25
- [2.44.0] - 2026-10-22
- [2.43.0] - 2026-10-22
- Source-review supplement: ts-runtime-injection
- [2.8.5] - 2026-09-26
- Step 2 — Wire all harnesses
- Audit cycle 1 — connected-memory-consolidation (P1 and P2a)
- [2.20.0] - 2026-10-08
- Source-review supplement: state-fragment-sanitizer
- Changelog
- [2.50.2] - 2026-11-23
- [2.20.1] - 2026-10-08
- [2.6.0] - 2026-09-25
- /knowledge-health — Knowledge Graph Audit
- .cursor/skills/resume/SKILL.md
- Closing criteria requiring an owner decision
- .claude/skills/pitch-compress/SKILL.md
- copyDoctorFixture
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- [2.64.1] - 2026-11-29
- [2.73.0] - 2026-12-08
- [2.31.3] - 2026-10-18
- [2.78.1] - 2026-12-10
- .claude/agents/architect.md
- [2.8.1] - 2026-09-25
- [2.37.1] - 2026-10-20
- Ship knowledge extraction and incident triage
- Shipped: connected-memory-consolidation
- .project/records/shipped/_template.md
- [1.2.1] - 2026-09-23
- [2.50.1] - 2026-10-23
- [2.11.0] - 2026-10-08
- [2.3.0] - 2026-09-24
- Hill chart: {slug}
- [2.18.1] - 2026-10-08
- [2.1.0] - 2026-09-23
- [2.28.0] - 2026-10-16
- [2.45.1] - 2026-10-22
- [2.30.0] - 2026-10-17
- [2.52.0] - 2026-11-23
- [2.32.1] - 2026-10-19
- [2.8.6] - 2026-09-28
- [2.42.0] - 2026-10-22
- [2.54.0] - 2026-11-24
- [2.63.0] - 2026-11-28
- [2.56.0] - 2026-11-25
- [2.58.0] - 2026-11-26
- [2.77.0] - 2026-12-10
- [2.78.0] - 2026-12-10
- [2.59.1] - 2026-11-26
- [2.70.0] - 2026-12-08
- [2.12.0] - 2026-10-08
- [2.25.0] - 2026-10-16
- [2.15.0] - 2026-10-08
- [2.14.1] - 2026-10-08
- [2.81.0] - 2026-12-11
- [2.9.0] - 2026-10-07
- [2.22.1] - 2026-10-09
- [2.10.0] - 2026-10-07
- [2.22.5] - 2026-10-09
- [2.9.1] - 2026-10-07
- [2.59.0] - 2026-11-26
- [2.64.0] - 2026-11-28
- [2.31.7] - 2026-10-19
- [2.22.0] - 2026-10-09
- [2.38.0] - 2026-10-21
- [2.75.0] - 2026-12-10
- [2.27.0] - 2026-10-16
- [2.33.0] - 2026-10-19
- [2.43.1] - 2026-10-22
- [2.35.1] - 2026-10-20
- [2.49.0] - 2026-10-23
- [2.53.0] - 2026-11-24
- [2.59.3] - 2026-11-27
- [2.67.0] - 2026-12-08
- [2.76.0] - 2026-12-10
- [2.61.0] - 2026-11-28
- [2.69.0] - 2026-12-08
- [2.66.0] - 2026-12-08
- [2.74.0] - 2026-12-09
- [2.73.1] - 2026-12-09
- [2.71.0] - 2026-12-08
- [2.14.0] - 2026-10-08
- [2.17.0] - 2026-10-08
- [2.22.2] - 2026-10-09
- /fix — Bug-Fix Entry
- [2.50.0] - 2026-10-23
- [2.39.0] - 2026-10-21
- [2.65.0] - 2026-11-30
- Hill chart: {slug}
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- [2.51.0] - 2026-11-23
- [2.57.0] - 2026-11-25
- [2.65.1] - 2026-11-30
- [2.8.3] - 2026-09-26
- [2.22.3] - 2026-10-09
- [2.19.1] - 2026-10-08
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 191 edges
2. `Changelog` - 138 edges
3. `createTestDeps()` - 127 edges
4. `createNodeDeps()` - 121 edges
5. `Followups` - 110 edges
6. `tempFixture()` - 101 edges
7. `main()` - 84 edges
8. `createPitchCompress()` - 70 edges
9. `spawnSync()` - 60 edges
10. `FsDeps` - 58 edges

## Surprising Connections (you probably didn't know these)
- `Design decisions` --references--> `code()`  [INFERRED]
  .project/records/legacy-upgrades/state-fragment-sanitizer.md → ai-framework/hooks/scripts/session-ledger.mts
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts
- `P2d-S2 implementation and test strategy (2026-10-22)` --references--> `legacyInventory()`  [INFERRED]
  .project/records/consolidation/plan.md → ai-framework/scripts/consolidation-migrate.mts
- `Problem and corrections` --references--> `pitches()`  [INFERRED]
  .project/records/legacy-upgrades/state-deep-evidence.md → ai-framework/scripts/facts-gather.mts
- `What this project uses` --references--> `knowledge()`  [INFERRED]
  AGENTS.md → ai-framework/scripts/facts-gather.mts

## Import Cycles
- None detected.

## Communities (464 total, 141 thin omitted)

### Community 0 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.04
Nodes (56): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References (+48 more)

### Community 1 - "mcp.mts"
Cohesion: 0.04
Nodes (100): absentWithLegacy(), ACCESS_HOME_LABELS, ACCESS_PATH, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, AccessResult, AccessWrite (+92 more)

### Community 2 - "Issue: a skill installed in the source checkout ships to every synced project as a broken orphan"
Cohesion: 0.04
Nodes (43): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Issue: a new install kept this bundle's own project description and passed validation, Prevention, Root Cause, Solution (+35 more)

### Community 3 - ".project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md"
Cohesion: 0.04
Nodes (53): node(), Consequences, Decision, Decision: how the runtime boundary is validated, Summary, Issue: a temp-fixture helper that realpaths its result silently voids a macOS alias guard, Prevention, Related (+45 more)

### Community 4 - ".project/knowledge/decisions/opencode-agent-id-comes-from-the-installed-agent-list.md"
Cohesion: 0.05
Nodes (38): Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives, Fix, Issue: a `failedStage` that was not a string read as "no failed stage", so an empty residual list looked cleanly retryable, Lesson, Summary (+30 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (79): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+71 more)

### Community 6 - "orca-dispatch.mts"
Cohesion: 0.06
Nodes (62): Switch: `AI_WORKFLOW_ORCA_MULTI_AGENT`, homeLabel(), ACCESS_VENDOR, AccessPass, blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport() (+54 more)

### Community 7 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.04
Nodes (65): Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), Limits and followups (2.73.0), No-gos that held, Owner decisions at the plan gate, Summary, Consequences, Decision, Decision: how Orca starts automatically on workflow phases (+57 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.08
Nodes (52): archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf(), CompactionContext, createPitchArchive(), archive() (+44 more)

### Community 10 - "main"
Cohesion: 0.08
Nodes (77): isBundleSetup(), hasRawHook(), hooksDir(), checkUsedAgainstSnapshot(), readSnapshotFile(), parseUntrusted(), inspectWorkflowEnv(), validateRuntimeImports() (+69 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.07
Nodes (47): allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, CHART_DATA, chartRows() (+39 more)

### Community 12 - "stack.md"
Cohesion: 0.05
Nodes (31): Plan, ui-design, Constraints, Inputs (provided by dispatcher), Output structure, Process, Activities, Adaptive plan size (+23 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.09
Nodes (50): assertPinned(), buildModel(), DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory(), entry() (+42 more)

### Community 14 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 15 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.06
Nodes (33): Consistency, Control & Freedom, Efficiency, Error Handling, H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom (+25 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "token-tool.mts"
Cohesion: 0.06
Nodes (69): assertCcusageArgv(), breakdowns(), buildCcusageArgs(), bundleFile(), ccusageEnv(), checkDestination(), codexModels(), Cost (+61 more)

### Community 18 - "Context Management"
Cohesion: 0.07
Nodes (27): 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority, Context Loading Protocol (+19 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (27): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+19 more)

### Community 20 - ".project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md"
Cohesion: 0.06
Nodes (32): Decision: shared compaction recovery context and trusted directories, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits, Summary (+24 more)

### Community 21 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.05
Nodes (37): Evidence, How to apply, Pattern: when a doc says "same as before", test every member of the set, Summary, Pattern: a golden dataset case counts only when a named test passes — and a skip is not a pass, Related, Summary, The Pattern (+29 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.05
Nodes (37): valid(), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above), 2026-10-08 — stale `.state-stage` blocks --apply, Acknowledged → log.md, Acknowledged → log.md / followups (+29 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.09
Nodes (25): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, CanaryResult, CanarySpec, checkSection(), Citation, CliResult, CountResult (+17 more)

### Community 24 - "token-usage-report.mts"
Cohesion: 0.12
Nodes (31): archifyCommands(), archifyInstalled(), formatTokens(), usd(), RunOptions, Vendor, addCost(), addRow() (+23 more)

### Community 25 - ".project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md"
Cohesion: 0.09
Nodes (22): Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Follow-up: make the gate tolerate the next update (2.51.2), Issue: an Orca CLI upgrade silently changed output the launch gate parses, Prevention (+14 more)

### Community 26 - "graphify.mts"
Cohesion: 0.05
Nodes (58): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+50 more)

### Community 27 - "FsDeps"
Cohesion: 0.07
Nodes (9): What it reads, and what it never does, FsDeps, The Pattern, The Pattern, Residual, The pattern, The Pattern, Metrics collector: TOCTOU on reads, and clamped lifetime totals (+1 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.05
Nodes (39): eval-harness, 1. Code-Based Grader, 1. Define (Before Coding), 2. Implement, 2. Model-Based Grader, 3. Evaluate, 3. Human Grader, 4. Report (+31 more)

### Community 29 - "index.md"
Cohesion: 0.03
Nodes (74): Consequences, Context, Decision, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Decision: every local report the workflow renders is an Archify page built from one owned draft writer, Decision: `/state` is a report map with one page per view, and each page exists only when evidence does (+66 more)

### Community 30 - "review-bench.test.mts"
Cohesion: 0.11
Nodes (20): CANARY, checkGitScenario(), Env, git(), gitScenario(), GUARD_GIT, here, markerProgram() (+12 more)

### Community 31 - "toon-machine-data"
Cohesion: 0.08
Nodes (24): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+16 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.08
Nodes (42): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+34 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (22): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+14 more)

### Community 35 - "validUsage"
Cohesion: 0.26
Nodes (23): count(), date(), keysAre(), normalizeEvent(), object(), scopeKey(), storedName(), storedPitch() (+15 more)

### Community 36 - "workflow-metrics-state.test.mts"
Cohesion: 0.14
Nodes (17): name(), SCHEMA_VERSION, apply(), at(), capture(), credited(), event(), handEditedFrontier() (+9 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-state.mts"
Cohesion: 0.06
Nodes (70): activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode(), blankPhaseNode() (+62 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.07
Nodes (35): ADMIT_BUDGET_MS, admitDiff(), AdmitOptions, AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder (+27 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (32): buildSnapshot(), byteLength(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot, diffContract() (+24 more)

### Community 41 - "orca-eval-grader.test.mts"
Cohesion: 0.06
Nodes (41): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+33 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.12
Nodes (23): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+15 more)

### Community 43 - "orca-diff-admit.test.mts"
Cohesion: 0.06
Nodes (25): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+17 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "session-ledger.mts"
Cohesion: 0.21
Nodes (21): appendLedgerRow(), code(), exact(), isVendor(), lastContext(), LEDGER_MAX_BYTES, LedgerEvent, LedgerRow (+13 more)

### Community 46 - "mcp-remove.mts"
Cohesion: 0.10
Nodes (34): RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused(), removeEntry() (+26 more)

### Community 47 - ".project/knowledge/patterns/a-writer-reinspects-the-target-at-the-publish-step.md"
Cohesion: 0.03
Nodes (69): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Decision, Decision: the MCP access check reads vendor configs and CLIs, and every doubtful answer is `unknown` (2.67.0) (+61 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.07
Nodes (39): buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor(), headerVariable(), INSTALL_NEXT_STEP (+31 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (93): McpDataRefusal, RemoveCode, RemoveStatus, APPLY_FIX_LINES, applyExitCode(), ApplyOptions, ApplyRefusalCode, applyRemovals() (+85 more)

### Community 50 - "state-star-map.mts"
Cohesion: 0.11
Nodes (35): ARCHIFY_BIN, readPinned(), apply(), build(), CONFIG_FILE, excludeConfig(), HEAP, isLink() (+27 more)

### Community 51 - "createTestDeps"
Cohesion: 0.03
Nodes (91): blocked(), blockedText(), deps, fixture(), run(), PHASES, repo, script (+83 more)

### Community 52 - "/impact — Impact Analysis"
Cohesion: 0.06
Nodes (29): impact, 1. Load the draft plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate (+21 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.08
Nodes (40): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+32 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.06
Nodes (67): Reconcile core (opt-in, library only), AdmittedWorker, Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult (+59 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (70): Agg, Bounds, cells(), child(), cmp(), count(), entries(), exactPhase() (+62 more)

### Community 56 - "_followups.md"
Cohesion: 0.02
Nodes (71): State, Reports, Structure, Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References (+63 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (65): Failure mode this prevents, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare() (+57 more)

### Community 58 - "orca-reconcile.test.mts"
Cohesion: 0.11
Nodes (14): outcome(), CheckSpec, CATALOG, complete(), deps, ENV, Fixture, git() (+6 more)

### Community 59 - "spawnSync"
Cohesion: 0.05
Nodes (55): stopped(), fixture(), run(), flags, repo, script, testDeps, tmpdir() (+47 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.07
Nodes (29): mode(), Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence, Compaction record: orca-vendor-foundation (+21 more)

### Community 62 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.20
Nodes (10): V1Plugin, withPlugin(), Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes (+2 more)

### Community 63 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.03
Nodes (75): Consequences, Context, Decision, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision: how the default-skills machinery attributes, guards, and reports readiness, References (+67 more)

### Community 64 - "skill-source.mts"
Cohesion: 0.19
Nodes (17): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+9 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "MCP servers: server list and access contract"
Cohesion: 0.16
Nodes (15): Access data: `.project/mcp/access.json`, `check`: probes, `list --json`, MCP servers: server list and access contract, `migrate` from the legacy registry, Names only, Reading rules, `recover` (+7 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.20
Nodes (10): Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy, Phase-to-Model Mapping (new pipeline), Portable Provider Defaults, Recommended-tier banners (advisory) (+2 more)

### Community 69 - "flow-report.test.mts"
Cohesion: 0.11
Nodes (23): apply(), bytes(), FsOverrides, full(), generations(), group(), NAMES, outsideDir() (+15 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.08
Nodes (39): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+31 more)

### Community 71 - "metrics-lock.test.mts"
Cohesion: 0.08
Nodes (33): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+25 more)

### Community 72 - "facts-gather.mts"
Cohesion: 0.06
Nodes (37): Depth, Facts, INERT, Limits, REPORT_DIRECTORY, STATUSES, AGENT_PHASES, Answer (+29 more)

### Community 73 - "token-tool.test.mts"
Cohesion: 0.07
Nodes (30): LedgerSpan, CONFIG_PATH, encodeClaudeProjectPath(), MAX_OUTPUT_BYTES, MESSAGES, OTHER_MODEL, archifyBin, base (+22 more)

### Community 74 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.03
Nodes (73): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Consequences, Context (+65 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.13
Nodes (15): After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default), Manual: `/sync` (+7 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - ".claude/agents/planner.md"
Cohesion: 0.07
Nodes (26): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Sizing and Phasing (+18 more)

### Community 78 - "mcp-json-entry.test.mts"
Cohesion: 0.07
Nodes (47): directory(), addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonAddResult (+39 more)

### Community 79 - "files"
Cohesion: 0.10
Nodes (17): Add Skill, files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle (+9 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (21): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+13 more)

### Community 81 - "orca-start-codex-hook.mts"
Cohesion: 0.23
Nodes (12): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+4 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.06
Nodes (54): access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal(), assigned(), attemptOf(), base() (+46 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "semver-range.mts"
Cohesion: 0.13
Nodes (22): Model configuration, bump(), Comparator, desugar(), isDigit(), isPlain(), low(), MAX_RANGE_LENGTH (+14 more)

### Community 85 - "createFactsGather"
Cohesion: 0.24
Nodes (20): createFactsGather(), buildPages(), clean(), cli(), explainer(), gather(), label(), pitches() (+12 more)

### Community 86 - "test-helpers.mts"
Cohesion: 0.04
Nodes (56): AGENTS_DIR, ALLOWED_PROFILES, BUNDLE_ROOT, testDeps, ALLOWED, BUNDLE_DIRS, deps, ENTRY_FILES (+48 more)

### Community 87 - "runtime.test.mts"
Cohesion: 0.04
Nodes (56): BODY, Call, Entry, fakeHost(), FAKES, HARMLESS, pkg(), project() (+48 more)

### Community 88 - "toon-data.mts"
Cohesion: 0.13
Nodes (27): DATA_GRAMMAR_VERSION, DataError, DataProblem, encodeArray(), encodeObject(), EncodeOutcome, fail(), FORBIDDEN_DATA_KEYS (+19 more)

### Community 89 - "skill-registry.mts"
Cohesion: 0.08
Nodes (33): acquire(), cleanup(), codeOf(), Created, defaultDeps(), fromBase64(), Journal, json() (+25 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (33): MAX_LEDGER_BYTES, CONFIG_FILE, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf() (+25 more)

### Community 92 - "README.md"
Cohesion: 0.07
Nodes (25): Design notes, Managed-write safety and interrupted compaction, Set up, Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks (+17 more)

### Community 93 - "archify-draft.mts"
Cohesion: 0.12
Nodes (23): ArchifyDraftError, ChainLink, codeOf(), count(), countBy(), createExclusive(), MarkerState, publishMarker() (+15 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.10
Nodes (33): MAX_ACCESS_BYTES, bunProbe, CaptureGroup, captureMiswirings, captureSettings(), captureWiring(), Check, checks() (+25 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.12
Nodes (15): Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch), Audit cycles: connected-memory-consolidation, Audit-end gate, audit-p2d-p2c-cycle-1 (+7 more)

### Community 96 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 97 - "skill-defaults.test.mts"
Cohesion: 0.05
Nodes (40): CatalogEntry, catalogJson, cli(), CliOptions, defaultDeps(), defaultRegistry, DefaultReport, extractInvocationArg() (+32 more)

### Community 98 - "config.mts"
Cohesion: 0.06
Nodes (52): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, expectBoolean(), expectInteger() (+44 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.07
Nodes (48): accountFiles(), bodyHashOf(), checkEntry(), CLASSES, destinationPath(), destinationRefusal(), Disposition, DISPOSITIONS (+40 more)

### Community 100 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 101 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 102 - "upgrade.test.mts"
Cohesion: 0.20
Nodes (15): assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig(), nodeExecutable, oldProject() (+7 more)

### Community 103 - "project-state.mts"
Cohesion: 0.12
Nodes (31): BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, hasBundleSetup() (+23 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.17
Nodes (12): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+4 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - ".project/knowledge/decisions/effective-sync-bases-and-bounded-font-discovery.md"
Cohesion: 0.07
Nodes (27): Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix (+19 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.07
Nodes (57): Assignment, DispatchOptions, dispatchWithRetries(), report(), bad(), checkCatalog(), CliError, collectInput() (+49 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - "/setup — Project Setup & Context Generation"
Cohesion: 0.10
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 111 - "mcp-vendors.mts"
Cohesion: 0.04
Nodes (84): runCli(), advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig, CodexProbeEntry (+76 more)

### Community 112 - "sync"
Cohesion: 0.09
Nodes (27): Entry fingerprints, `install`, Official MCP registry: `find`, `inspect`, `install`, Ownership ledger: `.project/mcp/managed.json`, Removal journal: `.project/mcp/journal.json`, `sync --apply --plan <digest>`, `sync`: preview of adopt and remove, Dispatch core (opt-in, library only) (+19 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (46): DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveRefs(), DeriveResult, dropHubTargets(), extractPathMentions() (+38 more)

### Community 114 - "orca-run.test.mts"
Cohesion: 0.10
Nodes (21): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, git(), INSTALLED_AGENTS (+13 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, Orca coordinator startup (+3 more)

### Community 116 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.12
Nodes (17): resolvePhaseContext(), What shipped, A1 prerequisite, Audit triage, Delivered behavior, Historical contradictions, Limits and open items, Measurements (+9 more)

### Community 117 - "Pattern: When aggregates can be undone, store where each record was counted, and never clamp"
Cohesion: 0.04
Nodes (63): Consequences, Decision, Decision: the pinned ccusage report is the only token source, Summary, Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary (+55 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "convertV2"
Cohesion: 0.12
Nodes (17): Built, convertV2(), unsupportedVersion(), ConfigModel, ModelEntry, Why, Follow-ups and historical limits, Historical contradictions (+9 more)

### Community 121 - "config.test.mts"
Cohesion: 0.09
Nodes (18): errorCodes, MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE, MCP_SERVER_ID, MCP_SOURCE, MCP_TRANSPORTS (+10 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.11
Nodes (16): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility, Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit (+8 more)

### Community 125 - "legacy-upgrade.test.mts"
Cohesion: 0.15
Nodes (15): MAX_RECEIPT_BYTES, applyDeps, approvalOptions, approvedFixture(), base, driftFixture(), fixture, graphCalls (+7 more)

### Community 126 - "mcp-registry.mts"
Cohesion: 0.06
Nodes (33): CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, describeForm(), Doc, ENV_NAME, EnvNeed (+25 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.05
Nodes (62): ATTEMPT_PREFIX, authorizedPathsOverlap(), canonical(), ClaimResult, computeArgsDigest(), COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger() (+54 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "entry.mts"
Cohesion: 0.06
Nodes (52): discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs(), select() (+44 more)

### Community 130 - "own"
Cohesion: 0.29
Nodes (18): argumentsBlock(), envNeeds(), fetchJson(), getServer(), headerNeeds(), isDoc(), isExactVersion(), isRegistryName() (+10 more)

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.13
Nodes (29): addedLines(), addedSecrets(), asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource (+21 more)

### Community 134 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load what changed, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 135 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.20
Nodes (10): slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Live harness and matrix, Scope and contract, Source-review supplement: state-ai-authoring (+2 more)

### Community 136 - "Steps"
Cohesion: 0.22
Nodes (9): 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations, 8. Update usage log (+1 more)

### Community 137 - "done-work-index.mts"
Cohesion: 0.08
Nodes (35): MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES, PREVIOUS_TEMPLATE_HASHES, base, beforeRename, beforeSlim, decision, fixture (+27 more)

### Community 138 - "node.mts"
Cohesion: 0.05
Nodes (23): Event, here, PluginRun, pluginUrl, testDeps, ToolHook, V1Hooks, boundedClose() (+15 more)

### Community 139 - "facts-project.mts"
Cohesion: 0.13
Nodes (16): Fact, Status, credentialShaped(), emptySqlSchema, FRAMEWORKS, pnpmPackages(), ReadSqlFn, scrubLabel() (+8 more)

### Community 140 - "data-file.mts"
Cohesion: 0.08
Nodes (48): What to do, candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult (+40 more)

### Community 141 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (11): BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel(), SQLITE_0 (+3 more)

### Community 142 - "Source-review supplement: workflow-usage-state"
Cohesion: 0.13
Nodes (16): FsConstants, recordDroppedCapture(), memoryLease(), From workflow-usage-state (2026-10-20), Audit triage, Contract and code, Design decisions, Deviations from plan (+8 more)

### Community 143 - "hooks"
Cohesion: 0.15
Nodes (12): _comment, hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart (+4 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.06
Nodes (39): invalidOverrides, boundedInteger(), cli(), Coordinator, defaultDeps(), errorCode(), hasKeys(), inspectPath() (+31 more)

### Community 145 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 146 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 147 - "Plan: {slug}"
Cohesion: 0.22
Nodes (8): Exit criteria per scope (machine-checkable, ≥1 per scope), Living-spec deviations log, Parallel dispatch plan, Plan: {slug}, Risks (inherited from pitch rabbit holes), S1 — {name}, Scopes, Wireframes (UI scopes only, light)

### Community 148 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 149 - "browser-runtime.mts"
Cohesion: 0.15
Nodes (16): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+8 more)

### Community 150 - "facts-deploy.mts"
Cohesion: 0.15
Nodes (21): DEPLOY_LIMITS, DeployFacts, DeployFs, deployPage(), DeployPlatform, DeployService, fit(), imageName() (+13 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "Compaction record: state-quoted-fonts"
Cohesion: 0.17
Nodes (12): Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+4 more)

### Community 155 - "Internationalization (i18n) Rules"
Cohesion: 0.20
Nodes (10): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+2 more)

### Community 156 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 157 - "oexLock"
Cohesion: 0.15
Nodes (20): ConfigMigration, applyInstall(), errorCode(), holdConfigLock(), isSameVersion(), lstatOrNull(), oexLock(), refused() (+12 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "createProjectFacts"
Cohesion: 0.25
Nodes (23): Project depth (pitch `state-project-depth`), createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces(), expandWorkspace(), fileExists() (+15 more)

### Community 160 - "installed-upgrade.test.mts"
Cohesion: 0.15
Nodes (21): `connect`, SYNCED_DIRS, INDEX_START, baseline(), command(), deps, durableHashes(), exists() (+13 more)

### Community 161 - "skill-vendors.mts"
Cohesion: 0.10
Nodes (22): projectVendors(), Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults, defaultsJson (+14 more)

### Community 162 - "pitch-archive.test.mts"
Cohesion: 0.29
Nodes (13): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), placeLedger(), read() (+5 more)

### Community 163 - "orca-apply.mts"
Cohesion: 0.09
Nodes (36): AdmittedEntry, applyAdmitted(), ApplyOptions, ApplyResult, Ctx, entryPaths(), ENV_ALLOWLIST, errorCode() (+28 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "orca-launch-gate.test.mts"
Cohesion: 0.12
Nodes (16): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+8 more)

### Community 167 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 168 - "Pitch Compress"
Cohesion: 0.18
Nodes (11): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+3 more)

### Community 169 - ".claude/skills/ship-pitch/SKILL.md"
Cohesion: 0.10
Nodes (16): Ship pitch, Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use (+8 more)

### Community 170 - "plan"
Cohesion: 0.15
Nodes (17): Codex Orca coordination, Choose the script runtime, Configuration, Orca mode (multi-agent), How to improve this flow, Beyond the core pipeline, The pipeline, OpenCode (+9 more)

### Community 171 - "config-migrate.test.mts"
Cohesion: 0.11
Nodes (11): BACKUP_DIR, STATE_FILE, after(), deps, LEGACY, MCP_TOON, POLICY, project() (+3 more)

### Community 172 - "skill-sync.mts"
Cohesion: 0.07
Nodes (36): AddSkillOptions, AddSkillResult, checkNamespace(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink(), { identity, inspectSource } (+28 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.03
Nodes (62): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+54 more)

### Community 176 - "docs-links.mts"
Cohesion: 0.22
Nodes (13): anchorsOf(), BrokenLink, checkLinks(), defaultDeps(), LinkReport, linksOf(), main(), slug() (+5 more)

### Community 177 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 178 - "reconcile"
Cohesion: 0.23
Nodes (5): checkCollisions(), reconcile(), reconcileEntry(), RegistryApi, VendorsApi

### Community 179 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 180 - "facts-ci.mts"
Cohesion: 0.15
Nodes (19): CI_DIR, CI_LIMITS, CiFacts, CiFs, CiJob, CiWorkflow, deliveryPage(), deliveryWorkflow() (+11 more)

### Community 181 - "Steps"
Cohesion: 0.12
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 182 - ".claude/skills/dependency-security/SKILL.md"
Cohesion: 0.13
Nodes (11): Dependency Security, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules, After Approved Remediation, Dependency Security (+3 more)

### Community 183 - "Testing Rules"
Cohesion: 0.12
Nodes (14): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention, Testing Checklist for New Features (+6 more)

### Community 184 - ".claude/skills/workflow-doctor/SKILL.md"
Cohesion: 0.29
Nodes (3): Workflow Doctor, Workflow Doctor, Workflow Doctor

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.09
Nodes (22): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+14 more)

### Community 186 - "mcp-registry.test.mts"
Cohesion: 0.13
Nodes (11): cleanText(), EXACT_VERSION, isDeniedEnvName(), NPM_VERSION, PackageForm, RemoteForm, base, pkg() (+3 more)

### Community 187 - "/sync — Sync Tasks with Notion"
Cohesion: 0.13
Nodes (15): After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default), Manual: `/sync` (+7 more)

### Community 188 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 190 - "Source-review supplement: state-deep-evidence"
Cohesion: 0.12
Nodes (16): Audit and owner decisions, Audit chronology, Build log highlights, Critique rulings, Design decisions, Historical contradictions, Incidents, Knowledge and followups (+8 more)

### Community 192 - "Build Error Resolver"
Cohesion: 0.17
Nodes (11): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Quick Recovery (+3 more)

### Community 193 - "AGENTS.md"
Cohesion: 0.25
Nodes (6): Confirmation gate (always), Guardrails, Response style (caveman mode), Subagents, The pipeline, What this project uses

### Community 194 - "Phase 2: Build"
Cohesion: 0.12
Nodes (17): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Optional Orca coordination, Output (+9 more)

### Community 195 - "legacy-upgrade.mts"
Cohesion: 0.13
Nodes (40): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), migrate(), MigrationResult (+32 more)

### Community 196 - "bundle-sync.mts"
Cohesion: 0.06
Nodes (78): argValue(), BaseLookup, classify(), codeOf(), colors, commandFailure(), Digest, Flagged (+70 more)

### Community 197 - "connected-memory-consolidation"
Cohesion: 0.15
Nodes (7): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, baseline.mts, Measurement scripts: connected-memory-consolidation, precision.mts, connected-memory-consolidation

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.12
Nodes (16): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+8 more)

### Community 200 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load what changed, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 201 - ".cursor/agents/planner.md"
Cohesion: 0.17
Nodes (11): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Sizing and Phasing (+3 more)

### Community 202 - "Refactor & Dead Code Cleaner"
Cohesion: 0.17
Nodes (12): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+4 more)

### Community 203 - "validate.test.mts"
Cohesion: 0.13
Nodes (14): createValidator(), lex(), MAX_SOURCE_BYTES, scan(), suggestions, base, check(), evasions (+6 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - "add-skill.test.mts"
Cohesion: 0.17
Nodes (15): cli(), main(), messageOf(), phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile } (+7 more)

### Community 206 - "harnesses.md"
Cohesion: 0.07
Nodes (31): Alternatives Considered, Consequences, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status, When to Revisit (+23 more)

### Community 207 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 208 - "AI Workflow"
Cohesion: 0.15
Nodes (13): AI Workflow, Configuration, Contributing, Documentation, Features, How it works, License, Project layout (+5 more)

### Community 210 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 211 - "Feature: [Feature Name]"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 212 - ".claude/agents/build-error-resolver.md"
Cohesion: 0.11
Nodes (12): test-strategy, 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T (+4 more)

### Community 213 - "collect"
Cohesion: 0.15
Nodes (13): CLI, grader and live-smoke status, collect(), structure(), walk(), state report hardening leftovers (audit cycles 2-3 of state-multipage-report, 2026-10-08), Audit cycle 2, Critique findings (auto-populated by /critique for big-batch + AI scopes), Exit criteria per scope (machine-checkable, ≥1 per scope) (+5 more)

### Community 214 - "Project Kickoff"
Cohesion: 0.15
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 215 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 216 - "changelog.test.mts"
Cohesion: 0.17
Nodes (21): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+13 more)

### Community 217 - "Source-review supplement: instruction-compression"
Cohesion: 0.12
Nodes (16): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+8 more)

### Community 218 - "Pitch Compress"
Cohesion: 0.18
Nodes (11): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+3 more)

### Community 219 - "Steps"
Cohesion: 0.22
Nodes (9): 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations, 8. Update usage log (+1 more)

### Community 220 - "parseRange"
Cohesion: 0.18
Nodes (13): compareVersions(), holds(), parseRange(), satisfies(), Decisions and deviations, Followups, Historical verification, Limits and no-gos (+5 more)

### Community 221 - "OpenCode + Orca Handoff"
Cohesion: 0.12
Nodes (14): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+6 more)

### Community 222 - "Source-review supplement: token-attribution"
Cohesion: 0.17
Nodes (11): prompt(), Build log facts, Deviations, Historical contradictions, Open followups, Plan and gate decisions, Rabbit holes and risks, Rollout (+3 more)

### Community 223 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 224 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 225 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "Event contract"
Cohesion: 0.20
Nodes (10): Bounds and failures, Event contract, Hook-to-event mapping, Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics (+2 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.13
Nodes (15): partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record, P2a-S3 — Decision `status` / `supersedes` (+7 more)

### Community 229 - ".claude/skills/knowledge-health/SKILL.md"
Cohesion: 0.18
Nodes (6): knowledge-health, Confirmation Gate, Context Budget, /knowledge-health — Knowledge Graph Audit, When to Run, Knowledge Usage Log

### Community 230 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 231 - "project-state.test.mts"
Cohesion: 0.18
Nodes (16): accessSync(), addFile(), bundle, bundleSetup, copyInstalledFiles(), copySourceFolder(), deps, emptyFixture() (+8 more)

### Community 232 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 233 - "orca-vendors.md"
Cohesion: 0.07
Nodes (28): Audit, MCP servers: which vendor can reach what, One source, every vendor, Bundle default skills, Caveman mode, Coverage: every skill and every agent, Audit, Execute (+20 more)

### Community 234 - "AGENTS.md"
Cohesion: 0.25
Nodes (7): AGENTS.md, Confirmation gate (always), Guardrails, Response style (caveman mode), Subagents, The pipeline, What this project uses

### Community 235 - "workflow"
Cohesion: 0.08
Nodes (27): Dependency star map (Track B), Failure modes, How it is run here, Ownership and reset, Pages (pitch `11-state-multi-page`), Pinned Archify, Related, Run it (+19 more)

### Community 236 - "Activities (in order)"
Cohesion: 0.29
Nodes (7): 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order)

### Community 237 - "Source-review supplement: state-report-redesign"
Cohesion: 0.18
Nodes (11): tokens(), Summary, What shipped, Contract and docs, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-report-redesign (+3 more)

### Community 238 - "legacy-upgrades/unified-toon-config.md"
Cohesion: 0.07
Nodes (29): Context, Decision, Decision: one `ai-workflow.toon`, schemaVersion 2, Orca nested under `integrations.orca`, Fix, How to avoid, Issue: bumping `ai-workflow.toon` to schemaVersion 3 left `config-migrate` writing 2 and 98 tests red at HEAD, Summary, Examples in Codebase (+21 more)

### Community 239 - "Source-review supplement: toon-machine-data"
Cohesion: 0.29
Nodes (7): Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data, What shipped

### Community 240 - "Shipped: connected-process-graph"
Cohesion: 0.18
Nodes (11): Approval and closure, Approval receipt (p1.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P1 connected-process-graph, Scope reconciliation (+3 more)

### Community 241 - "Workflow variants"
Cohesion: 0.33
Nodes (6): Big-batch feature (full pipeline), Bug fix, Hotfix, Lite shape (small task or user rejection), Small-batch feature (light pipeline, fewer gates), Workflow variants

### Community 242 - "secret-patterns.mts"
Cohesion: 0.28
Nodes (8): literal(), looksRandom(), QUOTED, random(), Rule, RULES, SECRET_PATTERNS, UNQUOTED

### Community 243 - ".project/status.md"
Cohesion: 0.05
Nodes (23): checkpoint, resume, switch, sync, /checkpoint — Save Pitch Progress, Steps, Parallel pitches, Steps (+15 more)

### Community 244 - "workflow-contracts.test.mts"
Cohesion: 0.25
Nodes (7): auditRequirements(), buildRequirements(), { fs, path }, kickoffHeadings(), kickoffSection(), read(), ROOT

### Community 245 - "StatLike"
Cohesion: 0.22
Nodes (8): Existing, Prior, Pinned, PinnedDirectory, ensureParents(), Location, Location, StatLike

### Community 246 - "workflow-capture.mts"
Cohesion: 0.11
Nodes (35): Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent, CaptureResolver (+27 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (73): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, LedgerV2, AcceptedGap, assertPlainPath(), buildLedger(), classify() (+65 more)

### Community 248 - "Source-review supplement: unified-toon-config"
Cohesion: 0.14
Nodes (15): registerCoordinatorValidator(), registerEngineValidator(), registerIntegrationValidator(), Config schema (schemaVersion 2), Consequences, Historical contradictions, Critique history, Historical contradictions (+7 more)

### Community 249 - "Phase 1: Plan"
Cohesion: 0.12
Nodes (16): 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Blast-radius analysis, 7. Initialize hill chart, Activities (in order) (+8 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.18
Nodes (11): Adaptive confirmation gate, AI-Assisted Development Workflow, Confirmation gate philosophy, Hill chart, Multi-pitch parallel work (first-class), Phase details, Pipeline, Pitch folder layout (+3 more)

### Community 251 - "/fix — Bug-Fix Entry"
Cohesion: 0.40
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "RuntimeDeps"
Cohesion: 0.03
Nodes (107): Probe child process policy, OpenCode agent id, request ids and releasing workers, refusal(), Ctx, FakeOrca, GradeOptions, BriefResult, buildWorkerEnv() (+99 more)

### Community 255 - "mcp-install.test.mts"
Cohesion: 0.05
Nodes (37): Fake, InstallOptions, base, Child, http, npm, ok(), plainNpm (+29 more)

### Community 256 - "flow-render.mts"
Cohesion: 0.10
Nodes (36): emptyCallout(), inert, inertProse(), TokenCell, Cellish, checked(), count(), explainer() (+28 more)

### Community 257 - "Instance-managed skills"
Cohesion: 0.20
Nodes (11): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+3 more)

### Community 258 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 259 - "prepare"
Cohesion: 0.27
Nodes (10): canaryCheck(), cli(), isRecord(), namesCanary(), parseJson(), parseMax(), parseSnapshot(), prepare() (+2 more)

### Community 260 - "createNodeDeps"
Cohesion: 0.06
Nodes (40): commandOf(), defaultDeps(), freeOpencodePort(), FreeOptions, FreeResult, FreeStatus, isServe(), Listener (+32 more)

### Community 261 - "Done Work"
Cohesion: 0.06
Nodes (34): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+26 more)

### Community 262 - "fail"
Cohesion: 0.42
Nodes (10): checkGitRepository(), count(), fail(), git(), readGuarded(), runGit(), safeRelative(), sha() (+2 more)

### Community 264 - ".claude/skills/setup/SKILL.md"
Cohesion: 0.05
Nodes (29): setup, Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status (+21 more)

### Community 266 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 268 - "Pitch: 15-prompt-audit-decisions"
Cohesion: 0.20
Nodes (9): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 15-prompt-audit-decisions, Problem, Rabbit holes, Solution sketch, Track A (+1 more)

### Community 269 - "flow-report.mts"
Cohesion: 0.08
Nodes (50): captureFixture(), raw(), state(), REASONS, FILE_NAMES, Format, ownsFormat(), Rendered (+42 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.14
Nodes (14): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+6 more)

### Community 271 - "guard"
Cohesion: 0.25
Nodes (9): guard(), hexOf(), inside(), readGuardedAbsolute(), realOrNearest(), sameEntry(), withinProject(), writeGuarded() (+1 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.15
Nodes (12): Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup, SETUP — Portable AI Development Workflow, Step 0 — Orient, Step 1 — Place the framework files, Step 3 — Scaffold the per-project data directory, Step 4 — Generate project context + entry file (+4 more)

### Community 273 - "types.mts"
Cohesion: 0.06
Nodes (30): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+22 more)

### Community 274 - "workflow-capture.ts"
Cohesion: 0.23
Nodes (12): CAPTURED_EVENTS, hook(), recordCapture(), skillPayload(), subscribe(), V1PluginContext, V1ToolInput, V2Event (+4 more)

### Community 275 - "/search — Search Project Knowledge"
Cohesion: 0.04
Nodes (41): search, 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default) (+33 more)

### Community 277 - "Parked: 11c-state-request-chain (Track C of 11-state-multi-page)"
Cohesion: 0.29
Nodes (6): Parked: 11c-state-request-chain (Track C of 11-state-multi-page), Problem (still open), Re-shape idea (start here), Reusable from the parked build, Revive when, Why it was parked

### Community 278 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 279 - "skill-sync.test.mts"
Cohesion: 0.18
Nodes (14): discoverFormatter(), formatFiles(), main(), messageOf(), captureDeps(), { context, snapshot }, fixture(), git() (+6 more)

### Community 280 - "Pitch: 14-graph-reference-limit"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 14-graph-reference-limit, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 281 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 282 - "Plan: {slug}"
Cohesion: 0.22
Nodes (8): Exit criteria per scope (machine-checkable, ≥1 per scope), Living-spec deviations log, Parallel dispatch plan, Plan: {slug}, Risks (inherited from pitch rabbit holes), S1 — {name}, Scopes, Wireframes (UI scopes only, light)

### Community 283 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 284 - "orca-start.test.mts"
Cohesion: 0.07
Nodes (32): poolToon(), RunOptions, capabilityMutant(), toonFixture(), base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL (+24 more)

### Community 285 - "Compaction record: readme-split"
Cohesion: 0.12
Nodes (14): Audit evidence and exclusions, Checker limits and review provenance, Documentation ownership, Source-review supplement: readme-split, Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+6 more)

### Community 286 - ".project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md"
Cohesion: 0.40
Nodes (4): Issue: lint-clean outcome records did not prove navigable retained content, Observation, Prevention, Resolution

### Community 287 - "standalone"
Cohesion: 0.25
Nodes (8): standalone(), Process relations in the graph, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives, P1-S4 — Graphify integration, 6. Acceptance scenarios

### Community 288 - "Shipped: consolidation-schemas"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2a.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2a consolidation-schemas, Scope reconciliation (+2 more)

### Community 289 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 290 - "Shipped: installed-sync"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2d.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2d installed-sync, Scope reconciliation (+2 more)

### Community 291 - "Optional Orca vendor policy"
Cohesion: 0.16
Nodes (15): claude(), Fix table, Automatic start (every workflow phase), Codex startup and coordinator preparation, Contract check, Explicit runtime inspection, Inspect without execution, `integrations.orca` in `ai-workflow.toon` (schemaVersion 3) (+7 more)

### Community 293 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 295 - "Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine"
Cohesion: 0.07
Nodes (27): Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine, Rule, Summary, Issue: a mutant that removes a loop's stall guard hangs an unbounded test run, Prevention, Resolution, Summary, Issue: an unquoted test-command variable fails silently under zsh (+19 more)

### Community 296 - "consolidation"
Cohesion: 0.25
Nodes (8): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), P2d-S2 — `bundle-sync` next steps and doctor, P2d-S3 — Installed-project upgrade fixture (end to end)

### Community 297 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 304 - "Shape"
Cohesion: 0.25
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 307 - "Phase 5: Cooldown"
Cohesion: 0.29
Nodes (7): Adaptive frequency, Confirmation gate, Output, Phase 5: Cooldown, Purpose, Transition, Trigger

### Community 308 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 312 - ".claude/agents/code-reviewer.md"
Cohesion: 0.05
Nodes (28): Bundle Sync, Manage MCP, Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply (+20 more)

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 320 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 322 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.29
Nodes (7): Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

### Community 328 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 330 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 332 - "Project specifics"
Cohesion: 0.33
Nodes (6): Architecture, Product, Project Records, Project specifics, Technology, Verification

### Community 338 - "Project specifics"
Cohesion: 0.33
Nodes (6): Architecture, Product, Project Records, Project specifics, Technology, Verification

### Community 340 - "Cooldown"
Cohesion: 0.33
Nodes (6): Activities (in order), Cooldown, Output, Per-item approval, Transition, When to use

### Community 345 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 350 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 351 - "Cooldown"
Cohesion: 0.33
Nodes (6): Activities (in order), Cooldown, Output, Per-item approval, Transition, When to use

### Community 354 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 355 - "knowledge"
Cohesion: 0.12
Nodes (17): Knowledge Graph, knowledge(), docs(), Step 5b: Build the Knowledge Graph, Step 5b: Build the Knowledge Graph, 1. Is the "disconnected files" problem real?, 2. What already works (extend, do not replace), 3. What fails the brief (+9 more)

### Community 362 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 367 - "Source-review supplement: ts-runtime-injection"
Cohesion: 0.33
Nodes (6): Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons

### Community 369 - "Step 2 — Wire all harnesses"
Cohesion: 0.33
Nodes (6): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Step 2 — Wire all harnesses

### Community 370 - "Audit cycle 1 — connected-memory-consolidation (P1 and P2a)"
Cohesion: 0.40
Nodes (5): Acknowledged (log.md), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), Must-fix (blocks /ship), Should-fix (all fixed this cycle, each with a test that fails when the fix is removed)

### Community 372 - "Source-review supplement: state-fragment-sanitizer"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Design decisions, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-fragment-sanitizer, Standing constraints (+2 more)

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (33): [1.0.0] - 2026-09-23, [1.1.0] - 2026-09-23, [1.1.1] - 2026-09-23, [1.2.0] - 2026-09-23, [2.0.0] - 2026-09-23, [2.16.2] - 2026-10-08, [2.19.0] - 2026-10-08, [2.29.0] - 2026-10-17 (+25 more)

### Community 377 - "/knowledge-health — Knowledge Graph Audit"
Cohesion: 0.50
Nodes (4): Confirmation Gate, Context Budget, /knowledge-health — Knowledge Graph Audit, When to Run

### Community 379 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 382 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.03
Nodes (58): shape-lite, Arguments, Guardrails, Shape Lite, Steps, Transition, When to use, Arguments (+50 more)

### Community 390 - ".claude/agents/architect.md"
Cohesion: 0.06
Nodes (22): fix, Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters, 1. Current State Analysis, 2. Requirements Gathering (+14 more)

### Community 393 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 394 - "Shipped: connected-memory-consolidation"
Cohesion: 0.40
Nodes (5): Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 467 - "/fix — Bug-Fix Entry"
Cohesion: 0.33
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

## Knowledge Gaps
- **4116 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4111 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4566 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **141 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `mcp.mts`, `.project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md`, `Followups`, `orca-dispatch.mts`, `Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason`, `pitch-archive.mts`, `main`, `workflow-metrics-report.mts`, `config-migrate.mts`, `Codex handoff — start here`, `token-tool.mts`, `review-bench.mts`, `token-usage-report.mts`, `graphify.mts`, `review-bench.test.mts`, `workspace-report.mts`, `workflow-metrics-state.test.mts`, `workflow-metrics-state.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `orca-diff-admit.test.mts`, `session-ledger.mts`, `mcp-remove.mts`, `mcp-install.mts`, `mcp-sync.mts`, `state-star-map.mts`, `createTestDeps`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `spawnSync`, `Entity: Graphify (knowledge-graph front end)`, `skill-source.mts`, `MCP servers: server list and access contract`, `flow-report.test.mts`, `graphify-relations.mts`, `metrics-lock.test.mts`, `facts-gather.mts`, `token-tool.test.mts`, `mcp-json-entry.test.mts`, `orca-start-codex-hook.mts`, `orca-dispatch.test.mts`, `test-helpers.mts`, `runtime.test.mts`, `skill-registry.mts`, `setup-validator.mts`, `archify-draft.mts`, `workflow-doctor.test.mts`, `skill-defaults.test.mts`, `config.mts`, `project-state.mts`, `orca-run.mts`, `mcp-vendors.mts`, `outcome-record.mts`, `orca-run.test.mts`, `config.test.mts`, `legacy-upgrade.test.mts`, `mcp-registry.mts`, `orca-ledger.mts`, `entry.mts`, `pre-ship-verify.mts`, `Source-review supplement: state-ai-authoring`, `done-work-index.mts`, `node.mts`, `facts-project.mts`, `data-file.mts`, `orca-policy.mts`, `browser-runtime.mts`, `facts-project.test.mts`, `skill-vendors.mts`, `orca-apply.mts`, `orca-launch-gate.test.mts`, `config-migrate.test.mts`, `skill-sync.mts`, `docs-links.mts`, `mcp-registry.test.mts`, `legacy-upgrade.mts`, `bundle-sync.mts`, `validate.test.mts`, `orca-apply.test.mts`, `add-skill.test.mts`, `changelog.test.mts`, `Event contract`, `project-state.test.mts`, `workflow-capture.mts`, `pitch-compress.mts`, `mcp-install.test.mts`, `createNodeDeps`, `flow-report.mts`, `types.mts`, `skill-sync.test.mts`, `orca-start.test.mts`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4116 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `.project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md` be split into smaller, more focused modules?**
  _Cohesion score 0.036065573770491806 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `[2.19.1] - 2026-10-08`, `_followups.md`, `[2.58.1] - 2026-11-26`, `[2.16.0] - 2026-10-08`, `[2.24.0] - 2026-10-16`, `[2.16.1] - 2026-10-08`, `[2.2.0] - 2026-09-23`, `[2.35.0] - 2026-10-20`, `[2.31.2] - 2026-10-18`, `[2.40.0] - 2026-10-21`, `[2.21.0] - 2026-10-09`, `[2.48.1] - 2026-10-22`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.37.0] - 2026-10-20`, `[2.23.0] - 2026-10-16`, `[2.50.3] - 2026-11-23`, `[2.26.0] - 2026-10-16`, `[2.55.0] - 2026-11-25`, `[2.8.2] - 2026-09-26`, `[2.62.0] - 2026-11-28`, `[2.31.0] - 2026-10-17`, `[2.68.0] - 2026-12-08`, `[2.80.0] - 2026-12-10`, `[2.22.4] - 2026-10-09`, `[2.4.0] - 2026-09-25`, `[2.30.1] - 2026-10-17`, `[2.32.0] - 2026-10-19`, `[2.8.4] - 2026-09-26`, `[2.31.5] - 2026-10-18`, `[2.36.0] - 2026-10-20`, `[2.0.1] - 2026-09-23`, `[2.34.0] - 2026-10-19`, `[2.72.0] - 2026-12-08`, `[2.15.1] - 2026-10-08`, `[2.11.1] - 2026-10-08`, `[2.18.0] - 2026-10-08`, `[2.47.1] - 2026-10-22`, `[2.48.0] - 2026-10-22`, `[2.59.2] - 2026-11-26`, `[2.31.6] - 2026-10-19`, `[2.79.1] - 2026-12-10`, `[2.13.0] - 2026-10-08`, `[2.8.0] - 2026-09-25`, `[2.44.0] - 2026-10-22`, `[2.43.0] - 2026-10-22`, `[2.8.5] - 2026-09-26`, `[2.20.0] - 2026-10-08`, `[2.50.2] - 2026-11-23`, `[2.20.1] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[2.64.1] - 2026-11-29`, `[2.73.0] - 2026-12-08`, `[2.31.3] - 2026-10-18`, `[2.78.1] - 2026-12-10`, `[2.8.1] - 2026-09-25`, `[2.37.1] - 2026-10-20`, `[1.2.1] - 2026-09-23`, `[2.50.1] - 2026-10-23`, `[2.11.0] - 2026-10-08`, `[2.3.0] - 2026-09-24`, `[2.18.1] - 2026-10-08`, `[2.1.0] - 2026-09-23`, `[2.28.0] - 2026-10-16`, `[2.45.1] - 2026-10-22`, `[2.30.0] - 2026-10-17`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.42.0] - 2026-10-22`, `[2.54.0] - 2026-11-24`, `[2.63.0] - 2026-11-28`, `[2.56.0] - 2026-11-25`, `[2.58.0] - 2026-11-26`, `[2.77.0] - 2026-12-10`, `[2.78.0] - 2026-12-10`, `[2.59.1] - 2026-11-26`, `[2.70.0] - 2026-12-08`, `[2.12.0] - 2026-10-08`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.81.0] - 2026-12-11`, `[2.9.0] - 2026-10-07`, `[2.22.1] - 2026-10-09`, `[2.10.0] - 2026-10-07`, `[2.22.5] - 2026-10-09`, `[2.9.1] - 2026-10-07`, `[2.59.0] - 2026-11-26`, `[2.64.0] - 2026-11-28`, `[2.31.7] - 2026-10-19`, `[2.22.0] - 2026-10-09`, `[2.38.0] - 2026-10-21`, `[2.75.0] - 2026-12-10`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.43.1] - 2026-10-22`, `[2.35.1] - 2026-10-20`, `[2.49.0] - 2026-10-23`, `[2.53.0] - 2026-11-24`, `[2.59.3] - 2026-11-27`, `[2.67.0] - 2026-12-08`, `[2.76.0] - 2026-12-10`, `[2.61.0] - 2026-11-28`, `[2.69.0] - 2026-12-08`, `[2.66.0] - 2026-12-08`, `[2.74.0] - 2026-12-09`, `[2.73.1] - 2026-12-09`, `[2.71.0] - 2026-12-08`, `[2.14.0] - 2026-10-08`, `[2.17.0] - 2026-10-08`, `[2.22.2] - 2026-10-09`, `[2.50.0] - 2026-10-23`, `[2.39.0] - 2026-10-21`, `[2.65.0] - 2026-11-30`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.51.0] - 2026-11-23`, `[2.57.0] - 2026-11-25`, `[2.65.1] - 2026-11-30`, `[2.8.3] - 2026-09-26`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `createTestDeps()` (e.g. with `Boundary validator` and `Writing a script`) actually correct?**
  _`createTestDeps()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.03805086390992041 - nodes in this community are weakly interconnected._