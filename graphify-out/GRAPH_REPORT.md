# Graph Report - ai-workflow-portable  (2026-12-10)

## Corpus Check
- 841 files · ~953,664 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 9000 nodes · 18128 edges · 488 communities (354 shown, 134 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 946 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ab5813ae`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- skill-registry.mts
- mcp.mts
- Decision: the MCP server list in `ai-workflow.toon` is the control for every vendor (2.68.0–2.72.0)
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- test-helpers.mts
- Followups
- orca-dispatch.mts
- flow-report.test.mts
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
- mcp-remove.mts
- .cursor/agents/architect.md
- State multipage report: retained source detail
- review-bench.mts
- token-usage-report.mts
- .project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md
- graphify.mts
- _followups.md
- Eval Harness Skill
- Eval Harness Skill
- Pattern: retry a launch only on positive proof that the failure left nothing behind
- workflow-metrics-state.mts
- workspace-report.mts
- Observability Rules
- Performance Rules
- Testing Rules
- orca-assign.mts
- CI/CD & Deployment Rules
- workflow-metrics-report.test.mts
- orca-reconcile.test.mts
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
- .claude/agents/appetite-auditor.md
- /impact — Impact Analysis
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- post-edit-check.mts
- orca-eval-grader.mts
- workflow-metrics-state.test.mts
- bundle-sync.test.mts
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- skill-vendors.test.mts
- spawnSync
- Knowledge Graph
- Knowledge Graph
- Codex Orca coordinator parity: retained source evidence
- Model Routing Strategy
- orca-run.test.mts
- graphify-relations.mts
- workflow-contracts.test.mts
- facts-gather.mts
- token-tool.test.mts
- index.md
- /sync — Sync Tasks with Notion
- Security Reviewer
- Source-review supplement: unified-toon-config
- mcp-json-entry.test.mts
- browser-runtime.test.mts
- facts-gather.test.mts
- .project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- semver-range.mts
- createFactsGather
- README.md
- installed-upgrade.test.mts
- createTestDeps
- own
- PitchCompressApi
- setup-validator.mts
- Pattern: git run against a worker's tree executes worker code unless every command is guarded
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
- Source-review supplement: workflow-usage-capture
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- mcp-json-entry.mts
- mcp-vendors.mts
- Optional Orca vendor policy
- outcome-record.mts
- orca-launch-gate.test.mts
- Harness Integration Guide
- Codex handoff — start here
- Pattern: When aggregates can be undone, store where each record was counted, and never clamp
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- convertV2
- MCP servers: server list and access contract
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- legacy-upgrades/instruction-compression.md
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
- Compaction record: state-quoted-fonts
- node.mts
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
- FsDeps
- facts-deploy.mts
- Entity: Name
- facts-project.test.mts
- Compaction record: independent-rereview-catch-up
- .project/knowledge/decisions/kickoff-recovery-is-offered-only-for-missing-files-before-code-or-shaping.md
- ref_node_assert
- RuntimeDeps
- migrate.mts
- Bug: [Short Description]
- createProjectFacts
- consolidation-migrate.mts
- add-skill.test.mts
- Compaction record: orca-vendor-reconcile
- orca-apply.mts
- Issue: Title
- Pattern: Title
- Plan: 11-state-multi-page (Track A)
- .claude/agents/cross-pitch-conflict-checker.md
- files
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
- .claude/agents/security-reviewer.md
- .claude/skills/changelog/SKILL.md
- skill-vendors.mts
- Compaction record: workflow-usage-metrics
- .claude/skills/setup/SKILL.md
- facts-sql.test.mts
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- skill-sync.mts
- Build Error Resolver
- AGENTS.md
- .claude/agents/code-reviewer.md
- legacy-upgrade.mts
- makeSync
- legacy-upgrade.test.mts
- Decision Title
- Activities (in order)
- overview.md
- Lossless projection in replace-style upserts
- sync
- validate.test.mts
- orca-apply.test.mts
- .claude/agents/eval-runner.md
- Project Kickoff
- standalone
- workflow-doctor.mts
- orca-start-codex-hook.mts
- Pitch: 13-archify-local-reports
- Source-review supplement: state-ai-authoring
- Build Error Resolver
- Issue: A prose skill instruction referenced a CLI flag as if invocation arguments were already a clean single value, but they are free-form text
- Project Kickoff
- .claude/agents/architect.md
- changelog.mts
- stack.md
- workflow-capture.ts
- Steps
- bundle-sync.mts
- Compaction record: orca-vendor-dispatch
- .claude/agents/knowledge-historian.md
- Architectural Boundaries
- entry-import.test.mts
- .claude/agents/i18n-checker.md
- .claude/agents/cross-pitch-projector.md
- stuck-uphill-detector.mts
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- OpenCode + Orca Handoff
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- .claude/skills/eval-harness/SKILL.md
- Feature: [Feature Name]
- .claude/skills/project-kickoff/SKILL.md
- Compaction record: bundle-sync-marker-fix
- 2. Search by Scope
- detectProjectState
- Source-review supplement: instruction-compression
- Pattern: local eval data must be gitignored alongside the dataset specs
- /search — Search Project Knowledge
- Pattern: a source scanner fails closed on whatever it cannot read
- ADR-NNNN: [Decision Title]
- skill-sync.test.mts
- State report
- Hill chart: 13-archify-local-reports (Track A)
- Phase 1: Plan
- workflow-capture.mts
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
- Ship pitch
- StatLike
- Metrics report dimensions: retained source detail
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- Done Work
- Source-review supplement: workflow-usage-state
- project-state.mts
- Source-review supplement: fix-orca-dispatch-resume-gate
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
- Plan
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
- project-state.test.mts
- .project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md
- Source-review supplement: shape-lite
- Compaction record: fix-workflow-runner-env
- Project state report: retained source detail
- [2.41.0] - 2026-10-22
- /impact — Impact Analysis
- [2.47.0] - 2026-10-22
- .claude/skills/checkpoint/SKILL.md
- Shipped: 13-archify-local-reports, Track A
- AI Workflow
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
- Eval Harness
- /search — Search Project Knowledge
- parseRange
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
- .claude/agents/build-error-resolver.md
- [2.8.2] - 2026-09-26
- .claude/skills/bundle-sync/SKILL.md
- PitchArchiveApi
- .claude/skills/setup-validator/SKILL.md
- [2.8.3] - 2026-09-26
- Instance-managed skills
- Plan: {slug}
- .project/context/README.md
- Plan
- Shape
- Shipped: connected-memory-consolidation
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Status
- [2.30.1] - 2026-10-17
- [2.32.0] - 2026-10-19
- Closing criteria requiring an owner decision
- [2.8.4] - 2026-09-26
- Workflow usage metrics
- Source-review supplement: agent-model-sweep
- opencode.json
- Shape
- [2.34.0] - 2026-10-19
- [2.71.0] - 2026-12-08
- [2.73.0] - 2026-12-08
- Ship pitch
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
- Shape Lite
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
- Audit cycles 1–2 — 11-state-multi-page (Track A)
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
- Track ship records: connected-memory-consolidation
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
- .setup
- [2.22.5] - 2026-10-09
- [2.9.1] - 2026-10-07
- [2.59.0] - 2026-11-26
- [2.64.0] - 2026-11-28
- [2.65.1] - 2026-11-30
- [2.22.0] - 2026-10-09
- [2.51.0] - 2026-11-23
- Bundle Sync
- Architectural Principles
- [2.75.0] - 2026-12-10
- [2.27.0] - 2026-10-16
- [2.33.0] - 2026-10-19
- Critique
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
- Shape Lite
- .claude/skills/fix/SKILL.md
- [2.74.0] - 2026-12-09
- [2.73.1] - 2026-12-09
- [2.9.0] - 2026-10-07
- Architectural Principles
- Source-review supplement: ts-runtime-injection
- Source-review supplement: workflow-usage-metrics
- Setup Validator
- Testing
- Ship knowledge extraction and incident triage
- Live runs: state-ai-authoring
- .claude/skills/switch/SKILL.md
- Source-review supplement: toon-machine-data
- Architecture Review Process
- System Design Checklist
- Architecture Review Process
- System Design Checklist
- Hill chart: 11-state-multi-page (Track A)
- Hill chart: {slug}
- stripTypes
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- Common Patterns
- Project-Specific Architecture (Example)
- Audit cycle 2 — connected-memory-consolidation
- Log: 13-archify-local-reports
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
- `Positions` --references--> `receiptFor()`  [INFERRED]
  .project/pitches/11-state-multi-page/hill.md → ai-framework/scripts/facts-gather.mts
- `Scopes` --references--> `receiptFor()`  [INFERRED]
  .project/pitches/11-state-multi-page/SHIPPED-A.md → ai-framework/scripts/facts-gather.mts

## Import Cycles
- None detected.

## Communities (488 total, 134 thin omitted)

### Community 0 - "skill-registry.mts"
Cohesion: 0.09
Nodes (34): acquire(), cleanup(), codeOf(), Created, defaultDeps(), fromBase64(), Journal, json() (+26 more)

### Community 1 - "mcp.mts"
Cohesion: 0.04
Nodes (91): ACCESS_HOME_LABELS, ACCESS_PATH, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, AccessResult, AccessWrite, addVendorFindings() (+83 more)

### Community 2 - "Decision: the MCP server list in `ai-workflow.toon` is the control for every vendor (2.68.0–2.72.0)"
Cohesion: 0.03
Nodes (66): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References (+58 more)

### Community 3 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.06
Nodes (37): Add Skill, Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Consequences, Context (+29 more)

### Community 4 - "test-helpers.mts"
Cohesion: 0.04
Nodes (52): Fake, AccessFileData, CheckReportPrinted, ConnectReport, base, ConnectRun, mcpToon(), VENDOR_BY_COMMAND (+44 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (75): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+67 more)

### Community 6 - "orca-dispatch.mts"
Cohesion: 0.06
Nodes (57): homeLabel(), ACCESS_VENDOR, AccessPass, blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport(), coordinatorFinished() (+49 more)

### Community 7 - "flow-report.test.mts"
Cohesion: 0.12
Nodes (24): apply(), bytes(), FsOverrides, full(), generations(), group(), mutant(), NAMES (+16 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.08
Nodes (52): archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf(), CompactionContext, createPitchArchive(), archive() (+44 more)

### Community 10 - "main"
Cohesion: 0.15
Nodes (48): isBundleSetup(), readRegistry(), loadConfig(), inspectWorkflowEnv(), main(), absolute(), checkAgent(), checkCavemanState() (+40 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.05
Nodes (58): emptyCallout(), inert, inertProse(), allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus() (+50 more)

### Community 12 - ".project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md"
Cohesion: 0.05
Nodes (37): Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References, Summary, Decision, Decision: workflow checks treat the checked project as data (+29 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.09
Nodes (46): assertPinned(), buildModel(), DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory(), entry() (+38 more)

### Community 14 - "mcp-registry.mts"
Cohesion: 0.05
Nodes (41): cleanText(), CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, describeForm(), Doc, ENV_NAME (+33 more)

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
Nodes (35): JsonRemoveTarget, RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused() (+27 more)

### Community 21 - ".cursor/agents/architect.md"
Cohesion: 0.25
Nodes (7): Architecture Decision Records (ADRs), Backend Patterns, Common Patterns, Data Patterns, Frontend Patterns, Red Flags, Your Role

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.05
Nodes (43): valid(), measured(), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above), 2026-10-08 — stale `.state-stage` blocks --apply, Acknowledged → log.md (+35 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.08
Nodes (55): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+47 more)

### Community 24 - "token-usage-report.mts"
Cohesion: 0.07
Nodes (44): LedgerSpan, archifyInstalled(), formatTokens(), usd(), Cost, MESSAGES, RunOptions, UsageRow (+36 more)

### Community 25 - ".project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md"
Cohesion: 0.04
Nodes (49): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+41 more)

### Community 26 - "graphify.mts"
Cohesion: 0.05
Nodes (55): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+47 more)

### Community 27 - "_followups.md"
Cohesion: 0.03
Nodes (41): shape-lite, Ship pitch, State, Reports, Structure, Fix and rule, Issue: a loop that appends to a string and reads `s[s.length - 1]` is quadratic without any regex, Symptom (+33 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 29 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 30 - "Pattern: retry a launch only on positive proof that the failure left nothing behind"
Cohesion: 0.05
Nodes (41): Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives, Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23) (+33 more)

### Community 31 - "workflow-metrics-state.mts"
Cohesion: 0.07
Nodes (58): count(), date(), DECISIONS, DIMENSIONS, DROP_MARKER_FILE, DROPPED_REASONS, HEALTH, Interval (+50 more)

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
Cohesion: 0.22
Nodes (15): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+7 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-report.test.mts"
Cohesion: 0.08
Nodes (48): usageState(), Draft, DraftBlock, draftOf(), factOf(), fixture(), nativeAt(), rowsOf() (+40 more)

### Community 39 - "orca-reconcile.test.mts"
Cohesion: 0.05
Nodes (46): ADMIT_BUDGET_MS, admitDiff(), AdmitOptions, AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder (+38 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (34): buildSnapshot(), byteLength(), checkUsedAgainstSnapshot(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot (+26 more)

### Community 41 - "orca-eval-grader.test.mts"
Cohesion: 0.05
Nodes (39): DispatchOutcome, dispatchScope(), needsOutcome(), ReportOutcome, DATASET_FILE, GradeOptions, GradeReport, GraderLibraries (+31 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.11
Nodes (25): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+17 more)

### Community 43 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "session-ledger.mts"
Cohesion: 0.18
Nodes (24): appendLedgerRow(), code(), exact(), isVendor(), lastContext(), LEDGER_FILE, LEDGER_MAX_BYTES, LedgerEvent (+16 more)

### Community 46 - "config.test.mts"
Cohesion: 0.09
Nodes (19): REGISTRY_NAME, errorCodes, MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE, MCP_SERVER_ID, MCP_SOURCE (+11 more)

### Community 47 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.06
Nodes (57): How to improve this flow, applyInstall(), buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor() (+49 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (99): main(), McpDataRefusal, refuse(), RemoveCode, RemoveStatus, renderMigration(), APPLY_FIX_LINES, applyExitCode() (+91 more)

### Community 50 - "archify-draft.test.mts"
Cohesion: 0.10
Nodes (27): ARCHIFY_BIN, archifyCommands(), ArchifyDraftError, ChainLink, codeOf(), count(), countBy(), createExclusive() (+19 more)

### Community 51 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 52 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.08
Nodes (40): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+32 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.05
Nodes (72): Reconcile core (opt-in, library only), AdmittedWorker, Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult (+64 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (66): Agg, Bounds, cells(), child(), cmp(), count(), entries(), exactPhase() (+58 more)

### Community 56 - "post-edit-check.mts"
Cohesion: 0.20
Nodes (11): check(), fileUrl(), loadTypescript(), main(), Plain, resolveMain(), Fake, projectWithTypescript() (+3 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (67): Failure mode this prevents, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare() (+59 more)

### Community 58 - "workflow-metrics-state.test.mts"
Cohesion: 0.17
Nodes (14): SCHEMA_VERSION, apply(), at(), capture(), credited(), event(), fixture(), interval() (+6 more)

### Community 59 - "bundle-sync.test.mts"
Cohesion: 0.11
Nodes (29): ADD_SKILL, applyWith(), assertSyncRefuses(), commit(), __dirname, exists(), fixture(), git() (+21 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.07
Nodes (29): mode(), Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence, Compaction record: orca-vendor-foundation (+21 more)

### Community 62 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.03
Nodes (71): failure(), Consequences, Context, Decision, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Consequences (+63 more)

### Community 63 - "skill-vendors.test.mts"
Cohesion: 0.06
Nodes (28): copy(), deps, entries, ENTRY, Fixture, git(), POSITIVE, proven() (+20 more)

### Community 64 - "spawnSync"
Cohesion: 0.08
Nodes (27): fixture(), run(), flags, repo, script, testDeps, tmpdir(), CANARY (+19 more)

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
Nodes (40): dropHubTargets(), adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges() (+32 more)

### Community 71 - "workflow-contracts.test.mts"
Cohesion: 0.25
Nodes (7): auditRequirements(), buildRequirements(), { fs, path }, kickoffHeadings(), kickoffSection(), read(), ROOT

### Community 72 - "facts-gather.mts"
Cohesion: 0.07
Nodes (36): Depth, Fact, INERT, Limits, REPORT_DIRECTORY, Status, AGENT_PHASES, Answer (+28 more)

### Community 73 - "token-tool.test.mts"
Cohesion: 0.09
Nodes (23): CONFIG_PATH, encodeClaudeProjectPath(), MAX_OUTPUT_BYTES, OTHER_MODEL, archifyBin, base, claudeFor(), field() (+15 more)

### Community 74 - "index.md"
Cohesion: 0.04
Nodes (64): Consequences, Decision: how Orca starts automatically on workflow phases, Dependencies, Entity: Orca Policy loader (`.project/orchestration.json`), Interactions, Key APIs, Location, Notes (+56 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.06
Nodes (31): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+23 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - "Source-review supplement: unified-toon-config"
Cohesion: 0.15
Nodes (17): inspectConfig(), registerCoordinatorValidator(), registerEngineValidator(), registerIntegrationValidator(), Config schema (schemaVersion 2), Consequences, Historical contradictions, Critique history (+9 more)

### Community 78 - "mcp-json-entry.test.mts"
Cohesion: 0.09
Nodes (27): directory(), state(), JsonAddResult, NEW_FILE_MODE, ADDED, base, CURSOR, CURSOR_USER (+19 more)

### Community 79 - "browser-runtime.test.mts"
Cohesion: 0.11
Nodes (24): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+16 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.08
Nodes (23): Facts, STATUSES, api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote() (+15 more)

### Community 81 - ".project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md"
Cohesion: 0.12
Nodes (17): Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run, Limits (kept), Summary, Fix and rule, Issue: a worker that fails before it is claimed never gains load, so least-load picks it every time, Symptom, Fix (+9 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.06
Nodes (53): access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal(), assigned(), attemptOf(), base() (+45 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "semver-range.mts"
Cohesion: 0.11
Nodes (29): bump(), Comparator, compareVersions(), desugar(), holds(), isDigit(), isPlain(), low() (+21 more)

### Community 85 - "createFactsGather"
Cohesion: 0.16
Nodes (28): reportDirectory(), createFactsGather(), buildPages(), clean(), cli(), explainer(), gather(), label() (+20 more)

### Community 86 - "README.md"
Cohesion: 0.12
Nodes (16): Design notes, Managed-write safety and interrupted compaction, Set up, ccusage report, Token Consumption, Upgrading from the old collector, Checking a project without running its code, MCP servers: which vendor can reach what (+8 more)

### Community 87 - "installed-upgrade.test.mts"
Cohesion: 0.17
Nodes (19): `connect` (09b track B2), SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags (+11 more)

### Community 88 - "createTestDeps"
Cohesion: 0.04
Nodes (78): blocked(), blockedText(), deps, fixture(), run(), PHASES, prompt(), repo (+70 more)

### Community 89 - "own"
Cohesion: 0.26
Nodes (19): argumentsBlock(), envNeeds(), fetchJson(), getServer(), headerNeeds(), isDoc(), isExactVersion(), isRegistryName() (+11 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (33): MAX_LEDGER_BYTES, CONFIG_FILE, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf() (+25 more)

### Community 92 - "Pattern: git run against a worker's tree executes worker code unless every command is guarded"
Cohesion: 0.06
Nodes (31): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Decision, Decision: the workspace report only reads; the knowledge index drops derived data (+23 more)

### Community 93 - "Issue: a subagent's audit report contained numbers and names the code and the test run contradicted"
Cohesion: 0.05
Nodes (36): _comment, $schema, Contracts, Data grammar 1.0, Decision: TOON data grammar 1.0 for workflow-only data files, Why a second grammar, Decision: workflow data files use their own TOON grammar, separate from the configuration parser, Context (+28 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.10
Nodes (32): urlPath(), bunProbe, CaptureGroup, captureMiswirings, captureSettings(), captureWiring(), Check, checks() (+24 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.12
Nodes (16): Acknowledged (log.md), Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch), Audit cycles: connected-memory-consolidation, Audit-end gate (+8 more)

### Community 96 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 97 - "skill-defaults.test.mts"
Cohesion: 0.06
Nodes (34): CatalogEntry, catalogJson, cli(), CliOptions, defaultDeps(), defaultRegistry, DefaultReport, isRecord() (+26 more)

### Community 98 - "config.mts"
Cohesion: 0.06
Nodes (56): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, errorCode(), expectBoolean() (+48 more)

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

### Community 106 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.10
Nodes (24): argumentsOf(), capture(), captureWorkflowEvent(), diagnostic(), main(), resolvePhaseContext(), captureFixture(), raw() (+16 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.07
Nodes (55): Assignment, DispatchOptions, dispatchWithRetries(), report(), bad(), checkCatalog(), CliError, collectInput() (+47 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - "mcp-json-entry.mts"
Cohesion: 0.24
Nodes (20): addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonRemoveResult, locate() (+12 more)

### Community 111 - "mcp-vendors.mts"
Cohesion: 0.04
Nodes (84): absentWithLegacy(), advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig, CodexProbeEntry (+76 more)

### Community 112 - "Optional Orca vendor policy"
Cohesion: 0.12
Nodes (19): Choose the script runtime, Configuration, Model configuration, Orca mode (multi-agent), claude(), Fix table, Automatic start (every workflow phase), Codex startup and coordinator preparation (+11 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (44): DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveRefs(), DeriveResult, extractPathMentions(), isRegularFile() (+36 more)

### Community 114 - "orca-launch-gate.test.mts"
Cohesion: 0.11
Nodes (19): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+11 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.17
Nodes (12): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+4 more)

### Community 116 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 117 - "Pattern: When aggregates can be undone, store where each record was counted, and never clamp"
Cohesion: 0.04
Nodes (62): Consequences, Decision, Decision: the pinned ccusage report is the only token source, Summary, Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary (+54 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "convertV2"
Cohesion: 0.12
Nodes (17): Built, convertV2(), unsupportedVersion(), ConfigModel, ModelEntry, orca-role-pools followups (shipped 2026-10-17, v2.27.0), Follow-ups and historical limits, Historical contradictions (+9 more)

### Community 121 - "MCP servers: server list and access contract"
Cohesion: 0.15
Nodes (17): Access data: `.project/mcp/access.json`, `check`: probes, `list --json`, MCP servers: server list and access contract, `migrate` from the 09a registry, Names only, Reading rules, `recover` (+9 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.11
Nodes (16): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility, Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit (+8 more)

### Community 125 - "legacy-upgrades/instruction-compression.md"
Cohesion: 0.11
Nodes (14): Audit, Audit, Execute, Optional Orca coordination, Audit, Execute, Optional Orca coordination, Issue: a killed in-place mutation script leaves the source mutated (+6 more)

### Community 126 - "/setup — Project Setup & Context Generation"
Cohesion: 0.10
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.07
Nodes (59): authorizedPathsOverlap(), canonical(), ClaimResult, COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger(), acquireIntegration(), acquireLock() (+51 more)

### Community 128 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 129 - "types.mts"
Cohesion: 0.05
Nodes (59): main(), commandOf(), defaultDeps(), freeOpencodePort(), FreeOptions, FreeResult, FreeStatus, isServe() (+51 more)

### Community 130 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.08
Nodes (29): Decision, Decision: 2.65.0 fixes only the three reported bugs, Lesson, Limits and open items, References, Summary, Decision, Decision: 2.65.1 makes workflow tests pass in installed projects by copying only shipped files (+21 more)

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

### Community 135 - "orca-diff-admit.test.mts"
Cohesion: 0.08
Nodes (18): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+10 more)

### Community 136 - "config-migrate.test.mts"
Cohesion: 0.11
Nodes (11): BACKUP_DIR, STATE_FILE, after(), deps, LEGACY, MCP_TOON, POLICY, project() (+3 more)

### Community 137 - "Compaction record: state-quoted-fonts"
Cohesion: 0.10
Nodes (18): Historical naming, Mutation proof, Review and verification chronology, Scope and problem, Source-review supplement: state-quoted-fonts, Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26 (+10 more)

### Community 138 - "node.mts"
Cohesion: 0.06
Nodes (23): Event, here, PluginRun, pluginUrl, testDeps, ToolHook, V1Hooks, boundedClose() (+15 more)

### Community 139 - "toon-data.mts"
Cohesion: 0.13
Nodes (27): DATA_GRAMMAR_VERSION, DataError, DataProblem, encodeArray(), encodeObject(), EncodeOutcome, fail(), FORBIDDEN_DATA_KEYS (+19 more)

### Community 140 - "data-file.mts"
Cohesion: 0.08
Nodes (49): What to do, candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult (+41 more)

### Community 141 - "pitch-archive.test.mts"
Cohesion: 0.26
Nodes (14): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), killMidTransaction(), placeLedger() (+6 more)

### Community 142 - "connected-memory-consolidation"
Cohesion: 0.15
Nodes (7): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, baseline.mts, Measurement scripts: connected-memory-consolidation, precision.mts, connected-memory-consolidation

### Community 143 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.06
Nodes (44): boundedInteger(), cli(), Coordinator, defaultDeps(), errorCode(), hasKeys(), inspectPath(), isRecord() (+36 more)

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
Nodes (59): project(), tmpdir(), What it reads, and what it never does, Guards and Fixes, fixture(), tmpdir(), withCli(), write() (+51 more)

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

### Community 154 - ".project/knowledge/decisions/kickoff-recovery-is-offered-only-for-missing-files-before-code-or-shaping.md"
Cohesion: 0.11
Nodes (17): Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References, Summary, Why not the alternatives, Decision: setup detects the project state and asks when it cannot be sure, Limits (+9 more)

### Community 155 - "ref_node_assert"
Cohesion: 0.04
Nodes (38): AGENTS_DIR, ALLOWED_PROFILES, BUNDLE_ROOT, testDeps, ALLOWED, BUNDLE_DIRS, deps, ENTRY_FILES (+30 more)

### Community 156 - "RuntimeDeps"
Cohesion: 0.21
Nodes (10): Fake, Context, ApplyOptions, Ctx, RollbackOptions, RuntimeDeps, RegistryApi, report (+2 more)

### Community 157 - "migrate.mts"
Cohesion: 0.22
Nodes (18): ConfigMigration, addMissingHooks(), Change, EntryMigration, FILES, groupScripts(), isRecord(), migrateHooks() (+10 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "createProjectFacts"
Cohesion: 0.19
Nodes (28): Project depth (pitch `state-project-depth`), createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces(), expandWorkspace(), fileExists() (+20 more)

### Community 160 - "consolidation-migrate.mts"
Cohesion: 0.08
Nodes (48): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES (+40 more)

### Community 161 - "add-skill.test.mts"
Cohesion: 0.08
Nodes (36): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here (+28 more)

### Community 162 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 163 - "orca-apply.mts"
Cohesion: 0.10
Nodes (33): AdmittedEntry, applyAdmitted(), ApplyResult, entryPaths(), ENV_ALLOWLIST, errorCode(), Fail, git() (+25 more)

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

### Community 168 - "files"
Cohesion: 0.13
Nodes (14): files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use (+6 more)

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
Nodes (26): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+18 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "runDirect"
Cohesion: 0.06
Nodes (46): OpenCode agent id, request ids and releasing workers, BriefResult, CONTROL, defaultDeps(), Env, evaluateLaunch(), isWorkerContext(), Json (+38 more)

### Community 176 - "Pitch Compress"
Cohesion: 0.07
Nodes (27): Pitch Compress, decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script) (+19 more)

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

### Community 182 - ".claude/agents/security-reviewer.md"
Cohesion: 0.08
Nodes (12): Dependency Security, Manage MCP, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules, After Approved Remediation (+4 more)

### Community 183 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 184 - "skill-vendors.mts"
Cohesion: 0.11
Nodes (26): projectVendors(), context(), Registry, RegistryEntry, snapshot, AdapterFile, cursorMirrors(), defaultDeps() (+18 more)

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 186 - ".claude/skills/setup/SKILL.md"
Cohesion: 0.09
Nodes (16): setup, Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status (+8 more)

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

### Community 191 - "skill-sync.mts"
Cohesion: 0.10
Nodes (21): checkCollisions(), CONFIG_NAMES, { context, digest, json, snapshot, readRegistry, transact, resolveFile }, defaultDeps(), { discoverVendors, adapters }, FormatResult, Formatter, main() (+13 more)

### Community 192 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 193 - "AGENTS.md"
Cohesion: 0.13
Nodes (13): Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+5 more)

### Community 194 - ".claude/agents/code-reviewer.md"
Cohesion: 0.08
Nodes (21): Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists, Approval criteria (+13 more)

### Community 195 - "legacy-upgrade.mts"
Cohesion: 0.17
Nodes (30): projectNames(), readProjectBytes(), readProjectText(), RecordMeta, deriveOutcomeRefs(), destinationPath(), destinationRefusal(), apply() (+22 more)

### Community 196 - "makeSync"
Cohesion: 0.16
Nodes (36): argValue(), codeOf(), commandFailure(), main(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath() (+28 more)

### Community 197 - "legacy-upgrade.test.mts"
Cohesion: 0.15
Nodes (16): bodyHashOf(), MAX_LEGACY_SCAN_BYTES, MAX_RECEIPT_BYTES, applyDeps, approvalOptions, approvedFixture(), base, driftFixture() (+8 more)

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.12
Nodes (16): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+8 more)

### Community 200 - "overview.md"
Cohesion: 0.06
Nodes (24): Critique, Shape, Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use (+16 more)

### Community 201 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 202 - "sync"
Cohesion: 0.08
Nodes (29): Beyond the core pipeline, The pipeline, Entry fingerprints, `install`, Official MCP registry: `find`, `inspect`, `install` (09b track B1), Ownership ledger: `.project/mcp/managed.json`, Removal journal: `.project/mcp/journal.json`, `sync --apply --plan <digest>` (09b track A2b) (+21 more)

### Community 203 - "validate.test.mts"
Cohesion: 0.09
Nodes (24): ADAPTERS, boundaryFindings(), files, root, SKIP, sources, testDeps, tmpdir() (+16 more)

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
Cohesion: 0.12
Nodes (22): hasRawHook(), HOOK_EVENTS, HOOK_START, hooksDir(), LEGACY_HOOK_EVENTS, expectedVendors(), hasOnlyKeys(), isAccessCheckedAt() (+14 more)

### Community 209 - "orca-start-codex-hook.mts"
Cohesion: 0.23
Nodes (12): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+4 more)

### Community 210 - "Pitch: 13-archify-local-reports"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 13-archify-local-reports, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 211 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.15
Nodes (13): value(), slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Knowledge and lessons, Live harness and matrix (+5 more)

### Community 212 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 213 - "Issue: A prose skill instruction referenced a CLI flag as if invocation arguments were already a clean single value, but they are free-form text"
Cohesion: 0.22
Nodes (10): Bundle default skills, Caveman mode, Coverage: every skill and every agent, extractInvocationArg(), Issue: A prose skill instruction referenced a CLI flag as if invocation arguments were already a clean single value, but they are free-form text, Prevention, Related, Root Cause (+2 more)

### Community 214 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 215 - ".claude/agents/architect.md"
Cohesion: 0.20
Nodes (7): Architecture Decision Records (ADRs), Current Architecture, Key Design Decisions, Project-Specific Architecture (Example), Red Flags, Scalability Plan, Your Role

### Community 216 - "changelog.mts"
Cohesion: 0.26
Nodes (15): allArgs(), arg(), buildEntry(), bump(), codeOf(), EntryParts, fail(), insertEntry() (+7 more)

### Community 217 - "stack.md"
Cohesion: 0.10
Nodes (16): ui-design, AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages (+8 more)

### Community 218 - "workflow-capture.ts"
Cohesion: 0.23
Nodes (12): CAPTURED_EVENTS, hook(), recordCapture(), skillPayload(), subscribe(), V1PluginContext, V1ToolInput, V2Event (+4 more)

### Community 219 - "Steps"
Cohesion: 0.06
Nodes (27): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+19 more)

### Community 220 - "bundle-sync.mts"
Cohesion: 0.11
Nodes (17): BaseLookup, classify(), colors, Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES, Manifest (+9 more)

### Community 221 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 222 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 223 - "Architectural Boundaries"
Cohesion: 0.11
Nodes (14): impact, App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose (+6 more)

### Community 224 - "entry-import.test.mts"
Cohesion: 0.14
Nodes (15): BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, outsideCode(), resolveClaudeEntry(), __dirname (+7 more)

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
Cohesion: 0.08
Nodes (25): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), partial(), Next steps (what a sync cannot do for the project) (+17 more)

### Community 229 - "OpenCode + Orca Handoff"
Cohesion: 0.12
Nodes (14): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+6 more)

### Community 230 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.02
Nodes (92): Consequences, Context, Decision, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Decision: shared compaction recovery context and trusted directories, Decision and consequences, Decision: Inode anchoring and stable-inode locks (+84 more)

### Community 232 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 233 - ".claude/skills/project-kickoff/SKILL.md"
Cohesion: 0.07
Nodes (21): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records, Core Capabilities (+13 more)

### Community 234 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.11
Nodes (16): Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix, Compaction record: bundle-sync-marker-fix, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification (+8 more)

### Community 235 - "2. Search by Scope"
Cohesion: 0.18
Nodes (11): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Knowledge (`/search knowledge "query"`) (+3 more)

### Community 236 - "detectProjectState"
Cohesion: 0.25
Nodes (16): checkedDirectory(), detectProjectState(), errorCode(), hasBundleSetup(), inspectRelative(), isProjectFile(), main(), probeDraft() (+8 more)

### Community 237 - "Source-review supplement: instruction-compression"
Cohesion: 0.13
Nodes (15): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+7 more)

### Community 238 - "Pattern: local eval data must be gitignored alongside the dataset specs"
Cohesion: 0.04
Nodes (56): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship` (+48 more)

### Community 239 - "/search — Search Project Knowledge"
Cohesion: 0.10
Nodes (20): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Date filter (`since:`) (+12 more)

### Community 240 - "Pattern: a source scanner fails closed on whatever it cannot read"
Cohesion: 0.06
Nodes (29): Consequences, Decision, Decision: how the runtime boundary is validated, Summary, Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs (+21 more)

### Community 241 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 242 - "skill-sync.test.mts"
Cohesion: 0.20
Nodes (12): discoverFormatter(), formatFiles(), captureDeps(), { context, snapshot }, fixture(), git(), here, installFakePrettier() (+4 more)

### Community 243 - "State report"
Cohesion: 0.20
Nodes (10): Facts contract (`schemaVersion: 1`), Failure modes, How it is run here, Ownership and reset, Pages (pitch `11-state-multi-page`), Pinned Archify, Related, Run it (+2 more)

### Community 244 - "Hill chart: 13-archify-local-reports (Track A)"
Cohesion: 0.33
Nodes (5): Hill chart: 13-archify-local-reports (Track A), Hill positions reference, Positions, Stuck-uphill watch, Track B positions

### Community 245 - "Phase 1: Plan"
Cohesion: 0.13
Nodes (15): 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order), Adaptive plan size (+7 more)

