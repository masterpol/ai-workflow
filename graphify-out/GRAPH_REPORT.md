# Graph Report - ai-workflow-portable  (2026-12-10)

## Corpus Check
- 840 files · ~952,853 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 8990 nodes · 18115 edges · 459 communities (326 shown, 133 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 942 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b4ef9b6e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- skill-registry.mts
- mcp.mts
- Pattern: local eval data must be gitignored alongside the dataset specs
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- mcp.test.mts
- Followups
- orca-dispatch.mts
- flow-report.test.mts
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- Pattern: a read-only report over a project tree treats the tree as data, never as code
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
- token-tool.test.mts
- Decision: how `/pitch-compress` decides a deletion is safe
- tempFixture
- _followups.md
- Eval Harness Skill
- Eval Harness Skill
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- validUsage
- workspace-report.mts
- Observability Rules
- Performance Rules
- FsDeps
- orca-assign.mts
- CI/CD & Deployment Rules
- workflow-metrics-state.mts
- orca-diff-admit.mts
- orca-contract.mts
- orca-eval-grader.test.mts
- facts-sql.mts
- Portable skill defaults: retained design and verification
- /setup — Project Setup & Context Generation
- session-ledger.mts
- config.test.mts
- Source-review supplement: runner-aware-runtime-boundary-validator
- mcp-install.mts
- mcp-sync.mts
- archify-draft.test.mts
- .claude/skills/shape-lite/SKILL.md
- /impact — Impact Analysis
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- createNodeDeps
- orca-eval-grader.mts
- workflow-metrics-state.test.mts
- spawnSync
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- .project/knowledge/decisions/project-state-report-design.md
- skill-vendors.test.mts
- Issue: Node's strip-only TypeScript mode rejects constructor parameter properties
- Knowledge Graph
- Knowledge Graph
- Codex Orca coordinator parity: retained source evidence
- Model Routing Strategy
- orca-run.test.mts
- graphify-relations.mts
- workflow-contracts.test.mts
- facts-gather.mts
- orca-launch-gate.mts
- index.md
- /sync — Sync Tasks with Notion
- Security Reviewer
- Source-review supplement: unified-toon-config
- mcp-json-entry.test.mts
- skill-sync.mts
- facts-gather.test.mts
- Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0)
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- semver-range.mts
- createFactsGather
- README.md
- installed-upgrade.test.mts
- orca-preflight.test.mts
- own
- PitchCompressApi
- setup-validator.mts
- Issue: guard tests can fail for the wrong reason
- Issue: a subagent's audit report contained numbers and names the code and the test run contradicted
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
- orca-reconcile.test.mts
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- workflow-metrics-report.test.mts
- mcp-vendors.mts
- Optional Orca vendor policy
- outcome-record.mts
- orca-launch-gate.test.mts
- Harness Integration Guide
- Codex handoff — start here
- .project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Source-review supplement: orca-role-pools
- MCP servers: server list and access contract
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- orca-vendors.md
- /setup — Project Setup & Context Generation
- orca-ledger.mts
- Phase 4: Ship
- entry.mts
- .project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- /test-strategy — Smart Testing
- orca-diff-admit.test.mts
- config-migrate.test.mts
- Compaction record: state-quoted-fonts
- types.mts
- toon-data.mts
- data-file.mts
- pitch-archive.test.mts
- connected-memory-consolidation
- hooks
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- runtime.test.mts
- facts-deploy.mts
- Entity: Name
- facts-project.test.mts
- Compaction record: independent-rereview-catch-up
- facts-project.mts
- ref_node_assert
- RuntimeDeps
- writeMcpDataFile
- Bug: [Short Description]
- createProjectFacts
- consolidation-migrate.mts
- skill-source.mts
- Compaction record: orca-vendor-reconcile
- orca-apply.mts
- Issue: Title
- Pattern: Title
- Plan: 11-state-multi-page (Track A)
- .claude/agents/cross-pitch-conflict-checker.md
- .claude/skills/add-skill/SKILL.md
- /test-strategy — Smart Testing
- .cursor/agents/code-reviewer.md
- Phase 2: Build
- add-skill.mts
- Issue: Title
- Pattern: Title
- runDirect
- Pitch Compress
- .claude/agents/eval-regression-projector.md
- .claude/agents/skeptic.md
- Decision Title
- facts-ci.mts
- Steps
- .claude/skills/dependency-security/SKILL.md
- .claude/skills/changelog/SKILL.md
- skill-vendors.mts
- runScript
- .claude/skills/setup/SKILL.md
- facts-sql.test.mts
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- reconcile
- Build Error Resolver
- AGENTS.md
- .claude/agents/code-reviewer.md
- legacy-upgrade.mts
- bundle-sync.mts
- add-skill.test.mts
- Decision Title
- Activities (in order)
- .claude/skills/critique/SKILL.md
- Lossless projection in replace-style upserts
- sync
- validate.test.mts
- orca-apply.test.mts
- .claude/agents/eval-runner.md
- Project Kickoff
- standalone
- workflow-doctor.mts
- orcaMultiAgentEnabled
- Pitch: 13-archify-local-reports
- Source-review supplement: state-ai-authoring
- Build Error Resolver
- Issue: A prose skill instruction referenced a CLI flag as if invocation arguments were already a clean single value, but they are free-form text
- Project Kickoff
- .claude/agents/architect.md
- changelog.test.mts
- Internationalization (i18n) Rules
- workflow-capture.ts
- Steps
- structure
- Compaction record: orca-vendor-dispatch
- .claude/agents/knowledge-historian.md
- Architectural Boundaries
- validateReport
- .claude/agents/i18n-checker.md
- .claude/agents/cross-pitch-projector.md
- stuck-uphill-detector.mts
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- OpenCode + Orca Handoff
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- .claude/skills/eval-harness/SKILL.md
- Feature: [Feature Name]
- Architecture Context
- Compaction record: bundle-sync-marker-fix
- 2. Search by Scope
- Pitch Compress
- Source-review supplement: instruction-compression
- .project/knowledge/decisions/workspace-report-reads-and-never-acts.md
- /search — Search Project Knowledge
- Entity: Graphify (knowledge-graph front end)
- ADR-NNNN: [Decision Title]
- skill-sync.test.mts
- tokens
- Hill chart: 13-archify-local-reports (Track A)
- Phase 1: Plan
- createTestDeps
- pitch-compress.mts
- Shipped: consolidation-schemas
- [1.1.0] - 2026-09-23
- AI-Assisted Development Workflow
- metrics-lock.test.mts
- Runs
- Pitch: connected-memory-consolidation
- orca-preflight.mts
- Compaction record: ts-runtime-injection
- flow-render.mts
- .claude/skills/ship-pitch/SKILL.md
- StatLike
- Metrics report dimensions: retained source detail
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- Done Work
- skillDirOfPhase
- Issue: Orca collect refuses a path that dispatch authorized
- Issue: a missing tracked file is not an undeleted deletion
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
- Exit criteria per scope (machine-checkable)
- [2.24.0] - 2026-10-16
- Shipped: legacy-upgrade
- [2.28.0] - 2026-10-16
- Grader Types
- Integration Patterns
- Source-review supplement: test-execution-performance
- Grader Types
- Integration Patterns
- orca-start.test.mts
- Compaction record: readme-split
- project-state.mts
- .project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md
- Source-review supplement: shape-lite
- Compaction record: fix-workflow-runner-env
- Project state report: retained source detail
- [2.41.0] - 2026-10-22
- Stack Context
- [2.47.0] - 2026-10-22
- .project/status.md
- Shipped: 13-archify-local-reports, Track A
- Audit
- Compaction record: orca-vendor-reconcile-integration
- Pitch: workflow-v3-rollout
- [2.35.0] - 2026-10-20
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- .claude/skills/workflow-doctor/SKILL.md
- Rollout readiness: workflow-v3-rollout
- [2.31.5] - 2026-10-18
- [2.64.1] - 2026-11-29
- AGENTS.md
- /search — Search Project Knowledge
- orca-reconcile.mts
- Source-review supplement: path-safety-hardening
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- orca-start.mts
- [2.37.0] - 2026-10-20
- Phase 5: Cooldown
- Collector robustness: retained implementation history
- Shipped: connected-process-graph
- .claude/agents/test-coverage-checker.md
- [2.50.3] - 2026-11-23
- [2.8.6] - 2026-09-28
- [2.8.2] - 2026-09-26
- Bundle Sync
- PitchArchiveApi
- .claude/skills/setup-validator/SKILL.md
- [2.8.3] - 2026-09-26
- .project/context/README.md
- Shipped: connected-memory-consolidation
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- [2.30.1] - 2026-10-17
- [2.32.0] - 2026-10-19
- Closing criteria requiring an owner decision
- [2.8.4] - 2026-09-26
- Event contract
- Source-review supplement: agent-model-sweep
- [2.34.0] - 2026-10-19
- [2.71.0] - 2026-12-08
- [2.73.0] - 2026-12-08
- [2.46.0] - 2026-10-22
- [2.11.1] - 2026-10-08
- [2.18.0] - 2026-10-08
- [2.15.1] - 2026-10-08
- knowledge
- [2.0.0] - 2026-09-23
- [2.48.0] - 2026-10-22
- [2.57.0] - 2026-11-25
- docs-links.mts
- [2.21.0] - 2026-10-09
- [2.22.4] - 2026-10-09
- [2.13.0] - 2026-10-08
- [2.59.2] - 2026-11-26
- [2.31.7] - 2026-10-19
- [2.19.0] - 2026-10-08
- [2.8.5] - 2026-09-26
- isSupportedVersion
- Pitch: 11-state-multi-page
- [2.20.0] - 2026-10-08
- Source-review supplement: state-fragment-sanitizer
- Changelog
- [2.60.0] - 2026-11-27
- [2.20.1] - 2026-10-08
- [2.6.0] - 2026-09-25
- [2.53.0] - 2026-11-24
- [2.58.1] - 2026-11-26
- [2.62.0] - 2026-11-28
- [2.31.0] - 2026-10-17
- [2.42.0] - 2026-10-22
- .project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md
- [2.1.0] - 2026-09-23
- [2.68.0] - 2026-12-08
- [1.1.1] - 2026-09-23
- [2.72.0] - 2026-12-08
- [2.31.3] - 2026-10-18
- [2.77.0] - 2026-12-10
- [2.29.0] - 2026-10-17
- [2.8.0] - 2026-09-25
- [2.8.1] - 2026-09-25
- [2.37.1] - 2026-10-20
- [2.48.1] - 2026-10-22
- .project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md
- .project/records/shipped/_template.md
- [2.30.0] - 2026-10-17
- [2.50.1] - 2026-10-23
- [2.36.0] - 2026-10-20
- [2.3.0] - 2026-09-24
- Hill chart: {slug}
- [2.31.2] - 2026-10-18
- [2.39.0] - 2026-10-21
- Source-review supplement: orca-vendor-orchestration
- [2.45.1] - 2026-10-22
- [2.11.0] - 2026-10-08
- [2.52.0] - 2026-11-23
- [2.32.1] - 2026-10-19
- [2.38.0] - 2026-10-21
- [1.2.0] - 2026-09-23
- [2.50.2] - 2026-11-23
- [2.63.0] - 2026-11-28
- [2.2.0] - 2026-09-23
- [2.52.1] - 2026-11-24
- [2.31.1] - 2026-10-18
- [2.47.1] - 2026-10-22
- [2.0.1] - 2026-09-23
- [2.12.0] - 2026-10-08
- [2.25.0] - 2026-10-16
- [2.15.0] - 2026-10-08
- [2.14.1] - 2026-10-08
- [2.18.1] - 2026-10-08
- Rule: workflow-only data that agents load starts as TOON
- [2.16.1] - 2026-10-08
- [2.56.0] - 2026-11-25
- [2.10.0] - 2026-10-07
- [2.22.5] - 2026-10-09
- [2.9.1] - 2026-10-07
- [2.59.0] - 2026-11-26
- [2.64.0] - 2026-11-28
- [2.65.1] - 2026-11-30
- [2.22.0] - 2026-10-09
- [2.51.0] - 2026-11-23
- Bundle Sync
- [2.75.0] - 2026-12-10
- [2.27.0] - 2026-10-16
- [2.33.0] - 2026-10-19
- Source-review supplement: fix-instruction-conflicts
- [2.35.1] - 2026-10-20
- Pitch compaction: retained delivery and safety history
- [2.49.0] - 2026-10-23
- [2.59.1] - 2026-11-26
- [2.66.0] - 2026-12-08
- [2.55.0] - 2026-11-25
- [2.58.0] - 2026-11-26
- [2.67.0] - 2026-12-08
- Portable skill installation: retained source history
- usage-log.md
- [2.76.0] - 2026-12-10
- [2.61.0] - 2026-11-28
- [2.69.0] - 2026-12-08
- [2.31.4] - 2026-10-18
- [2.70.0] - 2026-12-08
- .claude/skills/fix/SKILL.md
- [2.74.0] - 2026-12-09
- [2.73.1] - 2026-12-09
- [2.9.0] - 2026-10-07
- .claude/skills/pitch-compress/SKILL.md
- Audit cycle 1 — connected-memory-consolidation (P1 and P2a)
- Ship knowledge extraction and incident triage
- .claude/skills/switch/SKILL.md
- Source-review supplement: toon-machine-data
- Hill chart: {slug}
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- [2.22.3] - 2026-10-09
- [2.44.0] - 2026-10-22
- [2.19.1] - 2026-10-08
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 188 edges
2. `Changelog` - 132 edges
3. `createTestDeps()` - 122 edges
4. `createNodeDeps()` - 120 edges
5. `Followups` - 106 edges
6. `tempFixture()` - 97 edges
7. `main()` - 83 edges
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
- `What Archify already gives us (pinned v3.3.0, installed) and what this pitch uses that is new` --references--> `workflow()`  [INFERRED]
  .project/pitches/11-state-multi-page/pitch.md → ai-framework/scripts/facts-gather.mts
