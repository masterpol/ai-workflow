# Graph Report - ai-workflow-portable  (2026-12-10)

## Corpus Check
- 838 files · ~950,921 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 8967 nodes · 18127 edges · 488 communities (352 shown, 136 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 928 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cc6a929a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrate.test.mts
- mcp.mts
- index.md
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- Issue: a subagent's audit report contained numbers and names the code and the test run contradicted
- Followups
- orca-dispatch.mts
- spawnSync
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- .project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md
- config-migrate.mts
- mcp-registry.mts
- Review Checklist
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
- .project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md
- validUsage
- workspace-report.mts
- Observability Rules
- Performance Rules
- Testing Rules
- orca-assign.mts
- CI/CD & Deployment Rules
- workflow-metrics-state.mts
- orca-reconcile.test.mts
- orca-contract.mts
- orca-eval-grader.test.mts
- facts-sql.mts
- loadConfig
- /setup — Project Setup & Context Generation
- session-ledger.mts
- config.test.mts
- Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine
- mcp-install.mts
- mcp-sync.mts
- archify-draft.test.mts
- mcp-json-entry.mts
- /impact — Impact Analysis
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- orca-eval-grader.mts
- workflow-metrics-state.test.mts
- bundle-sync.test.mts
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- skill-vendors.test.mts
- skill-source.mts
- Knowledge Graph
- Knowledge Graph
- Codex Orca coordinator parity: retained source evidence
- Model Routing Strategy
- flow-report.test.mts
- graphify-relations.mts
- mcp.test.mts
- facts-gather.mts
- token-tool.test.mts
- .project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md
- /sync — Sync Tasks with Notion
- Security Reviewer
- test-helpers.mts
- mcp-json-entry.test.mts
- orca-reconcile.mts
- facts-gather.test.mts
- workflow-doctor.mts
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- semver-range.mts
- createFactsGather
- .project/knowledge/patterns/prove-ownership-by-shipped-content-before-removing-a-renamed-file.md
- installed-upgrade.test.mts
- createTestDeps
- skill-registry.mts
- PitchCompressApi
- setup-validator.mts
- .project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md
- Compaction record: bundle-sync-marker-fix
- workflow-doctor.test.mts
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- Source-review supplement: token-time-report
- skill-defaults.test.mts
- config.mts
- ledger-schema.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- upgrade.test.mts
- .claude/agents/planner.md
- Refactor & Dead Code Cleaner
- Steps
- recordWorkflowEvent
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- /setup — Project Setup & Context Generation
- mcp-vendors.mts
- MCP servers: server list and access contract
- outcome-record.mts
- orca-run.test.mts
- Harness Integration Guide
- runDirect
- .project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- convertV2
- project-state.mts
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- browser-runtime.test.mts
- mcp-registry.test.mts
- orca-ledger.mts
- Phase 4: Ship
- types.mts
- Issue: a leftover OpenCode service stalls the workflow doctor
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- /test-strategy — Smart Testing
- /test-strategy — Smart Testing
- config-migrate.test.mts
- consolidation-migrate.test.mts
- node.mts
- toon-data.mts
- data-file.mts
- facts-sql.test.mts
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
- Source-review supplement: ts-runtime-injection
- Phase 1: Plan
- Source-review supplement: test-execution-performance
- migrate.mts
- Bug: [Short Description]
- facts-project.mts
- legacy-upgrade.mts
- skill-sync.test.mts
- pitch-archive.test.mts
- RuntimeDeps
- Issue: Title
- Pattern: Title
- Hill chart: 11-state-multi-page (Track A)
- .claude/agents/cross-pitch-conflict-checker.md
- add-skill.test.mts
- project-state.test.mts
- .cursor/agents/code-reviewer.md
- Phase 2: Build
- skill-sync.mts
- Issue: Title
- Pattern: Title
- orca-launch-gate.mts
- Pitch Compress
- .claude/agents/eval-regression-projector.md
- createNodeDeps
- Decision Title
- facts-ci.mts
- Steps
- .claude/skills/dependency-security/SKILL.md
- plan
- Source-review supplement: state-ai-authoring
- Compaction record: workflow-usage-metrics
- Source-review supplement: runner-aware-runtime-boundary-validator
- refused
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- ownedPaths
- Build Error Resolver
- AGENTS.md
- security.md
- legacy-upgrade.test.mts
- makeSync
- stuck-uphill-detector.mts
- Decision Title
- Activities (in order)
- skill-compress-guard.test.mts
- Lossless projection in replace-style upserts
- own
- validate.test.mts
- orca-apply.test.mts
- .claude/agents/eval-runner.md
- Project Kickoff
- standalone
- Project state report: retained source detail
- orca-start-codex-hook.mts
- checkAgent
- .claude/skills/changelog/SKILL.md
- Build Error Resolver
- Compaction record: state-quoted-fonts
- Project Kickoff
- docs-links.mts
- changelog.mts
- Source-review supplement: instruction-compression
- .claude/skills/fix/SKILL.md
- Steps
- bundle-sync.mts
- OpenCode + Orca Handoff
- Plan: 11-state-multi-page (Track A)
- Architectural Boundaries
- Pitch Compress
- Compaction record: orca-vendor-dispatch
- .claude/agents/cross-pitch-projector.md
- Event contract
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- consolidation
- Decision: how `/pitch-compress` decides a deletion is safe
- .claude/skills/eval-harness/SKILL.md
- Feature: [Feature Name]
- orca-vendors.md
- Source-review supplement: toon-machine-data
- ref_node_assert
- Phase 5: Cooldown
- State report
- Pattern: local eval data must be gitignored alongside the dataset specs
- .claude/agents/architect.md
- Portable skill defaults: retained design and verification
- ADR-NNNN: [Decision Title]
- .claude/skills/checkpoint/SKILL.md
- Setup Validator
- Codex handoff — start here
- Plan: {slug}
- workflow-capture.mts
- pitch-compress.mts
- Shipped: consolidation-schemas
- [1.1.0] - 2026-09-23
- AI-Assisted Development Workflow
- metrics-lock.test.mts
- Runs
- Pitch: connected-memory-consolidation
- orca-preflight.mts
- post-edit-check.mts
- flow-render.mts
- /sync — Sync Tasks with Notion
- Metrics report dimensions: retained source detail
- /impact — Impact Analysis
- stack.md
- Done Work
- PitchArchiveApi
- Bundle Sync
- .claude/skills/setup/SKILL.md
- project/records/shipped/_template.md
- Eval Workflow
- [2.16.0] - 2026-10-08
- Eval Workflow
- flow-report.mts
- Plan: connected-memory-consolidation
- [2.16.2] - 2026-10-08
- SETUP — Portable AI Development Workflow
- [2.26.0] - 2026-10-16
- Shipped: installed-sync
- /search — Search Project Knowledge
- [2.24.0] - 2026-10-16
- Shipped: legacy-upgrade
- opencode-plugin.test.mts
- Grader Types
- Integration Patterns
- workflow-capture.ts
- Grader Types
- Integration Patterns
- orca-start.test.mts
- AI Workflow
- Entity: Graphify (knowledge-graph front end)
- README.md
- Status
- .claude/agents/code-reviewer.md
- .claude/skills/project-kickoff/SKILL.md
- Optional Orca vendor policy
- Source-review supplement: orca-vendor-orchestration
- [2.47.0] - 2026-10-22
- Architectural Principles
- Architectural Principles
- .claude/skills/pitch-compress/SKILL.md
- Source-review supplement: fix-instruction-conflicts
- Pitch: workflow-v3-rollout
- [2.35.0] - 2026-10-20
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- invariants.test.mts
- Rollout readiness: workflow-v3-rollout
- Architecture Review Process
- System Design Checklist
- AGENTS.md
- Architecture Review Process
- System Design Checklist
- Common Patterns
- Project-Specific Architecture (Example)
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- orca-start.mts
- [2.37.0] - 2026-10-20
- .claude/skills/workflow-doctor/SKILL.md
- Collector robustness: retained implementation history
- Shipped: connected-process-graph
- .claude/agents/appetite-auditor.md
- Bundle Sync
- .claude/skills/critique/SKILL.md
- .claude/agents/i18n-checker.md
- [2.8.2] - 2026-09-26
- Compaction record: orca-vendor-reconcile-integration
- .claude/agents/knowledge-historian.md
- .claude/skills/setup-validator/SKILL.md
- .claude/agents/skeptic.md
- .claude/agents/test-coverage-checker.md
- Refactor & Dead Code Cleaner
- .project/context/README.md
- Source-review supplement: workflow-usage-capture
- Eval Harness
- Shipped: connected-memory-consolidation
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Nielsen's 10 Usability Heuristics for Evaluation
- [2.30.1] - 2026-10-17
- [2.32.0] - 2026-10-19
- Closing criteria requiring an owner decision
- [2.8.4] - 2026-09-26
- getServer
- Source-review supplement: state-report-redesign
- parseRange
- [2.0.1] - 2026-09-23
- [2.34.0] - 2026-10-19
- [2.71.0] - 2026-12-08
- [2.15.1] - 2026-10-08
- workflow-metrics-report.test.mts
- [2.46.0] - 2026-10-22
- [2.11.1] - 2026-10-08
- [2.18.0] - 2026-10-08
- Source-review supplement: fix-orca-dispatch-resume-gate
- knowledge
- [2.0.0] - 2026-09-23
- [2.48.0] - 2026-10-22
- Compaction record: fix-workflow-runner-env
- [2.31.6] - 2026-10-19
- [2.21.0] - 2026-10-09
- [2.36.0] - 2026-10-20
- [2.13.0] - 2026-10-08
- [2.40.0] - 2026-10-21
- .claude/agents/build-error-resolver.md
- [2.42.0] - 2026-10-22
- [2.50.3] - 2026-11-23
- [2.8.5] - 2026-09-26
- isSupportedVersion
- Pitch: 11-state-multi-page
- [2.20.0] - 2026-10-08
- Source-review supplement: state-fragment-sanitizer
- Changelog
- Steps
- [2.20.1] - 2026-10-08
- [2.6.0] - 2026-09-25
- [2.53.0] - 2026-11-24
- [2.58.1] - 2026-11-26
- [2.62.0] - 2026-11-28
- [2.31.0] - 2026-10-17
- Plan
- .project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md
- [2.1.0] - 2026-09-23
- [2.68.0] - 2026-12-08
- [1.1.1] - 2026-09-23
- [2.72.0] - 2026-12-08
- [2.31.3] - 2026-10-18
- Steps
- [2.29.0] - 2026-10-17
- [2.54.0] - 2026-11-24
- [2.8.1] - 2026-09-25
- [2.37.1] - 2026-10-20
- [2.48.1] - 2026-10-22
- Pitch: {slug}
- .project/records/shipped/_template.md
- [2.30.0] - 2026-10-17
- [2.50.1] - 2026-10-23
- [2.58.0] - 2026-11-26
- [2.3.0] - 2026-09-24
- Hill chart: {slug}
- [2.31.2] - 2026-10-18
- Shape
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
- Source-review supplement: path-safety-hardening
- [2.16.1] - 2026-10-08
- Compaction record: orca-vendor-reconcile
- [2.10.0] - 2026-10-07
- Shape
- [2.22.5] - 2026-10-09
- [2.9.1] - 2026-10-07
- [2.59.0] - 2026-11-26
- [2.64.0] - 2026-11-28
- Critique
- [2.22.0] - 2026-10-09
- Audit cycles 1–2 — 11-state-multi-page (Track A)
- Portable skill installation: retained source history
- Shape Lite
- [2.75.0] - 2026-12-10
- [2.27.0] - 2026-10-16
- [2.33.0] - 2026-10-19
- Source-review supplement: shape-lite
- [2.35.1] - 2026-10-20
- Source-review supplement: workflow-usage-metrics
- [2.49.0] - 2026-10-23
- Dependency Security
- .project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md
- [2.55.0] - 2026-11-25
- Audit cycle 1 — connected-memory-consolidation (P1 and P2a)
- [2.67.0] - 2026-12-08
- Rule: workflow-only data that agents load starts as TOON
- usage-log.md
- [2.76.0] - 2026-12-10
- [2.61.0] - 2026-11-28
- [2.69.0] - 2026-12-08
- [2.31.4] - 2026-10-18
- [2.70.0] - 2026-12-08
- Review Workflow
- [2.74.0] - 2026-12-09
- [2.73.1] - 2026-12-09
- [2.9.0] - 2026-10-07
- Review Workflow
- [2.14.0] - 2026-10-08
- [2.17.0] - 2026-10-08
- [2.22.1] - 2026-10-09
- [2.22.2] - 2026-10-09
- Ship knowledge extraction and incident triage
- [2.23.0] - 2026-10-16
- overview.md
- [2.28.0] - 2026-10-16
- [2.31.7] - 2026-10-19
- [2.43.0] - 2026-10-22
- [2.50.0] - 2026-10-23
- [2.39.0] - 2026-10-21
- [2.65.0] - 2026-11-30
- Hill chart: {slug}
- [2.41.0] - 2026-10-22
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- [2.51.0] - 2026-11-23
- [2.57.0] - 2026-11-25
- [2.59.3] - 2026-11-27
- [2.65.1] - 2026-11-30
- [2.8.3] - 2026-09-26
- [2.22.3] - 2026-10-09
- [2.19.1] - 2026-10-08
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 188 edges
2. `Changelog` - 133 edges
3. `createTestDeps()` - 122 edges
4. `createNodeDeps()` - 120 edges
5. `Followups` - 107 edges
6. `tempFixture()` - 97 edges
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

## Communities (488 total, 136 thin omitted)

### Community 0 - "migrate.test.mts"
Cohesion: 0.24
Nodes (7): fixture(), readFileSync(), settings, sourceSettings, testDeps, tmpdir(), write()

### Community 1 - "mcp.mts"
Cohesion: 0.04
Nodes (96): ACCESS_HOME_LABELS, ACCESS_PATH, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, AccessResult, AccessWrite, addVendorFindings() (+88 more)

### Community 2 - "index.md"
Cohesion: 0.03
Nodes (97): Consequences, Decision, Decision: the pinned ccusage report is the only token source, Summary, Decision: every local report the workflow renders is an Archify page built from one owned draft writer, Decision, Decision: 2.65.0 fixes only the three reported bugs, Lesson (+89 more)

### Community 3 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.05
Nodes (38): Add Skill, Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Consequences, Context (+30 more)

### Community 4 - "Issue: a subagent's audit report contained numbers and names the code and the test run contradicted"
Cohesion: 0.05
Nodes (39): _comment, $schema, Contracts, Data grammar 1.0, Decision: TOON data grammar 1.0 for workflow-only data files, Why a second grammar, Decision: workflow data files use their own TOON grammar, separate from the configuration parser, Issue: a read-access check only tested that the file existed (+31 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (76): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+68 more)

### Community 6 - "orca-dispatch.mts"
Cohesion: 0.06
Nodes (60): homeLabel(), ACCESS_VENDOR, AccessPass, blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport(), coordinatorFinished() (+52 more)

### Community 7 - "spawnSync"
Cohesion: 0.06
Nodes (28): fixture(), run(), flags, repo, script, testDeps, tmpdir(), installSkill() (+20 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.07
Nodes (53): archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf(), CompactionContext, createPitchArchive(), archive() (+45 more)

### Community 10 - "main"
Cohesion: 0.15
Nodes (45): isBundleSetup(), inspectWorkflowEnv(), readVerifiedReceipt(), main(), absolute(), checkCavemanState(), checkClaudeCaptureWiring(), checkClaudeStartupWiring() (+37 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.08
Nodes (39): allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, CHART_DATA, chartRows() (+31 more)

### Community 12 - ".project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md"
Cohesion: 0.04
Nodes (48): Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives, Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23) (+40 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.09
Nodes (43): assertPinned(), buildModel(), ConfigMigration, DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory() (+35 more)

### Community 14 - "mcp-registry.mts"
Cohesion: 0.07
Nodes (30): CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, describeForm(), Doc, ENV_NAME, EnvNeed (+22 more)

### Community 15 - "Review Checklist"
Cohesion: 0.09
Nodes (22): Consistency, Control & Freedom, Efficiency, Error Handling, Help, Language & Concepts, Pattern: Clarity Over Cleverness, Pattern: Cognitive Load Limit (+14 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "token-tool.mts"
Cohesion: 0.06
Nodes (69): assertCcusageArgv(), breakdowns(), buildCcusageArgs(), bundleFile(), ccusageEnv(), checkDestination(), codexModels(), Cost (+61 more)

### Community 18 - "Context Management"
Cohesion: 0.05
Nodes (34): resume, 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority (+26 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (30): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+22 more)

### Community 20 - "mcp-remove.mts"
Cohesion: 0.09
Nodes (39): JsonRemoveTarget, RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused() (+31 more)

### Community 21 - ".cursor/agents/architect.md"
Cohesion: 0.25
Nodes (7): Architecture Decision Records (ADRs), Backend Patterns, Common Patterns, Data Patterns, Frontend Patterns, Red Flags, Your Role

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.04
Nodes (49): CLI, grader and live-smoke status, collect(), valid(), state report hardening leftovers (audit cycles 2-3 of state-multipage-report, 2026-10-08), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above) (+41 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.05
Nodes (73): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+65 more)

### Community 24 - "token-usage-report.mts"
Cohesion: 0.11
Nodes (35): readSessionLedger(), archifyCommands(), archifyInstalled(), formatTokens(), inert, usd(), RunOptions, Vendor (+27 more)

### Community 25 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.04
Nodes (50): Consequences, Context, Decision, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: `/shape-lite` is a compressed variant of `/shape` that escalates mechanically (+42 more)

### Community 26 - "graphify.mts"
Cohesion: 0.05
Nodes (58): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+50 more)

### Community 27 - "_followups.md"
Cohesion: 0.04
Nodes (48): Consequences, Decision, Decision: how the runtime boundary is validated, Context, Decision, Decision: one `ai-workflow.toon`, schemaVersion 2, Orca nested under `integrations.orca`, Fix and rule, Issue: a lazy fence-stripping regex over CLAUDE.md was quadratic (+40 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 29 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 30 - ".project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md"
Cohesion: 0.05
Nodes (35): Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run, Limits (kept), Summary, Consequences, Context, Decision, Decision: what the review bench protects against (+27 more)

### Community 31 - "validUsage"
Cohesion: 0.26
Nodes (23): count(), date(), keysAre(), normalizeEvent(), object(), scopeKey(), storedName(), storedPitch() (+15 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.08
Nodes (43): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+35 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (23): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+15 more)

### Community 35 - "Testing Rules"
Cohesion: 0.18
Nodes (11): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention, Testing Checklist for New Features, Testing Rules (+3 more)

### Community 36 - "orca-assign.mts"
Cohesion: 0.27
Nodes (13): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+5 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-state.mts"
Cohesion: 0.06
Nodes (66): activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode(), blankPhaseNode() (+58 more)

### Community 39 - "orca-reconcile.test.mts"
Cohesion: 0.05
Nodes (46): ADMIT_BUDGET_MS, admitDiff(), AdmitOptions, AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder (+38 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (34): buildSnapshot(), byteLength(), checkUsedAgainstSnapshot(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot (+26 more)

### Community 41 - "orca-eval-grader.test.mts"
Cohesion: 0.05
Nodes (44): DispatchOutcome, dispatchScope(), needsOutcome(), ReportOutcome, DATASET_FILE, GradeOptions, GradeReport, GraderLibraries (+36 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.13
Nodes (22): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+14 more)

### Community 43 - "loadConfig"
Cohesion: 0.13
Nodes (24): moveAside(), errorCode(), inspectConfig(), loadConfig(), lstatOrNull(), missing(), oexLock(), tempPath() (+16 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.10
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "session-ledger.mts"
Cohesion: 0.19
Nodes (22): appendLedgerRow(), code(), exact(), isVendor(), lastContext(), LEDGER_MAX_BYTES, LedgerEvent, LedgerRow (+14 more)

### Community 46 - "config.test.mts"
Cohesion: 0.08
Nodes (25): errorCodes, MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE, MCP_SERVER_ID, MCP_SOURCE, MCP_TRANSPORTS (+17 more)

### Community 47 - "Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine"
Cohesion: 0.08
Nodes (21): Issue: a headless CLI can work in the wrong directory even when the process cwd is right, Prevention, Solution, Summary, Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine, Rule, Summary, Issue: a `node --test` child started from inside a test inherits `NODE_TEST_CONTEXT` (+13 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.08
Nodes (38): buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor(), headerVariable(), INSTALL_NEXT_STEP (+30 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (90): McpDataRefusal, refuse(), RemoveCode, RemoveStatus, APPLY_FIX_LINES, ApplyOptions, ApplyRefusalCode, applyRemovals() (+82 more)

### Community 50 - "archify-draft.test.mts"
Cohesion: 0.11
Nodes (24): ARCHIFY_BIN, ArchifyDraftError, ChainLink, codeOf(), count(), countBy(), createExclusive(), MarkerState (+16 more)

### Community 51 - "mcp-json-entry.mts"
Cohesion: 0.19
Nodes (23): addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonRemoveResult, locate() (+15 more)

### Community 52 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.08
Nodes (40): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+32 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (46): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+38 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.06
Nodes (64): Agg, Bounds, cells(), child(), cmp(), count(), entries(), exactPhase() (+56 more)

### Community 56 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.04
Nodes (56): Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), No-gos that held, Owner decisions at the plan gate, Summary, Consequences, Decision: how Orca starts automatically on workflow phases, Dependencies, Entity: Orca Policy loader (`.project/orchestration.json`) (+48 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (68): Failure mode this prevents, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare() (+60 more)

### Community 58 - "workflow-metrics-state.test.mts"
Cohesion: 0.08
Nodes (33): usageState(), blankRow(), blankState(), blankUsage(), counts(), name(), SCHEMA_VERSION, apply() (+25 more)

### Community 59 - "bundle-sync.test.mts"
Cohesion: 0.13
Nodes (25): ADD_SKILL, applyWith(), assertSyncRefuses(), commit(), __dirname, exists(), fixture(), git() (+17 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.07
Nodes (29): mode(), Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence, Compaction record: orca-vendor-foundation (+21 more)

### Community 62 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.03
Nodes (80): State, Reports, Structure, Consequences, Context, Decision, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23) (+72 more)

### Community 63 - "skill-vendors.test.mts"
Cohesion: 0.06
Nodes (30): fake(), copy(), deps, entries, ENTRY, Fixture, git(), POSITIVE (+22 more)

### Community 64 - "skill-source.mts"
Cohesion: 0.14
Nodes (21): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+13 more)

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

### Community 69 - "flow-report.test.mts"
Cohesion: 0.11
Nodes (23): apply(), bytes(), FsOverrides, full(), generations(), group(), NAMES, outsideDir() (+15 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.08
Nodes (40): dropHubTargets(), adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges() (+32 more)

### Community 71 - "mcp.test.mts"
Cohesion: 0.04
Nodes (48): AccessFileData, CheckReportPrinted, ConnectReport, base, ConnectRun, mcpToon(), noChild(), VENDOR_BY_COMMAND (+40 more)

### Community 72 - "facts-gather.mts"
Cohesion: 0.06
Nodes (38): Pages (pitch `11-state-multi-page`), Depth, Facts, INERT, Limits, REPORT_DIRECTORY, STATUSES, AGENT_PHASES (+30 more)

### Community 73 - "token-tool.test.mts"
Cohesion: 0.07
Nodes (29): CONFIG_PATH, encodeClaudeProjectPath(), MAX_OUTPUT_BYTES, MESSAGES, OTHER_MODEL, archifyBin, base, claudeFor() (+21 more)

### Community 74 - ".project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md"
Cohesion: 0.06
Nodes (35): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Decision, Decision: workflow checks treat the checked project as data (+27 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.10
Nodes (16): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+8 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.17
Nodes (12): Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions), Key Principles, Output structure, Reference (+4 more)

### Community 77 - "test-helpers.mts"
Cohesion: 0.06
Nodes (35): captureSettings(), Fake, here, NOW, testDeps, tmpdir(), __dirname, memoryDeps() (+27 more)

### Community 78 - "mcp-json-entry.test.mts"
Cohesion: 0.09
Nodes (25): directory(), JsonAddResult, NEW_FILE_MODE, ADDED, base, CURSOR, CURSOR_USER, duringWrite() (+17 more)

### Community 79 - "orca-reconcile.mts"
Cohesion: 0.09
Nodes (25): AdmittedWorker, WorktreeRef, buildWorkerEnv(), Ledger, pathAuthorized(), validAuthorizedPaths(), AttemptResult, AttemptState (+17 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (20): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+12 more)

### Community 81 - "workflow-doctor.mts"
Cohesion: 0.13
Nodes (26): hasRawHook(), hooksDir(), buildList(), expectedVendors(), hasOnlyKeys(), isAccessCheckedAt(), isAccessHomes(), isMcpAccessData() (+18 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.05
Nodes (62): access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal(), assigned(), attemptOf(), base() (+54 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "semver-range.mts"
Cohesion: 0.11
Nodes (27): versionDetail(), bump(), Comparator, compareVersions(), desugar(), holds(), isDigit(), isPlain() (+19 more)

### Community 85 - "createFactsGather"
Cohesion: 0.14
Nodes (30): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+22 more)

### Community 86 - ".project/knowledge/patterns/prove-ownership-by-shipped-content-before-removing-a-renamed-file.md"
Cohesion: 0.06
Nodes (27): Ship pitch, Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use (+19 more)

### Community 87 - "installed-upgrade.test.mts"
Cohesion: 0.17
Nodes (19): `connect` (09b track B2), SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags (+11 more)

### Community 88 - "createTestDeps"
Cohesion: 0.05
Nodes (63): blocked(), blockedText(), deps, fixture(), run(), PHASES, repo, script (+55 more)

### Community 89 - "skill-registry.mts"
Cohesion: 0.06
Nodes (51): acquire(), cleanup(), codeOf(), Created, fromBase64(), Journal, json(), LINK_UNSUPPORTED (+43 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (33): MAX_LEDGER_BYTES, CONFIG_FILE, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf() (+25 more)

### Community 92 - ".project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md"
Cohesion: 0.04
Nodes (48): Decision: shared compaction recovery context and trusted directories, Alternatives Considered, Consequences, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status (+40 more)

### Community 93 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.11
Nodes (16): Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix, Compaction record: bundle-sync-marker-fix, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification (+8 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.10
Nodes (31): bunProbe, CaptureGroup, captureMiswirings, captureWiring(), Check, checks(), contractCheck(), discoverMcpVendors() (+23 more)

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
Nodes (50): unsupportedVersion(), CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, expectBoolean() (+42 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.07
Nodes (46): accountFiles(), bodyHashOf(), checkEntry(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS (+38 more)

### Community 100 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 101 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 102 - "upgrade.test.mts"
Cohesion: 0.16
Nodes (17): WORKFLOW_ENV_FILE, assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig(), nodeExecutable (+9 more)

### Community 103 - ".claude/agents/planner.md"
Cohesion: 0.07
Nodes (24): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Red Flags to Check (+16 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.12
Nodes (12): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+4 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "recordWorkflowEvent"
Cohesion: 0.13
Nodes (26): state(), inspectOwned(), lstatIfPresent(), publishFiles(), FsConstants, main(), Format, generateReport() (+18 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.07
Nodes (55): Assignment, DispatchOptions, dispatchWithRetries(), report(), bad(), checkCatalog(), CliError, collectInput() (+47 more)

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
Nodes (83): absentWithLegacy(), runCli(), advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig (+75 more)

### Community 112 - "MCP servers: server list and access contract"
Cohesion: 0.09
Nodes (30): Beyond the core pipeline, The pipeline, Access data: `.project/mcp/access.json`, `check`: probes, Entry fingerprints, `install`, `list --json`, MCP servers: server list and access contract (+22 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (42): DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveOutcomeRefs(), deriveRefs(), DeriveResult, extractPathMentions() (+34 more)

### Community 114 - "orca-run.test.mts"
Cohesion: 0.10
Nodes (20): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, Harness, INSTALLED_AGENTS (+12 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.17
Nodes (12): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+4 more)

### Community 116 - "runDirect"
Cohesion: 0.11
Nodes (26): prompt(), evaluateLaunch(), lookupWorker(), resolveExecutable(), runDirect(), Decision, Fix / rule, Summary (+18 more)

### Community 117 - ".project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md"
Cohesion: 0.04
Nodes (63): Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Consequences (+55 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "convertV2"
Cohesion: 0.17
Nodes (13): Built, convertV2(), ConfigModel, Follow-ups and historical limits, Historical contradictions, Audit and review chronology, Delivered behavior, Design decisions (+5 more)

### Community 121 - "project-state.mts"
Cohesion: 0.12
Nodes (29): ensureParents(), BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS (+21 more)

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
Cohesion: 0.10
Nodes (27): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+19 more)

### Community 126 - "mcp-registry.test.mts"
Cohesion: 0.13
Nodes (18): argumentsBlock(), envNeeds(), EXACT_VERSION, headerNeeds(), isDeniedEnvName(), isDoc(), NPM_VERSION, PackageForm (+10 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.06
Nodes (59): ATTEMPT_PREFIX, authorizedPathsOverlap(), canonical(), ClaimResult, COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger(), acquireIntegration() (+51 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "types.mts"
Cohesion: 0.07
Nodes (36): main(), discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs() (+28 more)

### Community 130 - "Issue: a leftover OpenCode service stalls the workflow doctor"
Cohesion: 0.10
Nodes (19): Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References, Summary, Issue: a leftover OpenCode service stalls the workflow doctor, Prevention (+11 more)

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
Cohesion: 0.18
Nodes (11): Anti-Patterns — Do Not Write These, Confirmation Gate, Context Budget, Output Format, Record, /test-strategy — Smart Testing, Test Type Decision Matrix, The Core Rule (+3 more)

### Community 135 - "/test-strategy — Smart Testing"
Cohesion: 0.18
Nodes (11): Anti-Patterns — Do Not Write These, Confirmation Gate, Context Budget, Output Format, Record, /test-strategy — Smart Testing, Test Type Decision Matrix, The Core Rule (+3 more)

### Community 136 - "config-migrate.test.mts"
Cohesion: 0.11
Nodes (11): BACKUP_DIR, STATE_FILE, after(), deps, LEGACY, MCP_TOON, POLICY, project() (+3 more)

### Community 137 - "consolidation-migrate.test.mts"
Cohesion: 0.12
Nodes (15): MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES, PREVIOUS_TEMPLATE_HASHES, base, beforeRename, beforeSlim, decision, fixture (+7 more)

### Community 138 - "node.mts"
Cohesion: 0.10
Nodes (14): boundedClose(), cleanupError(), closedChildren, nodeNet, ownedChildren, pendingChildPids(), posixGroupIsRunning(), ProcessGroupInspection (+6 more)

### Community 139 - "toon-data.mts"
Cohesion: 0.11
Nodes (33): DATA_GRAMMAR_VERSION, DataError, dataErrorCodes, DataProblem, encodeArray(), encodeData(), encodeObject(), EncodeOutcome (+25 more)

### Community 140 - "data-file.mts"
Cohesion: 0.09
Nodes (42): What to do, candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult (+34 more)

### Community 141 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (12): SqlFile, BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel() (+4 more)

### Community 142 - "connected-memory-consolidation"
Cohesion: 0.15
Nodes (7): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, baseline.mts, Measurement scripts: connected-memory-consolidation, precision.mts, connected-memory-consolidation

### Community 143 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.06
Nodes (46): OpenCode agent id, request ids and releasing workers, Existing, Prior, Pinned, PinnedDirectory, invalidOverrides, boundedInteger(), cli() (+38 more)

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
Nodes (49): project(), tmpdir(), Guards and Fixes, withCli(), write(), adapters, commandFixture(), delay() (+41 more)

### Community 150 - "facts-deploy.mts"
Cohesion: 0.14
Nodes (22): DEPLOY_LIMITS, DeployFacts, DeployFs, deployPage(), DeployPlatform, DeployService, fit(), imageName() (+14 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "Source-review supplement: ts-runtime-injection"
Cohesion: 0.33
Nodes (6): Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons

### Community 155 - "Phase 1: Plan"
Cohesion: 0.13
Nodes (15): 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order), Adaptive plan size (+7 more)

### Community 156 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 157 - "migrate.mts"
Cohesion: 0.34
Nodes (13): addMissingHooks(), FILES, groupScripts(), isRecord(), migrateHooks(), migrateInstanceEntries(), migratePlugins(), pruneRetiredHooks() (+5 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "facts-project.mts"
Cohesion: 0.11
Nodes (42): Project depth (pitch `state-project-depth`), Fact, Status, createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces() (+34 more)

### Community 160 - "legacy-upgrade.mts"
Cohesion: 0.08
Nodes (64): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), migrate(), MigrationResult (+56 more)

### Community 161 - "skill-sync.test.mts"
Cohesion: 0.18
Nodes (14): discoverFormatter(), formatFiles(), main(), messageOf(), captureDeps(), { context, snapshot }, fixture(), git() (+6 more)

### Community 162 - "pitch-archive.test.mts"
Cohesion: 0.29
Nodes (13): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), placeLedger(), read() (+5 more)

### Community 163 - "RuntimeDeps"
Cohesion: 0.07
Nodes (46): AdmittedEntry, applyAdmitted(), ApplyOptions, ApplyResult, Ctx, entryPaths(), ENV_ALLOWLIST, errorCode() (+38 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "Hill chart: 11-state-multi-page (Track A)"
Cohesion: 0.40
Nodes (4): Hill chart: 11-state-multi-page (Track A), Hill positions reference, Positions, Stuck-uphill watch

### Community 167 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 168 - "add-skill.test.mts"
Cohesion: 0.08
Nodes (28): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, files(), walk(), fixture() (+20 more)

### Community 169 - "project-state.test.mts"
Cohesion: 0.14
Nodes (19): MAX_SCAN_DEPTH, MAX_SCAN_ENTRIES, accessSync(), addFile(), assertState(), bundle, bundleSetup, copyInstalledFiles() (+11 more)

### Community 170 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 171 - "Phase 2: Build"
Cohesion: 0.12
Nodes (16): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Output, Parallel subagents (+8 more)

### Community 172 - "skill-sync.mts"
Cohesion: 0.07
Nodes (39): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+31 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "orca-launch-gate.mts"
Cohesion: 0.10
Nodes (25): BriefResult, CONTROL, defaultDeps(), Env, InstalledAgentsOptions, isWorkerContext(), Json, LaunchDecision (+17 more)

### Community 176 - "Pitch Compress"
Cohesion: 0.17
Nodes (12): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+4 more)

### Community 177 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 178 - "createNodeDeps"
Cohesion: 0.07
Nodes (29): fakeHost(), commandOf(), defaultDeps(), freeOpencodePort(), FreeOptions, FreeResult, FreeStatus, isServe() (+21 more)

### Community 179 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 180 - "facts-ci.mts"
Cohesion: 0.16
Nodes (16): CI_DIR, CI_LIMITS, CiFacts, CiFs, CiJob, CiWorkflow, deliveryPage(), deliveryWorkflow() (+8 more)

### Community 181 - "Steps"
Cohesion: 0.12
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 182 - ".claude/skills/dependency-security/SKILL.md"
Cohesion: 0.20
Nodes (6): Dependency Security, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules

### Community 183 - "plan"
Cohesion: 0.15
Nodes (14): Codex Orca coordination, Choose the script runtime, Configuration, Model configuration, Orca mode (multi-agent), How to improve this flow, Bundle default skills, Caveman mode (+6 more)

### Community 184 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.13
Nodes (15): value(), slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Knowledge and lessons, Live harness and matrix (+7 more)

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 186 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 187 - "refused"
Cohesion: 0.19
Nodes (18): inspectExisting(), applyInstall(), holdConfigLock(), indentOf(), inspectPath(), isBlank(), isSameVersion(), mcpBlockLines() (+10 more)

### Community 188 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.17
Nodes (12): Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions), Key Principles, Output structure, Reference (+4 more)

### Community 190 - "Source-review supplement: state-deep-evidence"
Cohesion: 0.12
Nodes (16): Audit and owner decisions, Audit chronology, Build log highlights, Critique rulings, Design decisions, Historical contradictions, Incidents, Knowledge and followups (+8 more)

### Community 191 - "ownedPaths"
Cohesion: 0.22
Nodes (6): checkCollisions(), ownedPaths(), reconcile(), reconcileEntry(), RegistryApi, VendorsApi

### Community 192 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 193 - "AGENTS.md"
Cohesion: 0.14
Nodes (12): Architecture, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode), Subagents (+4 more)

### Community 194 - "security.md"
Cohesion: 0.10
Nodes (13): Manage MCP, Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists (+5 more)

### Community 195 - "legacy-upgrade.test.mts"
Cohesion: 0.15
Nodes (15): MAX_LEGACY_SCAN_BYTES, MAX_RECEIPT_BYTES, applyDeps, approvalOptions, approvedFixture(), base, driftFixture(), fixture (+7 more)

### Community 196 - "makeSync"
Cohesion: 0.16
Nodes (36): argValue(), codeOf(), commandFailure(), main(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath() (+28 more)

### Community 197 - "stuck-uphill-detector.mts"
Cohesion: 0.30
Nodes (13): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+5 more)

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.12
Nodes (16): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+8 more)

### Community 200 - "skill-compress-guard.test.mts"
Cohesion: 0.21
Nodes (8): canCompress(), CompressVerdict, defaultDeps(), PROTECTED_DIRS, pythonAvailable(), resolveReal(), testDeps, Examples in Codebase

### Community 201 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 202 - "own"
Cohesion: 0.13
Nodes (17): list(), own(), str(), Adopt and remove (sync), Connect, Guardrails, Install from the official registry, Manage MCP (+9 more)

### Community 203 - "validate.test.mts"
Cohesion: 0.13
Nodes (15): createValidator(), lex(), MAX_SOURCE_BYTES, scan(), suggestions, base, check(), evasions (+7 more)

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

### Community 209 - "orca-start-codex-hook.mts"
Cohesion: 0.23
Nodes (12): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+4 more)

### Community 210 - "checkAgent"
Cohesion: 0.17
Nodes (15): checkAgent(), escapeRegExp(), extractAgentProfile(), loadModelsBlock(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits (+7 more)

### Community 211 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 212 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 213 - "Compaction record: state-quoted-fonts"
Cohesion: 0.10
Nodes (18): Historical naming, Mutation proof, Review and verification chronology, Scope and problem, Source-review supplement: state-quoted-fonts, Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26 (+10 more)

### Community 214 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 215 - "docs-links.mts"
Cohesion: 0.33
Nodes (9): anchorsOf(), BrokenLink, checkLinks(), defaultDeps(), LinkReport, linksOf(), main(), slug() (+1 more)

### Community 216 - "changelog.mts"
Cohesion: 0.24
Nodes (16): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+8 more)

### Community 217 - "Source-review supplement: instruction-compression"
Cohesion: 0.13
Nodes (15): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+7 more)

### Community 218 - ".claude/skills/fix/SKILL.md"
Cohesion: 0.13
Nodes (11): fix, 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix, 1. Triage (gated), 2. Build → Audit → Ship (+3 more)

### Community 219 - "Steps"
Cohesion: 0.06
Nodes (27): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+19 more)

### Community 220 - "bundle-sync.mts"
Cohesion: 0.08
Nodes (26): BaseLookup, classify(), colors, Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES, Manifest (+18 more)

### Community 221 - "OpenCode + Orca Handoff"
Cohesion: 0.18
Nodes (11): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+3 more)

### Community 222 - "Plan: 11-state-multi-page (Track A)"
Cohesion: 0.13
Nodes (14): Exit criteria per scope (machine-checkable, ≥1 per scope), Facts found at /plan that shape the scopes, Later tracks (own plans, after Track A ships), Living-spec deviations log, Page set and file names (all in `.project/reports/`), Parallel dispatch plan, Plan: 11-state-multi-page (Track A), S0 — Spike: Archify multi-page navigation (+6 more)

### Community 223 - "Architectural Boundaries"
Cohesion: 0.11
Nodes (14): impact, App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose (+6 more)

### Community 224 - "Pitch Compress"
Cohesion: 0.14
Nodes (14): decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md (+6 more)

### Community 225 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "Event contract"
Cohesion: 0.25
Nodes (8): Bounds and failures, Event contract, Hook-to-event mapping (planned), Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.13
Nodes (15): partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record, P2a-S3 — Decision `status` / `supersedes` (+7 more)

### Community 229 - "consolidation"
Cohesion: 0.25
Nodes (8): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), P2d-S2 — `bundle-sync` next steps and doctor, P2d-S3 — Installed-project upgrade fixture (end to end)

### Community 230 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.03
Nodes (62): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+54 more)

### Community 232 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 233 - "orca-vendors.md"
Cohesion: 0.03
Nodes (60): Audit, MCP servers: which vendor can reach what, One source, every vendor, Audit, Execute, Optional Orca coordination, Audit, Execute (+52 more)

### Community 234 - "Source-review supplement: toon-machine-data"
Cohesion: 0.29
Nodes (7): Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data, What shipped

### Community 235 - "ref_node_assert"
Cohesion: 0.06
Nodes (26): AGENTS_DIR, ALLOWED_PROFILES, BUNDLE_ROOT, testDeps, ALLOWED, BUNDLE_DIRS, deps, ENTRY_FILES (+18 more)

### Community 236 - "Phase 5: Cooldown"
Cohesion: 0.06
Nodes (27): Cooldown, 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order) (+19 more)

### Community 237 - "State report"
Cohesion: 0.20
Nodes (10): Facts contract (`schemaVersion: 1`), Failure modes, How it is run here, Ownership and reset, Pinned Archify, Related, Run it, State report (+2 more)

### Community 238 - "Pattern: local eval data must be gitignored alongside the dataset specs"
Cohesion: 0.03
Nodes (58): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Issue: a new install kept this bundle's own project description and passed validation, Prevention (+50 more)

### Community 239 - ".claude/agents/architect.md"
Cohesion: 0.20
Nodes (7): Architecture Decision Records (ADRs), Current Architecture, Key Design Decisions, Project-Specific Architecture (Example), Red Flags, Scalability Plan, Your Role

### Community 240 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 241 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 242 - ".claude/skills/checkpoint/SKILL.md"
Cohesion: 0.22
Nodes (5): checkpoint, /checkpoint — Save Pitch Progress, Steps, /checkpoint — Save Pitch Progress, Steps

### Community 243 - "Setup Validator"
Cohesion: 0.40
Nodes (5): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks

### Community 244 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 245 - "Plan: {slug}"
Cohesion: 0.22
Nodes (8): Exit criteria per scope (machine-checkable, ≥1 per scope), Living-spec deviations log, Parallel dispatch plan, Plan: {slug}, Risks (inherited from pitch rabbit holes), S1 — {name}, Scopes, Wireframes (UI scopes only, light)

### Community 246 - "workflow-capture.mts"
Cohesion: 0.06
Nodes (51): LEDGER_FILE, Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent (+43 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (74): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, LedgerV2, AcceptedGap, assertPlainPath(), buildLedger(), classify() (+66 more)

### Community 248 - "Shipped: consolidation-schemas"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2a.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2a consolidation-schemas, Scope reconciliation (+2 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "metrics-lock.test.mts"
Cohesion: 0.08
Nodes (34): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+26 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "orca-preflight.mts"
Cohesion: 0.07
Nodes (39): Probe child process policy, refusal(), absolutePathEntries(), byteLength(), CALL_TIMEOUT_MS, CALLS, cli(), Context (+31 more)

### Community 255 - "post-edit-check.mts"
Cohesion: 0.20
Nodes (11): check(), fileUrl(), loadTypescript(), main(), Plain, resolveMain(), Fake, projectWithTypescript() (+3 more)

### Community 256 - "flow-render.mts"
Cohesion: 0.10
Nodes (35): emptyCallout(), inertProse(), TokenCell, Cellish, checked(), count(), explainer(), flatten() (+27 more)

### Community 257 - "/sync — Sync Tasks with Notion"
Cohesion: 0.13
Nodes (15): After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default), Manual: `/sync` (+7 more)

### Community 258 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 259 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 260 - "stack.md"
Cohesion: 0.06
Nodes (25): Plan, ui-design, AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure (+17 more)

### Community 261 - "Done Work"
Cohesion: 0.06
Nodes (31): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+23 more)

### Community 263 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 264 - ".claude/skills/setup/SKILL.md"
Cohesion: 0.08
Nodes (16): setup, Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status (+8 more)

### Community 266 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 268 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 269 - "flow-report.mts"
Cohesion: 0.12
Nodes (26): REASONS, FILE_NAMES, Format, ownsFormat(), renderFormats(), applyReport(), Chain, Collected (+18 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.14
Nodes (14): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+6 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.11
Nodes (19): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+11 more)

### Community 274 - "Shipped: installed-sync"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2d.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2d installed-sync, Scope reconciliation (+2 more)

### Community 275 - "/search — Search Project Knowledge"
Cohesion: 0.04
Nodes (41): search, 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default) (+33 more)

### Community 277 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 278 - "opencode-plugin.test.mts"
Cohesion: 0.15
Nodes (8): Event, here, PluginRun, pluginUrl, testDeps, ToolHook, V1Hooks, nodeFs

### Community 279 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 280 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 281 - "workflow-capture.ts"
Cohesion: 0.23
Nodes (12): CAPTURED_EVENTS, hook(), recordCapture(), skillPayload(), subscribe(), V1PluginContext, V1ToolInput, V2Event (+4 more)

### Community 282 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 283 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 284 - "orca-start.test.mts"
Cohesion: 0.06
Nodes (39): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+31 more)

### Community 285 - "AI Workflow"
Cohesion: 0.06
Nodes (32): Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options, Testing, Why some tests stay slow, Audit evidence and exclusions, Checker limits and review provenance, Documentation ownership (+24 more)

### Community 286 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.20
Nodes (10): V1Plugin, withPlugin(), Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes (+2 more)

### Community 287 - "README.md"
Cohesion: 0.03
Nodes (50): Bundle Sync, Design notes, Managed-write safety and interrupted compaction, Set up, ccusage report, Token Consumption, Upgrading from the old collector, Checking a project without running its code (+42 more)

### Community 288 - "Status"
Cohesion: 0.25
Nodes (8): Active pitches, /cooldown due now (29 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped), Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 289 - ".claude/agents/code-reviewer.md"
Cohesion: 0.12
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 290 - ".claude/skills/project-kickoff/SKILL.md"
Cohesion: 0.11
Nodes (13): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records, Core Capabilities (+5 more)

### Community 291 - "Optional Orca vendor policy"
Cohesion: 0.13
Nodes (16): claude(), Fix table, Automatic start (every workflow phase), Codex startup and coordinator preparation, Contract check, Explicit runtime inspection, Inspect without execution, `integrations.orca` in `ai-workflow.toon` (schemaVersion 3) (+8 more)

### Community 292 - "Source-review supplement: orca-vendor-orchestration"
Cohesion: 0.40
Nodes (5): Closure and provenance, Configuration and coordination boundaries, Historical feasibility, Source-review supplement: orca-vendor-orchestration, Validation boundaries

### Community 294 - "Architectural Principles"
Cohesion: 0.33
Nodes (6): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles

### Community 295 - "Architectural Principles"
Cohesion: 0.33
Nodes (6): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles

### Community 297 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.29
Nodes (7): Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 304 - "invariants.test.mts"
Cohesion: 0.18
Nodes (10): ADAPTERS, boundaryFindings(), files, root, SKIP, sources, testDeps, tmpdir() (+2 more)

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 306 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 307 - "System Design Checklist"
Cohesion: 0.40
Nodes (5): Functional Requirements, Non-Functional Requirements, Operations, System Design Checklist, Technical Design

### Community 308 - "AGENTS.md"
Cohesion: 0.14
Nodes (13): AGENTS.md, Architecture, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+5 more)

### Community 309 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 310 - "System Design Checklist"
Cohesion: 0.40
Nodes (5): Functional Requirements, Non-Functional Requirements, Operations, System Design Checklist, Technical Design

### Community 311 - "Common Patterns"
Cohesion: 0.50
Nodes (4): Backend Patterns, Common Patterns, Data Patterns, Frontend Patterns

### Community 312 - "Project-Specific Architecture (Example)"
Cohesion: 0.50
Nodes (4): Current Architecture, Key Design Decisions, Project-Specific Architecture (Example), Scalability Plan

### Community 315 - "orca-start.mts"
Cohesion: 0.12
Nodes (23): Receipt, ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget, decideStart(), Env, hasNormalBypass() (+15 more)

### Community 317 - ".claude/skills/workflow-doctor/SKILL.md"
Cohesion: 0.29
Nodes (3): Workflow Doctor, Workflow Doctor, Workflow Doctor

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 319 - "Shipped: connected-process-graph"
Cohesion: 0.18
Nodes (11): Approval and closure, Approval receipt (p1.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P1 connected-process-graph, Scope reconciliation (+3 more)

### Community 320 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 321 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 322 - ".claude/skills/critique/SKILL.md"
Cohesion: 0.14
Nodes (8): Critique, Shape, Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 323 - ".claude/agents/i18n-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 325 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 326 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 327 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 328 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 329 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 330 - "Refactor & Dead Code Cleaner"
Cohesion: 0.17
Nodes (12): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+4 more)

### Community 332 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.17
Nodes (12): A1 prerequisite, Historical contradictions, Limits and open items, Measurements, Plan and event mapping, Rollout check, Scope and contract, Shaping origin and part B (+4 more)

### Community 333 - "Eval Harness"
Cohesion: 0.18
Nodes (11): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+3 more)

### Community 334 - "Shipped: connected-memory-consolidation"
Cohesion: 0.40
Nodes (5): Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts

### Community 338 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.18
Nodes (11): H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom, H4: Consistency & Standards, H5: Error Prevention, H6: Recognition vs Recall, H7: Flexibility & Efficiency (+3 more)

### Community 341 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 343 - "getServer"
Cohesion: 0.35
Nodes (11): cleanText(), fetchJson(), getServer(), isExactVersion(), isRegistryName(), ownDoc(), projectServer(), renderFind() (+3 more)

### Community 344 - "Source-review supplement: state-report-redesign"
Cohesion: 0.18
Nodes (11): tokens(), Summary, What shipped, Contract and docs, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-report-redesign (+3 more)

### Community 345 - "parseRange"
Cohesion: 0.22
Nodes (10): engineRange, parseRange(), Decisions and deviations, Followups, Historical verification, Limits and no-gos, Problem and design, Scopes and behavior (+2 more)

### Community 350 - "workflow-metrics-report.test.mts"
Cohesion: 0.27
Nodes (9): Draft, DraftBlock, draftOf(), factOf(), nativeAt(), rowsOf(), scenario(), LIMITS (+1 more)

### Community 354 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 355 - "knowledge"
Cohesion: 0.09
Nodes (22): Knowledge Graph, knowledge(), outcome(), docs(), missingSkillIgnoreRules(), Step 5b: Build the Knowledge Graph, Step 5b: Build the Knowledge Graph, Prevention (+14 more)

### Community 359 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 369 - "isSupportedVersion"
Cohesion: 0.22
Nodes (11): Dispatch core (opt-in, library only), isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items (+3 more)

### Community 370 - "Pitch: 11-state-multi-page"
Cohesion: 0.06
Nodes (33): preview(), State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the page drafts, Step 4 — Validate every page, then deliver, Step 5 — Report, What this skill never touches (+25 more)

### Community 372 - "Source-review supplement: state-fragment-sanitizer"
Cohesion: 0.22
Nodes (9): Audit triage, Build history, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-fragment-sanitizer, Standing constraints, Verification history (+1 more)

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (31): [1.0.0] - 2026-09-23, [1.2.0] - 2026-09-23, [2.19.0] - 2026-10-08, [2.22.4] - 2026-10-09, [2.31.1] - 2026-10-18, [2.31.5] - 2026-10-18, [2.43.1] - 2026-10-22, [2.44.0] - 2026-10-22 (+23 more)

### Community 374 - "Steps"
Cohesion: 0.22
Nodes (9): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+1 more)

### Community 381 - "Plan"
Cohesion: 0.22
Nodes (8): Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit, When to use

### Community 382 - ".project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md"
Cohesion: 0.08
Nodes (25): Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary, Symptoms, Issue: a temp-fixture helper that realpaths its result silently voids a macOS alias guard (+17 more)

### Community 388 - "Steps"
Cohesion: 0.22
Nodes (9): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+1 more)