### Community 246 - "workflow-capture.mts"
Cohesion: 0.12
Nodes (29): Activity, AgentKind, boundedText(), CAPTURE_MESSAGES, CaptureEvent, CaptureResolver, claudeActivity(), claudeTurn() (+21 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (75): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, LedgerV2, AcceptedGap, assertPlainPath(), buildLedger(), checkDestination() (+67 more)

### Community 248 - "Shipped: consolidation-schemas"
Cohesion: 0.25
Nodes (8): Approval and closure, Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, Scope reconciliation, Shipped: consolidation-schemas, Verification and its limits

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
Cohesion: 0.07
Nodes (38): Probe child process policy, refusal(), absolutePathEntries(), byteLength(), CALL_TIMEOUT_MS, CALLS, cli(), Context (+30 more)

### Community 255 - "Compaction record: ts-runtime-injection"
Cohesion: 0.25
Nodes (8): Compaction record: ts-runtime-injection, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 256 - "flow-render.mts"
Cohesion: 0.09
Nodes (34): TokenCell, Cellish, checked(), esc(), FILE_NAMES, flatten(), GENERATOR, MARKER_LINE() (+26 more)

### Community 257 - "Ship pitch"
Cohesion: 0.25
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 258 - "StatLike"
Cohesion: 0.22
Nodes (8): Existing, Prior, Pinned, PinnedDirectory, ensureParents(), Location, Location, StatLike

### Community 259 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 260 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.05
Nodes (35): Evidence, How to apply, Pattern: when a doc says "same as before", test every member of the set, Summary, Pattern: a golden dataset case counts only when a named test passes — and a skip is not a pass, Related, Summary, The Pattern (+27 more)

### Community 261 - "Done Work"
Cohesion: 0.07
Nodes (30): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+22 more)

