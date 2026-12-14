# Graph Report - pitch-15-build  (2026-12-14)

## Corpus Check
- 905 files · ~1,011,691 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 32 file(s) not represented in the graph (top: .toml 18, (none) 10, .toon 4)

## Summary
- 9055 nodes · 18433 edges · 452 communities (310 shown, 142 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 955 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dc7480e5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- README.md
- mcp.mts
- .project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- Issue: a subagent's audit report contained numbers and names the code and the test run contradicted
- Followups
- orca-launch-gate.mts
- NODE_FLAGS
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
- mcp-json-entry.mts
- ref_node_assert
- State multipage report: retained source detail
- review-bench.mts
- token-usage-report.mts
- runtime.test.mts
- graphify.mts
- orca-dispatch.mts
- Eval Harness Skill
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- Decision: the MCP server list in `ai-workflow.toon` is the control for every vendor (2.68.0–2.72.0)
- .project/knowledge/decisions/workspace-report-reads-and-never-acts.md
- workspace-report.mts
- Observability Rules
- Performance Rules
- config.test.mts
- workflow-metrics-state.test.mts
- CI/CD & Deployment Rules
- workflow-metrics-state.mts
- orca-diff-admit.mts
- orca-contract.mts
- orca-launch-gate.test.mts
- facts-sql.mts
- facts-sql.test.mts
- /setup — Project Setup & Context Generation
- session-ledger.mts
- mcp-remove.mts
- Pattern: local eval data must be gitignored alongside the dataset specs
- mcp-install.mts
- mcp-sync.mts
- state-star-map.mts
- .project/knowledge/patterns/one-boundary-selects-the-child-runner.md
- /impact — Impact Analysis
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- _followups.md
- orca-eval-grader.mts
- .project/knowledge/decisions/effective-sync-bases-and-bounded-font-discovery.md
- spawnSync
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- skill-vendors.test.mts
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- skill-source.mts
- Knowledge Graph
- Knowledge Graph
- orca-preflight.mts
- Model Routing Strategy
- flow-report.test.mts
- graphify-relations.mts
- metrics-lock.test.mts
- facts-gather.mts
- token-tool.test.mts
- .project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md
- /sync — Sync Tasks with Notion
- Security Reviewer
- FsDeps
- mcp-json-entry.test.mts
- orca-reconcile.mts
- facts-gather.test.mts
- review-bench.test.mts
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- .project/knowledge/issues/backtracking-regex-over-untrusted-text-is-quadratic.md
- createFactsGather
- project-state.test.mts
- semver-range.mts
- toon-data.mts
- skill-registry.mts
- PitchCompressApi
- setup-validator.mts
- browser-runtime.test.mts
- stuck-uphill-detector.mts
- workflow-doctor.test.mts
- Audit cycles: connected-memory-consolidation
- Source-review supplement: token-time-report
- RuntimeDeps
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
- Compaction record: fix-workflow-runner-env
- index.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- convertV2
- orca-start-codex-hook.mts
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- validUsage
- mcp-registry.mts
- orca-ledger.mts
- Phase 4: Ship
- createNodeDeps
- Plan
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- /test-strategy — Smart Testing
- connected-memory-consolidation
- Compaction record: orca-vendor-dispatch
- legacy-upgrade.mts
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
- harnesses.md
- facts-deploy.mts
- Entity: Name
- facts-project.test.mts
- Compaction record: independent-rereview-catch-up
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- MCP servers: server list and access contract
- Event contract
- migrate.mts
- Bug: [Short Description]
- facts-project.mts
- bundle-sync.mts
- consolidation-migrate.test.mts
- ownedPaths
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
- .project/knowledge/decisions/judge-knowledge-search-changes-on-blind-tasks-not-citations.md
- orca-assign.mts
- .claude/agents/eval-regression-projector.md
- runDirect
- Decision Title
- facts-ci.mts
- Steps
- .claude/skills/dependency-security/SKILL.md
- Build Error Resolver
- Issue: a live evidence consumer outlived its retired pitch path
- Compaction record: workflow-usage-metrics
- add-skill.test.mts
- Portable skill defaults: retained design and verification
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- workflow-contracts.test.mts
- loadConfig
- Build Error Resolver
- AGENTS.md
- Phase 2: Build
- legacy-upgrade.test.mts
- makeSync
- .claude/skills/resume/SKILL.md
- Decision Title
- Activities (in order)
- /test-strategy — Smart Testing
- post-edit-check.mts
- /sync — Sync Tasks with Notion
- validate.test.mts
- orca-apply.test.mts
- ADR-NNNN: [Decision Title]
- Source-review supplement: instruction-compression
- .claude/skills/changelog/SKILL.md
- skill-compress-guard.test.mts
- Refactor & Dead Code Cleaner
- .claude/skills/switch/SKILL.md
- .cursor/agents/architect.md
- standalone
- .claude/skills/bundle-sync/SKILL.md
- Project Kickoff
- Project Kickoff
- changelog.test.mts
- StatLike
- Pitch Compress
- isSupportedVersion
- Codex Orca coordinator parity: retained source evidence
- OpenCode + Orca Handoff
- Source-review supplement: state-ai-authoring
- Feature: [Feature Name]
- .claude/skills/checkpoint/SKILL.md
- test-helpers.mts
- .claude/agents/cross-pitch-projector.md
- orca-reconcile.test.mts
- .claude/skills/critique/SKILL.md
- pitch-archive.test.mts
- Phase 0: Shape
- State
- Shipped: consolidation-schemas
- legacy-upgrades/instruction-compression.md
- AGENTS.md
- Add Skill
- Shipped: installed-sync
- Shipped: legacy-upgrade
- .claude/skills/knowledge-health/SKILL.md
- workflow-capture.mts
- Architecture Context
- .claude/agents/planner.md
- Project state report: retained source detail
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- Source-review supplement: state-report-redesign
- AI Workflow
- [1.1.0] - 2026-09-23
- pitch-compress.mts
- Source-review supplement: unified-toon-config
- Phase 1: Plan
- AI-Assisted Development Workflow
- Optional Orca vendor policy
- Runs
- Pitch: connected-memory-consolidation
- orca-start.mts
- Compaction record: orca-vendor-reconcile-integration
- flow-render.mts
- Instance-managed skills
- [2.10.0] - 2026-10-07
- [2.12.0] - 2026-10-08
- opencode-service.mts
- Done Work
- [2.14.0] - 2026-10-08
- [2.58.1] - 2026-11-26
- Status
- project/records/shipped/_template.md
- .cursor/agents/code-reviewer.md
- [2.16.0] - 2026-10-08
- Pitch: 15-prompt-audit-decisions
- flow-report.mts
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- Eval Harness
- SETUP — Portable AI Development Workflow
- types.mts
- /fix — Bug-Fix Entry
- /search — Search Project Knowledge
- [2.24.0] - 2026-10-16
- Parked: 11c-state-request-chain (Track C of 11-state-multi-page)
- toon-machine-data
- [2.23.0] - 2026-10-16
- [2.29.0] - 2026-10-17
- .claude/agents/knowledge-historian.md
- [2.31.7] - 2026-10-19
- files
- Closing criteria requiring an owner decision
- [2.3.0] - 2026-09-24
- Source-review supplement: fix-orca-dispatch-resume-gate
- run.py
- [2.47.0] - 2026-10-22
- Knowledge Index
- Steps
- [2.50.1] - 2026-10-23
- [2.52.1] - 2026-11-24
- Shipped: connected-process-graph
- Shipped: 15-prompt-audit-decisions, Track A
- [2.63.0] - 2026-11-28
- orca-start.test.mts
- Pitch: workflow-v3-rollout
- [2.35.0] - 2026-10-20
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- Rollout readiness: workflow-v3-rollout
- [2.31.2] - 2026-10-18
- Pitch: {slug}
- Shipped: connected-memory-consolidation
- [2.40.0] - 2026-10-21
- [2.21.0] - 2026-10-09
- Audit: 15-prompt-audit-decisions, Track A
- Shape
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- [2.37.0] - 2026-10-20
- Collector robustness: retained implementation history
- [2.50.3] - 2026-11-23
- /fix — Bug-Fix Entry
- [2.26.0] - 2026-10-16
- .claude/agents/appetite-auditor.md
- [2.55.0] - 2026-11-25
- Deviations: 15-prompt-audit-decisions, Track A
- [2.15.1] - 2026-10-08
- [2.31.0] - 2026-10-17
- [2.22.1] - 2026-10-09
- Hill chart: 15-prompt-audit-decisions, Track A
- .project/context/README.md
- Source-review supplement: agent-model-sweep
- [2.22.4] - 2026-10-09
- Phase 5: Cooldown
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Source-review supplement: path-safety-hardening
- [2.30.1] - 2026-10-17
- Shape
- [2.32.0] - 2026-10-19
- [2.8.4] - 2026-09-26
- [2.36.0] - 2026-10-20
- Critique
- [2.0.1] - 2026-09-23
- [2.34.0] - 2026-10-19
- [2.72.0] - 2026-12-08
- .claude/skills/setup-validator/SKILL.md
- workflow-doctor.mts
- Critique
- workflow-capture.test.mts
- Source-review supplement: state-fragment-sanitizer
- [2.47.1] - 2026-10-22
- [2.59.2] - 2026-11-26
- [2.31.6] - 2026-10-19
- orca-diff-admit.test.mts
- [2.13.0] - 2026-10-08
- [2.8.0] - 2026-09-25
- [2.44.0] - 2026-10-22
- [2.43.0] - 2026-10-22
- 4-ship.md
- [2.8.5] - 2026-09-26
- [2.48.0] - 2026-10-22
- [2.20.0] - 2026-10-08
- Changelog
- [2.6.0] - 2026-09-25
- [1.0.0] - 2026-09-23
- Ship knowledge extraction and incident triage
- [2.50.2] - 2026-11-23
- [2.59.0] - 2026-11-26
- [2.19.0] - 2026-10-08
- [2.64.1] - 2026-11-29
- ClockDeps
- [2.73.0] - 2026-12-08
- [2.31.3] - 2026-10-18
- [2.78.1] - 2026-12-10
- [2.9.1] - 2026-10-07
- [2.8.1] - 2026-09-25
- [2.37.1] - 2026-10-20
- Evals: 15-prompt-audit-decisions, Track A
- .project/records/shipped/_template.md
- [2.31.1] - 2026-10-18
- Hill chart: {slug}
- [2.18.1] - 2026-10-08
- [2.45.1] - 2026-10-22
- [2.31.4] - 2026-10-18
- [2.52.0] - 2026-11-23
- [2.32.1] - 2026-10-19
- [2.8.6] - 2026-09-28
- [2.42.0] - 2026-10-22
- [2.54.0] - 2026-11-24
- [2.56.0] - 2026-11-25
- Log: 15-prompt-audit-decisions, Track A
- [2.77.0] - 2026-12-10
- [2.78.0] - 2026-12-10
- [2.59.1] - 2026-11-26
- [2.70.0] - 2026-12-08
- Pattern: git run against a worker's tree executes worker code unless every command is guarded
- [2.25.0] - 2026-10-16
- [2.15.0] - 2026-10-08
- [2.14.1] - 2026-10-08
- [2.81.0] - 2026-12-11
- [2.9.0] - 2026-10-07
- [2.46.0] - 2026-10-22
- [2.16.2] - 2026-10-08
- [2.79.0] - 2026-12-10
- [2.64.0] - 2026-11-28
- [2.22.0] - 2026-10-09
- [2.81.1] - 2026-12-11
- [2.38.0] - 2026-10-21
- [2.75.0] - 2026-12-10
- [2.27.0] - 2026-10-16
- [2.33.0] - 2026-10-19
- [2.43.1] - 2026-10-22
- [2.17.0] - 2026-10-08
- [2.1.0] - 2026-09-23
- [2.49.0] - 2026-10-23
- [2.53.0] - 2026-11-24
- Bundle Sync
- [2.20.1] - 2026-10-08
- Source-review supplement: workflow-usage-metrics
- [2.67.0] - 2026-12-08
- [2.2.0] - 2026-09-23
- [2.76.0] - 2026-12-10
- [2.35.1] - 2026-10-20
- [2.69.0] - 2026-12-08
- Live runs: state-ai-authoring
- [2.66.0] - 2026-12-08
- [2.74.0] - 2026-12-09
- [2.73.1] - 2026-12-09
- [2.59.3] - 2026-11-27
- [2.79.1] - 2026-12-10
- [2.80.0] - 2026-12-10
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- [2.82.0] - 2026-12-14
- [2.22.2] - 2026-10-09
- [1.1.1] - 2026-09-23
- [2.11.1] - 2026-10-08
- [2.19.1] - 2026-10-08
- [2.30.0] - 2026-10-17
- [2.41.0] - 2026-10-22
- [2.8.3] - 2026-09-26
- [2.39.0] - 2026-10-21
- [2.65.0] - 2026-11-30
- Hill chart: {slug}
- [2.51.0] - 2026-11-23
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- [2.62.0] - 2026-11-28
- [2.57.0] - 2026-11-25
- [2.65.1] - 2026-11-30
- [2.71.0] - 2026-12-08
- [2.81.2] - 2026-12-11
- [2.22.3] - 2026-10-09
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 191 edges
2. `Changelog` - 141 edges
3. `createTestDeps()` - 127 edges
4. `createNodeDeps()` - 121 edges
5. `Followups` - 112 edges
6. `tempFixture()` - 101 edges
7. `main()` - 84 edges
8. `createPitchCompress()` - 70 edges
9. `spawnSync()` - 60 edges
10. `FsDeps` - 58 edges

## Surprising Connections (you probably didn't know these)
- `Design decisions` --references--> `code()`  [INFERRED]
  .project/records/legacy-upgrades/state-fragment-sanitizer.md → ai-framework/hooks/scripts/session-ledger.mts
- `Install flow` --references--> `files()`  [INFERRED]
  .cursor/skills/add-skill/SKILL.md → ai-framework/scripts/add-skill.test.mts
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts
- `P2d-S2 implementation and test strategy (2026-10-22)` --references--> `legacyInventory()`  [INFERRED]
  .project/records/consolidation/plan.md → ai-framework/scripts/consolidation-migrate.mts
- `Problem and corrections` --references--> `pitches()`  [INFERRED]
  .project/records/legacy-upgrades/state-deep-evidence.md → ai-framework/scripts/facts-gather.mts

## Import Cycles
- None detected.

## Communities (452 total, 142 thin omitted)

### Community 0 - "README.md"
Cohesion: 0.03
Nodes (71): Design notes, Managed-write safety and interrupted compaction, Set up, Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks (+63 more)

### Community 1 - "mcp.mts"
Cohesion: 0.04
Nodes (89): Manage MCP, absentWithLegacy(), ACCESS_HOME_LABELS, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, AccessResult, AccessWrite (+81 more)

### Community 2 - ".project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md"
Cohesion: 0.03
Nodes (76): fs(), Decision: shared compaction recovery context and trusted directories, Consequences, Decision, Decision: how the runtime boundary is validated, Summary, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention (+68 more)

### Community 3 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.02
Nodes (89): Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), Limits and followups (2.73.0), No-gos that held, Owner decisions at the plan gate, Summary, Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary (+81 more)