- `Problem and corrections` --references--> `pitches()`  [INFERRED]
  .project/records/legacy-upgrades/state-deep-evidence.md → ai-framework/scripts/facts-gather.mts

## Import Cycles
- None detected.

## Communities (459 total, 133 thin omitted)

### Community 0 - "skill-registry.mts"
Cohesion: 0.09
Nodes (34): acquire(), cleanup(), codeOf(), Created, defaultDeps(), fromBase64(), Journal, json() (+26 more)

### Community 1 - "mcp.mts"
Cohesion: 0.04
Nodes (85): Manage MCP, ACCESS_HOME_LABELS, ACCESS_PATH, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, AccessResult, AccessWrite (+77 more)

### Community 2 - "Pattern: local eval data must be gitignored alongside the dataset specs"
Cohesion: 0.03
Nodes (77): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Decision, Decision: the MCP access check reads vendor configs and CLIs, and every doubtful answer is `unknown` (2.67.0) (+69 more)

### Community 3 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.04
Nodes (47): Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Consequences, Context, Decision (+39 more)

### Community 4 - "mcp.test.mts"
Cohesion: 0.04
Nodes (46): main(), base, notice(), AccessFileData, CheckReportPrinted, ConnectReport, base, ConnectRun (+38 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (75): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+67 more)

