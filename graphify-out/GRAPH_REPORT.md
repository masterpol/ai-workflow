# Graph Report - ai-workflow-portable  (2026-12-10)

## Corpus Check
- 847 files · ~987,344 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 9264 nodes · 18760 edges · 463 communities (330 shown, 133 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 973 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `db5d5c89`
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
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- mcp.test.mts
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
- Decision: how `/pitch-compress` decides a deletion is safe
- graphify.mts
- flow-report.test.mts
- Eval Harness Skill
- Eval Harness Skill
- .project/knowledge/decisions/project-state-report-design.md
- validUsage
- workspace-report.mts
- Observability Rules
- Performance Rules
- mcp-json-entry.test.mts
- Issue: `test.skip` is a follow-up, not a finish
- CI/CD & Deployment Rules
- workflow-metrics-state.mts
- orca-diff-admit.mts
- orca-contract.mts
- project-state.mts
- facts-sql.mts
- workflow-capture.mts
- /setup — Project Setup & Context Generation
- session-ledger.mts
- mcp-connect.mts
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- mcp-install.mts
- mcp-sync.mts
- oexLock
- .claude/agents/cross-pitch-conflict-checker.md
- /impact — Impact Analysis
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- .project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md
- orca-eval-grader.mts
- workflow-metrics-state.test.mts
- spawnSync
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- mcp-remove.mts
- Pattern: a source scanner fails closed on whatever it cannot read
- Compaction record: state-quoted-fonts
- Knowledge Graph
- Knowledge Graph
- orca-launch-gate.test.mts
- Model Routing Strategy
- orca-run.test.mts
- graphify-relations.mts
- config.test.mts
- facts-gather.test.mts
- orca-eval-grader.test.mts
- usableShape
- /sync — Sync Tasks with Notion
- Security Reviewer
- createNodeDeps
- skill-vendors.test.mts
- Source-review supplement: token-attribution
- graphify.test.mts
- Issue: a leftover OpenCode service stalls the workflow doctor
- orca-dispatch.test.mts
- AI Tool Use Constraints & Enforcement
- orca-start.test.mts
- createFactsGather
- Compaction record: orca-vendor-dispatch
- installed-upgrade.test.mts
- Exit criteria per scope (machine-checkable)
- facts-sql.test.mts
- PitchCompressApi
- setup-validator.mts
- orca-diff-admit.test.mts
- fail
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
- flow-report.mts
- orca-run.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- .claude/skills/ship-pitch/SKILL.md
- mcp-vendors.mts
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- outcome-record.mts
- knowledge
- Harness Integration Guide
- orca-policy.mts
- index.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- legacy-upgrade.mts
- .project/status.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- mcp-remove.test.mts
- /setup — Project Setup & Context Generation
- orca-ledger.mts
- toon-convert.test.mts
- entry.mts
- Testing Rules
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- /test-strategy — Smart Testing
- config-migrate.mts
- README.md
- config-migrate.test.mts
- Optional Orca vendor policy
- toon-data.mts
- data-file.mts
- token-consumption.ts
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- hooks
- MCP servers: server list and access contract
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- Source-review supplement: test-execution-performance
- facts-deploy.mts
- Entity: Name
- facts-project.test.mts
- Compaction record: independent-rereview-catch-up
- convertV2
- test-helpers.mts
- orca-reconcile.test.mts
- Shipped: consolidation-schemas
- Bug: [Short Description]
- facts-gather.mts
- consolidation-migrate.mts
- skill-source.mts
- Shipped: installed-sync
- orca-apply.mts
- Issue: Title
- Pattern: Title
- Plan: 11-state-multi-page (Track A)
- orca-evidence.test.mts
- Shipped: legacy-upgrade
- OpenCode + Orca Handoff
- opencode-plugin.test.mts
- Phase 2: Build
- add-skill.mts
- Issue: Title
- Pattern: Title
- Issue: a skill installed in the source checkout ships to every synced project as a broken orphan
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
- .claude/skills/project-kickoff/SKILL.md
- add-skill.test.mts
- Audit reviews: connected-memory-consolidation
- Security Reviewer
- Source-review supplement: state-deep-evidence
- token-report.test.mts
- Shipped: 12-ccusage-token-tracking, Track A
- AGENTS.md
- Compaction record: readme-split
- orca-start-codex-hook.mts
- makeSync
- .cursor/agents/code-reviewer.md
- Decision Title
- Activities (in order)
- Pitch: {slug}
- Lossless projection in replace-style upserts
- .claude/agents/code-reviewer.md
- validate.test.mts
- orca-apply.test.mts
- .claude/agents/eval-runner.md
- Project Kickoff
- security.md
- bundle-sync.mts
- Phase 1: Plan
- /search — Search Project Knowledge
- /search — Search Project Knowledge
- Source-review supplement: path-safety-hardening
- Project Kickoff
- legacy-upgrades/portable-skill-installation.md
- Architectural Boundaries
- changelog.mts
- AGENTS.md
- skill-sync.test.mts
- Steps
- .claude/skills/setup/SKILL.md
- .claude/agents/test-coverage-checker.md
- .claude/agents/knowledge-historian.md
- Eval Harness
- .claude/skills/shape-lite/SKILL.md
- Plan
- Phase 4: Ship
- Phase 5: Cooldown
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- 2. Search by Scope
- migrate.mts
- .claude/skills/eval-harness/SKILL.md
- Track ship records: connected-memory-consolidation
- transcript-usage.mts
- .claude/agents/appetite-auditor.md
- standalone
- reconcile
- Source-review supplement: instruction-compression
- Pattern: local eval data must be gitignored alongside the dataset specs
- Source-review supplement: agent-model-sweep
- entry-import.mts
- runDirect
- Source-review supplement: fix-orca-dispatch-resume-gate
- workflow-contracts.test.mts
- Source-review supplement: fix-instruction-conflicts
- .project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md
- plan
- pitch-compress.mts
- Pitch: 12-ccusage-token-tracking
- [1.1.0] - 2026-09-23
- AI-Assisted Development Workflow
- metrics-lock.test.mts
- Runs
- Pitch: connected-memory-consolidation
- Compaction record: bundle-sync-marker-fix
- Ship knowledge extraction and incident triage
- Audit cycle 2 — connected-memory-consolidation
- Pitch: 11-state-multi-page
- pitch-archive.test.mts
- Metrics report dimensions: retained source detail
- RuntimeDeps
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
- Shipped: 13-archify-local-reports, Track A
- [2.24.0] - 2026-10-16
- Source-review supplement: state-quoted-fonts
- [2.28.0] - 2026-10-16
- Grader Types
- Integration Patterns
- skill-sync.mts
- Grader Types
- Integration Patterns
- Pitch: 13-archify-local-reports
- Compaction record: fix-workflow-runner-env
- Compaction record: orca-vendor-reconcile-integration
- _followups.md
- Source-review supplement: workflow-usage-capture
- [2.40.0] - 2026-10-21
- Project state report: retained source detail
- [2.41.0] - 2026-10-22
- files
- [2.47.0] - 2026-10-22
- Pattern: Warn text patches need their own test assertion
- .claude/agents/cross-pitch-projector.md
- Compaction record: orca-vendor-reconcile
- Compaction record: ts-runtime-injection
- Pitch: workflow-v3-rollout
- opencode.json
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- token-consumption.test.mts
- Rollout readiness: workflow-v3-rollout
- [2.31.5] - 2026-10-18
- [2.64.1] - 2026-11-29
- Ledger
- stack.md
- Bundle Sync
- Pitch compaction: retained delivery and safety history
- .claude/agents/architect.md
- [2.45.0] - 2026-10-22
- [2.31.8] - 2026-10-19
- .claude/skills/audit/SKILL.md
- .claude/skills/critique/SKILL.md
- .claude/skills/cooldown/SKILL.md
- Collector robustness: retained implementation history
- Shipped: connected-process-graph
- Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine
- StatLike
- [2.8.6] - 2026-09-28
- Knowledge Index
- [2.8.2] - 2026-09-26
- Source-review supplement: shape-lite
- Source-review supplement: workflow-usage-metrics
- .claude/skills/setup-validator/SKILL.md
- [2.8.3] - 2026-09-26
- Setup Validator
- types.mts
- .project/context/README.md
- Closing criteria requiring an owner decision
- Source-review supplement: state-ai-authoring
- Phase 0: Shape
- [2.4.0] - 2026-09-25
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Testing
- Workflow Doctor
- [2.32.0] - 2026-10-19
- PitchArchiveApi
- [2.8.4] - 2026-09-26
- Shape
- Shipped: connected-memory-consolidation
- orca-reconcile.mts
- Rule: workflow-only data that agents load starts as TOON
- missing
- [2.71.0] - 2026-12-08
- [2.73.0] - 2026-12-08
- [1.2.1] - 2026-09-23
- [2.31.6] - 2026-10-19
- [2.11.1] - 2026-10-08
- [2.18.0] - 2026-10-08
- [2.15.1] - 2026-10-08
- Live runs: state-ai-authoring
- [2.0.0] - 2026-09-23
- sync
- [2.17.0] - 2026-10-08
- Shape
- [2.21.0] - 2026-10-09
- [2.22.4] - 2026-10-09
- [2.13.0] - 2026-10-08
- Critique
- [2.31.7] - 2026-10-19
- Hill chart: 12-ccusage-token-tracking (Track A)
- [2.19.0] - 2026-10-08
- [2.8.5] - 2026-09-26
- Issue: a subagent's audit report contained numbers and names the code and the test run contradicted
- [2.35.0] - 2026-10-20
- [2.20.0] - 2026-10-08
- [2.37.0] - 2026-10-20
- Changelog
- [2.50.3] - 2026-11-23
- [2.20.1] - 2026-10-08
- [2.6.0] - 2026-09-25
- [2.53.0] - 2026-11-24
- [2.58.1] - 2026-11-26
- [2.43.0] - 2026-10-22
- [2.31.0] - 2026-10-17
- [2.42.0] - 2026-10-22
- .project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md
- [2.1.0] - 2026-09-23
- harnesses.md
- [1.1.1] - 2026-09-23
- facts-pages.test.mts
- [2.31.3] - 2026-10-18
- [2.29.0] - 2026-10-17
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
- [2.75.0] - 2026-12-10
- [2.27.0] - 2026-10-16
- [2.33.0] - 2026-10-19
- [2.35.1] - 2026-10-20
- [2.43.1] - 2026-10-22
- [2.49.0] - 2026-10-23
- [2.59.1] - 2026-11-26
- [2.66.0] - 2026-12-08
- [2.55.0] - 2026-11-25
- [2.58.0] - 2026-11-26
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
- Hill chart: 13-archify-local-reports (Track A)
- [2.50.0] - 2026-10-23
- Hill chart: {slug}
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- Bundle Sync
- [2.59.3] - 2026-11-27
- [2.22.3] - 2026-10-09
- [2.44.0] - 2026-10-22
- [2.19.1] - 2026-10-08
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 196 edges
2. `Changelog` - 131 edges
3. `createNodeDeps()` - 126 edges
4. `createTestDeps()` - 125 edges
5. `Followups` - 106 edges
6. `tempFixture()` - 99 edges
7. `main()` - 82 edges
8. `createPitchCompress()` - 70 edges
9. `spawnSync()` - 65 edges
10. `FsDeps` - 59 edges

## Surprising Connections (you probably didn't know these)
- `Solution sketch (breadboard)` --references--> `resolvePhaseContext()`  [INFERRED]
  .project/pitches/12-ccusage-token-tracking/pitch.md → ai-framework/hooks/scripts/token-consumption.mts
- `Deviations` --references--> `transcriptTokens()`  [INFERRED]
  .project/records/legacy-upgrades/token-attribution.md → ai-framework/hooks/scripts/token-consumption.mts
- `S4 — Session ledger` --references--> `captureWorkflowEvent()`  [INFERRED]
  .project/pitches/12-ccusage-token-tracking/plan.md → ai-framework/hooks/scripts/workflow-capture.mts
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts
- `P2d-S2 implementation and test strategy (2026-10-22)` --references--> `legacyInventory()`  [INFERRED]
  .project/records/consolidation/plan.md → ai-framework/scripts/consolidation-migrate.mts

## Import Cycles
- None detected.

## Communities (463 total, 133 thin omitted)

### Community 0 - "skill-registry.mts"
Cohesion: 0.09
Nodes (35): acquire(), cleanup(), codeOf(), Created, defaultDeps(), fromBase64(), Journal, json() (+27 more)

### Community 1 - "mcp.mts"
Cohesion: 0.05
Nodes (76): absentWithLegacy(), ACCESS_HOME_LABELS, ACCESS_PROBE_REASONS, ACCESS_PROBE_STATES, AccessRefusal, addVendorFindings(), areUnchanged(), buildCheck() (+68 more)

### Community 2 - "review-bench.test.mts"
Cohesion: 0.11
Nodes (20): CANARY, checkGitScenario(), Env, Fake, git(), gitScenario(), GUARD_GIT, here (+12 more)

### Community 3 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.04
Nodes (56): Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items (+48 more)

### Community 4 - "token-report.mts"
Cohesion: 0.08
Nodes (62): AVAILABILITY, basisText(), change(), cleanDimension(), CleanFlowPhase, CleanFlowPitch, CleanFlows, CleanRecord (+54 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (75): copyDoctorFixture(), agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover (+67 more)

### Community 6 - "orca-dispatch.mts"
Cohesion: 0.04
Nodes (87): OpenCode agent id, request ids and releasing workers, invalidOverrides, ACCESS_VENDOR, AccessPass, blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport() (+79 more)

### Community 7 - "token-consumption.mts"
Cohesion: 0.05
Nodes (85): activeContext, addNumber(), applyDimensions(), applyFlows(), applyRecord(), applyToRow(), applyToSnapshot(), applyTranscript() (+77 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.07
Nodes (54): bodyHashOf(), archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf(), CompactionContext, createPitchArchive() (+46 more)

### Community 10 - "main"
Cohesion: 0.15
Nodes (48): hasRawHook(), hooksDir(), main(), absolute(), checkAgent(), checkCavemanState(), checkClaudeCaptureWiring(), checkClaudeStartupWiring() (+40 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.08
Nodes (42): allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, CHART_DATA, chartRows() (+34 more)

### Community 12 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.03
Nodes (64): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Decision, Decision: workflow checks treat the checked project as data (+56 more)

### Community 13 - "mcp.test.mts"
Cohesion: 0.05
Nodes (29): AccessFileData, CheckReportPrinted, ConnectReport, base, ConnectRun, mcpToon(), noChild(), VENDOR_BY_COMMAND (+21 more)

### Community 14 - "mcp-registry.mts"
Cohesion: 0.05
Nodes (67): argumentsBlock(), cleanText(), CONTROL, CONTROL_ALL, DENIED_ENV_NAMES, DENIED_ENV_PREFIXES, describeForm(), Doc (+59 more)

### Community 15 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.06
Nodes (33): Consistency, Control & Freedom, Efficiency, Error Handling, H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom (+25 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "token-tool.mts"
Cohesion: 0.04
Nodes (89): assertCcusageArgv(), breakdowns(), buildCcusageArgs(), bundleFile(), ccusageEnv(), checkDestination(), codexModels(), CONFIG_PATH (+81 more)

### Community 18 - "Context Management"
Cohesion: 0.05
Nodes (34): resume, 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority (+26 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (30): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+22 more)

### Community 20 - "FsDeps"
Cohesion: 0.03
Nodes (78): project(), commit(), failed, Fake, fixture(), git(), here, install() (+70 more)

### Community 21 - ".cursor/agents/architect.md"
Cohesion: 0.07
Nodes (27): 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security, 4. Trade-Off Analysis (+19 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.05
Nodes (43): valid(), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — stale `.state-stage` blocks --apply, Acknowledged → log.md, Acknowledged → log.md / followups, Acknowledged → log.md / followups (+35 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.08
Nodes (54): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+46 more)

### Community 24 - "token-usage-report.mts"
Cohesion: 0.04
Nodes (85): ARCHIFY_BIN, archifyCommands(), ArchifyDraftError, archifyInstalled(), ChainLink, codeOf(), count(), countBy() (+77 more)

### Community 25 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.03
Nodes (55): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Constraints any retry must keep (+47 more)

### Community 26 - "graphify.mts"
Cohesion: 0.06
Nodes (38): DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), FrontmatterValue, GITIGNORE_BLOCK, Graph, GRAPH_FILE, GraphEdge (+30 more)

### Community 27 - "flow-report.test.mts"
Cohesion: 0.12
Nodes (22): apply(), bytes(), FsOverrides, full(), generations(), historyText, leaf, NAMES (+14 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 29 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 30 - ".project/knowledge/decisions/project-state-report-design.md"
Cohesion: 0.03
Nodes (66): Consequences, Context, Decision, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Consequences, Decision (+58 more)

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

### Community 35 - "mcp-json-entry.test.mts"
Cohesion: 0.08
Nodes (46): directory(), addJsonEntry(), areUnchanged(), errorCode(), isRecord(), isSameFile(), isSameVersion(), JsonAddResult (+38 more)

### Community 36 - "Issue: `test.skip` is a follow-up, not a finish"
Cohesion: 0.05
Nodes (33): Fix, Issue: copied instructions drifted into contradictions that changed agent behavior, Root cause, Symptom, Examples in Codebase, Failure mode this prevents, Issue: `test.skip` is a follow-up, not a finish, Prevention (+25 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "workflow-metrics-state.mts"
Cohesion: 0.06
Nodes (69): activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode(), blankPhaseNode() (+61 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.09
Nodes (29): ADMIT_BUDGET_MS, admitDiff(), AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder, EntryKind (+21 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (33): buildSnapshot(), byteLength(), checkUsedAgainstSnapshot(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot (+25 more)

### Community 41 - "project-state.mts"
Cohesion: 0.14
Nodes (28): BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, hasBundleSetup() (+20 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.12
Nodes (24): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+16 more)

### Community 43 - "workflow-capture.mts"
Cohesion: 0.06
Nodes (54): LEDGER_FILE, resolvePhaseContext(), Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES (+46 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "session-ledger.mts"
Cohesion: 0.11
Nodes (32): appendLedgerRow(), code(), exact(), isVendor(), lastContext(), LEDGER_MAX_BYTES, LedgerEvent, LedgerRow (+24 more)

### Community 46 - "mcp-connect.mts"
Cohesion: 0.08
Nodes (33): ACCESS_PATH, AccessResult, AccessWrite, CLAUDE_PROBE_WARNING, collectStrings(), connectExitCode(), connectMain(), ConnectOutcome (+25 more)

### Community 47 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.06
Nodes (29): Issue: a killed in-place mutation script leaves the source mutated, Prevention, Resolution, Summary, Pattern: shorten instructions behind a frozen baseline; keep rejected candidates and defer a scope rather than tune it, Summary, Evidence, Pattern: a grader reports executed and unexecuted cases separately (+21 more)

### Community 48 - "mcp-install.mts"
Cohesion: 0.08
Nodes (33): buildInstall(), clean(), codexArgs(), compare(), deriveId(), entryFor(), headerVariable(), INSTALL_NEXT_STEP (+25 more)

### Community 49 - "mcp-sync.mts"
Cohesion: 0.04
Nodes (96): applyInstall(), McpDataRefusal, RemoveCode, RemoveStatus, APPLY_FIX_LINES, applyExitCode(), ApplyOptions, ApplyRefusalCode (+88 more)

### Community 50 - "oexLock"
Cohesion: 0.12
Nodes (23): oexLock(), registerCoordinatorValidator(), registerEngineValidator(), registerIntegrationValidator(), tempPath(), wxRename(), loadModes(), Config schema (schemaVersion 2) (+15 more)

### Community 51 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 52 - "/impact — Impact Analysis"
Cohesion: 0.06
Nodes (29): impact, 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate (+21 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.08
Nodes (40): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+32 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (47): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+39 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (76): Agg, Availability, Bounds, cells(), child(), cmp(), count(), entries() (+68 more)

### Community 56 - ".project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md"
Cohesion: 0.07
Nodes (25): Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run, Limits (kept), Summary, Fix and rule, Issue: a worker that fails before it is claimed never gains load, so least-load picks it every time, Symptom, Fix (+17 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (69): MailMessage, Placement, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult (+61 more)

### Community 58 - "workflow-metrics-state.test.mts"
Cohesion: 0.06
Nodes (41): usageState(), Draft, DraftBlock, draftOf(), factOf(), nativeAt(), rowsOf(), scenario() (+33 more)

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
Cohesion: 0.16
Nodes (21): JsonRemoveTarget, RegistryServer, confirm(), Inspection, inspectTarget(), isValidTarget(), labelsOf(), refused() (+13 more)

### Community 63 - "Pattern: a source scanner fails closed on whatever it cannot read"
Cohesion: 0.07
Nodes (28): Consequences, Decision, Decision: how the runtime boundary is validated, Pattern: resolve a caller-supplied limits object once, into a plain snapshot, before any cap is checked, Related, Summary, The Pattern, What happened (+20 more)

### Community 64 - "Compaction record: state-quoted-fonts"
Cohesion: 0.17
Nodes (12): Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+4 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "orca-launch-gate.test.mts"
Cohesion: 0.11
Nodes (19): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+11 more)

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
Cohesion: 0.09
Nodes (19): REGISTRY_NAME, errorCodes, MAX_CONFIG_BYTES, MAX_MCP_SERVERS, MCP_EXACT_VERSION_SOURCE, MCP_REGISTRY_NAME_SOURCE, MCP_SERVER_ID, MCP_SOURCE (+11 more)

### Community 72 - "facts-gather.test.mts"
Cohesion: 0.08
Nodes (23): Facts, STATUSES, api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote() (+15 more)

### Community 73 - "orca-eval-grader.test.mts"
Cohesion: 0.06
Nodes (45): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+37 more)

### Community 74 - "usableShape"
Cohesion: 0.35
Nodes (13): hasFields(), isCount(), isCountOrNull(), isObject(), isStoredFlow(), isStoredRecord(), isText(), routingResolves() (+5 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.06
Nodes (31): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+23 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - "createNodeDeps"
Cohesion: 0.05
Nodes (48): defaultDeps(), anchorsOf(), BrokenLink, checkLinks(), collect(), defaultDeps(), LinkReport, linksOf() (+40 more)

### Community 78 - "skill-vendors.test.mts"
Cohesion: 0.05
Nodes (46): projectIgnoreRules(), projectVendors(), context(), Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps() (+38 more)

### Community 79 - "Source-review supplement: token-attribution"
Cohesion: 0.18
Nodes (15): leafCount(), leastRecentPitch(), resolveFlow(), routedTo(), From token-attribution (2026-10-19), Audit history, Build notes, Deviations (+7 more)

### Community 80 - "graphify.test.mts"
Cohesion: 0.11
Nodes (19): buildGraph(), extractTitle(), extractWikiLinks(), parseFrontmatter(), RAW_HOOK_END, RAW_HOOK_START, BASE_GRAPH, cleanTree() (+11 more)

### Community 81 - "Issue: a leftover OpenCode service stalls the workflow doctor"
Cohesion: 0.10
Nodes (19): Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References, Summary, Issue: a leftover OpenCode service stalls the workflow doctor, Prevention (+11 more)

### Community 82 - "orca-dispatch.test.mts"
Cohesion: 0.06
Nodes (54): ORCA_TIMEOUT_MARGIN_MS, access(), accessRow(), agentOf(), agentsOf(), assertRequestRefusal(), assigned(), attemptOf() (+46 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "orca-start.test.mts"
Cohesion: 0.06
Nodes (42): MAX_OUTPUT_BYTES, RunOptions, capabilityMutant(), hasNormalBypass(), base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL (+34 more)

### Community 85 - "createFactsGather"
Cohesion: 0.06
Nodes (51): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+43 more)

### Community 86 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 87 - "installed-upgrade.test.mts"
Cohesion: 0.17
Nodes (19): `connect` (09b track B2), SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags (+11 more)

### Community 88 - "Exit criteria per scope (machine-checkable)"
Cohesion: 0.15
Nodes (12): Exit criteria per scope (machine-checkable), Living-spec deviations log, Parallel dispatch plan, Plan: 12-ccusage-token-tracking — Track A (add ccusage beside the old collector), Risks (inherited from pitch rabbit holes and critique), S1 — Pinned install + ignore rule + doctor, S2 — Spike, S3 — Hardened runner + parser (+4 more)

### Community 89 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (12): SqlFile, BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel() (+4 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (33): MAX_LEDGER_BYTES, CONFIG_FILE, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf() (+25 more)

### Community 92 - "orca-diff-admit.test.mts"
Cohesion: 0.07
Nodes (19): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+11 more)

### Community 93 - "fail"
Cohesion: 0.26
Nodes (10): DataError, fail(), parseCells(), parseData(), parseScalar(), Reader, readHeader(), readKey() (+2 more)

### Community 94 - "workflow-doctor.test.mts"
Cohesion: 0.09
Nodes (33): bunProbe, CaptureGroup, captureMiswirings, captureSettings(), captureWiring(), Check, checks(), contractCheck() (+25 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.12
Nodes (16): Acknowledged (log.md), Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch), Audit cycles: connected-memory-consolidation, Audit-end gate (+8 more)

### Community 96 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 97 - "skill-defaults.test.mts"
Cohesion: 0.04
Nodes (55): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+47 more)

### Community 98 - "config.mts"
Cohesion: 0.06
Nodes (59): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, errorCode(), expectBoolean() (+51 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.06
Nodes (48): accountFiles(), checkEntry(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS, FileAccount (+40 more)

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

### Community 106 - "flow-report.mts"
Cohesion: 0.09
Nodes (45): state(), REASONS, Format, ownsFormat(), Rendered, renderFormats(), applyReport(), Chain (+37 more)

### Community 107 - "orca-run.mts"
Cohesion: 0.11
Nodes (39): Assignment, finishCoordinatorAttempt(), bad(), checkCatalog(), CliError, collectInput(), Command, COMMANDS (+31 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - ".claude/skills/ship-pitch/SKILL.md"
Cohesion: 0.11
Nodes (15): Ship pitch, Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use (+7 more)

### Community 111 - "mcp-vendors.mts"
Cohesion: 0.05
Nodes (80): advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig, CodexProbeEntry, ConfigOutcome (+72 more)

### Community 112 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.03
Nodes (81): Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives, Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23) (+73 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (50): projectNames(), DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveOutcomeRefs(), deriveRefs(), DeriveResult (+42 more)

### Community 114 - "knowledge"
Cohesion: 0.10
Nodes (20): What this project uses, Knowledge Graph, knowledge(), outcome(), docs(), Step 5b: Build the Knowledge Graph, Step 5b: Build the Knowledge Graph, P2a-S4 — Outcome-record template + lint (+12 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+3 more)

### Community 116 - "orca-policy.mts"
Cohesion: 0.07
Nodes (38): boundedInteger(), cli(), Coordinator, defaultDeps(), errorCode(), hasKeys(), inspectPath(), isRecord() (+30 more)

### Community 117 - "index.md"
Cohesion: 0.04
Nodes (65): Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Consequences (+57 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "legacy-upgrade.mts"
Cohesion: 0.10
Nodes (41): readProjectBytes(), readProjectText(), RecordMeta, destinationPath(), destinationRefusal(), apply(), ApplyOptions, approvedSources() (+33 more)

### Community 121 - ".project/status.md"
Cohesion: 0.07
Nodes (20): checkpoint, switch, /checkpoint — Save Pitch Progress, Steps, Parallel pitches, Steps, /switch — Switch Pitches, /checkpoint — Save Pitch Progress (+12 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.11
Nodes (16): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility, Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit (+8 more)

### Community 125 - "mcp-remove.test.mts"
Cohesion: 0.16
Nodes (15): base, Call, Child, duringWrite(), ENTRY, json(), lstatSync(), OPENCODE (+7 more)

### Community 126 - "/setup — Project Setup & Context Generation"
Cohesion: 0.10
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.06
Nodes (62): ATTEMPT_PREFIX, authorizedPathsOverlap(), canonical(), ClaimResult, computeArgsDigest(), COORDINATOR_FROM_CLAIMED, countsTowardCapacity(), createLedger() (+54 more)

### Community 128 - "toon-convert.test.mts"
Cohesion: 0.18
Nodes (15): dataEquals(), Conversion, convertOne(), formatMeasure(), main(), measure, deps, project() (+7 more)

### Community 129 - "entry.mts"
Cohesion: 0.12
Nodes (28): discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs(), select() (+20 more)

### Community 130 - "Testing Rules"
Cohesion: 0.08
Nodes (23): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention, Testing Checklist for New Features (+15 more)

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
Cohesion: 0.04
Nodes (41): test-strategy, 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests (+33 more)

### Community 135 - "config-migrate.mts"
Cohesion: 0.10
Nodes (46): assertPinned(), buildModel(), DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory(), entry() (+38 more)

### Community 136 - "README.md"
Cohesion: 0.15
Nodes (9): Bundle Sync, Design notes, Managed-write safety and interrupted compaction, Set up, MCP servers: which vendor can reach what, One source, every vendor, What you get, 02-workspace-slim (+1 more)

### Community 137 - "config-migrate.test.mts"
Cohesion: 0.10
Nodes (13): BACKUP_DIR, main(), STATE_FILE, after(), capture(), deps, LEGACY, MCP_TOON (+5 more)

### Community 138 - "Optional Orca vendor policy"
Cohesion: 0.14
Nodes (17): claude(), Fix table, Automatic start (every workflow phase), CLI, grader and live-smoke status, Codex startup and coordinator preparation, Contract check, Explicit runtime inspection, Inspect without execution (+9 more)

### Community 139 - "toon-data.mts"
Cohesion: 0.13
Nodes (26): toon(), DATA_GRAMMAR_VERSION, DATA_HEADER, dataErrorCodes, DataProblem, encodeArray(), encodeData(), encodeObject() (+18 more)

### Community 140 - "data-file.mts"
Cohesion: 0.13
Nodes (28): What to do, candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult (+20 more)

### Community 141 - "token-consumption.ts"
Cohesion: 0.15
Nodes (18): hook(), recordCapture(), recordCompletion(), recordSkillUse(), subscribe(), tokenConsumptionV1(), tokenConsumptionV2(), V1BusEvent (+10 more)

### Community 142 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.04
Nodes (55): Consequences, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: `/shape-lite` is a compressed variant of `/shape` that escalates mechanically, Dependencies, Entity: Graphify (knowledge-graph front end) (+47 more)

### Community 143 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

### Community 144 - "MCP servers: server list and access contract"
Cohesion: 0.12
Nodes (20): ids(), ok(), Access data: `.project/mcp/access.json`, `check`: probes, `list --json`, MCP servers: server list and access contract, `migrate` from the 09a registry, Names only (+12 more)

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

### Community 149 - "Source-review supplement: test-execution-performance"
Cohesion: 0.22
Nodes (9): Historical contradictions, Measured outcome, No-gos, Open followups, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance, Verification and audit (+1 more)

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

### Community 154 - "convertV2"
Cohesion: 0.12
Nodes (17): Built, convertV2(), unsupportedVersion(), ConfigModel, ModelEntry, Why, Follow-ups and historical limits, Historical contradictions (+9 more)

### Community 155 - "test-helpers.mts"
Cohesion: 0.03
Nodes (113): blocked(), blockedText(), deps, fixture(), run(), PHASES, repo, script (+105 more)

### Community 156 - "orca-reconcile.test.mts"
Cohesion: 0.11
Nodes (15): CheckSpec, CATALOG, complete(), deps, ENV, Fixture, git(), node() (+7 more)

### Community 157 - "Shipped: consolidation-schemas"
Cohesion: 0.25
Nodes (8): Approval and closure, Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, Scope reconciliation, Shipped: consolidation-schemas, Verification and its limits

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "facts-gather.mts"
Cohesion: 0.10
Nodes (45): Project depth (pitch `state-project-depth`), Depth, Fact, INERT, Limits, REPORT_DIRECTORY, Status, createProjectFacts() (+37 more)

### Community 160 - "consolidation-migrate.mts"
Cohesion: 0.07
Nodes (49): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES (+41 more)

### Community 161 - "skill-source.mts"
Cohesion: 0.21
Nodes (16): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+8 more)

### Community 162 - "Shipped: installed-sync"
Cohesion: 0.25
Nodes (8): Approval and closure, Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, Scope reconciliation, Shipped: installed-sync, Verification and its limits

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
Cohesion: 0.13
Nodes (14): Exit criteria per scope (machine-checkable, ≥1 per scope), Facts found at /plan that shape the scopes, Later tracks (own plans, after Track A ships), Living-spec deviations log, Page set and file names (all in `.project/reports/`), Parallel dispatch plan, Plan: 11-state-multi-page (Track A), S0 — Spike: Archify multi-page navigation (+6 more)

### Community 167 - "orca-evidence.test.mts"
Cohesion: 0.10
Nodes (18): copy(), deps, entries, ENTRY, Fixture, git(), POSITIVE, proven() (+10 more)

### Community 168 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 169 - "OpenCode + Orca Handoff"
Cohesion: 0.12
Nodes (14): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+6 more)

### Community 170 - "opencode-plugin.test.mts"
Cohesion: 0.10
Nodes (14): Event, here, PluginRun, pluginUrl, snapshot(), snapshotOf(), testDeps, ToolHook (+6 more)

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

### Community 175 - "Issue: a skill installed in the source checkout ships to every synced project as a broken orphan"
Cohesion: 0.03
Nodes (54): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits, Summary (+46 more)

### Community 176 - "connected-memory-consolidation"
Cohesion: 0.15
Nodes (7): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, baseline.mts, Measurement scripts: connected-memory-consolidation, precision.mts, connected-memory-consolidation

### Community 177 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 178 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.04
Nodes (48): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References (+40 more)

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
Nodes (89): Probe child process policy, refusal(), absolutePathEntries(), byteLength(), CALL_TIMEOUT_MS, CALLS, cli(), Context (+81 more)

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 186 - ".claude/skills/project-kickoff/SKILL.md"
Cohesion: 0.06
Nodes (26): Core Capabilities, Product, Product Constraints, Product Context, Product Goal, Users, ADR-NNNN: [Decision Title], Alternatives Considered (+18 more)

### Community 187 - "add-skill.test.mts"
Cohesion: 0.22
Nodes (12): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here (+4 more)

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
Cohesion: 0.13
Nodes (14): AGENTS.md, Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics (+6 more)

### Community 194 - "Compaction record: readme-split"
Cohesion: 0.12
Nodes (14): Audit evidence and exclusions, Checker limits and review provenance, Documentation ownership, Source-review supplement: readme-split, Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+6 more)

### Community 195 - "orca-start-codex-hook.mts"
Cohesion: 0.23
Nodes (12): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+4 more)

### Community 196 - "makeSync"
Cohesion: 0.18
Nodes (30): classify(), codeOf(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath(), caseRenamePaths(), compareDir() (+22 more)

### Community 197 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.22
Nodes (9): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+1 more)

### Community 200 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 201 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 202 - ".claude/agents/code-reviewer.md"
Cohesion: 0.08
Nodes (22): Exemptions, Failure mode this prevents, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists (+14 more)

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

### Community 207 - "security.md"
Cohesion: 0.06
Nodes (25): Manage MCP, 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T (+17 more)

### Community 208 - "bundle-sync.mts"
Cohesion: 0.10
Nodes (25): argValue(), BaseLookup, colors, commandFailure(), Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES (+17 more)

### Community 209 - "Phase 1: Plan"
Cohesion: 0.13
Nodes (15): 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order), Adaptive plan size (+7 more)

### Community 210 - "/search — Search Project Knowledge"
Cohesion: 0.14
Nodes (10): search, Date filter (`since:`), Decision filter (`decision:`), Error filter (`error:`), Important Rules, /search — Search Project Knowledge, Search Tips, Special Filters (+2 more)

### Community 211 - "/search — Search Project Knowledge"
Cohesion: 0.10
Nodes (20): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Date filter (`since:`) (+12 more)

### Community 212 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 213 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 214 - "legacy-upgrades/portable-skill-installation.md"
Cohesion: 0.17
Nodes (8): Add Skill, Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 215 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 216 - "changelog.mts"
Cohesion: 0.24
Nodes (16): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+8 more)

### Community 217 - "AGENTS.md"
Cohesion: 0.14
Nodes (12): Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+4 more)

### Community 218 - "skill-sync.test.mts"
Cohesion: 0.24
Nodes (9): captureDeps(), { context, snapshot }, fixture(), git(), here, installFakePrettier(), sourceRepo(), testDeps (+1 more)

### Community 219 - "Steps"
Cohesion: 0.06
Nodes (27): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+19 more)

### Community 220 - ".claude/skills/setup/SKILL.md"
Cohesion: 0.06
Nodes (23): setup, Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status (+15 more)

### Community 221 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 222 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 223 - "Eval Harness"
Cohesion: 0.18
Nodes (11): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+3 more)

### Community 224 - ".claude/skills/shape-lite/SKILL.md"
Cohesion: 0.07
Nodes (21): shape-lite, Constraints, Inputs (provided by dispatcher), Output structure, Process, Arguments, Guardrails, Shape Lite (+13 more)

### Community 225 - "Plan"
Cohesion: 0.06
Nodes (25): Plan, Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit (+17 more)

### Community 226 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 227 - "Phase 5: Cooldown"
Cohesion: 0.14
Nodes (14): 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order), Adaptive frequency (+6 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.09
Nodes (22): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, Token Consumption Collector, consolidation(), partial() (+14 more)

### Community 229 - "2. Search by Scope"
Cohesion: 0.18
Nodes (11): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Knowledge (`/search knowledge "query"`) (+3 more)

### Community 230 - "migrate.mts"
Cohesion: 0.27
Nodes (14): ConfigMigration, addMissingHooks(), Change, EntryMigration, FILES, groupScripts(), isRecord(), migrateHooks() (+6 more)

### Community 232 - "Track ship records: connected-memory-consolidation"
Cohesion: 0.29
Nodes (7): Approval receipt (p1.approved.toon), Approval receipt (p2a.approved.toon), Approval receipt (p2d.approved.toon), P1 connected-process-graph, P2a consolidation-schemas, P2d installed-sync, Track ship records: connected-memory-consolidation

### Community 233 - "transcript-usage.mts"
Cohesion: 0.23
Nodes (13): admit(), claudeProjects(), count(), field(), isObject(), MessageUsage, parse(), Parsed (+5 more)

### Community 234 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 235 - "standalone"
Cohesion: 0.25
Nodes (8): standalone(), Process relations in the graph, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives, P1-S4 — Graphify integration, 6. Acceptance scenarios

### Community 236 - "reconcile"
Cohesion: 0.23
Nodes (5): checkCollisions(), reconcile(), reconcileEntry(), RegistryApi, VendorsApi

### Community 237 - "Source-review supplement: instruction-compression"
Cohesion: 0.13
Nodes (15): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+7 more)

### Community 238 - "Pattern: local eval data must be gitignored alongside the dataset specs"
Cohesion: 0.04
Nodes (67): Boundaries kept, Decision, Decision: add-skill writes the Git ignore rules for installed skill packages (2.66.0), Limits and open items, References, Summary, Decision: an MCP scope goes only to a vendor with proven access, else to the coordinator, else it stops (2.73.0), Limits and followups (2.73.0) (+59 more)

### Community 239 - "Source-review supplement: agent-model-sweep"
Cohesion: 0.18
Nodes (12): extractAgentProfile(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits, Historical contradictions, Knowledge and lessons, No-gos and resolved rabbit holes (+4 more)

### Community 240 - "entry-import.mts"
Cohesion: 0.24
Nodes (9): BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, outsideCode(), resolveClaudeEntry(), Symptom (+1 more)

### Community 241 - "runDirect"
Cohesion: 0.05
Nodes (60): prompt(), evaluateLaunch(), InstalledAgentsOptions, isWorkerContext(), Receipt, Run, ACTIVE_DISPATCH, ACTIVE_WORKER (+52 more)

### Community 242 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 243 - "workflow-contracts.test.mts"
Cohesion: 0.25
Nodes (7): auditRequirements(), buildRequirements(), { fs, path }, kickoffHeadings(), kickoffSection(), read(), ROOT

### Community 244 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.25
Nodes (8): Findings and owners, Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

### Community 245 - ".project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md"
Cohesion: 0.28
Nodes (8): Alternatives Considered, Consequences, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status, When to Revisit

### Community 246 - "plan"
Cohesion: 0.12
Nodes (18): How to improve this flow, Beyond the core pipeline, The pipeline, ccusage report (pitch 12, Track A), Legacy collector, Token Consumption, Caveman mode, Coverage: every skill and every agent (+10 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (74): AcceptedGap, assertPlainPath(), buildLedger(), checkDestination(), classify(), CliOptions, codeOf(), commitLedger() (+66 more)

### Community 248 - "Pitch: 12-ccusage-token-tracking"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 12-ccusage-token-tracking, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "metrics-lock.test.mts"
Cohesion: 0.07
Nodes (36): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+28 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.11
Nodes (16): Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix, Compaction record: bundle-sync-marker-fix, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification (+8 more)

### Community 255 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 256 - "Audit cycle 2 — connected-memory-consolidation"
Cohesion: 0.50
Nodes (4): audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, Must-fix, Should-fix (all fixed, each with a test)

### Community 257 - "Pitch: 11-state-multi-page"
Cohesion: 0.06
Nodes (32): preview(), State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the page drafts, Step 4 — Validate every page, then deliver, Step 5 — Report, What this skill never touches (+24 more)

### Community 258 - "pitch-archive.test.mts"
Cohesion: 0.26
Nodes (14): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), killMidTransaction(), placeLedger() (+6 more)

### Community 259 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 260 - "RuntimeDeps"
Cohesion: 0.18
Nodes (20): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+12 more)

### Community 261 - "Done Work"
Cohesion: 0.07
Nodes (29): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 03-knowledge-distill — shipped 2026-12-09, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 07-archify-local-library — shipped 2026-12-08, 08-knowledge-query-recall — shipped 2026-11-28 (+21 more)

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
Cohesion: 0.10
Nodes (31): Cellish, checked(), esc(), FILE_NAMES, flatten(), GENERATOR, MARKER_LINE(), MARKER_START (+23 more)

### Community 270 - "Plan: connected-memory-consolidation"
Cohesion: 0.15
Nodes (13): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+5 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.10
Nodes (19): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+11 more)

### Community 274 - "workflow-doctor.mts"
Cohesion: 0.09
Nodes (19): Workflow Doctor, isBundleSetup(), HOOK_EVENTS, HOOK_START, LEGACY_HOOK_EVENTS, expectedVendors(), isAccessCheckedAt(), LEGACY_MIGRATE_HINT (+11 more)

### Community 275 - "Shipped: 13-archify-local-reports, Track A"
Cohesion: 0.22
Nodes (8): Audit, Doc updates, Followups generated, No-gos honored, Rabbit holes, Scopes, Shipped: 13-archify-local-reports, Track A, Verification

### Community 277 - "Source-review supplement: state-quoted-fonts"
Cohesion: 0.25
Nodes (6): Historical naming, Mutation proof, Review and verification chronology, Scope and problem, Source-review supplement: state-quoted-fonts, state-quoted-fonts

### Community 279 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 280 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 281 - "skill-sync.mts"
Cohesion: 0.12
Nodes (19): CONFIG_NAMES, { context, digest, json, snapshot, readRegistry, transact, resolveFile }, defaultDeps(), discoverFormatter(), { discoverVendors, adapters }, formatFiles(), FormatResult, Formatter (+11 more)

### Community 282 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 283 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 284 - "Pitch: 13-archify-local-reports"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 13-archify-local-reports, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 285 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.22
Nodes (9): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+1 more)

### Community 286 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 287 - "_followups.md"
Cohesion: 0.03
Nodes (49): State, Reports, Structure, Consequences, Decision: how Orca starts automatically on workflow phases, Context, Decision, Decision: one `ai-workflow.toon`, schemaVersion 2, Orca nested under `integrations.orca` (+41 more)

### Community 288 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.18
Nodes (11): A1 prerequisite, Historical contradictions, Limits and open items, Measurements, Rollout check, Scope and contract, Shaping origin and part B, Source-review supplement: workflow-usage-capture (+3 more)

### Community 290 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 292 - "files"
Cohesion: 0.13
Nodes (14): files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use (+6 more)

### Community 294 - "Pattern: Warn text patches need their own test assertion"
Cohesion: 0.25
Nodes (8): Examples in Codebase, Pattern: Warn text patches need their own test assertion, Related Patterns, Summary, The Pattern, What happened, When NOT to Use, When to Use

### Community 295 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 296 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 297 - "Compaction record: ts-runtime-injection"
Cohesion: 0.25
Nodes (8): Compaction record: ts-runtime-injection, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 299 - "opencode.json"
Cohesion: 0.29
Nodes (5): agent, instructions, model, plugin, $schema

### Community 304 - "token-consumption.test.mts"
Cohesion: 0.07
Nodes (29): CollectorInput, CompletionRecord, Routing, SNAPSHOT_REVISION, BLOCKS, Claude, CLI, COLLECTOR (+21 more)

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 309 - "stack.md"
Cohesion: 0.06
Nodes (24): ui-design, AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages (+16 more)

### Community 310 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 311 - "Pitch compaction: retained delivery and safety history"
Cohesion: 0.29
Nodes (7): Audit failures, fixes and confidence, Build verification and unique lessons, Followups, version and later narrative, Pitch compaction: retained delivery and safety history, Preservation and deletion contract, Scope and eligibility, Shared machinery and generated context

### Community 312 - ".claude/agents/architect.md"
Cohesion: 0.04
Nodes (38): fix, 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security (+30 more)

### Community 315 - ".claude/skills/audit/SKILL.md"
Cohesion: 0.09
Nodes (13): Audit, Browser runtime, Bundle default skills, Existing projects (upgrading from an older bundle version), Token-usage attribution, Verification, Audit, Execute (+5 more)

### Community 317 - ".claude/skills/cooldown/SKILL.md"
Cohesion: 0.11
Nodes (13): Cooldown, Activities (in order), Cooldown, Output, Per-item approval, Transition, When to use, Activities (in order) (+5 more)

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 319 - "Shipped: connected-process-graph"
Cohesion: 0.25
Nodes (8): Approval and closure, Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, Scope reconciliation, Shipped: connected-process-graph, Verification and its limits

### Community 320 - "Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine"
Cohesion: 0.07
Nodes (24): Issue: a headless CLI can work in the wrong directory even when the process cwd is right, Prevention, Solution, Summary, Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine, Rule, Summary, Issue: a `node --test` child started from inside a test inherits `NODE_TEST_CONTEXT` (+16 more)

### Community 321 - "StatLike"
Cohesion: 0.25
Nodes (7): Existing, Prior, Pinned, PinnedDirectory, Location, Location, StatLike

### Community 323 - "Knowledge Index"
Cohesion: 0.33
Nodes (6): Decisions (40 entries, 40 accepted, 0 superseded, 0 deprecated), Entities (2 entries), Issues (87 entries), Knowledge Index, Patterns (71 entries), Traversal

### Community 325 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 326 - "Source-review supplement: workflow-usage-metrics"
Cohesion: 0.33
Nodes (6): Audit triage and provenance, Contract limits (historical), Historical counts, Limitations, Scope and revision, Source-review supplement: workflow-usage-metrics

### Community 327 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 329 - "Setup Validator"
Cohesion: 0.40
Nodes (5): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks

### Community 330 - "types.mts"
Cohesion: 0.04
Nodes (35): main(), Compress guard, __dirname, memoryDeps(), require, { resolveClaudeEntry }, testDeps, validatorEntry() (+27 more)

### Community 332 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 333 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.18
Nodes (11): slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Live harness and matrix, Review rounds, Scope and contract (+3 more)

### Community 334 - "Phase 0: Shape"
Cohesion: 0.29
Nodes (7): Confirmation gate, Lite variant, Output, Phase 0: Shape, Purpose, Transition, Trigger

### Community 338 - "Testing"
Cohesion: 0.40
Nodes (5): Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options, Testing, Why some tests stay slow

### Community 339 - "Workflow Doctor"
Cohesion: 0.50
Nodes (4): Bundle-only checks, Project-owned model routing, Syncing a project, Workflow Doctor

### Community 343 - "Shape"
Cohesion: 0.25
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 344 - "Shipped: connected-memory-consolidation"
Cohesion: 0.40
Nodes (5): Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts

### Community 345 - "orca-reconcile.mts"
Cohesion: 0.12
Nodes (21): AdmittedWorker, GIT_HARDENING, WorktreeRef, AttemptResult, AttemptState, CHECK_DEFINITIONS, CheckResult, claimsMatch() (+13 more)

### Community 346 - "Rule: workflow-only data that agents load starts as TOON"
Cohesion: 0.50
Nodes (4): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold)

### Community 347 - "missing"
Cohesion: 0.67
Nodes (3): Dispatch core (opt-in, library only), missing(), Adopt and remove (sync)

### Community 355 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 358 - "sync"
Cohesion: 0.15
Nodes (16): Entry fingerprints, `install`, Official MCP registry: `find`, `inspect`, `install` (09b track B1), Ownership ledger: `.project/mcp/managed.json`, `sync`: preview of adopt and remove (09b track A2a), find(), sync(), Connect (+8 more)

### Community 360 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 364 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 366 - "Hill chart: 12-ccusage-token-tracking (Track A)"
Cohesion: 0.40
Nodes (4): Hill chart: 12-ccusage-token-tracking (Track A), Hill positions reference, Positions, Stuck-uphill watch

### Community 369 - "Issue: a subagent's audit report contained numbers and names the code and the test run contradicted"
Cohesion: 0.03
Nodes (55): _comment, $schema, Contracts, Data grammar 1.0, Decision: TOON data grammar 1.0 for workflow-only data files, Why a second grammar, Decision: workflow data files use their own TOON grammar, separate from the configuration parser, Issue: hand-written fixtures that list the contract broke four times as the contract grew (+47 more)

### Community 373 - "Changelog"
Cohesion: 0.06
Nodes (31): [1.0.0] - 2026-09-23, [2.30.1] - 2026-10-17, [2.34.0] - 2026-10-19, [2.46.0] - 2026-10-22, [2.48.0] - 2026-10-22, [2.54.0] - 2026-11-24, [2.57.0] - 2026-11-25, [2.59.2] - 2026-11-26 (+23 more)

### Community 382 - ".project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md"
Cohesion: 0.05
Nodes (44): Decision: shared compaction recovery context and trusted directories, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary, Symptoms (+36 more)

### Community 384 - "harnesses.md"
Cohesion: 0.11
Nodes (16): Examples in Codebase, Pattern: Mandatory config files emit one top-level failure, not N per-consumer failures, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use, Examples in Codebase (+8 more)

### Community 386 - "facts-pages.test.mts"
Cohesion: 0.07
Nodes (31): Pages (pitch `11-state-multi-page`), AGENT_PHASES, Answer, buildMap(), createWorkflowPages(), agents(), incident(), runbookDocs() (+23 more)

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 435 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 463 - "Hill chart: 13-archify-local-reports (Track A)"
Cohesion: 0.40
Nodes (4): Hill chart: 13-archify-local-reports (Track A), Hill positions reference, Positions, Stuck-uphill watch

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 483 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

## Knowledge Gaps
- **4260 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4255 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4734 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **133 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `skill-registry.mts`, `mcp.mts`, `review-bench.test.mts`, `Followups`, `orca-dispatch.mts`, `token-consumption.mts`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `mcp.test.mts`, `mcp-registry.mts`, `token-tool.mts`, `FsDeps`, `review-bench.mts`, `token-usage-report.mts`, `graphify.mts`, `flow-report.test.mts`, `workspace-report.mts`, `mcp-json-entry.test.mts`, `workflow-metrics-state.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `project-state.mts`, `workflow-capture.mts`, `session-ledger.mts`, `mcp-connect.mts`, `mcp-install.mts`, `mcp-sync.mts`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `workflow-metrics-state.test.mts`, `mcp-remove.mts`, `orca-launch-gate.test.mts`, `orca-run.test.mts`, `graphify-relations.mts`, `config.test.mts`, `orca-eval-grader.test.mts`, `createNodeDeps`, `skill-vendors.test.mts`, `graphify.test.mts`, `orca-dispatch.test.mts`, `orca-start.test.mts`, `setup-validator.mts`, `orca-diff-admit.test.mts`, `workflow-doctor.test.mts`, `skill-defaults.test.mts`, `config.mts`, `flow-report.mts`, `orca-run.mts`, `mcp-vendors.mts`, `Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason`, `outcome-record.mts`, `orca-policy.mts`, `legacy-upgrade.mts`, `mcp-remove.test.mts`, `orca-ledger.mts`, `toon-convert.test.mts`, `entry.mts`, `pre-ship-verify.mts`, `config-migrate.mts`, `config-migrate.test.mts`, `data-file.mts`, `.project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md`, `MCP servers: server list and access contract`, `facts-project.test.mts`, `test-helpers.mts`, `facts-gather.mts`, `consolidation-migrate.mts`, `skill-source.mts`, `orca-apply.mts`, `orca-evidence.test.mts`, `add-skill.mts`, `orca-preflight.mts`, `add-skill.test.mts`, `orca-start-codex-hook.mts`, `validate.test.mts`, `orca-apply.test.mts`, `bundle-sync.mts`, `changelog.mts`, `skill-sync.test.mts`, `migrate.mts`, `transcript-usage.mts`, `entry-import.mts`, `runDirect`, `pitch-compress.mts`, `metrics-lock.test.mts`, `workflow-doctor.mts`, `skill-sync.mts`, `Compaction record: ts-runtime-injection`, `token-consumption.test.mts`, `types.mts`, `Source-review supplement: state-ai-authoring`, `orca-reconcile.mts`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4260 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skill-registry.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `[2.44.0] - 2026-10-22`, `[2.19.1] - 2026-10-08`, `[1.1.0] - 2026-09-23`, `[2.22.1] - 2026-10-09`, `[2.16.0] - 2026-10-08`, `[2.16.2] - 2026-10-08`, `[2.26.0] - 2026-10-16`, `[2.24.0] - 2026-10-16`, `[2.28.0] - 2026-10-16`, `_followups.md`, `[2.40.0] - 2026-10-21`, `[2.41.0] - 2026-10-22`, `[2.47.0] - 2026-10-22`, `[2.31.5] - 2026-10-18`, `[2.64.1] - 2026-11-29`, `[2.45.0] - 2026-10-22`, `[2.31.8] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.8.2] - 2026-09-26`, `[2.8.3] - 2026-09-26`, `[2.4.0] - 2026-09-25`, `[2.32.0] - 2026-10-19`, `[2.8.4] - 2026-09-26`, `[2.71.0] - 2026-12-08`, `[2.73.0] - 2026-12-08`, `[1.2.1] - 2026-09-23`, `[2.31.6] - 2026-10-19`, `[2.11.1] - 2026-10-08`, `[2.18.0] - 2026-10-08`, `[2.15.1] - 2026-10-08`, `[2.0.0] - 2026-09-23`, `[2.17.0] - 2026-10-08`, `[2.21.0] - 2026-10-09`, `[2.22.4] - 2026-10-09`, `[2.13.0] - 2026-10-08`, `[2.31.7] - 2026-10-19`, `[2.19.0] - 2026-10-08`, `[2.8.5] - 2026-09-26`, `[2.35.0] - 2026-10-20`, `[2.20.0] - 2026-10-08`, `[2.37.0] - 2026-10-20`, `[2.50.3] - 2026-11-23`, `[2.20.1] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[2.53.0] - 2026-11-24`, `[2.58.1] - 2026-11-26`, `[2.43.0] - 2026-10-22`, `[2.31.0] - 2026-10-17`, `[2.42.0] - 2026-10-22`, `[2.1.0] - 2026-09-23`, `[1.1.1] - 2026-09-23`, `[2.31.3] - 2026-10-18`, `[2.29.0] - 2026-10-17`, `[2.37.1] - 2026-10-20`, `[2.48.1] - 2026-10-22`, `[2.23.0] - 2026-10-16`, `[2.30.0] - 2026-10-17`, `[2.50.1] - 2026-10-23`, `[2.36.0] - 2026-10-20`, `[2.3.0] - 2026-09-24`, `[2.31.2] - 2026-10-18`, `[2.39.0] - 2026-10-21`, `[2.45.1] - 2026-10-22`, `[2.11.0] - 2026-10-08`, `[2.52.0] - 2026-11-23`, `[2.32.1] - 2026-10-19`, `[2.38.0] - 2026-10-21`, `[1.2.0] - 2026-09-23`, `[2.50.2] - 2026-11-23`, `[2.63.0] - 2026-11-28`, `[2.2.0] - 2026-09-23`, `[2.52.1] - 2026-11-24`, `[2.31.1] - 2026-10-18`, `[2.47.1] - 2026-10-22`, `[2.0.1] - 2026-09-23`, `[2.12.0] - 2026-10-08`, `[2.25.0] - 2026-10-16`, `[2.15.0] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.18.1] - 2026-10-08`, `[2.14.0] - 2026-10-08`, `[2.16.1] - 2026-10-08`, `[2.56.0] - 2026-11-25`, `[2.10.0] - 2026-10-07`, `[2.22.2] - 2026-10-09`, `[2.22.5] - 2026-10-09`, `[2.9.1] - 2026-10-07`, `[2.59.0] - 2026-11-26`, `[2.64.0] - 2026-11-28`, `[2.65.1] - 2026-11-30`, `[2.22.0] - 2026-10-09`, `[2.51.0] - 2026-11-23`, `[2.75.0] - 2026-12-10`, `[2.27.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.35.1] - 2026-10-20`, `[2.43.1] - 2026-10-22`, `[2.49.0] - 2026-10-23`, `[2.59.1] - 2026-11-26`, `[2.66.0] - 2026-12-08`, `[2.55.0] - 2026-11-25`, `[2.58.0] - 2026-11-26`, `[2.67.0] - 2026-12-08`, `[2.76.0] - 2026-12-10`, `[2.61.0] - 2026-11-28`, `[2.69.0] - 2026-12-08`, `[2.31.4] - 2026-10-18`, `[2.70.0] - 2026-12-08`, `[2.74.0] - 2026-12-09`, `[2.73.1] - 2026-12-09`, `[2.9.0] - 2026-10-07`, `[2.50.0] - 2026-10-23`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.59.3] - 2026-11-27`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `createNodeDeps()` (e.g. with `readStdin()` and `Build decisions and deviations`) actually correct?**
  _`createNodeDeps()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.04818865345181134 - nodes in this community are weakly interconnected._