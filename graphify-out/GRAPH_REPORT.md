# Graph Report - ai-workflow-portable  (2026-12-10)

## Corpus Check
- 840 files · ~954,706 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 9000 nodes · 18219 edges · 448 communities (314 shown, 134 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 928 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c9cabf1a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- node.mts
- mcp.mts
- index.md
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- Followups
- orca-dispatch.mts
- flow-report.test.mts
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- mcp-connect.mts
- config-migrate.mts
- mcp-registry.mts
- Nielsen's 10 Usability Heuristics for Evaluation
- Component Architecture Patterns
- token-tool.mts
- Context Management
- Coding Standards
- mcp-remove.mts
- .cursor/agents/architect.md
- State multipage report: retained source detail
- review-bench.mts
- token-usage-report.mts
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- graphify.mts
- _followups.md
- Eval Harness Skill
- Eval Harness Skill
- .project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md
- validUsage
- workspace-report.mts
- Observability Rules
- Performance Rules
- mcp-json-entry.mts
- workflow-doctor.mts
- CI/CD & Deployment Rules
- workflow-metrics-state.mts
- orca-reconcile.test.mts
- orca-contract.mts
- graphify.test.mts
- facts-sql.mts
- loadConfig
- /setup — Project Setup & Context Generation
- session-ledger.mts
- config.test.mts
- Source-review supplement: fix-orca-dispatch-resume-gate
- mcp-install.mts
- mcp-sync.mts
- archify-draft.test.mts
- .claude/agents/appetite-auditor.md
- /impact — Impact Analysis
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- Entity: Orca Policy loader (`.project/orchestration.json`)
- orca-eval-grader.mts
- workflow-metrics-state.test.mts
- bundle-sync.test.mts
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- skill-defaults.test.mts
- skill-source.mts
- Knowledge Graph
- Knowledge Graph
- Codex Orca coordinator parity: retained source evidence
- Model Routing Strategy
- orca-run.test.mts
- graphify-relations.mts
- legacy-upgrade.test.mts
- facts-gather.mts
- token-tool.test.mts
- state-star-map.test.mts
- /sync — Sync Tasks with Notion
- Security Reviewer
- fail
- .project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md
- Source-review supplement: test-execution-performance
- facts-gather.test.mts
- skill-vendors.test.mts
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- semver-range.mts
- createFactsGather
- .project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md
- skill-sync.mts
- test-helpers.mts
- skill-registry.mts
- PitchCompressApi
- setup-validator.mts
- .claude/skills/ship-pitch/SKILL.md
- .project/knowledge/decisions/effective-sync-bases-and-bounded-font-discovery.md
- workflow-doctor.test.mts
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- Source-review supplement: token-time-report
- mcp.test.mts
- config.mts
- ledger-schema.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- upgrade.test.mts
- Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine
- Refactor & Dead Code Cleaner
- Steps
- MCP servers: server list and access contract
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- installed-upgrade.test.mts
- mcp-vendors.mts
- pitch-compress.test.mts
- outcome-record.mts
- orca-launch-gate.test.mts
- Harness Integration Guide
- runDirect
- Pattern: When aggregates can be undone, store where each record was counted, and never clamp
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Source-review supplement: orca-role-pools
- project-state.mts
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- browser-runtime.test.mts
- Compaction record: orca-vendor-reconcile
- orca-ledger.mts
- Phase 4: Ship
- mcp-json-entry.test.mts
- .project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- /test-strategy — Smart Testing
- AI Workflow
- config-migrate.test.mts
- Phase 5: Cooldown
- /impact — Impact Analysis
- toon-data.mts
- data-file.mts
- add-skill.test.mts
- connected-memory-consolidation
- hooks
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- FsDeps
- facts-deploy.mts
- Entity: Name
- facts-project.test.mts
- Compaction record: independent-rereview-catch-up
- pitch-archive.test.mts
- /setup — Project Setup & Context Generation
- /test-strategy — Smart Testing
- migrate.mts
- Bug: [Short Description]
- facts-project.mts
- consolidation-migrate.mts
- spawnSync
- .project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md
- orca-apply.mts
- Issue: Title
- Pattern: Title
- Hill chart: 11-state-multi-page (Track A)
- .claude/agents/cross-pitch-conflict-checker.md
- legacy-upgrades/portable-skill-installation.md
- createNodeDeps
- .cursor/agents/code-reviewer.md
- Phase 2: Build
- add-skill.mts
- Issue: Title
- Pattern: Title
- orca-launch-gate.mts
- Source-review supplement: state-ai-authoring
- .claude/agents/eval-regression-projector.md
- .claude/skills/shape-lite/SKILL.md
- Decision Title
- facts-ci.mts
- Steps
- .claude/skills/dependency-security/SKILL.md
- .claude/agents/architect.md
- /search — Search Project Knowledge
- Compaction record: workflow-usage-metrics
- Pattern: a source scanner fails closed on whatever it cannot read
- facts-sql.test.mts
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- reconcile
- .claude/agents/build-error-resolver.md
- AGENTS.md
- workflow-metrics-report.test.mts
- legacy-upgrade.mts
- makeSync
- skill-compress-guard.test.mts
- Decision Title
- Activities (in order)
- stuck-uphill-detector.mts
- Lossless projection in replace-style upserts
- sync
- validate.test.mts
- orca-apply.test.mts
- .claude/agents/eval-runner.md
- Project Kickoff
- standalone
- Project state report: retained source detail
- types.mts
- .cursor/agents/planner.md
- toon-convert.test.mts
- consolidation
- orca-start-codex-hook.mts
- Project Kickoff
- docs-links.mts
- State report
- Source-review supplement: instruction-compression
- skill-sync.test.mts
- Steps
- bundle-sync.mts
- OpenCode + Orca Handoff
- Plan: 11-state-multi-page (Track A)
- Architectural Boundaries
- Pitch Compress
- Compaction record: orca-vendor-dispatch
- .claude/agents/cross-pitch-projector.md
- stack.md
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- workflow-contracts.test.mts
- .project/knowledge/decisions/judge-knowledge-search-changes-on-blind-tasks-not-citations.md
- .claude/skills/eval-harness/SKILL.md
- Portable skill defaults: retained design and verification
- .claude/skills/setup/SKILL.md
- /search — Search Project Knowledge
- Compaction record: fix-workflow-runner-env
- .claude/skills/cooldown/SKILL.md
- encodeData
- .project/knowledge/patterns/prove-ownership-by-shipped-content-before-removing-a-renamed-file.md
- Status
- .claude/skills/workflow-doctor/SKILL.md
- .claude/skills/project-kickoff/SKILL.md
- Portable skill installation: retained source history
- .claude/skills/critique/SKILL.md
- RuntimeDeps
- Phase 1: Plan
- workflow-capture.mts
- pitch-compress.mts
- Workflow variants
- [1.1.0] - 2026-09-23
- AI-Assisted Development Workflow
- metrics-lock.test.mts
- Runs
- Pitch: connected-memory-consolidation
- orca-preflight.mts
- /fix — Bug-Fix Entry
- flow-render.mts
- Knowledge Index
- collect
- Shape
- orca-vendors.md
- Done Work
- Live runs: state-ai-authoring
- /fix — Bug-Fix Entry
- Decision: TOON subset grammar for `ai-workflow.toon`
- project/records/shipped/_template.md
- Eval Workflow
- [2.16.0] - 2026-10-08
- Eval Workflow
- flow-report.mts
- Plan: connected-memory-consolidation
- [2.16.2] - 2026-10-08
- SETUP — Portable AI Development Workflow
- [2.26.0] - 2026-10-16
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- Rule: workflow-only data that agents load starts as TOON
- [2.24.0] - 2026-10-16
- valid
- [2.19.0] - 2026-10-08
- Grader Types
- Integration Patterns
- Pitch Compress
- Grader Types
- Integration Patterns
- orca-start.test.mts
- .claude/skills/changelog/SKILL.md
- .claude/agents/code-reviewer.md
- README.md
- Shape
- .claude/agents/knowledge-historian.md
- [2.22.4] - 2026-10-09
- Critique
- Issue: `test.skip` is a follow-up, not a finish
- [2.47.0] - 2026-10-22
- ref_node_assert
- [2.31.1] - 2026-10-18
- Audit cycles 1–2 — 11-state-multi-page (Track A)
- Source-review supplement: fix-instruction-conflicts
- Pitch: workflow-v3-rollout
- [2.35.0] - 2026-10-20
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- [2.31.5] - 2026-10-18
- Rollout readiness: workflow-v3-rollout
- [2.44.0] - 2026-10-22
- entry-import.mts
- AGENTS.md
- Critique
- ownedPaths
- [2.50.2] - 2026-11-23
- [2.56.0] - 2026-11-25
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- orca-start.mts
- [2.37.0] - 2026-10-20
- [2.59.1] - 2026-11-26
- Collector robustness: retained implementation history
- Shipped: connected-process-graph
- .claude/agents/test-coverage-checker.md
- Bundle Sync
- Pitch: {slug}
- [2.59.2] - 2026-11-26
- [2.8.2] - 2026-09-26
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- Source-review supplement: toon-machine-data
- .claude/skills/setup-validator/SKILL.md
- Event contract
- Instance-managed skills
- [2.64.1] - 2026-11-29
- .project/context/README.md
- [2.73.0] - 2026-12-08
- [2.8.6] - 2026-09-28
- Scopes
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- [2.30.1] - 2026-10-17
- [2.32.0] - 2026-10-19
- [2.8.4] - 2026-09-26
- Phase 0: Shape
- Source-review supplement: state-report-redesign
- [2.0.1] - 2026-09-23
- [2.34.0] - 2026-10-19
- [2.71.0] - 2026-12-08
- [2.15.1] - 2026-10-08
- [2.46.0] - 2026-10-22
- [2.11.1] - 2026-10-08
- [2.18.0] - 2026-10-08
- knowledge
- [2.0.0] - 2026-09-23
- [2.48.0] - 2026-10-22
- [2.31.6] - 2026-10-19
- [2.21.0] - 2026-10-09
- [2.36.0] - 2026-10-20
- [2.13.0] - 2026-10-08
- [2.40.0] - 2026-10-21
- [2.42.0] - 2026-10-22
- [2.50.3] - 2026-11-23
- [2.8.5] - 2026-09-26
- isSupportedVersion
- Pitch: 11-state-multi-page
- [2.20.0] - 2026-10-08
- Changelog
- [2.20.1] - 2026-10-08
- [2.6.0] - 2026-09-25
- [2.53.0] - 2026-11-24
- [2.58.1] - 2026-11-26
- [2.62.0] - 2026-11-28
- [2.31.0] - 2026-10-17
- .project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md
- [2.1.0] - 2026-09-23
- [2.68.0] - 2026-12-08
- [1.1.1] - 2026-09-23
- [2.72.0] - 2026-12-08
- [2.31.3] - 2026-10-18
- [2.29.0] - 2026-10-17
- [2.54.0] - 2026-11-24
- [2.8.1] - 2026-09-25
- [2.37.1] - 2026-10-20
- [2.48.1] - 2026-10-22
- Source-review supplement: agent-model-sweep
- .project/records/shipped/_template.md
- [2.30.0] - 2026-10-17
- [2.50.1] - 2026-10-23
- [2.58.0] - 2026-11-26
- [2.3.0] - 2026-09-24
- Hill chart: {slug}
- [2.31.2] - 2026-10-18
- [2.60.0] - 2026-11-27
- [2.45.1] - 2026-10-22
- [2.11.0] - 2026-10-08
- [2.52.0] - 2026-11-23
- [2.32.1] - 2026-10-19
- [2.38.0] - 2026-10-21
- [1.2.1] - 2026-09-23
- [2.66.0] - 2026-12-08
- [2.63.0] - 2026-11-28
- [2.2.0] - 2026-09-23
- [2.52.1] - 2026-11-24
- [2.77.0] - 2026-12-10
- [2.78.0] - 2026-12-10
- [2.47.1] - 2026-10-22
- [2.8.0] - 2026-09-25
- [2.12.0] - 2026-10-08
- [2.25.0] - 2026-10-16
- [2.15.0] - 2026-10-08
- [2.14.1] - 2026-10-08
- [2.18.1] - 2026-10-08
- [2.16.1] - 2026-10-08
- [2.10.0] - 2026-10-07
- [2.22.5] - 2026-10-09
- [2.9.1] - 2026-10-07
- [2.59.0] - 2026-11-26
- [2.64.0] - 2026-11-28
- [2.22.0] - 2026-10-09
- [2.75.0] - 2026-12-10
- [2.27.0] - 2026-10-16
- [2.33.0] - 2026-10-19
- Audit
- [2.35.1] - 2026-10-20
- [2.49.0] - 2026-10-23
- [2.55.0] - 2026-11-25
- [2.67.0] - 2026-12-08
- usage-log.md
- [2.76.0] - 2026-12-10
- [2.61.0] - 2026-11-28
- [2.69.0] - 2026-12-08
- [2.31.4] - 2026-10-18
- [2.70.0] - 2026-12-08
- [2.74.0] - 2026-12-09
- [2.73.1] - 2026-12-09
- [2.9.0] - 2026-10-07
- [2.14.0] - 2026-10-08
- .claude/skills/checkpoint/SKILL.md
- toon-machine-data
- [2.43.0] - 2026-10-22
- [2.50.0] - 2026-10-23
- [2.65.0] - 2026-11-30
- Hill chart: {slug}
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- [2.22.3] - 2026-10-09
- [2.19.1] - 2026-10-08
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 191 edges
2. `Changelog` - 133 edges
3. `createTestDeps()` - 125 edges
4. `createNodeDeps()` - 120 edges
5. `Followups` - 107 edges
6. `tempFixture()` - 99 edges
7. `main()` - 83 edges
8. `createPitchCompress()` - 70 edges
9. `spawnSync()` - 60 edges
10. `FsDeps` - 58 edges

## Surprising Connections (you probably didn't know these)
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts
- `P2d-S2 implementation and test strategy (2026-10-22)` --references--> `legacyInventory()`  [INFERRED]
  .project/records/consolidation/plan.md → ai-framework/scripts/consolidation-migrate.mts
- `Positions` --references--> `receiptFor()`  [INFERRED]
  .project/pitches/11-state-multi-page/hill.md → ai-framework/scripts/facts-gather.mts
- `Scopes` --references--> `receiptFor()`  [INFERRED]
  .project/pitches/11-state-multi-page/SHIPPED-A.md → ai-framework/scripts/facts-gather.mts
- `What Archify already gives us (pinned v3.3.0, installed) and what this pitch uses that is new` --references--> `workflow()`  [INFERRED]
  .project/pitches/11-state-multi-page/pitch.md → ai-framework/scripts/facts-gather.mts

## Import Cycles
- None detected.

## Communities (448 total, 134 thin omitted)

### Community 0 - "node.mts"
Cohesion: 0.05
Nodes (29): Event, here, PluginRun, pluginUrl, testDeps, ToolHook, V1Hooks, V1Plugin (+21 more)

### Community 1 - "mcp.mts"
Cohesion: 0.06
Nodes (57): ACCESS_HOME_LABELS, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, addVendorFindings(), areUnchanged(), buildMigration(), CheckOptions (+49 more)

### Community 2 - "index.md"
Cohesion: 0.02
Nodes (118): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Consequences, Decision (+110 more)

### Community 3 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.09
Nodes (25): Consequences, Context, Decision, Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand, References, Summary, Pattern: Dual-hash tracking for content that gets transformed after fetch, Related Patterns (+17 more)

### Community 4 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.02
Nodes (95): Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), Limits and followups (2.73.0), No-gos that held, Owner decisions at the plan gate, Summary, Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary (+87 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (74): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+66 more)