### Community 262 - "Source-review supplement: workflow-usage-state"
Cohesion: 0.13
Nodes (16): FsConstants, recordDroppedCapture(), memoryLease(), From workflow-usage-state (2026-10-20), Audit triage, Contract and code, Design decisions, Deviations from plan (+8 more)

### Community 263 - "project-state.mts"
Cohesion: 0.14
Nodes (14): BUNDLE_ROOT, evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, IGNORED_FILES, MAX_SCAN_ENTRIES, OS_METADATA, PROJECT_EXTENSIONS (+6 more)

### Community 264 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 266 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 268 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 269 - "flow-report.mts"
Cohesion: 0.09
Nodes (39): REASONS, Format, renderFormats(), applyReport(), Chain, Collected, collectSources(), failure() (+31 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.14
Nodes (14): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+6 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.10
Nodes (19): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+11 more)

### Community 274 - "Shipped: installed-sync"
Cohesion: 0.25
Nodes (8): Approval and closure, Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, Scope reconciliation, Shipped: installed-sync, Verification and its limits

### Community 275 - "Plan"
Cohesion: 0.14
Nodes (9): Plan, Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit (+1 more)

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
Nodes (21): InstalledAgentsOptions, MAX_OUTPUT_BYTES, Run, RunOptions, StartOptions, base, clock(), CONCISE_CLOSED (+13 more)

