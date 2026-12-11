# Graph Report - prompt-audit-pitches  (2026-12-11)

## Corpus Check
- 854 files · ~961,057 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 32 file(s) not represented in the graph (top: .toml 18, (none) 10, .toon 4)

## Summary
- 9033 nodes · 18393 edges · 458 communities (314 shown, 144 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 957 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `71784f82`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md
- mcp.mts
- .project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md
- Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine
- toon-machine-data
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
- orca-start.test.mts
- State multipage report: retained source detail
- review-bench.mts
- token-usage-report.mts
- Issue: a leftover OpenCode service stalls the workflow doctor
- graphify.mts
- review-bench.test.mts
- Eval Harness Skill
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- .project/knowledge/decisions/effective-sync-bases-and-bounded-font-discovery.md
- fail
- workspace-report.mts
- Observability Rules
- Performance Rules
- Pattern: local eval data must be gitignored alongside the dataset specs
- workflow-metrics-state.test.mts
- CI/CD & Deployment Rules
- workflow-metrics-state.mts
- orca-diff-admit.mts
- orca-contract.mts
- Review Checklist
- facts-sql.mts
- tempFixture
- /setup — Project Setup & Context Generation
- session-ledger.mts
- types.mts
- index.md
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
- Issue: Node's strip-only TypeScript mode rejects constructor parameter properties
- spawnSync
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- Issue: a skill installed in the source checkout ships to every synced project as a broken orphan
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- skill-source.mts
- Knowledge Graph
- Knowledge Graph
- orca-preflight.mts
- Model Routing Strategy
- createTestDeps
- graphify-relations.mts
- metrics-lock.test.mts
- facts-gather.mts
- token-tool.test.mts
- .project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md
- /sync — Sync Tasks with Notion
- Security Reviewer
- .cursor/agents/planner.md
- mcp-json-entry.test.mts
- toon-convert.test.mts
- facts-gather.test.mts
- Compaction record: orca-vendor-dispatch
- orca-dispatch.mts
- AI Tool Use Constraints & Enforcement
- semver-range.mts
- createFactsGather
- mcp.test.mts
- FsDeps
- toon-data.mts
- skill-registry.mts
- PitchCompressApi
- setup-validator.mts
- setup-validator.test.mts
- RuntimeDeps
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
- Compaction record: state-quoted-fonts
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- /setup — Project Setup & Context Generation
- mcp-vendors.mts
- sync
- graphify-refs.mts
- orca-run.test.mts
- Harness Integration Guide
- workflow-capture.mts
- Pattern: Allow-list untrusted labels at ingest, and again at the place they are rendered
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- convertV2
- config.test.mts
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- semver-range.test.mts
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
- /impact — Impact Analysis
- MCP servers: server list and access contract
- skill-compress-guard.test.mts
- migrate.mts
- Bug: [Short Description]
- facts-project.mts
- bundle-sync.mts
- skill-vendors.test.mts
- pitch-archive.test.mts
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
- Decision: how `/pitch-compress` decides a deletion is safe
- .project/status.md
- .claude/agents/eval-regression-projector.md
- Testing Rules
- Decision Title
- facts-ci.mts
- Steps
- .claude/skills/dependency-security/SKILL.md
- Build Error Resolver
- unified-toon-config leftovers (2026-10-16)
- runScript
- Source-review supplement: agent-model-sweep
- /sync — Sync Tasks with Notion
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- validUsage
- Build Error Resolver
- AGENTS.md
- Phase 2: Build
- legacy-upgrade.mts
- makeSync
- invariants.test.mts
- Decision Title
- Activities (in order)
- /test-strategy — Smart Testing
- workflow-contracts.test.mts
- .claude/agents/test-coverage-checker.md
- validate.test.mts
- orca-apply.test.mts
- ADR-NNNN: [Decision Title]
- workflow-capture.ts
- workflow-doctor.mts
- Internationalization (i18n) Rules
- StatLike
- ref_node_assert
- .cursor/agents/architect.md
- 4. Design recommendations
- Refactor & Dead Code Cleaner
- Project Kickoff
- Project Kickoff
- changelog.test.mts
- Source-review supplement: ts-runtime-injection
- Pitch Compress
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- Codex Orca coordinator parity: retained source evidence
- OpenCode + Orca Handoff
- Plan: {slug}
- Feature: [Feature Name]
- entry-import.mts
- docs-links.mts
- .claude/agents/cross-pitch-projector.md
- orca-reconcile.test.mts
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- migrate.test.mts
- Bundle Sync
- secret-patterns.mts
- Shipped: consolidation-schemas
- legacy-upgrades/instruction-compression.md
- AGENTS.md
- State report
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
- copyDoctorFixture
- pitch-compress.mts
- loadConfig
- Phase 1: Plan
- AI-Assisted Development Workflow
- Compaction record: fix-workflow-runner-env
- Runs
- Pitch: connected-memory-consolidation
- runDirect
- Compaction record: orca-vendor-reconcile-integration
- flow-render.mts
- Instance-managed skills
- Metrics report dimensions: retained source detail
- Version Log & Bundle Sync
- createNodeDeps
- Done Work
- Status
- [2.58.1] - 2026-11-26
- Status
- project/records/shipped/_template.md
- .cursor/agents/code-reviewer.md
- [2.16.0] - 2026-10-08
- Pitch: 15-prompt-audit-decisions
- flow-report.mts
- Plan: connected-memory-consolidation
- .claude/skills/add-skill/SKILL.md
- SETUP — Portable AI Development Workflow
- test-helpers.mts
- /fix — Bug-Fix Entry
- /search — Search Project Knowledge
- [2.24.0] - 2026-10-16
- Parked: 11c-state-request-chain (Track C of 11-state-multi-page)
- .claude/agents/eval-runner.md
- Lossless projection in replace-style upserts
- Pitch: 14-graph-reference-limit
- .claude/agents/knowledge-historian.md
- decision
- Add Skill
- Closing criteria requiring an owner decision
- Anti-Patterns
- Source-review supplement: fix-orca-dispatch-resume-gate
- Stack Context
- .project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md
- Entity: Graphify (knowledge-graph front end)
- Audit cycle 1 — connected-memory-consolidation (P1 and P2a)
- Optional Orca vendor policy
- [2.16.1] - 2026-10-08
- Shipped: connected-process-graph
- [2.2.0] - 2026-09-23
- .claude/skills/critique/SKILL.md
- Ship knowledge extraction and incident triage
- Pattern: a source scanner fails closed on whatever it cannot read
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
- files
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
- [2.80.0] - 2026-12-10
- Hill chart: 15-prompt-audit-decisions, Track A
- .project/context/README.md
- [2.22.4] - 2026-10-09
- Phase 5: Cooldown
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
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
- Critique
- [2.18.0] - 2026-10-08
- code
- [2.47.1] - 2026-10-22
- [2.59.2] - 2026-11-26
- [2.31.6] - 2026-10-19
- [2.79.1] - 2026-12-10
- orca-diff-admit.test.mts
- [2.13.0] - 2026-10-08
- [2.8.0] - 2026-09-25
- [2.44.0] - 2026-10-22
- [2.43.0] - 2026-10-22
- [2.8.5] - 2026-09-26
- stack.md
- [2.48.0] - 2026-10-22
- [2.20.0] - 2026-10-08
- Changelog
- Log: 14-graph-reference-limit
- [2.20.1] - 2026-10-08
- [2.6.0] - 2026-09-25
- [1.0.0] - 2026-09-23
- [1.1.0] - 2026-09-23
- [2.50.0] - 2026-10-23
- [2.16.2] - 2026-10-08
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
- .project/records/shipped/_template.md
- [2.31.1] - 2026-10-18
- [2.50.1] - 2026-10-23
- [2.3.0] - 2026-09-24
- Hill chart: {slug}
- [2.18.1] - 2026-10-08
- [2.1.0] - 2026-09-23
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
- Pattern: git run against a worker's tree executes worker code unless every command is guarded
- [2.25.0] - 2026-10-16
- [2.15.0] - 2026-10-08
- [2.14.1] - 2026-10-08
- [2.81.0] - 2026-12-11
- [2.9.0] - 2026-10-07
- [2.46.0] - 2026-10-22
- [2.47.0] - 2026-10-22
- [2.10.0] - 2026-10-07
- [2.52.1] - 2026-11-24
- [2.22.5] - 2026-10-09
- [2.60.0] - 2026-11-27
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
- [2.35.1] - 2026-10-20
- [2.49.0] - 2026-10-23
- [2.53.0] - 2026-11-24
- Bundle Sync
- [2.59.3] - 2026-11-27
- [2.67.0] - 2026-12-08
- .claude/skills/ship-pitch/SKILL.md
- Pitch compaction: retained delivery and safety history
- [2.76.0] - 2026-12-10
- [2.61.0] - 2026-11-28
- [2.69.0] - 2026-12-08
- .claude/skills/pitch-compress/SKILL.md
- [2.66.0] - 2026-12-08
- [2.74.0] - 2026-12-09
- [2.73.1] - 2026-12-09
- [2.22.2] - 2026-10-09
- [2.39.0] - 2026-10-21
- [2.65.0] - 2026-11-30
- Hill chart: {slug}
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- [2.57.0] - 2026-11-25
- [2.65.1] - 2026-11-30
- [2.8.3] - 2026-09-26
- [2.22.3] - 2026-10-09
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 191 edges
2. `Changelog` - 139 edges
3. `createTestDeps()` - 127 edges
4. `createNodeDeps()` - 121 edges
5. `Followups` - 111 edges
6. `tempFixture()` - 101 edges
7. `main()` - 84 edges
8. `createPitchCompress()` - 70 edges
9. `spawnSync()` - 60 edges
10. `FsDeps` - 58 edges

## Surprising Connections (you probably didn't know these)
- `Context` --references--> `claude()`  [INFERRED]
  .project/knowledge/decisions/opencode-agent-id-comes-from-the-installed-agent-list.md → ai-framework/hooks/scripts/workflow-capture.test.mts
- `Install flow` --references--> `files()`  [INFERRED]
  .claude/skills/add-skill/SKILL.md → ai-framework/scripts/add-skill.test.mts
- `Install flow` --references--> `files()`  [INFERRED]
  .cursor/skills/add-skill/SKILL.md → ai-framework/scripts/add-skill.test.mts
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts
- `P2d-S2 implementation and test strategy (2026-10-22)` --references--> `legacyInventory()`  [INFERRED]
  .project/records/consolidation/plan.md → ai-framework/scripts/consolidation-migrate.mts

## Import Cycles
- None detected.

## Communities (458 total, 144 thin omitted)

### Community 0 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.05
Nodes (44): Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References, Summary, Why not the alternatives, Decision: setup detects the project state and asks when it cannot be sure, Limits (+36 more)

### Community 1 - "mcp.mts"
Cohesion: 0.04
Nodes (97): absentWithLegacy(), ACCESS_HOME_LABELS, ACCESS_PATH, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, AccessResult, AccessWrite (+89 more)

### Community 2 - ".project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md"
Cohesion: 0.03
Nodes (64): node(), Decision: shared compaction recovery context and trusted directories, Issue: hand-written fixtures that list the contract broke four times as the contract grew, What helped, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause (+56 more)

### Community 3 - "Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine"
Cohesion: 0.07
Nodes (23): test-strategy, Issue: a headless CLI can work in the wrong directory even when the process cwd is right, Prevention, Solution, Summary, Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine, Rule, Summary (+15 more)

### Community 4 - "toon-machine-data"
Cohesion: 0.07
Nodes (29): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+21 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (78): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+70 more)

