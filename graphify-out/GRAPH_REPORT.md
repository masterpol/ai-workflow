# Graph Report - ai-workflow-portable  (2026-12-10)

## Corpus Check
- 840 files · ~956,063 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 9008 nodes · 18235 edges · 476 communities (342 shown, 134 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 929 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e86f9964`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- orca-diff-admit.test.mts
- mcp.mts
- Decision: the MCP server list in `ai-workflow.toon` is the control for every vendor (2.68.0–2.72.0)
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- .project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md
- Followups
- orca-dispatch.mts
- flow-report.test.mts
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- Issue: a subagent's audit report contained numbers and names the code and the test run contradicted
- config-migrate.mts
- mcp-registry.mts
- Nielsen's 10 Usability Heuristics for Evaluation
- Component Architecture Patterns
- token-tool.mts
- .claude/skills/resume/SKILL.md
- Coding Standards
- mcp-remove.mts
- .cursor/agents/architect.md
- State multipage report: retained source detail
- review-bench.mts
- token-usage-report.mts
- Source-review supplement: independent-rereview-catch-up
- graphify.mts
- _followups.md
- Eval Harness Skill
- Eval Harness Skill
- .project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md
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
- orca-eval-grader.test.mts
- facts-sql.mts
- Source-review supplement: unified-toon-config
- /setup — Project Setup & Context Generation
- session-ledger.mts
- config.test.mts
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- mcp-install.mts
- mcp-sync.mts
- archify-draft.test.mts
- .claude/agents/appetite-auditor.md
- FsDeps
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- node.mts
- orca-eval-grader.mts
- workflow-metrics-state.test.mts
- bundle-sync.test.mts
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- skill-defaults.mts
- skill-source.mts
- Knowledge Graph
- Knowledge Graph
- Codex Orca coordinator parity: retained source evidence
- Model Routing Strategy
- orca-run.test.mts
- graphify-relations.mts
- orca-reconcile.mts
- facts-gather.mts
- token-tool.test.mts
- state-star-map.mts
- /sync — Sync Tasks with Notion
- Security Reviewer
- orca-assign.mts
- Source-review supplement: workflow-usage-capture
- Source-review supplement: test-execution-performance
- facts-gather.test.mts
- skill-vendors.test.mts
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- semver-range.mts
- createFactsGather
- .project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md
- orca-start-codex-hook.mts
- test-helpers.mts
- skill-registry.mts
- PitchCompressApi
- setup-validator.mts
- Pattern: local eval data must be gitignored alongside the dataset specs
- Compaction record: state-quoted-fonts
- workflow-doctor.test.mts
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- Source-review supplement: token-time-report
- mcp.test.mts
- config.mts
- ledger-schema.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- upgrade.test.mts
- .claude/agents/planner.md
- Refactor & Dead Code Cleaner
- Steps
- MCP servers: server list and access contract
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- installed-upgrade.test.mts
- mcp-vendors.mts
- project-state.test.mts
- outcome-record.mts
- orca-launch-gate.test.mts
- Harness Integration Guide
- Source-review supplement: instruction-compression
- index.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- convertV2
- detectProjectState
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- browser-runtime.mts
- Compaction record: bundle-sync-marker-fix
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
- Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine
- /impact — Impact Analysis
- toon-data.mts
- data-file.mts
- spawnSync
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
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
- pitch-archive.test.mts
- /setup — Project Setup & Context Generation
- /test-strategy — Smart Testing
- migrate.mts
- Bug: [Short Description]
- facts-project.mts
- consolidation-migrate.mts
- skill-defaults.test.mts
- stuck-uphill-detector.mts
- RuntimeDeps
- Issue: Title
- Pattern: Title
- Hill chart: 11-state-multi-page (Track A)
- .claude/agents/cross-pitch-conflict-checker.md
- .claude/skills/add-skill/SKILL.md
- createNodeDeps
- .claude/agents/code-reviewer.md
- Phase 2: Build
- skill-sync.mts
- Issue: Title
- Pattern: Title
- orca-launch-gate.mts
- Source-review supplement: state-ai-authoring
- .claude/agents/eval-regression-projector.md
- .claude/agents/skeptic.md
- Decision Title
- facts-ci.mts
- Steps
- .claude/skills/dependency-security/SKILL.md
- Architectural Principles
- /search — Search Project Knowledge
- Compaction record: workflow-usage-metrics
- .project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md
- facts-sql.test.mts
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- ownedPaths
- Build Error Resolver
- AGENTS.md
- project-state.mts
- legacy-upgrade.mts
- makeSync
- skill-compress-guard.test.mts
- Decision Title
- Activities (in order)
- docs-links.mts
- Lossless projection in replace-style upserts
- sync
- validate.test.mts
- orca-apply.test.mts
- .claude/agents/eval-runner.md
- Project Kickoff
- standalone
- Project state report: retained source detail
- types.mts
- Entity: Graphify (knowledge-graph front end)
- Testing Rules
- consolidation
- connected-memory-consolidation
- Project Kickoff
- Source-review supplement: fix-orca-dispatch-resume-gate
- orca-evidence.test.mts
- runDirect
- extractInvocationArg
- Steps
- bundle-sync.mts
- OpenCode + Orca Handoff
- Plan: 11-state-multi-page (Track A)
- Architectural Boundaries
- Pitch Compress
- Compaction record: orca-vendor-dispatch
- .claude/agents/cross-pitch-projector.md
- .claude/agents/i18n-checker.md
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- workflow-contracts.test.mts
- Source-review supplement: fix-instruction-conflicts
- .claude/skills/eval-harness/SKILL.md
- Portable skill defaults: retained design and verification
- Status
- workflow-capture.ts
- Compaction record: fix-workflow-runner-env
- Phase 5: Cooldown
- Build Error Resolver
- .project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md
- Status
- .claude/skills/workflow-doctor/SKILL.md
- ADR-NNNN: [Decision Title]
- capture
- .claude/skills/critique/SKILL.md
- changelog.mts
- Phase 1: Plan
- workflow-capture.mts
- pitch-compress.mts
- .claude/skills/switch/SKILL.md
- [1.1.0] - 2026-09-23
- AI-Assisted Development Workflow
- metrics-lock.test.mts
- Runs
- Pitch: connected-memory-consolidation
- orca-preflight.mts
- /fix — Bug-Fix Entry
- flow-render.mts
- Eval Harness
- PitchArchiveApi
- Shape
- orca-vendors.md
- Done Work
- Live runs: state-ai-authoring
- 4. Design recommendations
- facts-pages.test.mts
- project/records/shipped/_template.md
- Eval Workflow
- [2.16.0] - 2026-10-08
- Eval Workflow
- flow-report.mts
- Plan: connected-memory-consolidation
- [2.16.2] - 2026-10-08
- SETUP — Portable AI Development Workflow
- [2.26.0] - 2026-10-16
- Feature: [Feature Name]
- Context Management
- [2.24.0] - 2026-10-16
- Internationalization (i18n) Rules
- Source-review supplement: runner-aware-runtime-boundary-validator
- Grader Types
- Integration Patterns
- Pitch Compress
- Grader Types
- Integration Patterns
- orca-start.test.mts
- .claude/skills/changelog/SKILL.md
- Ship pitch
- README.md
- Shape
- .claude/agents/knowledge-historian.md
- Source-review supplement: token-attribution
- Critique
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- [2.47.0] - 2026-10-22
- Source-review supplement: path-safety-hardening
- Metrics report dimensions: retained source detail
- Audit cycles 1–2 — 11-state-multi-page (Track A)
- Compaction record: readme-split
- Pitch: workflow-v3-rollout
- [2.35.0] - 2026-10-20
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- Compaction record: orca-vendor-reconcile
- Rollout readiness: workflow-v3-rollout
- Shipped: connected-process-graph
- Compaction record: ts-runtime-injection
- AGENTS.md
- Critique
- Shipped: consolidation-schemas
- Shipped: installed-sync
- Ship pitch
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- orca-start.mts
- [2.37.0] - 2026-10-20
- Architecture Context
- Collector robustness: retained implementation history
- Shipped: legacy-upgrade
- .claude/agents/test-coverage-checker.md
- Pitch compaction: retained delivery and safety history
- Pitch: {slug}
- Shape Lite
- [2.8.2] - 2026-09-26
- Compaction record: orca-vendor-reconcile-integration
- Portable skill installation: retained source history
- .claude/skills/setup-validator/SKILL.md
- Workflow usage metrics
- Instance-managed skills
- report
- .project/context/README.md
- Shape Lite
- Closing criteria requiring an owner decision
- resolveMode
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Ship knowledge extraction and incident triage
- [2.30.1] - 2026-10-17
- [2.32.0] - 2026-10-19
- Shipped: connected-memory-consolidation
- [2.8.4] - 2026-09-26
- Product Context
- Source-review supplement: state-report-redesign
- Knowledge Index
- [2.0.1] - 2026-09-23
- [2.34.0] - 2026-10-19
- [2.71.0] - 2026-12-08
- [2.15.1] - 2026-10-08
- Source-review supplement: shape-lite
- [2.46.0] - 2026-10-22
- [2.11.1] - 2026-10-08
- [2.18.0] - 2026-10-08
- Source-review supplement: ts-runtime-injection
- Source-review supplement: state-fragment-sanitizer
- [2.0.0] - 2026-09-23
- [2.48.0] - 2026-10-22
- Source-review supplement: workflow-usage-metrics
- [2.31.6] - 2026-10-19
- [2.21.0] - 2026-10-09
- [2.36.0] - 2026-10-20
- [2.13.0] - 2026-10-08
- [2.40.0] - 2026-10-21
- Setup Validator
- [2.42.0] - 2026-10-22
- [2.50.3] - 2026-11-23
- [2.8.5] - 2026-09-26
- isSupportedVersion
- Pitch: 11-state-multi-page
- [2.20.0] - 2026-10-08
- Testing
- Changelog
- [2.17.0] - 2026-10-08
- [2.20.1] - 2026-10-08
- [2.6.0] - 2026-09-25
- [2.53.0] - 2026-11-24
- [2.58.1] - 2026-11-26
- [2.62.0] - 2026-11-28
- [2.31.0] - 2026-10-17
- [2.22.1] - 2026-10-09
- .project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md
- [2.1.0] - 2026-09-23
- [2.68.0] - 2026-12-08
- [1.1.1] - 2026-09-23
- [2.72.0] - 2026-12-08
- [2.31.3] - 2026-10-18
- [2.22.2] - 2026-10-09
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
- [2.23.0] - 2026-10-16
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
- [2.28.0] - 2026-10-16
- [2.16.1] - 2026-10-08
- [2.31.7] - 2026-10-19
- [2.10.0] - 2026-10-07
- [2.39.0] - 2026-10-21
- [2.22.5] - 2026-10-09
- [2.9.1] - 2026-10-07
- [2.59.0] - 2026-11-26
- [2.64.0] - 2026-11-28
- [2.41.0] - 2026-10-22
- [2.22.0] - 2026-10-09
- [2.51.0] - 2026-11-23
- [2.57.0] - 2026-11-25
- [2.59.3] - 2026-11-27
- [2.75.0] - 2026-12-10
- [2.27.0] - 2026-10-16
- [2.33.0] - 2026-10-19
- [2.65.1] - 2026-11-30
- [2.35.1] - 2026-10-20
- [2.8.3] - 2026-09-26
- [2.49.0] - 2026-10-23
- Architecture Review Process
- System Design Checklist
- [2.55.0] - 2026-11-25
- /fix — Bug-Fix Entry
- [2.67.0] - 2026-12-08
- .cursor/agents/ux-reviewer.md
- usage-log.md
- [2.76.0] - 2026-12-10
- [2.61.0] - 2026-11-28
- [2.69.0] - 2026-12-08
- [2.31.4] - 2026-10-18
- [2.70.0] - 2026-12-08
- .project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md
- Audit cycle 1 — connected-memory-consolidation (P1 and P2a)
- [2.74.0] - 2026-12-09
- [2.73.1] - 2026-12-09
- [2.9.0] - 2026-10-07
- Source-review supplement: orca-vendor-orchestration
- [2.14.0] - 2026-10-08
- Rule: workflow-only data that agents load starts as TOON
- .claude/skills/checkpoint/SKILL.md
- Source-review supplement: toon-machine-data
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
- `Design decisions` --references--> `code()`  [INFERRED]
  .project/records/legacy-upgrades/state-fragment-sanitizer.md → ai-framework/hooks/scripts/session-ledger.mts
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

## Communities (476 total, 134 thin omitted)

### Community 0 - "orca-diff-admit.test.mts"
Cohesion: 0.08
Nodes (18): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+10 more)

### Community 1 - "mcp.mts"
Cohesion: 0.04
Nodes (97): absentWithLegacy(), ACCESS_HOME_LABELS, ACCESS_PATH, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, AccessResult, AccessWrite (+89 more)

### Community 2 - "Decision: the MCP server list in `ai-workflow.toon` is the control for every vendor (2.68.0–2.72.0)"
Cohesion: 0.05
Nodes (48): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Decision, Decision: the MCP access check reads vendor configs and CLIs, and every doubtful answer is `unknown` (2.67.0) (+40 more)

### Community 3 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.04
Nodes (58): Consequences, Context, Decision, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: Effective sync bases and bounded font discovery (+50 more)

### Community 4 - ".project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md"
Cohesion: 0.09
Nodes (22): Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Follow-up: make the gate tolerate the next update (2.51.2), Issue: an Orca CLI upgrade silently changed output the launch gate parses, Prevention (+14 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (75): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+67 more)

### Community 6 - "orca-dispatch.mts"
Cohesion: 0.07
Nodes (53): homeLabel(), ACCESS_VENDOR, AccessPass, Assignment, blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport() (+45 more)

### Community 7 - "flow-report.test.mts"
Cohesion: 0.10
Nodes (24): apply(), bytes(), FsOverrides, full(), generations(), group(), mutant(), NAMES (+16 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.07
Nodes (58): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf() (+50 more)

### Community 10 - "main"
Cohesion: 0.14
Nodes (49): legacyInventory(), loadConfig(), runWorkflow(), inspectWorkflowEnv(), main(), absolute(), checkAgent(), checkCavemanState() (+41 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.07
Nodes (45): inert, inertProse(), prose(), short(), allTables(), buildReport(), Capture, CAPTURE_NOTES (+37 more)

### Community 12 - "Issue: a subagent's audit report contained numbers and names the code and the test run contradicted"
Cohesion: 0.05
Nodes (39): _comment, $schema, Contracts, Data grammar 1.0, Decision: TOON data grammar 1.0 for workflow-only data files, Why a second grammar, Decision: workflow data files use their own TOON grammar, separate from the configuration parser, Issue: a read-access check only tested that the file existed (+31 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.09
Nodes (46): assertPinned(), buildModel(), DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory(), entry() (+38 more)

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
Cohesion: 0.06
Nodes (67): assertCcusageArgv(), breakdowns(), buildCcusageArgs(), bundleFile(), ccusageEnv(), checkDestination(), codexModels(), Count (+59 more)

### Community 18 - ".claude/skills/resume/SKILL.md"
Cohesion: 0.20
Nodes (5): resume, /resume — Resume a Pitch, Steps, /resume — Resume a Pitch, Steps

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (30): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+22 more)

### Community 20 - "mcp-remove.mts"
Cohesion: 0.09
Nodes (37): JsonRemoveTarget, RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused() (+29 more)

### Community 21 - ".cursor/agents/architect.md"
Cohesion: 0.07
Nodes (27): 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security, 4. Trade-Off Analysis (+19 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.04
Nodes (48): CLI, grader and live-smoke status, collect(), valid(), state report hardening leftovers (audit cycles 2-3 of state-multipage-report, 2026-10-08), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above) (+40 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.05
Nodes (73): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+65 more)

### Community 24 - "token-usage-report.mts"
Cohesion: 0.08
Nodes (40): LedgerSpan, archifyCommands(), formatTokens(), usd(), Cost, MESSAGES, RunOptions, UsageRow (+32 more)

### Community 25 - "Source-review supplement: independent-rereview-catch-up"
Cohesion: 0.40
Nodes (5): Compaction review detail, Historical inconsistencies, Metrics and state review detail, Reviewer protocol rationale, Source-review supplement: independent-rereview-catch-up

### Community 26 - "graphify.mts"
Cohesion: 0.05
Nodes (58): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+50 more)

### Community 27 - "_followups.md"
Cohesion: 0.04
Nodes (41): shape-lite, State, Reports, Structure, Context, Decision, Decision: one `ai-workflow.toon`, schemaVersion 2, Orca nested under `integrations.orca`, Fix and rule (+33 more)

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
Cohesion: 0.13
Nodes (36): count(), date(), keysAre(), normalizeEvent(), object(), scopeKey(), storedName(), storedPitch() (+28 more)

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
Cohesion: 0.13
Nodes (27): addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonAddResult, JsonRemoveResult (+19 more)

### Community 36 - "workflow-doctor.mts"
Cohesion: 0.19
Nodes (16): hasRawHook(), hooksDir(), expectedVendors(), hasOnlyKeys(), isAccessCheckedAt(), isAccessHomes(), isMcpAccessData(), isMcpAccessRow() (+8 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-state.mts"
Cohesion: 0.05
Nodes (75): usageState(), activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode() (+67 more)

### Community 39 - "orca-reconcile.test.mts"
Cohesion: 0.05
Nodes (45): ADMIT_BUDGET_MS, admitDiff(), AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder, EntryKind (+37 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (33): buildSnapshot(), byteLength(), checkUsedAgainstSnapshot(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot (+25 more)

### Community 41 - "orca-eval-grader.test.mts"
Cohesion: 0.05
Nodes (45): live(), DispatchOptions, DispatchOutcome, dispatchScope(), dispatchWithRetries(), needsOutcome(), ReportOutcome, DATASET_FILE (+37 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.12
Nodes (23): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+15 more)

### Community 43 - "Source-review supplement: unified-toon-config"
Cohesion: 0.13
Nodes (16): fs(), loadWorkflowEnv(), readLegacyFile(), When to Use, orca-engines-range leftovers, unified-toon-config leftovers (2026-10-16), Delivered behavior, Historical contradictions (+8 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "session-ledger.mts"
Cohesion: 0.18
Nodes (23): appendLedgerRow(), code(), exact(), isVendor(), lastContext(), LEDGER_FILE, LEDGER_MAX_BYTES, LedgerEvent (+15 more)

### Community 46 - "config.test.mts"
Cohesion: 0.07
Nodes (30): REGISTRY_NAME, errorCodes, inspectConfig(), MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE, MCP_SERVER_ID (+22 more)

### Community 47 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.03
Nodes (67): Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), No-gos that held, Owner decisions at the plan gate, Summary, Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives (+59 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.05
Nodes (54): How to improve this flow, buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor(), headerVariable() (+46 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (94): applyInstall(), McpDataRefusal, RemoveCode, RemoveStatus, APPLY_FIX_LINES, ApplyOptions, ApplyRefusalCode, applyRemovals() (+86 more)

### Community 50 - "archify-draft.test.mts"
Cohesion: 0.11
Nodes (25): ArchifyDraftError, ChainLink, codeOf(), count(), countBy(), createExclusive(), MarkerState, publishMarker() (+17 more)

### Community 51 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 52 - "FsDeps"
Cohesion: 0.05
Nodes (21): Guards and Fixes, FsDeps, injectBoundaryFile(), The Pattern, The Pattern, The Pattern, Residual, Summary (+13 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.08
Nodes (40): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+32 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (46): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+38 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (62): Agg, Bounds, cells(), child(), cmp(), count(), entries(), exactPhase() (+54 more)

### Community 56 - "node.mts"
Cohesion: 0.06
Nodes (21): Event, here, PluginRun, pluginUrl, testDeps, ToolHook, V1Hooks, boundedClose() (+13 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (68): Failure mode this prevents, Placement, ScopeSpec, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS (+60 more)

### Community 58 - "workflow-metrics-state.test.mts"
Cohesion: 0.07
Nodes (42): state(), FsConstants, main(), Format, generateReport(), Draft, DraftBlock, draftOf() (+34 more)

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
Nodes (64): Consequences, Context, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Consequences, Decision, Decision: how `/state` builds its snapshot and themed HTML report (+56 more)

### Community 63 - "skill-defaults.mts"
Cohesion: 0.13
Nodes (17): CatalogEntry, catalogJson, CliOptions, defaultDeps(), defaultRegistry, DefaultReport, isRecord(), loadBundled() (+9 more)

### Community 64 - "skill-source.mts"
Cohesion: 0.14
Nodes (21): frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource, inspectSource() (+13 more)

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
Cohesion: 0.10
Nodes (21): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, git(), INSTALLED_AGENTS (+13 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.08
Nodes (41): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+33 more)

### Community 71 - "orca-reconcile.mts"
Cohesion: 0.10
Nodes (23): isApplied(), WorktreeRef, Ledger, pathAuthorized(), validAuthorizedPaths(), AttemptResult, AttemptState, CHECK_DEFINITIONS (+15 more)

### Community 72 - "facts-gather.mts"
Cohesion: 0.09
Nodes (27): Depth, Facts, INERT, Limits, REPORT_DIRECTORY, STATUSES, AGENT_PHASES, Answer (+19 more)

### Community 73 - "token-tool.test.mts"
Cohesion: 0.09
Nodes (23): CONFIG_PATH, encodeClaudeProjectPath(), MAX_OUTPUT_BYTES, OTHER_MODEL, archifyBin, base, claudeFor(), field() (+15 more)

### Community 74 - "state-star-map.mts"
Cohesion: 0.12
Nodes (30): ARCHIFY_BIN, archifyInstalled(), apply(), CONFIG_FILE, excludeConfig(), HEAP, main(), MARKER_TEXT (+22 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.06
Nodes (31): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+23 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - "orca-assign.mts"
Cohesion: 0.22
Nodes (15): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+7 more)

### Community 78 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.12
Nodes (17): resolvePhaseContext(), What shipped, A1 prerequisite, Audit triage, Delivered behavior, Historical contradictions, Limits and open items, Measurements (+9 more)

### Community 79 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (21): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+13 more)

### Community 81 - "skill-vendors.test.mts"
Cohesion: 0.06
Nodes (44): projectIgnoreRules(), isBundleSetup(), context(), snapshot, AdapterFile, cursorMirrors(), defaults, defaultsJson (+36 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.06
Nodes (53): access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal(), assigned(), attemptOf(), base() (+45 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "semver-range.mts"
Cohesion: 0.07
Nodes (44): Choose the script runtime, Configuration, Model configuration, Orca mode (multi-agent), bump(), Comparator, compareVersions(), desugar() (+36 more)

### Community 85 - "createFactsGather"
Cohesion: 0.10
Nodes (40): What this project uses, Knowledge Graph, Dependency star map (Track B), Facts contract (`schemaVersion: 1`), Failure modes, How it is run here, Ownership and reset, Pages (pitch `11-state-multi-page`) (+32 more)

### Community 86 - ".project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md"
Cohesion: 0.06
Nodes (30): Decision: shared compaction recovery context and trusted directories, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits, Summary (+22 more)

### Community 87 - "orca-start-codex-hook.mts"
Cohesion: 0.23
Nodes (12): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+4 more)

### Community 88 - "test-helpers.mts"
Cohesion: 0.03
Nodes (97): blocked(), blockedText(), deps, fixture(), run(), PHASES, repo, script (+89 more)

### Community 89 - "skill-registry.mts"
Cohesion: 0.08
Nodes (35): acquire(), cleanup(), codeOf(), Created, fromBase64(), Journal, json(), LINK_UNSUPPORTED (+27 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.14
Nodes (31): bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf(), CursorReport, defaultLibs (+23 more)

### Community 92 - "Pattern: local eval data must be gitignored alongside the dataset specs"
Cohesion: 0.04
Nodes (57): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship` (+49 more)

### Community 93 - "Compaction record: state-quoted-fonts"
Cohesion: 0.10
Nodes (18): Historical naming, Mutation proof, Review and verification chronology, Scope and problem, Source-review supplement: state-quoted-fonts, Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26 (+10 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.08
Nodes (37): mcpToon(), syncToon(), mcpToon(), modelsToon(), toonText(), toonFixtureText(), bunProbe, CaptureGroup (+29 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.12
Nodes (15): Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch), Audit cycles: connected-memory-consolidation, Audit-end gate, audit-p2d-p2c-cycle-1 (+7 more)

### Community 96 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 97 - "mcp.test.mts"
Cohesion: 0.06
Nodes (28): AccessFileData, CheckReportPrinted, ConnectReport, base, ConnectRun, noChild(), setup(), VENDOR_BY_COMMAND (+20 more)

### Community 98 - "config.mts"
Cohesion: 0.05
Nodes (60): unsupportedVersion(), CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultOrca(), engineValidators, errorCode(), expectBoolean() (+52 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.07
Nodes (42): accountFiles(), checkEntry(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS, FileAccount (+34 more)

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

### Community 106 - "MCP servers: server list and access contract"
Cohesion: 0.08
Nodes (32): claude(), Access data: `.project/mcp/access.json`, `check`: probes, Fix table, `list --json`, MCP servers: server list and access contract, `migrate` from the 09a registry, Names only (+24 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.11
Nodes (42): report(), report(), selectExecutable(), bad(), checkCatalog(), CliError, collectInput(), Command (+34 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - "installed-upgrade.test.mts"
Cohesion: 0.17
Nodes (19): `connect` (09b track B2), SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags (+11 more)

### Community 111 - "mcp-vendors.mts"
Cohesion: 0.04
Nodes (81): advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig, CodexProbeEntry, ConfigOutcome (+73 more)

### Community 112 - "project-state.test.mts"
Cohesion: 0.15
Nodes (18): MAX_SCAN_DEPTH, MAX_SCAN_ENTRIES, accessSync(), addFile(), bundle, bundleSetup, copyInstalledFiles(), copySourceFolder() (+10 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (44): DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveRefs(), DeriveResult, dropHubTargets(), extractPathMentions() (+36 more)

### Community 114 - "orca-launch-gate.test.mts"
Cohesion: 0.11
Nodes (19): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+11 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.17
Nodes (12): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+4 more)

### Community 116 - "Source-review supplement: instruction-compression"
Cohesion: 0.12
Nodes (16): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+8 more)

### Community 117 - "index.md"
Cohesion: 0.03
Nodes (87): Consequences, Decision, Decision: the pinned ccusage report is the only token source, Summary, Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary (+79 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "convertV2"
Cohesion: 0.15
Nodes (14): Built, convertV2(), ConfigModel, Why, Follow-ups and historical limits, Historical contradictions, Audit and review chronology, Delivered behavior (+6 more)

### Community 121 - "detectProjectState"
Cohesion: 0.21
Nodes (16): checkedDirectory(), detectProjectState(), errorCode(), hasBundleSetup(), inspectRelative(), isProjectFile(), main(), probeDraft() (+8 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.11
Nodes (16): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility, Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit (+8 more)

### Community 125 - "browser-runtime.mts"
Cohesion: 0.15
Nodes (16): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+8 more)

### Community 126 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.11
Nodes (16): Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix, Compaction record: bundle-sync-marker-fix, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification (+8 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.06
Nodes (61): ATTEMPT_PREFIX, authorizedPathsOverlap(), canonical(), ClaimResult, COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger(), acquireIntegration() (+53 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "mcp-json-entry.test.mts"
Cohesion: 0.10
Nodes (24): directory(), ADDED, base, CURSOR, CURSOR_USER, duringWrite(), ENTRY, json() (+16 more)

### Community 130 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.05
Nodes (40): Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References, Summary, Why not the alternatives, Decision: setup detects the project state and asks when it cannot be sure, Limits (+32 more)

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.11
Nodes (31): asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource, CLI_BY_MANAGER, diffSanity() (+23 more)

### Community 134 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 135 - "AI Workflow"
Cohesion: 0.15
Nodes (13): AI Workflow, Configuration, Contributing, Documentation, Features, How it works, License, Project layout (+5 more)

### Community 136 - "config-migrate.test.mts"
Cohesion: 0.10
Nodes (12): BACKUP_DIR, STATE_FILE, after(), deps, LEGACY, MCP_TOON, POLICY, project() (+4 more)

### Community 137 - "Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine"
Cohesion: 0.08
Nodes (22): Issue: a headless CLI can work in the wrong directory even when the process cwd is right, Prevention, Solution, Summary, Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine, Rule, Summary, Issue: a `node --test` child started from inside a test inherits `NODE_TEST_CONTEXT` (+14 more)

### Community 138 - "/impact — Impact Analysis"
Cohesion: 0.06
Nodes (29): impact, 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate (+21 more)

### Community 139 - "toon-data.mts"
Cohesion: 0.12
Nodes (32): DATA_GRAMMAR_VERSION, DataError, DataProblem, encodeArray(), encodeData(), encodeObject(), EncodeOutcome, fail() (+24 more)

### Community 140 - "data-file.mts"
Cohesion: 0.08
Nodes (43): What to do, candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult (+35 more)

### Community 141 - "spawnSync"
Cohesion: 0.06
Nodes (38): stopped(), fixture(), run(), flags, repo, script, testDeps, tmpdir() (+30 more)

### Community 142 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.02
Nodes (81): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+73 more)

### Community 143 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.07
Nodes (36): boundedInteger(), cli(), Coordinator, defaultDeps(), errorCode(), hasKeys(), inspectPath(), isRecord() (+28 more)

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
Cohesion: 0.04
Nodes (63): project(), tmpdir(), commit(), failed, Fake, fixture(), git(), here (+55 more)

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
Cohesion: 0.26
Nodes (14): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), killMidTransaction(), placeLedger() (+6 more)

### Community 155 - "/setup — Project Setup & Context Generation"
Cohesion: 0.10
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 156 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 157 - "migrate.mts"
Cohesion: 0.24
Nodes (17): ConfigMigration, addMissingHooks(), Change, EntryMigration, FILES, groupScripts(), isRecord(), migrateHooks() (+9 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "facts-project.mts"
Cohesion: 0.10
Nodes (44): Project depth (pitch `state-project-depth`), Fact, Status, createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces() (+36 more)

### Community 160 - "consolidation-migrate.mts"
Cohesion: 0.07
Nodes (49): Change, CONSOLIDATION_COMMAND, ensureDirectory(), errorCode(), inspect(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES (+41 more)

### Community 161 - "skill-defaults.test.mts"
Cohesion: 0.11
Nodes (12): MODES, BUNDLE, Canonical, Check, Checks, doctorFixtureSkip, { externalSkillReport }, Fake (+4 more)

### Community 162 - "stuck-uphill-detector.mts"
Cohesion: 0.30
Nodes (13): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+5 more)

### Community 163 - "RuntimeDeps"
Cohesion: 0.05
Nodes (55): Context, AdmittedEntry, AdmittedWorker, applyAdmitted(), ApplyOptions, ApplyResult, Ctx, ensureParents() (+47 more)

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

### Community 168 - ".claude/skills/add-skill/SKILL.md"
Cohesion: 0.11
Nodes (15): Add Skill, files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle (+7 more)

### Community 169 - "createNodeDeps"
Cohesion: 0.05
Nodes (44): commandOf(), defaultDeps(), freeOpencodePort(), FreeOptions, FreeResult, FreeStatus, isServe(), Listener (+36 more)

### Community 170 - ".claude/agents/code-reviewer.md"
Cohesion: 0.04
Nodes (40): Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists, Approval criteria (+32 more)

### Community 171 - "Phase 2: Build"
Cohesion: 0.12
Nodes (16): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, MCP scopes (when any planned scope has `needs`), Output, Parallel subagents (+8 more)

### Community 172 - "skill-sync.mts"
Cohesion: 0.07
Nodes (42): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+34 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "orca-launch-gate.mts"
Cohesion: 0.10
Nodes (27): OpenCode agent id, request ids and releasing workers, BriefResult, BriefSpec, buildWorkerEnv(), CONTROL, defaultDeps(), Env, InstalledAgentsOptions (+19 more)

### Community 176 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.20
Nodes (10): slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Live harness and matrix, Scope and contract, Source-review supplement: state-ai-authoring (+2 more)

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
Cohesion: 0.16
Nodes (18): CI_DIR, CI_LIMITS, CiFs, CiJob, CiWorkflow, deliveryPage(), deliveryWorkflow(), fit() (+10 more)

### Community 181 - "Steps"
Cohesion: 0.12
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 182 - ".claude/skills/dependency-security/SKILL.md"
Cohesion: 0.13
Nodes (11): Dependency Security, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules, After Approved Remediation, Dependency Security (+3 more)

### Community 183 - "Architectural Principles"
Cohesion: 0.33
Nodes (6): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles

### Community 184 - "/search — Search Project Knowledge"
Cohesion: 0.04
Nodes (41): search, 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default) (+33 more)

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 186 - ".project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md"
Cohesion: 0.04
Nodes (46): Consequences, Decision, Decision: how the runtime boundary is validated, Issue: editing a canonical file alone breaks the byte-identity mirror check, Prevention, Root Cause, Solution, Summary (+38 more)

### Community 187 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (11): BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel(), SQLITE_0 (+3 more)

### Community 188 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 190 - "Source-review supplement: state-deep-evidence"
Cohesion: 0.12
Nodes (16): Audit and owner decisions, Audit chronology, Build log highlights, Critique rulings, Design decisions, Historical contradictions, Incidents, Knowledge and followups (+8 more)

### Community 191 - "ownedPaths"
Cohesion: 0.17
Nodes (9): copyDoctorFixture(), checkCollisions(), ownedPaths(), reconcile(), reconcileEntry(), RegistryApi, VendorsApi, From the 2.65.1 installed-project test fix (2026-11-30) (+1 more)

### Community 192 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 193 - "AGENTS.md"
Cohesion: 0.14
Nodes (12): Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+4 more)

### Community 194 - "project-state.mts"
Cohesion: 0.15
Nodes (13): BUNDLE_ROOT, evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, IGNORED_FILES, OS_METADATA, PROJECT_EXTENSIONS, PROJECT_FILENAMES (+5 more)

### Community 195 - "legacy-upgrade.mts"
Cohesion: 0.09
Nodes (46): projectNames(), readProjectBytes(), readProjectText(), legacyEntries(), deriveOutcomeRefs(), destinationPath(), destinationRefusal(), apply() (+38 more)

### Community 196 - "makeSync"
Cohesion: 0.16
Nodes (36): argValue(), codeOf(), commandFailure(), main(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath() (+28 more)

### Community 197 - "skill-compress-guard.test.mts"
Cohesion: 0.21
Nodes (8): canCompress(), CompressVerdict, defaultDeps(), PROTECTED_DIRS, pythonAvailable(), resolveReal(), testDeps, Examples in Codebase

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.12
Nodes (16): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+8 more)

### Community 200 - "docs-links.mts"
Cohesion: 0.27
Nodes (11): anchorsOf(), BrokenLink, checkLinks(), defaultDeps(), LinkReport, linksOf(), main(), slug() (+3 more)

### Community 201 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 202 - "sync"
Cohesion: 0.08
Nodes (30): Beyond the core pipeline, The pipeline, Entry fingerprints, `install`, Official MCP registry: `find`, `inspect`, `install` (09b track B1), Ownership ledger: `.project/mcp/managed.json`, Removal journal: `.project/mcp/journal.json`, `sync --apply --plan <digest>` (09b track A2b) (+22 more)

### Community 203 - "validate.test.mts"
Cohesion: 0.13
Nodes (14): createValidator(), lex(), MAX_SOURCE_BYTES, scan(), suggestions, base, check(), evasions (+6 more)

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
Cohesion: 0.06
Nodes (48): discover(), FULL_ROOTS, launch, main(), Options, parseArgs(), select(), execute() (+40 more)

### Community 210 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.20
Nodes (10): V1Plugin, withPlugin(), Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes (+2 more)

### Community 211 - "Testing Rules"
Cohesion: 0.18
Nodes (11): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention, Testing Checklist for New Features, Testing Rules (+3 more)

### Community 212 - "consolidation"
Cohesion: 0.09
Nodes (23): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidationResults(), consolidation(), Bundle Sync (+15 more)

### Community 213 - "connected-memory-consolidation"
Cohesion: 0.15
Nodes (7): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, baseline.mts, Measurement scripts: connected-memory-consolidation, precision.mts, connected-memory-consolidation

### Community 214 - "Project Kickoff"
Cohesion: 0.15
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 215 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 216 - "orca-evidence.test.mts"
Cohesion: 0.18
Nodes (10): copy(), deps, entries, ENTRY, Fixture, git(), POSITIVE, proven() (+2 more)

### Community 217 - "runDirect"
Cohesion: 0.11
Nodes (25): prompt(), evaluateLaunch(), isWorkerContext(), engineRange, resolveExecutable(), runDirect(), Decision, Root Cause (+17 more)

### Community 218 - "extractInvocationArg"
Cohesion: 0.33
Nodes (6): Bundle default skills, Caveman mode, Coverage: every skill and every agent, extractInvocationArg(), Related, Solution

### Community 219 - "Steps"
Cohesion: 0.06
Nodes (27): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+19 more)

### Community 220 - "bundle-sync.mts"
Cohesion: 0.08
Nodes (25): BaseLookup, classify(), colors, Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES, Manifest (+17 more)

### Community 221 - "OpenCode + Orca Handoff"
Cohesion: 0.12
Nodes (14): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+6 more)

### Community 222 - "Plan: 11-state-multi-page (Track A)"
Cohesion: 0.10
Nodes (19): Dispatch plan, Exit criteria per scope (machine-checkable), Exit criteria per scope (machine-checkable, ≥1 per scope), Facts found at /plan that shape the scopes, Later tracks (own plans, after Track A ships), Living-spec deviations log, Page set and file names (all in `.project/reports/`), Parallel dispatch plan (+11 more)

### Community 223 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 224 - "Pitch Compress"
Cohesion: 0.13
Nodes (11): Pitch Compress, Keep a pitch small while it is built, Pitch Compress, Restore, Step 1 — Inventory, Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed), Step 5 — Gate (+3 more)

### Community 225 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - ".claude/agents/i18n-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.09
Nodes (23): Event contract, outcome(), decision(), docs(), partial(), Ledger version 2 (the authoring format), Step 2 — Build the coverage ledger (real extraction work, not a script), Exit criteria per scope (machine-checkable, ≥1 per scope) (+15 more)

### Community 229 - "workflow-contracts.test.mts"
Cohesion: 0.25
Nodes (7): auditRequirements(), buildRequirements(), { fs, path }, kickoffHeadings(), kickoffSection(), read(), ROOT

### Community 230 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.22
Nodes (9): exitCodeFor(), Findings and owners, Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass (+1 more)

### Community 232 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 233 - "Status"
Cohesion: 0.25
Nodes (7): Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 234 - "workflow-capture.ts"
Cohesion: 0.23
Nodes (12): CAPTURED_EVENTS, hook(), recordCapture(), skillPayload(), subscribe(), V1PluginContext, V1ToolInput, V2Event (+4 more)

### Community 235 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 236 - "Phase 5: Cooldown"
Cohesion: 0.06
Nodes (27): Cooldown, 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order) (+19 more)

### Community 237 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 238 - ".project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md"
Cohesion: 0.04
Nodes (43): Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References, Summary, Decision, Decision: workflow checks treat the checked project as data (+35 more)

### Community 239 - "Status"
Cohesion: 0.25
Nodes (8): Active pitches, /cooldown due now (29 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped), Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 240 - ".claude/skills/workflow-doctor/SKILL.md"
Cohesion: 0.29
Nodes (3): Workflow Doctor, Workflow Doctor, Workflow Doctor

### Community 241 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 242 - "capture"
Cohesion: 0.36
Nodes (8): argumentsOf(), capture(), captureWorkflowEvent(), diagnostic(), main(), captureFixture(), raw(), writeEvent()

### Community 244 - "changelog.mts"
Cohesion: 0.26
Nodes (15): allArgs(), arg(), buildEntry(), bump(), codeOf(), EntryParts, fail(), insertEntry() (+7 more)

### Community 245 - "Phase 1: Plan"
Cohesion: 0.04
Nodes (40): Plan, 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order) (+32 more)