### Community 285 - "Compaction record: readme-split"
Cohesion: 0.12
Nodes (14): Audit evidence and exclusions, Checker limits and review provenance, Documentation ownership, Source-review supplement: readme-split, Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+6 more)

### Community 286 - "project-state.test.mts"
Cohesion: 0.16
Nodes (17): MAX_SCAN_DEPTH, accessSync(), addFile(), bundle, bundleSetup, copyInstalledFiles(), copySourceFolder(), deps (+9 more)

### Community 287 - ".project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md"
Cohesion: 0.04
Nodes (57): Alternatives Considered, Consequences, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status, When to Revisit (+49 more)

### Community 288 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 289 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.12
Nodes (15): Acknowledged items and verification limits, Audit provenance, Implementation and fixture lessons, Source-review supplement: fix-workflow-runner-env, Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+7 more)

### Community 290 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 292 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 294 - ".claude/skills/checkpoint/SKILL.md"
Cohesion: 0.22
Nodes (5): checkpoint, /checkpoint — Save Pitch Progress, Steps, /checkpoint — Save Pitch Progress, Steps

### Community 295 - "Shipped: 13-archify-local-reports, Track A"
Cohesion: 0.22
Nodes (8): Audit, Doc updates, Followups generated, No-gos honored, Rabbit holes, Scopes, Shipped: 13-archify-local-reports, Track A, Verification