### Community 6 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 7 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.03
Nodes (78): Consequences, Context, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives, Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership (+70 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.06
Nodes (58): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf() (+50 more)

### Community 10 - "main"
Cohesion: 0.14
Nodes (49): hasRawHook(), hooksDir(), inspectWorkflowEnv(), main(), absolute(), checkAgent(), checkCavemanState(), checkClaudeCaptureWiring() (+41 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.04
Nodes (70): main(), allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, CHART_DATA (+62 more)

### Community 12 - "archify-draft.mts"
Cohesion: 0.13
Nodes (22): ArchifyDraftError, ChainLink, codeOf(), count(), countBy(), createExclusive(), MarkerState, publishMarker() (+14 more)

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
Cohesion: 0.09
Nodes (22): Before Each Skill Runs, Context Loading Priority, Context Loading Protocol, Context Management, Context Pruning Strategies, Context Search vs Bulk Load, Cross-Session Memory, Integration with Workflow (+14 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (27): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+19 more)

### Community 20 - "graphify.test.mts"
Cohesion: 0.09
Nodes (23): RAW_HOOK_END, RAW_HOOK_START, BASE_GRAPH, cleanTree(), decisionTree(), deps, entry(), errorsOf() (+15 more)

### Community 21 - "orca-start.test.mts"
Cohesion: 0.06
Nodes (36): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+28 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.04
Nodes (49): CLI, grader and live-smoke status, collect(), valid(), state report hardening leftovers (audit cycles 2-3 of state-multipage-report, 2026-10-08), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above) (+41 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.08
Nodes (54): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+46 more)

### Community 24 - "token-usage-report.mts"
Cohesion: 0.08
Nodes (41): LedgerSpan, archifyInstalled(), formatTokens(), usd(), Cost, MESSAGES, RunOptions, UsageRow (+33 more)

### Community 25 - "Issue: a leftover OpenCode service stalls the workflow doctor"
Cohesion: 0.10
Nodes (19): Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References, Summary, Issue: a leftover OpenCode service stalls the workflow doctor, Prevention (+11 more)

### Community 26 - "graphify.mts"
Cohesion: 0.06
Nodes (45): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+37 more)