### Community 246 - "workflow-capture.mts"
Cohesion: 0.12
Nodes (29): Activity, AgentKind, boundedText(), CAPTURE_MESSAGES, CaptureEvent, CaptureResolver, claudeActivity(), claudeTurn() (+21 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (72): bodyHashOf(), AcceptedGap, assertPlainPath(), buildLedger(), checkDestination(), classify(), CliOptions, codeOf() (+64 more)

### Community 248 - ".claude/skills/switch/SKILL.md"
Cohesion: 0.18
Nodes (7): switch, Parallel pitches, Steps, /switch — Switch Pitches, Parallel pitches, Steps, /switch — Switch Pitches

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "metrics-lock.test.mts"
Cohesion: 0.12
Nodes (25): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+17 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "orca-preflight.mts"
Cohesion: 0.06
Nodes (37): Probe child process policy, fake(), refusal(), absolutePathEntries(), byteLength(), CALLS, cli(), Context (+29 more)

### Community 255 - "/fix — Bug-Fix Entry"
Cohesion: 0.33
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 256 - "flow-render.mts"
Cohesion: 0.09
Nodes (38): emptyCallout(), FlowReport, Cellish, checked(), count(), explainer(), FILE_NAMES, flatten() (+30 more)

### Community 257 - "Eval Harness"
Cohesion: 0.18
Nodes (11): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+3 more)