### Community 296 - "AI Workflow"
Cohesion: 0.15
Nodes (13): AI Workflow, Configuration, Contributing, Documentation, Features, How it works, License, Project layout (+5 more)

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

### Community 309 - "Eval Harness"
Cohesion: 0.18
Nodes (11): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+3 more)

### Community 310 - "/search — Search Project Knowledge"
Cohesion: 0.14
Nodes (10): search, Date filter (`since:`), Decision filter (`decision:`), Error filter (`error:`), Important Rules, /search — Search Project Knowledge, Search Tips, Special Filters (+2 more)

### Community 311 - "parseRange"
Cohesion: 0.20
Nodes (11): engineRange, parseRange(), Decisions and deviations, Followups, Historical verification, Limits and no-gos, Problem and design, Review chronology (+3 more)

### Community 312 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 315 - "orca-start.mts"
Cohesion: 0.11
Nodes (28): Receipt, ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget, decideStart(), Env, hasNormalBypass() (+20 more)

### Community 317 - "Phase 5: Cooldown"
Cohesion: 0.06
Nodes (27): Cooldown, 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order) (+19 more)

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 319 - "Shipped: connected-process-graph"
Cohesion: 0.25
Nodes (8): Approval and closure, Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, Scope reconciliation, Shipped: connected-process-graph, Verification and its limits