### Community 27 - "review-bench.test.mts"
Cohesion: 0.11
Nodes (20): CANARY, checkGitScenario(), Env, git(), gitScenario(), GUARD_GIT, here, markerProgram() (+12 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.05
Nodes (39): eval-harness, 1. Code-Based Grader, 1. Define (Before Coding), 2. Implement, 2. Model-Based Grader, 3. Evaluate, 3. Human Grader, 4. Report (+31 more)

### Community 29 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.04
Nodes (55): Consequences, Context, Decision, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Consequences, Decision (+47 more)

### Community 30 - ".project/knowledge/decisions/effective-sync-bases-and-bounded-font-discovery.md"
Cohesion: 0.11
Nodes (15): Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix (+7 more)

### Community 31 - "fail"
Cohesion: 0.26
Nodes (10): DataError, fail(), parseCells(), parseData(), parseScalar(), Reader, readHeader(), readKey() (+2 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.08
Nodes (42): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+34 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (22): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+14 more)

### Community 35 - "Pattern: local eval data must be gitignored alongside the dataset specs"
Cohesion: 0.03
Nodes (68): Issue: a mutant that removes a loop's stall guard hangs an unbounded test run, Prevention, Resolution, Summary, Issue: a killed in-place mutation script leaves the source mutated, Prevention, Resolution, Summary (+60 more)

### Community 36 - "workflow-metrics-state.test.mts"
Cohesion: 0.16
Nodes (16): blankState(), SCHEMA_VERSION, apply(), at(), capture(), credited(), event(), handEditedFrontier() (+8 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-state.mts"
Cohesion: 0.06
Nodes (68): activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode(), blankPhaseNode() (+60 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.09
Nodes (31): ADMIT_BUDGET_MS, admitDiff(), AdmitOptions, AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder (+23 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (34): buildSnapshot(), byteLength(), checkUsedAgainstSnapshot(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot (+26 more)

### Community 41 - "Review Checklist"
Cohesion: 0.29
Nodes (7): Best Practices (LOW), Code Quality (HIGH), Frontend Framework Patterns (HIGH), Node.js/Backend Patterns (HIGH), Performance (MEDIUM), Review Checklist, Security (CRITICAL)

### Community 42 - "facts-sql.mts"
Cohesion: 0.13
Nodes (22): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+14 more)

### Community 43 - "tempFixture"
Cohesion: 0.08
Nodes (20): withRoot(), project(), project(), workflowProject(), SqlFile, BIG, cpuClock(), CpuSource (+12 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "session-ledger.mts"
Cohesion: 0.18
Nodes (23): appendLedgerRow(), exact(), isVendor(), lastContext(), LEDGER_FILE, LEDGER_MAX_BYTES, LedgerEvent, LedgerRow (+15 more)

### Community 46 - "types.mts"
Cohesion: 0.05
Nodes (48): JsonRemoveTarget, RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused() (+40 more)

### Community 47 - "index.md"
Cohesion: 0.02
Nodes (118): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Decision: the kickoff ships without a saved draft, Summary (+110 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.06
Nodes (53): buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor(), headerVariable(), INSTALL_NEXT_STEP (+45 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (92): applyInstall(), McpDataRefusal, refuse(), RemoveCode, RemoveStatus, APPLY_FIX_LINES, ApplyOptions, ApplyRefusalCode (+84 more)

### Community 50 - "state-star-map.mts"
Cohesion: 0.11
Nodes (35): ARCHIFY_BIN, readPinned(), ReportDir, apply(), build(), CONFIG_FILE, excludeConfig(), HEAP (+27 more)

### Community 51 - "project-state.test.mts"
Cohesion: 0.12
Nodes (23): capabilityMutant(), mutant(), MAX_SCAN_DEPTH, MAX_SCAN_ENTRIES, accessSync(), addFile(), assertState(), bundle (+15 more)

### Community 52 - "/impact — Impact Analysis"
Cohesion: 0.11
Nodes (15): impact, 1. Load the draft plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate (+7 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.08
Nodes (40): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+32 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.05
Nodes (72): Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence(), CopyResult (+64 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (71): Agg, Bounds, cells(), child(), cmp(), count(), entries(), exactPhase() (+63 more)

### Community 56 - "_followups.md"
Cohesion: 0.03
Nodes (51): State, Reports, Structure, Consequences, Decision: how Orca starts automatically on workflow phases, Context, Decision, Decision: one `ai-workflow.toon`, schemaVersion 2, Orca nested under `integrations.orca` (+43 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (66): Failure mode this prevents, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare() (+58 more)

### Community 58 - "Issue: Node's strip-only TypeScript mode rejects constructor parameter properties"
Cohesion: 0.17
Nodes (12): Issue: a read-access check only tested that the file existed, Prevention, Root Cause, Solution, Summary, Symptoms, Issue: Node's strip-only TypeScript mode rejects constructor parameter properties, Prevention (+4 more)

### Community 59 - "spawnSync"
Cohesion: 0.06
Nodes (47): fixture(), run(), flags, repo, script, testDeps, tmpdir(), ADD_SKILL (+39 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.07
Nodes (29): mode(), Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence, Compaction record: orca-vendor-foundation (+21 more)

### Community 62 - "Issue: a skill installed in the source checkout ships to every synced project as a broken orphan"
Cohesion: 0.04
Nodes (43): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Issue: a new install kept this bundle's own project description and passed validation, Prevention, Root Cause, Solution (+35 more)

### Community 63 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.04
Nodes (59): Consequences, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision: how the default-skills machinery attributes, guards, and reports readiness, References, Summary, Consequences (+51 more)

### Community 64 - "skill-source.mts"
Cohesion: 0.13
Nodes (23): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+15 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "orca-preflight.mts"
Cohesion: 0.04
Nodes (68): Probe child process policy, refusal(), BriefResult, CONTROL, Env, InstalledAgentsOptions, isWorkerContext(), Json (+60 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.20
Nodes (10): Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy, Phase-to-Model Mapping (new pipeline), Portable Provider Defaults, Recommended-tier banners (advisory) (+2 more)

### Community 69 - "createTestDeps"
Cohesion: 0.08
Nodes (33): captureSettings(), pitchDir(), withRoot(), deps, apply(), bytes(), FsOverrides, full() (+25 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.08
Nodes (38): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+30 more)

### Community 71 - "metrics-lock.test.mts"
Cohesion: 0.08
Nodes (34): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+26 more)

### Community 72 - "facts-gather.mts"
Cohesion: 0.06
Nodes (35): Depth, Facts, INERT, Limits, REPORT_DIRECTORY, STATUSES, AGENT_PHASES, Answer (+27 more)

### Community 73 - "token-tool.test.mts"
Cohesion: 0.09
Nodes (23): CONFIG_PATH, encodeClaudeProjectPath(), MAX_OUTPUT_BYTES, OTHER_MODEL, archifyBin, base, claudeFor(), field() (+15 more)

### Community 74 - ".project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md"
Cohesion: 0.05
Nodes (39): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Decision, Decision: workflow checks treat the checked project as data (+31 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.10
Nodes (16): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+8 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - ".cursor/agents/planner.md"
Cohesion: 0.17
Nodes (11): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Sizing and Phasing (+3 more)

### Community 78 - "mcp-json-entry.test.mts"
Cohesion: 0.08
Nodes (46): directory(), addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonAddResult (+38 more)

### Community 79 - "toon-convert.test.mts"
Cohesion: 0.18
Nodes (15): dataEquals(), Conversion, convertOne(), formatMeasure(), main(), measure, deps, project() (+7 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (20): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+12 more)

### Community 81 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 82 - "orca-dispatch.mts"
Cohesion: 0.04
Nodes (106): homeLabel(), ACCESS_VENDOR, AccessPass, blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport(), coordinatorFinished() (+98 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "semver-range.mts"
Cohesion: 0.13
Nodes (21): Model configuration, bump(), Comparator, desugar(), isDigit(), isPlain(), low(), MAX_VERSION_LENGTH (+13 more)

### Community 85 - "createFactsGather"
Cohesion: 0.16
Nodes (28): Knowledge Graph, Facts contract (`schemaVersion: 1`), createFactsGather(), buildPages(), clean(), cli(), explainer(), gather() (+20 more)

### Community 86 - "mcp.test.mts"
Cohesion: 0.05
Nodes (41): AccessFileData, CheckReportPrinted, ConnectReport, base, ConnectRun, mcpToon(), noChild(), setup() (+33 more)

### Community 87 - "FsDeps"
Cohesion: 0.03
Nodes (57): What it reads, and what it never does, BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps() (+49 more)

### Community 88 - "toon-data.mts"
Cohesion: 0.14
Nodes (25): toon(), DATA_GRAMMAR_VERSION, DATA_HEADER, dataErrorCodes, DataProblem, encodeArray(), encodeData(), encodeObject() (+17 more)

### Community 89 - "skill-registry.mts"
Cohesion: 0.09
Nodes (34): acquire(), cleanup(), codeOf(), Created, defaultDeps(), fromBase64(), Journal, json() (+26 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (34): MAX_LEDGER_BYTES, parseUntrusted(), runWorkflow(), bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry (+26 more)

### Community 92 - "setup-validator.test.mts"
Cohesion: 0.12
Nodes (12): BUNDLE_ROOT, bundleSetup, bunProbe, healthy(), libs, ok(), realReport(), Report (+4 more)

### Community 93 - "RuntimeDeps"
Cohesion: 0.07
Nodes (38): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+30 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.10
Nodes (33): urlPath(), bunProbe, CaptureGroup, captureMiswirings, captureSettings(), captureWiring(), Check, checks() (+25 more)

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
Cohesion: 0.05
Nodes (55): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultOrca(), engineValidators, expectBoolean(), expectInteger(), expectString() (+47 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.06
Nodes (41): legacyInventory(), checkEntry(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS, FileAccount (+33 more)

### Community 100 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 101 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 102 - "upgrade.test.mts"
Cohesion: 0.08
Nodes (31): assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig(), nodeExecutable, oldProject() (+23 more)

### Community 103 - "project-state.mts"
Cohesion: 0.14
Nodes (28): BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, hasBundleSetup() (+20 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.12
Nodes (12): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+4 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "Compaction record: state-quoted-fonts"
Cohesion: 0.17
Nodes (12): Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+4 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.08
Nodes (51): Assignment, DispatchOptions, report(), bad(), checkCatalog(), CliError, collectInput(), Command (+43 more)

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
Nodes (83): runCli(), advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig, CodexProbeEntry (+75 more)

### Community 112 - "sync"
Cohesion: 0.09
Nodes (27): Entry fingerprints, `install`, Official MCP registry: `find`, `inspect`, `install`, Ownership ledger: `.project/mcp/managed.json`, Removal journal: `.project/mcp/journal.json`, `sync --apply --plan <digest>`, `sync`: preview of adopt and remove, Dispatch core (opt-in, library only) (+19 more)

### Community 113 - "graphify-refs.mts"
Cohesion: 0.07
Nodes (35): DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveOutcomeRefs(), deriveRefs(), DeriveResult, dropHubTargets() (+27 more)

### Community 114 - "orca-run.test.mts"
Cohesion: 0.10
Nodes (20): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, INSTALLED_AGENTS, Obj (+12 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, Orca coordinator startup (+3 more)

### Community 116 - "workflow-capture.mts"
Cohesion: 0.07
Nodes (50): Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent, CaptureResolver (+42 more)

### Community 117 - "Pattern: Allow-list untrusted labels at ingest, and again at the place they are rendered"
Cohesion: 0.03
Nodes (82): _comment, $schema, Consequences, Decision, Decision: the pinned ccusage report is the only token source, Summary, Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file (+74 more)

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
Cohesion: 0.07
Nodes (29): errorCodes, MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE, MCP_SERVER_ID, MCP_SOURCE, MCP_TRANSPORTS (+21 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.11
Nodes (16): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility, Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit (+8 more)

### Community 125 - "semver-range.test.mts"
Cohesion: 0.15
Nodes (16): compareVersions(), holds(), MAX_RANGE_LENGTH, parseRange(), satisfies(), fixtures, testDeps, Decisions and deviations (+8 more)

### Community 126 - "mcp-registry.mts"
Cohesion: 0.06
Nodes (60): argumentsBlock(), cleanText(), CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, describeForm(), Doc (+52 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.06
Nodes (60): ATTEMPT_PREFIX, authorizedPathsOverlap(), canonical(), ClaimResult, COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger(), acquireIntegration() (+52 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "entry.mts"
Cohesion: 0.05
Nodes (58): Harness, fs(), discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options (+50 more)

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
Nodes (42): addedLines(), addedSecrets(), asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource (+34 more)

### Community 134 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load what changed, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 135 - "connected-memory-consolidation"
Cohesion: 0.15
Nodes (7): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, baseline.mts, Measurement scripts: connected-memory-consolidation, precision.mts, connected-memory-consolidation

### Community 136 - ".claude/skills/knowledge-health/SKILL.md"
Cohesion: 0.10
Nodes (15): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+7 more)

### Community 137 - "consolidation-migrate.mts"
Cohesion: 0.05
Nodes (75): Change, ensureDirectory(), errorCode(), inspect(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES, migrate() (+67 more)

### Community 138 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 139 - "orca-eval-grader.test.mts"
Cohesion: 0.05
Nodes (49): Switch: `AI_WORKFLOW_ORCA_MULTI_AGENT`, DispatchOutcome, dispatchScope(), dispatchWithRetries(), needsOutcome(), ReportOutcome, resumeExisting(), DATASET_FILE (+41 more)

### Community 140 - "data-file.mts"
Cohesion: 0.15
Nodes (25): candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult, errno() (+17 more)

### Community 141 - "installed-upgrade.test.mts"
Cohesion: 0.17
Nodes (19): `connect`, baseline(), command(), deps, durableHashes(), exists(), flags, git() (+11 more)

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

### Community 149 - "README.md"
Cohesion: 0.03
Nodes (69): Bundle Sync, Manage MCP, Design notes, Managed-write safety and interrupted compaction, Set up, Copied bundle identity, File reads, Output and helpers (+61 more)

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

### Community 154 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the draft plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 155 - "MCP servers: server list and access contract"
Cohesion: 0.19
Nodes (14): Access data: `.project/mcp/access.json`, `check`: probes, `list --json`, MCP servers: server list and access contract, Names only, Reading rules, `recover`, Vendor MCP configs are project instance data (+6 more)

### Community 156 - "skill-compress-guard.test.mts"
Cohesion: 0.21
Nodes (8): canCompress(), CompressVerdict, defaultDeps(), PROTECTED_DIRS, pythonAvailable(), resolveReal(), testDeps, Examples in Codebase

### Community 157 - "migrate.mts"
Cohesion: 0.34
Nodes (13): addMissingHooks(), FILES, groupScripts(), isRecord(), migrateHooks(), migrateInstanceEntries(), migratePlugins(), pruneRetiredHooks() (+5 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "facts-project.mts"
Cohesion: 0.11
Nodes (40): Project depth (pitch `state-project-depth`), Fact, Status, createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces() (+32 more)

### Community 160 - "bundle-sync.mts"
Cohesion: 0.09
Nodes (27): argValue(), BaseLookup, classify(), colors, commandFailure(), Digest, Flagged, FLAGGED_FILES (+19 more)

### Community 161 - "skill-vendors.test.mts"
Cohesion: 0.05
Nodes (48): projectIgnoreRules(), isBundleSetup(), context(), Registry, RegistryEntry, snapshot, AdapterFile, cursorMirrors() (+40 more)

### Community 162 - "pitch-archive.test.mts"
Cohesion: 0.29
Nodes (13): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), placeLedger(), read() (+5 more)

### Community 163 - "orca-apply.mts"
Cohesion: 0.09
Nodes (37): AdmittedEntry, AdmittedWorker, applyAdmitted(), ApplyOptions, ApplyResult, Ctx, entryPaths(), ENV_ALLOWLIST (+29 more)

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
Cohesion: 0.22
Nodes (9): Keep a pitch small while it is built, Pitch Compress, Restore, Step 1 — Inventory, Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed), Step 6 — Remove (only after approval), The one rule this whole skill exists to enforce (+1 more)

### Community 169 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.17
Nodes (12): Compaction record: bundle-sync-marker-fix, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+4 more)

### Community 170 - "plan"
Cohesion: 0.11
Nodes (23): Codex Orca coordination, Choose the script runtime, Configuration, Orca mode (multi-agent), How to improve this flow, Beyond the core pipeline, The pipeline, OpenCode (+15 more)

### Community 171 - "config-migrate.test.mts"
Cohesion: 0.10
Nodes (12): BACKUP_DIR, STATE_FILE, after(), deps, LEGACY, MCP_TOON, POLICY, project() (+4 more)

### Community 172 - "skill-sync.mts"
Cohesion: 0.04
Nodes (67): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, { discoverVendors, adapters }, globalLink(), { identity, inspectSource } (+59 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.03
Nodes (63): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+55 more)

### Community 176 - ".project/status.md"
Cohesion: 0.08
Nodes (15): checkpoint, resume, switch, /checkpoint — Save Pitch Progress, Steps, Parallel pitches, Steps, /switch — Switch Pitches (+7 more)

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

### Community 185 - "runScript"
Cohesion: 0.06
Nodes (33): blocked(), blockedText(), deps, fixture(), run(), PHASES, prompt(), repo (+25 more)

### Community 186 - "Source-review supplement: agent-model-sweep"
Cohesion: 0.18
Nodes (12): extractAgentProfile(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits, Historical contradictions, Knowledge and lessons, No-gos and resolved rabbit holes (+4 more)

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

### Community 191 - "validUsage"
Cohesion: 0.11
Nodes (40): FsConstants, count(), date(), keysAre(), normalizeEvent(), object(), recordDroppedCapture(), scopeKey() (+32 more)

### Community 192 - "Build Error Resolver"
Cohesion: 0.18
Nodes (11): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Quick Recovery (+3 more)

### Community 193 - "AGENTS.md"
Cohesion: 0.14
Nodes (12): Architecture, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode), Subagents (+4 more)

### Community 194 - "Phase 2: Build"
Cohesion: 0.12
Nodes (17): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Optional Orca coordination, Output (+9 more)

### Community 195 - "legacy-upgrade.mts"
Cohesion: 0.10
Nodes (43): projectNames(), readProjectBytes(), readProjectText(), legacyEntries(), destinationPath(), destinationRefusal(), apply(), ApplyOptions (+35 more)

### Community 196 - "makeSync"
Cohesion: 0.20
Nodes (29): codeOf(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath(), caseRenamePaths(), compareDir(), compareFlagged() (+21 more)

### Community 197 - "invariants.test.mts"
Cohesion: 0.05
Nodes (34): bunApi, BunHasher, createBunDeps(), transformSync(), UntrustedParse, ADAPTERS, boundaryFindings(), files (+26 more)

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.12
Nodes (16): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+8 more)

### Community 200 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load what changed, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 201 - "workflow-contracts.test.mts"
Cohesion: 0.25
Nodes (7): auditRequirements(), buildRequirements(), { fs, path }, kickoffHeadings(), kickoffSection(), read(), ROOT

### Community 202 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 203 - "validate.test.mts"
Cohesion: 0.13
Nodes (15): createValidator(), lex(), MAX_SOURCE_BYTES, scan(), suggestions, base, check(), evasions (+7 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 206 - "workflow-capture.ts"
Cohesion: 0.23
Nodes (12): CAPTURED_EVENTS, hook(), recordCapture(), skillPayload(), subscribe(), V1PluginContext, V1ToolInput, V2Event (+4 more)

### Community 207 - "workflow-doctor.mts"
Cohesion: 0.10
Nodes (21): Changelog, expectedVendors(), hasOnlyKeys(), isAccessCheckedAt(), isAccessHomes(), isMcpAccessData(), isMcpAccessRow(), isRecord() (+13 more)

### Community 208 - "Internationalization (i18n) Rules"
Cohesion: 0.20
Nodes (10): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+2 more)

### Community 209 - "StatLike"
Cohesion: 0.22
Nodes (8): Existing, Prior, Pinned, PinnedDirectory, ensureParents(), Location, Location, StatLike

### Community 210 - "ref_node_assert"
Cohesion: 0.05
Nodes (34): main(), base, notice(), AGENTS_DIR, ALLOWED_PROFILES, BUNDLE_ROOT, testDeps, ALLOWED (+26 more)

### Community 211 - ".cursor/agents/architect.md"
Cohesion: 0.22
Nodes (8): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Decision Records (ADRs), Architecture Review Process, Sources, Your Role

### Community 212 - "4. Design recommendations"
Cohesion: 0.15
Nodes (12): 1. Is the "disconnected files" problem real?, 2. What already works (extend, do not replace), 3. What fails the brief, 4.1 Process connections (capability 1), 4.2 Where consolidation lives (capability 2), 4.4 Selective retention (capability 3), 4.5 Retirement and recovery (capability 4), 4.6 Graph and /state (capability 5) (+4 more)

### Community 213 - "Refactor & Dead Code Cleaner"
Cohesion: 0.17
Nodes (12): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+4 more)

### Community 214 - "Project Kickoff"
Cohesion: 0.15
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 215 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 216 - "changelog.test.mts"
Cohesion: 0.17
Nodes (21): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+13 more)

### Community 217 - "Source-review supplement: ts-runtime-injection"
Cohesion: 0.33
Nodes (6): Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons

### Community 218 - "Pitch Compress"
Cohesion: 0.22
Nodes (9): Keep a pitch small while it is built, Pitch Compress, Restore, Step 1 — Inventory, Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed), Step 6 — Remove (only after approval), The one rule this whole skill exists to enforce (+1 more)

### Community 219 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.03
Nodes (65): shape-lite, Arguments, Guardrails, Shape Lite, Steps, Transition, When to use, Arguments (+57 more)

### Community 220 - "Codex Orca coordinator parity: retained source evidence"
Cohesion: 0.20
Nodes (10): Audit method and attribution, Codex Orca coordinator parity: retained source evidence, Coverage and guard lessons, Findings and dispositions, Historical discrepancies and durable drift, Host and bootstrap limits, Knowledge and followups, Per-review evidence limits (+2 more)

### Community 221 - "OpenCode + Orca Handoff"
Cohesion: 0.18
Nodes (11): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+3 more)

### Community 222 - "Plan: {slug}"
Cohesion: 0.22
Nodes (8): Exit criteria per scope (machine-checkable, ≥1 per scope), Living-spec deviations log, Parallel dispatch plan, Plan: {slug}, Risks (inherited from pitch rabbit holes), S1 — {name}, Scopes, Wireframes (UI scopes only, light)

### Community 223 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 224 - "entry-import.mts"
Cohesion: 0.24
Nodes (9): BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, outsideCode(), resolveClaudeEntry(), Symptom (+1 more)

### Community 225 - "docs-links.mts"
Cohesion: 0.22
Nodes (13): anchorsOf(), BrokenLink, checkLinks(), defaultDeps(), LinkReport, linksOf(), main(), slug() (+5 more)

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "orca-reconcile.test.mts"
Cohesion: 0.08
Nodes (21): Bounds and failures, Event contract, Hook-to-event mapping, Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics (+13 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.12
Nodes (17): consolidation(), partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record (+9 more)

### Community 229 - "migrate.test.mts"
Cohesion: 0.24
Nodes (7): fixture(), readFileSync(), settings, sourceSettings, testDeps, tmpdir(), write()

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
Cohesion: 0.03
Nodes (58): Audit, fix, setup, Bundle default skills, Caveman mode, Coverage: every skill and every agent, 1. Current State Analysis, 2. Requirements Gathering (+50 more)

### Community 234 - "AGENTS.md"
Cohesion: 0.14
Nodes (13): AGENTS.md, Architecture, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+5 more)

### Community 235 - "State report"
Cohesion: 0.07
Nodes (26): Dependency star map (Track B), Failure modes, How it is run here, Ownership and reset, Pages (pitch `11-state-multi-page`), Pinned Archify, Related, Run it (+18 more)

### Community 236 - "Shipped: installed-sync"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2d.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2d installed-sync, Scope reconciliation (+2 more)

### Community 237 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 238 - "AI Workflow"
Cohesion: 0.15
Nodes (13): AI Workflow, Configuration, Contributing, Documentation, Features, How it works, License, Project layout (+5 more)

### Community 239 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 240 - "orca-assign.mts"
Cohesion: 0.22
Nodes (15): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+7 more)

### Community 241 - ".claude/agents/planner.md"
Cohesion: 0.14
Nodes (11): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Sizing and Phasing (+3 more)

### Community 242 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 243 - "Add Skill"
Cohesion: 0.33
Nodes (6): Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use

### Community 244 - "Source-review supplement: state-report-redesign"
Cohesion: 0.18
Nodes (11): tokens(), Summary, What shipped, Contract and docs, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-report-redesign (+3 more)

### Community 245 - "Compaction record: readme-split"
Cohesion: 0.22
Nodes (9): Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#followups, Section 5: pitch.md#no-gos, Section 6: pitch.md#rabbit-holes, Section 7: log.md#2026-10-07 (+1 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (78): accountFiles(), bodyHashOf(), groupHashOf(), isGroupPath(), AcceptedGap, assertPlainPath(), buildLedger(), checkDestination() (+70 more)

### Community 248 - "loadConfig"
Cohesion: 0.15
Nodes (27): inspectExisting(), errorCode(), inspectConfig(), inspectPath(), loadConfig(), lstatOrNull(), oexLock(), readBoundedFile() (+19 more)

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

### Community 254 - "runDirect"
Cohesion: 0.05
Nodes (60): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+52 more)

### Community 255 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 256 - "flow-render.mts"
Cohesion: 0.10
Nodes (35): emptyCallout(), inert, inertProse(), TokenCell, Cellish, checked(), count(), explainer() (+27 more)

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
Nodes (37): Workflow Doctor, defaultDeps(), commandOf(), defaultDeps(), freeOpencodePort(), FreeOptions, FreeResult, FreeStatus (+29 more)

### Community 261 - "Done Work"
Cohesion: 0.06
Nodes (34): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+26 more)

### Community 262 - "Status"
Cohesion: 0.25
Nodes (8): Active pitches, /cooldown due now (35 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped), Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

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
Cohesion: 0.11
Nodes (33): archifyCommands(), REASONS, Format, PUBLISHED, renderFormats(), applyReport(), Chain, Collected (+25 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.15
Nodes (13): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+5 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.11
Nodes (18): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+10 more)

### Community 273 - "test-helpers.mts"
Cohesion: 0.05
Nodes (33): Event, here, PluginRun, pluginUrl, testDeps, ToolHook, V1Hooks, deps (+25 more)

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

### Community 282 - "decision"
Cohesion: 0.33
Nodes (6): decision(), Ledger version 2 (the authoring format), Step 2 — Build the coverage ledger (real extraction work, not a script), Ledger version 2 (the authoring format), Step 2 — Build the coverage ledger (real extraction work, not a script), P2a-S1 — Ledger v2 commit + dual-read

### Community 283 - "Add Skill"
Cohesion: 0.33
Nodes (6): Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use

### Community 284 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 285 - "Anti-Patterns"
Cohesion: 0.40
Nodes (5): 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns

### Community 286 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 287 - "Stack Context"
Cohesion: 0.40
Nodes (5): Commands, Environment, Not Applicable, Runtime, Stack Context

### Community 288 - ".project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md"
Cohesion: 0.40
Nodes (4): Issue: lint-clean outcome records did not prove navigable retained content, Observation, Prevention, Resolution

### Community 289 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.20
Nodes (10): V1Plugin, withPlugin(), Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes (+2 more)

### Community 290 - "Audit cycle 1 — connected-memory-consolidation (P1 and P2a)"
Cohesion: 0.40
Nodes (5): Acknowledged (log.md), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), Must-fix (blocks /ship), Should-fix (all fixed this cycle, each with a test that fails when the fix is removed)

### Community 291 - "Optional Orca vendor policy"
Cohesion: 0.16
Nodes (15): claude(), Fix table, Automatic start (every workflow phase), Codex startup and coordinator preparation, Contract check, Explicit runtime inspection, Inspect without execution, `integrations.orca` in `ai-workflow.toon` (schemaVersion 3) (+7 more)

### Community 293 - "Shipped: connected-process-graph"
Cohesion: 0.18
Nodes (11): Approval and closure, Approval receipt (p1.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P1 connected-process-graph, Scope reconciliation (+3 more)

### Community 296 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 297 - "Pattern: a source scanner fails closed on whatever it cannot read"
Cohesion: 0.07
Nodes (27): Consequences, Decision, Decision: how the runtime boundary is validated, Consequences, Decision, Decision: `/state` reads SQL migrations as the vendor-neutral schema source, and reports what it found, not just what it drew, Summary, Fix and rule (+19 more)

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

### Community 315 - "files"
Cohesion: 0.50
Nodes (4): files(), walk(), Step 5 — Gate, Step 5 — Gate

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

### Community 334 - "Phase 5: Cooldown"
Cohesion: 0.06
Nodes (27): Cooldown, 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order) (+19 more)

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

### Community 352 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 355 - "code"
Cohesion: 0.13
Nodes (16): code(), `migrate` from the legacy registry, Server list: `integrations.mcp` in `ai-workflow.toon`, docs(), P2a-S4 — Outcome-record template + lint, 4.3 Destinations and single ownership (capability 2), Audit triage, Build history (+8 more)

### Community 362 - "orca-diff-admit.test.mts"
Cohesion: 0.11
Nodes (14): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), rejected() (+6 more)

### Community 369 - "stack.md"
Cohesion: 0.10
Nodes (10): Plan, ui-design, Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher) (+2 more)

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (33): [1.1.1] - 2026-09-23, [1.2.0] - 2026-09-23, [2.0.0] - 2026-09-23, [2.11.0] - 2026-10-08, [2.11.1] - 2026-10-08, [2.12.0] - 2026-10-08, [2.14.0] - 2026-10-08, [2.17.0] - 2026-10-08 (+25 more)

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 418 - "Pattern: git run against a worker's tree executes worker code unless every command is guarded"
Cohesion: 0.05
Nodes (35): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Decision, Decision: the workspace report only reads; the knowledge index drops derived data (+27 more)

### Community 445 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 449 - ".claude/skills/ship-pitch/SKILL.md"
Cohesion: 0.11
Nodes (15): Ship pitch, Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use (+7 more)

### Community 450 - "Pitch compaction: retained delivery and safety history"
Cohesion: 0.29
Nodes (7): Audit failures, fixes and confidence, Build verification and unique lessons, Followups, version and later narrative, Pitch compaction: retained delivery and safety history, Preservation and deletion contract, Scope and eligibility, Shared machinery and generated context

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

## Knowledge Gaps
- **4150 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4145 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4608 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **144 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `mcp.mts`, `Followups`, `Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `archify-draft.mts`, `config-migrate.mts`, `Codex handoff — start here`, `token-tool.mts`, `graphify.test.mts`, `orca-start.test.mts`, `review-bench.mts`, `token-usage-report.mts`, `graphify.mts`, `review-bench.test.mts`, `workspace-report.mts`, `workflow-metrics-state.test.mts`, `workflow-metrics-state.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `tempFixture`, `session-ledger.mts`, `types.mts`, `mcp-install.mts`, `mcp-sync.mts`, `state-star-map.mts`, `project-state.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `spawnSync`, `skill-source.mts`, `orca-preflight.mts`, `createTestDeps`, `graphify-relations.mts`, `metrics-lock.test.mts`, `facts-gather.mts`, `token-tool.test.mts`, `mcp-json-entry.test.mts`, `toon-convert.test.mts`, `orca-dispatch.mts`, `mcp.test.mts`, `FsDeps`, `skill-registry.mts`, `setup-validator.mts`, `setup-validator.test.mts`, `workflow-doctor.test.mts`, `skill-defaults.test.mts`, `config.mts`, `project-state.mts`, `orca-run.mts`, `mcp-vendors.mts`, `graphify-refs.mts`, `orca-run.test.mts`, `workflow-capture.mts`, `config.test.mts`, `mcp-registry.mts`, `orca-ledger.mts`, `entry.mts`, `pre-ship-verify.mts`, `consolidation-migrate.mts`, `data-file.mts`, `orca-policy.mts`, `facts-project.test.mts`, `MCP servers: server list and access contract`, `skill-compress-guard.test.mts`, `migrate.mts`, `facts-project.mts`, `bundle-sync.mts`, `skill-vendors.test.mts`, `orca-apply.mts`, `config-migrate.test.mts`, `skill-sync.mts`, `legacy-upgrade.mts`, `invariants.test.mts`, `validate.test.mts`, `orca-apply.test.mts`, `workflow-doctor.mts`, `ref_node_assert`, `changelog.test.mts`, `entry-import.mts`, `docs-links.mts`, `orca-reconcile.test.mts`, `pitch-compress.mts`, `runDirect`, `createNodeDeps`, `flow-report.mts`, `test-helpers.mts`, `Entity: Graphify (knowledge-graph front end)`, `orca-diff-admit.test.mts`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4150 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `.project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md` be split into smaller, more focused modules?**
  _Cohesion score 0.04698581560283688 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `_followups.md`, `[2.58.1] - 2026-11-26`, `[2.16.0] - 2026-10-08`, `[2.24.0] - 2026-10-16`, `[2.16.1] - 2026-10-08`, `[2.2.0] - 2026-09-23`, `[2.35.0] - 2026-10-20`, `[2.31.2] - 2026-10-18`, `[2.40.0] - 2026-10-21`, `[2.21.0] - 2026-10-09`, `[1.2.1] - 2026-09-23`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.37.0] - 2026-10-20`, `[2.23.0] - 2026-10-16`, `[2.50.3] - 2026-11-23`, `[2.26.0] - 2026-10-16`, `[2.55.0] - 2026-11-25`, `[2.8.2] - 2026-09-26`, `[2.15.1] - 2026-10-08`, `[2.31.0] - 2026-10-17`, `[2.22.1] - 2026-10-09`, `[2.80.0] - 2026-12-10`, `[2.22.4] - 2026-10-09`, `[2.4.0] - 2026-09-25`, `[2.30.1] - 2026-10-17`, `[2.32.0] - 2026-10-19`, `[2.8.4] - 2026-09-26`, `[2.31.5] - 2026-10-18`, `[2.36.0] - 2026-10-20`, `[2.0.1] - 2026-09-23`, `[2.34.0] - 2026-10-19`, `[2.72.0] - 2026-12-08`, `[2.18.0] - 2026-10-08`, `[2.47.1] - 2026-10-22`, `[2.59.2] - 2026-11-26`, `[2.31.6] - 2026-10-19`, `[2.79.1] - 2026-12-10`, `[2.13.0] - 2026-10-08`, `[2.8.0] - 2026-09-25`, `[2.44.0] - 2026-10-22`, `[2.43.0] - 2026-10-22`, `[2.8.5] - 2026-09-26`, `[2.48.0] - 2026-10-22`, `[2.20.0] - 2026-10-08`, `[2.20.1] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[1.0.0] - 2026-09-23`, `[1.1.0] - 2026-09-23`, `[2.50.0] - 2026-10-23`, `[2.16.2] - 2026-10-08`, `[2.50.2] - 2026-11-23`, `[2.59.0] - 2026-11-26`, `[2.19.0] - 2026-10-08`, `[2.64.1] - 2026-11-29`, `[2.29.0] - 2026-10-17`, `[2.73.0] - 2026-12-08`, `[2.31.3] - 2026-10-18`, `[2.78.1] - 2026-12-10`, `[2.9.1] - 2026-10-07`, `[2.8.1] - 2026-09-25`, `[2.37.1] - 2026-10-20`, `[2.31.1] - 2026-10-18`, `[2.50.1] - 2026-10-23`, `[2.3.0] - 2026-09-24`, `[2.18.1] - 2026-10-08`, `[2.1.0] - 2026-09-23`, `[2.28.0] - 2026-10-16`, `[2.45.1] - 2026-10-22`, `[2.31.4] - 2026-10-18`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.42.0] - 2026-10-22`, `[2.54.0] - 2026-11-24`, `[2.63.0] - 2026-11-28`, `[2.56.0] - 2026-11-25`, `[2.58.0] - 2026-11-26`, `[2.77.0] - 2026-12-10`, `[2.78.0] - 2026-12-10`, `[2.59.1] - 2026-11-26`, `[2.70.0] - 2026-12-08`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.81.0] - 2026-12-11`, `[2.9.0] - 2026-10-07`, `[2.46.0] - 2026-10-22`, `[2.47.0] - 2026-10-22`, `[2.10.0] - 2026-10-07`, `[2.52.1] - 2026-11-24`, `[2.22.5] - 2026-10-09`, `[2.60.0] - 2026-11-27`, `[2.79.0] - 2026-12-10`, `[2.64.0] - 2026-11-28`, `[2.31.7] - 2026-10-19`, `[2.22.0] - 2026-10-09`, `[2.81.1] - 2026-12-11`, `[2.38.0] - 2026-10-21`, `[2.75.0] - 2026-12-10`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.43.1] - 2026-10-22`, `[2.35.1] - 2026-10-20`, `[2.49.0] - 2026-10-23`, `[2.53.0] - 2026-11-24`, `[2.59.3] - 2026-11-27`, `[2.67.0] - 2026-12-08`, `[2.76.0] - 2026-12-10`, `[2.61.0] - 2026-11-28`, `[2.69.0] - 2026-12-08`, `[2.66.0] - 2026-12-08`, `[2.74.0] - 2026-12-09`, `[2.73.1] - 2026-12-09`, `[2.22.2] - 2026-10-09`, `[2.39.0] - 2026-10-21`, `[2.65.0] - 2026-11-30`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.57.0] - 2026-11-25`, `[2.65.1] - 2026-11-30`, `[2.8.3] - 2026-09-26`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `createTestDeps()` (e.g. with `Boundary validator` and `Writing a script`) actually correct?**
  _`createTestDeps()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.041022469593898166 - nodes in this community are weakly interconnected._