### Community 259 - "Shape"
Cohesion: 0.25
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 260 - "orca-vendors.md"
Cohesion: 0.03
Nodes (56): Audit, fix, Manage MCP, setup, Ship pitch, test-strategy, ui-design, Architecture Decision Records (ADRs) (+48 more)

### Community 261 - "Done Work"
Cohesion: 0.06
Nodes (32): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+24 more)

### Community 262 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 263 - "4. Design recommendations"
Cohesion: 0.17
Nodes (11): 1. Is the "disconnected files" problem real?, 2. What already works (extend, do not replace), 3. What fails the brief, 4.1 Process connections (capability 1), 4.2 Where consolidation lives (capability 2), 4.4 Selective retention (capability 3), 4.5 Retirement and recovery (capability 4), 4.6 Graph and /state (capability 5) (+3 more)

### Community 264 - "facts-pages.test.mts"
Cohesion: 0.08
Nodes (18): Holder, api, archify, deps, OK_RECORD, project(), REAL_OVERVIEW, REAL_RELATIONS (+10 more)

### Community 266 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 268 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 269 - "flow-report.mts"
Cohesion: 0.08
Nodes (39): Existing, REASONS, Format, PUBLISHED, Rendered, renderFormats(), applyReport(), Chain (+31 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.14
Nodes (14): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+6 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.11
Nodes (19): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+11 more)