### Community 320 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 325 - ".claude/skills/bundle-sync/SKILL.md"
Cohesion: 0.16
Nodes (7): Bundle Sync, Bundle Sync, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares, ts-runtime-injection

### Community 327 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 329 - "Instance-managed skills"
Cohesion: 0.22
Nodes (9): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+1 more)

### Community 330 - "Plan: {slug}"
Cohesion: 0.22
Nodes (8): Exit criteria per scope (machine-checkable, ≥1 per scope), Living-spec deviations log, Parallel dispatch plan, Plan: {slug}, Risks (inherited from pitch rabbit holes), S1 — {name}, Scopes, Wireframes (UI scopes only, light)

### Community 332 - "Plan"
Cohesion: 0.25
Nodes (8): Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit, When to use

### Community 333 - "Shape"
Cohesion: 0.25
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 334 - "Shipped: connected-memory-consolidation"
Cohesion: 0.40
Nodes (5): Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts

### Community 338 - "Status"
Cohesion: 0.25
Nodes (8): Active pitches, /cooldown due now (28 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped), Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 341 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 343 - "Workflow usage metrics"
Cohesion: 0.29
Nodes (7): Bounds and failures, Hook-to-event mapping (planned), Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics

### Community 344 - "Source-review supplement: agent-model-sweep"
Cohesion: 0.18
Nodes (12): extractAgentProfile(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits, Historical contradictions, Knowledge and lessons, No-gos and resolved rabbit holes (+4 more)

### Community 345 - "opencode.json"
Cohesion: 0.29
Nodes (5): agent, instructions, model, plugin, $schema

### Community 346 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 350 - "Ship pitch"
Cohesion: 0.29
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 355 - "knowledge"
Cohesion: 0.09
Nodes (24): Knowledge Graph, Event contract, knowledge(), outcome(), docs(), missingSkillIgnoreRules(), Step 5b: Build the Knowledge Graph, What this project uses (+16 more)

### Community 360 - "docs-links.mts"
Cohesion: 0.20
Nodes (14): CLI, grader and live-smoke status, anchorsOf(), BrokenLink, checkLinks(), collect(), defaultDeps(), LinkReport, linksOf() (+6 more)

### Community 366 - "Shape Lite"
Cohesion: 0.29
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 369 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 370 - "Pitch: 11-state-multi-page"
Cohesion: 0.06
Nodes (33): preview(), State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the page drafts, Step 4 — Validate every page, then deliver, Step 5 — Report, What this skill never touches (+25 more)

### Community 372 - "Source-review supplement: state-fragment-sanitizer"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Design decisions, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-fragment-sanitizer, Standing constraints (+2 more)

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (31): [1.0.0] - 2026-09-23, [1.2.1] - 2026-09-23, [2.14.0] - 2026-10-08, [2.17.0] - 2026-10-08, [2.22.1] - 2026-10-09, [2.22.2] - 2026-10-09, [2.23.0] - 2026-10-16, [2.31.6] - 2026-10-19 (+23 more)

### Community 382 - ".project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md"
Cohesion: 0.06
Nodes (33): Issue: hand-written fixtures that list the contract broke four times as the contract grew, What helped, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary (+25 more)

### Community 394 - "Audit cycles 1–2 — 11-state-multi-page (Track A)"
Cohesion: 0.29
Nodes (6): Audit cycles 1–2 — 11-state-multi-page (Track A), code-reviewer, cross-pitch-conflict-checker, Evidence, security-reviewer, test-coverage-checker

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 403 - "Source-review supplement: orca-vendor-orchestration"
Cohesion: 0.40
Nodes (5): Closure and provenance, Configuration and coordination boundaries, Historical feasibility, Source-review supplement: orca-vendor-orchestration, Validation boundaries

### Community 415 - "Track ship records: connected-memory-consolidation"
Cohesion: 0.29
Nodes (7): Approval receipt (p1.approved.toon), Approval receipt (p2a.approved.toon), Approval receipt (p2d.approved.toon), P1 connected-process-graph, P2a consolidation-schemas, P2d installed-sync, Track ship records: connected-memory-consolidation

### Community 423 - "Rule: workflow-only data that agents load starts as TOON"
Cohesion: 0.50
Nodes (4): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold)

