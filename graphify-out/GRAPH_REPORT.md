# Graph Report - ai-workflow-portable  (2026-12-09)

## Corpus Check
- 821 files · ~946,029 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 8913 nodes · 17966 edges · 488 communities (356 shown, 132 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 930 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6bdbd20e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- skill-registry.mts
- mcp.mts
- _followups.md
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- token-report.mts
- Followups
- orca-dispatch.mts
- token-consumption.mts
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- skill-vendors.mts
- config-migrate.mts
- mcp-registry.mts
- Review Checklist
- Component Architecture Patterns
- mcp.test.mts
- Context Management
- Coding Standards
- mcp-remove.mts
- .cursor/agents/architect.md
- State multipage report: retained source detail
- review-bench.mts
- config.test.mts
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- graphify.mts
- orca-eval-grader.test.mts
- Eval Harness Skill
- Eval Harness Skill
- runtime.test.mts
- workflow-metrics-state.mts
- workspace-report.mts
- Observability Rules
- Performance Rules
- mcp-json-entry.test.mts
- runDirect
- CI/CD & Deployment Rules
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- orca-diff-admit.mts
- orca-contract.mts
- project-state.mts
- facts-sql.mts
- Pattern: Allow-list untrusted labels at ingest, and again at the place they are rendered
- /setup — Project Setup & Context Generation
- validUsage
- .project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md
- Pattern: green fixture tests do not prove the real config file loads
- mcp-install.mts
- mcp-sync.mts
- .claude/skills/workflow-doctor/SKILL.md
- migrate.test.mts
- workflow-metrics-state.test.mts
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- Issue: a skill installed in the source checkout ships to every synced project as a broken orphan
- orca-eval-grader.mts
- flow-report.mts
- bundle-sync.test.mts
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- orca-start.mts
- skill-source.mts
- add-skill.test.mts
- Knowledge Graph
- Knowledge Graph
- Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine
- Model Routing Strategy
- orca-run.test.mts
- graphify-relations.mts
- browser-runtime.test.mts
- facts-gather.mts
- FsDeps
- Portable skill defaults: retained design and verification
- /sync — Sync Tasks with Notion
- Security Reviewer
- orca-preflight.mts
- test-helpers.mts
- Source-review supplement: token-attribution
- facts-gather.test.mts
- mcp-connect.mts
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- MCP servers: server list and access contract
- createFactsGather
- README.md
- installed-upgrade.test.mts
- bundle-sync.mts
- Source-review supplement: unified-toon-config
- PitchCompressApi
- setup-validator.mts
- opencode.json
- Pattern: Resolve the real path before matching it against a protected-directory list
- workflow-doctor.test.mts
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- migrate.mts
- RuntimeDeps
- config.mts
- ledger-schema.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- upgrade.test.mts
- .claude/agents/planner.md
- Refactor & Dead Code Cleaner
- Steps
- /impact — Impact Analysis
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- semver-range.mts
- mcp-vendors.mts
- Source-review supplement: runner-aware-runtime-boundary-validator
- outcome-record.mts
- orca-launch-gate.test.mts
- Harness Integration Guide
- sync
- .project/knowledge/decisions/archify-renders-the-state-report.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- orca-reconcile.test.mts
- Compaction record: readme-split
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- facts-sql.test.mts
- /setup — Project Setup & Context Generation
- orca-ledger.mts
- Phase 4: Ship
- types.mts
- .project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- /test-strategy — Smart Testing
- orca-diff-admit.test.mts
- config-migrate.test.mts
- Decision: how `/pitch-compress` decides a deletion is safe
- missing
- toon-data.mts
- data-file.mts
- token-consumption.ts
- Architectural Boundaries
- hooks
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- orca-start.test.mts
- facts-deploy.mts
- Entity: Name
- facts-project.test.mts
- Compaction record: independent-rereview-catch-up
- orcaMultiAgentEnabled
- spawnSync
- Eval Harness
- .claude/skills/dependency-security/SKILL.md
- Bug: [Short Description]
- facts-project.mts
- done-work-index.mts
- createNodeDeps
- legacy-upgrade.mts
- orca-apply.mts
- Issue: Title
- Pattern: Title
- Plan: 11-state-multi-page (Track A)
- .claude/agents/cross-pitch-conflict-checker.md
- Compaction record: orca-vendor-dispatch
- /test-strategy — Smart Testing
- orca-assign.mts
- Phase 2: Build
- connected-memory-consolidation
- Issue: Title
- Pattern: Title
- Compaction record: bundle-sync-marker-fix
- review-bench.test.mts
- .claude/agents/eval-regression-projector.md
- Issue: Node's strip-only TypeScript mode rejects constructor parameter properties
- Decision Title
- facts-ci.mts
- Steps
- .claude/skills/cooldown/SKILL.md
- .claude/skills/changelog/SKILL.md
- opencode-plugin.test.mts
- Compaction record: workflow-usage-metrics
- ADR-NNNN: [Decision Title]
- Optional Orca vendor policy
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- token-report.test.mts
- pitch-archive.test.mts
- AGENTS.md
- .cursor/agents/code-reviewer.md
- legacy-upgrade.test.mts
- makeSync
- .claude/agents/code-reviewer.md
- Decision Title
- Activities (in order)
- .project/knowledge/decisions/judge-knowledge-search-changes-on-blind-tasks-not-citations.md
- Lossless projection in replace-style upserts
- skill-sync.test.mts
- validate.test.mts
- orca-apply.test.mts
- .claude/agents/eval-runner.md
- add-skill.mts
- Build Error Resolver
- .claude/agents/architect.md
- .claude/agents/knowledge-historian.md
- Source-review supplement: workflow-usage-capture
- /search — Search Project Knowledge
- Build Error Resolver
- Project Kickoff
- toon-convert.test.mts
- .claude/agents/test-coverage-checker.md
- changelog.mts
- docs-links.mts
- Feature: [Feature Name]
- Steps
- Source-review supplement: fix-orca-dispatch-resume-gate
- .claude/agents/skeptic.md
- Internationalization (i18n) Rules
- Codex Orca coordinator parity: retained source evidence
- graphify.test.mts
- Compaction record: orca-vendor-reconcile
- .claude/agents/cross-pitch-projector.md
- stuck-uphill-detector.mts
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- OpenCode + Orca Handoff
- .claude/skills/critique/SKILL.md
- .claude/skills/eval-harness/SKILL.md
- Phase 1: Plan
- transcript-usage.mts
- toon-machine-data
- readSnapshot
- Pitch Compress
- Source-review supplement: instruction-compression
- index.md
- Phase 5: Cooldown
- skill-sync.mts
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- Entity: Graphify (knowledge-graph front end)
- convertV2
- .claude/skills/checkpoint/SKILL.md
- Source-review supplement: token-time-report
- workflow-capture.mts
- pitch-compress.mts
- Instance-managed skills
- stack.md
- AI-Assisted Development Workflow
- entry-import.test.mts
- Runs
- Pitch: connected-memory-consolidation
- Pitch: {slug}
- workflow-doctor.mts
- fail
- .claude/skills/ship-pitch/SKILL.md
- readData
- Metrics report dimensions: retained source detail
- Compaction record: orca-vendor-reconcile-integration
- Done Work
- [2.22.1] - 2026-10-09
- Workflow usage metrics
- Pitch Compress
- project/records/shipped/_template.md
- Eval Workflow
- Status
- Eval Workflow
- flow-render.mts
- Plan: connected-memory-consolidation
- isSupportedVersion
- SETUP — Portable AI Development Workflow
- [2.26.0] - 2026-10-16
- Shipped: connected-process-graph
- standalone
- consolidation
- Compaction record: fix-workflow-runner-env
- Shape
- Grader Types
- Integration Patterns
- skill-vendors.test.mts
- Grader Types
- Integration Patterns
- AGENTS.md
- Bundle default skills
- Source-review supplement: path-safety-hardening
- .claude/skills/setup/SKILL.md
- resolvePhaseContext
- Shipped: consolidation-schemas
- Project state report: retained source detail
- Shipped: installed-sync
- /impact — Impact Analysis
- Shipped: legacy-upgrade
- [2.35.0] - 2026-10-20
- Bundle Sync
- Live runs: state-ai-authoring
- mcp.md
- Pitch: workflow-v3-rollout
- usableShape
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- token-consumption.test.mts
- Rollout readiness: workflow-v3-rollout
- [2.31.5] - 2026-10-18
- skill-compress-guard.test.mts
- Hill chart: 11-state-multi-page (Track A)
- .project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md
- Shape Lite
- Architecture Context
- .claude/skills/ui-design/SKILL.md
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- .claude/agents/i18n-checker.md
- Pitch compaction: retained delivery and safety history
- Project Kickoff
- Collector robustness: retained implementation history
- Portable skill installation: retained source history
- orca-vendors.md
- .claude/skills/setup-validator/SKILL.md
- [2.8.6] - 2026-09-28
- Closing criteria requiring an owner decision
- [2.8.1] - 2026-09-25
- 4. Design recommendations
- Ship knowledge extraction and incident triage
- Architectural Principles
- [2.8.3] - 2026-09-26
- Testing Rules
- Shape Lite
- .project/context/README.md
- Nielsen's 10 Usability Heuristics for Evaluation
- Source-review supplement: state-ai-authoring
- UI/UX Review Standards
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Product Context
- 2. Search by Scope
- [2.32.0] - 2026-10-19
- 2. Search by Scope
- [2.8.4] - 2026-09-26
- Source-review supplement: test-execution-performance
- knowledge
- parseData
- Plan
- /search — Search Project Knowledge
- Codex handoff — start here
- System Design Checklist
- .cursor/agents/ux-reviewer.md
- [2.31.6] - 2026-10-19
- .claude/agents/appetite-auditor.md
- [2.18.0] - 2026-10-08
- Source-review supplement: fix-instruction-conflicts
- Plan: {slug}
- [2.0.0] - 2026-09-23
- [2.11.1] - 2026-10-08
- .claude/skills/add-skill/SKILL.md
- Source-review supplement: independent-rereview-catch-up
- Source-review supplement: orca-vendor-orchestration
- PitchArchiveApi
- [2.13.0] - 2026-10-08
- .lstat
- Bundle Sync
- Shape
- [2.19.0] - 2026-10-08
- [2.8.5] - 2026-09-26
- Critique
- Pitch: 11-state-multi-page
- [2.20.0] - 2026-10-08
- Status
- Changelog
- .claude/skills/pitch-compress/SKILL.md
- [2.20.1] - 2026-10-08
- [2.6.0] - 2026-09-25
- boundaries.md
- node.mts
- [2.43.0] - 2026-10-22
- [2.31.0] - 2026-10-17
- [2.42.0] - 2026-10-22
- decision
- [2.1.0] - 2026-09-23
- Workflow variants
- Source-review supplement: agent-model-sweep
- Critique
- [2.31.3] - 2026-10-18
- Step 2: Generate Documents
- [2.29.0] - 2026-10-17
- [2.30.1] - 2026-10-17
- [2.37.0] - 2026-10-20
- [2.37.1] - 2026-10-20
- [2.48.1] - 2026-10-22
- Step 2: Generate Documents
- .project/records/shipped/_template.md
- Issue: Orca collect refuses a path that dispatch authorized
- [2.50.1] - 2026-10-23
- [2.15.1] - 2026-10-08
- .claude/skills/test-strategy/SKILL.md
- Hill chart: {slug}
- [2.31.2] - 2026-10-18
- [2.39.0] - 2026-10-21
- [2.48.0] - 2026-10-22
- [2.31.1] - 2026-10-18
- [2.11.0] - 2026-10-08
- [2.52.0] - 2026-11-23
- [2.32.1] - 2026-10-19
- [2.38.0] - 2026-10-21
- [2.50.3] - 2026-11-23
- [2.50.2] - 2026-11-23
- [2.63.0] - 2026-11-28
- [1.2.0] - 2026-09-23
- [2.52.1] - 2026-11-24
- [2.64.0] - 2026-11-28
- Component Size Rules
- [2.47.1] - 2026-10-22
- [2.0.1] - 2026-09-23
- [2.12.0] - 2026-10-08
- [2.25.0] - 2026-10-16
- [2.15.0] - 2026-10-08
- [2.14.1] - 2026-10-08
- [2.18.1] - 2026-10-08
- [2.14.0] - 2026-10-08
- [2.16.1] - 2026-10-08
- [2.56.0] - 2026-11-25
- [2.10.0] - 2026-10-07
- [2.22.2] - 2026-10-09
- [2.22.5] - 2026-10-09
- [2.9.1] - 2026-10-07
- withLease
- [2.46.0] - 2026-10-22
- [2.21.0] - 2026-10-09
- [2.22.0] - 2026-10-09
- [2.51.0] - 2026-11-23
- [2.31.7] - 2026-10-19
- Component Layers
- [2.57.0] - 2026-11-25
- [2.27.0] - 2026-10-16
- [2.33.0] - 2026-10-19
- When to Extract
- [2.35.1] - 2026-10-20
- [2.43.1] - 2026-10-22
- [2.49.0] - 2026-10-23
- [2.59.1] - 2026-11-26
- [2.66.0] - 2026-12-08
- [2.55.0] - 2026-11-25
- [2.58.0] - 2026-11-26
- [2.67.0] - 2026-12-08
- [2.59.0] - 2026-11-26
- usage-log.md
- [2.68.0] - 2026-12-08
- [2.61.0] - 2026-11-28
- [2.69.0] - 2026-12-08
- [2.31.4] - 2026-10-18
- [2.70.0] - 2026-12-08
- [2.71.0] - 2026-12-08
- [2.72.0] - 2026-12-08
- [2.73.0] - 2026-12-08
- [2.73.1] - 2026-12-09
- [2.9.0] - 2026-10-07
- [2.34.0] - 2026-10-19
- Source-review supplement: shape-lite
- [1.1.1] - 2026-09-23
- [2.65.0] - 2026-11-30
- [2.17.0] - 2026-10-08
- [2.22.4] - 2026-10-09
- [2.23.0] - 2026-10-16
- [2.2.0] - 2026-09-23
- [2.30.0] - 2026-10-17
- [2.3.0] - 2026-09-24
- [2.45.1] - 2026-10-22
- [2.50.0] - 2026-10-23
- [2.53.0] - 2026-11-24
- [2.8.0] - 2026-09-25
- Hill chart: {slug}
- [2.65.1] - 2026-11-30
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- [2.8.2] - 2026-09-26
- [2.59.2] - 2026-11-26
- [2.59.3] - 2026-11-27
- [2.60.0] - 2026-11-27
- [2.22.3] - 2026-10-09
- [2.44.0] - 2026-10-22
- [2.19.1] - 2026-10-08
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 189 edges
2. `Changelog` - 128 edges
3. `createNodeDeps()` - 126 edges
4. `createTestDeps()` - 121 edges
5. `Followups` - 104 edges
6. `tempFixture()` - 97 edges
7. `main()` - 77 edges
8. `createPitchCompress()` - 70 edges
9. `spawnSync()` - 64 edges
10. `FsDeps` - 57 edges

## Surprising Connections (you probably didn't know these)
- `Deviations` --references--> `transcriptTokens()`  [INFERRED]
  .project/records/legacy-upgrades/token-attribution.md → ai-framework/hooks/scripts/token-consumption.mts
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts
- `P2d-S2 implementation and test strategy (2026-10-22)` --references--> `legacyInventory()`  [INFERRED]
  .project/records/consolidation/plan.md → ai-framework/scripts/consolidation-migrate.mts
- `Positions` --references--> `receiptFor()`  [INFERRED]
  .project/pitches/11-state-multi-page/hill.md → ai-framework/scripts/facts-gather.mts
- `Problem and corrections` --references--> `pitches()`  [INFERRED]
  .project/records/legacy-upgrades/state-deep-evidence.md → ai-framework/scripts/facts-gather.mts

## Import Cycles
- None detected.

## Communities (488 total, 132 thin omitted)

### Community 0 - "skill-registry.mts"
Cohesion: 0.09
Nodes (35): acquire(), cleanup(), codeOf(), Created, defaultDeps(), fromBase64(), Journal, json() (+27 more)

### Community 1 - "mcp.mts"
Cohesion: 0.05
Nodes (69): ACCESS_HOME_LABELS, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, addVendorFindings(), areUnchanged(), buildCheck(), buildList() (+61 more)

### Community 2 - "_followups.md"
Cohesion: 0.03
Nodes (64): shape-lite, State, Reports, Structure, Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits (+56 more)

### Community 3 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.05
Nodes (47): Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items (+39 more)

### Community 4 - "token-report.mts"
Cohesion: 0.08
Nodes (60): AVAILABILITY, basisText(), change(), cleanDimension(), CleanFlowPhase, CleanFlowPitch, CleanFlows, CleanRecord (+52 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (75): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+67 more)

### Community 6 - "orca-dispatch.mts"
Cohesion: 0.04
Nodes (76): ACCESS_VENDOR, AccessPass, blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport(), coordinatorFinished(), defaultDeps() (+68 more)

### Community 7 - "token-consumption.mts"
Cohesion: 0.06
Nodes (65): LockOptions, activeContext, applyTranscript(), boundedId(), boundedName(), bundleDefaultMode(), ByVendor, codeOf() (+57 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.07
Nodes (53): archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf(), CompactionContext, createPitchArchive(), archive() (+45 more)

### Community 10 - "main"
Cohesion: 0.15
Nodes (47): isBundleSetup(), readRegistry(), loadConfig(), inspectWorkflowEnv(), main(), absolute(), checkAgent(), checkCavemanState() (+39 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.11
Nodes (32): allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, createReports(), display() (+24 more)

### Community 12 - "skill-vendors.mts"
Cohesion: 0.10
Nodes (25): context(), Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults, defaultsJson (+17 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.11
Nodes (41): assertPinned(), buildModel(), DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory(), entry() (+33 more)

### Community 14 - "mcp-registry.mts"
Cohesion: 0.06
Nodes (60): argumentsBlock(), cleanText(), CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, describeForm(), Doc (+52 more)

### Community 15 - "Review Checklist"
Cohesion: 0.18
Nodes (11): Consistency, Control & Freedom, Efficiency, Error Handling, Help, Language & Concepts, Recognition, Recovery (+3 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.11
Nodes (18): Accept the minimum data needed, Component Architecture Patterns, Cross-feature dependency?, Dual-Path Rendering Parity, Folder Structure by Feature, Form rules:, Forms Pattern, Framework-Specific Extension Patterns (Rich Text, Drag-and-Drop, etc.) (+10 more)

### Community 17 - "mcp.test.mts"
Cohesion: 0.05
Nodes (33): AccessFileData, CheckReportPrinted, ConnectReport, base, ConnectRun, mcpToon(), noChild(), setup() (+25 more)

### Community 18 - "Context Management"
Cohesion: 0.05
Nodes (34): resume, 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority (+26 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (30): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+22 more)

### Community 20 - "mcp-remove.mts"
Cohesion: 0.09
Nodes (37): JsonRemoveTarget, RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused() (+29 more)

### Community 21 - ".cursor/agents/architect.md"
Cohesion: 0.09
Nodes (22): 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security, 4. Trade-Off Analysis (+14 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.05
Nodes (44): valid(), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above), 2026-10-08 — stale `.state-stage` blocks --apply, Acknowledged → log.md, Acknowledged → log.md / followups (+36 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.08
Nodes (55): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+47 more)

### Community 24 - "config.test.mts"
Cohesion: 0.09
Nodes (19): REGISTRY_NAME, errorCodes, MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE, MCP_SERVER_ID, MCP_SOURCE (+11 more)

### Community 25 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.03
Nodes (61): Consequences, Decision, Decision: how the runtime boundary is validated, Fix and rule, Issue: a name check built on word boundaries and a length cut let credential-shaped names through, Symptom, Fix and prevention, Issue: a worker's tests passed because its fixtures used the same wrong shape as its code (+53 more)

### Community 26 - "graphify.mts"
Cohesion: 0.06
Nodes (43): DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), FrontmatterValue, GITIGNORE_BLOCK, Graph, GRAPH_FILE, GraphEdge (+35 more)

### Community 27 - "orca-eval-grader.test.mts"
Cohesion: 0.05
Nodes (42): DispatchOutcome, dispatchScope(), dispatchWithRetries(), needsOutcome(), ReportOutcome, DATASET_FILE, GradeOptions, GradeReport (+34 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 29 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 30 - "runtime.test.mts"
Cohesion: 0.04
Nodes (65): Call, Entry, fakeHost(), project(), testDeps, tmpdir(), captureSettings(), Fake (+57 more)

### Community 31 - "workflow-metrics-state.mts"
Cohesion: 0.06
Nodes (69): activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode(), blankPhaseNode() (+61 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.08
Nodes (42): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+34 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (23): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+15 more)

### Community 35 - "mcp-json-entry.test.mts"
Cohesion: 0.07
Nodes (48): directory(), addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonAddResult (+40 more)

### Community 36 - "runDirect"
Cohesion: 0.13
Nodes (22): evaluateLaunch(), resolveExecutable(), runDirect(), isDirect(), Decision, Fix / rule, Summary, The Pattern (+14 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.10
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.03
Nodes (70): Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Consequences, Context, Decision, Decision: what the review bench protects against, References (+62 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.06
Nodes (41): ADMIT_BUDGET_MS, admitDiff(), AdmitOptions, AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder (+33 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (33): buildSnapshot(), byteLength(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot, diffContract() (+25 more)

### Community 41 - "project-state.mts"
Cohesion: 0.07
Nodes (53): manifest(), toon(), capabilityMutant(), mutant(), BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode() (+45 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.13
Nodes (22): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+14 more)

### Community 43 - "Pattern: Allow-list untrusted labels at ingest, and again at the place they are rendered"
Cohesion: 0.04
Nodes (65): Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary, Consequences, Decision, Decision: how token metrics record and report vendor, model, agent, effort and skill, References (+57 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.12
Nodes (15): Check for kickoff recovery first, Check installed context, If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, /setup — Project Setup & Context Generation, Step 0: Detect Existing Setup, Step 1: Scan Project Structure (+7 more)

### Community 45 - "validUsage"
Cohesion: 0.13
Nodes (37): count(), date(), keysAre(), migrateV1Text(), object(), readWorkflowState(), scopeKey(), storedName() (+29 more)

### Community 46 - ".project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md"
Cohesion: 0.04
Nodes (44): Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives, Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23) (+36 more)

### Community 47 - "Pattern: green fixture tests do not prove the real config file loads"
Cohesion: 0.07
Nodes (25): Examples in Codebase, Failure mode this prevents, Issue: `test.skip` is a follow-up, not a finish, Prevention, Related Entries, Summary, What happened, Evidence (+17 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.05
Nodes (60): How to improve this flow, Token Consumption, buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor() (+52 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (93): applyInstall(), McpDataRefusal, RemoveCode, RemoveStatus, APPLY_FIX_LINES, ApplyOptions, ApplyRefusalCode, applyRemovals() (+85 more)

### Community 50 - ".claude/skills/workflow-doctor/SKILL.md"
Cohesion: 0.29
Nodes (3): Workflow Doctor, Workflow Doctor, Workflow Doctor

### Community 51 - "migrate.test.mts"
Cohesion: 0.22
Nodes (9): fixture(), status(), fixture(), readFileSync(), settings, sourceSettings, testDeps, tmpdir() (+1 more)

### Community 52 - "workflow-metrics-state.test.mts"
Cohesion: 0.09
Nodes (40): usageState(), FsConstants, main(), generateReport(), nativeAt(), scenario(), blankState(), errorCode() (+32 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.08
Nodes (40): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+32 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.05
Nodes (70): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+62 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (75): Agg, Availability, Bounds, cells(), child(), cmp(), count(), entries() (+67 more)

### Community 56 - "Issue: a skill installed in the source checkout ships to every synced project as a broken orphan"
Cohesion: 0.05
Nodes (40): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Issue: a new install kept this bundle's own project description and passed validation, Prevention, Root Cause, Solution (+32 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.08
Nodes (62): agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare(), complete() (+54 more)

### Community 58 - "flow-report.mts"
Cohesion: 0.14
Nodes (27): REASONS, Format, ownsFormat(), renderFormats(), applyReport(), Chain, Collected, collectSources() (+19 more)

### Community 59 - "bundle-sync.test.mts"
Cohesion: 0.13
Nodes (26): ADD_SKILL, assertSyncRefuses(), commit(), __dirname, exists(), fixture(), git(), installSkill() (+18 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.07
Nodes (29): mode(), Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence, Compaction record: orca-vendor-foundation (+21 more)

### Community 62 - "orca-start.mts"
Cohesion: 0.12
Nodes (25): ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget, decideStart(), Env, hasNormalBypass(), listPages() (+17 more)

### Community 63 - "skill-source.mts"
Cohesion: 0.19
Nodes (17): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+9 more)

### Community 64 - "add-skill.test.mts"
Cohesion: 0.22
Nodes (12): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here (+4 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine"
Cohesion: 0.06
Nodes (32): Issue: a headless CLI can work in the wrong directory even when the process cwd is right, Prevention, Solution, Summary, Issue: a leftover OpenCode service stalls the workflow doctor, Prevention, Root Cause, Solution (+24 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.13
Nodes (15): Always, Cascade Pipeline, Conditional Phases, Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy (+7 more)

### Community 69 - "orca-run.test.mts"
Cohesion: 0.05
Nodes (44): apply(), bytes(), FsOverrides, full(), generations(), historyText, leaf, NAMES (+36 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.09
Nodes (36): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+28 more)

### Community 71 - "browser-runtime.test.mts"
Cohesion: 0.11
Nodes (24): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+16 more)

### Community 72 - "facts-gather.mts"
Cohesion: 0.06
Nodes (37): Depth, Facts, INERT, Limits, PAGE_DRAFTS, REPORT_DIRECTORY, Status, STATUSES (+29 more)

### Community 73 - "FsDeps"
Cohesion: 0.07
Nodes (8): Guards and Fixes, FsDeps, The Pattern, The Pattern, The Pattern, The Pattern, Build decisions and deviations, Section 3: SHIPPED.md#audit

### Community 74 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.06
Nodes (31): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+23 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - "orca-preflight.mts"
Cohesion: 0.07
Nodes (39): Probe child process policy, refusal(), absolutePathEntries(), byteLength(), CALL_TIMEOUT_MS, CALLS, cli(), Context (+31 more)

### Community 78 - "test-helpers.mts"
Cohesion: 0.03
Nodes (89): blocked(), blockedText(), deps, fixture(), run(), PHASES, prompt(), repo (+81 more)

### Community 79 - "Source-review supplement: token-attribution"
Cohesion: 0.18
Nodes (15): leafCount(), leastRecentPitch(), resolveFlow(), routedTo(), From token-attribution (2026-10-19), Audit history, Build notes, Deviations (+7 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (21): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+13 more)

### Community 81 - "mcp-connect.mts"
Cohesion: 0.09
Nodes (30): ACCESS_PATH, AccessResult, AccessWrite, CLAUDE_PROBE_WARNING, collectStrings(), connectExitCode(), connectMain(), ConnectOutcome (+22 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.06
Nodes (56): access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal(), assigned(), attemptOf(), base() (+48 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "MCP servers: server list and access contract"
Cohesion: 0.16
Nodes (15): Access data: `.project/mcp/access.json`, `check`: probes, MCP servers: server list and access contract, `migrate` from the 09a registry, Names only, Reading rules, `recover`, Server list: `integrations.mcp` in `ai-workflow.toon` (+7 more)

### Community 85 - "createFactsGather"
Cohesion: 0.23
Nodes (23): createFactsGather(), buildPages(), clean(), cli(), explainer(), gather(), label(), ownedDraft() (+15 more)

### Community 86 - "README.md"
Cohesion: 0.03
Nodes (54): Bundle Sync, Design notes, Managed-write safety and interrupted compaction, Set up, MCP servers: which vendor can reach what, One source, every vendor, What you get, Bundle-only checks (+46 more)

### Community 87 - "installed-upgrade.test.mts"
Cohesion: 0.16
Nodes (20): `connect` (09b track B2), SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags (+12 more)

### Community 88 - "bundle-sync.mts"
Cohesion: 0.08
Nodes (24): BaseLookup, classify(), colors, Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES, Manifest (+16 more)

### Community 89 - "Source-review supplement: unified-toon-config"
Cohesion: 0.10
Nodes (24): registerCoordinatorValidator(), registerEngineValidator(), registerIntegrationValidator(), tempPath(), wxRename(), Config schema (schemaVersion 2), Decision: TOON subset grammar for `ai-workflow.toon`, Migration rule (+16 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (33): MAX_LEDGER_BYTES, CONFIG_FILE, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf() (+25 more)

### Community 92 - "opencode.json"
Cohesion: 0.13
Nodes (13): Exemptions, Failure mode this prevents, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists (+5 more)

### Community 93 - "Pattern: Resolve the real path before matching it against a protected-directory list"
Cohesion: 0.07
Nodes (28): Consequences, Context, Decision, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: `/shape-lite` is a compressed variant of `/shape` that escalates mechanically (+20 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.09
Nodes (31): MAX_ACCESS_BYTES, runWorkflow(), bunProbe, CaptureGroup, captureMiswirings, captureWiring(), Check, checks() (+23 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.10
Nodes (20): Acknowledged (log.md), Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch) (+12 more)

### Community 96 - "migrate.mts"
Cohesion: 0.25
Nodes (15): ConfigMigration, addMissingHooks(), Change, EntryMigration, FILES, groupScripts(), isRecord(), migrateHooks() (+7 more)

### Community 97 - "RuntimeDeps"
Cohesion: 0.04
Nodes (53): Ctx, FakeOrca, RuntimeDeps, CatalogEntry, catalogJson, cli(), CliOptions, defaultDeps() (+45 more)

### Community 98 - "config.mts"
Cohesion: 0.05
Nodes (67): unsupportedVersion(), parseLegacyRegistry(), CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators (+59 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.06
Nodes (40): checkEntry(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS, FileAccount, FileRef (+32 more)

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
Cohesion: 0.07
Nodes (24): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+16 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.10
Nodes (42): Assignment, DispatchOptions, report(), bad(), checkCatalog(), CliError, collectInput(), Command (+34 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - "semver-range.mts"
Cohesion: 0.07
Nodes (40): engineRange, versionDetail(), bump(), Comparator, compareVersions(), desugar(), holds(), isDigit() (+32 more)

### Community 111 - "mcp-vendors.mts"
Cohesion: 0.04
Nodes (82): absentWithLegacy(), advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig, CodexProbeEntry (+74 more)

### Community 112 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (43): DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveRefs(), DeriveResult, extractPathMentions(), isRegularFile() (+35 more)

### Community 114 - "orca-launch-gate.test.mts"
Cohesion: 0.12
Nodes (16): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+8 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+3 more)

### Community 116 - "sync"
Cohesion: 0.16
Nodes (16): Beyond the core pipeline, The pipeline, `install`, Official MCP registry: `find`, `inspect`, `install` (09b track B1), find(), sync(), 09b-manage-mcp — shipped 2026-12-09, Summary (+8 more)

### Community 117 - ".project/knowledge/decisions/archify-renders-the-state-report.md"
Cohesion: 0.07
Nodes (26): Consequences, Context, Decision, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Consequences, Decision (+18 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "orca-reconcile.test.mts"
Cohesion: 0.11
Nodes (15): CheckSpec, CATALOG, complete(), deps, ENV, Fixture, git(), node() (+7 more)

### Community 121 - "Compaction record: readme-split"
Cohesion: 0.07
Nodes (24): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks, Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options (+16 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.11
Nodes (16): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility, Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit (+8 more)

### Community 125 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (12): SqlFile, BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel() (+4 more)

### Community 126 - "/setup — Project Setup & Context Generation"
Cohesion: 0.13
Nodes (15): Check for kickoff recovery first, Check installed context, If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, /setup — Project Setup & Context Generation, Step 0: Detect Existing Setup, Step 1: Scan Project Structure (+7 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.06
Nodes (65): authorizedPathsOverlap(), canonical(), ClaimResult, computeArgsDigest(), COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger(), acquireIntegration() (+57 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "types.mts"
Cohesion: 0.06
Nodes (45): discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs(), select() (+37 more)

### Community 130 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.05
Nodes (44): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References (+36 more)

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.14
Nodes (26): asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource, CLI_BY_MANAGER, diffSanity() (+18 more)

### Community 134 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 135 - "orca-diff-admit.test.mts"
Cohesion: 0.08
Nodes (18): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+10 more)

### Community 136 - "config-migrate.test.mts"
Cohesion: 0.10
Nodes (12): BACKUP_DIR, STATE_FILE, after(), capture(), deps, LEGACY, MCP_TOON, POLICY (+4 more)

### Community 137 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.04
Nodes (44): Consequences, Context, Decision, Decision: accept reviewed destination drift by binding both versions, Consequences, Decision, Decision: how `/pitch-compress` decides a deletion is safe, References (+36 more)

### Community 138 - "missing"
Cohesion: 0.14
Nodes (14): Entry fingerprints, Ownership ledger: `.project/mcp/managed.json`, Removal journal: `.project/mcp/journal.json`, `sync --apply --plan <digest>` (09b track A2b), `sync`: preview of adopt and remove (09b track A2a), Dispatch core (opt-in, library only), missing(), Adopt and remove (sync) (+6 more)

### Community 139 - "toon-data.mts"
Cohesion: 0.20
Nodes (18): toon(), DATA_GRAMMAR_VERSION, DataProblem, encodeArray(), encodeData(), encodeObject(), EncodeOutcome, hasLoneSurrogate() (+10 more)

### Community 140 - "data-file.mts"
Cohesion: 0.13
Nodes (25): candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult, defaultDeps() (+17 more)

### Community 141 - "token-consumption.ts"
Cohesion: 0.15
Nodes (18): hook(), recordCapture(), recordCompletion(), recordSkillUse(), subscribe(), tokenConsumptionV1(), tokenConsumptionV2(), V1BusEvent (+10 more)

### Community 142 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 143 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.06
Nodes (43): OpenCode agent id, request ids and releasing workers, boundedInteger(), cli(), Coordinator, defaultDeps(), errorCode(), hasKeys(), inspectPath() (+35 more)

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

### Community 149 - "orca-start.test.mts"
Cohesion: 0.11
Nodes (20): InstalledAgentsOptions, Run, RunOptions, toonFixture(), StartOptions, base, clock(), CONCISE_CLOSED (+12 more)

### Community 150 - "facts-deploy.mts"
Cohesion: 0.14
Nodes (20): DEPLOY_LIMITS, DeployFacts, DeployFs, deployPage(), DeployPlatform, DeployService, fit(), imageName() (+12 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "orcaMultiAgentEnabled"
Cohesion: 0.23
Nodes (13): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+5 more)

### Community 155 - "spawnSync"
Cohesion: 0.07
Nodes (34): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Leased, leaseFor() (+26 more)

### Community 156 - "Eval Harness"
Cohesion: 0.18
Nodes (11): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+3 more)

### Community 157 - ".claude/skills/dependency-security/SKILL.md"
Cohesion: 0.13
Nodes (11): Dependency Security, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules, After Approved Remediation, Dependency Security (+3 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "facts-project.mts"
Cohesion: 0.11
Nodes (40): Facts contract (`schemaVersion: 1`), Project depth (pitch `state-project-depth`), What was dropped from the old report, Fact, createProjectFacts(), chooseSource(), database(), detectSources() (+32 more)

### Community 160 - "done-work-index.mts"
Cohesion: 0.08
Nodes (33): MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES, PREVIOUS_TEMPLATE_HASHES, base, beforeRename, beforeSlim, decision, fixture (+25 more)

### Community 161 - "createNodeDeps"
Cohesion: 0.08
Nodes (31): defaultDeps(), commandOf(), defaultDeps(), freeOpencodePort(), FreeOptions, FreeResult, FreeStatus, isServe() (+23 more)

### Community 162 - "legacy-upgrade.mts"
Cohesion: 0.12
Nodes (44): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), migrate(), MigrationResult (+36 more)

### Community 163 - "orca-apply.mts"
Cohesion: 0.06
Nodes (46): Existing, Prior, Pinned, PinnedDirectory, AdmittedEntry, AdmittedWorker, applyAdmitted(), ApplyOptions (+38 more)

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

### Community 168 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 169 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 170 - "orca-assign.mts"
Cohesion: 0.22
Nodes (15): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+7 more)

### Community 171 - "Phase 2: Build"
Cohesion: 0.12
Nodes (16): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Output, Parallel subagents (+8 more)

### Community 172 - "connected-memory-consolidation"
Cohesion: 0.11
Nodes (12): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts (+4 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.05
Nodes (34): Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix, Historical naming, Mutation proof, Review and verification chronology, Scope and problem, Source-review supplement: state-quoted-fonts (+26 more)

### Community 176 - "review-bench.test.mts"
Cohesion: 0.12
Nodes (19): CANARY, checkGitScenario(), Env, git(), gitScenario(), GUARD_GIT, here, markerProgram() (+11 more)

### Community 177 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 178 - "Issue: Node's strip-only TypeScript mode rejects constructor parameter properties"
Cohesion: 0.17
Nodes (12): Issue: a read-access check only tested that the file existed, Prevention, Root Cause, Solution, Summary, Symptoms, Issue: Node's strip-only TypeScript mode rejects constructor parameter properties, Prevention (+4 more)

### Community 179 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 180 - "facts-ci.mts"
Cohesion: 0.15
Nodes (19): CI_DIR, CI_LIMITS, CiFacts, CiFs, CiJob, CiWorkflow, deliveryPage(), deliveryWorkflow() (+11 more)

### Community 181 - "Steps"
Cohesion: 0.22
Nodes (9): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+1 more)

### Community 182 - ".claude/skills/cooldown/SKILL.md"
Cohesion: 0.11
Nodes (13): Cooldown, Activities (in order), Cooldown, Output, Per-item approval, Transition, When to use, Activities (in order) (+5 more)

### Community 183 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 184 - "opencode-plugin.test.mts"
Cohesion: 0.11
Nodes (12): Event, here, PluginRun, pluginUrl, snapshot(), snapshotOf(), testDeps, ToolHook (+4 more)

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 186 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 187 - "Optional Orca vendor policy"
Cohesion: 0.14
Nodes (17): claude(), Fix table, Automatic start (every workflow phase), CLI, grader and live-smoke status, Codex startup and coordinator preparation, Contract check, Explicit runtime inspection, Inspect without execution (+9 more)

### Community 188 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 190 - "Source-review supplement: state-deep-evidence"
Cohesion: 0.07
Nodes (27): tokens(), Summary, Audit and owner decisions, Audit chronology, Build log highlights, Critique rulings, Design decisions, Historical contradictions (+19 more)

### Community 191 - "token-report.test.mts"
Cohesion: 0.13
Nodes (11): Dimensions, Flows, Snapshot, main(), here, Loose, Nested, SnapshotParts (+3 more)

### Community 192 - "pitch-archive.test.mts"
Cohesion: 0.26
Nodes (14): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), killMidTransaction(), placeLedger() (+6 more)

### Community 193 - "AGENTS.md"
Cohesion: 0.13
Nodes (13): Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+5 more)

### Community 194 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 195 - "legacy-upgrade.test.mts"
Cohesion: 0.11
Nodes (21): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, MAX_LEGACY_SCAN_BYTES, MAX_RECEIPT_BYTES, applyDeps, approvalOptions, approvedFixture() (+13 more)

### Community 196 - "makeSync"
Cohesion: 0.17
Nodes (33): argValue(), codeOf(), commandFailure(), main(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath() (+25 more)

### Community 197 - ".claude/agents/code-reviewer.md"
Cohesion: 0.12
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.12
Nodes (16): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+8 more)

### Community 200 - ".project/knowledge/decisions/judge-knowledge-search-changes-on-blind-tasks-not-citations.md"
Cohesion: 0.09
Nodes (20): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+12 more)

### Community 201 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 202 - "skill-sync.test.mts"
Cohesion: 0.20
Nodes (12): discoverFormatter(), formatFiles(), captureDeps(), { context, snapshot }, fixture(), git(), here, installFakePrettier() (+4 more)

### Community 203 - "validate.test.mts"
Cohesion: 0.08
Nodes (23): ADAPTERS, boundaryFindings(), files, root, SKIP, sources, testDeps, tmpdir() (+15 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 206 - "add-skill.mts"
Cohesion: 0.10
Nodes (26): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+18 more)

### Community 207 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 208 - ".claude/agents/architect.md"
Cohesion: 0.08
Nodes (21): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Decision Records (ADRs), Architecture Review Process, Backend Patterns, Common Patterns (+13 more)

### Community 209 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 210 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.18
Nodes (11): A1 prerequisite, Historical contradictions, Limits and open items, Measurements, Rollout check, Scope and contract, Shaping origin and part B, Source-review supplement: workflow-usage-capture (+3 more)

### Community 211 - "/search — Search Project Knowledge"
Cohesion: 0.14
Nodes (10): search, Date filter (`since:`), Decision filter (`decision:`), Error filter (`error:`), Important Rules, /search — Search Project Knowledge, Search Tips, Special Filters (+2 more)

### Community 212 - "Build Error Resolver"
Cohesion: 0.15
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 213 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 214 - "toon-convert.test.mts"
Cohesion: 0.18
Nodes (15): dataEquals(), Conversion, convertOne(), formatMeasure(), main(), measure, deps, project() (+7 more)

### Community 215 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 216 - "changelog.mts"
Cohesion: 0.24
Nodes (16): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+8 more)

### Community 217 - "docs-links.mts"
Cohesion: 0.31
Nodes (10): anchorsOf(), BrokenLink, checkLinks(), collect(), defaultDeps(), LinkReport, linksOf(), main() (+2 more)

### Community 218 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 219 - "Steps"
Cohesion: 0.06
Nodes (27): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+19 more)

### Community 220 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 221 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 222 - "Internationalization (i18n) Rules"
Cohesion: 0.20
Nodes (10): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+2 more)

### Community 223 - "Codex Orca coordinator parity: retained source evidence"
Cohesion: 0.20
Nodes (10): Audit method and attribution, Codex Orca coordinator parity: retained source evidence, Coverage and guard lessons, Findings and dispositions, Historical discrepancies and durable drift, Host and bootstrap limits, Knowledge and followups, Per-review evidence limits (+2 more)

### Community 224 - "graphify.test.mts"
Cohesion: 0.11
Nodes (19): buildGraph(), extractTitle(), extractWikiLinks(), parseFrontmatter(), RAW_HOOK_END, RAW_HOOK_START, BASE_GRAPH, cleanTree() (+11 more)

### Community 225 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "stuck-uphill-detector.mts"
Cohesion: 0.30
Nodes (13): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+5 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.13
Nodes (15): Token Consumption Collector, partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record (+7 more)

### Community 229 - "OpenCode + Orca Handoff"
Cohesion: 0.18
Nodes (11): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+3 more)

### Community 232 - "Phase 1: Plan"
Cohesion: 0.13
Nodes (15): 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order), Adaptive plan size (+7 more)

### Community 233 - "transcript-usage.mts"
Cohesion: 0.19
Nodes (15): TranscriptRead, admit(), claudeProjects(), count(), field(), isObject(), MessageUsage, parse() (+7 more)

### Community 234 - "toon-machine-data"
Cohesion: 0.12
Nodes (14): _comment, $schema, Contracts, Data grammar 1.0, Decision: TOON data grammar 1.0 for workflow-only data files, Why a second grammar, Issue: a mutant that removes a loop's stall guard hangs an unbounded test run, Prevention (+6 more)

### Community 235 - "readSnapshot"
Cohesion: 0.16
Nodes (21): addNumber(), applyDimensions(), applyFlows(), applyRecord(), applyToRow(), applyToSnapshot(), blankDimensions(), blankFlows() (+13 more)

### Community 236 - "Pitch Compress"
Cohesion: 0.20
Nodes (10): Keep a pitch small while it is built, Pitch Compress, Restore, Step 1 — Inventory, Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed), Step 5 — Gate, Step 6 — Remove (only after approval) (+2 more)

### Community 237 - "Source-review supplement: instruction-compression"
Cohesion: 0.13
Nodes (15): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+7 more)

### Community 238 - "index.md"
Cohesion: 0.03
Nodes (77): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Decision: workflow data files use their own TOON grammar, separate from the configuration parser, Decision (+69 more)

### Community 239 - "Phase 5: Cooldown"
Cohesion: 0.14
Nodes (14): 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order), Adaptive frequency (+6 more)

### Community 240 - "skill-sync.mts"
Cohesion: 0.10
Nodes (21): checkCollisions(), CONFIG_NAMES, { context, digest, json, snapshot, readRegistry, transact, resolveFile }, defaultDeps(), { discoverVendors, adapters }, FormatResult, Formatter, main() (+13 more)

### Community 241 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.04
Nodes (60): Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), No-gos that held, Owner decisions at the plan gate, Summary, Consequences, Decision: how Orca starts automatically on workflow phases, Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run (+52 more)

### Community 242 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.15
Nodes (12): Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes, Responsibilities, Summary (+4 more)

### Community 243 - "convertV2"
Cohesion: 0.17
Nodes (13): Built, convertV2(), ConfigModel, Follow-ups and historical limits, Historical contradictions, Audit and review chronology, Delivered behavior, Design decisions (+5 more)

### Community 244 - ".claude/skills/checkpoint/SKILL.md"
Cohesion: 0.22
Nodes (5): checkpoint, /checkpoint — Save Pitch Progress, Steps, /checkpoint — Save Pitch Progress, Steps

### Community 245 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 246 - "workflow-capture.mts"
Cohesion: 0.08
Nodes (40): Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent, CaptureResolver (+32 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (76): accountFiles(), bodyHashOf(), groupHashOf(), isGroupPath(), AcceptedGap, assertPlainPath(), buildLedger(), checkDestination() (+68 more)

### Community 248 - "Instance-managed skills"
Cohesion: 0.22
Nodes (9): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+1 more)

### Community 249 - "stack.md"
Cohesion: 0.11
Nodes (14): Plan, Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit (+6 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.18
Nodes (11): Adaptive confirmation gate, AI-Assisted Development Workflow, Confirmation gate philosophy, Hill chart, Multi-pitch parallel work (first-class), Phase details, Pipeline, Pitch folder layout (+3 more)

### Community 251 - "entry-import.test.mts"
Cohesion: 0.09
Nodes (22): BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, outsideCode(), resolveClaudeEntry(), __dirname (+14 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 255 - "workflow-doctor.mts"
Cohesion: 0.18
Nodes (17): hasRawHook(), hooksDir(), expectedVendors(), hasOnlyKeys(), isAccessCheckedAt(), isAccessHomes(), isMcpAccessData(), isMcpAccessRow() (+9 more)

### Community 256 - "fail"
Cohesion: 0.28
Nodes (9): DataError, fail(), parseCells(), parseScalar(), Reader, readHeader(), readKey(), readQuoted() (+1 more)

### Community 257 - ".claude/skills/ship-pitch/SKILL.md"
Cohesion: 0.11
Nodes (15): Ship pitch, Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use (+7 more)

### Community 258 - "readData"
Cohesion: 0.14
Nodes (15): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold), What to do, readData(), toon-machine-data leftovers (2026-10-19), Audit and review chronology (+7 more)

### Community 259 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 260 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.14
Nodes (13): Historical assurance and limitations, Review and commit provenance, Scope and build decisions, Source-review supplement: orca-vendor-reconcile-integration, Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 261 - "Done Work"
Cohesion: 0.07
Nodes (29): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+21 more)

### Community 263 - "Workflow usage metrics"
Cohesion: 0.29
Nodes (7): Bounds and failures, Hook-to-event mapping (planned), Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics

### Community 264 - "Pitch Compress"
Cohesion: 0.20
Nodes (10): Keep a pitch small while it is built, Pitch Compress, Restore, Step 1 — Inventory, Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed), Step 5 — Gate, Step 6 — Remove (only after approval) (+2 more)

### Community 266 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 267 - "Status"
Cohesion: 0.29
Nodes (7): Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 268 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 269 - "flow-render.mts"
Cohesion: 0.13
Nodes (26): TokenCell, Cellish, checked(), esc(), FILE_NAMES, flatten(), GENERATOR, MARKER_LINE() (+18 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.15
Nodes (13): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+5 more)

### Community 271 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.10
Nodes (19): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+11 more)

### Community 274 - "Shipped: connected-process-graph"
Cohesion: 0.18
Nodes (11): Approval and closure, Approval receipt (p1.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P1 connected-process-graph, Scope reconciliation (+3 more)

### Community 275 - "standalone"
Cohesion: 0.25
Nodes (8): standalone(), Process relations in the graph, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives, P1-S4 — Graphify integration, 6. Acceptance scenarios

### Community 276 - "consolidation"
Cohesion: 0.25
Nodes (8): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), P2d-S2 — `bundle-sync` next steps and doctor, P2d-S3 — Installed-project upgrade fixture (end to end)

### Community 277 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 278 - "Shape"
Cohesion: 0.25
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 279 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 280 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 281 - "skill-vendors.test.mts"
Cohesion: 0.06
Nodes (28): copy(), deps, entries, ENTRY, Fixture, git(), POSITIVE, proven() (+20 more)

### Community 282 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 283 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 284 - "AGENTS.md"
Cohesion: 0.14
Nodes (13): AGENTS.md, Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics (+5 more)

### Community 285 - "Bundle default skills"
Cohesion: 0.25
Nodes (8): Browser runtime, Bundle default skills, Caveman mode, Compress guard, Coverage: every skill and every agent, Existing projects (upgrading from an older bundle version), Token-usage attribution, Verification

### Community 286 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 287 - ".claude/skills/setup/SKILL.md"
Cohesion: 0.16
Nodes (5): setup, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 288 - "resolvePhaseContext"
Cohesion: 0.14
Nodes (13): resolvePhaseContext(), Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 12-ccusage-token-tracking, Problem, Rabbit holes (+5 more)

### Community 289 - "Shipped: consolidation-schemas"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2a.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2a consolidation-schemas, Scope reconciliation (+2 more)

### Community 290 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 291 - "Shipped: installed-sync"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2d.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2d installed-sync, Scope reconciliation (+2 more)

### Community 292 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 293 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 295 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 296 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 297 - "mcp.md"
Cohesion: 0.15
Nodes (8): Manage MCP, Adopt and remove (sync), Connect, Guardrails, Install from the official registry, Manage MCP, See, When to use

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 299 - "usableShape"
Cohesion: 0.35
Nodes (13): hasFields(), isCount(), isCountOrNull(), isObject(), isStoredFlow(), isStoredRecord(), isText(), routingResolves() (+5 more)

### Community 304 - "token-consumption.test.mts"
Cohesion: 0.07
Nodes (29): CollectorInput, CompletionRecord, Routing, SNAPSHOT_REVISION, BLOCKS, Claude, CLI, COLLECTOR (+21 more)

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 307 - "skill-compress-guard.test.mts"
Cohesion: 0.21
Nodes (8): canCompress(), CompressVerdict, defaultDeps(), PROTECTED_DIRS, pythonAvailable(), resolveReal(), testDeps, Examples in Codebase

### Community 308 - "Hill chart: 11-state-multi-page (Track A)"
Cohesion: 0.40
Nodes (4): Hill chart: 11-state-multi-page (Track A), Hill positions reference, Positions, Stuck-uphill watch

### Community 309 - ".project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md"
Cohesion: 0.05
Nodes (44): Decision: shared compaction recovery context and trusted directories, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary, Symptoms (+36 more)

### Community 310 - "Shape Lite"
Cohesion: 0.15
Nodes (11): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix, Arguments, Guardrails, Shape Lite (+3 more)

### Community 311 - "Architecture Context"
Cohesion: 0.25
Nodes (7): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records

### Community 312 - ".claude/skills/ui-design/SKILL.md"
Cohesion: 0.17
Nodes (7): ui-design, Confirmation Gate, Context Budget, Output Format, /ui-design — UI Generation, What's Next, Your Goal

### Community 315 - ".claude/agents/i18n-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 316 - "Pitch compaction: retained delivery and safety history"
Cohesion: 0.29
Nodes (7): Audit failures, fixes and confidence, Build verification and unique lessons, Followups, version and later narrative, Pitch compaction: retained delivery and safety history, Preservation and deletion contract, Scope and eligibility, Shared machinery and generated context

### Community 317 - "Project Kickoff"
Cohesion: 0.17
Nodes (11): Context documents, Definition format, Gate, Interview, Labels, Project Kickoff, Publication and recovery, Rules, decision records, and behavior requirements (+3 more)

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 319 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 320 - "orca-vendors.md"
Cohesion: 0.03
Nodes (52): Audit, fix, switch, Audit, Execute, Optional Orca coordination, Parallel pitches, Steps (+44 more)

### Community 321 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 323 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 325 - "4. Design recommendations"
Cohesion: 0.17
Nodes (11): 1. Is the "disconnected files" problem real?, 2. What already works (extend, do not replace), 3. What fails the brief, 4.1 Process connections (capability 1), 4.2 Where consolidation lives (capability 2), 4.4 Selective retention (capability 3), 4.5 Retirement and recovery (capability 4), 4.6 Graph and /state (capability 5) (+3 more)

### Community 326 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 327 - "Architectural Principles"
Cohesion: 0.33
Nodes (6): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles

### Community 329 - "Testing Rules"
Cohesion: 0.18
Nodes (11): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention, Testing Checklist for New Features, Testing Rules (+3 more)

### Community 330 - "Shape Lite"
Cohesion: 0.33
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 332 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.18
Nodes (11): H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom, H4: Consistency & Standards, H5: Error Prevention, H6: Recognition vs Recall, H7: Flexibility & Efficiency (+3 more)

### Community 333 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.29
Nodes (7): Audit cycle 1, Follow-ups and limits, Historical contradictions, Live harness and matrix, Source-review supplement: state-ai-authoring, Standing constraints, What shipped

### Community 334 - "UI/UX Review Standards"
Cohesion: 0.18
Nodes (11): Pattern: Clarity Over Cleverness, Pattern: Cognitive Load Limit, Pattern: Progressive Disclosure, Pattern: Responsive Sidebar → Sheet, Pattern: Task-Focused Sidebars, Project-Specific Patterns, Purpose, References (+3 more)

### Community 338 - "Product Context"
Cohesion: 0.29
Nodes (6): Core Capabilities, Product, Product Constraints, Product Context, Product Goal, Users

### Community 339 - "2. Search by Scope"
Cohesion: 0.18
Nodes (11): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Knowledge (`/search knowledge "query"`) (+3 more)

### Community 341 - "2. Search by Scope"
Cohesion: 0.18
Nodes (11): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Knowledge (`/search knowledge "query"`) (+3 more)

### Community 343 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 344 - "knowledge"
Cohesion: 0.25
Nodes (9): Knowledge Graph, knowledge(), outcome(), docs(), Step 5b: Build the Knowledge Graph, What this project uses, Step 5b: Build the Knowledge Graph, P2a-S4 — Outcome-record template + lint (+1 more)

### Community 345 - "parseData"
Cohesion: 0.28
Nodes (7): dataErrorCodes, MAX_DATA_DEPTH, parseData(), splitLines(), Box, refusedCode(), roundTrip()

### Community 346 - "Plan"
Cohesion: 0.22
Nodes (8): Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit, When to use

### Community 347 - "/search — Search Project Knowledge"
Cohesion: 0.22
Nodes (9): Date filter (`since:`), Decision filter (`decision:`), Error filter (`error:`), Important Rules, /search — Search Project Knowledge, Search Tips, Special Filters, Usage Patterns (+1 more)

### Community 348 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 349 - "System Design Checklist"
Cohesion: 0.40
Nodes (5): Functional Requirements, Non-Functional Requirements, Operations, System Design Checklist, Technical Design

### Community 350 - ".cursor/agents/ux-reviewer.md"
Cohesion: 0.40
Nodes (4): Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 352 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 354 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.29
Nodes (7): Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

### Community 355 - "Plan: {slug}"
Cohesion: 0.22
Nodes (8): Exit criteria per scope (machine-checkable, ≥1 per scope), Living-spec deviations log, Parallel dispatch plan, Plan: {slug}, Risks (inherited from pitch rabbit holes), S1 — {name}, Scopes, Wireframes (UI scopes only, light)

### Community 359 - ".claude/skills/add-skill/SKILL.md"
Cohesion: 0.11
Nodes (15): Add Skill, files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle (+7 more)

### Community 360 - "Source-review supplement: independent-rereview-catch-up"
Cohesion: 0.40
Nodes (5): Compaction review detail, Historical inconsistencies, Metrics and state review detail, Reviewer protocol rationale, Source-review supplement: independent-rereview-catch-up

### Community 361 - "Source-review supplement: orca-vendor-orchestration"
Cohesion: 0.40
Nodes (5): Closure and provenance, Configuration and coordination boundaries, Historical feasibility, Source-review supplement: orca-vendor-orchestration, Validation boundaries

### Community 364 - ".lstat"
Cohesion: 0.25
Nodes (5): Summary, Residual, Summary, The pattern, Metrics collector: TOCTOU on reads, and clamped lifetime totals

### Community 365 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 366 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 369 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 370 - "Pitch: 11-state-multi-page"
Cohesion: 0.06
Nodes (33): Failure modes, How it is run here, Ownership and reset, Pinned Archify, Related, Run it, State report, What it reads, and what it never does (+25 more)

### Community 372 - "Status"
Cohesion: 0.29
Nodes (7): Active pitches, /cooldown due now (25 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped), Followups backlog, Open rabbit holes across active pitches, Parked pitches, Status

### Community 373 - "Changelog"
Cohesion: 0.07
Nodes (29): [1.0.0] - 2026-09-23, [1.1.0] - 2026-09-23, [1.2.1] - 2026-09-23, [2.16.0] - 2026-10-08, [2.16.2] - 2026-10-08, [2.24.0] - 2026-10-16, [2.36.0] - 2026-10-20, [2.40.0] - 2026-10-21 (+21 more)

### Community 378 - "node.mts"
Cohesion: 0.10
Nodes (12): boundedClose(), cleanupError(), closedChildren, nodeNet, ownedChildren, pendingChildPids(), posixGroupIsRunning(), ProcessGroupInspection (+4 more)

### Community 382 - "decision"
Cohesion: 0.33
Nodes (6): decision(), Ledger version 2 (the authoring format), Step 2 — Build the coverage ledger (real extraction work, not a script), Ledger version 2 (the authoring format), Step 2 — Build the coverage ledger (real extraction work, not a script), P2a-S1 — Ledger v2 commit + dual-read

### Community 384 - "Workflow variants"
Cohesion: 0.33
Nodes (6): Big-batch feature (full pipeline), Bug fix, Hotfix, Lite shape (small task or user rejection), Small-batch feature (light pipeline, fewer gates), Workflow variants

### Community 385 - "Source-review supplement: agent-model-sweep"
Cohesion: 0.15
Nodes (14): extractAgentProfile(), [2.28.0] - 2026-10-16, Changed, What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits, Historical contradictions (+6 more)

### Community 386 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 388 - "Step 2: Generate Documents"
Cohesion: 0.33
Nodes (6): `AGENTS.md` project specifics (project root), `CLAUDE.md` (required project root mirror), `.project/context/architecture.md`, `.project/context/product.md`, `.project/context/stack.md`, Step 2: Generate Documents

### Community 394 - "Step 2: Generate Documents"
Cohesion: 0.33
Nodes (6): `AGENTS.md` project specifics (project root), `CLAUDE.md` (required project root mirror), `.project/context/architecture.md`, `.project/context/product.md`, `.project/context/stack.md`, Step 2: Generate Documents

### Community 396 - "Issue: Orca collect refuses a path that dispatch authorized"
Cohesion: 0.33
Nodes (6): Issue: Orca collect refuses a path that dispatch authorized, Prevention, Root Cause, Solution, Summary, Symptoms

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 415 - "Component Size Rules"
Cohesion: 0.40
Nodes (5): Component Size Rules, Enforcement during `/build`, The 3-Responsibility Rule, The Hard Line-Count Limit, The same limit applies to non-component modules

### Community 430 - "withLease"
Cohesion: 0.50
Nodes (3): Lease, withLease(), Decision

### Community 436 - "Component Layers"
Cohesion: 0.50
Nodes (4): Component Layers, Layer 1: Data Components (Containers), Layer 2: Presentation Components (Pure UI), Layer 3: Primitive Components (Atoms)

### Community 440 - "When to Extract"
Cohesion: 0.50
Nodes (4): Extract a component when:, Extract a hook/composable when:, Extract a utility when:, When to Extract

### Community 462 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

## Knowledge Gaps
- **4141 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4136 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4587 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **132 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `skill-registry.mts`, `mcp.mts`, `Followups`, `orca-dispatch.mts`, `token-consumption.mts`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `skill-vendors.mts`, `config-migrate.mts`, `mcp-registry.mts`, `mcp.test.mts`, `mcp-remove.mts`, `review-bench.mts`, `config.test.mts`, `graphify.mts`, `orca-eval-grader.test.mts`, `runtime.test.mts`, `workflow-metrics-state.mts`, `workspace-report.mts`, `mcp-json-entry.test.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `project-state.mts`, `mcp-install.mts`, `mcp-sync.mts`, `workflow-metrics-state.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `flow-report.mts`, `orca-start.mts`, `skill-source.mts`, `add-skill.test.mts`, `orca-run.test.mts`, `graphify-relations.mts`, `browser-runtime.test.mts`, `facts-gather.mts`, `orca-preflight.mts`, `test-helpers.mts`, `mcp-connect.mts`, `orca-dispatch.test.mts`, `MCP servers: server list and access contract`, `bundle-sync.mts`, `setup-validator.mts`, `workflow-doctor.test.mts`, `migrate.mts`, `config.mts`, `orca-run.mts`, `mcp-vendors.mts`, `outcome-record.mts`, `orca-launch-gate.test.mts`, `orca-ledger.mts`, `types.mts`, `pre-ship-verify.mts`, `orca-diff-admit.test.mts`, `config-migrate.test.mts`, `data-file.mts`, `orca-policy.mts`, `orca-start.test.mts`, `facts-project.test.mts`, `orcaMultiAgentEnabled`, `spawnSync`, `facts-project.mts`, `done-work-index.mts`, `createNodeDeps`, `legacy-upgrade.mts`, `orca-apply.mts`, `review-bench.test.mts`, `legacy-upgrade.test.mts`, `skill-sync.test.mts`, `validate.test.mts`, `orca-apply.test.mts`, `add-skill.mts`, `toon-convert.test.mts`, `changelog.mts`, `docs-links.mts`, `graphify.test.mts`, `stuck-uphill-detector.mts`, `transcript-usage.mts`, `skill-sync.mts`, `Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason`, `Entity: Graphify (knowledge-graph front end)`, `workflow-capture.mts`, `pitch-compress.mts`, `entry-import.test.mts`, `workflow-doctor.mts`, `skill-vendors.test.mts`, `token-consumption.test.mts`, `skill-compress-guard.test.mts`, `Codex handoff — start here`, `node.mts`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4141 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skill-registry.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `[2.44.0] - 2026-10-22`, `_followups.md`, `[2.19.1] - 2026-10-08`, `[2.22.1] - 2026-10-09`, `[2.26.0] - 2026-10-16`, `[2.35.0] - 2026-10-20`, `[2.31.5] - 2026-10-18`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.8.1] - 2026-09-25`, `[2.8.3] - 2026-09-26`, `[2.4.0] - 2026-09-25`, `[2.32.0] - 2026-10-19`, `[2.8.4] - 2026-09-26`, `[2.31.6] - 2026-10-19`, `[2.18.0] - 2026-10-08`, `[2.0.0] - 2026-09-23`, `[2.11.1] - 2026-10-08`, `[2.13.0] - 2026-10-08`, `[2.19.0] - 2026-10-08`, `[2.8.5] - 2026-09-26`, `[2.20.0] - 2026-10-08`, `[2.20.1] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[2.43.0] - 2026-10-22`, `[2.31.0] - 2026-10-17`, `[2.42.0] - 2026-10-22`, `[2.1.0] - 2026-09-23`, `Source-review supplement: agent-model-sweep`, `[2.31.3] - 2026-10-18`, `[2.29.0] - 2026-10-17`, `[2.30.1] - 2026-10-17`, `[2.37.0] - 2026-10-20`, `[2.37.1] - 2026-10-20`, `[2.48.1] - 2026-10-22`, `[2.50.1] - 2026-10-23`, `[2.15.1] - 2026-10-08`, `[2.31.2] - 2026-10-18`, `[2.39.0] - 2026-10-21`, `[2.48.0] - 2026-10-22`, `[2.31.1] - 2026-10-18`, `[2.11.0] - 2026-10-08`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.38.0] - 2026-10-21`, `[2.50.3] - 2026-11-23`, `[2.50.2] - 2026-11-23`, `[2.63.0] - 2026-11-28`, `[1.2.0] - 2026-09-23`, `[2.52.1] - 2026-11-24`, `[2.64.0] - 2026-11-28`, `[2.47.1] - 2026-10-22`, `[2.0.1] - 2026-09-23`, `[2.12.0] - 2026-10-08`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.18.1] - 2026-10-08`, `[2.14.0] - 2026-10-08`, `[2.16.1] - 2026-10-08`, `[2.56.0] - 2026-11-25`, `[2.10.0] - 2026-10-07`, `[2.22.2] - 2026-10-09`, `[2.22.5] - 2026-10-09`, `[2.9.1] - 2026-10-07`, `[2.46.0] - 2026-10-22`, `[2.21.0] - 2026-10-09`, `[2.22.0] - 2026-10-09`, `[2.51.0] - 2026-11-23`, `[2.31.7] - 2026-10-19`, `[2.57.0] - 2026-11-25`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.35.1] - 2026-10-20`, `[2.43.1] - 2026-10-22`, `[2.49.0] - 2026-10-23`, `[2.59.1] - 2026-11-26`, `[2.66.0] - 2026-12-08`, `[2.55.0] - 2026-11-25`, `[2.58.0] - 2026-11-26`, `[2.67.0] - 2026-12-08`, `[2.59.0] - 2026-11-26`, `[2.68.0] - 2026-12-08`, `[2.61.0] - 2026-11-28`, `[2.69.0] - 2026-12-08`, `[2.31.4] - 2026-10-18`, `[2.70.0] - 2026-12-08`, `[2.71.0] - 2026-12-08`, `[2.72.0] - 2026-12-08`, `[2.73.0] - 2026-12-08`, `[2.73.1] - 2026-12-09`, `[2.9.0] - 2026-10-07`, `[2.34.0] - 2026-10-19`, `[1.1.1] - 2026-09-23`, `[2.65.0] - 2026-11-30`, `[2.17.0] - 2026-10-08`, `[2.22.4] - 2026-10-09`, `[2.23.0] - 2026-10-16`, `[2.2.0] - 2026-09-23`, `[2.30.0] - 2026-10-17`, `[2.3.0] - 2026-09-24`, `[2.45.1] - 2026-10-22`, `[2.50.0] - 2026-10-23`, `[2.53.0] - 2026-11-24`, `[2.8.0] - 2026-09-25`, `[2.65.1] - 2026-11-30`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.8.2] - 2026-09-26`, `[2.59.2] - 2026-11-26`, `[2.59.3] - 2026-11-27`, `[2.60.0] - 2026-11-27`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `createNodeDeps()` (e.g. with `readStdin()` and `Build decisions and deviations`) actually correct?**
  _`createNodeDeps()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.053830227743271224 - nodes in this community are weakly interconnected._