### Community 274 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 275 - "Context Management"
Cohesion: 0.07
Nodes (29): 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority, Context Loading Protocol (+21 more)

### Community 277 - "Internationalization (i18n) Rules"
Cohesion: 0.20
Nodes (10): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+2 more)

### Community 278 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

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
Cohesion: 0.09
Nodes (23): RunOptions, capabilityMutant(), hasNormalBypass(), base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL, env (+15 more)

### Community 285 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 286 - "Ship pitch"
Cohesion: 0.25
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 287 - "README.md"
Cohesion: 0.04
Nodes (49): Bundle Sync, Design notes, Managed-write safety and interrupted compaction, Set up, ccusage report, Token Consumption, Upgrading from the old collector, Checking a project without running its code (+41 more)

### Community 288 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 289 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 290 - "Source-review supplement: token-attribution"
Cohesion: 0.20
Nodes (10): Build notes, Deviations, Historical contradictions, Open followups, Plan and gate decisions, Rabbit holes and risks, Rollout, Scope and design (+2 more)

### Community 291 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 292 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.05
Nodes (35): Evidence, How to apply, Pattern: when a doc says "same as before", test every member of the set, Summary, Pattern: a golden dataset case counts only when a named test passes — and a skip is not a pass, Related, Summary, The Pattern (+27 more)