### Community 427 - ".setup"
Cohesion: 0.40
Nodes (4): V1Plugin, withPlugin(), Location, Responsibilities

### Community 435 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 436 - "Architectural Principles"
Cohesion: 0.33
Nodes (6): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles

### Community 440 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 442 - "Pitch compaction: retained delivery and safety history"
Cohesion: 0.29
Nodes (7): Audit failures, fixes and confidence, Build verification and unique lessons, Followups, version and later narrative, Pitch compaction: retained delivery and safety history, Preservation and deletion contract, Scope and eligibility, Shared machinery and generated context

### Community 449 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 456 - "Shape Lite"
Cohesion: 0.33
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 457 - ".claude/skills/fix/SKILL.md"
Cohesion: 0.13
Nodes (11): fix, 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix, 1. Triage (gated), 2. Build → Audit → Ship (+3 more)

### Community 461 - "Architectural Principles"
Cohesion: 0.33
Nodes (6): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles

### Community 462 - "Source-review supplement: ts-runtime-injection"
Cohesion: 0.33
Nodes (6): Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons

### Community 463 - "Source-review supplement: workflow-usage-metrics"
Cohesion: 0.33
Nodes (6): Audit triage and provenance, Contract limits (historical), Historical counts, Limitations, Scope and revision, Source-review supplement: workflow-usage-metrics

### Community 464 - "Setup Validator"
Cohesion: 0.40
Nodes (5): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks

### Community 465 - "Testing"
Cohesion: 0.40
Nodes (5): Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options, Testing, Why some tests stay slow

### Community 466 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 467 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 468 - ".claude/skills/switch/SKILL.md"
Cohesion: 0.18
Nodes (7): switch, Parallel pitches, Steps, /switch — Switch Pitches, Parallel pitches, Steps, /switch — Switch Pitches

### Community 469 - "Source-review supplement: toon-machine-data"
Cohesion: 0.25
Nodes (8): Build decisions and deviations, Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data, What shipped

### Community 470 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 471 - "System Design Checklist"
Cohesion: 0.40
Nodes (5): Functional Requirements, Non-Functional Requirements, Operations, System Design Checklist, Technical Design

### Community 472 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 473 - "System Design Checklist"
Cohesion: 0.40
Nodes (5): Functional Requirements, Non-Functional Requirements, Operations, System Design Checklist, Technical Design

### Community 474 - "Hill chart: 11-state-multi-page (Track A)"
Cohesion: 0.40
Nodes (4): Hill chart: 11-state-multi-page (Track A), Hill positions reference, Positions, Stuck-uphill watch

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 476 - "stripTypes"
Cohesion: 0.50
Nodes (4): capabilityMutant(), mutant(), failOpenMutant(), stripTypes()

### Community 479 - "Common Patterns"
Cohesion: 0.50
Nodes (4): Backend Patterns, Common Patterns, Data Patterns, Frontend Patterns

### Community 480 - "Project-Specific Architecture (Example)"
Cohesion: 0.50
Nodes (4): Current Architecture, Key Design Decisions, Project-Specific Architecture (Example), Scalability Plan

### Community 481 - "Audit cycle 2 — connected-memory-consolidation"
Cohesion: 0.50
Nodes (4): audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, Must-fix, Should-fix (all fixed, each with a test)

