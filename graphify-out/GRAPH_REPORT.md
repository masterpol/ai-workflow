# Graph Report - ai-workflow-portable  (2026-12-10)

## Corpus Check
- 844 files · ~983,858 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 9242 nodes · 18727 edges · 498 communities (364 shown, 134 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 964 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9e671d1f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- skill-registry.mts
- mcp.mts
- review-bench.test.mts
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- token-report.mts
- Followups
- orca-dispatch.mts
- token-consumption.mts
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- .project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md
- config-migrate.mts
- mcp-registry.mts
- Nielsen's 10 Usability Heuristics for Evaluation
- Component Architecture Patterns
- token-tool.mts
- Context Management
- Coding Standards
- FsDeps
- .cursor/agents/architect.md
- State multipage report: retained source detail
- review-bench.mts
- token-usage-report.mts
- .project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md
- graphify.mts
- unified-toon-config leftovers (2026-10-16)
- Eval Harness Skill
- Eval Harness Skill
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- validUsage
- workspace-report.mts
- Observability Rules
- Performance Rules
- mcp-json-entry.test.mts
- mcp.test.mts
- CI/CD & Deployment Rules
- workflow-metrics-state.mts
- orca-diff-admit.mts
- orca-contract.mts
- project-state.mts
- facts-sql.mts
- workflow-capture.mts
- /setup — Project Setup & Context Generation
- session-ledger.mts
- archify-draft.test.mts
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- mcp-install.mts
- mcp-sync.mts
- Source-review supplement: unified-toon-config
- .claude/agents/cross-pitch-conflict-checker.md
- /impact — Impact Analysis
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- mcp-json-entry.mts
- orca-eval-grader.mts
- workflow-metrics-state.test.mts
- spawnSync
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- mcp-remove.mts
- semver-range.mts
- Compaction record: state-quoted-fonts
- Knowledge Graph
- Knowledge Graph
- Pattern: git run against a worker's tree executes worker code unless every command is guarded
- Model Routing Strategy
- orca-run.test.mts
- graphify-relations.mts
- config.test.mts
- facts-gather.mts
- orca-eval-grader.test.mts
- .project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md
- /sync — Sync Tasks with Notion
- Security Reviewer
- node.mts
- skill-vendors.mts
- Source-review supplement: token-attribution
- graphify.test.mts
- token-tool.test.mts
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- project-state.test.mts
- createFactsGather
- Compaction record: orca-vendor-dispatch
- installed-upgrade.test.mts
- Exit criteria per scope (machine-checkable)
- mcp.md
- PitchCompressApi
- setup-validator.mts
- .project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md
- skill-vendors.test.mts
- workflow-doctor.test.mts
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- Source-review supplement: token-time-report
- RuntimeDeps
- config.mts
- ledger-schema.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- upgrade.test.mts
- .claude/agents/planner.md
- Refactor & Dead Code Cleaner
- Steps
- flow-report.mts
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- Issue: a missing tracked file is not an undeleted deletion
- mcp-vendors.mts
- index.md
- outcome-record.mts
- orca-launch-gate.test.mts
- Harness Integration Guide
- orca-policy.test.mts
- Pattern: Allow-list untrusted labels at ingest, and again at the place they are rendered
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- legacy-upgrade.mts
- Compaction record: readme-split
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- Status
- /setup — Project Setup & Context Generation
- orca-ledger.mts
- Audit cycle 1 — 12-ccusage-token-tracking (Track A)
- types.mts
- Testing Rules
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- /test-strategy — Smart Testing
- loadConfig
- README.md
- config-migrate.test.mts
- fail
- toon-data.mts
- data-file.mts
- token-consumption.ts
- Issue: a subagent's audit report contained numbers and names the code and the test run contradicted
- hooks
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- skill-sync.mts
- facts-deploy.mts
- Entity: Name
- facts-project.test.mts
- Compaction record: independent-rereview-catch-up
- Source-review supplement: orca-role-pools
- test-helpers.mts
- orca-reconcile.test.mts
- Shipped: consolidation-schemas
- Bug: [Short Description]
- facts-project.mts
- consolidation-migrate.mts
- skill-source.mts
- Shipped: installed-sync
- orca-apply.mts
- Issue: Title
- Pattern: Title
- Plan: 11-state-multi-page (Track A)
- createNodeDeps
- Shipped: legacy-upgrade
- /test-strategy — Smart Testing
- opencode-plugin.test.mts
- Phase 2: Build
- add-skill.mts
- Issue: Title
- Pattern: Title
- Pattern: local eval data must be gitignored alongside the dataset specs
- connected-memory-consolidation
- .claude/agents/eval-regression-projector.md
- .project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md
- Decision Title
- facts-ci.mts
- Steps
- .claude/skills/dependency-security/SKILL.md
- .claude/skills/changelog/SKILL.md
- orca-preflight.mts
- Compaction record: workflow-usage-metrics
- ADR-NNNN: [Decision Title]
- claude
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- token-report.test.mts
- Shipped: 12-ccusage-token-tracking, Track A
- AGENTS.md
- .claude/skills/resume/SKILL.md
- orca-start-hook.mts
- makeSync
- .cursor/agents/code-reviewer.md
- Decision Title
- Activities (in order)
- Pitch: {slug}
- Lossless projection in replace-style upserts
- usableShape
- validate.test.mts
- orca-apply.test.mts
- .claude/agents/eval-runner.md
- Project Kickoff
- Build Error Resolver
- bundle-sync.mts
- MCP servers: server list and access contract
- facts-sql.test.mts
- /search — Search Project Knowledge
- toon-convert.test.mts
- Project Kickoff
- browser-runtime.test.mts
- Architectural Boundaries
- changelog.mts
- knowledge
- Steps
- legacy-upgrades/instruction-compression.md
- Entity: Graphify (knowledge-graph front end)
- .claude/agents/knowledge-historian.md
- Codex Orca coordinator parity: retained source evidence
- .claude/agents/skeptic.md
- Phase 1: Plan
- Phase 4: Ship
- Phase 5: Cooldown
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- OpenCode + Orca Handoff
- migrate.mts
- .claude/skills/eval-harness/SKILL.md
- workspace-report.test.mts
- transcript-usage.mts
- .claude/agents/appetite-auditor.md
- standalone
- ownedPaths
- Source-review supplement: instruction-compression
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- Source-review supplement: agent-model-sweep
- Build Error Resolver
- runDirect
- Source-review supplement: fix-orca-dispatch-resume-gate
- workflow-contracts.test.mts
- Source-review supplement: fix-instruction-conflicts
- Source-review supplement: runner-aware-runtime-boundary-validator
- Source-review supplement: test-execution-performance
- pitch-compress.mts
- Instance-managed skills
- [1.1.0] - 2026-09-23
- AI-Assisted Development Workflow
- flow-report.test.mts
- Runs
- Pitch: connected-memory-consolidation
- Compaction record: bundle-sync-marker-fix
- Portable skill defaults: retained design and verification
- Compaction record: ts-runtime-injection
- Pitch: 11-state-multi-page
- pitch-archive.test.mts
- Metrics report dimensions: retained source detail
- stuck-uphill-detector.mts
- Done Work
- [2.22.1] - 2026-10-09
- Workflow usage metrics
- Pitch Compress
- project/records/shipped/_template.md
- Eval Workflow
- [2.16.0] - 2026-10-08
- Eval Workflow
- flow-render.mts
- Plan: connected-memory-consolidation
- [2.16.2] - 2026-10-08
- SETUP — Portable AI Development Workflow
- [2.26.0] - 2026-10-16
- workflow-doctor.mts
- Compaction record: fix-workflow-runner-env
- [2.24.0] - 2026-10-16
- Feature: [Feature Name]
- [2.28.0] - 2026-10-16
- Grader Types
- Integration Patterns
- add-skill.test.mts
- Grader Types
- Integration Patterns
- Pitch: 13-archify-local-reports
- Ship pitch
- Compaction record: orca-vendor-reconcile-integration
- _followups.md
- Source-review supplement: workflow-usage-capture
- [2.40.0] - 2026-10-21
- Project state report: retained source detail
- [2.41.0] - 2026-10-22
- Portable skill installation: retained source history
- [2.47.0] - 2026-10-22
- Eval Harness
- .claude/agents/cross-pitch-projector.md
- Pitch: 12-ccusage-token-tracking
- [2.54.0] - 2026-11-24
- Pitch: workflow-v3-rollout
- [2.62.0] - 2026-11-28
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- token-consumption.test.mts
- Rollout readiness: workflow-v3-rollout
- [2.31.5] - 2026-10-18
- [2.64.1] - 2026-11-29
- 4. Design recommendations
- Internationalization (i18n) Rules
- consolidation
- .claude/agents/i18n-checker.md
- .claude/agents/architect.md
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- .claude/skills/critique/SKILL.md
- .claude/skills/cooldown/SKILL.md
- Collector robustness: retained implementation history
- Shipped: connected-process-graph
- .claude/agents/test-coverage-checker.md
- StatLike
- [2.8.6] - 2026-09-28
- Source-review supplement: path-safety-hardening
- [2.8.2] - 2026-09-26
- Exit criteria per scope (machine-checkable)
- Pattern: a source scanner fails closed on whatever it cannot read
- .claude/skills/setup-validator/SKILL.md
- [2.8.3] - 2026-09-26
- Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit
- skill-compress-guard.test.mts
- .project/context/README.md
- Closing criteria requiring an owner decision
- Source-review supplement: state-ai-authoring
- Compaction record: orca-vendor-reconcile
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- validateReport
- Source-review supplement: workflow-usage-metrics
- [2.32.0] - 2026-10-19
- PitchArchiveApi
- [2.8.4] - 2026-09-26
- Shape
- Status
- Ship knowledge extraction and incident triage
- Shape Lite
- .claude/skills/switch/SKILL.md
- [2.71.0] - 2026-12-08
- [2.72.0] - 2026-12-08
- orca-start-codex-hook.mts
- [2.31.6] - 2026-10-19
- skillDirOfPhase
- [2.18.0] - 2026-10-08
- Setup Validator
- Live runs: state-ai-authoring
- [2.0.0] - 2026-09-23
- sync
- Review Checklist
- Shape
- Testing
- Ship pitch
- [2.13.0] - 2026-10-08
- Critique
- Architectural Principles
- Hill chart: 12-ccusage-token-tracking (Track A)
- [2.19.0] - 2026-10-08
- [2.8.5] - 2026-09-26
- Rule: workflow-only data that agents load starts as TOON
- Architecture Context
- [2.20.0] - 2026-10-08
- Source-review supplement: state-fragment-sanitizer
- Changelog
- Architecture Review Process
- [2.20.1] - 2026-10-08
- [2.6.0] - 2026-09-25
- .claude/skills/checkpoint/SKILL.md
- System Design Checklist
- [2.43.0] - 2026-10-22
- [2.31.0] - 2026-10-17
- [2.42.0] - 2026-10-22
- .project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md
- [2.1.0] - 2026-09-23
- Pitch compaction: retained delivery and safety history
- [1.1.1] - 2026-09-23
- createWorkflowPages
- [2.31.3] - 2026-10-18
- Bundle Sync
- [2.29.0] - 2026-10-17
- Source-review supplement: toon-machine-data
- Architectural Principles
- [2.37.1] - 2026-10-20
- [2.48.1] - 2026-10-22
- [2.23.0] - 2026-10-16
- .project/records/shipped/_template.md
- [2.30.0] - 2026-10-17
- [2.50.1] - 2026-10-23
- [2.36.0] - 2026-10-20
- [2.3.0] - 2026-09-24
- Hill chart: {slug}
- [2.31.2] - 2026-10-18
- [2.39.0] - 2026-10-21
- [2.48.0] - 2026-10-22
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
- [2.57.0] - 2026-11-25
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
- [2.59.0] - 2026-11-26
- [2.64.0] - 2026-11-28
- [2.65.1] - 2026-11-30
- [2.22.0] - 2026-10-09
- [2.51.0] - 2026-11-23
- Critique
- Shape Lite
- [2.75.0] - 2026-12-10
- [2.27.0] - 2026-10-16
- [2.33.0] - 2026-10-19
- [2.8.1] - 2026-09-25
- [2.35.1] - 2026-10-20
- [2.43.1] - 2026-10-22
- [2.49.0] - 2026-10-23
- [2.59.1] - 2026-11-26
- [2.66.0] - 2026-12-08
- [2.55.0] - 2026-11-25
- [2.58.0] - 2026-11-26
- [2.67.0] - 2026-12-08
- /fix — Bug-Fix Entry
- usage-log.md
- [2.68.0] - 2026-12-08
- [2.61.0] - 2026-11-28
- [2.69.0] - 2026-12-08
- [2.31.4] - 2026-10-18
- [2.70.0] - 2026-12-08
- Product Context
- [2.73.0] - 2026-12-08
- [2.74.0] - 2026-12-09
- [2.73.1] - 2026-12-09
- [2.9.0] - 2026-10-07
- [2.34.0] - 2026-10-19
- Knowledge Index
- Hill chart: 13-archify-local-reports (Track A)
- [2.65.0] - 2026-11-30
- Source-review supplement: shape-lite
- Portable AI Development Workflow
- rollback
- Architecture Review Process
- System Design Checklist
- .cursor/agents/ux-reviewer.md
- Source-review supplement: independent-rereview-catch-up
- [2.50.0] - 2026-10-23
- Source-review supplement: orca-vendor-orchestration
- [2.8.0] - 2026-09-25
- Hill chart: {slug}
- Source-review supplement: state-quoted-fonts
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- Common Patterns
- Project-Specific Architecture (Example)
- outsideCode
- copyDoctorFixture
- Bundle Sync
- Workflow variants
- Add Skill
- Shaping evidence: connected-memory-consolidation
- Source-review supplement: ts-runtime-injection
- /fix — Bug-Fix Entry
- Stack Context
- Hill chart: 11-state-multi-page (Track A)
- DirEntryLike
- [2.59.2] - 2026-11-26
- [2.59.3] - 2026-11-27
- [2.60.0] - 2026-11-27
- [2.22.3] - 2026-10-09
- [2.44.0] - 2026-10-22
- [2.19.1] - 2026-10-08
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 196 edges
2. `Changelog` - 130 edges
3. `createNodeDeps()` - 126 edges
4. `createTestDeps()` - 125 edges
5. `Followups` - 105 edges
6. `tempFixture()` - 99 edges
7. `main()` - 82 edges
8. `createPitchCompress()` - 70 edges
9. `spawnSync()` - 65 edges
10. `FsDeps` - 59 edges

## Surprising Connections (you probably didn't know these)
- `Design decisions` --references--> `code()`  [INFERRED]
  .project/records/legacy-upgrades/state-fragment-sanitizer.md → ai-framework/hooks/scripts/session-ledger.mts
- `Solution sketch (breadboard)` --references--> `resolvePhaseContext()`  [INFERRED]
  .project/pitches/12-ccusage-token-tracking/pitch.md → ai-framework/hooks/scripts/token-consumption.mts
- `Deviations` --references--> `transcriptTokens()`  [INFERRED]
  .project/records/legacy-upgrades/token-attribution.md → ai-framework/hooks/scripts/token-consumption.mts
- `S4 — Session ledger` --references--> `captureWorkflowEvent()`  [INFERRED]
  .project/pitches/12-ccusage-token-tracking/plan.md → ai-framework/hooks/scripts/workflow-capture.mts
- `Install flow` --references--> `files()`  [INFERRED]
  .claude/skills/add-skill/SKILL.md → ai-framework/scripts/add-skill.test.mts

## Import Cycles
- None detected.

## Communities (498 total, 134 thin omitted)

### Community 0 - "skill-registry.mts"
Cohesion: 0.09
Nodes (35): acquire(), cleanup(), codeOf(), Created, digest(), fromBase64(), Journal, json() (+27 more)

### Community 1 - "mcp.mts"
Cohesion: 0.04
Nodes (98): absentWithLegacy(), ACCESS_HOME_LABELS, ACCESS_PATH, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, AccessResult, AccessWrite (+90 more)

### Community 2 - "review-bench.test.mts"
Cohesion: 0.06
Nodes (33): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+25 more)