### Community 294 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 295 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 296 - "Audit cycles 1–2 — 11-state-multi-page (Track A)"
Cohesion: 0.29
Nodes (6): Audit cycles 1–2 — 11-state-multi-page (Track A), code-reviewer, cross-pitch-conflict-checker, Evidence, security-reviewer, test-coverage-checker

### Community 297 - "Compaction record: readme-split"
Cohesion: 0.12
Nodes (14): Audit evidence and exclusions, Checker limits and review provenance, Documentation ownership, Source-review supplement: readme-split, Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+6 more)

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 304 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 306 - "Shipped: connected-process-graph"
Cohesion: 0.18
Nodes (11): Approval and closure, Approval receipt (p1.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P1 connected-process-graph, Scope reconciliation (+3 more)

### Community 307 - "Compaction record: ts-runtime-injection"
Cohesion: 0.25
Nodes (8): Compaction record: ts-runtime-injection, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 308 - "AGENTS.md"
Cohesion: 0.14
Nodes (13): AGENTS.md, Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics (+5 more)

### Community 309 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 310 - "Shipped: consolidation-schemas"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2a.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2a consolidation-schemas, Scope reconciliation (+2 more)

### Community 311 - "Shipped: installed-sync"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2d.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2d installed-sync, Scope reconciliation (+2 more)

### Community 312 - "Ship pitch"
Cohesion: 0.29
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 315 - "orca-start.mts"
Cohesion: 0.13
Nodes (20): ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget, Env, listPages(), Lookup, lookupWorker() (+12 more)

### Community 317 - "Architecture Context"
Cohesion: 0.29
Nodes (7): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 319 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 320 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 321 - "Pitch compaction: retained delivery and safety history"
Cohesion: 0.29
Nodes (7): Audit failures, fixes and confidence, Build verification and unique lessons, Followups, version and later narrative, Pitch compaction: retained delivery and safety history, Preservation and deletion contract, Scope and eligibility, Shared machinery and generated context

### Community 322 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 323 - "Shape Lite"
Cohesion: 0.29
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 325 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 326 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 327 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 328 - "Workflow usage metrics"
Cohesion: 0.29
Nodes (7): Bounds and failures, Hook-to-event mapping (planned), Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics

### Community 329 - "Instance-managed skills"
Cohesion: 0.22
Nodes (9): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+1 more)