## Knowledge Gaps
- **4188 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4183 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4643 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **134 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `skill-registry.mts`, `mcp.mts`, `test-helpers.mts`, `Followups`, `orca-dispatch.mts`, `flow-report.test.mts`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `config-migrate.mts`, `mcp-registry.mts`, `token-tool.mts`, `mcp-remove.mts`, `review-bench.mts`, `token-usage-report.mts`, `graphify.mts`, `workflow-metrics-state.mts`, `workspace-report.mts`, `workflow-metrics-report.test.mts`, `orca-reconcile.test.mts`, `orca-contract.mts`, `orca-eval-grader.test.mts`, `session-ledger.mts`, `config.test.mts`, `mcp-install.mts`, `mcp-sync.mts`, `archify-draft.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `post-edit-check.mts`, `orca-eval-grader.mts`, `workflow-metrics-state.test.mts`, `skill-vendors.test.mts`, `spawnSync`, `orca-run.test.mts`, `graphify-relations.mts`, `facts-gather.mts`, `token-tool.test.mts`, `index.md`, `mcp-json-entry.test.mts`, `browser-runtime.test.mts`, `orca-dispatch.test.mts`, `createTestDeps`, `setup-validator.mts`, `workflow-doctor.test.mts`, `skill-defaults.test.mts`, `config.mts`, `orca-run.mts`, `mcp-json-entry.mts`, `mcp-vendors.mts`, `outcome-record.mts`, `orca-launch-gate.test.mts`, `Codex handoff — start here`, `MCP servers: server list and access contract`, `orca-ledger.mts`, `types.mts`, `pre-ship-verify.mts`, `orca-diff-admit.test.mts`, `config-migrate.test.mts`, `node.mts`, `data-file.mts`, `orca-policy.mts`, `FsDeps`, `facts-project.test.mts`, `ref_node_assert`, `migrate.mts`, `consolidation-migrate.mts`, `add-skill.test.mts`, `orca-apply.mts`, `add-skill.mts`, `runDirect`, `skill-vendors.mts`, `skill-sync.mts`, `legacy-upgrade.mts`, `legacy-upgrade.test.mts`, `validate.test.mts`, `orca-apply.test.mts`, `workflow-doctor.mts`, `orca-start-codex-hook.mts`, `Source-review supplement: state-ai-authoring`, `changelog.mts`, `bundle-sync.mts`, `entry-import.test.mts`, `stuck-uphill-detector.mts`, `Pattern: a source scanner fails closed on whatever it cannot read`, `skill-sync.test.mts`, `workflow-capture.mts`, `pitch-compress.mts`, `metrics-lock.test.mts`, `orca-preflight.mts`, `Compaction record: ts-runtime-injection`, `project-state.mts`, `flow-report.mts`, `orca-start.test.mts`, `project-state.test.mts`, `orca-start.mts`, `knowledge`, `docs-links.mts`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4188 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skill-registry.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.08686868686868687 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `[2.44.0] - 2026-10-22`, `[2.19.1] - 2026-10-08`, `_followups.md`, `[1.1.0] - 2026-09-23`, `[2.16.0] - 2026-10-08`, `[2.16.2] - 2026-10-08`, `[2.26.0] - 2026-10-16`, `[2.24.0] - 2026-10-16`, `[2.28.0] - 2026-10-16`, `[2.41.0] - 2026-10-22`, `[2.47.0] - 2026-10-22`, `[2.35.0] - 2026-10-20`, `[2.31.5] - 2026-10-18`, `[2.64.1] - 2026-11-29`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.37.0] - 2026-10-20`, `[2.50.3] - 2026-11-23`, `[2.8.6] - 2026-09-28`, `[2.8.2] - 2026-09-26`, `[2.8.3] - 2026-09-26`, `[2.4.0] - 2026-09-25`, `[2.30.1] - 2026-10-17`, `[2.32.0] - 2026-10-19`, `[2.8.4] - 2026-09-26`, `[2.34.0] - 2026-10-19`, `[2.71.0] - 2026-12-08`, `[2.73.0] - 2026-12-08`, `[2.46.0] - 2026-10-22`, `[2.11.1] - 2026-10-08`, `[2.18.0] - 2026-10-08`, `[2.15.1] - 2026-10-08`, `[2.0.0] - 2026-09-23`, `[2.48.0] - 2026-10-22`, `[2.57.0] - 2026-11-25`, `[2.21.0] - 2026-10-09`, `[2.22.4] - 2026-10-09`, `[2.13.0] - 2026-10-08`, `[2.59.2] - 2026-11-26`, `[2.31.7] - 2026-10-19`, `[2.19.0] - 2026-10-08`, `[2.8.5] - 2026-09-26`, `[2.20.0] - 2026-10-08`, `[2.60.0] - 2026-11-27`, `[2.20.1] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[2.53.0] - 2026-11-24`, `[2.58.1] - 2026-11-26`, `[2.62.0] - 2026-11-28`, `[2.31.0] - 2026-10-17`, `[2.42.0] - 2026-10-22`, `[2.1.0] - 2026-09-23`, `[2.68.0] - 2026-12-08`, `[1.1.1] - 2026-09-23`, `[2.72.0] - 2026-12-08`, `[2.31.3] - 2026-10-18`, `[2.77.0] - 2026-12-10`, `[2.29.0] - 2026-10-17`, `[2.8.0] - 2026-09-25`, `[2.8.1] - 2026-09-25`, `[2.37.1] - 2026-10-20`, `[2.48.1] - 2026-10-22`, `[2.30.0] - 2026-10-17`, `[2.50.1] - 2026-10-23`, `[2.36.0] - 2026-10-20`, `[2.3.0] - 2026-09-24`, `[2.31.2] - 2026-10-18`, `[2.39.0] - 2026-10-21`, `[2.45.1] - 2026-10-22`, `[2.11.0] - 2026-10-08`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.38.0] - 2026-10-21`, `[1.2.0] - 2026-09-23`, `[2.50.2] - 2026-11-23`, `[2.63.0] - 2026-11-28`, `[2.2.0] - 2026-09-23`, `[2.52.1] - 2026-11-24`, `[2.31.1] - 2026-10-18`, `[2.47.1] - 2026-10-22`, `[2.0.1] - 2026-09-23`, `[2.12.0] - 2026-10-08`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.18.1] - 2026-10-08`, `[2.16.1] - 2026-10-08`, `[2.56.0] - 2026-11-25`, `[2.10.0] - 2026-10-07`, `[2.22.5] - 2026-10-09`, `[2.9.1] - 2026-10-07`, `[2.59.0] - 2026-11-26`, `[2.64.0] - 2026-11-28`, `[2.65.1] - 2026-11-30`, `[2.22.0] - 2026-10-09`, `[2.51.0] - 2026-11-23`, `[2.75.0] - 2026-12-10`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.35.1] - 2026-10-20`, `[2.49.0] - 2026-10-23`, `[2.59.1] - 2026-11-26`, `[2.66.0] - 2026-12-08`, `[2.55.0] - 2026-11-25`, `[2.58.0] - 2026-11-26`, `[2.67.0] - 2026-12-08`, `[2.76.0] - 2026-12-10`, `[2.61.0] - 2026-11-28`, `[2.69.0] - 2026-12-08`, `[2.31.4] - 2026-10-18`, `[2.70.0] - 2026-12-08`, `[2.74.0] - 2026-12-09`, `[2.73.1] - 2026-12-09`, `[2.9.0] - 2026-10-07`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `createTestDeps()` (e.g. with `Boundary validator` and `Writing a script`) actually correct?**
  _`createTestDeps()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.04114071996259935 - nodes in this community are weakly interconnected._