### Community 6 - "orca-dispatch.mts"
Cohesion: 0.06
Nodes (60): OpenCode agent id, request ids and releasing workers, ACCESS_VENDOR, AccessPass, blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport(), coordinatorFinished() (+52 more)

### Community 7 - "flow-report.test.mts"
Cohesion: 0.13
Nodes (23): apply(), bytes(), FsOverrides, full(), generations(), group(), NAMES, outsideDir() (+15 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.08
Nodes (51): archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf(), CompactionContext, createPitchArchive(), archive() (+43 more)

### Community 10 - "main"
Cohesion: 0.16
Nodes (46): loadConfig(), main(), absolute(), checkAgent(), checkCavemanState(), checkClaudeCaptureWiring(), checkClaudeStartupWiring(), checkCodexStartupWiring() (+38 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.06
Nodes (53): emptyCallout(), inert, inertProse(), allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus() (+45 more)

### Community 12 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.05
Nodes (45): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Decision, Decision: workflow checks treat the checked project as data (+37 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.11
Nodes (41): assertPinned(), buildModel(), DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory(), entry() (+33 more)

### Community 14 - "mcp-registry.mts"
Cohesion: 0.06
Nodes (38): cleanText(), CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, describeForm(), Doc, ENV_NAME (+30 more)

### Community 15 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.06
Nodes (33): Consistency, Control & Freedom, Efficiency, Error Handling, H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom (+25 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "token-tool.mts"
Cohesion: 0.06
Nodes (67): assertCcusageArgv(), breakdowns(), buildCcusageArgs(), bundleFile(), ccusageEnv(), checkDestination(), codexModels(), Count (+59 more)

### Community 18 - "Context Management"
Cohesion: 0.07
Nodes (29): 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority, Context Loading Protocol (+21 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (30): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+22 more)

### Community 20 - "mcp-remove.mts"
Cohesion: 0.09
Nodes (35): JsonRemoveTarget, RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused() (+27 more)

### Community 21 - ".cursor/agents/architect.md"
Cohesion: 0.07
Nodes (27): 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security, 4. Trade-Off Analysis (+19 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.05
Nodes (42): CLI, grader and live-smoke status, collect(), valid(), state report hardening leftovers (audit cycles 2-3 of state-multipage-report, 2026-10-08), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above) (+34 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.05
Nodes (74): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+66 more)

### Community 24 - "token-tool.test.mts"
Cohesion: 0.05
Nodes (63): LedgerSpan, archifyInstalled(), formatTokens(), usd(), CONFIG_PATH, Cost, MAX_OUTPUT_BYTES, MESSAGES (+55 more)

### Community 25 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.04
Nodes (47): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+39 more)

### Community 26 - "tempFixture"
Cohesion: 0.04
Nodes (64): withRoot(), project(), workflowProject(), buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle() (+56 more)

### Community 27 - "_followups.md"
Cohesion: 0.04
Nodes (46): Context, Decision, Decision: one `ai-workflow.toon`, schemaVersion 2, Orca nested under `integrations.orca`, Fix and rule, Issue: a lazy fence-stripping regex over CLAUDE.md was quadratic, Pattern: resolve a caller-supplied limits object once, into a plain snapshot, before any cap is checked, Related, Summary (+38 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 29 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 30 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.04
Nodes (57): Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives, Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23) (+49 more)

### Community 31 - "validUsage"
Cohesion: 0.14
Nodes (34): count(), date(), keysAre(), normalizeEvent(), object(), scopeKey(), storedName(), storedPitch() (+26 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.08
Nodes (43): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+35 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (23): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+15 more)

### Community 35 - "FsDeps"
Cohesion: 0.04
Nodes (25): What it reads, and what it never does, Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention (+17 more)

### Community 36 - "orca-assign.mts"
Cohesion: 0.22
Nodes (15): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+7 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-state.mts"
Cohesion: 0.05
Nodes (74): usageState(), activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode() (+66 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.09
Nodes (30): ADMIT_BUDGET_MS, admitDiff(), AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder, EntryKind (+22 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.09
Nodes (35): buildSnapshot(), byteLength(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot, diffContract() (+27 more)

### Community 41 - "orca-eval-grader.test.mts"
Cohesion: 0.07
Nodes (31): DispatchOutcome, dispatchScope(), dispatchWithRetries(), needsOutcome(), ReportOutcome, DATASET_FILE, GradeOptions, GradeReport (+23 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.13
Nodes (22): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+14 more)

### Community 43 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "session-ledger.mts"
Cohesion: 0.18
Nodes (23): appendLedgerRow(), code(), exact(), isVendor(), lastContext(), LEDGER_FILE, LEDGER_MAX_BYTES, LedgerEvent (+15 more)

### Community 46 - "config.test.mts"
Cohesion: 0.09
Nodes (19): REGISTRY_NAME, errorCodes, MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE, MCP_SERVER_ID, MCP_SOURCE (+11 more)

### Community 47 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.05
Nodes (55): How to improve this flow, buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor(), headerVariable() (+47 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (96): applyInstall(), RemoveCode, RemoveStatus, APPLY_FIX_LINES, ApplyOptions, ApplyRefusalCode, applyRemovals(), applySync() (+88 more)

### Community 50 - "archify-draft.test.mts"
Cohesion: 0.11
Nodes (26): ARCHIFY_BIN, archifyCommands(), ArchifyDraftError, ChainLink, codeOf(), count(), countBy(), createExclusive() (+18 more)

### Community 51 - ".claude/skills/shape-lite/SKILL.md"
Cohesion: 0.07
Nodes (21): shape-lite, Constraints, Inputs (provided by dispatcher), Output structure, Process, Arguments, Guardrails, Shape Lite (+13 more)

### Community 52 - "/impact — Impact Analysis"
Cohesion: 0.06
Nodes (29): impact, 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate (+21 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.09
Nodes (25): CASE_STATUS, CaseSpec, Context, Criterion, Dataset, deps, Evidence, Files (+17 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (47): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+39 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (67): Agg, Bounds, cells(), child(), cmp(), count(), entries(), exactPhase() (+59 more)

### Community 56 - "createNodeDeps"
Cohesion: 0.07
Nodes (34): commandOf(), defaultDeps(), freeOpencodePort(), FreeOptions, FreeResult, FreeStatus, isServe(), Listener (+26 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (67): Failure mode this prevents, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare() (+59 more)

### Community 58 - "workflow-metrics-state.test.mts"
Cohesion: 0.18
Nodes (13): SCHEMA_VERSION, apply(), at(), capture(), credited(), event(), interval(), minutes() (+5 more)

### Community 59 - "spawnSync"
Cohesion: 0.06
Nodes (46): stopped(), fixture(), run(), flags, repo, script, testDeps, tmpdir() (+38 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.07
Nodes (29): mode(), Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence, Compaction record: orca-vendor-foundation (+21 more)

### Community 62 - ".project/knowledge/decisions/project-state-report-design.md"
Cohesion: 0.03
Nodes (75): State, Reports, Structure, Consequences, Context, Decision, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23) (+67 more)

### Community 63 - "skill-vendors.test.mts"
Cohesion: 0.06
Nodes (28): copy(), deps, entries, ENTRY, Fixture, git(), POSITIVE, proven() (+20 more)

### Community 64 - "Issue: Node's strip-only TypeScript mode rejects constructor parameter properties"
Cohesion: 0.17
Nodes (12): Issue: a read-access check only tested that the file existed, Prevention, Root Cause, Solution, Summary, Symptoms, Issue: Node's strip-only TypeScript mode rejects constructor parameter properties, Prevention (+4 more)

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
Cohesion: 0.09
Nodes (22): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, git(), Harness (+14 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.08
Nodes (38): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+30 more)

### Community 71 - "workflow-contracts.test.mts"
Cohesion: 0.25
Nodes (7): auditRequirements(), buildRequirements(), { fs, path }, kickoffHeadings(), kickoffSection(), read(), ROOT

### Community 72 - "facts-gather.mts"
Cohesion: 0.07
Nodes (35): WRITTEN_SUFFIX, Depth, Facts, INERT, Limits, REPORT_DIRECTORY, STATUSES, AGENT_PHASES (+27 more)

### Community 73 - "orca-launch-gate.mts"
Cohesion: 0.11
Nodes (21): BriefResult, CONTROL, Env, InstalledAgentsOptions, Json, LaunchDecision, LaunchOptions, LaunchRequest (+13 more)

### Community 74 - "index.md"
Cohesion: 0.03
Nodes (64): Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References, Summary, Consequences, Decision (+56 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.06
Nodes (31): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+23 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - "Source-review supplement: unified-toon-config"
Cohesion: 0.13
Nodes (19): inspectConfig(), registerCoordinatorValidator(), registerEngineValidator(), registerIntegrationValidator(), scanLine(), Config schema (schemaVersion 2), Consequences, Historical contradictions (+11 more)

### Community 78 - "mcp-json-entry.test.mts"
Cohesion: 0.07
Nodes (45): addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonAddResult, JsonRemoveResult (+37 more)

### Community 79 - "skill-sync.mts"
Cohesion: 0.12
Nodes (19): CONFIG_NAMES, { context, digest, json, snapshot, readRegistry, transact, resolveFile }, defaultDeps(), discoverFormatter(), { discoverVendors, adapters }, formatFiles(), FormatResult, Formatter (+11 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (21): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+13 more)

### Community 81 - "Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0)"
Cohesion: 0.09
Nodes (23): Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), Limits and followups (2.73.0), No-gos that held, Owner decisions at the plan gate, Summary, Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run, Limits (kept) (+15 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.06
Nodes (53): access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal(), assigned(), attemptOf(), base() (+45 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "semver-range.mts"
Cohesion: 0.07
Nodes (43): Choose the script runtime, Configuration, Model configuration, Orca mode (multi-agent), engineRange, versionDetail(), bump(), Comparator (+35 more)

### Community 85 - "createFactsGather"
Cohesion: 0.11
Nodes (35): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+27 more)

### Community 86 - "README.md"
Cohesion: 0.04
Nodes (51): Bundle Sync, Design notes, Managed-write safety and interrupted compaction, Set up, Copied bundle identity, File reads, Output and helpers, Setup Validator (+43 more)

### Community 87 - "installed-upgrade.test.mts"
Cohesion: 0.17
Nodes (19): `connect` (09b track B2), SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags (+11 more)

### Community 88 - "orca-preflight.test.mts"
Cohesion: 0.09
Nodes (16): fake(), refusal(), capabilityReceipts(), EXAMPLE, Harness, nodeDeps, Obj, okRun() (+8 more)

### Community 89 - "own"
Cohesion: 0.21
Nodes (22): argumentsBlock(), envNeeds(), fetchJson(), getServer(), headerNeeds(), isDoc(), isExactVersion(), isRegistryName() (+14 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (34): MAX_LEDGER_BYTES, runWorkflow(), bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf() (+26 more)

### Community 92 - "Issue: guard tests can fail for the wrong reason"
Cohesion: 0.04
Nodes (56): Consequences, Decision, Decision: how Orca starts automatically on workflow phases, Summary, Consequences, Context, Decision, Decision: what the review bench protects against (+48 more)

### Community 93 - "Issue: a subagent's audit report contained numbers and names the code and the test run contradicted"
Cohesion: 0.05
Nodes (42): _comment, $schema, Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness (+34 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.11
Nodes (31): urlPath(), bunProbe, CaptureGroup, captureMiswirings, captureSettings(), captureWiring(), Check, checks() (+23 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.12
Nodes (15): Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch), Audit cycles: connected-memory-consolidation, Audit-end gate, audit-p2d-p2c-cycle-1 (+7 more)

### Community 96 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 97 - "skill-defaults.test.mts"
Cohesion: 0.06
Nodes (34): CatalogEntry, catalogJson, cli(), CliOptions, defaultDeps(), defaultRegistry, DefaultReport, isRecord() (+26 more)

### Community 98 - "config.mts"
Cohesion: 0.05
Nodes (62): parseLegacyRegistry(), CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, errorCode() (+54 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.07
Nodes (47): accountFiles(), bodyHashOf(), checkEntry(), CLASSES, destinationRefusal(), Disposition, DISPOSITIONS, DONE_WORK_FILE (+39 more)

### Community 100 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 101 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 102 - "upgrade.test.mts"
Cohesion: 0.17
Nodes (16): assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig(), nodeExecutable, oldProject() (+8 more)

### Community 103 - ".claude/agents/planner.md"
Cohesion: 0.07
Nodes (24): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Red Flags to Check (+16 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.07
Nodes (24): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+16 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "orca-reconcile.test.mts"
Cohesion: 0.13
Nodes (12): CheckSpec, CATALOG, complete(), deps, ENV, Fixture, git(), read() (+4 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.07
Nodes (50): Assignment, DispatchOptions, bad(), checkCatalog(), CliError, collectInput(), Command, COMMANDS (+42 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - "workflow-metrics-report.test.mts"
Cohesion: 0.31
Nodes (8): Draft, DraftBlock, draftOf(), factOf(), nativeAt(), rowsOf(), scenario(), LIMITS

### Community 111 - "mcp-vendors.mts"
Cohesion: 0.04
Nodes (87): absentWithLegacy(), advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig, CodexProbeEntry (+79 more)

### Community 112 - "Optional Orca vendor policy"
Cohesion: 0.15
Nodes (16): claude(), Fix table, Automatic start (every workflow phase), Codex startup and coordinator preparation, Contract check, Explicit runtime inspection, Inspect without execution, `integrations.orca` in `ai-workflow.toon` (schemaVersion 3) (+8 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.08
Nodes (42): DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, deriveRefs(), DeriveResult, extractPathMentions(), isRegularFile(), isSafeRelative() (+34 more)

### Community 114 - "orca-launch-gate.test.mts"
Cohesion: 0.11
Nodes (19): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+11 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.17
Nodes (12): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+4 more)

### Community 116 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 117 - ".project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md"
Cohesion: 0.03
Nodes (85): ccusage report, Token Consumption, Upgrading from the old collector, Consequences, Decision, Decision: the pinned ccusage report is the only token source, Summary, Consequences (+77 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "Source-review supplement: orca-role-pools"
Cohesion: 0.09
Nodes (25): Built, convertV2(), unsupportedVersion(), ConfigModel, ModelEntry, Why, Critique findings, Follow-ups and historical limits (+17 more)

### Community 121 - "MCP servers: server list and access contract"
Cohesion: 0.16
Nodes (16): Access data: `.project/mcp/access.json`, `check`: probes, `list --json`, MCP servers: server list and access contract, `migrate` from the 09a registry, Names only, Reading rules, `recover` (+8 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.11
Nodes (16): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility, Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit (+8 more)

### Community 125 - "orca-vendors.md"
Cohesion: 0.07
Nodes (21): Audit, test-strategy, Audit, Execute, Optional Orca coordination, Fix, Issue: copied instructions drifted into contradictions that changed agent behavior, Root cause (+13 more)

### Community 126 - "/setup — Project Setup & Context Generation"
Cohesion: 0.10
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.07
Nodes (59): authorizedPathsOverlap(), canonical(), ClaimResult, COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger(), acquireIntegration(), acquireLock() (+51 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "entry.mts"
Cohesion: 0.07
Nodes (46): Harness, discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs() (+38 more)

### Community 130 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.04
Nodes (48): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References (+40 more)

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

### Community 135 - "orca-diff-admit.test.mts"
Cohesion: 0.06
Nodes (29): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), rejected() (+21 more)

### Community 136 - "config-migrate.test.mts"
Cohesion: 0.08
Nodes (16): BACKUP_DIR, STATE_FILE, after(), capture(), deps, LEGACY, MCP_TOON, POLICY (+8 more)

### Community 137 - "Compaction record: state-quoted-fonts"
Cohesion: 0.17
Nodes (12): Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+4 more)

### Community 138 - "types.mts"
Cohesion: 0.04
Nodes (39): deps, get(), seen, underBun, adapterHttps, adapterNet, boundedClose(), cleanupError() (+31 more)

### Community 139 - "toon-data.mts"
Cohesion: 0.11
Nodes (35): toon(), DATA_GRAMMAR_VERSION, DataError, dataErrorCodes, DataProblem, encodeArray(), encodeData(), encodeObject() (+27 more)

### Community 140 - "data-file.mts"
Cohesion: 0.09
Nodes (41): What to do, candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult (+33 more)

### Community 141 - "pitch-archive.test.mts"
Cohesion: 0.28
Nodes (13): overlayKnowledge(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), killMidTransaction(), placeLedger(), read() (+5 more)

### Community 142 - "connected-memory-consolidation"
Cohesion: 0.15
Nodes (7): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, baseline.mts, Measurement scripts: connected-memory-consolidation, precision.mts, connected-memory-consolidation

### Community 143 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.07
Nodes (40): boundedInteger(), cli(), Coordinator, defaultDeps(), errorCode(), hasKeys(), inspectPath(), isRecord() (+32 more)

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

### Community 149 - "runtime.test.mts"
Cohesion: 0.03
Nodes (73): project(), tmpdir(), BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus() (+65 more)

### Community 150 - "facts-deploy.mts"
Cohesion: 0.10
Nodes (28): DEPLOY_LIMITS, DeployFacts, DeployFs, deployPage(), DeployPlatform, DeployService, fit(), imageName() (+20 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "facts-project.mts"
Cohesion: 0.13
Nodes (15): Fact, Status, parseWorkspaceLine(), emptySqlSchema, FRAMEWORKS, pnpmPackages(), ReadSqlFn, SECRET_PATTERNS (+7 more)

### Community 155 - "ref_node_assert"
Cohesion: 0.05
Nodes (32): Event, here, PluginRun, pluginUrl, testDeps, ToolHook, V1Hooks, AGENTS_DIR (+24 more)

### Community 156 - "RuntimeDeps"
Cohesion: 0.17
Nodes (12): Fake, DeriveInput, ApplyOptions, Ctx, RollbackOptions, AdmitOptions, RuntimeDeps, RegistryApi (+4 more)

### Community 157 - "writeMcpDataFile"
Cohesion: 0.36
Nodes (12): areUnchanged(), codeOf(), inspectDestination(), isOwnTemp(), isSameFile(), isSameVersion(), lstatIfPresent(), pinDirectories() (+4 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "createProjectFacts"
Cohesion: 0.22
Nodes (24): Project depth (pitch `state-project-depth`), createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces(), expandWorkspace(), fileExists() (+16 more)

### Community 160 - "consolidation-migrate.mts"
Cohesion: 0.07
Nodes (48): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES (+40 more)

### Community 161 - "skill-source.mts"
Cohesion: 0.14
Nodes (22): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+14 more)

### Community 162 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 163 - "orca-apply.mts"
Cohesion: 0.10
Nodes (34): AdmittedEntry, applyAdmitted(), ApplyResult, ensureParents(), entryPaths(), ENV_ALLOWLIST, errorCode(), Fail (+26 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "Plan: 11-state-multi-page (Track A)"
Cohesion: 0.11
Nodes (18): credentialShaped(), scrubLabel(), Exit criteria per scope (machine-checkable, ≥1 per scope), Facts found at /plan that shape the scopes, Later tracks (own plans, after Track A ships), Living-spec deviations log, Page set and file names (all in `.project/reports/`), Parallel dispatch plan (+10 more)

### Community 167 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 168 - ".claude/skills/add-skill/SKILL.md"
Cohesion: 0.11
Nodes (15): Add Skill, files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle (+7 more)

### Community 169 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 170 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 171 - "Phase 2: Build"
Cohesion: 0.12
Nodes (16): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Output, Parallel subagents (+8 more)

### Community 172 - "add-skill.mts"
Cohesion: 0.10
Nodes (25): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+17 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "runDirect"
Cohesion: 0.17
Nodes (18): defaultDeps(), evaluateLaunch(), isWorkerContext(), readInstalledAgents(), runDirect(), orca-auto-start-all-phases leftovers (audit cycles 1-2, 2026-10-08), Build log facts, Deviations (+10 more)

### Community 176 - "Pitch Compress"
Cohesion: 0.14
Nodes (14): decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md (+6 more)

### Community 177 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 178 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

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

### Community 183 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 184 - "skill-vendors.mts"
Cohesion: 0.12
Nodes (23): context(), Registry, RegistryEntry, snapshot, AdapterFile, cursorMirrors(), defaultDeps(), defaults (+15 more)

### Community 185 - "runScript"
Cohesion: 0.06
Nodes (36): blocked(), blockedText(), deps, fixture(), run(), PHASES, prompt(), repo (+28 more)

### Community 186 - ".claude/skills/setup/SKILL.md"
Cohesion: 0.06
Nodes (23): setup, ui-design, Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5) (+15 more)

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

### Community 192 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 193 - "AGENTS.md"
Cohesion: 0.13
Nodes (13): Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+5 more)

### Community 194 - ".claude/agents/code-reviewer.md"
Cohesion: 0.06
Nodes (26): Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists, Approval criteria (+18 more)

### Community 195 - "legacy-upgrade.mts"
Cohesion: 0.10
Nodes (43): projectNames(), readProjectBytes(), readProjectText(), deriveOutcomeRefs(), destinationPath(), apply(), ApplyOptions, approvedSources() (+35 more)

### Community 196 - "bundle-sync.mts"
Cohesion: 0.05
Nodes (82): argValue(), BaseLookup, classify(), codeOf(), colors, commandFailure(), Digest, Flagged (+74 more)

### Community 197 - "add-skill.test.mts"
Cohesion: 0.22
Nodes (12): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here (+4 more)

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.12
Nodes (16): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+8 more)

### Community 200 - ".claude/skills/critique/SKILL.md"
Cohesion: 0.04
Nodes (36): Critique, Shape, Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use (+28 more)

### Community 201 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 202 - "sync"
Cohesion: 0.08
Nodes (29): Beyond the core pipeline, The pipeline, Entry fingerprints, `install`, Official MCP registry: `find`, `inspect`, `install` (09b track B1), Ownership ledger: `.project/mcp/managed.json`, Removal journal: `.project/mcp/journal.json`, `sync --apply --plan <digest>` (09b track A2b) (+21 more)

### Community 203 - "validate.test.mts"
Cohesion: 0.08
Nodes (28): ADAPTERS, boundaryFindings(), files, plantedDeps(), root, SKIP, sources, testDeps (+20 more)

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

### Community 208 - "workflow-doctor.mts"
Cohesion: 0.10
Nodes (26): isBundleSetup(), hasRawHook(), HOOK_EVENTS, HOOK_START, hooksDir(), LEGACY_HOOK_EVENTS, expectedVendors(), hasOnlyKeys() (+18 more)

### Community 209 - "orcaMultiAgentEnabled"
Cohesion: 0.23
Nodes (13): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+5 more)

### Community 210 - "Pitch: 13-archify-local-reports"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 13-archify-local-reports, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 211 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.20
Nodes (10): slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Live harness and matrix, Scope and contract, Source-review supplement: state-ai-authoring (+2 more)

### Community 212 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 213 - "Issue: A prose skill instruction referenced a CLI flag as if invocation arguments were already a clean single value, but they are free-form text"
Cohesion: 0.22
Nodes (10): Bundle default skills, Caveman mode, Coverage: every skill and every agent, extractInvocationArg(), Issue: A prose skill instruction referenced a CLI flag as if invocation arguments were already a clean single value, but they are free-form text, Prevention, Related, Root Cause (+2 more)

### Community 214 - "Project Kickoff"
Cohesion: 0.15
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 215 - ".claude/agents/architect.md"
Cohesion: 0.07
Nodes (27): 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security, 4. Trade-Off Analysis (+19 more)

### Community 216 - "changelog.test.mts"
Cohesion: 0.17
Nodes (21): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+13 more)

### Community 217 - "Internationalization (i18n) Rules"
Cohesion: 0.20
Nodes (10): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+2 more)

### Community 218 - "workflow-capture.ts"
Cohesion: 0.23
Nodes (12): CAPTURED_EVENTS, hook(), recordCapture(), skillPayload(), subscribe(), V1PluginContext, V1ToolInput, V2Event (+4 more)

### Community 219 - "Steps"
Cohesion: 0.06
Nodes (27): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+19 more)

### Community 220 - "structure"
Cohesion: 0.22
Nodes (9): structure(), walk(), measured(), Exit criteria per scope (machine-checkable, ≥1 per scope), S0 — Enable Orca policy, S1 — Snapshot: structure + base/project skills, S2 — Multipage render + staged atomic write, S3 — Docs, skill mirrors, changelog (+1 more)

### Community 221 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 222 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 223 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 224 - "validateReport"
Cohesion: 0.36
Nodes (8): criteriaOf(), fixture(), problemsAfter(), sha(), validateReport(), vectorSha(), dataset(), Audit and verification history

### Community 225 - ".claude/agents/i18n-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "stuck-uphill-detector.mts"
Cohesion: 0.34
Nodes (12): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+4 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.09
Nodes (23): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), partial(), Exit criteria per scope (machine-checkable, ≥1 per scope) (+15 more)

### Community 229 - "OpenCode + Orca Handoff"
Cohesion: 0.12
Nodes (14): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+6 more)

### Community 230 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.04
Nodes (48): Consequences, Context, Decision, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: `/shape-lite` is a compressed variant of `/shape` that escalates mechanically (+40 more)

### Community 232 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 233 - "Architecture Context"
Cohesion: 0.25
Nodes (7): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records

### Community 234 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.17
Nodes (12): Compaction record: bundle-sync-marker-fix, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+4 more)

### Community 235 - "2. Search by Scope"
Cohesion: 0.18
Nodes (11): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Knowledge (`/search knowledge "query"`) (+3 more)

### Community 236 - "Pitch Compress"
Cohesion: 0.17
Nodes (12): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+4 more)

### Community 237 - "Source-review supplement: instruction-compression"
Cohesion: 0.13
Nodes (15): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+7 more)

### Community 238 - ".project/knowledge/decisions/workspace-report-reads-and-never-acts.md"
Cohesion: 0.07
Nodes (24): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits, Summary (+16 more)

### Community 239 - "/search — Search Project Knowledge"
Cohesion: 0.10
Nodes (20): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Date filter (`since:`) (+12 more)

### Community 240 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.20
Nodes (10): V1Plugin, withPlugin(), Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes (+2 more)

### Community 241 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 242 - "skill-sync.test.mts"
Cohesion: 0.24
Nodes (9): captureDeps(), { context, snapshot }, fixture(), git(), here, installFakePrettier(), sourceRepo(), testDeps (+1 more)

### Community 243 - "tokens"
Cohesion: 0.40
Nodes (5): Facts contract (`schemaVersion: 1`), What was dropped from the old report, tokens(), Summary, What shipped

### Community 244 - "Hill chart: 13-archify-local-reports (Track A)"
Cohesion: 0.40
Nodes (4): Hill chart: 13-archify-local-reports (Track A), Hill positions reference, Positions, Stuck-uphill watch

### Community 245 - "Phase 1: Plan"
Cohesion: 0.04
Nodes (40): Plan, 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order) (+32 more)

### Community 246 - "createTestDeps"
Cohesion: 0.04
Nodes (70): directory(), Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent (+62 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (74): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, LedgerV2, AcceptedGap, assertPlainPath(), buildLedger(), checkDestination() (+66 more)

### Community 248 - "Shipped: consolidation-schemas"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2a.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2a consolidation-schemas, Scope reconciliation (+2 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "metrics-lock.test.mts"
Cohesion: 0.08
Nodes (33): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+25 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "orca-preflight.mts"
Cohesion: 0.13
Nodes (24): Probe child process policy, report(), absolutePathEntries(), byteLength(), CALLS, cli(), Context, DEFAULT_ENGINE_RANGE (+16 more)

### Community 255 - "Compaction record: ts-runtime-injection"
Cohesion: 0.25
Nodes (8): Compaction record: ts-runtime-injection, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 256 - "flow-render.mts"
Cohesion: 0.09
Nodes (34): TokenCell, Cellish, checked(), esc(), FILE_NAMES, flatten(), GENERATOR, MARKER_LINE() (+26 more)

### Community 257 - ".claude/skills/ship-pitch/SKILL.md"
Cohesion: 0.10
Nodes (16): Ship pitch, Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use (+8 more)

### Community 258 - "StatLike"
Cohesion: 0.29
Nodes (7): Existing, Prior, Pinned, PinnedDirectory, Location, Location, StatLike

### Community 259 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 260 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.06
Nodes (31): Examples in Codebase, Failure mode this prevents, Issue: `test.skip` is a follow-up, not a finish, Prevention, Related Entries, Summary, What happened, Pattern: a golden dataset case counts only when a named test passes — and a skip is not a pass (+23 more)

### Community 261 - "Done Work"
Cohesion: 0.07
Nodes (30): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+22 more)

### Community 262 - "skillDirOfPhase"
Cohesion: 0.48
Nodes (7): cursor(), diskFiles(), loadingProblems(), mutate(), orcaBlock(), wrappers(), skillDirOfPhase()

### Community 263 - "Issue: Orca collect refuses a path that dispatch authorized"
Cohesion: 0.33
Nodes (6): Issue: Orca collect refuses a path that dispatch authorized, Prevention, Root Cause, Solution, Summary, Symptoms

### Community 264 - "Issue: a missing tracked file is not an undeleted deletion"
Cohesion: 0.08
Nodes (22): Issue: a missing tracked file is not an undeleted deletion, Prevention, Root Cause, Solution, Summary, Symptoms, Issue: editing a canonical file alone breaks the byte-identity mirror check, Prevention (+14 more)

### Community 266 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 268 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 269 - "flow-report.mts"
Cohesion: 0.08
Nodes (47): REASONS, Format, ownsFormat(), renderFormats(), applyReport(), Chain, Collected, collectSources() (+39 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.14
Nodes (14): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+6 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.10
Nodes (19): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+11 more)

### Community 274 - "Shipped: installed-sync"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2d.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2d installed-sync, Scope reconciliation (+2 more)

### Community 275 - "Exit criteria per scope (machine-checkable)"
Cohesion: 0.18
Nodes (10): Exit criteria per scope (machine-checkable), Parallel dispatch plan, Plan: 13-archify-local-reports — Track A (shared Archify draft module + workflow-usage page), Risks (inherited from pitch rabbit holes and critique), S0 — Spike, S1 — Shared Archify draft module, S2 — token report onto the module, S4 — workflow-usage as an Archify page (+2 more)

### Community 277 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 279 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 280 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 281 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 282 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 283 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 284 - "orca-start.test.mts"
Cohesion: 0.10
Nodes (21): RunOptions, capabilityMutant(), base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL, env, example (+13 more)

### Community 285 - "Compaction record: readme-split"
Cohesion: 0.22
Nodes (9): Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#followups, Section 5: pitch.md#no-gos, Section 6: pitch.md#rabbit-holes, Section 7: log.md#2026-10-07 (+1 more)

### Community 286 - "project-state.mts"
Cohesion: 0.08
Nodes (47): BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, hasBundleSetup() (+39 more)

### Community 287 - ".project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md"
Cohesion: 0.04
Nodes (49): Alternatives Considered, Consequences, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status, When to Revisit (+41 more)

### Community 288 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 289 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 290 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 292 - "Stack Context"
Cohesion: 0.40
Nodes (5): Commands, Environment, Not Applicable, Runtime, Stack Context

### Community 294 - ".project/status.md"
Cohesion: 0.07
Nodes (18): checkpoint, resume, /checkpoint — Save Pitch Progress, Steps, /resume — Resume a Pitch, Steps, /checkpoint — Save Pitch Progress, Steps (+10 more)

### Community 295 - "Shipped: 13-archify-local-reports, Track A"
Cohesion: 0.22
Nodes (8): Audit, Doc updates, Followups generated, No-gos honored, Rabbit holes, Scopes, Shipped: 13-archify-local-reports, Track A, Verification

### Community 296 - "Audit"
Cohesion: 0.50
Nodes (3): Audit, Execute, Optional Orca coordination

### Community 297 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 304 - ".claude/skills/workflow-doctor/SKILL.md"
Cohesion: 0.29
Nodes (3): Workflow Doctor, Workflow Doctor, Workflow Doctor

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 308 - "AGENTS.md"
Cohesion: 0.14
Nodes (13): AGENTS.md, Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics (+5 more)

### Community 310 - "/search — Search Project Knowledge"
Cohesion: 0.14
Nodes (10): search, Date filter (`since:`), Decision filter (`decision:`), Error filter (`error:`), Important Rules, /search — Search Project Knowledge, Search Tips, Special Filters (+2 more)

### Community 311 - "orca-reconcile.mts"
Cohesion: 0.08
Nodes (27): AdmittedWorker, WorktreeRef, buildWorkerEnv(), ATTEMPT_PREFIX, Ledger, pathAuthorized(), validAuthorizedPaths(), AttemptResult (+19 more)

### Community 312 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 315 - "orca-start.mts"
Cohesion: 0.12
Nodes (26): ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget, decideStart(), Env, hasNormalBypass(), listPages() (+18 more)

### Community 317 - "Phase 5: Cooldown"
Cohesion: 0.06
Nodes (27): Cooldown, 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order) (+19 more)

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 319 - "Shipped: connected-process-graph"
Cohesion: 0.18
Nodes (11): Approval and closure, Approval receipt (p1.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P1 connected-process-graph, Scope reconciliation (+3 more)

### Community 320 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 325 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 327 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 334 - "Shipped: connected-memory-consolidation"
Cohesion: 0.40
Nodes (5): Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts

### Community 341 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 343 - "Event contract"
Cohesion: 0.20
Nodes (10): Bounds and failures, Event contract, Hook-to-event mapping (planned), Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics (+2 more)

### Community 344 - "Source-review supplement: agent-model-sweep"
Cohesion: 0.18
Nodes (12): extractAgentProfile(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits, Historical contradictions, Knowledge and lessons, No-gos and resolved rabbit holes (+4 more)

### Community 355 - "knowledge"
Cohesion: 0.10
Nodes (21): Knowledge Graph, knowledge(), docs(), missingSkillIgnoreRules(), Step 5b: Build the Knowledge Graph, What this project uses, Step 5b: Build the Knowledge Graph, Prevention (+13 more)

### Community 360 - "docs-links.mts"
Cohesion: 0.22
Nodes (13): anchorsOf(), BrokenLink, checkLinks(), defaultDeps(), LinkReport, linksOf(), main(), slug() (+5 more)

### Community 369 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 370 - "Pitch: 11-state-multi-page"
Cohesion: 0.05
Nodes (40): Failure modes, How it is run here, Ownership and reset, Pages (pitch `11-state-multi-page`), Pinned Archify, Related, Run it, State report (+32 more)

### Community 372 - "Source-review supplement: state-fragment-sanitizer"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Design decisions, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-fragment-sanitizer, Standing constraints (+2 more)

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (31): [1.0.0] - 2026-09-23, [1.2.1] - 2026-09-23, [2.14.0] - 2026-10-08, [2.17.0] - 2026-10-08, [2.22.1] - 2026-10-09, [2.22.2] - 2026-10-09, [2.23.0] - 2026-10-16, [2.31.6] - 2026-10-19 (+23 more)

### Community 382 - ".project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md"
Cohesion: 0.06
Nodes (29): Decision: shared compaction recovery context and trusted directories, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary, Symptoms (+21 more)

### Community 394 - ".project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md"
Cohesion: 0.40
Nodes (4): Issue: lint-clean outcome records did not prove navigable retained content, Observation, Prevention, Resolution

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 403 - "Source-review supplement: orca-vendor-orchestration"
Cohesion: 0.40
Nodes (5): Closure and provenance, Configuration and coordination boundaries, Historical feasibility, Source-review supplement: orca-vendor-orchestration, Validation boundaries

### Community 423 - "Rule: workflow-only data that agents load starts as TOON"
Cohesion: 0.50
Nodes (4): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold)

### Community 435 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 440 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.29
Nodes (7): Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

### Community 442 - "Pitch compaction: retained delivery and safety history"
Cohesion: 0.29
Nodes (7): Audit failures, fixes and confidence, Build verification and unique lessons, Followups, version and later narrative, Pitch compaction: retained delivery and safety history, Preservation and deletion contract, Scope and eligibility, Shared machinery and generated context

### Community 449 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 457 - ".claude/skills/fix/SKILL.md"
Cohesion: 0.13
Nodes (11): fix, 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix, 1. Triage (gated), 2. Build → Audit → Ship (+3 more)

### Community 465 - "Audit cycle 1 — connected-memory-consolidation (P1 and P2a)"
Cohesion: 0.40
Nodes (5): Acknowledged (log.md), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), Must-fix (blocks /ship), Should-fix (all fixed this cycle, each with a test that fails when the fix is removed)

### Community 466 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 468 - ".claude/skills/switch/SKILL.md"
Cohesion: 0.18
Nodes (7): switch, Parallel pitches, Steps, /switch — Switch Pitches, Parallel pitches, Steps, /switch — Switch Pitches

### Community 469 - "Source-review supplement: toon-machine-data"
Cohesion: 0.29
Nodes (7): Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data, What shipped

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

## Knowledge Gaps
- **4183 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4178 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4638 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **133 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `skill-registry.mts`, `mcp.mts`, `mcp.test.mts`, `Followups`, `orca-dispatch.mts`, `flow-report.test.mts`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `config-migrate.mts`, `mcp-registry.mts`, `token-tool.mts`, `mcp-remove.mts`, `review-bench.mts`, `token-tool.test.mts`, `tempFixture`, `workspace-report.mts`, `workflow-metrics-state.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `orca-eval-grader.test.mts`, `session-ledger.mts`, `config.test.mts`, `mcp-install.mts`, `mcp-sync.mts`, `archify-draft.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `createNodeDeps`, `orca-eval-grader.mts`, `workflow-metrics-state.test.mts`, `spawnSync`, `skill-vendors.test.mts`, `orca-run.test.mts`, `graphify-relations.mts`, `facts-gather.mts`, `orca-launch-gate.mts`, `mcp-json-entry.test.mts`, `skill-sync.mts`, `orca-dispatch.test.mts`, `orca-preflight.test.mts`, `setup-validator.mts`, `Issue: guard tests can fail for the wrong reason`, `workflow-doctor.test.mts`, `skill-defaults.test.mts`, `config.mts`, `orca-run.mts`, `workflow-metrics-report.test.mts`, `mcp-vendors.mts`, `outcome-record.mts`, `orca-launch-gate.test.mts`, `Codex handoff — start here`, `MCP servers: server list and access contract`, `orca-ledger.mts`, `entry.mts`, `pre-ship-verify.mts`, `orca-diff-admit.test.mts`, `config-migrate.test.mts`, `types.mts`, `data-file.mts`, `orca-policy.mts`, `runtime.test.mts`, `facts-project.test.mts`, `facts-project.mts`, `consolidation-migrate.mts`, `skill-source.mts`, `orca-apply.mts`, `add-skill.mts`, `skill-vendors.mts`, `legacy-upgrade.mts`, `bundle-sync.mts`, `add-skill.test.mts`, `validate.test.mts`, `orca-apply.test.mts`, `workflow-doctor.mts`, `orcaMultiAgentEnabled`, `Source-review supplement: state-ai-authoring`, `changelog.test.mts`, `stuck-uphill-detector.mts`, `Entity: Graphify (knowledge-graph front end)`, `skill-sync.test.mts`, `createTestDeps`, `pitch-compress.mts`, `metrics-lock.test.mts`, `orca-preflight.mts`, `Compaction record: ts-runtime-injection`, `flow-report.mts`, `orca-start.test.mts`, `project-state.mts`, `orca-reconcile.mts`, `orca-start.mts`, `Event contract`, `docs-links.mts`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4183 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skill-registry.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.08686868686868687 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `[2.44.0] - 2026-10-22`, `[2.19.1] - 2026-10-08`, `_followups.md`, `[1.1.0] - 2026-09-23`, `[2.16.0] - 2026-10-08`, `[2.16.2] - 2026-10-08`, `[2.26.0] - 2026-10-16`, `[2.24.0] - 2026-10-16`, `[2.28.0] - 2026-10-16`, `[2.41.0] - 2026-10-22`, `[2.47.0] - 2026-10-22`, `[2.35.0] - 2026-10-20`, `[2.31.5] - 2026-10-18`, `[2.64.1] - 2026-11-29`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.37.0] - 2026-10-20`, `[2.50.3] - 2026-11-23`, `[2.8.6] - 2026-09-28`, `[2.8.2] - 2026-09-26`, `[2.8.3] - 2026-09-26`, `[2.4.0] - 2026-09-25`, `[2.30.1] - 2026-10-17`, `[2.32.0] - 2026-10-19`, `[2.8.4] - 2026-09-26`, `[2.34.0] - 2026-10-19`, `[2.71.0] - 2026-12-08`, `[2.73.0] - 2026-12-08`, `[2.46.0] - 2026-10-22`, `[2.11.1] - 2026-10-08`, `[2.18.0] - 2026-10-08`, `[2.15.1] - 2026-10-08`, `[2.0.0] - 2026-09-23`, `[2.48.0] - 2026-10-22`, `[2.57.0] - 2026-11-25`, `[2.21.0] - 2026-10-09`, `[2.22.4] - 2026-10-09`, `[2.13.0] - 2026-10-08`, `[2.59.2] - 2026-11-26`, `[2.31.7] - 2026-10-19`, `[2.19.0] - 2026-10-08`, `[2.8.5] - 2026-09-26`, `[2.20.0] - 2026-10-08`, `[2.60.0] - 2026-11-27`, `[2.20.1] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[2.53.0] - 2026-11-24`, `[2.58.1] - 2026-11-26`, `[2.62.0] - 2026-11-28`, `[2.31.0] - 2026-10-17`, `[2.42.0] - 2026-10-22`, `[2.1.0] - 2026-09-23`, `[2.68.0] - 2026-12-08`, `[1.1.1] - 2026-09-23`, `[2.72.0] - 2026-12-08`, `[2.31.3] - 2026-10-18`, `[2.77.0] - 2026-12-10`, `[2.29.0] - 2026-10-17`, `[2.8.0] - 2026-09-25`, `[2.8.1] - 2026-09-25`, `[2.37.1] - 2026-10-20`, `[2.48.1] - 2026-10-22`, `[2.30.0] - 2026-10-17`, `[2.50.1] - 2026-10-23`, `[2.36.0] - 2026-10-20`, `[2.3.0] - 2026-09-24`, `[2.31.2] - 2026-10-18`, `[2.39.0] - 2026-10-21`, `[2.45.1] - 2026-10-22`, `[2.11.0] - 2026-10-08`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.38.0] - 2026-10-21`, `[1.2.0] - 2026-09-23`, `[2.50.2] - 2026-11-23`, `[2.63.0] - 2026-11-28`, `[2.2.0] - 2026-09-23`, `[2.52.1] - 2026-11-24`, `[2.31.1] - 2026-10-18`, `[2.47.1] - 2026-10-22`, `[2.0.1] - 2026-09-23`, `[2.12.0] - 2026-10-08`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.18.1] - 2026-10-08`, `[2.16.1] - 2026-10-08`, `[2.56.0] - 2026-11-25`, `[2.10.0] - 2026-10-07`, `[2.22.5] - 2026-10-09`, `[2.9.1] - 2026-10-07`, `[2.59.0] - 2026-11-26`, `[2.64.0] - 2026-11-28`, `[2.65.1] - 2026-11-30`, `[2.22.0] - 2026-10-09`, `[2.51.0] - 2026-11-23`, `[2.75.0] - 2026-12-10`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.35.1] - 2026-10-20`, `[2.49.0] - 2026-10-23`, `[2.59.1] - 2026-11-26`, `[2.66.0] - 2026-12-08`, `[2.55.0] - 2026-11-25`, `[2.58.0] - 2026-11-26`, `[2.67.0] - 2026-12-08`, `[2.76.0] - 2026-12-10`, `[2.61.0] - 2026-11-28`, `[2.69.0] - 2026-12-08`, `[2.31.4] - 2026-10-18`, `[2.70.0] - 2026-12-08`, `[2.74.0] - 2026-12-09`, `[2.73.1] - 2026-12-09`, `[2.9.0] - 2026-10-07`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `createTestDeps()` (e.g. with `Boundary validator` and `Writing a script`) actually correct?**
  _`createTestDeps()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.03870043000477783 - nodes in this community are weakly interconnected._