### Community 330 - "report"
Cohesion: 0.47
Nodes (3): RegistryApi, report, runtimeStatus()

### Community 332 - "Shape Lite"
Cohesion: 0.33
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 333 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 334 - "resolveMode"
Cohesion: 0.33
Nodes (6): cli(), main(), messageOf(), resolveMode(), Decision, Symptoms

### Community 338 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 341 - "Shipped: connected-memory-consolidation"
Cohesion: 0.40
Nodes (5): Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts

### Community 343 - "Product Context"
Cohesion: 0.33
Nodes (6): Core Capabilities, Product, Product Constraints, Product Context, Product Goal, Users

### Community 344 - "Source-review supplement: state-report-redesign"
Cohesion: 0.29
Nodes (7): Contract and docs, Historical contradictions, Limits and open items, Source-review supplement: state-report-redesign, Standing constraints, Verification history, What shipped

### Community 345 - "Knowledge Index"
Cohesion: 0.33
Nodes (6): Decisions (42 entries, 42 accepted, 0 superseded, 0 deprecated), Entities (2 entries), Issues (88 entries), Knowledge Index, Patterns (72 entries), Traversal

### Community 350 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 354 - "Source-review supplement: ts-runtime-injection"
Cohesion: 0.33
Nodes (6): Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons

### Community 355 - "Source-review supplement: state-fragment-sanitizer"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Design decisions, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-fragment-sanitizer, Standing constraints (+2 more)

### Community 359 - "Source-review supplement: workflow-usage-metrics"
Cohesion: 0.33
Nodes (6): Audit triage and provenance, Contract limits (historical), Historical counts, Limitations, Scope and revision, Source-review supplement: workflow-usage-metrics

### Community 365 - "Setup Validator"
Cohesion: 0.40
Nodes (5): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks

### Community 369 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 370 - "Pitch: 11-state-multi-page"
Cohesion: 0.06
Nodes (35): preview(), State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the page drafts, Step 3a — Dependency star map (only when the user asks for it), Step 4 — Validate every page, then deliver, Step 5 — Report (+27 more)

### Community 372 - "Testing"
Cohesion: 0.40
Nodes (5): Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options, Testing, Why some tests stay slow

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (31): [1.0.0] - 2026-09-23, [1.2.0] - 2026-09-23, [2.19.0] - 2026-10-08, [2.22.4] - 2026-10-09, [2.31.1] - 2026-10-18, [2.31.5] - 2026-10-18, [2.43.1] - 2026-10-22, [2.44.0] - 2026-10-22 (+23 more)

### Community 382 - ".project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md"
Cohesion: 0.08
Nodes (24): Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary, Symptoms, Issue: a temp-fixture helper that realpaths its result silently voids a macOS alias guard (+16 more)

### Community 394 - "Source-review supplement: agent-model-sweep"
Cohesion: 0.18
Nodes (12): extractAgentProfile(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits, Historical contradictions, Knowledge and lessons, No-gos and resolved rabbit holes (+4 more)

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 444 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 445 - "System Design Checklist"
Cohesion: 0.40
Nodes (5): Functional Requirements, Non-Functional Requirements, Operations, System Design Checklist, Technical Design

### Community 447 - "/fix — Bug-Fix Entry"
Cohesion: 0.40
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 449 - ".cursor/agents/ux-reviewer.md"
Cohesion: 0.40
Nodes (4): Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 456 - ".project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md"
Cohesion: 0.40
Nodes (4): Issue: lint-clean outcome records did not prove navigable retained content, Observation, Prevention, Resolution

### Community 457 - "Audit cycle 1 — connected-memory-consolidation (P1 and P2a)"
Cohesion: 0.40
Nodes (5): Acknowledged (log.md), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), Must-fix (blocks /ship), Should-fix (all fixed this cycle, each with a test that fails when the fix is removed)

### Community 461 - "Source-review supplement: orca-vendor-orchestration"
Cohesion: 0.40
Nodes (5): Closure and provenance, Configuration and coordination boundaries, Historical feasibility, Source-review supplement: orca-vendor-orchestration, Validation boundaries

### Community 463 - "Rule: workflow-only data that agents load starts as TOON"
Cohesion: 0.50
Nodes (4): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold)

### Community 468 - ".claude/skills/checkpoint/SKILL.md"
Cohesion: 0.22
Nodes (5): checkpoint, /checkpoint — Save Pitch Progress, Steps, /checkpoint — Save Pitch Progress, Steps

### Community 469 - "Source-review supplement: toon-machine-data"
Cohesion: 0.29
Nodes (7): Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data, What shipped

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