### Community 6 - "orca-dispatch.mts"
Cohesion: 0.04
Nodes (97): homeLabel(), eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer() (+89 more)

### Community 7 - "flow-report.test.mts"
Cohesion: 0.11
Nodes (23): apply(), bytes(), FsOverrides, full(), generations(), group(), NAMES, outsideDir() (+15 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.06
Nodes (58): LEDGER_V2, LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, archive(), ArchiveOptions, ArchiveResult, CliOptions (+50 more)

### Community 10 - "main"
Cohesion: 0.14
Nodes (50): inspectWorkflowEnv(), context(), readVerifiedReceipt(), main(), absolute(), checkAgent(), checkCavemanState(), checkClaudeCaptureWiring() (+42 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.08
Nodes (40): allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, CHART_DATA, chartRows() (+32 more)

### Community 12 - "mcp-connect.mts"
Cohesion: 0.10
Nodes (31): ACCESS_PATH, AccessResult, AccessWrite, buildCheck(), CLAUDE_PROBE_WARNING, collectStrings(), connectExitCode(), connectMain() (+23 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.10
Nodes (41): assertPinned(), buildModel(), DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory(), entry() (+33 more)

### Community 14 - "mcp-registry.mts"
Cohesion: 0.06
Nodes (58): argumentsBlock(), cleanText(), CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, Doc, ENV_NAME (+50 more)

### Community 15 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.06
Nodes (33): Consistency, Control & Freedom, Efficiency, Error Handling, H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom (+25 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "token-tool.mts"
Cohesion: 0.06
Nodes (66): assertCcusageArgv(), breakdowns(), buildCcusageArgs(), bundleFile(), ccusageEnv(), checkDestination(), codexModels(), Count (+58 more)

### Community 18 - "Context Management"
Cohesion: 0.05
Nodes (34): resume, 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority (+26 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (30): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+22 more)

### Community 20 - "mcp-remove.mts"
Cohesion: 0.09
Nodes (34): JsonRemoveTarget, RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused() (+26 more)

### Community 21 - ".cursor/agents/architect.md"
Cohesion: 0.07
Nodes (27): 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security, 4. Trade-Off Analysis (+19 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.06
Nodes (33): 2026-10-08 — correction to the S0 entry, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above), 2026-10-08 — stale `.state-stage` blocks --apply, Acknowledged → log.md, Acknowledged → log.md / followups, Acknowledged → log.md / followups, Audit cycle 1 (+25 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.05
Nodes (74): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+66 more)

### Community 24 - "token-usage-report.mts"
Cohesion: 0.10
Nodes (36): archifyCommands(), formatTokens(), usd(), Cost, MESSAGES, RunOptions, UsageRow, Vendor (+28 more)

### Community 25 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.03
Nodes (68): Consequences, Context, Decision, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: `/shape-lite` is a compressed variant of `/shape` that escalates mechanically (+60 more)

### Community 26 - "graphify.mts"
Cohesion: 0.06
Nodes (40): DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), FrontmatterValue, GITIGNORE_BLOCK, Graph, GRAPH_FILE, GraphEdge (+32 more)

### Community 27 - "_followups.md"
Cohesion: 0.03
Nodes (57): State, Reports, Structure, Consequences, Decision, Decision: how Orca starts automatically on workflow phases, Summary, Alternatives rejected (+49 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 29 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 30 - ".project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md"
Cohesion: 0.05
Nodes (42): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Decision, Decision: workflow checks treat the checked project as data (+34 more)

### Community 31 - "validUsage"
Cohesion: 0.28
Nodes (22): count(), date(), keysAre(), normalizeEvent(), object(), scopeKey(), storedName(), storedPitch() (+14 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.08
Nodes (43): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+35 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (23): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+15 more)

### Community 35 - "mcp-json-entry.mts"
Cohesion: 0.18
Nodes (24): addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonAddResult, JsonRemoveResult (+16 more)

### Community 36 - "workflow-doctor.mts"
Cohesion: 0.13
Nodes (23): isBundleSetup(), hasRawHook(), hooksDir(), buildList(), expectedVendors(), hasOnlyKeys(), isAccessCheckedAt(), isAccessHomes() (+15 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-state.mts"
Cohesion: 0.06
Nodes (68): activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode(), blankPhaseNode() (+60 more)

### Community 39 - "orca-reconcile.test.mts"
Cohesion: 0.05
Nodes (42): ADMIT_BUDGET_MS, admitDiff(), AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder, EntryKind (+34 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (32): buildSnapshot(), byteLength(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot, diffContract() (+24 more)

### Community 41 - "graphify.test.mts"
Cohesion: 0.11
Nodes (19): buildGraph(), extractTitle(), extractWikiLinks(), parseFrontmatter(), RAW_HOOK_END, RAW_HOOK_START, BASE_GRAPH, cleanTree() (+11 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.13
Nodes (22): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+14 more)

### Community 43 - "loadConfig"
Cohesion: 0.09
Nodes (38): inspectExisting(), unsupportedVersion(), applyInstall(), writeLedger(), holdConfigLock(), inspectConfig(), inspectPath(), loadConfig() (+30 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "session-ledger.mts"
Cohesion: 0.19
Nodes (22): appendLedgerRow(), exact(), isVendor(), lastContext(), LEDGER_FILE, LEDGER_MAX_BYTES, LedgerEvent, LedgerRow (+14 more)

### Community 46 - "config.test.mts"
Cohesion: 0.09
Nodes (19): REGISTRY_NAME, errorCodes, MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE, MCP_SERVER_ID, MCP_SOURCE (+11 more)

### Community 47 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.06
Nodes (56): How to improve this flow, buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor(), headerVariable() (+48 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (100): main(), McpDataRefusal, mergedAccessData(), RemoveCode, RemoveStatus, renderMigration(), APPLY_FIX_LINES, applyExitCode() (+92 more)

### Community 50 - "archify-draft.test.mts"
Cohesion: 0.11
Nodes (25): ArchifyDraftError, ChainLink, codeOf(), count(), countBy(), createExclusive(), MarkerState, publishMarker() (+17 more)

### Community 51 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 52 - "/impact — Impact Analysis"
Cohesion: 0.11
Nodes (15): impact, 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate (+7 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.08
Nodes (40): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+32 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.05
Nodes (70): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+62 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (71): Agg, Bounds, cells(), child(), cmp(), count(), entries(), exactPhase() (+63 more)

### Community 56 - "Entity: Orca Policy loader (`.project/orchestration.json`)"
Cohesion: 0.17
Nodes (11): Dependencies, Entity: Orca Policy loader (`.project/orchestration.json`), Interactions, Key APIs, Location, Notes, Responsibilities, Summary (+3 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (66): Failure mode this prevents, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare() (+58 more)

### Community 58 - "workflow-metrics-state.test.mts"
Cohesion: 0.08
Nodes (33): usageState(), blankState(), migrateV1Text(), name(), SCHEMA_VERSION, apply(), at(), capture() (+25 more)

### Community 59 - "bundle-sync.test.mts"
Cohesion: 0.12
Nodes (27): ADD_SKILL, applyWith(), assertSyncRefuses(), commit(), __dirname, exists(), fixture(), git() (+19 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.07
Nodes (29): mode(), Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence, Compaction record: orca-vendor-foundation (+21 more)

### Community 62 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.03
Nodes (80): Consequences, Context, Decision, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Consequences, Decision (+72 more)

### Community 63 - "skill-defaults.test.mts"
Cohesion: 0.05
Nodes (47): Bundle default skills, Caveman mode, Coverage: every skill and every agent, CatalogEntry, catalogJson, cli(), CliOptions, defaultDeps() (+39 more)

### Community 64 - "skill-source.mts"
Cohesion: 0.14
Nodes (20): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+12 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "Codex Orca coordinator parity: retained source evidence"
Cohesion: 0.20
Nodes (10): Audit method and attribution, Codex Orca coordinator parity: retained source evidence, Coverage and guard lessons, Findings and dispositions, Historical discrepancies and durable drift, Host and bootstrap limits, Knowledge and followups, Per-review evidence limits (+2 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.13
Nodes (15): Always, Cascade Pipeline, Conditional Phases, Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy (+7 more)

### Community 69 - "orca-run.test.mts"
Cohesion: 0.07
Nodes (23): fake(), Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, Harness (+15 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.08
Nodes (38): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+30 more)

### Community 71 - "legacy-upgrade.test.mts"
Cohesion: 0.14
Nodes (16): MAX_LEGACY_SCAN_BYTES, MAX_RECEIPT_BYTES, applyDeps, approvalOptions, approvedFixture(), base, driftFixture(), fixture (+8 more)

### Community 72 - "facts-gather.mts"
Cohesion: 0.09
Nodes (28): Pages (pitch `11-state-multi-page`), Depth, Facts, INERT, Limits, REPORT_DIRECTORY, STATUSES, AGENT_PHASES (+20 more)

### Community 73 - "token-tool.test.mts"
Cohesion: 0.08
Nodes (27): LedgerSpan, CONFIG_PATH, encodeClaudeProjectPath(), MAX_OUTPUT_BYTES, OTHER_MODEL, archifyBin, base, claudeFor() (+19 more)

### Community 74 - "state-star-map.test.mts"
Cohesion: 0.13
Nodes (26): ARCHIFY_BIN, archifyInstalled(), apply(), HEAP, main(), MARKER_TEXT, OWNER_MARKER, PAGE_BYTES (+18 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.06
Nodes (31): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+23 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - "fail"
Cohesion: 0.29
Nodes (10): fail(), parseCells(), parseData(), parseScalar(), Reader, readHeader(), readKey(), readQuoted() (+2 more)

### Community 78 - ".project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md"
Cohesion: 0.04
Nodes (51): Alternatives Considered, Consequences, Context, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status (+43 more)

### Community 79 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (20): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+12 more)

### Community 81 - "skill-vendors.test.mts"
Cohesion: 0.05
Nodes (43): projectIgnoreRules(), Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults, defaultsJson (+35 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.06
Nodes (53): access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal(), assigned(), attemptOf(), base() (+45 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "semver-range.mts"
Cohesion: 0.07
Nodes (43): Choose the script runtime, Configuration, Model configuration, Orca mode (multi-agent), bump(), Comparator, compareVersions(), desugar() (+35 more)

### Community 85 - "createFactsGather"
Cohesion: 0.25
Nodes (21): createFactsGather(), buildPages(), clean(), cli(), explainer(), gather(), label(), pitches() (+13 more)

### Community 86 - ".project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md"
Cohesion: 0.06
Nodes (32): Decision: shared compaction recovery context and trusted directories, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits, Summary (+24 more)

### Community 87 - "skill-sync.mts"
Cohesion: 0.13
Nodes (18): CONFIG_NAMES, { context, digest, json, snapshot, readRegistry, transact, resolveFile }, defaultDeps(), discoverFormatter(), { discoverVendors, adapters }, formatFiles(), FormatResult, Formatter (+10 more)

### Community 88 - "test-helpers.mts"
Cohesion: 0.04
Nodes (78): blocked(), blockedText(), deps, fixture(), run(), PHASES, prompt(), repo (+70 more)

### Community 89 - "skill-registry.mts"
Cohesion: 0.09
Nodes (35): acquire(), cleanup(), codeOf(), Created, defaultDeps(), fromBase64(), Journal, json() (+27 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.14
Nodes (32): bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf(), consolidationResults(), CursorReport (+24 more)

### Community 92 - ".claude/skills/ship-pitch/SKILL.md"
Cohesion: 0.11
Nodes (15): Ship pitch, Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use (+7 more)

### Community 93 - ".project/knowledge/decisions/effective-sync-bases-and-bounded-font-discovery.md"
Cohesion: 0.05
Nodes (39): Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix (+31 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.08
Nodes (35): bunProbe, CaptureGroup, captureMiswirings, captureSettings(), captureWiring(), Check, checks(), contractCheck() (+27 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.10
Nodes (20): Acknowledged (log.md), Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch) (+12 more)

### Community 96 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 97 - "mcp.test.mts"
Cohesion: 0.05
Nodes (39): Fake, AccessFileData, CheckReportPrinted, ConnectReport, base, ConnectRun, mcpToon(), noChild() (+31 more)

### Community 98 - "config.mts"
Cohesion: 0.06
Nodes (58): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, errorCode(), expectBoolean() (+50 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.08
Nodes (37): overlayWorkflow(), accountFiles(), bodyHashOf(), checkEntry(), CLASSES, destinationRefusal(), Disposition, DISPOSITIONS (+29 more)

### Community 100 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 101 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 102 - "upgrade.test.mts"
Cohesion: 0.18
Nodes (16): assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig(), nodeExecutable, oldProject() (+8 more)

### Community 103 - "Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine"
Cohesion: 0.04
Nodes (44): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Red Flags to Check (+36 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.07
Nodes (24): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+16 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "MCP servers: server list and access contract"
Cohesion: 0.08
Nodes (32): claude(), Access data: `.project/mcp/access.json`, `check`: probes, Fix table, `list --json`, MCP servers: server list and access contract, `migrate` from the 09a registry, Names only (+24 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.07
Nodes (59): defaultDeps(), dispatchWithRetries(), finishCoordinatorAttempt(), report(), bad(), checkCatalog(), CliError, collectInput() (+51 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - "installed-upgrade.test.mts"
Cohesion: 0.18
Nodes (18): `connect` (09b track B2), baseline(), command(), deps, durableHashes(), exists(), flags, git() (+10 more)

### Community 111 - "mcp-vendors.mts"
Cohesion: 0.05
Nodes (79): absentWithLegacy(), runCli(), advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig (+71 more)

### Community 112 - "pitch-compress.test.mts"
Cohesion: 0.20
Nodes (13): overlayKnowledge(), renderIndex(), MAX_HELPS_LENGTH, fixture(), groupedMapping(), groupedPitch(), groupOf(), keep() (+5 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.06
Nodes (44): Pitch Compress, DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveRefs(), DeriveResult, extractPathMentions() (+36 more)

### Community 114 - "orca-launch-gate.test.mts"
Cohesion: 0.12
Nodes (18): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+10 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.17
Nodes (12): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+4 more)

### Community 116 - "runDirect"
Cohesion: 0.14
Nodes (21): evaluateLaunch(), isWorkerContext(), lookupWorker(), runDirect(), From archify-replaces-state (2026-11-23), orca-auto-start-all-phases leftovers (audit cycles 1-2, 2026-10-08), orca-engines-range leftovers, unified-toon-config leftovers (2026-10-16) (+13 more)

### Community 117 - "Pattern: When aggregates can be undone, store where each record was counted, and never clamp"
Cohesion: 0.04
Nodes (58): ccusage report, Token Consumption, Upgrading from the old collector, Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary, Consequences (+50 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "Source-review supplement: orca-role-pools"
Cohesion: 0.10
Nodes (22): Built, convertV2(), ConfigModel, Critique findings, Follow-ups and historical limits, Historical contradictions, Incidents, Knowledge and lessons (+14 more)

### Community 121 - "project-state.mts"
Cohesion: 0.07
Nodes (51): capabilityMutant(), mutant(), BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES (+43 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.11
Nodes (16): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility, Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit (+8 more)

### Community 125 - "browser-runtime.test.mts"
Cohesion: 0.07
Nodes (35): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+27 more)

### Community 126 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.13
Nodes (13): Historical assurance and limitations, Review and commit provenance, Scope and build decisions, Source-review supplement: orca-vendor-reconcile, Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.06
Nodes (60): settleWithoutEvidence(), authorizedPathsOverlap(), canonical(), ClaimResult, COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger(), acquireIntegration() (+52 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "mcp-json-entry.test.mts"
Cohesion: 0.09
Nodes (26): directory(), state(), NEW_FILE_MODE, ADDED, base, CURSOR, CURSOR_USER, duringWrite() (+18 more)

### Community 130 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.05
Nodes (39): Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References, Summary, Why not the alternatives, Decision: setup detects the project state and asks when it cannot be sure, Limits (+31 more)

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.12
Nodes (30): asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource, CLI_BY_MANAGER, diffSanity() (+22 more)

### Community 134 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 135 - "AI Workflow"
Cohesion: 0.15
Nodes (13): AI Workflow, Configuration, Contributing, Documentation, Features, How it works, License, Project layout (+5 more)

### Community 136 - "config-migrate.test.mts"
Cohesion: 0.09
Nodes (15): BACKUP_DIR, STATE_FILE, after(), deps, LEGACY, MCP_TOON, POLICY, project() (+7 more)

### Community 137 - "Phase 5: Cooldown"
Cohesion: 0.14
Nodes (14): 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order), Adaptive frequency (+6 more)

### Community 138 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 139 - "toon-data.mts"
Cohesion: 0.18
Nodes (18): DATA_GRAMMAR_VERSION, DataError, DataProblem, encodeArray(), encodeObject(), EncodeOutcome, FORBIDDEN_DATA_KEYS, hasLoneSurrogate() (+10 more)

### Community 140 - "data-file.mts"
Cohesion: 0.14
Nodes (26): What to do, candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult (+18 more)

### Community 141 - "add-skill.test.mts"
Cohesion: 0.22
Nodes (12): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here (+4 more)

### Community 142 - "connected-memory-consolidation"
Cohesion: 0.03
Nodes (63): Consequences, Context, Decision, Decision: accept reviewed destination drift by binding both versions, Consequences, Decision, Decision: how `/pitch-compress` decides a deletion is safe, References (+55 more)

### Community 143 - "hooks"
Cohesion: 0.15
Nodes (12): _comment, hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart (+4 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.07
Nodes (40): OpenCode agent id, request ids and releasing workers, boundedInteger(), cli(), Coordinator, defaultDeps(), errorCode(), hasKeys(), inspectPath() (+32 more)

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

### Community 149 - "FsDeps"
Cohesion: 0.03
Nodes (57): project(), tmpdir(), Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline (+49 more)

### Community 150 - "facts-deploy.mts"
Cohesion: 0.13
Nodes (23): CiFacts, DEPLOY_LIMITS, DeployFacts, DeployFs, deployPage(), DeployPlatform, DeployService, fit() (+15 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "pitch-archive.test.mts"
Cohesion: 0.33
Nodes (11): commitFixtureLedger(), editLedger(), fixture(), keepV2(), placeLedger(), read(), seedShippedPitch(), testDeps (+3 more)

### Community 155 - "/setup — Project Setup & Context Generation"
Cohesion: 0.10
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 156 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 157 - "migrate.mts"
Cohesion: 0.22
Nodes (18): ConfigMigration, addMissingHooks(), Change, EntryMigration, FILES, groupScripts(), isRecord(), migrateHooks() (+10 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "facts-project.mts"
Cohesion: 0.10
Nodes (43): Project depth (pitch `state-project-depth`), Fact, Status, createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces() (+35 more)

### Community 160 - "consolidation-migrate.mts"
Cohesion: 0.07
Nodes (49): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES (+41 more)

### Community 161 - "spawnSync"
Cohesion: 0.06
Nodes (30): stopped(), fixture(), run(), flags, repo, script, testDeps, tmpdir() (+22 more)

### Community 162 - ".project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md"
Cohesion: 0.05
Nodes (34): Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run, Limits (kept), Summary, Consequences, Context, Decision, Decision: what the review bench protects against (+26 more)

### Community 163 - "orca-apply.mts"
Cohesion: 0.08
Nodes (42): Existing, Prior, Pinned, PinnedDirectory, AdmittedEntry, AdmittedWorker, applyAdmitted(), ApplyResult (+34 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "Hill chart: 11-state-multi-page (Track A)"
Cohesion: 0.33
Nodes (5): Hill chart: 11-state-multi-page (Track A), Hill positions reference, Positions, Stuck-uphill watch, Track B positions

### Community 167 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 168 - "legacy-upgrades/portable-skill-installation.md"
Cohesion: 0.10
Nodes (15): Add Skill, files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle (+7 more)

### Community 169 - "createNodeDeps"
Cohesion: 0.07
Nodes (35): commandOf(), defaultDeps(), freeOpencodePort(), FreeOptions, FreeResult, FreeStatus, isServe(), Listener (+27 more)

### Community 170 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 171 - "Phase 2: Build"
Cohesion: 0.11
Nodes (18): markUnknownLiveness(), Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Optional Orca coordination (+10 more)

### Community 172 - "add-skill.mts"
Cohesion: 0.11
Nodes (24): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+16 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "orca-launch-gate.mts"
Cohesion: 0.10
Nodes (27): BriefResult, buildWorkerEnv(), CONTROL, defaultDeps(), Env, InstalledAgentsOptions, Json, LaunchDecision (+19 more)

### Community 176 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.20
Nodes (10): slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Live harness and matrix, Scope and contract, Source-review supplement: state-ai-authoring (+2 more)

### Community 177 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 178 - ".claude/skills/shape-lite/SKILL.md"
Cohesion: 0.07
Nodes (21): shape-lite, Constraints, Inputs (provided by dispatcher), Output structure, Process, Arguments, Guardrails, Shape Lite (+13 more)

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

### Community 183 - ".claude/agents/architect.md"
Cohesion: 0.07
Nodes (27): 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security, 4. Trade-Off Analysis (+19 more)

### Community 184 - "/search — Search Project Knowledge"
Cohesion: 0.08
Nodes (21): search, 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default) (+13 more)

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 186 - "Pattern: a source scanner fails closed on whatever it cannot read"
Cohesion: 0.06
Nodes (32): Consequences, Decision, Decision: how the runtime boundary is validated, Summary, Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs (+24 more)

### Community 187 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (12): SqlFile, BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel() (+4 more)

### Community 188 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 190 - "Source-review supplement: state-deep-evidence"
Cohesion: 0.12
Nodes (16): Audit and owner decisions, Audit chronology, Build log highlights, Critique rulings, Design decisions, Historical contradictions, Incidents, Knowledge and followups (+8 more)

### Community 191 - "reconcile"
Cohesion: 0.23
Nodes (5): checkCollisions(), reconcile(), reconcileEntry(), RegistryApi, VendorsApi

### Community 192 - ".claude/agents/build-error-resolver.md"
Cohesion: 0.06
Nodes (25): test-strategy, 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T (+17 more)

### Community 193 - "AGENTS.md"
Cohesion: 0.13
Nodes (13): Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+5 more)

### Community 194 - "workflow-metrics-report.test.mts"
Cohesion: 0.19
Nodes (10): Draft, DraftBlock, draftOf(), factOf(), fixture(), nativeAt(), rowsOf(), scenario() (+2 more)

### Community 195 - "legacy-upgrade.mts"
Cohesion: 0.18
Nodes (29): projectNames(), readProjectBytes(), readProjectText(), deriveOutcomeRefs(), destinationPath(), apply(), ApplyOptions, approvedSources() (+21 more)

### Community 196 - "makeSync"
Cohesion: 0.15
Nodes (37): argValue(), classify(), codeOf(), commandFailure(), main(), makeSync(), applyEntry(), archifyPinStep() (+29 more)

### Community 197 - "skill-compress-guard.test.mts"
Cohesion: 0.21
Nodes (8): canCompress(), CompressVerdict, defaultDeps(), PROTECTED_DIRS, pythonAvailable(), resolveReal(), testDeps, Examples in Codebase

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.22
Nodes (9): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+1 more)

### Community 200 - "stuck-uphill-detector.mts"
Cohesion: 0.30
Nodes (13): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+5 more)

### Community 201 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 202 - "sync"
Cohesion: 0.08
Nodes (29): Beyond the core pipeline, The pipeline, Entry fingerprints, `install`, Official MCP registry: `find`, `inspect`, `install` (09b track B1), Ownership ledger: `.project/mcp/managed.json`, Removal journal: `.project/mcp/journal.json`, `sync --apply --plan <digest>` (09b track A2b) (+21 more)

### Community 203 - "validate.test.mts"
Cohesion: 0.08
Nodes (23): ADAPTERS, boundaryFindings(), files, root, SKIP, sources, testDeps, tmpdir() (+15 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 206 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 207 - "standalone"
Cohesion: 0.25
Nodes (8): standalone(), Process relations in the graph, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives, P1-S4 — Graphify integration, 6. Acceptance scenarios

### Community 208 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 209 - "types.mts"
Cohesion: 0.05
Nodes (55): discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs(), select() (+47 more)

### Community 210 - ".cursor/agents/planner.md"
Cohesion: 0.15
Nodes (12): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Red Flags to Check (+4 more)

### Community 211 - "toon-convert.test.mts"
Cohesion: 0.18
Nodes (15): dataEquals(), Conversion, convertOne(), formatMeasure(), main(), measure, deps, project() (+7 more)

### Community 212 - "consolidation"
Cohesion: 0.20
Nodes (10): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), Next steps (what a sync cannot do for the project), Step 1 — Dry run (+2 more)

### Community 213 - "orca-start-codex-hook.mts"
Cohesion: 0.23
Nodes (12): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+4 more)

### Community 214 - "Project Kickoff"
Cohesion: 0.15
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 215 - "docs-links.mts"
Cohesion: 0.33
Nodes (9): anchorsOf(), BrokenLink, checkLinks(), defaultDeps(), LinkReport, linksOf(), main(), slug() (+1 more)

### Community 216 - "State report"
Cohesion: 0.20
Nodes (10): Facts contract (`schemaVersion: 1`), Failure modes, How it is run here, Ownership and reset, Pinned Archify, Related, Run it, State report (+2 more)

### Community 217 - "Source-review supplement: instruction-compression"
Cohesion: 0.13
Nodes (15): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+7 more)

### Community 218 - "skill-sync.test.mts"
Cohesion: 0.24
Nodes (9): captureDeps(), { context, snapshot }, fixture(), git(), here, installFakePrettier(), sourceRepo(), testDeps (+1 more)

### Community 219 - "Steps"
Cohesion: 0.06
Nodes (27): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+19 more)

### Community 220 - "bundle-sync.mts"
Cohesion: 0.11
Nodes (17): BaseLookup, colors, Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES, Manifest, NextStep (+9 more)

### Community 221 - "OpenCode + Orca Handoff"
Cohesion: 0.12
Nodes (14): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+6 more)

### Community 222 - "Plan: 11-state-multi-page (Track A)"
Cohesion: 0.09
Nodes (21): Dispatch plan, Exit criteria per scope (machine-checkable), Exit criteria per scope (machine-checkable, ≥1 per scope), Facts found at /plan that shape the scopes, Later tracks (own plans, after Track A ships), Living-spec deviations log, Page set and file names (all in `.project/reports/`), Parallel dispatch plan (+13 more)

### Community 223 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 224 - "Pitch Compress"
Cohesion: 0.14
Nodes (14): decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md (+6 more)

### Community 225 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "stack.md"
Cohesion: 0.06
Nodes (24): ui-design, AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages (+16 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.13
Nodes (15): partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record, P2a-S3 — Decision `status` / `supersedes` (+7 more)

### Community 229 - "workflow-contracts.test.mts"
Cohesion: 0.25
Nodes (7): auditRequirements(), buildRequirements(), { fs, path }, kickoffHeadings(), kickoffSection(), read(), ROOT

### Community 230 - ".project/knowledge/decisions/judge-knowledge-search-changes-on-blind-tasks-not-citations.md"
Cohesion: 0.09
Nodes (20): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+12 more)

### Community 232 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 233 - ".claude/skills/setup/SKILL.md"
Cohesion: 0.09
Nodes (16): setup, Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status (+8 more)

### Community 234 - "/search — Search Project Knowledge"
Cohesion: 0.10
Nodes (20): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Date filter (`since:`) (+12 more)

### Community 235 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 236 - ".claude/skills/cooldown/SKILL.md"
Cohesion: 0.11
Nodes (13): Cooldown, Activities (in order), Cooldown, Output, Per-item approval, Transition, When to use, Activities (in order) (+5 more)

### Community 237 - "encodeData"
Cohesion: 0.25
Nodes (8): toon(), DATA_HEADER, dataErrorCodes, encodeData(), MAX_DATA_DEPTH, Box, refusedCode(), roundTrip()

### Community 238 - ".project/knowledge/patterns/prove-ownership-by-shipped-content-before-removing-a-renamed-file.md"
Cohesion: 0.09
Nodes (21): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Fix and rule, Issue: a host added a built-in `/ship`, and the workflow's command of the same name stopped loading, Symptom, Issue: a one-line edit to a shipped template or skill broke eight tests (+13 more)

### Community 239 - "Status"
Cohesion: 0.25
Nodes (8): Active pitches, /cooldown due now (29 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped), Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 240 - ".claude/skills/workflow-doctor/SKILL.md"
Cohesion: 0.29
Nodes (3): Workflow Doctor, Workflow Doctor, Workflow Doctor

### Community 241 - ".claude/skills/project-kickoff/SKILL.md"
Cohesion: 0.05
Nodes (33): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records, Core Capabilities (+25 more)

### Community 242 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 244 - "RuntimeDeps"
Cohesion: 0.06
Nodes (42): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+34 more)

### Community 245 - "Phase 1: Plan"
Cohesion: 0.04
Nodes (40): Plan, 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order) (+32 more)

### Community 246 - "workflow-capture.mts"
Cohesion: 0.05
Nodes (65): Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent, CaptureResolver (+57 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (68): AcceptedGap, assertPlainPath(), buildLedger(), checkDestination(), classify(), CliOptions, codeOf(), commitLedger() (+60 more)

### Community 248 - "Workflow variants"
Cohesion: 0.33
Nodes (6): Big-batch feature (full pipeline), Bug fix, Hotfix, Lite shape (small task or user rejection), Small-batch feature (light pipeline, fewer gates), Workflow variants

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.18
Nodes (11): Adaptive confirmation gate, AI-Assisted Development Workflow, Confirmation gate philosophy, Hill chart, Multi-pitch parallel work (first-class), Phase details, Pipeline, Pitch folder layout (+3 more)

### Community 251 - "metrics-lock.test.mts"
Cohesion: 0.11
Nodes (26): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+18 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "orca-preflight.mts"
Cohesion: 0.07
Nodes (38): Probe child process policy, refusal(), absolutePathEntries(), byteLength(), CALL_TIMEOUT_MS, CALLS, cli(), Context (+30 more)

### Community 255 - "/fix — Bug-Fix Entry"
Cohesion: 0.33
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 256 - "flow-render.mts"
Cohesion: 0.10
Nodes (36): emptyCallout(), inert, inertProse(), TokenCell, Cellish, checked(), count(), explainer() (+28 more)

### Community 257 - "Knowledge Index"
Cohesion: 0.33
Nodes (6): Decisions (42 entries, 42 accepted, 0 superseded, 0 deprecated), Entities (2 entries), Issues (88 entries), Knowledge Index, Patterns (72 entries), Traversal

### Community 258 - "collect"
Cohesion: 0.40
Nodes (5): CLI, grader and live-smoke status, collect(), state report hardening leftovers (audit cycles 2-3 of state-multipage-report, 2026-10-08), Audit cycle 2, Rabbit holes

### Community 259 - "Shape"
Cohesion: 0.25
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 260 - "orca-vendors.md"
Cohesion: 0.06
Nodes (28): Audit, fix, switch, Audit, Execute, Optional Orca coordination, Parallel pitches, Steps (+20 more)

### Community 261 - "Done Work"
Cohesion: 0.06
Nodes (31): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+23 more)

### Community 262 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 263 - "/fix — Bug-Fix Entry"
Cohesion: 0.40
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 264 - "Decision: TOON subset grammar for `ai-workflow.toon`"
Cohesion: 0.40
Nodes (5): Decision: TOON subset grammar for `ai-workflow.toon`, Migration rule, Rejection modes, Spec version, Subset grammar

### Community 266 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 268 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 269 - "flow-report.mts"
Cohesion: 0.08
Nodes (49): REASONS, Format, ownsFormat(), renderFormats(), applyReport(), Chain, Collected, collectSources() (+41 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.14
Nodes (14): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+6 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.10
Nodes (19): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+11 more)

### Community 274 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.40
Nodes (5): Exit criteria per scope (machine-checkable, ≥1 per scope), S0 — Enable Orca policy, S1 — Snapshot: structure + base/project skills, S2 — Multipage render + staged atomic write, S3 — Docs, skill mirrors, changelog

### Community 275 - "Rule: workflow-only data that agents load starts as TOON"
Cohesion: 0.50
Nodes (4): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold)

### Community 279 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 280 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 281 - "Pitch Compress"
Cohesion: 0.17
Nodes (12): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+4 more)

### Community 282 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 283 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 284 - "orca-start.test.mts"
Cohesion: 0.12
Nodes (17): RunOptions, base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL, env, example, fail() (+9 more)

### Community 285 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 286 - ".claude/agents/code-reviewer.md"
Cohesion: 0.05
Nodes (27): Manage MCP, Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists (+19 more)

### Community 287 - "README.md"
Cohesion: 0.04
Nodes (52): Bundle Sync, Design notes, Managed-write safety and interrupted compaction, Set up, Copied bundle identity, File reads, Output and helpers, Setup Validator (+44 more)

### Community 288 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 289 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 291 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 292 - "Issue: `test.skip` is a follow-up, not a finish"
Cohesion: 0.07
Nodes (25): Examples in Codebase, Failure mode this prevents, Issue: `test.skip` is a follow-up, not a finish, Prevention, Related Entries, Summary, What happened, Evidence (+17 more)

### Community 294 - "ref_node_assert"
Cohesion: 0.05
Nodes (34): Holder, AGENTS_DIR, ALLOWED_PROFILES, BUNDLE_ROOT, testDeps, ALLOWED, BUNDLE_DIRS, deps (+26 more)

### Community 296 - "Audit cycles 1–2 — 11-state-multi-page (Track A)"
Cohesion: 0.29
Nodes (6): Audit cycles 1–2 — 11-state-multi-page (Track A), code-reviewer, cross-pitch-conflict-checker, Evidence, security-reviewer, test-coverage-checker

### Community 297 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.25
Nodes (8): Findings and owners, Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 307 - "entry-import.mts"
Cohesion: 0.24
Nodes (9): BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, outsideCode(), resolveClaudeEntry(), Symptom (+1 more)

### Community 308 - "AGENTS.md"
Cohesion: 0.14
Nodes (13): AGENTS.md, Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics (+5 more)

### Community 309 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 310 - "ownedPaths"
Cohesion: 0.67
Nodes (3): copyDoctorFixture(), ownedPaths(), From the 2.65.1 installed-project test fix (2026-11-30)

### Community 315 - "orca-start.mts"
Cohesion: 0.14
Nodes (23): engineRange, ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget, decideStart(), Env, hasNormalBypass() (+15 more)

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 319 - "Shipped: connected-process-graph"
Cohesion: 0.05
Nodes (41): Approval and closure, Approval and closure, Approval and closure, Approval and closure, Approval receipt (p1.approved.toon), Approval receipt (p2a.approved.toon), Approval receipt (p2c.approved.toon), Approval receipt (p2d.approved.toon) (+33 more)

### Community 320 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 321 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 322 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 325 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.06
Nodes (31): Evidence, Pattern: a grader reports executed and unexecuted cases separately, Summary, The Pattern, Evidence, Pattern: a thin CLI keeps every guard in the library, Summary, The Pattern (+23 more)

### Community 326 - "Source-review supplement: toon-machine-data"
Cohesion: 0.22
Nodes (9): Audit and review chronology, Build decisions and deviations, Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data (+1 more)

### Community 327 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 328 - "Event contract"
Cohesion: 0.22
Nodes (9): Bounds and failures, Event contract, Hook-to-event mapping (planned), Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics (+1 more)

### Community 329 - "Instance-managed skills"
Cohesion: 0.22
Nodes (9): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+1 more)

### Community 343 - "Phase 0: Shape"
Cohesion: 0.29
Nodes (7): Confirmation gate, Lite variant, Output, Phase 0: Shape, Purpose, Transition, Trigger

### Community 344 - "Source-review supplement: state-report-redesign"
Cohesion: 0.29
Nodes (7): Contract and docs, Historical contradictions, Limits and open items, Source-review supplement: state-report-redesign, Standing constraints, Verification history, What shipped

### Community 355 - "knowledge"
Cohesion: 0.07
Nodes (30): Knowledge Graph, code(), knowledge(), docs(), Step 5b: Build the Knowledge Graph, What this project uses, Step 5b: Build the Knowledge Graph, P2a-S4 — Outcome-record template + lint (+22 more)

### Community 369 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 370 - "Pitch: 11-state-multi-page"
Cohesion: 0.06
Nodes (33): preview(), State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the page drafts, Step 4 — Validate every page, then deliver, Step 5 — Report, What this skill never touches (+25 more)

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (31): [1.0.0] - 2026-09-23, [1.2.0] - 2026-09-23, [2.17.0] - 2026-10-08, [2.22.1] - 2026-10-09, [2.22.2] - 2026-10-09, [2.23.0] - 2026-10-16, [2.31.7] - 2026-10-19, [2.39.0] - 2026-10-21 (+23 more)

### Community 382 - ".project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md"
Cohesion: 0.06
Nodes (31): fs(), Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary, Symptoms (+23 more)

### Community 394 - "Source-review supplement: agent-model-sweep"
Cohesion: 0.15
Nodes (14): extractAgentProfile(), [2.28.0] - 2026-10-16, Changed, What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits, Historical contradictions (+6 more)

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 440 - "Audit"
Cohesion: 0.50
Nodes (3): Audit, Execute, Optional Orca coordination

### Community 468 - ".claude/skills/checkpoint/SKILL.md"
Cohesion: 0.22
Nodes (5): checkpoint, /checkpoint — Save Pitch Progress, Steps, /checkpoint — Save Pitch Progress, Steps

### Community 469 - "toon-machine-data"
Cohesion: 0.08
Nodes (24): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+16 more)

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

## Knowledge Gaps
- **4167 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4162 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4619 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **134 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `node.mts`, `mcp.mts`, `orca-dispatch.mts`, `flow-report.test.mts`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `mcp-connect.mts`, `config-migrate.mts`, `mcp-registry.mts`, `token-tool.mts`, `mcp-remove.mts`, `review-bench.mts`, `token-usage-report.mts`, `graphify.mts`, `workspace-report.mts`, `mcp-json-entry.mts`, `workflow-doctor.mts`, `workflow-metrics-state.mts`, `orca-reconcile.test.mts`, `orca-contract.mts`, `graphify.test.mts`, `session-ledger.mts`, `config.test.mts`, `mcp-install.mts`, `mcp-sync.mts`, `archify-draft.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `Entity: Orca Policy loader (`.project/orchestration.json`)`, `orca-eval-grader.mts`, `workflow-metrics-state.test.mts`, `skill-defaults.test.mts`, `skill-source.mts`, `orca-run.test.mts`, `graphify-relations.mts`, `legacy-upgrade.test.mts`, `facts-gather.mts`, `token-tool.test.mts`, `state-star-map.test.mts`, `skill-vendors.test.mts`, `orca-dispatch.test.mts`, `skill-sync.mts`, `test-helpers.mts`, `skill-registry.mts`, `setup-validator.mts`, `workflow-doctor.test.mts`, `mcp.test.mts`, `config.mts`, `MCP servers: server list and access contract`, `orca-run.mts`, `mcp-vendors.mts`, `outcome-record.mts`, `orca-launch-gate.test.mts`, `project-state.mts`, `browser-runtime.test.mts`, `orca-ledger.mts`, `mcp-json-entry.test.mts`, `pre-ship-verify.mts`, `config-migrate.test.mts`, `data-file.mts`, `add-skill.test.mts`, `orca-policy.mts`, `FsDeps`, `facts-project.test.mts`, `migrate.mts`, `facts-project.mts`, `consolidation-migrate.mts`, `spawnSync`, `orca-apply.mts`, `createNodeDeps`, `add-skill.mts`, `orca-launch-gate.mts`, `Source-review supplement: state-ai-authoring`, `Pattern: a source scanner fails closed on whatever it cannot read`, `workflow-metrics-report.test.mts`, `legacy-upgrade.mts`, `skill-compress-guard.test.mts`, `stuck-uphill-detector.mts`, `validate.test.mts`, `orca-apply.test.mts`, `types.mts`, `toon-convert.test.mts`, `orca-start-codex-hook.mts`, `docs-links.mts`, `skill-sync.test.mts`, `bundle-sync.mts`, `workflow-capture.mts`, `pitch-compress.mts`, `metrics-lock.test.mts`, `orca-preflight.mts`, `flow-report.mts`, `orca-start.test.mts`, `entry-import.mts`, `orca-start.mts`, `Event contract`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4167 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `node.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.047895500725689405 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `[2.19.1] - 2026-10-08`, `_followups.md`, `[1.1.0] - 2026-09-23`, `[2.16.0] - 2026-10-08`, `[2.16.2] - 2026-10-08`, `[2.26.0] - 2026-10-16`, `[2.24.0] - 2026-10-16`, `[2.19.0] - 2026-10-08`, `[2.22.4] - 2026-10-09`, `[2.47.0] - 2026-10-22`, `[2.31.1] - 2026-10-18`, `[2.35.0] - 2026-10-20`, `[2.31.5] - 2026-10-18`, `[2.44.0] - 2026-10-22`, `[2.50.2] - 2026-11-23`, `[2.56.0] - 2026-11-25`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.37.0] - 2026-10-20`, `[2.59.1] - 2026-11-26`, `[2.59.2] - 2026-11-26`, `[2.8.2] - 2026-09-26`, `[2.64.1] - 2026-11-29`, `[2.73.0] - 2026-12-08`, `[2.8.6] - 2026-09-28`, `[2.4.0] - 2026-09-25`, `[2.30.1] - 2026-10-17`, `[2.32.0] - 2026-10-19`, `[2.8.4] - 2026-09-26`, `[2.0.1] - 2026-09-23`, `[2.34.0] - 2026-10-19`, `[2.71.0] - 2026-12-08`, `[2.15.1] - 2026-10-08`, `[2.46.0] - 2026-10-22`, `[2.11.1] - 2026-10-08`, `[2.18.0] - 2026-10-08`, `[2.0.0] - 2026-09-23`, `[2.48.0] - 2026-10-22`, `[2.31.6] - 2026-10-19`, `[2.21.0] - 2026-10-09`, `[2.36.0] - 2026-10-20`, `[2.13.0] - 2026-10-08`, `[2.40.0] - 2026-10-21`, `[2.42.0] - 2026-10-22`, `[2.50.3] - 2026-11-23`, `[2.8.5] - 2026-09-26`, `[2.20.0] - 2026-10-08`, `[2.20.1] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[2.53.0] - 2026-11-24`, `[2.58.1] - 2026-11-26`, `[2.62.0] - 2026-11-28`, `[2.31.0] - 2026-10-17`, `[2.1.0] - 2026-09-23`, `[2.68.0] - 2026-12-08`, `[1.1.1] - 2026-09-23`, `[2.72.0] - 2026-12-08`, `[2.31.3] - 2026-10-18`, `[2.29.0] - 2026-10-17`, `[2.54.0] - 2026-11-24`, `[2.8.1] - 2026-09-25`, `[2.37.1] - 2026-10-20`, `[2.48.1] - 2026-10-22`, `Source-review supplement: agent-model-sweep`, `[2.30.0] - 2026-10-17`, `[2.50.1] - 2026-10-23`, `[2.58.0] - 2026-11-26`, `[2.3.0] - 2026-09-24`, `[2.31.2] - 2026-10-18`, `[2.60.0] - 2026-11-27`, `[2.45.1] - 2026-10-22`, `[2.11.0] - 2026-10-08`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.38.0] - 2026-10-21`, `[1.2.1] - 2026-09-23`, `[2.66.0] - 2026-12-08`, `[2.63.0] - 2026-11-28`, `[2.2.0] - 2026-09-23`, `[2.52.1] - 2026-11-24`, `[2.77.0] - 2026-12-10`, `[2.78.0] - 2026-12-10`, `[2.47.1] - 2026-10-22`, `[2.8.0] - 2026-09-25`, `[2.12.0] - 2026-10-08`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.18.1] - 2026-10-08`, `[2.16.1] - 2026-10-08`, `[2.10.0] - 2026-10-07`, `[2.22.5] - 2026-10-09`, `[2.9.1] - 2026-10-07`, `[2.59.0] - 2026-11-26`, `[2.64.0] - 2026-11-28`, `[2.22.0] - 2026-10-09`, `[2.75.0] - 2026-12-10`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.35.1] - 2026-10-20`, `[2.49.0] - 2026-10-23`, `[2.55.0] - 2026-11-25`, `[2.67.0] - 2026-12-08`, `[2.76.0] - 2026-12-10`, `[2.61.0] - 2026-11-28`, `[2.69.0] - 2026-12-08`, `[2.31.4] - 2026-10-18`, `[2.70.0] - 2026-12-08`, `[2.74.0] - 2026-12-09`, `[2.73.1] - 2026-12-09`, `[2.9.0] - 2026-10-07`, `[2.14.0] - 2026-10-08`, `[2.43.0] - 2026-10-22`, `[2.50.0] - 2026-10-23`, `[2.65.0] - 2026-11-30`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `createTestDeps()` (e.g. with `Boundary validator` and `Writing a script`) actually correct?**
  _`createTestDeps()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.05868118572292801 - nodes in this community are weakly interconnected._