### Community 394 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 402 - "Shape"
Cohesion: 0.25
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 423 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 425 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 427 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 432 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 434 - "Audit cycles 1–2 — 11-state-multi-page (Track A)"
Cohesion: 0.29
Nodes (6): Audit cycles 1–2 — 11-state-multi-page (Track A), code-reviewer, cross-pitch-conflict-checker, Evidence, security-reviewer, test-coverage-checker

### Community 435 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 436 - "Shape Lite"
Cohesion: 0.33
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 440 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 442 - "Source-review supplement: workflow-usage-metrics"
Cohesion: 0.33
Nodes (6): Audit triage and provenance, Contract limits (historical), Historical counts, Limitations, Scope and revision, Source-review supplement: workflow-usage-metrics

### Community 444 - "Dependency Security"
Cohesion: 0.40
Nodes (5): After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules

### Community 445 - ".project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md"
Cohesion: 0.40
Nodes (4): Issue: lint-clean outcome records did not prove navigable retained content, Observation, Prevention, Resolution

### Community 447 - "Audit cycle 1 — connected-memory-consolidation (P1 and P2a)"
Cohesion: 0.40
Nodes (5): Acknowledged (log.md), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), Must-fix (blocks /ship), Should-fix (all fixed this cycle, each with a test that fails when the fix is removed)