### Community 3 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.03
Nodes (60): Add Skill, Consequences, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References (+52 more)

### Community 4 - "token-report.mts"
Cohesion: 0.08
Nodes (61): AVAILABILITY, basisText(), change(), cleanDimension(), CleanFlowPhase, CleanFlowPitch, CleanFlows, CleanRecord (+53 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (76): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+68 more)

### Community 6 - "orca-dispatch.mts"
Cohesion: 0.06
Nodes (62): readRegistry(), homeLabel(), ACCESS_VENDOR, AccessPass, blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport() (+54 more)

### Community 7 - "token-consumption.mts"
Cohesion: 0.05
Nodes (86): LockOptions, activeContext, addNumber(), applyDimensions(), applyFlows(), applyRecord(), applyToRow(), applyToSnapshot() (+78 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.07
Nodes (53): bodyHashOf(), archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf(), CompactionContext, createPitchArchive() (+45 more)

### Community 10 - "main"
Cohesion: 0.13
Nodes (52): isBundleSetup(), hasRawHook(), hooksDir(), context(), main(), absolute(), checkAgent(), checkCavemanState() (+44 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.07
Nodes (45): emptyCallout(), inert, inertProse(), allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus() (+37 more)

### Community 12 - ".project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md"
Cohesion: 0.05
Nodes (38): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Decision, Decision: workflow checks treat the checked project as data (+30 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.09
Nodes (30): Built, DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), HARD_REFUSALS, LEGACY, LegacyFile (+22 more)

### Community 14 - "mcp-registry.mts"
Cohesion: 0.06
Nodes (60): argumentsBlock(), cleanText(), CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, describeForm(), Doc (+52 more)

### Community 15 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.06
Nodes (33): Consistency, Control & Freedom, Efficiency, Error Handling, H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom (+25 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "token-tool.mts"
Cohesion: 0.07
Nodes (65): assertCcusageArgv(), breakdowns(), buildCcusageArgs(), bundleFile(), ccusageEnv(), checkDestination(), codexModels(), Count (+57 more)

### Community 18 - "Context Management"
Cohesion: 0.07
Nodes (29): 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority, Context Loading Protocol (+21 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (30): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+22 more)

### Community 20 - "FsDeps"
Cohesion: 0.03
Nodes (58): project(), tmpdir(), Guards and Fixes, Fake, fixture(), tmpdir(), withCli(), write() (+50 more)

### Community 21 - ".cursor/agents/architect.md"
Cohesion: 0.25
Nodes (7): Architecture Decision Records (ADRs), Backend Patterns, Common Patterns, Data Patterns, Frontend Patterns, Red Flags, Your Role

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.04
Nodes (45): valid(), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above), 2026-10-08 — stale `.state-stage` blocks --apply, Acknowledged → log.md, Acknowledged → log.md / followups (+37 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.08
Nodes (54): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+46 more)

### Community 24 - "token-usage-report.mts"
Cohesion: 0.08
Nodes (42): archifyCommands(), formatTokens(), usd(), Cost, MESSAGES, RunOptions, UsageRow, Vendor (+34 more)

### Community 25 - ".project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md"
Cohesion: 0.05
Nodes (40): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+32 more)

### Community 26 - "graphify.mts"
Cohesion: 0.06
Nodes (40): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+32 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 29 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 30 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.04
Nodes (57): Consequences, Context, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Consequences, Decision, Decision: how `/state` builds its snapshot and themed HTML report (+49 more)

### Community 31 - "validUsage"
Cohesion: 0.26
Nodes (23): count(), date(), keysAre(), normalizeEvent(), object(), scopeKey(), storedName(), storedPitch() (+15 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.13
Nodes (28): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+20 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (23): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+15 more)

### Community 35 - "mcp-json-entry.test.mts"
Cohesion: 0.09
Nodes (26): directory(), JsonAddResult, NEW_FILE_MODE, ADDED, base, CURSOR, CURSOR_USER, duringWrite() (+18 more)

### Community 36 - "mcp.test.mts"
Cohesion: 0.05
Nodes (31): AccessFileData, CheckReportPrinted, ConnectReport, base, ConnectRun, mcpToon(), noChild(), VENDOR_BY_COMMAND (+23 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-state.mts"
Cohesion: 0.05
Nodes (72): nativeAt(), scenario(), activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent() (+64 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.09
Nodes (31): ADMIT_BUDGET_MS, admitDiff(), AdmitOptions, AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder (+23 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (34): buildSnapshot(), byteLength(), checkUsedAgainstSnapshot(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot (+26 more)

### Community 41 - "project-state.mts"
Cohesion: 0.12
Nodes (29): ensureParents(), BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS (+21 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.12
Nodes (23): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+15 more)

### Community 43 - "workflow-capture.mts"
Cohesion: 0.07
Nodes (45): resolvePhaseContext(), Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent (+37 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "session-ledger.mts"
Cohesion: 0.18
Nodes (23): appendLedgerRow(), code(), exact(), isVendor(), lastContext(), LEDGER_FILE, LEDGER_MAX_BYTES, LedgerEvent (+15 more)

### Community 46 - "archify-draft.test.mts"
Cohesion: 0.11
Nodes (27): ARCHIFY_BIN, ArchifyDraftError, archifyInstalled(), ChainLink, codeOf(), count(), countBy(), createExclusive() (+19 more)

### Community 47 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.05
Nodes (32): Evidence, How to apply, Pattern: when a doc says "same as before", test every member of the set, Summary, Pattern: a golden dataset case counts only when a named test passes — and a skip is not a pass, Related, Summary, The Pattern (+24 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.05
Nodes (58): How to improve this flow, ccusage report (pitch 12, Track A), Legacy collector, Token Consumption, buildInstall(), clean(), codexArgs(), compare() (+50 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (93): applyInstall(), McpDataRefusal, refuse(), RemoveCode, RemoveStatus, APPLY_FIX_LINES, ApplyOptions, ApplyRefusalCode (+85 more)

### Community 50 - "Source-review supplement: unified-toon-config"
Cohesion: 0.11
Nodes (23): ConfigMigration, boundedInteger(), errorCode(), inspectPath(), policyFromConfig(), readBoundedFile(), readPolicy(), validatePolicy() (+15 more)

### Community 51 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 52 - "/impact — Impact Analysis"
Cohesion: 0.06
Nodes (29): impact, 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate (+21 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.09
Nodes (25): CASE_STATUS, CaseSpec, Context, Criterion, Dataset, deps, Evidence, Files (+17 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.05
Nodes (72): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+64 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (73): Agg, Availability, Bounds, cells(), child(), cmp(), count(), entries() (+65 more)

### Community 56 - "mcp-json-entry.mts"
Cohesion: 0.23
Nodes (21): addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonRemoveResult, locate() (+13 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.08
Nodes (64): agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare(), complete() (+56 more)

### Community 58 - "workflow-metrics-state.test.mts"
Cohesion: 0.08
Nodes (33): usageState(), blankState(), migrateV1Text(), name(), SCHEMA_VERSION, apply(), at(), capture() (+25 more)

### Community 59 - "spawnSync"
Cohesion: 0.08
Nodes (34): fixture(), run(), flags, repo, script, testDeps, tmpdir(), ADD_SKILL (+26 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.07
Nodes (29): mode(), Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence, Compaction record: orca-vendor-foundation (+21 more)

### Community 62 - "mcp-remove.mts"
Cohesion: 0.09
Nodes (37): JsonRemoveTarget, RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused() (+29 more)

### Community 63 - "semver-range.mts"
Cohesion: 0.06
Nodes (48): bump(), Comparator, compareVersions(), desugar(), holds(), isDigit(), isPlain(), low() (+40 more)

### Community 64 - "Compaction record: state-quoted-fonts"
Cohesion: 0.17
Nodes (12): Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+4 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "Pattern: git run against a worker's tree executes worker code unless every command is guarded"
Cohesion: 0.08
Nodes (21): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Fix and rule, How it was missed (+13 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.13
Nodes (15): Always, Cascade Pipeline, Conditional Phases, Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy (+7 more)

### Community 69 - "orca-run.test.mts"
Cohesion: 0.09
Nodes (22): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, git(), Harness (+14 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.08
Nodes (38): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+30 more)

### Community 71 - "config.test.mts"
Cohesion: 0.06
Nodes (31): errorCodes, MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE, MCP_SERVER_ID, MCP_SOURCE, MCP_TRANSPORTS (+23 more)

### Community 72 - "facts-gather.mts"
Cohesion: 0.04
Nodes (49): Depth, Facts, INERT, Limits, REPORT_DIRECTORY, STATUSES, api, archify (+41 more)

### Community 73 - "orca-eval-grader.test.mts"
Cohesion: 0.06
Nodes (39): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+31 more)

### Community 74 - ".project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md"
Cohesion: 0.04
Nodes (50): _comment, $schema, Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Alternatives rejected (+42 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.06
Nodes (31): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+23 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - "node.mts"
Cohesion: 0.06
Nodes (25): boundedClose(), cleanupError(), closedChildren, nodeNet, ownedChildren, pendingChildPids(), posixGroupIsRunning(), ProcessGroupInspection (+17 more)

### Community 78 - "skill-vendors.mts"
Cohesion: 0.13
Nodes (19): Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults, defaultsJson, discoverVendors() (+11 more)

### Community 79 - "Source-review supplement: token-attribution"
Cohesion: 0.17
Nodes (16): leafCount(), leastRecentPitch(), resolveFlow(), routedTo(), From token-attribution (2026-10-19), Audit history, Build notes, Deviations (+8 more)

### Community 80 - "graphify.test.mts"
Cohesion: 0.11
Nodes (17): overlayWorkflow(), RAW_HOOK_END, RAW_HOOK_START, BASE_GRAPH, cleanTree(), decisionTree(), deps, entry() (+9 more)

### Community 81 - "token-tool.test.mts"
Cohesion: 0.08
Nodes (24): CONFIG_PATH, encodeClaudeProjectPath(), MAX_OUTPUT_BYTES, OTHER_MODEL, archifyBin, base, claudeFor(), field() (+16 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.06
Nodes (57): ORCA_TIMEOUT_MARGIN_MS, access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal(), assigned(), attemptOf() (+49 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "project-state.test.mts"
Cohesion: 0.12
Nodes (23): capabilityMutant(), mutant(), MAX_SCAN_DEPTH, MAX_SCAN_ENTRIES, accessSync(), addFile(), assertState(), bundle (+15 more)

### Community 85 - "createFactsGather"
Cohesion: 0.12
Nodes (34): Failure modes, How it is run here, Ownership and reset, Pages (pitch `11-state-multi-page`), Pinned Archify, Related, Run it, State report (+26 more)

### Community 86 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 87 - "installed-upgrade.test.mts"
Cohesion: 0.17
Nodes (19): `connect` (09b track B2), SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags (+11 more)

### Community 88 - "Exit criteria per scope (machine-checkable)"
Cohesion: 0.15
Nodes (12): Exit criteria per scope (machine-checkable), Living-spec deviations log, Parallel dispatch plan, Plan: 12-ccusage-token-tracking — Track A (add ccusage beside the old collector), Risks (inherited from pitch rabbit holes and critique), S1 — Pinned install + ignore rule + doctor, S2 — Spike, S3 — Hardened runner + parser (+4 more)

### Community 89 - "mcp.md"
Cohesion: 0.10
Nodes (15): Manage MCP, Adopt and remove (sync), Connect, Guardrails, Install from the official registry, Manage MCP, See, When to use (+7 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (33): MAX_LEDGER_BYTES, CONFIG_FILE, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf() (+25 more)

### Community 92 - ".project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md"
Cohesion: 0.07
Nodes (24): Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits, Summary, Issue: "not in the Git listing" does not mean "untracked" (+16 more)

### Community 93 - "skill-vendors.test.mts"
Cohesion: 0.10
Nodes (17): BUNDLE, captureDeps(), { context, readRegistry }, __dirname, { discoverVendors, externalSkillReport, cursorMirrors }, fixture(), git(), MirrorReport (+9 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.07
Nodes (38): bunProbe, CaptureGroup, captureMiswirings, captureSettings(), captureWiring(), Check, checks(), contractCheck() (+30 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.10
Nodes (20): Acknowledged (log.md), Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch) (+12 more)

### Community 96 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 97 - "RuntimeDeps"
Cohesion: 0.04
Nodes (53): BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, resolveClaudeEntry(), __dirname, memoryDeps() (+45 more)

### Community 98 - "config.mts"
Cohesion: 0.06
Nodes (56): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultOrca(), engineValidators, errorCode(), expectBoolean(), expectInteger() (+48 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.07
Nodes (43): accountFiles(), checkEntry(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS, FileAccount (+35 more)

### Community 100 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 101 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 102 - "upgrade.test.mts"
Cohesion: 0.18
Nodes (15): assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig(), nodeExecutable, oldProject() (+7 more)

### Community 103 - ".claude/agents/planner.md"
Cohesion: 0.07
Nodes (24): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Red Flags to Check (+16 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.07
Nodes (24): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+16 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "flow-report.mts"
Cohesion: 0.10
Nodes (41): Format, ownsFormat(), renderFormats(), applyReport(), Chain, Collected, collectSources(), failure() (+33 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.10
Nodes (44): Assignment, DispatchOptions, dispatchWithRetries(), report(), bad(), checkCatalog(), CliError, collectInput() (+36 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - "Issue: a missing tracked file is not an undeleted deletion"
Cohesion: 0.10
Nodes (20): Issue: a missing tracked file is not an undeleted deletion, Prevention, Root Cause, Solution, Summary, Symptoms, Issue: a live evidence consumer outlived its retired pitch path, Prevention (+12 more)

### Community 111 - "mcp-vendors.mts"
Cohesion: 0.04
Nodes (82): runCli(), advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig, CodexProbeEntry (+74 more)

### Community 112 - "index.md"
Cohesion: 0.03
Nodes (85): Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), No-gos that held, Owner decisions at the plan gate, Summary, Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives (+77 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (50): projectNames(), DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveOutcomeRefs(), deriveRefs(), DeriveResult (+42 more)

### Community 114 - "orca-launch-gate.test.mts"
Cohesion: 0.12
Nodes (16): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+8 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+3 more)

### Community 116 - "orca-policy.test.mts"
Cohesion: 0.11
Nodes (15): MAX_POLICY_BYTES, POLICY_FILE, Coord, EXAMPLE, fs(), Mem, MemNode, nodeDeps (+7 more)

### Community 117 - "Pattern: Allow-list untrusted labels at ingest, and again at the place they are rendered"
Cohesion: 0.04
Nodes (63): Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary, Consequences, Decision, Decision: how token metrics record and report vendor, model, agent, effort and skill, References (+55 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "legacy-upgrade.mts"
Cohesion: 0.09
Nodes (46): readProjectBytes(), readProjectText(), RecordMeta, destinationPath(), destinationRefusal(), LedgerFileV2, LedgerSectionV2, apply() (+38 more)

### Community 121 - "Compaction record: readme-split"
Cohesion: 0.12
Nodes (14): Audit evidence and exclusions, Checker limits and review provenance, Documentation ownership, Source-review supplement: readme-split, Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+6 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.18
Nodes (11): Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit, Section 3: SHIPPED.md#no-gos-and-documentation, Section 4: SHIPPED.md#knowledge-and-remaining-work, Section 5: SHIPPED.md#delivery, Section 6: pitch.md#no-gos (+3 more)

### Community 125 - "Status"
Cohesion: 0.25
Nodes (7): Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 126 - "/setup — Project Setup & Context Generation"
Cohesion: 0.10
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.06
Nodes (63): authorizedPathsOverlap(), canonical(), ClaimResult, COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger(), acquireIntegration(), acquireLock() (+55 more)

### Community 128 - "Audit cycle 1 — 12-ccusage-token-tracking (Track A)"
Cohesion: 0.29
Nodes (6): Audit cycle 1 — 12-ccusage-token-tracking (Track A), code-reviewer, cross-pitch-conflict-checker, Findings, security-reviewer, test-coverage-checker

### Community 129 - "types.mts"
Cohesion: 0.05
Nodes (57): Call, Entry, fakeHost(), testDeps, discover(), FULL_ROOTS, launch, main() (+49 more)

### Community 130 - "Testing Rules"
Cohesion: 0.18
Nodes (11): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention, Testing Checklist for New Features, Testing Rules (+3 more)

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

### Community 135 - "loadConfig"
Cohesion: 0.16
Nodes (28): assertPinned(), buildModel(), ensureDirectory(), entry(), errorCode(), ignoreLine(), inspectExisting(), isRecord() (+20 more)

### Community 136 - "README.md"
Cohesion: 0.03
Nodes (52): Bundle Sync, Design notes, Managed-write safety and interrupted compaction, Set up, MCP servers: which vendor can reach what, One source, every vendor, What you get, Bundle-only checks (+44 more)

### Community 137 - "config-migrate.test.mts"
Cohesion: 0.09
Nodes (14): BACKUP_DIR, STATE_FILE, after(), deps, LEGACY, MCP_TOON, POLICY, project() (+6 more)

### Community 138 - "fail"
Cohesion: 0.26
Nodes (11): fail(), parseCells(), parseData(), parseScalar(), Reader, readHeader(), readKey(), readQuoted() (+3 more)

### Community 139 - "toon-data.mts"
Cohesion: 0.14
Nodes (24): toon(), DATA_GRAMMAR_VERSION, DATA_HEADER, DataError, dataErrorCodes, DataProblem, encodeArray(), encodeData() (+16 more)

### Community 140 - "data-file.mts"
Cohesion: 0.17
Nodes (25): What to do, candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult (+17 more)

### Community 141 - "token-consumption.ts"
Cohesion: 0.15
Nodes (18): hook(), recordCapture(), recordCompletion(), recordSkillUse(), subscribe(), tokenConsumptionV1(), tokenConsumptionV2(), V1BusEvent (+10 more)

### Community 142 - "Issue: a subagent's audit report contained numbers and names the code and the test run contradicted"
Cohesion: 0.05
Nodes (43): Contracts, Data grammar 1.0, Decision: TOON data grammar 1.0 for workflow-only data files, Why a second grammar, Decision: workflow data files use their own TOON grammar, separate from the configuration parser, Context, Decision, Decision: one `ai-workflow.toon`, schemaVersion 2, Orca nested under `integrations.orca` (+35 more)

### Community 143 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.07
Nodes (32): `check`: probes, CLI, grader and live-smoke status, Dispatch core (opt-in, library only), Explicit runtime inspection, Inspect without execution, `integrations.orca` in `ai-workflow.toon` (schemaVersion 3), MCP routing, OpenCode agent id, request ids and releasing workers (+24 more)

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

### Community 149 - "skill-sync.mts"
Cohesion: 0.10
Nodes (22): CONFIG_NAMES, { context, digest, json, snapshot, readRegistry, transact, resolveFile }, defaultDeps(), discoverFormatter(), { discoverVendors, adapters }, formatFiles(), FormatResult, Formatter (+14 more)

### Community 150 - "facts-deploy.mts"
Cohesion: 0.12
Nodes (23): DEPLOY_LIMITS, DeployFacts, DeployFs, deployPage(), DeployPlatform, DeployService, fit(), imageName() (+15 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "Source-review supplement: orca-role-pools"
Cohesion: 0.10
Nodes (22): convertV2(), unsupportedVersion(), ModelEntry, Why, Critique findings, Follow-ups and historical limits, Historical contradictions, Incidents (+14 more)

### Community 155 - "test-helpers.mts"
Cohesion: 0.03
Nodes (106): blocked(), blockedText(), deps, fixture(), run(), PHASES, repo, script (+98 more)

### Community 156 - "orca-reconcile.test.mts"
Cohesion: 0.11
Nodes (14): outcome(), CheckSpec, CATALOG, complete(), deps, ENV, Fixture, git() (+6 more)

### Community 157 - "Shipped: consolidation-schemas"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2a.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2a consolidation-schemas, Scope reconciliation (+2 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "facts-project.mts"
Cohesion: 0.11
Nodes (42): Project depth (pitch `state-project-depth`), Fact, Status, createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces() (+34 more)

### Community 160 - "consolidation-migrate.mts"
Cohesion: 0.07
Nodes (48): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES (+40 more)

### Community 161 - "skill-source.mts"
Cohesion: 0.13
Nodes (23): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+15 more)

### Community 162 - "Shipped: installed-sync"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2d.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2d installed-sync, Scope reconciliation (+2 more)

### Community 163 - "orca-apply.mts"
Cohesion: 0.10
Nodes (32): AdmittedEntry, AdmittedWorker, applyAdmitted(), ApplyOptions, ApplyResult, Ctx, entryPaths(), ENV_ALLOWLIST (+24 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "Plan: 11-state-multi-page (Track A)"
Cohesion: 0.12
Nodes (15): Exit criteria per scope (machine-checkable, ≥1 per scope), Later tracks (own plans, after Track A ships), Living-spec deviations log, Page set and file names (all in `.project/reports/`), Parallel dispatch plan, Plan: 11-state-multi-page (Track A), Risks (inherited from pitch rabbit holes), S0 — Spike: Archify multi-page navigation (+7 more)

### Community 167 - "createNodeDeps"
Cohesion: 0.05
Nodes (46): defaultDeps(), anchorsOf(), BrokenLink, checkLinks(), collect(), defaultDeps(), LinkReport, linksOf() (+38 more)

### Community 168 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 169 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 170 - "opencode-plugin.test.mts"
Cohesion: 0.11
Nodes (12): Event, here, PluginRun, pluginUrl, snapshot(), snapshotOf(), testDeps, ToolHook (+4 more)

### Community 171 - "Phase 2: Build"
Cohesion: 0.12
Nodes (17): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Optional Orca coordination, Output (+9 more)

### Community 172 - "add-skill.mts"
Cohesion: 0.11
Nodes (23): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+15 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "Pattern: local eval data must be gitignored alongside the dataset specs"
Cohesion: 0.03
Nodes (66): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship` (+58 more)

### Community 176 - "connected-memory-consolidation"
Cohesion: 0.11
Nodes (12): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts (+4 more)

### Community 177 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 178 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.05
Nodes (44): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References (+36 more)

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
Cohesion: 0.13
Nodes (11): Dependency Security, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules, After Approved Remediation, Dependency Security (+3 more)

### Community 183 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 184 - "orca-preflight.mts"
Cohesion: 0.03
Nodes (89): Probe child process policy, refusal(), BriefResult, CONTROL, defaultDeps(), Env, InstalledAgentsOptions, Json (+81 more)

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 186 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 187 - "claude"
Cohesion: 0.22
Nodes (10): claude(), Fix table, Automatic start (every workflow phase), Codex startup and coordinator preparation, Contract check, Policy contract (legacy `.project/orchestration.json`), Surviving Orca updates, page() (+2 more)

### Community 188 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 190 - "Source-review supplement: state-deep-evidence"
Cohesion: 0.13
Nodes (15): Audit and owner decisions, Audit chronology, Build log highlights, Critique rulings, Design decisions, Historical contradictions, Knowledge and followups, Limits and open items (+7 more)

### Community 191 - "token-report.test.mts"
Cohesion: 0.13
Nodes (11): Dimensions, Flows, Snapshot, main(), here, Loose, Nested, SnapshotParts (+3 more)

### Community 192 - "Shipped: 12-ccusage-token-tracking, Track A"
Cohesion: 0.22
Nodes (8): Audit, Doc updates, Followups generated, No-gos honored, Rabbit holes, Scopes, Shipped: 12-ccusage-token-tracking, Track A, Verification

### Community 193 - "AGENTS.md"
Cohesion: 0.14
Nodes (13): AGENTS.md, Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics (+5 more)

### Community 194 - ".claude/skills/resume/SKILL.md"
Cohesion: 0.20
Nodes (5): resume, /resume — Resume a Pitch, Steps, /resume — Resume a Pitch, Steps

### Community 195 - "orca-start-hook.mts"
Cohesion: 0.39
Nodes (6): blockedLine(), main(), object(), ObjectValue, COMMAND_PHASES, phaseOfCommand()

### Community 196 - "makeSync"
Cohesion: 0.16
Nodes (35): argValue(), codeOf(), commandFailure(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath(), caseRenamePaths() (+27 more)

### Community 197 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.12
Nodes (16): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+8 more)

### Community 200 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 201 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 202 - "usableShape"
Cohesion: 0.35
Nodes (13): hasFields(), isCount(), isCountOrNull(), isObject(), isStoredFlow(), isStoredRecord(), isText(), routingResolves() (+5 more)

### Community 203 - "validate.test.mts"
Cohesion: 0.07
Nodes (27): ADAPTERS, boundaryFindings(), files, root, SKIP, sources, testDeps, tmpdir() (+19 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 206 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 207 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 208 - "bundle-sync.mts"
Cohesion: 0.11
Nodes (19): BaseLookup, classify(), colors, Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES, main() (+11 more)

### Community 209 - "MCP servers: server list and access contract"
Cohesion: 0.12
Nodes (19): ids(), ok(), Access data: `.project/mcp/access.json`, Entry fingerprints, `list --json`, MCP servers: server list and access contract, `migrate` from the 09a registry, Names only (+11 more)

### Community 210 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (12): SqlFile, BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel() (+4 more)

### Community 211 - "/search — Search Project Knowledge"
Cohesion: 0.04
Nodes (41): search, 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default) (+33 more)

### Community 212 - "toon-convert.test.mts"
Cohesion: 0.18
Nodes (15): dataEquals(), Conversion, convertOne(), formatMeasure(), main(), measure, deps, project() (+7 more)

### Community 213 - "Project Kickoff"
Cohesion: 0.15
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 214 - "browser-runtime.test.mts"
Cohesion: 0.12
Nodes (23): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+15 more)

### Community 215 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 216 - "changelog.mts"
Cohesion: 0.24
Nodes (16): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+8 more)

### Community 217 - "knowledge"
Cohesion: 0.09
Nodes (20): Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+12 more)

### Community 219 - "Steps"
Cohesion: 0.06
Nodes (27): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+19 more)

### Community 220 - "legacy-upgrades/instruction-compression.md"
Cohesion: 0.03
Nodes (56): Audit, fix, setup, test-strategy, ui-design, Approval criteria, Confidence-Based Filtering, Hard rules (always apply, no exceptions) (+48 more)

### Community 221 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.15
Nodes (12): Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes, Responsibilities, Summary (+4 more)

### Community 222 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 223 - "Codex Orca coordinator parity: retained source evidence"
Cohesion: 0.20
Nodes (10): Audit method and attribution, Codex Orca coordinator parity: retained source evidence, Coverage and guard lessons, Findings and dispositions, Historical discrepancies and durable drift, Host and bootstrap limits, Knowledge and followups, Per-review evidence limits (+2 more)

### Community 224 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 225 - "Phase 1: Plan"
Cohesion: 0.04
Nodes (40): Plan, 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order) (+32 more)

### Community 226 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 227 - "Phase 5: Cooldown"
Cohesion: 0.14
Nodes (14): 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order), Adaptive frequency (+6 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.13
Nodes (15): Token Consumption Collector, partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record (+7 more)

### Community 229 - "OpenCode + Orca Handoff"
Cohesion: 0.12
Nodes (14): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+6 more)

### Community 230 - "migrate.mts"
Cohesion: 0.36
Nodes (11): addMissingHooks(), FILES, groupScripts(), isRecord(), migrateHooks(), migrateInstanceEntries(), REFERENCES, regular() (+3 more)

### Community 232 - "workspace-report.test.mts"
Cohesion: 0.16
Nodes (15): base, capture(), git(), gitEnv, gitOk(), localReport(), lstatSync(), marker() (+7 more)

### Community 233 - "transcript-usage.mts"
Cohesion: 0.19
Nodes (15): TranscriptRead, admit(), claudeProjects(), count(), field(), isObject(), MessageUsage, parse() (+7 more)

### Community 234 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 235 - "standalone"
Cohesion: 0.25
Nodes (8): standalone(), Process relations in the graph, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives, P1-S4 — Graphify integration, 6. Acceptance scenarios

### Community 236 - "ownedPaths"
Cohesion: 0.22
Nodes (6): checkCollisions(), ownedPaths(), reconcile(), reconcileEntry(), RegistryApi, VendorsApi

### Community 237 - "Source-review supplement: instruction-compression"
Cohesion: 0.12
Nodes (16): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+8 more)

### Community 238 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.03
Nodes (73): Consequences, Context, Decision, Decision: accept reviewed destination drift by binding both versions, Consequences, Decision, Decision: how `/pitch-compress` decides a deletion is safe, References (+65 more)

### Community 239 - "Source-review supplement: agent-model-sweep"
Cohesion: 0.18
Nodes (12): extractAgentProfile(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits, Historical contradictions, Knowledge and lessons, No-gos and resolved rabbit holes (+4 more)

### Community 240 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 241 - "runDirect"
Cohesion: 0.05
Nodes (58): prompt(), evaluateLaunch(), isWorkerContext(), engineRange, Receipt, ACTIVE_DISPATCH, ACTIVE_WORKER, blocked() (+50 more)

### Community 242 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 243 - "workflow-contracts.test.mts"
Cohesion: 0.25
Nodes (7): auditRequirements(), buildRequirements(), { fs, path }, kickoffHeadings(), kickoffSection(), read(), ROOT

### Community 244 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.29
Nodes (7): Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

### Community 245 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 246 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (73): AcceptedGap, assertPlainPath(), buildLedger(), checkDestination(), classify(), CliOptions, codeOf(), commitLedger() (+65 more)

### Community 248 - "Instance-managed skills"
Cohesion: 0.22
Nodes (9): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+1 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.18
Nodes (11): Adaptive confirmation gate, AI-Assisted Development Workflow, Confirmation gate philosophy, Hill chart, Multi-pitch parallel work (first-class), Phase details, Pipeline, Pitch folder layout (+3 more)

### Community 251 - "flow-report.test.mts"
Cohesion: 0.06
Nodes (48): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+40 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.11
Nodes (16): Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix, Compaction record: bundle-sync-marker-fix, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification (+8 more)

### Community 255 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 256 - "Compaction record: ts-runtime-injection"
Cohesion: 0.25
Nodes (8): Compaction record: ts-runtime-injection, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 257 - "Pitch: 11-state-multi-page"
Cohesion: 0.06
Nodes (33): preview(), State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the page drafts, Step 4 — Validate every page, then deliver, Step 5 — Report, What this skill never touches (+25 more)

### Community 258 - "pitch-archive.test.mts"
Cohesion: 0.26
Nodes (14): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), killMidTransaction(), placeLedger() (+6 more)

### Community 259 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 260 - "stuck-uphill-detector.mts"
Cohesion: 0.30
Nodes (13): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+5 more)

### Community 261 - "Done Work"
Cohesion: 0.07
Nodes (30): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+22 more)

### Community 263 - "Workflow usage metrics"
Cohesion: 0.29
Nodes (7): Bounds and failures, Hook-to-event mapping (planned), Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics

### Community 264 - "Pitch Compress"
Cohesion: 0.07
Nodes (27): Pitch Compress, decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script) (+19 more)

### Community 266 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 268 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 269 - "flow-render.mts"
Cohesion: 0.12
Nodes (27): TokenCell, Cellish, checked(), esc(), FILE_NAMES, flatten(), FORMATS, GENERATOR (+19 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.15
Nodes (13): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+5 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.11
Nodes (19): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+11 more)

### Community 274 - "workflow-doctor.mts"
Cohesion: 0.09
Nodes (23): Workflow Doctor, HOOK_EVENTS, HOOK_START, LEGACY_HOOK_EVENTS, expectedVendors(), hasOnlyKeys(), isAccessCheckedAt(), isAccessHomes() (+15 more)

### Community 275 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.12
Nodes (15): Acknowledged items and verification limits, Audit provenance, Implementation and fixture lessons, Source-review supplement: fix-workflow-runner-env, Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+7 more)

### Community 277 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 279 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 280 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 281 - "add-skill.test.mts"
Cohesion: 0.07
Nodes (34): afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, files(), walk(), fixture(), git() (+26 more)

### Community 282 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 283 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 284 - "Pitch: 13-archify-local-reports"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 13-archify-local-reports, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 285 - "Ship pitch"
Cohesion: 0.25
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 286 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 287 - "_followups.md"
Cohesion: 0.04
Nodes (38): shape-lite, Ship pitch, State, Reports, Structure, Fix and rule, Issue: a loop that appends to a string and reads `s[s.length - 1]` is quadratic without any regex, Symptom (+30 more)

### Community 288 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.17
Nodes (12): A1 prerequisite, Audit triage, Historical contradictions, Limits and open items, Measurements, Rollout check, Scope and contract, Shaping origin and part B (+4 more)

### Community 290 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 292 - "Portable skill installation: retained source history"
Cohesion: 0.13
Nodes (13): Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use, Audit findings and confidence, Delivered behavior and ownership (+5 more)

### Community 294 - "Eval Harness"
Cohesion: 0.18
Nodes (11): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+3 more)

### Community 295 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 296 - "Pitch: 12-ccusage-token-tracking"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 12-ccusage-token-tracking, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 304 - "token-consumption.test.mts"
Cohesion: 0.06
Nodes (30): CollectorInput, CompletionRecord, Routing, SNAPSHOT_REVISION, adapterDeps(), BLOCKS, Claude, CLI (+22 more)

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 308 - "4. Design recommendations"
Cohesion: 0.18
Nodes (11): docs(), missingSkillIgnoreRules(), Prevention, From the fix-mcp-data-gitignore audit (2026-12-09), 4.1 Process connections (capability 1), 4.2 Where consolidation lives (capability 2), 4.3 Destinations and single ownership (capability 2), 4.4 Selective retention (capability 3) (+3 more)

### Community 309 - "Internationalization (i18n) Rules"
Cohesion: 0.20
Nodes (10): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+2 more)

### Community 310 - "consolidation"
Cohesion: 0.25
Nodes (8): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), P2d-S2 — `bundle-sync` next steps and doctor, P2d-S3 — Installed-project upgrade fixture (end to end)

### Community 311 - ".claude/agents/i18n-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 312 - ".claude/agents/architect.md"
Cohesion: 0.20
Nodes (7): Architecture Decision Records (ADRs), Current Architecture, Key Design Decisions, Project-Specific Architecture (Example), Red Flags, Scalability Plan, Your Role

### Community 317 - ".claude/skills/cooldown/SKILL.md"
Cohesion: 0.11
Nodes (13): Cooldown, Activities (in order), Cooldown, Output, Per-item approval, Transition, When to use, Activities (in order) (+5 more)

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 319 - "Shipped: connected-process-graph"
Cohesion: 0.18
Nodes (11): Approval and closure, Approval receipt (p1.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P1 connected-process-graph, Scope reconciliation (+3 more)

### Community 320 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 321 - "StatLike"
Cohesion: 0.29
Nodes (7): Existing, Prior, Pinned, PinnedDirectory, Location, Location, StatLike

### Community 323 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 325 - "Exit criteria per scope (machine-checkable)"
Cohesion: 0.17
Nodes (11): Exit criteria per scope (machine-checkable), Parallel dispatch plan, Plan: 13-archify-local-reports — Track A (shared Archify draft module + workflow-usage page), Risks (inherited from pitch rabbit holes and critique), S0 — Spike, S1 — Shared Archify draft module, S2 — token report onto the module, S3 — /state onto the module (+3 more)

### Community 326 - "Pattern: a source scanner fails closed on whatever it cannot read"
Cohesion: 0.08
Nodes (21): Consequences, Decision, Decision: how the runtime boundary is validated, Fix and rule, Issue: a name check built on word boundaries and a length cut let credential-shaped names through, Symptom, Pattern: resolve a caller-supplied limits object once, into a plain snapshot, before any cap is checked, Related (+13 more)

### Community 327 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 329 - "Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit"
Cohesion: 0.25
Nodes (8): Exemptions, Failure mode this prevents, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists

### Community 330 - "skill-compress-guard.test.mts"
Cohesion: 0.11
Nodes (16): Browser runtime, Bundle default skills, Caveman mode, Compress guard, Coverage: every skill and every agent, Existing projects (upgrading from an older bundle version), Token-usage attribution, Verification (+8 more)

### Community 332 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 333 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Follow-ups and limits, Historical contradictions, Knowledge and lessons, Live harness and matrix, Review rounds, Source-review supplement: state-ai-authoring, Standing constraints (+1 more)

### Community 334 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 338 - "validateReport"
Cohesion: 0.36
Nodes (8): criteriaOf(), fixture(), problemsAfter(), sha(), validateReport(), vectorSha(), dataset(), Audit and verification history

### Community 339 - "Source-review supplement: workflow-usage-metrics"
Cohesion: 0.33
Nodes (6): Audit triage and provenance, Contract limits (historical), Historical counts, Limitations, Scope and revision, Source-review supplement: workflow-usage-metrics

### Community 343 - "Shape"
Cohesion: 0.25
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 344 - "Status"
Cohesion: 0.25
Nodes (8): Active pitches, /cooldown due now (26 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped), Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 345 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 346 - "Shape Lite"
Cohesion: 0.29
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 347 - ".claude/skills/switch/SKILL.md"
Cohesion: 0.18
Nodes (7): switch, Parallel pitches, Steps, /switch — Switch Pitches, Parallel pitches, Steps, /switch — Switch Pitches

### Community 350 - "orca-start-codex-hook.mts"
Cohesion: 0.48
Nodes (6): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument()

### Community 352 - "skillDirOfPhase"
Cohesion: 0.48
Nodes (7): cursor(), diskFiles(), loadingProblems(), mutate(), orcaBlock(), wrappers(), skillDirOfPhase()

### Community 354 - "Setup Validator"
Cohesion: 0.40
Nodes (5): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks

### Community 355 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 358 - "sync"
Cohesion: 0.27
Nodes (10): Beyond the core pipeline, The pipeline, `install`, Official MCP registry: `find`, `inspect`, `install` (09b track B1), find(), sync(), 09b-manage-mcp — shipped 2026-12-09, How it is safe (+2 more)

### Community 359 - "Review Checklist"
Cohesion: 0.29
Nodes (7): Best Practices (LOW), Code Quality (HIGH), Frontend Framework Patterns (HIGH), Node.js/Backend Patterns (HIGH), Performance (MEDIUM), Review Checklist, Security (CRITICAL)

### Community 360 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 361 - "Testing"
Cohesion: 0.40
Nodes (5): Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options, Testing, Why some tests stay slow

### Community 362 - "Ship pitch"
Cohesion: 0.29
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 364 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 365 - "Architectural Principles"
Cohesion: 0.33
Nodes (6): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles

### Community 366 - "Hill chart: 12-ccusage-token-tracking (Track A)"
Cohesion: 0.40
Nodes (4): Hill chart: 12-ccusage-token-tracking (Track A), Hill positions reference, Positions, Stuck-uphill watch

### Community 369 - "Rule: workflow-only data that agents load starts as TOON"
Cohesion: 0.50
Nodes (4): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold)

### Community 370 - "Architecture Context"
Cohesion: 0.29
Nodes (7): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records

### Community 372 - "Source-review supplement: state-fragment-sanitizer"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Design decisions, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-fragment-sanitizer, Standing constraints (+2 more)

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (31): [1.0.0] - 2026-09-23, [1.2.1] - 2026-09-23, [2.11.1] - 2026-10-08, [2.15.1] - 2026-10-08, [2.17.0] - 2026-10-08, [2.21.0] - 2026-10-09, [2.22.4] - 2026-10-09, [2.30.1] - 2026-10-17 (+23 more)

### Community 374 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 377 - ".claude/skills/checkpoint/SKILL.md"
Cohesion: 0.22
Nodes (5): checkpoint, /checkpoint — Save Pitch Progress, Steps, /checkpoint — Save Pitch Progress, Steps

### Community 378 - "System Design Checklist"
Cohesion: 0.40
Nodes (5): Functional Requirements, Non-Functional Requirements, Operations, System Design Checklist, Technical Design

### Community 382 - ".project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md"
Cohesion: 0.05
Nodes (40): Decision: shared compaction recovery context and trusted directories, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary, Symptoms (+32 more)

### Community 384 - "Pitch compaction: retained delivery and safety history"
Cohesion: 0.29
Nodes (7): Audit failures, fixes and confidence, Build verification and unique lessons, Followups, version and later narrative, Pitch compaction: retained delivery and safety history, Preservation and deletion contract, Scope and eligibility, Shared machinery and generated context

### Community 386 - "createWorkflowPages"
Cohesion: 0.36
Nodes (6): createWorkflowPages(), agents(), incident(), runbookDocs(), DirFs, fit()

### Community 388 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 390 - "Source-review supplement: toon-machine-data"
Cohesion: 0.29
Nodes (7): Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data, What shipped

### Community 391 - "Architectural Principles"
Cohesion: 0.33
Nodes (6): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 435 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 436 - "Shape Lite"
Cohesion: 0.33
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 449 - "/fix — Bug-Fix Entry"
Cohesion: 0.33
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 456 - "Product Context"
Cohesion: 0.33
Nodes (6): Core Capabilities, Product, Product Constraints, Product Context, Product Goal, Users

### Community 462 - "Knowledge Index"
Cohesion: 0.33
Nodes (6): Decisions (40 entries, 40 accepted, 0 superseded, 0 deprecated), Entities (2 entries), Issues (86 entries), Knowledge Index, Patterns (71 entries), Traversal

### Community 463 - "Hill chart: 13-archify-local-reports (Track A)"
Cohesion: 0.40
Nodes (4): Hill chart: 13-archify-local-reports (Track A), Hill positions reference, Positions, Stuck-uphill watch

### Community 465 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 466 - "Portable AI Development Workflow"
Cohesion: 0.33
Nodes (6): Checking a project without running its code, Choose the script runtime, Documentation, Orca mode (multi-agent), Portable AI Development Workflow, Set up

### Community 467 - "rollback"
Cohesion: 0.33
Nodes (5): hasStatMode(), hex(), rollback(), SnapshotError, takeSnapshot()

### Community 468 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 469 - "System Design Checklist"
Cohesion: 0.40
Nodes (5): Functional Requirements, Non-Functional Requirements, Operations, System Design Checklist, Technical Design

### Community 470 - ".cursor/agents/ux-reviewer.md"
Cohesion: 0.40
Nodes (4): Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 471 - "Source-review supplement: independent-rereview-catch-up"
Cohesion: 0.40
Nodes (5): Compaction review detail, Historical inconsistencies, Metrics and state review detail, Reviewer protocol rationale, Source-review supplement: independent-rereview-catch-up

### Community 473 - "Source-review supplement: orca-vendor-orchestration"
Cohesion: 0.40
Nodes (5): Closure and provenance, Configuration and coordination boundaries, Historical feasibility, Source-review supplement: orca-vendor-orchestration, Validation boundaries

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 476 - "Source-review supplement: state-quoted-fonts"
Cohesion: 0.40
Nodes (5): Historical naming, Mutation proof, Review and verification chronology, Scope and problem, Source-review supplement: state-quoted-fonts

### Community 479 - "Common Patterns"
Cohesion: 0.50
Nodes (4): Backend Patterns, Common Patterns, Data Patterns, Frontend Patterns

### Community 480 - "Project-Specific Architecture (Example)"
Cohesion: 0.50
Nodes (4): Current Architecture, Key Design Decisions, Project-Specific Architecture (Example), Scalability Plan

### Community 481 - "outsideCode"
Cohesion: 0.67
Nodes (3): outsideCode(), Symptom, shape-lite followups — 2026-10-07

### Community 483 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 484 - "Workflow variants"
Cohesion: 0.33
Nodes (6): Big-batch feature (full pipeline), Bug fix, Hotfix, Lite shape (small task or user rejection), Small-batch feature (light pipeline, fewer gates), Workflow variants

### Community 485 - "Add Skill"
Cohesion: 0.33
Nodes (6): Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use

### Community 486 - "Shaping evidence: connected-memory-consolidation"
Cohesion: 0.33
Nodes (5): 1. Is the "disconnected files" problem real?, 2. What already works (extend, do not replace), 3. What fails the brief, 5. Migration approach, Shaping evidence: connected-memory-consolidation

### Community 487 - "Source-review supplement: ts-runtime-injection"
Cohesion: 0.33
Nodes (6): Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons

### Community 488 - "/fix — Bug-Fix Entry"
Cohesion: 0.40
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 489 - "Stack Context"
Cohesion: 0.40
Nodes (5): Commands, Environment, Not Applicable, Runtime, Stack Context

### Community 490 - "Hill chart: 11-state-multi-page (Track A)"
Cohesion: 0.40
Nodes (4): Hill chart: 11-state-multi-page (Track A), Hill positions reference, Positions, Stuck-uphill watch

## Knowledge Gaps
- **4247 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4242 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4719 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **134 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `skill-registry.mts`, `mcp.mts`, `review-bench.test.mts`, `Followups`, `orca-dispatch.mts`, `token-consumption.mts`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `config-migrate.mts`, `mcp-registry.mts`, `token-tool.mts`, `FsDeps`, `review-bench.mts`, `token-usage-report.mts`, `graphify.mts`, `workspace-report.mts`, `mcp-json-entry.test.mts`, `mcp.test.mts`, `workflow-metrics-state.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `project-state.mts`, `workflow-capture.mts`, `session-ledger.mts`, `archify-draft.test.mts`, `mcp-install.mts`, `mcp-sync.mts`, `orca-evidence.mts`, `flow-join.mts`, `mcp-json-entry.mts`, `orca-eval-grader.mts`, `workflow-metrics-state.test.mts`, `mcp-remove.mts`, `orca-run.test.mts`, `graphify-relations.mts`, `config.test.mts`, `facts-gather.mts`, `orca-eval-grader.test.mts`, `node.mts`, `skill-vendors.mts`, `graphify.test.mts`, `token-tool.test.mts`, `orca-dispatch.test.mts`, `project-state.test.mts`, `setup-validator.mts`, `skill-vendors.test.mts`, `workflow-doctor.test.mts`, `config.mts`, `flow-report.mts`, `orca-run.mts`, `mcp-vendors.mts`, `index.md`, `outcome-record.mts`, `orca-launch-gate.test.mts`, `orca-policy.test.mts`, `legacy-upgrade.mts`, `orca-ledger.mts`, `types.mts`, `pre-ship-verify.mts`, `config-migrate.test.mts`, `data-file.mts`, `orca-policy.mts`, `skill-sync.mts`, `facts-project.test.mts`, `test-helpers.mts`, `facts-project.mts`, `consolidation-migrate.mts`, `skill-source.mts`, `orca-apply.mts`, `createNodeDeps`, `add-skill.mts`, `orca-preflight.mts`, `orca-start-hook.mts`, `validate.test.mts`, `orca-apply.test.mts`, `bundle-sync.mts`, `toon-convert.test.mts`, `browser-runtime.test.mts`, `changelog.mts`, `Entity: Graphify (knowledge-graph front end)`, `migrate.mts`, `workspace-report.test.mts`, `transcript-usage.mts`, `runDirect`, `pitch-compress.mts`, `flow-report.test.mts`, `Compaction record: ts-runtime-injection`, `stuck-uphill-detector.mts`, `workflow-doctor.mts`, `add-skill.test.mts`, `token-consumption.test.mts`, `skill-compress-guard.test.mts`, `orca-start-codex-hook.mts`?**
  _High betweenness centrality (0.159) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4247 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skill-registry.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.09082125603864734 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `[2.44.0] - 2026-10-22`, `[2.19.1] - 2026-10-08`, `[1.1.0] - 2026-09-23`, `[2.22.1] - 2026-10-09`, `[2.16.0] - 2026-10-08`, `[2.16.2] - 2026-10-08`, `[2.26.0] - 2026-10-16`, `[2.24.0] - 2026-10-16`, `[2.28.0] - 2026-10-16`, `_followups.md`, `[2.40.0] - 2026-10-21`, `[2.41.0] - 2026-10-22`, `[2.47.0] - 2026-10-22`, `[2.54.0] - 2026-11-24`, `[2.62.0] - 2026-11-28`, `[2.31.5] - 2026-10-18`, `[2.64.1] - 2026-11-29`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.8.2] - 2026-09-26`, `[2.8.3] - 2026-09-26`, `[2.4.0] - 2026-09-25`, `[2.32.0] - 2026-10-19`, `[2.8.4] - 2026-09-26`, `[2.71.0] - 2026-12-08`, `[2.72.0] - 2026-12-08`, `[2.31.6] - 2026-10-19`, `[2.18.0] - 2026-10-08`, `[2.0.0] - 2026-09-23`, `[2.13.0] - 2026-10-08`, `[2.19.0] - 2026-10-08`, `[2.8.5] - 2026-09-26`, `[2.20.0] - 2026-10-08`, `[2.20.1] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[2.43.0] - 2026-10-22`, `[2.31.0] - 2026-10-17`, `[2.42.0] - 2026-10-22`, `[2.1.0] - 2026-09-23`, `[1.1.1] - 2026-09-23`, `[2.31.3] - 2026-10-18`, `[2.29.0] - 2026-10-17`, `[2.37.1] - 2026-10-20`, `[2.48.1] - 2026-10-22`, `[2.23.0] - 2026-10-16`, `[2.30.0] - 2026-10-17`, `[2.50.1] - 2026-10-23`, `[2.36.0] - 2026-10-20`, `[2.3.0] - 2026-09-24`, `[2.31.2] - 2026-10-18`, `[2.39.0] - 2026-10-21`, `[2.48.0] - 2026-10-22`, `[2.45.1] - 2026-10-22`, `[2.11.0] - 2026-10-08`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.38.0] - 2026-10-21`, `[1.2.0] - 2026-09-23`, `[2.50.2] - 2026-11-23`, `[2.63.0] - 2026-11-28`, `[2.2.0] - 2026-09-23`, `[2.52.1] - 2026-11-24`, `[2.31.1] - 2026-10-18`, `[2.57.0] - 2026-11-25`, `[2.47.1] - 2026-10-22`, `[2.0.1] - 2026-09-23`, `[2.12.0] - 2026-10-08`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.18.1] - 2026-10-08`, `[2.14.0] - 2026-10-08`, `[2.16.1] - 2026-10-08`, `[2.56.0] - 2026-11-25`, `[2.10.0] - 2026-10-07`, `[2.22.2] - 2026-10-09`, `[2.22.5] - 2026-10-09`, `[2.9.1] - 2026-10-07`, `[2.59.0] - 2026-11-26`, `[2.64.0] - 2026-11-28`, `[2.65.1] - 2026-11-30`, `[2.22.0] - 2026-10-09`, `[2.51.0] - 2026-11-23`, `[2.75.0] - 2026-12-10`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.8.1] - 2026-09-25`, `[2.35.1] - 2026-10-20`, `[2.43.1] - 2026-10-22`, `[2.49.0] - 2026-10-23`, `[2.59.1] - 2026-11-26`, `[2.66.0] - 2026-12-08`, `[2.55.0] - 2026-11-25`, `[2.58.0] - 2026-11-26`, `[2.67.0] - 2026-12-08`, `[2.68.0] - 2026-12-08`, `[2.61.0] - 2026-11-28`, `[2.69.0] - 2026-12-08`, `[2.31.4] - 2026-10-18`, `[2.70.0] - 2026-12-08`, `[2.73.0] - 2026-12-08`, `[2.74.0] - 2026-12-09`, `[2.73.1] - 2026-12-09`, `[2.9.0] - 2026-10-07`, `[2.34.0] - 2026-10-19`, `[2.65.0] - 2026-11-30`, `[2.50.0] - 2026-10-23`, `[2.8.0] - 2026-09-25`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.59.2] - 2026-11-26`, `[2.59.3] - 2026-11-27`, `[2.60.0] - 2026-11-27`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `createNodeDeps()` (e.g. with `readStdin()` and `Build decisions and deviations`) actually correct?**
  _`createNodeDeps()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.0397979797979798 - nodes in this community are weakly interconnected._