## Knowledge Gaps
- **4170 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4165 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4622 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **134 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `orca-diff-admit.test.mts`, `mcp.mts`, `orca-dispatch.mts`, `flow-report.test.mts`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `config-migrate.mts`, `mcp-registry.mts`, `token-tool.mts`, `mcp-remove.mts`, `review-bench.mts`, `token-usage-report.mts`, `graphify.mts`, `workspace-report.mts`, `mcp-json-entry.mts`, `workflow-doctor.mts`, `workflow-metrics-state.mts`, `orca-reconcile.test.mts`, `orca-contract.mts`, `session-ledger.mts`, `config.test.mts`, `Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason`, `mcp-install.mts`, `mcp-sync.mts`, `archify-draft.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `node.mts`, `orca-eval-grader.mts`, `workflow-metrics-state.test.mts`, `skill-defaults.mts`, `skill-source.mts`, `orca-run.test.mts`, `graphify-relations.mts`, `orca-reconcile.mts`, `facts-gather.mts`, `token-tool.test.mts`, `state-star-map.mts`, `skill-vendors.test.mts`, `orca-dispatch.test.mts`, `orca-start-codex-hook.mts`, `test-helpers.mts`, `skill-registry.mts`, `setup-validator.mts`, `workflow-doctor.test.mts`, `mcp.test.mts`, `config.mts`, `MCP servers: server list and access contract`, `orca-run.mts`, `mcp-vendors.mts`, `project-state.test.mts`, `outcome-record.mts`, `orca-launch-gate.test.mts`, `browser-runtime.mts`, `orca-ledger.mts`, `mcp-json-entry.test.mts`, `pre-ship-verify.mts`, `config-migrate.test.mts`, `data-file.mts`, `spawnSync`, `orca-policy.mts`, `runtime.test.mts`, `facts-project.test.mts`, `migrate.mts`, `facts-project.mts`, `consolidation-migrate.mts`, `skill-defaults.test.mts`, `stuck-uphill-detector.mts`, `createNodeDeps`, `skill-sync.mts`, `orca-launch-gate.mts`, `Source-review supplement: state-ai-authoring`, `project-state.mts`, `legacy-upgrade.mts`, `skill-compress-guard.test.mts`, `docs-links.mts`, `validate.test.mts`, `orca-apply.test.mts`, `types.mts`, `Entity: Graphify (knowledge-graph front end)`, `orca-evidence.test.mts`, `bundle-sync.mts`, `Exit criteria per scope (machine-checkable, ≥1 per scope)`, `changelog.mts`, `workflow-capture.mts`, `pitch-compress.mts`, `metrics-lock.test.mts`, `orca-preflight.mts`, `flow-report.mts`, `orca-start.test.mts`, `Compaction record: ts-runtime-injection`, `orca-start.mts`, `report`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4170 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `orca-diff-admit.test.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.08064516129032258 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `[2.19.1] - 2026-10-08`, `_followups.md`, `[1.1.0] - 2026-09-23`, `[2.16.0] - 2026-10-08`, `[2.16.2] - 2026-10-08`, `[2.26.0] - 2026-10-16`, `[2.24.0] - 2026-10-16`, `[2.47.0] - 2026-10-22`, `[2.35.0] - 2026-10-20`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.37.0] - 2026-10-20`, `[2.8.2] - 2026-09-26`, `[2.4.0] - 2026-09-25`, `[2.30.1] - 2026-10-17`, `[2.32.0] - 2026-10-19`, `[2.8.4] - 2026-09-26`, `[2.0.1] - 2026-09-23`, `[2.34.0] - 2026-10-19`, `[2.71.0] - 2026-12-08`, `[2.15.1] - 2026-10-08`, `[2.46.0] - 2026-10-22`, `[2.11.1] - 2026-10-08`, `[2.18.0] - 2026-10-08`, `[2.0.0] - 2026-09-23`, `[2.48.0] - 2026-10-22`, `[2.31.6] - 2026-10-19`, `[2.21.0] - 2026-10-09`, `[2.36.0] - 2026-10-20`, `[2.13.0] - 2026-10-08`, `[2.40.0] - 2026-10-21`, `[2.42.0] - 2026-10-22`, `[2.50.3] - 2026-11-23`, `[2.8.5] - 2026-09-26`, `[2.20.0] - 2026-10-08`, `[2.17.0] - 2026-10-08`, `[2.20.1] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[2.53.0] - 2026-11-24`, `[2.58.1] - 2026-11-26`, `[2.62.0] - 2026-11-28`, `[2.31.0] - 2026-10-17`, `[2.22.1] - 2026-10-09`, `[2.1.0] - 2026-09-23`, `[2.68.0] - 2026-12-08`, `[1.1.1] - 2026-09-23`, `[2.72.0] - 2026-12-08`, `[2.31.3] - 2026-10-18`, `[2.22.2] - 2026-10-09`, `[2.29.0] - 2026-10-17`, `[2.54.0] - 2026-11-24`, `[2.8.1] - 2026-09-25`, `[2.37.1] - 2026-10-20`, `[2.48.1] - 2026-10-22`, `[2.30.0] - 2026-10-17`, `[2.50.1] - 2026-10-23`, `[2.58.0] - 2026-11-26`, `[2.3.0] - 2026-09-24`, `[2.31.2] - 2026-10-18`, `[2.23.0] - 2026-10-16`, `[2.60.0] - 2026-11-27`, `[2.45.1] - 2026-10-22`, `[2.11.0] - 2026-10-08`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.38.0] - 2026-10-21`, `[1.2.1] - 2026-09-23`, `[2.66.0] - 2026-12-08`, `[2.63.0] - 2026-11-28`, `[2.2.0] - 2026-09-23`, `[2.52.1] - 2026-11-24`, `[2.77.0] - 2026-12-10`, `[2.78.0] - 2026-12-10`, `[2.47.1] - 2026-10-22`, `[2.8.0] - 2026-09-25`, `[2.12.0] - 2026-10-08`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.18.1] - 2026-10-08`, `[2.28.0] - 2026-10-16`, `[2.16.1] - 2026-10-08`, `[2.31.7] - 2026-10-19`, `[2.10.0] - 2026-10-07`, `[2.39.0] - 2026-10-21`, `[2.22.5] - 2026-10-09`, `[2.9.1] - 2026-10-07`, `[2.59.0] - 2026-11-26`, `[2.64.0] - 2026-11-28`, `[2.41.0] - 2026-10-22`, `[2.22.0] - 2026-10-09`, `[2.51.0] - 2026-11-23`, `[2.57.0] - 2026-11-25`, `[2.59.3] - 2026-11-27`, `[2.75.0] - 2026-12-10`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.65.1] - 2026-11-30`, `[2.35.1] - 2026-10-20`, `[2.8.3] - 2026-09-26`, `[2.49.0] - 2026-10-23`, `[2.55.0] - 2026-11-25`, `[2.67.0] - 2026-12-08`, `[2.76.0] - 2026-12-10`, `[2.61.0] - 2026-11-28`, `[2.69.0] - 2026-12-08`, `[2.31.4] - 2026-10-18`, `[2.70.0] - 2026-12-08`, `[2.74.0] - 2026-12-09`, `[2.73.1] - 2026-12-09`, `[2.9.0] - 2026-10-07`, `[2.14.0] - 2026-10-08`, `[2.43.0] - 2026-10-22`, `[2.50.0] - 2026-10-23`, `[2.65.0] - 2026-11-30`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `createTestDeps()` (e.g. with `Boundary validator` and `Writing a script`) actually correct?**
  _`createTestDeps()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.04122861265718408 - nodes in this community are weakly interconnected._