### Community 449 - "Rule: workflow-only data that agents load starts as TOON"
Cohesion: 0.50
Nodes (4): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold)

### Community 457 - "Review Workflow"
Cohesion: 0.50
Nodes (4): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Review Workflow

### Community 461 - "Review Workflow"
Cohesion: 0.50
Nodes (4): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Review Workflow

### Community 466 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 468 - "overview.md"
Cohesion: 0.09
Nodes (14): shape-lite, switch, Parallel pitches, Steps, /switch — Switch Pitches, Arguments, Guardrails, Shape Lite (+6 more)

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

## Knowledge Gaps
- **4161 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4156 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4613 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **136 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `mcp.mts`, `Followups`, `orca-dispatch.mts`, `spawnSync`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `config-migrate.mts`, `mcp-registry.mts`, `token-tool.mts`, `mcp-remove.mts`, `review-bench.mts`, `token-usage-report.mts`, `graphify.mts`, `workspace-report.mts`, `workflow-metrics-state.mts`, `orca-reconcile.test.mts`, `orca-contract.mts`, `orca-eval-grader.test.mts`, `session-ledger.mts`, `config.test.mts`, `mcp-install.mts`, `mcp-sync.mts`, `archify-draft.test.mts`, `mcp-json-entry.mts`, `orca-evidence.mts`, `flow-join.mts`, `Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason`, `orca-eval-grader.mts`, `workflow-metrics-state.test.mts`, `skill-vendors.test.mts`, `skill-source.mts`, `flow-report.test.mts`, `graphify-relations.mts`, `mcp.test.mts`, `facts-gather.mts`, `token-tool.test.mts`, `test-helpers.mts`, `mcp-json-entry.test.mts`, `orca-reconcile.mts`, `workflow-doctor.mts`, `orca-dispatch.test.mts`, `createTestDeps`, `skill-registry.mts`, `setup-validator.mts`, `workflow-doctor.test.mts`, `skill-defaults.test.mts`, `config.mts`, `recordWorkflowEvent`, `orca-run.mts`, `mcp-vendors.mts`, `MCP servers: server list and access contract`, `outcome-record.mts`, `orca-run.test.mts`, `project-state.mts`, `browser-runtime.test.mts`, `mcp-registry.test.mts`, `orca-ledger.mts`, `types.mts`, `pre-ship-verify.mts`, `config-migrate.test.mts`, `consolidation-migrate.test.mts`, `node.mts`, `data-file.mts`, `orca-policy.mts`, `FsDeps`, `facts-project.test.mts`, `migrate.mts`, `facts-project.mts`, `legacy-upgrade.mts`, `skill-sync.test.mts`, `add-skill.test.mts`, `project-state.test.mts`, `skill-sync.mts`, `orca-launch-gate.mts`, `createNodeDeps`, `Source-review supplement: state-ai-authoring`, `legacy-upgrade.test.mts`, `stuck-uphill-detector.mts`, `skill-compress-guard.test.mts`, `validate.test.mts`, `orca-apply.test.mts`, `orca-start-codex-hook.mts`, `docs-links.mts`, `changelog.mts`, `bundle-sync.mts`, `Event contract`, `Codex handoff — start here`, `workflow-capture.mts`, `pitch-compress.mts`, `metrics-lock.test.mts`, `orca-preflight.mts`, `post-edit-check.mts`, `flow-report.mts`, `orca-start.test.mts`, `Entity: Graphify (knowledge-graph front end)`, `orca-start.mts`, `workflow-metrics-report.test.mts`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4161 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.039764359351988215 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `[2.19.1] - 2026-10-08`, `_followups.md`, `[1.1.0] - 2026-09-23`, `[2.16.0] - 2026-10-08`, `[2.16.2] - 2026-10-08`, `[2.26.0] - 2026-10-16`, `[2.24.0] - 2026-10-16`, `[2.47.0] - 2026-10-22`, `[2.35.0] - 2026-10-20`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.37.0] - 2026-10-20`, `[2.8.2] - 2026-09-26`, `[2.4.0] - 2026-09-25`, `[2.30.1] - 2026-10-17`, `[2.32.0] - 2026-10-19`, `[2.8.4] - 2026-09-26`, `[2.0.1] - 2026-09-23`, `[2.34.0] - 2026-10-19`, `[2.71.0] - 2026-12-08`, `[2.15.1] - 2026-10-08`, `[2.46.0] - 2026-10-22`, `[2.11.1] - 2026-10-08`, `[2.18.0] - 2026-10-08`, `[2.0.0] - 2026-09-23`, `[2.48.0] - 2026-10-22`, `[2.31.6] - 2026-10-19`, `[2.21.0] - 2026-10-09`, `[2.36.0] - 2026-10-20`, `[2.13.0] - 2026-10-08`, `[2.40.0] - 2026-10-21`, `[2.42.0] - 2026-10-22`, `[2.50.3] - 2026-11-23`, `[2.8.5] - 2026-09-26`, `[2.20.0] - 2026-10-08`, `[2.20.1] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[2.53.0] - 2026-11-24`, `[2.58.1] - 2026-11-26`, `[2.62.0] - 2026-11-28`, `[2.31.0] - 2026-10-17`, `[2.1.0] - 2026-09-23`, `[2.68.0] - 2026-12-08`, `[1.1.1] - 2026-09-23`, `[2.72.0] - 2026-12-08`, `[2.31.3] - 2026-10-18`, `[2.29.0] - 2026-10-17`, `[2.54.0] - 2026-11-24`, `[2.8.1] - 2026-09-25`, `[2.37.1] - 2026-10-20`, `[2.48.1] - 2026-10-22`, `[2.30.0] - 2026-10-17`, `[2.50.1] - 2026-10-23`, `[2.58.0] - 2026-11-26`, `[2.3.0] - 2026-09-24`, `[2.31.2] - 2026-10-18`, `[2.60.0] - 2026-11-27`, `[2.45.1] - 2026-10-22`, `[2.11.0] - 2026-10-08`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.38.0] - 2026-10-21`, `[1.2.1] - 2026-09-23`, `[2.66.0] - 2026-12-08`, `[2.63.0] - 2026-11-28`, `[2.2.0] - 2026-09-23`, `[2.52.1] - 2026-11-24`, `[2.77.0] - 2026-12-10`, `[2.78.0] - 2026-12-10`, `[2.47.1] - 2026-10-22`, `[2.8.0] - 2026-09-25`, `[2.12.0] - 2026-10-08`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.18.1] - 2026-10-08`, `[2.16.1] - 2026-10-08`, `[2.10.0] - 2026-10-07`, `[2.22.5] - 2026-10-09`, `[2.9.1] - 2026-10-07`, `[2.59.0] - 2026-11-26`, `[2.64.0] - 2026-11-28`, `[2.22.0] - 2026-10-09`, `[2.75.0] - 2026-12-10`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.35.1] - 2026-10-20`, `[2.49.0] - 2026-10-23`, `[2.55.0] - 2026-11-25`, `[2.67.0] - 2026-12-08`, `[2.76.0] - 2026-12-10`, `[2.61.0] - 2026-11-28`, `[2.69.0] - 2026-12-08`, `[2.31.4] - 2026-10-18`, `[2.70.0] - 2026-12-08`, `[2.74.0] - 2026-12-09`, `[2.73.1] - 2026-12-09`, `[2.9.0] - 2026-10-07`, `[2.14.0] - 2026-10-08`, `[2.17.0] - 2026-10-08`, `[2.22.1] - 2026-10-09`, `[2.22.2] - 2026-10-09`, `[2.23.0] - 2026-10-16`, `[2.28.0] - 2026-10-16`, `[2.31.7] - 2026-10-19`, `[2.43.0] - 2026-10-22`, `[2.50.0] - 2026-10-23`, `[2.39.0] - 2026-10-21`, `[2.65.0] - 2026-11-30`, `[2.41.0] - 2026-10-22`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.51.0] - 2026-11-23`, `[2.57.0] - 2026-11-25`, `[2.59.3] - 2026-11-27`, `[2.65.1] - 2026-11-30`, `[2.8.3] - 2026-09-26`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `createTestDeps()` (e.g. with `Boundary validator` and `Writing a script`) actually correct?**
  _`createTestDeps()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `index.md` be split into smaller, more focused modules?**
  _Cohesion score 0.028192681105302465 - nodes in this community are weakly interconnected._