### Community 4 - "Issue: a subagent's audit report contained numbers and names the code and the test run contradicted"
Cohesion: 0.05
Nodes (41): Issue: hand-written fixtures that list the contract broke four times as the contract grew, What helped, Issue: a read-access check only tested that the file existed, Prevention, Root Cause, Solution, Summary, Symptoms (+33 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (80): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+72 more)

### Community 6 - "orca-launch-gate.mts"
Cohesion: 0.09
Nodes (29): BriefResult, buildWorkerEnv(), CONTROL, defaultDeps(), Env, InstalledAgentsOptions, Json, LaunchDecision (+21 more)

### Community 7 - "NODE_FLAGS"
Cohesion: 0.08
Nodes (19): Codex startup and coordinator preparation, bunApi, BunHasher, createBunDeps(), NODE_FLAGS, ADAPTERS, boundaryFindings(), files (+11 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.06
Nodes (53): archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf(), CompactionContext, createPitchArchive(), archive() (+45 more)

### Community 10 - "main"
Cohesion: 0.12
Nodes (55): isBundleSetup(), hasRawHook(), hooksDir(), runWorkflow(), inspectWorkflowEnv(), context(), main(), absolute() (+47 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.08
Nodes (41): emptyCallout(), allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, CHART_DATA (+33 more)

### Community 12 - "archify-draft.mts"
Cohesion: 0.12
Nodes (24): ArchifyDraftError, ChainLink, codeOf(), count(), countBy(), createExclusive(), MarkerState, publishMarker() (+16 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.09
Nodes (46): assertPinned(), buildModel(), ConfigMigration, DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory() (+38 more)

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
Nodes (66): assertCcusageArgv(), breakdowns(), buildCcusageArgs(), bundleFile(), ccusageEnv(), checkDestination(), codexModels(), Count (+58 more)

### Community 18 - "Context Management"
Cohesion: 0.07
Nodes (27): 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority, Context Loading Protocol (+19 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (27): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+19 more)

### Community 20 - "mcp-json-entry.mts"
Cohesion: 0.16
Nodes (27): addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonRemoveResult, JsonRemoveTarget (+19 more)

### Community 21 - "ref_node_assert"
Cohesion: 0.05
Nodes (38): Event, here, PluginRun, pluginUrl, testDeps, ToolHook, V1Hooks, AGENTS_DIR (+30 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.04
Nodes (49): CLI, grader and live-smoke status, collect(), valid(), state report hardening leftovers (audit cycles 2-3 of state-multipage-report, 2026-10-08), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above) (+41 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.08
Nodes (55): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+47 more)

### Community 24 - "token-usage-report.mts"
Cohesion: 0.08
Nodes (42): LedgerSpan, archifyCommands(), archifyInstalled(), formatTokens(), usd(), Cost, MESSAGES, RunOptions (+34 more)

### Community 25 - "runtime.test.mts"
Cohesion: 0.04
Nodes (60): BODY, Call, Entry, fakeHost(), FAKES, HARMLESS, pkg(), project() (+52 more)

### Community 26 - "graphify.mts"
Cohesion: 0.04
Nodes (61): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+53 more)

### Community 27 - "orca-dispatch.mts"
Cohesion: 0.05
Nodes (70): ACCESS_PATH, homeLabel(), ACCESS_VENDOR, AccessPass, blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport() (+62 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.05
Nodes (39): eval-harness, 1. Code-Based Grader, 1. Define (Before Coding), 2. Implement, 2. Model-Based Grader, 3. Evaluate, 3. Human Grader, 4. Report (+31 more)

### Community 29 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.02
Nodes (89): State, Reports, Structure, Consequences, Context, Decision, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23) (+81 more)

### Community 30 - "Decision: the MCP server list in `ai-workflow.toon` is the control for every vendor (2.68.0–2.72.0)"
Cohesion: 0.07
Nodes (35): Decision, Decision: the MCP access check reads vendor configs and CLIs, and every doubtful answer is `unknown` (2.67.0), Findings carried to later pitches, Limits and open items, References, Summary, Decision: the MCP server list in `ai-workflow.toon` is the control for every vendor (2.68.0–2.72.0), How it is safe (+27 more)

### Community 31 - ".project/knowledge/decisions/workspace-report-reads-and-never-acts.md"
Cohesion: 0.06
Nodes (32): What you get, Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits (+24 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.08
Nodes (43): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+35 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (22): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+14 more)

### Community 35 - "config.test.mts"
Cohesion: 0.09
Nodes (19): errorCodes, MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE, MCP_SERVER_ID, MCP_SOURCE, MCP_TRANSPORTS (+11 more)

### Community 36 - "workflow-metrics-state.test.mts"
Cohesion: 0.09
Nodes (29): usageState(), Draft, DraftBlock, draftOf(), factOf(), nativeAt(), rowsOf(), scenario() (+21 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-state.mts"
Cohesion: 0.06
Nodes (67): activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode(), blankPhaseNode() (+59 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.09
Nodes (30): ADMIT_BUDGET_MS, admitDiff(), AdmitOptions, AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder (+22 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (33): buildSnapshot(), byteLength(), checkUsedAgainstSnapshot(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot (+25 more)

### Community 41 - "orca-launch-gate.test.mts"
Cohesion: 0.11
Nodes (19): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+11 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.13
Nodes (22): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+14 more)

### Community 43 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (12): SqlFile, BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel() (+4 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "session-ledger.mts"
Cohesion: 0.16
Nodes (26): appendLedgerRow(), code(), exact(), isVendor(), lastContext(), LEDGER_FILE, LEDGER_MAX_BYTES, LedgerEvent (+18 more)

### Community 46 - "mcp-remove.mts"
Cohesion: 0.10
Nodes (32): confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused(), removeEntry(), RemoveResult (+24 more)

### Community 47 - "Pattern: local eval data must be gitignored alongside the dataset specs"
Cohesion: 0.03
Nodes (72): V1Plugin, withPlugin(), Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary (+64 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.07
Nodes (40): buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor(), headerVariable(), INSTALL_NEXT_STEP (+32 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (93): McpDataRefusal, RemoveCode, RemoveStatus, APPLY_FIX_LINES, applyExitCode(), ApplyOptions, ApplyRefusalCode, applyRemovals() (+85 more)

### Community 50 - "state-star-map.mts"
Cohesion: 0.11
Nodes (34): ARCHIFY_BIN, apply(), build(), CONFIG_FILE, excludeConfig(), HEAP, isLink(), main() (+26 more)

### Community 51 - ".project/knowledge/patterns/one-boundary-selects-the-child-runner.md"
Cohesion: 0.03
Nodes (49): node(), Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure (+41 more)

### Community 52 - "/impact — Impact Analysis"
Cohesion: 0.06
Nodes (29): impact, 1. Load the draft plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate (+21 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.08
Nodes (40): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+32 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (47): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+39 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (63): Agg, Bounds, cells(), child(), cmp(), count(), entries(), exactPhase() (+55 more)

### Community 56 - "_followups.md"
Cohesion: 0.03
Nodes (54): Consequences, Decision: how Orca starts automatically on workflow phases, Context, Decision, Decision: one `ai-workflow.toon`, schemaVersion 2, Orca nested under `integrations.orca`, Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine, Rule, Summary (+46 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (68): Failure mode this prevents, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare() (+60 more)

### Community 58 - ".project/knowledge/decisions/effective-sync-bases-and-bounded-font-discovery.md"
Cohesion: 0.11
Nodes (15): Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix (+7 more)

### Community 59 - "spawnSync"
Cohesion: 0.08
Nodes (37): stopped(), fixture(), run(), flags, repo, script, testDeps, tmpdir() (+29 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.07
Nodes (29): mode(), Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence, Compaction record: orca-vendor-foundation (+21 more)

### Community 62 - "skill-vendors.test.mts"
Cohesion: 0.05
Nodes (42): projectIgnoreRules(), Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults, defaultsJson (+34 more)

### Community 63 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.04
Nodes (61): Add Skill, extractInvocationArg(), resolveMode(), Consequences, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision (+53 more)

### Community 64 - "skill-source.mts"
Cohesion: 0.12
Nodes (23): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+15 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "orca-preflight.mts"
Cohesion: 0.07
Nodes (40): Probe child process policy, refusal(), absolutePathEntries(), byteLength(), CALLS, cli(), Context, DEFAULT_ENGINE_RANGE (+32 more)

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
Cohesion: 0.08
Nodes (33): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+25 more)

### Community 72 - "facts-gather.mts"
Cohesion: 0.06
Nodes (37): Depth, Facts, INERT, Limits, REPORT_DIRECTORY, STATUSES, AGENT_PHASES, Answer (+29 more)

### Community 73 - "token-tool.test.mts"
Cohesion: 0.09
Nodes (23): CONFIG_PATH, encodeClaudeProjectPath(), MAX_OUTPUT_BYTES, OTHER_MODEL, archifyBin, base, claudeFor(), field() (+15 more)

### Community 74 - ".project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md"
Cohesion: 0.04
Nodes (47): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Decision, Decision: workflow checks treat the checked project as data (+39 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.13
Nodes (15): After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default), Manual: `/sync` (+7 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - "FsDeps"
Cohesion: 0.05
Nodes (25): What it reads, and what it never does, Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention (+17 more)

### Community 78 - "mcp-json-entry.test.mts"
Cohesion: 0.09
Nodes (25): directory(), JsonAddResult, NEW_FILE_MODE, ADDED, base, CURSOR, CURSOR_USER, duringWrite() (+17 more)

### Community 79 - "orca-reconcile.mts"
Cohesion: 0.15
Nodes (20): AdmittedWorker, GIT_HARDENING, WorktreeRef, ATTEMPT_PREFIX, AttemptResult, AttemptState, CHECK_DEFINITIONS, CheckResult (+12 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (21): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+13 more)

### Community 81 - "review-bench.test.mts"
Cohesion: 0.12
Nodes (19): CANARY, checkGitScenario(), Env, git(), gitScenario(), GUARD_GIT, here, markerProgram() (+11 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.06
Nodes (53): access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal(), assigned(), attemptOf(), base() (+45 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - ".project/knowledge/issues/backtracking-regex-over-untrusted-text-is-quadratic.md"
Cohesion: 0.05
Nodes (31): shape-lite, Constraints, Inputs (provided by dispatcher), Output structure, Process, Arguments, Guardrails, Shape Lite (+23 more)

### Community 85 - "createFactsGather"
Cohesion: 0.11
Nodes (37): Knowledge Graph, Dependency star map (Track B), Facts contract (`schemaVersion: 1`), Failure modes, How it is run here, Ownership and reset, Pages (pitch `11-state-multi-page`), Pinned Archify (+29 more)

### Community 86 - "project-state.test.mts"
Cohesion: 0.15
Nodes (18): MAX_SCAN_DEPTH, MAX_SCAN_ENTRIES, accessSync(), addFile(), bundle, bundleSetup, copyInstalledFiles(), copySourceFolder() (+10 more)

### Community 87 - "semver-range.mts"
Cohesion: 0.07
Nodes (42): Model configuration, bump(), Comparator, compareVersions(), desugar(), holds(), isDigit(), isPlain() (+34 more)

### Community 88 - "toon-data.mts"
Cohesion: 0.11
Nodes (35): DATA_GRAMMAR_VERSION, DATA_HEADER, DataError, dataErrorCodes, DataProblem, encodeArray(), encodeData(), encodeObject() (+27 more)

### Community 89 - "skill-registry.mts"
Cohesion: 0.09
Nodes (35): acquire(), cleanup(), codeOf(), Created, defaultDeps(), fromBase64(), Journal, json() (+27 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (32): MAX_LEDGER_BYTES, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf(), CursorReport (+24 more)

### Community 92 - "browser-runtime.test.mts"
Cohesion: 0.12
Nodes (23): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+15 more)

### Community 93 - "stuck-uphill-detector.mts"
Cohesion: 0.34
Nodes (12): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+4 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.10
Nodes (32): MAX_ACCESS_BYTES, bunProbe, CaptureGroup, captureMiswirings, captureSettings(), captureWiring(), Check, checks() (+24 more)

### Community 95 - "Audit cycles: connected-memory-consolidation"
Cohesion: 0.12
Nodes (15): Acknowledged (log.md), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch), Audit cycles: connected-memory-consolidation (+7 more)

### Community 96 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 97 - "RuntimeDeps"
Cohesion: 0.04
Nodes (49): Fake, Context, Fake, DeriveInput, CheckWorld, RuntimeDeps, CATALOG, CatalogEntry (+41 more)

### Community 98 - "config.mts"
Cohesion: 0.06
Nodes (52): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, expectBoolean(), expectInteger() (+44 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.06
Nodes (46): accountFiles(), checkEntry(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS, FileAccount (+38 more)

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
Nodes (29): BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, hasBundleSetup() (+21 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.17
Nodes (12): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+4 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "Compaction record: state-quoted-fonts"
Cohesion: 0.17
Nodes (12): Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+4 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.06
Nodes (58): Assignment, DispatchOptions, bad(), checkCatalog(), CliError, collectInput(), Command, COMMANDS (+50 more)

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
Nodes (79): advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig, CodexProbeEntry, ConfigOutcome (+71 more)

### Community 112 - "sync"
Cohesion: 0.09
Nodes (27): Entry fingerprints, `install`, Official MCP registry: `find`, `inspect`, `install`, Ownership ledger: `.project/mcp/managed.json`, Removal journal: `.project/mcp/journal.json`, `sync --apply --plan <digest>`, `sync`: preview of adopt and remove, Dispatch core (opt-in, library only) (+19 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (45): Pitch Compress, DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, deriveOutcomeRefs(), deriveRefs(), DeriveResult, dropHubTargets(), extractPathMentions() (+37 more)

### Community 114 - "orca-run.test.mts"
Cohesion: 0.10
Nodes (20): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, Harness, INSTALLED_AGENTS (+12 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, Orca coordinator startup (+3 more)

### Community 116 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 117 - "index.md"
Cohesion: 0.03
Nodes (106): Consequences, Decision, Decision: the pinned ccusage report is the only token source, Summary, Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary (+98 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "convertV2"
Cohesion: 0.12
Nodes (17): Built, convertV2(), unsupportedVersion(), ConfigModel, ModelEntry, Why, Follow-ups and historical limits, Historical contradictions (+9 more)

### Community 121 - "orca-start-codex-hook.mts"
Cohesion: 0.23
Nodes (12): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+4 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.11
Nodes (16): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility, Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit (+8 more)

### Community 125 - "validUsage"
Cohesion: 0.13
Nodes (36): count(), date(), keysAre(), normalizeEvent(), object(), scopeKey(), storedName(), storedPitch() (+28 more)

### Community 126 - "mcp-registry.mts"
Cohesion: 0.06
Nodes (60): argumentsBlock(), cleanText(), CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, describeForm(), Doc (+52 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.05
Nodes (64): SERVER_NAME, authorizedPathsOverlap(), canonical(), ClaimResult, COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger(), acquireIntegration() (+56 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "createNodeDeps"
Cohesion: 0.08
Nodes (39): discover(), FULL_ROOTS, launch, main(), Options, parseArgs(), select(), UntrustedParse (+31 more)

### Community 130 - "Plan"
Cohesion: 0.12
Nodes (16): Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit, When to use (+8 more)

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.09
Nodes (37): addedLines(), addedSecrets(), asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource (+29 more)

### Community 134 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load what changed, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 135 - "connected-memory-consolidation"
Cohesion: 0.15
Nodes (7): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, baseline.mts, Measurement scripts: connected-memory-consolidation, precision.mts, connected-memory-consolidation

### Community 136 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 137 - "legacy-upgrade.mts"
Cohesion: 0.08
Nodes (63): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), migrate(), MigrationResult (+55 more)

### Community 138 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 139 - "orca-eval-grader.test.mts"
Cohesion: 0.07
Nodes (33): DispatchOutcome, dispatchScope(), ReportOutcome, resumeExisting(), DATASET_FILE, GradeOptions, GradeReport, GraderLibraries (+25 more)

### Community 140 - "data-file.mts"
Cohesion: 0.06
Nodes (55): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold), What to do, candidates(), checkJsonValue(), dataFileErrorCodes (+47 more)

### Community 141 - "installed-upgrade.test.mts"
Cohesion: 0.17
Nodes (19): `connect`, SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags (+11 more)

### Community 142 - "Plan: 15-prompt-audit-decisions, Track A"
Cohesion: 0.13
Nodes (14): Exit criteria per scope (machine-checkable), Found by the impact check, not in the pitch, How the eval runs work, Living-spec deviations log, Parallel dispatch plan, Plan: 15-prompt-audit-decisions, Track A, Risks (inherited from pitch rabbit holes), S1 — Contract tests and the eval baseline (+6 more)

### Community 143 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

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

### Community 149 - "harnesses.md"
Cohesion: 0.05
Nodes (39): Alternatives Considered, Consequences, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status, When to Revisit (+31 more)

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

### Community 154 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.04
Nodes (46): Consequences, Context, Decision, Decision: accept reviewed destination drift by binding both versions, Consequences, Decision, Decision: how `/pitch-compress` decides a deletion is safe, References (+38 more)

### Community 155 - "MCP servers: server list and access contract"
Cohesion: 0.16
Nodes (16): Access data: `.project/mcp/access.json`, `check`: probes, `list --json`, MCP servers: server list and access contract, `migrate` from the legacy registry, Names only, Reading rules, `recover` (+8 more)

### Community 156 - "Event contract"
Cohesion: 0.22
Nodes (9): Bounds and failures, Event contract, Hook-to-event mapping, Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics (+1 more)

### Community 157 - "migrate.mts"
Cohesion: 0.30
Nodes (14): addMissingHooks(), FILES, groupScripts(), isRecord(), migrateHooks(), migrateInstanceEntries(), migratePlugins(), pruneRetiredHooks() (+6 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "facts-project.mts"
Cohesion: 0.11
Nodes (40): Project depth (pitch `state-project-depth`), Fact, Status, createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces() (+32 more)

### Community 160 - "bundle-sync.mts"
Cohesion: 0.11
Nodes (18): BaseLookup, classify(), colors, Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES, Manifest (+10 more)

### Community 161 - "consolidation-migrate.test.mts"
Cohesion: 0.12
Nodes (15): MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES, PREVIOUS_TEMPLATE_HASHES, base, beforeRename, beforeSlim, decision, fixture (+7 more)

### Community 162 - "ownedPaths"
Cohesion: 0.17
Nodes (9): copyDoctorFixture(), checkCollisions(), ownedPaths(), reconcile(), reconcileEntry(), RegistryApi, VendorsApi, From the 2.65.1 installed-project test fix (2026-11-30) (+1 more)

### Community 163 - "orca-apply.mts"
Cohesion: 0.10
Nodes (36): AdmittedEntry, applyAdmitted(), ApplyOptions, ApplyResult, Ctx, entryPaths(), ENV_ALLOWLIST, errorCode() (+28 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "Steps"
Cohesion: 0.15
Nodes (13): 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations, 8. Update usage log (+5 more)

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
Cohesion: 0.10
Nodes (12): BACKUP_DIR, STATE_FILE, after(), deps, LEGACY, MCP_TOON, POLICY, project() (+4 more)

### Community 172 - "skill-sync.mts"
Cohesion: 0.07
Nodes (42): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+34 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - ".project/knowledge/decisions/judge-knowledge-search-changes-on-blind-tasks-not-citations.md"
Cohesion: 0.09
Nodes (20): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+12 more)

### Community 176 - "orca-assign.mts"
Cohesion: 0.22
Nodes (15): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+7 more)

### Community 177 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 178 - "runDirect"
Cohesion: 0.16
Nodes (18): evaluateLaunch(), isWorkerContext(), runDirect(), Decision, The Pattern, orca-auto-start-all-phases leftovers (audit cycles 1-2, 2026-10-08), Build log facts, Deviations (+10 more)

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

### Community 183 - "Build Error Resolver"
Cohesion: 0.18
Nodes (11): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Quick Recovery (+3 more)

### Community 184 - "Issue: a live evidence consumer outlived its retired pitch path"
Cohesion: 0.13
Nodes (14): Issue: a live evidence consumer outlived its retired pitch path, Prevention, Resolution, Summary, Symptoms and cause, Issue: a pitch folder accumulated files nothing consumes and could not be compacted, Prevention, Resolution (+6 more)

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 186 - "add-skill.test.mts"
Cohesion: 0.07
Nodes (32): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here (+24 more)

### Community 187 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 188 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 190 - "workflow-contracts.test.mts"
Cohesion: 0.08
Nodes (29): auditRequirements(), buildRequirements(), exists(), { fs, path }, INSTRUCTION_DIRS, instructionFiles(), kickoffHeadings(), kickoffSection() (+21 more)

### Community 191 - "loadConfig"
Cohesion: 0.17
Nodes (24): inspectExisting(), applyInstall(), errorCode(), holdConfigLock(), inspectConfig(), inspectPath(), isSameVersion(), loadConfig() (+16 more)

### Community 192 - "Build Error Resolver"
Cohesion: 0.17
Nodes (11): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Quick Recovery (+3 more)

### Community 193 - "AGENTS.md"
Cohesion: 0.14
Nodes (12): Architecture, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode), Subagents (+4 more)

### Community 194 - "Phase 2: Build"
Cohesion: 0.12
Nodes (16): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Output, Parallel subagents (+8 more)

### Community 195 - "legacy-upgrade.test.mts"
Cohesion: 0.15
Nodes (15): MAX_LEGACY_SCAN_BYTES, MAX_RECEIPT_BYTES, applyDeps, approvalOptions, approvedFixture(), base, driftFixture(), fixture (+7 more)

### Community 196 - "makeSync"
Cohesion: 0.16
Nodes (36): argValue(), codeOf(), commandFailure(), main(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath() (+28 more)

### Community 197 - ".claude/skills/resume/SKILL.md"
Cohesion: 0.13
Nodes (6): resume, sync, /resume — Resume a Pitch, Steps, /resume — Resume a Pitch, Steps

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.22
Nodes (9): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+1 more)

### Community 200 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load what changed, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 201 - "post-edit-check.mts"
Cohesion: 0.20
Nodes (11): check(), fileUrl(), loadTypescript(), main(), Plain, resolveMain(), Fake, projectWithTypescript() (+3 more)

### Community 202 - "/sync — Sync Tasks with Notion"
Cohesion: 0.13
Nodes (15): After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default), Manual: `/sync` (+7 more)

### Community 203 - "validate.test.mts"
Cohesion: 0.13
Nodes (15): createValidator(), lex(), MAX_SOURCE_BYTES, scan(), suggestions, base, check(), evasions (+7 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.20
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 206 - "Source-review supplement: instruction-compression"
Cohesion: 0.13
Nodes (15): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+7 more)

### Community 207 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 208 - "skill-compress-guard.test.mts"
Cohesion: 0.21
Nodes (8): canCompress(), CompressVerdict, defaultDeps(), PROTECTED_DIRS, pythonAvailable(), resolveReal(), testDeps, Examples in Codebase

### Community 209 - "Refactor & Dead Code Cleaner"
Cohesion: 0.17
Nodes (12): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+4 more)

### Community 210 - ".claude/skills/switch/SKILL.md"
Cohesion: 0.18
Nodes (7): switch, Parallel pitches, Steps, /switch — Switch Pitches, Parallel pitches, Steps, /switch — Switch Pitches

### Community 211 - ".cursor/agents/architect.md"
Cohesion: 0.22
Nodes (8): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Decision Records (ADRs), Architecture Review Process, Sources, Your Role

### Community 212 - "standalone"
Cohesion: 0.09
Nodes (21): perFileLimitFiles(), referenceLimitFiles(), standalone(), Process relations in the graph, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives (+13 more)

### Community 213 - ".claude/skills/bundle-sync/SKILL.md"
Cohesion: 0.09
Nodes (18): Bundle Sync, Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists (+10 more)

### Community 214 - "Project Kickoff"
Cohesion: 0.15
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 215 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 216 - "changelog.test.mts"
Cohesion: 0.19
Nodes (19): allArgs(), arg(), buildEntry(), bump(), codeOf(), EntryParts, fail(), insertEntry() (+11 more)

### Community 217 - "StatLike"
Cohesion: 0.20
Nodes (8): Existing, Prior, Pinned, PinnedDirectory, ensureParents(), Location, Location, StatLike

### Community 218 - "Pitch Compress"
Cohesion: 0.15
Nodes (13): decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md (+5 more)

### Community 219 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 220 - "Codex Orca coordinator parity: retained source evidence"
Cohesion: 0.20
Nodes (10): Audit method and attribution, Codex Orca coordinator parity: retained source evidence, Coverage and guard lessons, Findings and dispositions, Historical discrepancies and durable drift, Host and bootstrap limits, Knowledge and followups, Per-review evidence limits (+2 more)

### Community 221 - "OpenCode + Orca Handoff"
Cohesion: 0.18
Nodes (11): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+3 more)

### Community 222 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.14
Nodes (14): value(), slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Knowledge and lessons, Live harness and matrix (+6 more)

### Community 223 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 224 - ".claude/skills/checkpoint/SKILL.md"
Cohesion: 0.22
Nodes (5): checkpoint, /checkpoint — Save Pitch Progress, Steps, /checkpoint — Save Pitch Progress, Steps

### Community 225 - "test-helpers.mts"
Cohesion: 0.02
Nodes (128): blocked(), blockedText(), deps, fixture(), run(), PHASES, prompt(), repo (+120 more)

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "orca-reconcile.test.mts"
Cohesion: 0.13
Nodes (12): CheckSpec, CATALOG, complete(), deps, ENV, Fixture, git(), read() (+4 more)

### Community 229 - "pitch-archive.test.mts"
Cohesion: 0.28
Nodes (13): renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), killMidTransaction(), placeLedger(), read() (+5 more)

### Community 230 - "Phase 0: Shape"
Cohesion: 0.29
Nodes (7): Confirmation gate, Lite variant, Output, Phase 0: Shape, Purpose, Transition, Trigger

### Community 231 - "State"
Cohesion: 0.12
Nodes (17): preview(), State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the page drafts, Step 3a — Dependency star map (only when the user asks for it), Step 4 — Validate every page, then deliver, Step 5 — Report (+9 more)

### Community 232 - "Shipped: consolidation-schemas"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2a.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2a consolidation-schemas, Scope reconciliation (+2 more)

### Community 233 - "legacy-upgrades/instruction-compression.md"
Cohesion: 0.02
Nodes (92): Audit, fix, Plan, setup, test-strategy, ui-design, MCP servers: which vendor can reach what, One source, every vendor (+84 more)

### Community 234 - "AGENTS.md"
Cohesion: 0.14
Nodes (13): AGENTS.md, Architecture, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+5 more)

### Community 235 - "Add Skill"
Cohesion: 0.29
Nodes (6): Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use

### Community 236 - "Shipped: installed-sync"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2d.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2d installed-sync, Scope reconciliation (+2 more)

### Community 237 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 239 - "workflow-capture.mts"
Cohesion: 0.05
Nodes (64): Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent, CaptureResolver (+56 more)

### Community 240 - "Architecture Context"
Cohesion: 0.14
Nodes (12): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters, Architecture Context, Data Flow, Integrations (+4 more)

### Community 241 - ".claude/agents/planner.md"
Cohesion: 0.06
Nodes (30): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Sizing and Phasing (+22 more)

### Community 242 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 243 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.40
Nodes (5): Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), Audit-end gate, Controls, limitations and triage, Independence and evidence, Required checks completed

### Community 244 - "Source-review supplement: state-report-redesign"
Cohesion: 0.29
Nodes (7): Contract and docs, Historical contradictions, Limits and open items, Source-review supplement: state-report-redesign, Standing constraints, Verification history, What shipped

### Community 245 - "AI Workflow"
Cohesion: 0.07
Nodes (27): Audit evidence and exclusions, Checker limits and review provenance, Documentation ownership, Source-review supplement: readme-split, Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+19 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.05
Nodes (77): bodyHashOf(), LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, LedgerV2, AcceptedGap, assertPlainPath(), buildLedger() (+69 more)

### Community 248 - "Source-review supplement: unified-toon-config"
Cohesion: 0.14
Nodes (15): registerCoordinatorValidator(), registerEngineValidator(), registerIntegrationValidator(), Config schema (schemaVersion 2), Consequences, Historical contradictions, Critique history, Historical contradictions (+7 more)

### Community 249 - "Phase 1: Plan"
Cohesion: 0.12
Nodes (16): 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Blast-radius analysis, 7. Initialize hill chart, Activities (in order) (+8 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "Optional Orca vendor policy"
Cohesion: 0.15
Nodes (15): claude(), Fix table, Automatic start (every workflow phase), Contract check, Explicit runtime inspection, Inspect without execution, `integrations.orca` in `ai-workflow.toon` (schemaVersion 3), MCP routing (+7 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "orca-start.mts"
Cohesion: 0.11
Nodes (27): engineRange, ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget, decideStart(), Env, hasNormalBypass() (+19 more)

### Community 255 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 256 - "flow-render.mts"
Cohesion: 0.09
Nodes (38): inert, inertProse(), FlowReport, Cellish, checked(), count(), explainer(), FILE_NAMES (+30 more)

### Community 257 - "Instance-managed skills"
Cohesion: 0.22
Nodes (9): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+1 more)

### Community 260 - "opencode-service.mts"
Cohesion: 0.21
Nodes (14): commandOf(), defaultDeps(), freeOpencodePort(), FreeOptions, FreeResult, FreeStatus, isServe(), Listener (+6 more)

### Community 261 - "Done Work"
Cohesion: 0.06
Nodes (33): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+25 more)

### Community 264 - "Status"
Cohesion: 0.25
Nodes (7): Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 266 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 268 - "Pitch: 15-prompt-audit-decisions"
Cohesion: 0.20
Nodes (9): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 15-prompt-audit-decisions, Problem, Rabbit holes, Solution sketch, Track A (+1 more)

### Community 269 - "flow-report.mts"
Cohesion: 0.07
Nodes (50): captureFixture(), state(), REASONS, Format, PUBLISHED, Rendered, renderFormats(), applyReport() (+42 more)

### Community 270 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.06
Nodes (34): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), partial(), Next steps (what a sync cannot do for the project) (+26 more)

### Community 271 - "Eval Harness"
Cohesion: 0.18
Nodes (11): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+3 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.11
Nodes (18): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+10 more)

### Community 273 - "types.mts"
Cohesion: 0.04
Nodes (40): BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, outsideCode(), resolveClaudeEntry(), __dirname (+32 more)

### Community 274 - "/fix — Bug-Fix Entry"
Cohesion: 0.40
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 275 - "/search — Search Project Knowledge"
Cohesion: 0.04
Nodes (41): search, 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default) (+33 more)

### Community 277 - "Parked: 11c-state-request-chain (Track C of 11-state-multi-page)"
Cohesion: 0.29
Nodes (6): Parked: 11c-state-request-chain (Track C of 11-state-multi-page), Problem (still open), Re-shape idea (start here), Reusable from the parked build, Revive when, Why it was parked

### Community 278 - "toon-machine-data"
Cohesion: 0.06
Nodes (29): _comment, $schema, Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints (+21 more)

### Community 281 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 283 - "files"
Cohesion: 0.20
Nodes (10): files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use (+2 more)

### Community 284 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 286 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 289 - "Knowledge Index"
Cohesion: 0.33
Nodes (6): Decisions (43 entries, 43 accepted, 0 superseded, 0 deprecated), Entities (2 entries), Issues (91 entries), Knowledge Index, Patterns (75 entries), Traversal

### Community 290 - "Steps"
Cohesion: 0.14
Nodes (13): 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations, 8. Update usage log (+5 more)

### Community 293 - "Shipped: connected-process-graph"
Cohesion: 0.18
Nodes (11): Approval and closure, Approval receipt (p1.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P1 connected-process-graph, Scope reconciliation (+3 more)

### Community 294 - "Shipped: 15-prompt-audit-decisions, Track A"
Cohesion: 0.18
Nodes (10): Docs, Followups generated, Knowledge, No-gos honored, Note for merge, Rabbit holes, Scopes, Shipped: 15-prompt-audit-decisions, Track A (+2 more)

### Community 296 - "orca-start.test.mts"
Cohesion: 0.11
Nodes (18): MAX_OUTPUT_BYTES, RunOptions, base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL, env, example (+10 more)

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 307 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 308 - "Shipped: connected-memory-consolidation"
Cohesion: 0.40
Nodes (5): Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts

### Community 311 - "Audit: 15-prompt-audit-decisions, Track A"
Cohesion: 0.22
Nodes (8): Audit: 15-prompt-audit-decisions, Track A, code-reviewer (cycles 1 and 2), cross-pitch-conflict-checker (cycle 1), eval-runner (cycles 1 and 2), Evidence, Findings, security-reviewer (cycle 1), test-coverage-checker (cycle 1)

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

### Community 324 - "Deviations: 15-prompt-audit-decisions, Track A"
Cohesion: 0.22
Nodes (8): D1: part of S2 to S4 shipped early, in 2.81.2, D2: the baseline runs against the 2.81.1 text, D3: how the eval runs are launched, D4: diff base, D5: the eval reruns fixed fixtures, not rule text, D6: a third and fourth eval round, at /audit, D7: two should-fix findings deferred at /audit, Deviations: 15-prompt-audit-decisions, Track A

### Community 332 - "Source-review supplement: agent-model-sweep"
Cohesion: 0.18
Nodes (12): extractAgentProfile(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits, Historical contradictions, Knowledge and lessons, No-gos and resolved rabbit holes (+4 more)

### Community 334 - "Phase 5: Cooldown"
Cohesion: 0.06
Nodes (27): Cooldown, 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order) (+19 more)

### Community 338 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 340 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 345 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 350 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 351 - "workflow-doctor.mts"
Cohesion: 0.13
Nodes (18): Workflow Doctor, expectedVendors(), hasOnlyKeys(), isAccessCheckedAt(), isAccessHomes(), isMcpAccessData(), isMcpAccessRow(), isRecord() (+10 more)

### Community 352 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 353 - "workflow-capture.test.mts"
Cohesion: 0.09
Nodes (16): CAPTURE_REGISTRATIONS, CaptureHookGroup, captureSettings(), CONTEXT, metricTexts(), NOW, pitchDir(), withRoot() (+8 more)

### Community 355 - "Source-review supplement: state-fragment-sanitizer"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Design decisions, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-fragment-sanitizer, Standing constraints (+2 more)

### Community 362 - "orca-diff-admit.test.mts"
Cohesion: 0.16
Nodes (10): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+2 more)

### Community 367 - "4-ship.md"
Cohesion: 0.10
Nodes (15): Ship pitch, Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use (+7 more)

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (33): [1.2.0] - 2026-09-23, [1.2.1] - 2026-09-23, [2.0.0] - 2026-09-23, [2.11.0] - 2026-10-08, [2.16.1] - 2026-10-08, [2.18.0] - 2026-10-08, [2.22.5] - 2026-10-09, [2.28.0] - 2026-10-16 (+25 more)

### Community 378 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 394 - "Evals: 15-prompt-audit-decisions, Track A"
Cohesion: 0.40
Nodes (4): After the change: final text, Claude and OpenCode, 2026-12-12, Baseline: 2.81.1 text (`63f5465`), Claude, 2026-12-12, Evals: 15-prompt-audit-decisions, Track A, Finding for /audit

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 413 - "Log: 15-prompt-audit-decisions, Track A"
Cohesion: 0.50
Nodes (3): Log: 15-prompt-audit-decisions, Track A, S1: contract tests (2026-12-12), S2 and S3: rule text (2026-12-12)

### Community 418 - "Pattern: git run against a worker's tree executes worker code unless every command is guarded"
Cohesion: 0.06
Nodes (29): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Fix and rule, How it was missed (+21 more)

### Community 445 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 447 - "Source-review supplement: workflow-usage-metrics"
Cohesion: 0.33
Nodes (6): Audit triage and provenance, Contract limits (historical), Historical counts, Limitations, Scope and revision, Source-review supplement: workflow-usage-metrics

### Community 455 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 463 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.04
Nodes (40): Examples in Codebase, Failure mode this prevents, Issue: `test.skip` is a follow-up, not a finish, Prevention, Related Entries, Summary, What happened, Pattern: a golden dataset case counts only when a named test passes — and a skip is not a pass (+32 more)

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

## Knowledge Gaps
- **4159 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4154 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4616 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **142 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `mcp.mts`, `.project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md`, `Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason`, `Followups`, `orca-launch-gate.mts`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `archify-draft.mts`, `config-migrate.mts`, `Codex handoff — start here`, `token-tool.mts`, `mcp-json-entry.mts`, `ref_node_assert`, `review-bench.mts`, `token-usage-report.mts`, `runtime.test.mts`, `graphify.mts`, `orca-dispatch.mts`, `workspace-report.mts`, `config.test.mts`, `workflow-metrics-state.test.mts`, `workflow-metrics-state.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `orca-launch-gate.test.mts`, `session-ledger.mts`, `mcp-remove.mts`, `Pattern: local eval data must be gitignored alongside the dataset specs`, `mcp-install.mts`, `mcp-sync.mts`, `state-star-map.mts`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `skill-vendors.test.mts`, `skill-source.mts`, `orca-preflight.mts`, `flow-report.test.mts`, `graphify-relations.mts`, `metrics-lock.test.mts`, `facts-gather.mts`, `token-tool.test.mts`, `mcp-json-entry.test.mts`, `orca-reconcile.mts`, `review-bench.test.mts`, `orca-dispatch.test.mts`, `project-state.test.mts`, `skill-registry.mts`, `setup-validator.mts`, `browser-runtime.test.mts`, `stuck-uphill-detector.mts`, `workflow-doctor.test.mts`, `config.mts`, `project-state.mts`, `orca-run.mts`, `mcp-vendors.mts`, `outcome-record.mts`, `orca-run.test.mts`, `orca-start-codex-hook.mts`, `mcp-registry.mts`, `orca-ledger.mts`, `createNodeDeps`, `pre-ship-verify.mts`, `legacy-upgrade.mts`, `orca-eval-grader.test.mts`, `data-file.mts`, `orca-policy.mts`, `facts-project.test.mts`, `MCP servers: server list and access contract`, `Event contract`, `migrate.mts`, `facts-project.mts`, `bundle-sync.mts`, `consolidation-migrate.test.mts`, `orca-apply.mts`, `config-migrate.test.mts`, `skill-sync.mts`, `add-skill.test.mts`, `legacy-upgrade.test.mts`, `post-edit-check.mts`, `validate.test.mts`, `orca-apply.test.mts`, `skill-compress-guard.test.mts`, `changelog.test.mts`, `Source-review supplement: state-ai-authoring`, `test-helpers.mts`, `workflow-capture.mts`, `pitch-compress.mts`, `orca-start.mts`, `opencode-service.mts`, `flow-report.mts`, `types.mts`, `orca-start.test.mts`, `workflow-doctor.mts`, `workflow-capture.test.mts`, `orca-diff-admit.test.mts`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4159 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `README.md` be split into smaller, more focused modules?**
  _Cohesion score 0.029055136124456645 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `_followups.md`, `[1.1.0] - 2026-09-23`, `[2.10.0] - 2026-10-07`, `[2.12.0] - 2026-10-08`, `[2.14.0] - 2026-10-08`, `[2.58.1] - 2026-11-26`, `[2.16.0] - 2026-10-08`, `[2.24.0] - 2026-10-16`, `[2.23.0] - 2026-10-16`, `[2.29.0] - 2026-10-17`, `[2.31.7] - 2026-10-19`, `[2.3.0] - 2026-09-24`, `[2.47.0] - 2026-10-22`, `[2.50.1] - 2026-10-23`, `[2.52.1] - 2026-11-24`, `[2.63.0] - 2026-11-28`, `[2.35.0] - 2026-10-20`, `[2.31.2] - 2026-10-18`, `[2.40.0] - 2026-10-21`, `[2.21.0] - 2026-10-09`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.37.0] - 2026-10-20`, `[2.50.3] - 2026-11-23`, `[2.26.0] - 2026-10-16`, `[2.55.0] - 2026-11-25`, `[2.15.1] - 2026-10-08`, `[2.31.0] - 2026-10-17`, `[2.22.1] - 2026-10-09`, `[2.22.4] - 2026-10-09`, `[2.4.0] - 2026-09-25`, `[2.30.1] - 2026-10-17`, `[2.32.0] - 2026-10-19`, `[2.8.4] - 2026-09-26`, `[2.36.0] - 2026-10-20`, `[2.0.1] - 2026-09-23`, `[2.34.0] - 2026-10-19`, `[2.72.0] - 2026-12-08`, `[2.47.1] - 2026-10-22`, `[2.59.2] - 2026-11-26`, `[2.31.6] - 2026-10-19`, `[2.13.0] - 2026-10-08`, `[2.8.0] - 2026-09-25`, `[2.44.0] - 2026-10-22`, `[2.43.0] - 2026-10-22`, `[2.8.5] - 2026-09-26`, `[2.48.0] - 2026-10-22`, `[2.20.0] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[1.0.0] - 2026-09-23`, `[2.50.2] - 2026-11-23`, `[2.59.0] - 2026-11-26`, `[2.19.0] - 2026-10-08`, `[2.64.1] - 2026-11-29`, `[2.73.0] - 2026-12-08`, `[2.31.3] - 2026-10-18`, `[2.78.1] - 2026-12-10`, `[2.9.1] - 2026-10-07`, `[2.8.1] - 2026-09-25`, `[2.37.1] - 2026-10-20`, `[2.31.1] - 2026-10-18`, `[2.18.1] - 2026-10-08`, `[2.45.1] - 2026-10-22`, `[2.31.4] - 2026-10-18`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.42.0] - 2026-10-22`, `[2.54.0] - 2026-11-24`, `[2.56.0] - 2026-11-25`, `[2.77.0] - 2026-12-10`, `[2.78.0] - 2026-12-10`, `[2.59.1] - 2026-11-26`, `[2.70.0] - 2026-12-08`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.81.0] - 2026-12-11`, `[2.9.0] - 2026-10-07`, `[2.46.0] - 2026-10-22`, `[2.16.2] - 2026-10-08`, `[2.79.0] - 2026-12-10`, `[2.64.0] - 2026-11-28`, `[2.22.0] - 2026-10-09`, `[2.81.1] - 2026-12-11`, `[2.38.0] - 2026-10-21`, `[2.75.0] - 2026-12-10`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.43.1] - 2026-10-22`, `[2.17.0] - 2026-10-08`, `[2.1.0] - 2026-09-23`, `[2.49.0] - 2026-10-23`, `[2.53.0] - 2026-11-24`, `[2.20.1] - 2026-10-08`, `[2.67.0] - 2026-12-08`, `[2.2.0] - 2026-09-23`, `[2.76.0] - 2026-12-10`, `[2.35.1] - 2026-10-20`, `[2.69.0] - 2026-12-08`, `[2.66.0] - 2026-12-08`, `[2.74.0] - 2026-12-09`, `[2.73.1] - 2026-12-09`, `[2.59.3] - 2026-11-27`, `[2.79.1] - 2026-12-10`, `[2.80.0] - 2026-12-10`, `[2.82.0] - 2026-12-14`, `[2.22.2] - 2026-10-09`, `[1.1.1] - 2026-09-23`, `[2.11.1] - 2026-10-08`, `[2.19.1] - 2026-10-08`, `[2.30.0] - 2026-10-17`, `[2.41.0] - 2026-10-22`, `[2.8.3] - 2026-09-26`, `[2.39.0] - 2026-10-21`, `[2.65.0] - 2026-11-30`, `[2.51.0] - 2026-11-23`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.62.0] - 2026-11-28`, `[2.57.0] - 2026-11-25`, `[2.65.1] - 2026-11-30`, `[2.71.0] - 2026-12-08`, `[2.81.2] - 2026-12-11`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `createTestDeps()` (e.g. with `Boundary validator` and `Writing a script`) actually correct?**
  _`createTestDeps()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.03903508771929825 - nodes in this community are weakly interconnected._