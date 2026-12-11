# Graph Report - prompt-audit-pitches  (2026-12-11)

## Corpus Check
- 854 files · ~961,415 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 32 file(s) not represented in the graph (top: .toml 18, (none) 10, .toon 4)

## Summary
- 9035 nodes · 18395 edges · 488 communities (343 shown, 145 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 957 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2a1d579e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md
- mcp.mts
- .project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md
- Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine
- Issue: a forced-fold loop spins on a hand-edited frontier
- Followups
- Source-review supplement: test-execution-performance
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- archify-draft.mts
- config-migrate.mts
- Codex handoff — start here
- Nielsen's 10 Usability Heuristics for Evaluation
- Component Architecture Patterns
- token-tool.mts
- Context Management
- Coding Standards
- graphify.test.mts
- orca-policy.test.mts
- State multipage report: retained source detail
- review-bench.mts
- token-usage-report.mts
- Issue: a leftover OpenCode service stalls the workflow doctor
- graphify.mts
- orca-dispatch.mts
- Eval Harness Skill
- .project/knowledge/patterns/parse-untrusted-values-and-re-emit-them.md
- Source-review supplement: state-quoted-fonts
- fail
- workspace-report.mts
- Observability Rules
- Performance Rules
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- workflow-metrics-state.test.mts
- CI/CD & Deployment Rules
- workflow-metrics-state.mts
- orca-diff-admit.mts
- orca-contract.mts
- Review Checklist
- facts-sql.mts
- facts-sql.test.mts
- /setup — Project Setup & Context Generation
- session-ledger.mts
- mcp-remove.mts
- .project/knowledge/patterns/a-writer-reinspects-the-target-at-the-publish-step.md
- mcp-install.mts
- mcp-sync.mts
- state-star-map.mts
- project-state.test.mts
- /impact — Impact Analysis
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- _followups.md
- orca-eval-grader.mts
- Issue: `test.skip` is a follow-up, not a finish
- spawnSync
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- Issue: guard tests can fail for the wrong reason
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- add-skill.test.mts
- Knowledge Graph
- Knowledge Graph
- orca-preflight.mts
- Model Routing Strategy
- flow-report.test.mts
- graphify-relations.mts
- metrics-lock.test.mts
- facts-gather.mts
- token-tool.test.mts
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- /sync — Sync Tasks with Notion
- Security Reviewer
- FsDeps
- mcp-json-entry.test.mts
- orca-reconcile.mts
- facts-gather.test.mts
- Compaction record: orca-vendor-dispatch
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- .project/knowledge/decisions/judge-knowledge-search-changes-on-blind-tasks-not-citations.md
- createFactsGather
- mcp.test.mts
- runtime.test.mts
- toon-data.mts
- skill-registry.mts
- PitchCompressApi
- setup-validator.mts
- browser-runtime.mts
- stuck-uphill-detector.mts
- workflow-doctor.test.mts
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- Source-review supplement: token-time-report
- skill-defaults.mts
- config.mts
- ledger-schema.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- upgrade.test.mts
- project-state.mts
- Refactor & Dead Code Cleaner
- Steps
- Compaction record: state-quoted-fonts
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- /setup — Project Setup & Context Generation
- mcp-vendors.mts
- sync
- outcome-record.mts
- orca-run.test.mts
- Harness Integration Guide
- workflow-capture.mts
- index.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- loadConfig
- config.test.mts
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- own
- mcp-registry.mts
- orca-ledger.mts
- Phase 4: Ship
- entry.mts
- Plan
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- /test-strategy — Smart Testing
- connected-memory-consolidation
- .claude/skills/knowledge-health/SKILL.md
- consolidation-migrate.mts
- Architectural Boundaries
- orca-eval-grader.test.mts
- data-file.mts
- installed-upgrade.test.mts
- Plan: 15-prompt-audit-decisions, Track A
- hooks
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- README.md
- facts-deploy.mts
- Entity: Name
- facts-project.test.mts
- Compaction record: independent-rereview-catch-up
- .project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md
- MCP servers: server list and access contract
- RuntimeDeps
- migrate.mts
- Bug: [Short Description]
- facts-project.mts
- bundle-sync.mts
- skill-vendors.test.mts
- mcp-registry.test.mts
- orca-apply.mts
- Issue: Title
- Pattern: Title
- Steps
- .claude/agents/cross-pitch-conflict-checker.md
- Pitch Compress
- Compaction record: bundle-sync-marker-fix
- plan
- config-migrate.test.mts
- skill-sync.mts
- Issue: Title
- Pattern: Title
- .project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md
- .project/status.md
- .claude/agents/eval-regression-projector.md
- Testing Rules
- Decision Title
- facts-ci.mts
- Steps
- .claude/skills/dependency-security/SKILL.md
- Build Error Resolver
- Source-review supplement: instruction-compression
- Compaction record: workflow-usage-metrics
- orca-evidence.test.mts
- /sync — Sync Tasks with Notion
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- skill-registry.test.mts
- Build Error Resolver
- AGENTS.md
- Phase 2: Build
- legacy-upgrade.mts
- makeSync
- runDirect
- Decision Title
- Activities (in order)
- /test-strategy — Smart Testing
- opencode-plugin.test.mts
- .claude/agents/test-coverage-checker.md
- validate.test.mts
- orca-apply.test.mts
- ADR-NNNN: [Decision Title]
- workflow-capture.ts
- .claude/skills/changelog/SKILL.md
- Internationalization (i18n) Rules
- StatLike
- ref_node_assert
- .cursor/agents/architect.md
- knowledge
- .claude/skills/bundle-sync/SKILL.md
- Project Kickoff
- Project Kickoff
- changelog.mts
- Source-review supplement: ts-runtime-injection
- Pitch Compress
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- Codex Orca coordinator parity: retained source evidence
- OpenCode + Orca Handoff
- Source-review supplement: state-ai-authoring
- Feature: [Feature Name]
- skill-defaults.test.mts
- createTestDeps
- .claude/agents/cross-pitch-projector.md
- orca-reconcile.test.mts
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- .claude/agents/i18n-checker.md
- Bundle Sync
- secret-patterns.mts
- Shipped: consolidation-schemas
- legacy-upgrades/instruction-compression.md
- AGENTS.md
- State
- Shipped: installed-sync
- Shipped: legacy-upgrade
- AI Workflow
- Portable skill defaults: retained design and verification
- orca-assign.mts
- .claude/agents/planner.md
- Project state report: retained source detail
- Add Skill
- Source-review supplement: state-report-redesign
- Compaction record: readme-split
- ownedPaths
- pitch-compress.mts
- Source-review supplement: unified-toon-config
- Phase 1: Plan
- AI-Assisted Development Workflow
- Compaction record: fix-workflow-runner-env
- Runs
- Pitch: connected-memory-consolidation
- orca-start.mts
- Compaction record: orca-vendor-reconcile-integration
- flow-render.mts
- Instance-managed skills
- Metrics report dimensions: retained source detail
- Version Log & Bundle Sync
- createNodeDeps
- Done Work
- Status
- [2.58.1] - 2026-11-26
- .claude/skills/setup/SKILL.md
- project/records/shipped/_template.md
- .cursor/agents/code-reviewer.md
- [2.16.0] - 2026-10-08
- Pitch: 15-prompt-audit-decisions
- flow-report.mts
- Plan: connected-memory-consolidation
- Eval Harness
- SETUP — Portable AI Development Workflow
- types.mts
- /fix — Bug-Fix Entry
- /search — Search Project Knowledge
- [2.24.0] - 2026-10-16
- Parked: 11c-state-request-chain (Track C of 11-state-multi-page)
- .claude/agents/eval-runner.md
- Lossless projection in replace-style upserts
- Pitch: 14-graph-reference-limit
- .claude/agents/knowledge-historian.md
- Review Checklist
- files
- Closing criteria requiring an owner decision
- Source-review supplement: workflow-usage-capture
- Source-review supplement: fix-orca-dispatch-resume-gate
- Event contract
- .project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md
- Entity: Graphify (knowledge-graph front end)
- Steps
- Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit
- [2.16.1] - 2026-10-08
- Shipped: connected-process-graph
- validateReport
- .claude/skills/critique/SKILL.md
- Source-review supplement: orca-vendor-foundation
- Source-review supplement: runner-aware-runtime-boundary-validator
- Pitch: workflow-v3-rollout
- [2.35.0] - 2026-10-20
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- Shipped: 14-graph-reference-limit
- Rollout readiness: workflow-v3-rollout
- [2.31.2] - 2026-10-18
- Pitch: {slug}
- Shipped: connected-memory-consolidation
- [2.40.0] - 2026-10-21
- [2.21.0] - 2026-10-09
- [1.2.1] - 2026-09-23
- Shape
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- PitchArchiveApi
- [2.37.0] - 2026-10-20
- [2.23.0] - 2026-10-16
- Collector robustness: retained implementation history
- [2.50.3] - 2026-11-23
- /fix — Bug-Fix Entry
- [2.26.0] - 2026-10-16
- .claude/agents/appetite-auditor.md
- [2.55.0] - 2026-11-25
- [2.8.2] - 2026-09-26
- [2.15.1] - 2026-10-08
- [2.31.0] - 2026-10-17
- [2.22.1] - 2026-10-09
- .claude/agents/skeptic.md
- Architecture Context
- Hill chart: 15-prompt-audit-decisions, Track A
- .project/context/README.md
- Pattern: Warn text patches need their own test assertion
- [2.22.4] - 2026-10-09
- Activities (in order)
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Source-review supplement: path-safety-hardening
- [2.30.1] - 2026-10-17
- Shape
- [2.32.0] - 2026-10-19
- [2.8.4] - 2026-09-26
- [2.31.5] - 2026-10-18
- [2.36.0] - 2026-10-20
- Critique
- [2.0.1] - 2026-09-23
- [2.34.0] - 2026-10-19
- [2.72.0] - 2026-12-08
- Audit: 14-graph-reference-limit
- .claude/skills/setup-validator/SKILL.md
- .claude/skills/workflow-doctor/SKILL.md
- Critique
- [2.18.0] - 2026-10-08
- skillDirOfPhase
- code
- [2.47.1] - 2026-10-22
- Phase 5: Cooldown
- [2.59.2] - 2026-11-26
- [2.31.6] - 2026-10-19
- Shape Lite
- orca-diff-admit.test.mts
- [2.13.0] - 2026-10-08
- [2.8.0] - 2026-09-25
- [2.44.0] - 2026-10-22
- [2.43.0] - 2026-10-22
- Ship pitch
- [2.8.5] - 2026-09-26
- stack.md
- [2.48.0] - 2026-10-22
- [2.20.0] - 2026-10-08
- State
- Changelog
- Log: 14-graph-reference-limit
- Source-review supplement: fix-instruction-conflicts
- [2.6.0] - 2026-09-25
- [1.0.0] - 2026-09-23
- [1.1.0] - 2026-09-23
- [2.50.0] - 2026-10-23
- Portable skill installation: retained source history
- [2.50.2] - 2026-11-23
- [2.59.0] - 2026-11-26
- [2.19.0] - 2026-10-08
- [2.64.1] - 2026-11-29
- [2.29.0] - 2026-10-17
- [2.73.0] - 2026-12-08
- [2.31.3] - 2026-10-18
- [2.78.1] - 2026-12-10
- Hill chart: 14-graph-reference-limit
- [2.9.1] - 2026-10-07
- [2.8.1] - 2026-09-25
- [2.37.1] - 2026-10-20
- Source-review supplement: toon-machine-data
- .claude/skills/cooldown/SKILL.md
- .project/records/shipped/_template.md
- [2.31.1] - 2026-10-18
- [2.50.1] - 2026-10-23
- mcp.md
- [2.3.0] - 2026-09-24
- Hill chart: {slug}
- [2.18.1] - 2026-10-08
- .existsSync
- [2.28.0] - 2026-10-16
- [2.45.1] - 2026-10-22
- [2.31.4] - 2026-10-18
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
- Compaction record: orca-vendor-reconcile
- [2.25.0] - 2026-10-16
- [2.15.0] - 2026-10-08
- [2.14.1] - 2026-10-08
- [2.81.0] - 2026-12-11
- [2.9.0] - 2026-10-07
- [2.46.0] - 2026-10-22
- Cooldown
- [2.10.0] - 2026-10-07
- [2.52.1] - 2026-11-24
- [2.22.5] - 2026-10-09
- Shape Lite
- [2.79.0] - 2026-12-10
- [2.64.0] - 2026-11-28
- [2.31.7] - 2026-10-19
- [2.22.0] - 2026-10-09
- [2.81.1] - 2026-12-11
- [2.38.0] - 2026-10-21
- 14-graph-reference-limit/deviations.md
- [2.75.0] - 2026-12-10
- [2.27.0] - 2026-10-16
- [2.33.0] - 2026-10-19
- [2.43.1] - 2026-10-22
- Cooldown
- Knowledge Index
- [2.49.0] - 2026-10-23
- [2.53.0] - 2026-11-24
- Bundle Sync
- Source-review supplement: shape-lite
- Source-review supplement: workflow-usage-metrics
- [2.67.0] - 2026-12-08
- Ship pitch
- Pitch compaction: retained delivery and safety history
- [2.76.0] - 2026-12-10
- [2.61.0] - 2026-11-28
- [2.69.0] - 2026-12-08
- Rule: workflow-only data that agents load starts as TOON
- Live runs: state-ai-authoring
- .claude/skills/pitch-compress/SKILL.md
- [2.66.0] - 2026-12-08
- [2.74.0] - 2026-12-09
- [2.73.1] - 2026-12-09
- readRegistry
- Architecture Review Process
- Source-review supplement: independent-rereview-catch-up
- Source-review supplement: orca-vendor-orchestration
- /knowledge-health — Knowledge Graph Audit
- [2.22.2] - 2026-10-09
- [1.1.1] - 2026-09-23
- [2.11.1] - 2026-10-08
- [2.12.0] - 2026-10-08
- [2.19.1] - 2026-10-08
- [2.30.0] - 2026-10-17
- [2.41.0] - 2026-10-22
- [2.48.1] - 2026-10-22
- [2.39.0] - 2026-10-21
- [2.65.0] - 2026-11-30
- Hill chart: {slug}
- [2.51.0] - 2026-11-23
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- [2.62.0] - 2026-11-28
- [2.57.0] - 2026-11-25
- [2.68.0] - 2026-12-08
- [2.65.1] - 2026-11-30
- [2.71.0] - 2026-12-08
- [2.81.2] - 2026-12-11
- [2.22.3] - 2026-10-09
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 191 edges
2. `Changelog` - 140 edges
3. `createTestDeps()` - 127 edges
4. `createNodeDeps()` - 121 edges
5. `Followups` - 111 edges
6. `tempFixture()` - 101 edges
7. `main()` - 84 edges
8. `createPitchCompress()` - 70 edges
9. `spawnSync()` - 60 edges
10. `FsDeps` - 58 edges

## Surprising Connections (you probably didn't know these)
- `Install flow` --references--> `files()`  [INFERRED]
  .cursor/skills/add-skill/SKILL.md → ai-framework/scripts/add-skill.test.mts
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

## Communities (488 total, 145 thin omitted)

### Community 0 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.04
Nodes (53): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References (+45 more)

### Community 1 - "mcp.mts"
Cohesion: 0.04
Nodes (103): absentWithLegacy(), ACCESS_HOME_LABELS, ACCESS_PATH, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, AccessResult, AccessWrite (+95 more)

### Community 2 - ".project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md"
Cohesion: 0.06
Nodes (31): Issue: hand-written fixtures that list the contract broke four times as the contract grew, What helped, Issue: a temp-fixture helper that realpaths its result silently voids a macOS alias guard, Prevention, Related, Root Cause, Solution, Summary (+23 more)

### Community 3 - "Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine"
Cohesion: 0.08
Nodes (24): Dependencies, Entity: Orca Policy loader (`.project/orchestration.json`), Interactions, Key APIs, Location, Notes, Responsibilities, Summary (+16 more)

### Community 4 - "Issue: a forced-fold loop spins on a hand-edited frontier"
Cohesion: 0.08
Nodes (21): _comment, $schema, Contracts, Data grammar 1.0, Decision: TOON data grammar 1.0 for workflow-only data files, Why a second grammar, Decision: workflow data files use their own TOON grammar, separate from the configuration parser, Issue: a forced-fold loop spins on a hand-edited frontier (+13 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (78): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+70 more)

### Community 6 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 7 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.03
Nodes (81): Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), No-gos that held, Owner decisions at the plan gate, Summary, Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives (+73 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.08
Nodes (52): archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf(), CompactionContext, createPitchArchive(), archive() (+44 more)

### Community 10 - "main"
Cohesion: 0.07
Nodes (85): isBundleSetup(), hasRawHook(), hooksDir(), hasOnlyKeys(), isAccessCheckedAt(), isAccessHomes(), isMcpAccessData(), isMcpAccessRow() (+77 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.08
Nodes (39): allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, CHART_DATA, chartRows() (+31 more)

### Community 12 - "archify-draft.mts"
Cohesion: 0.12
Nodes (23): ArchifyDraftError, ChainLink, codeOf(), count(), countBy(), createExclusive(), MarkerState, publishMarker() (+15 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.09
Nodes (46): assertPinned(), buildModel(), ConfigMigration, DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory() (+38 more)

### Community 14 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 15 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.09
Nodes (22): H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom, H4: Consistency & Standards, H5: Error Prevention, H6: Recognition vs Recall, H7: Flexibility & Efficiency (+14 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "token-tool.mts"
Cohesion: 0.06
Nodes (66): assertCcusageArgv(), breakdowns(), buildCcusageArgs(), bundleFile(), ccusageEnv(), checkDestination(), codexModels(), Count (+58 more)

### Community 18 - "Context Management"
Cohesion: 0.07
Nodes (27): 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority, Context Loading Protocol (+19 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (27): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+19 more)

### Community 20 - "graphify.test.mts"
Cohesion: 0.09
Nodes (23): RAW_HOOK_END, RAW_HOOK_START, BASE_GRAPH, cleanTree(), decisionTree(), deps, entry(), errorsOf() (+15 more)

### Community 21 - "orca-policy.test.mts"
Cohesion: 0.06
Nodes (32): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+24 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.04
Nodes (51): CLI, grader and live-smoke status, collect(), valid(), measured(), state report hardening leftovers (audit cycles 2-3 of state-multipage-report, 2026-10-08), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line) (+43 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.05
Nodes (73): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+65 more)

### Community 24 - "token-usage-report.mts"
Cohesion: 0.09
Nodes (39): formatTokens(), usd(), Cost, MESSAGES, RunOptions, UsageRow, Vendor, VENDORS (+31 more)

### Community 25 - "Issue: a leftover OpenCode service stalls the workflow doctor"
Cohesion: 0.17
Nodes (12): Issue: a leftover OpenCode service stalls the workflow doctor, Prevention, Root Cause, Solution, Summary, Symptoms, Also seen, Issue: a cancelled worker keeps using a concurrency slot (+4 more)

### Community 26 - "graphify.mts"
Cohesion: 0.05
Nodes (58): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+50 more)

### Community 27 - "orca-dispatch.mts"
Cohesion: 0.06
Nodes (57): ACCESS_VENDOR, AccessPass, blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport(), coordinatorFinished(), defaultDeps() (+49 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.05
Nodes (39): eval-harness, 1. Code-Based Grader, 1. Define (Before Coding), 2. Implement, 2. Model-Based Grader, 3. Evaluate, 3. Human Grader, 4. Report (+31 more)

### Community 29 - ".project/knowledge/patterns/parse-untrusted-values-and-re-emit-them.md"
Cohesion: 0.03
Nodes (73): State, Reports, Structure, Consequences, Context, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary (+65 more)

### Community 30 - "Source-review supplement: state-quoted-fonts"
Cohesion: 0.40
Nodes (5): Historical naming, Mutation proof, Review and verification chronology, Scope and problem, Source-review supplement: state-quoted-fonts

### Community 31 - "fail"
Cohesion: 0.24
Nodes (11): DataError, fail(), parseCells(), parseData(), parseScalar(), Reader, readHeader(), readKey() (+3 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.08
Nodes (43): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+35 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (22): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+14 more)

### Community 35 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.10
Nodes (17): Evidence, Pattern: a grader reports executed and unexecuted cases separately, Summary, The Pattern, Evidence, Pattern: a thin CLI keeps every guard in the library, Summary, The Pattern (+9 more)

### Community 36 - "workflow-metrics-state.test.mts"
Cohesion: 0.07
Nodes (38): Draft, DraftBlock, draftOf(), factOf(), nativeAt(), rowsOf(), scenario(), blankState() (+30 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-state.mts"
Cohesion: 0.05
Nodes (93): activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode(), blankPhaseNode() (+85 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.09
Nodes (29): ADMIT_BUDGET_MS, admitDiff(), AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder, EntryKind (+21 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (32): buildSnapshot(), byteLength(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot, diffContract() (+24 more)

### Community 41 - "Review Checklist"
Cohesion: 0.29
Nodes (7): Best Practices (LOW), Code Quality (HIGH), Frontend Framework Patterns (HIGH), Node.js/Backend Patterns (HIGH), Performance (MEDIUM), Review Checklist, Security (CRITICAL)

### Community 42 - "facts-sql.mts"
Cohesion: 0.12
Nodes (24): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+16 more)

### Community 43 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (11): BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel(), SQLITE_0 (+3 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.10
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "session-ledger.mts"
Cohesion: 0.19
Nodes (22): appendLedgerRow(), exact(), isVendor(), lastContext(), LEDGER_FILE, LEDGER_MAX_BYTES, LedgerEvent, LedgerRow (+14 more)

### Community 46 - "mcp-remove.mts"
Cohesion: 0.09
Nodes (37): JsonRemoveTarget, RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused() (+29 more)

### Community 47 - ".project/knowledge/patterns/a-writer-reinspects-the-target-at-the-publish-step.md"
Cohesion: 0.03
Nodes (76): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Decision, Decision: the MCP access check reads vendor configs and CLIs, and every doubtful answer is `unknown` (2.67.0) (+68 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.08
Nodes (35): buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor(), headerVariable(), INSTALL_NEXT_STEP (+27 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (100): applyInstall(), main(), McpDataRefusal, RemoveCode, RemoveStatus, renderMigration(), APPLY_FIX_LINES, applyExitCode() (+92 more)

### Community 50 - "state-star-map.mts"
Cohesion: 0.11
Nodes (35): ARCHIFY_BIN, readPinned(), apply(), build(), CONFIG_FILE, excludeConfig(), HEAP, isLink() (+27 more)

### Community 51 - "project-state.test.mts"
Cohesion: 0.12
Nodes (23): capabilityMutant(), mutant(), MAX_SCAN_DEPTH, MAX_SCAN_ENTRIES, accessSync(), addFile(), assertState(), bundle (+15 more)

### Community 52 - "/impact — Impact Analysis"
Cohesion: 0.06
Nodes (29): impact, 1. Load the draft plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate (+21 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.09
Nodes (25): CASE_STATUS, CaseSpec, Context, Criterion, Dataset, deps, Evidence, Files (+17 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (47): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+39 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (68): Agg, Bounds, cells(), child(), cmp(), count(), entries(), exactPhase() (+60 more)

### Community 56 - "_followups.md"
Cohesion: 0.03
Nodes (56): shape-lite, Ship pitch, Consequences, Decision: how Orca starts automatically on workflow phases, Consequences, Decision, Decision: how the runtime boundary is validated, Context (+48 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (65): agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare(), complete() (+57 more)

### Community 58 - "Issue: `test.skip` is a follow-up, not a finish"
Cohesion: 0.05
Nodes (41): Issue: a read-access check only tested that the file existed, Prevention, Root Cause, Solution, Summary, Symptoms, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention (+33 more)

### Community 59 - "spawnSync"
Cohesion: 0.06
Nodes (49): fixture(), run(), flags, repo, script, testDeps, tmpdir(), ADD_SKILL (+41 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.10
Nodes (21): Compaction record: orca-vendor-foundation, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 13: deviations.md#d2-portable-fixture-assertions, Section 14: deviations.md#d3-cohesive-policy-module, Section 15: deviations.md#d4-conservative-runtime-proof, Section 16: log.md#s1-test-review, Section 17: log.md#s2-boundary-and-evidence-review (+13 more)

### Community 62 - "Issue: guard tests can fail for the wrong reason"
Cohesion: 0.07
Nodes (29): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Issue: a static JSON import prints the file before any handler runs, Prevention (+21 more)

### Community 63 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.05
Nodes (42): Add Skill, Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Consequences, Context (+34 more)

### Community 64 - "add-skill.test.mts"
Cohesion: 0.08
Nodes (35): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here (+27 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "orca-preflight.mts"
Cohesion: 0.03
Nodes (105): Model configuration, Probe child process policy, BriefResult, CONTROL, Env, InstalledAgentsOptions, Json, LaunchDecision (+97 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.20
Nodes (10): Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy, Phase-to-Model Mapping (new pipeline), Portable Provider Defaults, Recommended-tier banners (advisory) (+2 more)

### Community 69 - "flow-report.test.mts"
Cohesion: 0.11
Nodes (22): apply(), bytes(), FsOverrides, full(), generations(), group(), NAMES, ownsAll() (+14 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.08
Nodes (38): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+30 more)

### Community 71 - "metrics-lock.test.mts"
Cohesion: 0.09
Nodes (29): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+21 more)

### Community 72 - "facts-gather.mts"
Cohesion: 0.06
Nodes (39): Dependency star map (Track B), Pages (pitch `11-state-multi-page`), Depth, INERT, Limits, REPORT_DIRECTORY, AGENT_PHASES, Answer (+31 more)

### Community 73 - "token-tool.test.mts"
Cohesion: 0.09
Nodes (23): CONFIG_PATH, encodeClaudeProjectPath(), MAX_OUTPUT_BYTES, OTHER_MODEL, archifyBin, base, claudeFor(), field() (+15 more)

### Community 74 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.04
Nodes (55): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Decision, Decision: workflow checks treat the checked project as data (+47 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.13
Nodes (15): After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default), Manual: `/sync` (+7 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - "FsDeps"
Cohesion: 0.08
Nodes (7): FsDeps, The Pattern, Residual, Summary, The pattern, The Pattern, Metrics collector: TOCTOU on reads, and clamped lifetime totals

### Community 78 - "mcp-json-entry.test.mts"
Cohesion: 0.08
Nodes (46): directory(), addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonAddResult (+38 more)

### Community 79 - "orca-reconcile.mts"
Cohesion: 0.12
Nodes (20): AdmittedWorker, GIT_HARDENING, WorktreeRef, ATTEMPT_PREFIX, AttemptResult, AttemptState, CHECK_DEFINITIONS, CheckResult (+12 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.08
Nodes (23): Facts, STATUSES, api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote() (+15 more)

### Community 81 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.06
Nodes (56): access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal(), assigned(), attemptOf(), base() (+48 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - ".project/knowledge/decisions/judge-knowledge-search-changes-on-blind-tasks-not-citations.md"
Cohesion: 0.09
Nodes (20): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+12 more)

### Community 85 - "createFactsGather"
Cohesion: 0.14
Nodes (31): Failure modes, How it is run here, Ownership and reset, Pinned Archify, Related, Run it, State report, What it reads, and what it never does (+23 more)

### Community 86 - "mcp.test.mts"
Cohesion: 0.04
Nodes (50): AccessFileData, CheckReportPrinted, ConnectReport, base, ConnectRun, mcpToon(), noChild(), VENDOR_BY_COMMAND (+42 more)

### Community 87 - "runtime.test.mts"
Cohesion: 0.04
Nodes (71): BODY, Call, Entry, fakeHost(), FAKES, HARMLESS, pkg(), project() (+63 more)

### Community 88 - "toon-data.mts"
Cohesion: 0.11
Nodes (27): dataFileErrorCodes, deps, VALUE, DATA_GRAMMAR_VERSION, DATA_HEADER, dataErrorCodes, DataProblem, encodeArray() (+19 more)

### Community 89 - "skill-registry.mts"
Cohesion: 0.18
Nodes (24): acquire(), cleanup(), codeOf(), Created, fromBase64(), Journal, json(), LINK_UNSUPPORTED (+16 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.12
Nodes (34): CONFIG_FILE, BUNDLE_IDENTITY, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf() (+26 more)

### Community 92 - "browser-runtime.mts"
Cohesion: 0.15
Nodes (16): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+8 more)

### Community 93 - "stuck-uphill-detector.mts"
Cohesion: 0.34
Nodes (12): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+4 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.11
Nodes (30): MAX_ACCESS_BYTES, bunProbe, CaptureGroup, captureMiswirings, captureWiring(), Check, checks(), contractCheck() (+22 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.10
Nodes (20): Acknowledged (log.md), Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch) (+12 more)

### Community 96 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 97 - "skill-defaults.mts"
Cohesion: 0.08
Nodes (29): CatalogEntry, catalogJson, cli(), CliOptions, defaultDeps(), defaultRegistry, DefaultReport, extractInvocationArg() (+21 more)

### Community 98 - "config.mts"
Cohesion: 0.06
Nodes (63): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultOrca(), engineValidators, errorCode(), expectBoolean(), expectInteger() (+55 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.07
Nodes (47): accountFiles(), bodyHashOf(), checkEntry(), CLASSES, destinationPath(), destinationRefusal(), Disposition, DISPOSITIONS (+39 more)

### Community 100 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 101 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 102 - "upgrade.test.mts"
Cohesion: 0.17
Nodes (16): assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig(), nodeExecutable, oldProject() (+8 more)

### Community 103 - "project-state.mts"
Cohesion: 0.14
Nodes (28): BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, hasBundleSetup() (+20 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.07
Nodes (24): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+16 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "Compaction record: state-quoted-fonts"
Cohesion: 0.17
Nodes (12): Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+4 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.10
Nodes (43): Assignment, DispatchOptions, dispatchWithRetries(), report(), bad(), checkCatalog(), CliError, collectInput() (+35 more)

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
Cohesion: 0.05
Nodes (79): runCli(), advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig, CodexProbeEntry (+71 more)

### Community 112 - "sync"
Cohesion: 0.10
Nodes (25): Entry fingerprints, `install`, Official MCP registry: `find`, `inspect`, `install`, Ownership ledger: `.project/mcp/managed.json`, `sync`: preview of adopt and remove, Dispatch core (opt-in, library only), find(), missing() (+17 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.06
Nodes (56): DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveOutcomeRefs(), deriveRefs(), DeriveResult, dropHubTargets() (+48 more)

### Community 114 - "orca-run.test.mts"
Cohesion: 0.10
Nodes (20): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, Harness, INSTALLED_AGENTS (+12 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, Orca coordinator startup (+3 more)

### Community 116 - "workflow-capture.mts"
Cohesion: 0.06
Nodes (51): Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent, CaptureResolver (+43 more)

### Community 117 - "index.md"
Cohesion: 0.03
Nodes (94): Consequences, Decision, Decision: the pinned ccusage report is the only token source, Summary, Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary (+86 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "loadConfig"
Cohesion: 0.13
Nodes (21): Built, convertV2(), inspectExisting(), unsupportedVersion(), ConfigModel, inspectPath(), loadConfig(), ModelEntry (+13 more)

### Community 121 - "config.test.mts"
Cohesion: 0.09
Nodes (19): errorCodes, MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE, MCP_SERVER_ID, MCP_SOURCE, MCP_TRANSPORTS (+11 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.11
Nodes (16): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility, Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit (+8 more)

### Community 125 - "own"
Cohesion: 0.26
Nodes (19): argumentsBlock(), envNeeds(), fetchJson(), getServer(), headerNeeds(), isDoc(), isExactVersion(), isRegistryName() (+11 more)

### Community 126 - "mcp-registry.mts"
Cohesion: 0.06
Nodes (31): CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, describeForm(), Doc, ENV_NAME, EnvNeed (+23 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.05
Nodes (64): authorizedPathsOverlap(), canonical(), ClaimResult, computeArgsDigest(), COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger(), acquireIntegration() (+56 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "entry.mts"
Cohesion: 0.09
Nodes (34): discover(), FULL_ROOTS, launch, main(), Options, parseArgs(), select(), execute() (+26 more)

### Community 130 - "Plan"
Cohesion: 0.25
Nodes (8): Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit, When to use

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
Cohesion: 0.08
Nodes (21): test-strategy, 1. Load what changed, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests (+13 more)

### Community 135 - "connected-memory-consolidation"
Cohesion: 0.11
Nodes (11): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage, Remaining work: connected-memory-consolidation, baseline.mts (+3 more)

### Community 136 - ".claude/skills/knowledge-health/SKILL.md"
Cohesion: 0.18
Nodes (6): knowledge-health, Confirmation Gate, Context Budget, /knowledge-health — Knowledge Graph Audit, When to Run, Knowledge Usage Log

### Community 137 - "consolidation-migrate.mts"
Cohesion: 0.07
Nodes (46): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES (+38 more)

### Community 138 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 139 - "orca-eval-grader.test.mts"
Cohesion: 0.07
Nodes (32): DispatchOutcome, dispatchScope(), needsOutcome(), ReportOutcome, DATASET_FILE, GradeOptions, GradeReport, GraderLibraries (+24 more)

### Community 140 - "data-file.mts"
Cohesion: 0.11
Nodes (36): candidates(), checkJsonValue(), DataFormat, DataReadResult, DataRefusal, DataWriteResult, errno(), inspect() (+28 more)

### Community 141 - "installed-upgrade.test.mts"
Cohesion: 0.18
Nodes (18): `connect`, SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags (+10 more)

### Community 142 - "Plan: 15-prompt-audit-decisions, Track A"
Cohesion: 0.13
Nodes (14): Exit criteria per scope (machine-checkable), Found by the impact check, not in the pitch, How the eval runs work, Living-spec deviations log, Parallel dispatch plan, Plan: 15-prompt-audit-decisions, Track A, Risks (inherited from pitch rabbit holes), S1 — Contract tests and the eval baseline (+6 more)

### Community 143 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.10
Nodes (29): OpenCode agent id, request ids and releasing workers, invalidOverrides, boundedInteger(), cli(), Coordinator, defaultDeps(), errorCode(), hasKeys() (+21 more)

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

### Community 149 - "README.md"
Cohesion: 0.07
Nodes (23): Design notes, Managed-write safety and interrupted compaction, Set up, ccusage report, Token Consumption, Upgrading from the old collector, Checking a project without running its code, MCP servers: which vendor can reach what (+15 more)

### Community 150 - "facts-deploy.mts"
Cohesion: 0.14
Nodes (22): CiFacts, DEPLOY_LIMITS, DeployFacts, DeployFs, deployPage(), DeployPlatform, DeployService, fit() (+14 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - ".project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md"
Cohesion: 0.12
Nodes (16): Alternatives Considered, Consequences, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status, When to Revisit (+8 more)

### Community 155 - "MCP servers: server list and access contract"
Cohesion: 0.09
Nodes (27): claude(), Access data: `.project/mcp/access.json`, `check`: probes, Fix table, `list --json`, MCP servers: server list and access contract, Names only, Reading rules (+19 more)

### Community 156 - "RuntimeDeps"
Cohesion: 0.11
Nodes (17): Fake, Context, ApplyOptions, Ctx, RollbackOptions, AdmitOptions, ReconcileOptions, RuntimeDeps (+9 more)

### Community 157 - "migrate.mts"
Cohesion: 0.34
Nodes (13): addMissingHooks(), FILES, groupScripts(), isRecord(), migrateHooks(), migrateInstanceEntries(), migratePlugins(), pruneRetiredHooks() (+5 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "facts-project.mts"
Cohesion: 0.10
Nodes (43): `migrate` from the legacy registry, Server list: `integrations.mcp` in `ai-workflow.toon`, Facts contract (`schemaVersion: 1`), Project depth (pitch `state-project-depth`), Fact, Status, createProjectFacts(), chooseSource() (+35 more)

### Community 160 - "bundle-sync.mts"
Cohesion: 0.11
Nodes (17): BaseLookup, colors, Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES, Manifest, NextStep (+9 more)

### Community 161 - "skill-vendors.test.mts"
Cohesion: 0.05
Nodes (38): projectIgnoreRules(), Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults, defaultsJson (+30 more)

### Community 162 - "mcp-registry.test.mts"
Cohesion: 0.12
Nodes (13): cleanText(), EXACT_VERSION, isDeniedEnvName(), NPM_VERSION, PackageForm, RemoteForm, renderFind(), base (+5 more)

### Community 163 - "orca-apply.mts"
Cohesion: 0.11
Nodes (34): AdmittedEntry, applyAdmitted(), ApplyResult, ensureParents(), entryPaths(), ENV_ALLOWLIST, errorCode(), Fail (+26 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "Steps"
Cohesion: 0.22
Nodes (9): 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations, 8. Update usage log (+1 more)

### Community 167 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 168 - "Pitch Compress"
Cohesion: 0.18
Nodes (11): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+3 more)

### Community 169 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.17
Nodes (12): Compaction record: bundle-sync-marker-fix, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+4 more)

### Community 170 - "plan"
Cohesion: 0.12
Nodes (21): Codex Orca coordination, Choose the script runtime, Configuration, Orca mode (multi-agent), How to improve this flow, Beyond the core pipeline, The pipeline, OpenCode (+13 more)

### Community 171 - "config-migrate.test.mts"
Cohesion: 0.11
Nodes (11): BACKUP_DIR, STATE_FILE, after(), deps, LEGACY, MCP_TOON, POLICY, project() (+3 more)

### Community 172 - "skill-sync.mts"
Cohesion: 0.07
Nodes (42): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+34 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - ".project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md"
Cohesion: 0.03
Nodes (57): Decision: shared compaction recovery context and trusted directories, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Consequences, Context, Decision, Decision: accept reviewed destination drift by binding both versions (+49 more)

### Community 176 - ".project/status.md"
Cohesion: 0.07
Nodes (16): checkpoint, resume, switch, sync, /checkpoint — Save Pitch Progress, Steps, /resume — Resume a Pitch, Steps (+8 more)

### Community 177 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 178 - "Testing Rules"
Cohesion: 0.12
Nodes (14): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention, Testing Checklist for New Features (+6 more)

### Community 179 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 180 - "facts-ci.mts"
Cohesion: 0.16
Nodes (18): CI_DIR, CI_LIMITS, CiFs, CiJob, CiWorkflow, deliveryPage(), deliveryWorkflow(), fit() (+10 more)

### Community 181 - "Steps"
Cohesion: 0.12
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 182 - ".claude/skills/dependency-security/SKILL.md"
Cohesion: 0.13
Nodes (11): Dependency Security, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules, After Approved Remediation, Dependency Security (+3 more)

### Community 183 - "Build Error Resolver"
Cohesion: 0.18
Nodes (11): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Quick Recovery (+3 more)

### Community 184 - "Source-review supplement: instruction-compression"
Cohesion: 0.13
Nodes (15): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+7 more)

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 186 - "orca-evidence.test.mts"
Cohesion: 0.18
Nodes (10): copy(), deps, entries, ENTRY, Fixture, git(), POSITIVE, proven() (+2 more)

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

### Community 191 - "skill-registry.test.mts"
Cohesion: 0.14
Nodes (6): Operation, RegistryContext, require, shim, testDeps, withKill()

### Community 192 - "Build Error Resolver"
Cohesion: 0.17
Nodes (11): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Quick Recovery (+3 more)

### Community 193 - "AGENTS.md"
Cohesion: 0.14
Nodes (12): Architecture, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode), Subagents (+4 more)

### Community 194 - "Phase 2: Build"
Cohesion: 0.12
Nodes (16): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Output, Parallel subagents (+8 more)

### Community 195 - "legacy-upgrade.mts"
Cohesion: 0.09
Nodes (48): projectNames(), readProjectBytes(), readProjectText(), applyIndex(), DONE_WORK_FILE, legacyEntries(), MAX_LEDGER_BYTES, apply() (+40 more)

### Community 196 - "makeSync"
Cohesion: 0.15
Nodes (37): argValue(), classify(), codeOf(), commandFailure(), main(), makeSync(), applyEntry(), archifyPinStep() (+29 more)

### Community 197 - "runDirect"
Cohesion: 0.04
Nodes (53): Codex startup and coordinator preparation, buildWorkerEnv(), defaultDeps(), evaluateLaunch(), isWorkerContext(), launcherAcceptable(), launchWorker(), readInstalledAgents() (+45 more)

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.12
Nodes (16): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+8 more)

### Community 200 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load what changed, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 201 - "opencode-plugin.test.mts"
Cohesion: 0.15
Nodes (8): Event, here, PluginRun, pluginUrl, testDeps, ToolHook, V1Hooks, nodeFs

### Community 202 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 203 - "validate.test.mts"
Cohesion: 0.09
Nodes (24): ADAPTERS, boundaryFindings(), files, root, SKIP, sources, testDeps, tmpdir() (+16 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 206 - "workflow-capture.ts"
Cohesion: 0.23
Nodes (12): CAPTURED_EVENTS, hook(), recordCapture(), skillPayload(), subscribe(), V1PluginContext, V1ToolInput, V2Event (+4 more)

### Community 207 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 208 - "Internationalization (i18n) Rules"
Cohesion: 0.20
Nodes (10): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+2 more)

### Community 209 - "StatLike"
Cohesion: 0.20
Nodes (7): Existing, Prior, Pinned, PinnedDirectory, Location, Location, StatLike

### Community 210 - "ref_node_assert"
Cohesion: 0.05
Nodes (31): AGENTS_DIR, ALLOWED_PROFILES, BUNDLE_ROOT, testDeps, ALLOWED, BUNDLE_DIRS, deps, ENTRY_FILES (+23 more)

### Community 211 - ".cursor/agents/architect.md"
Cohesion: 0.22
Nodes (8): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Decision Records (ADRs), Architecture Review Process, Sources, Your Role

### Community 212 - "knowledge"
Cohesion: 0.12
Nodes (16): Knowledge Graph, knowledge(), Step 5b: Build the Knowledge Graph, Step 5b: Build the Knowledge Graph, 1. Is the "disconnected files" problem real?, 2. What already works (extend, do not replace), 3. What fails the brief, 4.1 Process connections (capability 1) (+8 more)

### Community 213 - ".claude/skills/bundle-sync/SKILL.md"
Cohesion: 0.18
Nodes (6): Bundle Sync, agent, instructions, model, plugin, $schema

### Community 214 - "Project Kickoff"
Cohesion: 0.15
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 215 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 216 - "changelog.mts"
Cohesion: 0.26
Nodes (15): allArgs(), arg(), buildEntry(), bump(), codeOf(), EntryParts, fail(), insertEntry() (+7 more)

### Community 217 - "Source-review supplement: ts-runtime-injection"
Cohesion: 0.33
Nodes (6): Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons

### Community 218 - "Pitch Compress"
Cohesion: 0.15
Nodes (13): decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md (+5 more)

### Community 219 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.03
Nodes (74): Consequences, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: `/shape-lite` is a compressed variant of `/shape` that escalates mechanically, Consequences, Decision: how the default-skills machinery attributes, guards, and reports readiness (+66 more)

### Community 220 - "Codex Orca coordinator parity: retained source evidence"
Cohesion: 0.20
Nodes (10): Audit method and attribution, Codex Orca coordinator parity: retained source evidence, Coverage and guard lessons, Findings and dispositions, Historical discrepancies and durable drift, Host and bootstrap limits, Knowledge and followups, Per-review evidence limits (+2 more)

### Community 221 - "OpenCode + Orca Handoff"
Cohesion: 0.12
Nodes (14): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+6 more)

### Community 222 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.18
Nodes (11): slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Live harness and matrix, Scope and contract, Source-review supplement: state-ai-authoring (+3 more)

### Community 223 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 224 - "skill-defaults.test.mts"
Cohesion: 0.06
Nodes (27): BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, outsideCode(), resolveClaudeEntry(), __dirname (+19 more)

### Community 225 - "createTestDeps"
Cohesion: 0.05
Nodes (69): blocked(), blockedText(), deps, fixture(), run(), PHASES, prompt(), repo (+61 more)

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "orca-reconcile.test.mts"
Cohesion: 0.11
Nodes (15): CheckSpec, CATALOG, complete(), deps, ENV, Fixture, git(), node() (+7 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.12
Nodes (18): consolidation(), partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record (+10 more)

### Community 229 - ".claude/agents/i18n-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 230 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 231 - "secret-patterns.mts"
Cohesion: 0.28
Nodes (8): literal(), looksRandom(), QUOTED, random(), Rule, RULES, SECRET_PATTERNS, UNQUOTED

### Community 232 - "Shipped: consolidation-schemas"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2a.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2a consolidation-schemas, Scope reconciliation (+2 more)

### Community 233 - "legacy-upgrades/instruction-compression.md"
Cohesion: 0.04
Nodes (42): Audit, fix, Bundle default skills, Caveman mode, Coverage: every skill and every agent, Architecture Decision Records (ADRs), Sources, Your Role (+34 more)

### Community 234 - "AGENTS.md"
Cohesion: 0.14
Nodes (13): AGENTS.md, Architecture, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+5 more)

### Community 235 - "State"
Cohesion: 0.29
Nodes (7): State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the page drafts, Step 3a — Dependency star map (only when the user asks for it), Step 5 — Report, What this skill never touches

### Community 236 - "Shipped: installed-sync"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2d.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2d installed-sync, Scope reconciliation (+2 more)

### Community 237 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 238 - "AI Workflow"
Cohesion: 0.07
Nodes (27): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks, Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options (+19 more)

### Community 239 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 240 - "orca-assign.mts"
Cohesion: 0.22
Nodes (15): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+7 more)

### Community 241 - ".claude/agents/planner.md"
Cohesion: 0.06
Nodes (30): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Sizing and Phasing (+22 more)

### Community 242 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 243 - "Add Skill"
Cohesion: 0.29
Nodes (6): Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use

### Community 244 - "Source-review supplement: state-report-redesign"
Cohesion: 0.18
Nodes (11): tokens(), Summary, What shipped, Contract and docs, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-report-redesign (+3 more)

### Community 245 - "Compaction record: readme-split"
Cohesion: 0.12
Nodes (14): Audit evidence and exclusions, Checker limits and review provenance, Documentation ownership, Source-review supplement: readme-split, Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+6 more)

### Community 246 - "ownedPaths"
Cohesion: 0.18
Nodes (8): copyDoctorFixture(), checkCollisions(), ownedPaths(), reconcile(), reconcileEntry(), RegistryApi, VendorsApi, From the 2.65.1 installed-project test fix (2026-11-30)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (75): LEDGER_V1, LedgerFileV2, LedgerSectionV2, LedgerV2, AcceptedGap, assertPlainPath(), buildLedger(), checkDestination() (+67 more)

### Community 248 - "Source-review supplement: unified-toon-config"
Cohesion: 0.09
Nodes (27): inspectConfig(), registerCoordinatorValidator(), registerEngineValidator(), registerIntegrationValidator(), tempPath(), wxRename(), loadModes(), Config schema (schemaVersion 2) (+19 more)

### Community 249 - "Phase 1: Plan"
Cohesion: 0.12
Nodes (16): 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Blast-radius analysis, 7. Initialize hill chart, Activities (in order) (+8 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "orca-start.mts"
Cohesion: 0.05
Nodes (57): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+49 more)

### Community 255 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 256 - "flow-render.mts"
Cohesion: 0.10
Nodes (36): emptyCallout(), inert, inertProse(), TokenCell, Cellish, checked(), count(), explainer() (+28 more)

### Community 257 - "Instance-managed skills"
Cohesion: 0.22
Nodes (9): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+1 more)

### Community 258 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 259 - "Version Log & Bundle Sync"
Cohesion: 0.40
Nodes (5): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync

### Community 260 - "createNodeDeps"
Cohesion: 0.06
Nodes (44): anchorsOf(), BrokenLink, checkLinks(), defaultDeps(), LinkReport, linksOf(), main(), slug() (+36 more)

### Community 261 - "Done Work"
Cohesion: 0.06
Nodes (32): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+24 more)

### Community 262 - "Status"
Cohesion: 0.25
Nodes (8): Active pitches, /cooldown due now (35 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped), Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 264 - ".claude/skills/setup/SKILL.md"
Cohesion: 0.06
Nodes (22): setup, Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status (+14 more)

### Community 266 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 268 - "Pitch: 15-prompt-audit-decisions"
Cohesion: 0.20
Nodes (9): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 15-prompt-audit-decisions, Problem, Rabbit holes, Solution sketch, Track A (+1 more)

### Community 269 - "flow-report.mts"
Cohesion: 0.08
Nodes (51): archifyCommands(), archifyInstalled(), REASONS, Format, ownsFormat(), PUBLISHED, Rendered, renderFormats() (+43 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.14
Nodes (14): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+6 more)

### Community 271 - "Eval Harness"
Cohesion: 0.18
Nodes (11): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+3 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.11
Nodes (18): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+10 more)

### Community 273 - "types.mts"
Cohesion: 0.04
Nodes (41): deps, get(), seen, underBun, adapterHttps, adapterNet, boundedClose(), cleanupError() (+33 more)

### Community 274 - "/fix — Bug-Fix Entry"
Cohesion: 0.40
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 275 - "/search — Search Project Knowledge"
Cohesion: 0.04
Nodes (41): search, 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default) (+33 more)

### Community 277 - "Parked: 11c-state-request-chain (Track C of 11-state-multi-page)"
Cohesion: 0.29
Nodes (6): Parked: 11c-state-request-chain (Track C of 11-state-multi-page), Problem (still open), Re-shape idea (start here), Reusable from the parked build, Revive when, Why it was parked

### Community 278 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 279 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 280 - "Pitch: 14-graph-reference-limit"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 14-graph-reference-limit, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 281 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 282 - "Review Checklist"
Cohesion: 0.18
Nodes (11): Consistency, Control & Freedom, Efficiency, Error Handling, Help, Language & Concepts, Recognition, Recovery (+3 more)

### Community 283 - "files"
Cohesion: 0.20
Nodes (10): files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use (+2 more)

### Community 284 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 285 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.18
Nodes (11): A1 prerequisite, Historical contradictions, Limits and open items, Measurements, Rollout check, Scope and contract, Shaping origin and part B, Source-review supplement: workflow-usage-capture (+3 more)

### Community 286 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 287 - "Event contract"
Cohesion: 0.22
Nodes (9): Bounds and failures, Event contract, Hook-to-event mapping, Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics (+1 more)

### Community 288 - ".project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md"
Cohesion: 0.40
Nodes (4): Issue: lint-clean outcome records did not prove navigable retained content, Observation, Prevention, Resolution

### Community 289 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.20
Nodes (10): V1Plugin, withPlugin(), Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes (+2 more)

### Community 290 - "Steps"
Cohesion: 0.22
Nodes (9): 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations, 8. Update usage log (+1 more)

### Community 291 - "Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit"
Cohesion: 0.25
Nodes (8): Exemptions, Failure mode this prevents, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists

### Community 293 - "Shipped: connected-process-graph"
Cohesion: 0.18
Nodes (11): Approval and closure, Approval receipt (p1.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P1 connected-process-graph, Scope reconciliation (+3 more)

### Community 294 - "validateReport"
Cohesion: 0.36
Nodes (8): criteriaOf(), fixture(), problemsAfter(), sha(), validateReport(), vectorSha(), dataset(), Audit and verification history

### Community 296 - "Source-review supplement: orca-vendor-foundation"
Cohesion: 0.25
Nodes (8): mode(), Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence, Section 12: deviations.md#d1-explicit-orca-opt-in

### Community 297 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 304 - "Shipped: 14-graph-reference-limit"
Cohesion: 0.22
Nodes (8): Docs, Followups generated, Knowledge, No-gos honored, Rabbit holes, Scopes, Shipped: 14-graph-reference-limit, Verification

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 307 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 308 - "Shipped: connected-memory-consolidation"
Cohesion: 0.40
Nodes (5): Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts

### Community 312 - "Shape"
Cohesion: 0.25
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 320 - "/fix — Bug-Fix Entry"
Cohesion: 0.33
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 322 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 328 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 329 - "Architecture Context"
Cohesion: 0.25
Nodes (7): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records

### Community 332 - "Pattern: Warn text patches need their own test assertion"
Cohesion: 0.25
Nodes (8): Examples in Codebase, Pattern: Warn text patches need their own test assertion, Related Patterns, Summary, The Pattern, What happened, When NOT to Use, When to Use

### Community 334 - "Activities (in order)"
Cohesion: 0.29
Nodes (7): 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order)

### Community 338 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 340 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 345 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 349 - "Audit: 14-graph-reference-limit"
Cohesion: 0.29
Nodes (6): Audit: 14-graph-reference-limit, code-reviewer (cycle 1), cross-pitch-conflict-checker (cycle 1), Findings, security-reviewer (cycles 1 and 2), test-coverage-checker (cycle 1)

### Community 350 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 351 - ".claude/skills/workflow-doctor/SKILL.md"
Cohesion: 0.29
Nodes (3): Workflow Doctor, Workflow Doctor, Workflow Doctor

### Community 352 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 354 - "skillDirOfPhase"
Cohesion: 0.48
Nodes (7): cursor(), diskFiles(), loadingProblems(), mutate(), orcaBlock(), wrappers(), skillDirOfPhase()

### Community 355 - "code"
Cohesion: 0.15
Nodes (14): code(), docs(), P2a-S4 — Outcome-record template + lint, 4.3 Destinations and single ownership (capability 2), Audit triage, Build history, Design decisions, Historical contradictions (+6 more)

### Community 358 - "Phase 5: Cooldown"
Cohesion: 0.29
Nodes (7): Adaptive frequency, Confirmation gate, Output, Phase 5: Cooldown, Purpose, Transition, Trigger

### Community 361 - "Shape Lite"
Cohesion: 0.29
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 362 - "orca-diff-admit.test.mts"
Cohesion: 0.09
Nodes (17): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+9 more)

### Community 367 - "Ship pitch"
Cohesion: 0.29
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 369 - "stack.md"
Cohesion: 0.09
Nodes (15): Plan, ui-design, Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition (+7 more)

### Community 372 - "State"
Cohesion: 0.29
Nodes (7): State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the page drafts, Step 3a — Dependency star map (only when the user asks for it), Step 5 — Report, What this skill never touches

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (33): [1.2.0] - 2026-09-23, [2.0.0] - 2026-09-23, [2.11.0] - 2026-10-08, [2.14.0] - 2026-10-08, [2.16.2] - 2026-10-08, [2.17.0] - 2026-10-08, [2.1.0] - 2026-09-23, [2.20.1] - 2026-10-08 (+25 more)

### Community 375 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.29
Nodes (7): Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

### Community 380 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 393 - "Source-review supplement: toon-machine-data"
Cohesion: 0.29
Nodes (7): Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data, What shipped

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 402 - ".existsSync"
Cohesion: 0.33
Nodes (4): injectBoundaryFile(), The Pattern, The Pattern, Build decisions and deviations

### Community 418 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 425 - "Cooldown"
Cohesion: 0.33
Nodes (6): Activities (in order), Cooldown, Output, Per-item approval, Transition, When to use

### Community 429 - "Shape Lite"
Cohesion: 0.33
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 441 - "Cooldown"
Cohesion: 0.33
Nodes (6): Activities (in order), Cooldown, Output, Per-item approval, Transition, When to use

### Community 442 - "Knowledge Index"
Cohesion: 0.33
Nodes (6): Decisions (43 entries, 43 accepted, 0 superseded, 0 deprecated), Entities (2 entries), Issues (91 entries), Knowledge Index, Patterns (74 entries), Traversal

### Community 445 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 446 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 447 - "Source-review supplement: workflow-usage-metrics"
Cohesion: 0.33
Nodes (6): Audit triage and provenance, Contract limits (historical), Historical counts, Limitations, Scope and revision, Source-review supplement: workflow-usage-metrics

### Community 449 - "Ship pitch"
Cohesion: 0.29
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 450 - "Pitch compaction: retained delivery and safety history"
Cohesion: 0.29
Nodes (7): Audit failures, fixes and confidence, Build verification and unique lessons, Followups, version and later narrative, Pitch compaction: retained delivery and safety history, Preservation and deletion contract, Scope and eligibility, Shared machinery and generated context

### Community 454 - "Rule: workflow-only data that agents load starts as TOON"
Cohesion: 0.40
Nodes (5): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold), What to do

### Community 455 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 460 - "readRegistry"
Cohesion: 0.50
Nodes (3): readRegistry(), record(), SourceApi

### Community 461 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 462 - "Source-review supplement: independent-rereview-catch-up"
Cohesion: 0.40
Nodes (5): Compaction review detail, Historical inconsistencies, Metrics and state review detail, Reviewer protocol rationale, Source-review supplement: independent-rereview-catch-up

### Community 463 - "Source-review supplement: orca-vendor-orchestration"
Cohesion: 0.40
Nodes (5): Closure and provenance, Configuration and coordination boundaries, Historical feasibility, Source-review supplement: orca-vendor-orchestration, Validation boundaries

### Community 464 - "/knowledge-health — Knowledge Graph Audit"
Cohesion: 0.50
Nodes (4): Confirmation Gate, Context Budget, /knowledge-health — Knowledge Graph Audit, When to Run

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

## Knowledge Gaps
- **4151 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4146 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4609 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **145 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `mcp.mts`, `Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine`, `Followups`, `pitch-archive.mts`, `main`, `workflow-metrics-report.mts`, `archify-draft.mts`, `config-migrate.mts`, `Codex handoff — start here`, `token-tool.mts`, `graphify.test.mts`, `orca-policy.test.mts`, `review-bench.mts`, `token-usage-report.mts`, `graphify.mts`, `orca-dispatch.mts`, `workspace-report.mts`, `workflow-metrics-state.test.mts`, `workflow-metrics-state.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `session-ledger.mts`, `mcp-remove.mts`, `mcp-install.mts`, `mcp-sync.mts`, `state-star-map.mts`, `project-state.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `spawnSync`, `add-skill.test.mts`, `orca-preflight.mts`, `flow-report.test.mts`, `graphify-relations.mts`, `metrics-lock.test.mts`, `facts-gather.mts`, `token-tool.test.mts`, `mcp-json-entry.test.mts`, `orca-reconcile.mts`, `orca-dispatch.test.mts`, `mcp.test.mts`, `runtime.test.mts`, `toon-data.mts`, `skill-registry.mts`, `setup-validator.mts`, `browser-runtime.mts`, `stuck-uphill-detector.mts`, `workflow-doctor.test.mts`, `skill-defaults.mts`, `config.mts`, `project-state.mts`, `orca-run.mts`, `mcp-vendors.mts`, `outcome-record.mts`, `orca-run.test.mts`, `workflow-capture.mts`, `config.test.mts`, `mcp-registry.mts`, `orca-ledger.mts`, `entry.mts`, `pre-ship-verify.mts`, `consolidation-migrate.mts`, `orca-eval-grader.test.mts`, `data-file.mts`, `orca-policy.mts`, `facts-project.test.mts`, `MCP servers: server list and access contract`, `migrate.mts`, `facts-project.mts`, `bundle-sync.mts`, `skill-vendors.test.mts`, `mcp-registry.test.mts`, `orca-apply.mts`, `config-migrate.test.mts`, `skill-sync.mts`, `orca-evidence.test.mts`, `skill-registry.test.mts`, `legacy-upgrade.mts`, `validate.test.mts`, `orca-apply.test.mts`, `changelog.mts`, `Source-review supplement: state-ai-authoring`, `skill-defaults.test.mts`, `createTestDeps`, `pitch-compress.mts`, `orca-start.mts`, `createNodeDeps`, `flow-report.mts`, `types.mts`, `Event contract`, `Entity: Graphify (knowledge-graph front end)`, `orca-diff-admit.test.mts`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4151 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `.project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md` be split into smaller, more focused modules?**
  _Cohesion score 0.03954802259887006 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `_followups.md`, `[2.58.1] - 2026-11-26`, `[2.16.0] - 2026-10-08`, `[2.24.0] - 2026-10-16`, `[2.16.1] - 2026-10-08`, `[2.35.0] - 2026-10-20`, `[2.31.2] - 2026-10-18`, `[2.40.0] - 2026-10-21`, `[2.21.0] - 2026-10-09`, `[1.2.1] - 2026-09-23`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.37.0] - 2026-10-20`, `[2.23.0] - 2026-10-16`, `[2.50.3] - 2026-11-23`, `[2.26.0] - 2026-10-16`, `[2.55.0] - 2026-11-25`, `[2.8.2] - 2026-09-26`, `[2.15.1] - 2026-10-08`, `[2.31.0] - 2026-10-17`, `[2.22.1] - 2026-10-09`, `[2.22.4] - 2026-10-09`, `[2.4.0] - 2026-09-25`, `[2.30.1] - 2026-10-17`, `[2.32.0] - 2026-10-19`, `[2.8.4] - 2026-09-26`, `[2.31.5] - 2026-10-18`, `[2.36.0] - 2026-10-20`, `[2.0.1] - 2026-09-23`, `[2.34.0] - 2026-10-19`, `[2.72.0] - 2026-12-08`, `[2.18.0] - 2026-10-08`, `[2.47.1] - 2026-10-22`, `[2.59.2] - 2026-11-26`, `[2.31.6] - 2026-10-19`, `[2.13.0] - 2026-10-08`, `[2.8.0] - 2026-09-25`, `[2.44.0] - 2026-10-22`, `[2.43.0] - 2026-10-22`, `[2.8.5] - 2026-09-26`, `[2.48.0] - 2026-10-22`, `[2.20.0] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[1.0.0] - 2026-09-23`, `[1.1.0] - 2026-09-23`, `[2.50.0] - 2026-10-23`, `[2.50.2] - 2026-11-23`, `[2.59.0] - 2026-11-26`, `[2.19.0] - 2026-10-08`, `[2.64.1] - 2026-11-29`, `[2.29.0] - 2026-10-17`, `[2.73.0] - 2026-12-08`, `[2.31.3] - 2026-10-18`, `[2.78.1] - 2026-12-10`, `[2.9.1] - 2026-10-07`, `[2.8.1] - 2026-09-25`, `[2.37.1] - 2026-10-20`, `[2.31.1] - 2026-10-18`, `[2.50.1] - 2026-10-23`, `[2.3.0] - 2026-09-24`, `[2.18.1] - 2026-10-08`, `[2.28.0] - 2026-10-16`, `[2.45.1] - 2026-10-22`, `[2.31.4] - 2026-10-18`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.42.0] - 2026-10-22`, `[2.54.0] - 2026-11-24`, `[2.63.0] - 2026-11-28`, `[2.56.0] - 2026-11-25`, `[2.58.0] - 2026-11-26`, `[2.77.0] - 2026-12-10`, `[2.78.0] - 2026-12-10`, `[2.59.1] - 2026-11-26`, `[2.70.0] - 2026-12-08`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.81.0] - 2026-12-11`, `[2.9.0] - 2026-10-07`, `[2.46.0] - 2026-10-22`, `[2.10.0] - 2026-10-07`, `[2.52.1] - 2026-11-24`, `[2.22.5] - 2026-10-09`, `[2.79.0] - 2026-12-10`, `[2.64.0] - 2026-11-28`, `[2.31.7] - 2026-10-19`, `[2.22.0] - 2026-10-09`, `[2.81.1] - 2026-12-11`, `[2.38.0] - 2026-10-21`, `[2.75.0] - 2026-12-10`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.43.1] - 2026-10-22`, `[2.49.0] - 2026-10-23`, `[2.53.0] - 2026-11-24`, `[2.67.0] - 2026-12-08`, `[2.76.0] - 2026-12-10`, `[2.61.0] - 2026-11-28`, `[2.69.0] - 2026-12-08`, `[2.66.0] - 2026-12-08`, `[2.74.0] - 2026-12-09`, `[2.73.1] - 2026-12-09`, `[2.22.2] - 2026-10-09`, `[1.1.1] - 2026-09-23`, `[2.11.1] - 2026-10-08`, `[2.12.0] - 2026-10-08`, `[2.19.1] - 2026-10-08`, `[2.30.0] - 2026-10-17`, `[2.41.0] - 2026-10-22`, `[2.48.1] - 2026-10-22`, `[2.39.0] - 2026-10-21`, `[2.65.0] - 2026-11-30`, `[2.51.0] - 2026-11-23`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.62.0] - 2026-11-28`, `[2.57.0] - 2026-11-25`, `[2.68.0] - 2026-12-08`, `[2.65.1] - 2026-11-30`, `[2.71.0] - 2026-12-08`, `[2.81.2] - 2026-12-11`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `createTestDeps()` (e.g. with `Boundary validator` and `Writing a script`) actually correct?**
  _`createTestDeps()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.03611859838274933 - nodes in this community are weakly interconnected._