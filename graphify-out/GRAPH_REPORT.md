# Graph Report - ai-workflow-portable  (2026-11-30)

## Corpus Check
- 827 files · ~863,465 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 8245 nodes · 15809 edges · 473 communities (345 shown, 128 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 832 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3742d4d2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- skill-registry.mts
- orca-reconcile.mts
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- opencode-plugin.test.mts
- token-report.mts
- Followups
- fail
- token-consumption.mts
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- facts-sql.test.mts
- config-migrate.mts
- index.md
- Nielsen's 10 Usability Heuristics for Evaluation
- Component Architecture Patterns
- semver-range.mts
- Context Management
- Coding Standards
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- .cursor/agents/architect.md
- State multipage report: retained source detail
- review-bench.mts
- Check questions (frozen before any compact text existed)
- node.mts
- graphify.mts
- project-state.mts
- Eval Harness Skill
- Eval Harness Skill
- FsDeps
- Source-review supplement: fix-instruction-conflicts
- workspace-report.mts
- Observability Rules
- Performance Rules
- stuck-uphill-detector.mts
- .project/knowledge/decisions/workspace-report-reads-and-never-acts.md
- CI/CD & Deployment Rules
- toon-machine-data
- orca-diff-admit.mts
- orca-contract.mts
- runtime.test.mts
- facts-sql.mts
- .project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md
- /setup — Project Setup & Context Generation
- workflow-metrics-state.mts
- orca-start.mts
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- .project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md
- changelog.test.mts
- Pattern: green fixture tests do not prove the real config file loads
- skill-defaults.mts
- workflow-metrics-state.test.mts
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- loadConfig
- orca-eval-grader.mts
- flow-report.mts
- orca-dispatch.mts
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- facts-project.mts
- skill-source.mts
- skill-vendors.test.mts
- Knowledge Graph
- Knowledge Graph
- config-migrate.test.mts
- Model Routing Strategy
- orca-run.test.mts
- graphify-relations.mts
- facts-project.test.mts
- Pattern: retry a launch only on positive proof that the failure left nothing behind
- Source-review supplement: token-attribution
- skill-vendors.mts
- /sync — Sync Tasks with Notion
- Security Reviewer
- OpenCode + Orca Handoff
- test-helpers.mts
- .claude/skills/add-skill/SKILL.md
- facts-gather.test.mts
- .project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md
- orca-eval-grader.test.mts
- AI Tool Use Constraints & Enforcement
- Audit reviews: connected-memory-consolidation
- createFactsGather
- toon-data.mts
- add-skill.mts
- .project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md
- orca-start.test.mts
- PitchCompressApi
- setup-validator.mts
- spawnSync
- orca-launch-gate.mts
- orca-diff-admit.test.mts
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- Pattern: git run against a worker's tree executes worker code unless every command is guarded
- Plan: connected-memory-consolidation
- config.mts
- ledger-schema.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- Optional Orca vendor policy
- .claude/agents/planner.md
- Refactor & Dead Code Cleaner
- Steps
- .project/knowledge/patterns/sync-tools-refuse-symlinks-in-source-and-destination.md
- orca-preflight.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- harnesses.md
- toon-convert.test.mts
- outcome-record.mts
- Pattern: a source scanner fails closed on whatever it cannot read
- Harness Integration Guide
- .project/knowledge/decisions/kickoff-recovery-is-offered-only-for-missing-files-before-code-or-shaping.md
- createNodeDeps
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- README.md
- AGENTS.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- Issue: a skill installed in the source checkout ships to every synced project as a broken orphan
- /setup — Project Setup & Context Generation
- orca-ledger.mts
- skill-sync.mts
- types.mts
- Issue: Matching entities by a bare `${id}-` prefix lets one entity resolve to another's
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- validUsage
- .claude/skills/project-kickoff/SKILL.md
- Feature: [Feature Name]
- .project/knowledge/decisions/judge-knowledge-search-changes-on-blind-tasks-not-citations.md
- connected-memory-consolidation
- /test-strategy — Smart Testing
- data-file.mts
- token-consumption.ts
- orca-dispatch.test.mts
- .claude/skills/ship-pitch/SKILL.md
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- Compaction record: readme-split
- /test-strategy — Smart Testing
- Entity: Name
- upgrade.test.mts
- Compaction record: independent-rereview-catch-up
- Source-review supplement: workflow-usage-capture
- .project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md
- opencode-service.mts
- .claude/skills/dependency-security/SKILL.md
- Bug: [Short Description]
- createProjectFacts
- consolidation-migrate.mts
- pitch-archive.test.mts
- legacy-upgrade.mts
- Entity: Graphify (knowledge-graph front end)
- Issue: Title
- Pattern: Title
- add-skill.test.mts
- .claude/agents/cross-pitch-conflict-checker.md
- orca-run.mts
- Source-review supplement: instruction-compression
- hooks
- Compaction record: workflow-usage-metrics
- orca-reconcile.test.mts
- Issue: Title
- Pattern: Title
- orca-vendors.md
- metrics-lock.mts
- orca-launch-gate.test.mts
- .claude/agents/cross-pitch-projector.md
- Decision Title
- Compaction record: bundle-sync-marker-fix
- Steps
- Phase 5: Cooldown
- Eval Harness
- .claude/agents/skeptic.md
- project-state.test.mts
- .claude/agents/knowledge-historian.md
- orca-evidence.test.mts
- Phase 1: Plan
- Security Reviewer
- Source-review supplement: state-deep-evidence
- token-report.test.mts
- Internationalization (i18n) Rules
- Portable skill defaults: retained design and verification
- usableShape
- .claude/skills/bundle-sync/SKILL.md
- makeSync
- Phase 2: Build
- Decision Title
- Activities (in order)
- Steps
- Lossless projection in replace-style upserts
- workflow-contracts.test.mts
- validate.test.mts
- orca-apply.test.mts
- .claude/agents/build-error-resolver.md
- Code review of the doctor fixture copier
- bundle-sync.mts
- .claude/agents/eval-runner.md
- skill-sync.test.mts
- Compaction record: fix-workflow-runner-env
- /search — Search Project Knowledge
- /impact — Impact Analysis
- Project Kickoff
- Architectural Boundaries
- 2. Search by Scope
- Pitch: knowledge-distill
- Pitch Compress
- installed-upgrade.test.mts
- 2. Search by Scope
- .claude/skills/changelog/SKILL.md
- Re-shape knowledge distill around selective source loading
- isSupportedVersion
- Source-review supplement: agent-model-sweep
- .project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md
- stack.md
- .claude/agents/eval-regression-projector.md
- opencode.json
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- Build Error Resolver
- Source-review supplement: token-time-report
- .claude/skills/eval-harness/SKILL.md
- Shipped: connected-process-graph
- transcript-usage.mts
- migrate.mts
- workflow-doctor.mts
- [2.50.1] - 2026-10-23
- Gate-question comparison
- Source-review supplement: runner-aware-runtime-boundary-validator
- Bundle Sync
- Plan: knowledge-distill
- migrate.test.mts
- .claude/skills/switch/SKILL.md
- Pitch compaction
- Pitch: {slug}
- reconcile
- workflow-capture.mts
- pitch-compress.mts
- Compaction record: ts-runtime-injection
- skill-compress-guard.test.mts
- AI-Assisted Development Workflow
- knowledge
- Runs
- Pitch: connected-memory-consolidation
- Critique
- result.md
- Shape
- Phase 4: Ship
- Metrics report dimensions: retained source detail
- Project state report: retained source detail
- AGENTS.md
- Done Work
- _followups.md
- .claude/skills/fix/SKILL.md
- Pitch Compress
- project/records/shipped/_template.md
- Eval Workflow
- Audit cycle 1 — fix-sync-worktree-and-installed-tests (2026-11-30)
- Eval Workflow
- flow-render.mts
- Bug-fix log: sync in a worktree, and tests outside the source repository
- 03-knowledge-distill/deviations.md
- SETUP — Portable AI Development Workflow
- standalone
- Compaction record: orca-vendor-reconcile
- .claude/agents/architect.md
- Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit
- author-notes.md
- ownedPaths
- Grader Types
- Integration Patterns
- re-shape-retrieval.md
- Grader Types
- Integration Patterns
- Code review
- Distillation retry using question-specific excerpts
- Portable AI Development Workflow
- convertV2
- .claude/skills/checkpoint/SKILL.md
- Shape
- Critique
- .claude/agents/test-coverage-checker.md
- .claude/skills/critique/SKILL.md
- Codex Orca coordinator parity: retained source evidence
- [2.35.0] - 2026-10-20
- Shape Lite
- Project Kickoff
- ProcDeps
- Pitch: workflow-v3-rollout
- Shape Lite
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- token-consumption.test.mts
- Rollout readiness: workflow-v3-rollout
- Shipped: sync in a Git worktree, and tests outside the source repository (2.65.0)
- .claude/skills/setup-validator/SKILL.md
- Findings
- Beyond the core pipeline
- runDirect
- [2.51.0] - 2026-11-23
- Portable skill installation: retained source history
- [2.31.8] - 2026-10-19
- [2.34.0] - 2026-10-19
- .project/knowledge/patterns/a-thin-cli-keeps-every-guard-in-the-library.md
- Collector robustness: retained implementation history
- /search — Search Project Knowledge
- Source-review supplement: fix-orca-dispatch-resume-gate
- Source-review supplement: state-fragment-sanitizer
- [2.8.6] - 2026-09-28
- Source-review supplement: path-safety-hardening
- [2.22.3] - 2026-10-09
- Source-review supplement: workflow-usage-metrics
- Compaction record: orca-vendor-dispatch
- .project/context/README.md
- Status
- Bundle default skills
- Workflow usage metrics
- .claude/skills/setup/SKILL.md
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- .claude/agents/code-reviewer.md
- Instance-managed skills
- Implementation plan for selective source loading
- [2.55.0] - 2026-11-25
- [2.8.4] - 2026-09-26
- PitchArchiveApi
- [1.1.0] - 2026-09-23
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- env.mts
- [2.31.5] - 2026-10-18
- [2.16.0] - 2026-10-08
- [1.2.1] - 2026-09-23
- Source-review supplement: test-execution-performance
- consolidation
- [2.29.0] - 2026-10-17
- skills.md
- [2.37.0] - 2026-10-20
- [2.2.0] - 2026-09-23
- [2.13.0] - 2026-10-08
- [2.17.0] - 2026-10-08
- [2.58.1] - 2026-11-26
- Hill chart: knowledge-distill
- [2.53.0] - 2026-11-24
- [2.19.0] - 2026-10-08
- [2.22.2] - 2026-10-09
- [2.44.0] - 2026-10-22
- [2.64.1] - 2026-11-29
- [2.8.0] - 2026-09-25
- [2.8.5] - 2026-09-26
- [2.47.1] - 2026-10-22
- State report
- [2.63.0] - 2026-11-28
- [2.16.2] - 2026-10-08
- Changelog
- fix-graph-query-hides-knowledge (bug-fix)
- [2.65.0] - 2026-11-30
- [2.6.0] - 2026-09-25
- fix-sync-worktree-and-installed-tests/deviations.md
- isBundleSetup
- [2.1.0] - 2026-09-23
- [2.50.2] - 2026-11-23
- Plan: {slug}
- .claude/agents/appetite-auditor.md
- Source-review supplement: shape-lite
- Pattern: Warn text patches need their own test assertion
- [2.31.3] - 2026-10-18
- [2.8.2] - 2026-09-26
- [2.30.1] - 2026-10-17
- outcome
- Shipped: tests in installed projects, and an object payload in a worker report (2.65.1)
- retry-excerpts.md
- .project/records/shipped/_template.md
- Automated selective loading pilot
- [2.15.1] - 2026-10-08
- [2.22.1] - 2026-10-09
- Hill chart: {slug}
- [2.31.2] - 2026-10-18
- [2.39.0] - 2026-10-21
- [2.31.0] - 2026-10-17
- Decision: TOON subset grammar for `ai-workflow.toon`
- [2.48.1] - 2026-10-22
- [2.42.0] - 2026-10-22
- [2.32.1] - 2026-10-19
- Audit cycle 1 — fix-installed-project-tests (2026-11-30)
- Audit cycle 2 — fix-installed-project-tests (2026-11-30)
- Audit cycle 3 — fix-installed-project-tests (2026-11-30)
- [2.8.3] - 2026-09-26
- Bug-fix log: tests that fail in installed projects, and the Orca report format
- [2.18.1] - 2026-10-08
- [2.25.0] - 2026-10-16
- .claude/skills/pitch-compress/SKILL.md
- Setup Validator
- [2.26.0] - 2026-10-16
- Testing
- [2.35.1] - 2026-10-20
- [2.31.6] - 2026-10-19
- [2.37.1] - 2026-10-20
- [2.20.1] - 2026-10-08
- [2.9.1] - 2026-10-07
- [2.31.1] - 2026-10-18
- [2.27.0] - 2026-10-16
- [2.36.0] - 2026-10-20
- Live runs: state-ai-authoring
- [2.3.0] - 2026-09-24
- .project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md
- [2.43.0] - 2026-10-22
- [2.0.0] - 2026-09-23
- [2.52.0] - 2026-11-23
- [2.45.1] - 2026-10-22
- [2.50.3] - 2026-11-23
- [2.58.0] - 2026-11-26
- [2.57.0] - 2026-11-25
- [2.59.0] - 2026-11-26
- usage-log.md
- Load test: **failed**
- [2.8.1] - 2026-09-25
- [2.31.4] - 2026-10-18
- [2.40.0] - 2026-10-21
- [2.4.0] - 2026-09-25
- [2.54.0] - 2026-11-24
- [2.15.0] - 2026-10-08
- [1.0.0] - 2026-09-23
- [2.61.0] - 2026-11-28
- [2.24.0] - 2026-10-16
- [1.1.1] - 2026-09-23
- [2.11.0] - 2026-10-08
- [2.47.0] - 2026-10-22
- [2.11.1] - 2026-10-08
- [2.18.0] - 2026-10-08
- [2.20.0] - 2026-10-08
- [2.22.5] - 2026-10-09
- [2.50.0] - 2026-10-23
- [2.46.0] - 2026-10-22
- [2.48.0] - 2026-10-22
- Hill chart: {slug}
- [2.56.0] - 2026-11-25
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- [2.10.0] - 2026-10-07
- [2.14.1] - 2026-10-08
- fix-installed-project-tests/deviations.md
- [2.28.0] - 2026-10-16
- [2.22.4] - 2026-10-09
- [2.23.0] - 2026-10-16
- [2.38.0] - 2026-10-21
- [2.33.0] - 2026-10-19
- [2.59.2] - 2026-11-26
- [2.52.1] - 2026-11-24
- [2.59.3] - 2026-11-27
- [2.60.0] - 2026-11-27
- [2.64.0] - 2026-11-28
- RuntimeDeps
- [2.32.0] - 2026-10-19
- Source-review supplement: state-ai-authoring
- [2.19.1] - 2026-10-08
- [2.30.0] - 2026-10-17
- [2.45.0] - 2026-10-22
- [2.62.0] - 2026-11-28
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 172 edges
2. `createNodeDeps()` - 126 edges
3. `Changelog` - 119 edges
4. `createTestDeps()` - 103 edges
5. `Followups` - 93 edges
6. `tempFixture()` - 74 edges
7. `createPitchCompress()` - 70 edges
8. `main()` - 61 edges
9. `spawnSync()` - 59 edges
10. `runDirect()` - 56 edges

## Surprising Connections (you probably didn't know these)
- `Acknowledged` --references--> `readIfExists()`  [INFERRED]
  .project/pitches/fix-sync-worktree-and-installed-tests/audit-reports/tests.md → ai-framework/scripts/bundle-sync.mts
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts
- `P2d-S2 implementation and test strategy (2026-10-22)` --references--> `legacyInventory()`  [INFERRED]
  .project/records/consolidation/plan.md → ai-framework/scripts/consolidation-migrate.mts
- `Coverage and mutation checks` --references--> `isBundleSetup()`  [INFERRED]
  .project/pitches/fix-installed-project-tests/audit-reports/tests.md → ai-framework/scripts/entry-import.mts
- `Problem and corrections` --references--> `pitches()`  [INFERRED]
  .project/records/legacy-upgrades/state-deep-evidence.md → ai-framework/scripts/facts-gather.mts

## Import Cycles
- None detected.

## Communities (473 total, 128 thin omitted)

### Community 0 - "skill-registry.mts"
Cohesion: 0.09
Nodes (33): acquire(), cleanup(), codeOf(), Created, defaultDeps(), fromBase64(), Journal, json() (+25 more)

### Community 1 - "orca-reconcile.mts"
Cohesion: 0.10
Nodes (23): AdmittedWorker, WorktreeRef, buildWorkerEnv(), Ledger, pathAuthorized(), validAuthorizedPaths(), AttemptResult, AttemptState (+15 more)

### Community 2 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.06
Nodes (38): Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Consequences, Context, Decision (+30 more)

### Community 3 - "opencode-plugin.test.mts"
Cohesion: 0.11
Nodes (12): Event, here, PluginRun, pluginUrl, snapshot(), snapshotOf(), testDeps, ToolHook (+4 more)

### Community 4 - "token-report.mts"
Cohesion: 0.08
Nodes (61): AVAILABILITY, basisText(), change(), cleanDimension(), CleanFlowPhase, CleanFlowPitch, CleanFlows, CleanRecord (+53 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (70): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+62 more)

### Community 6 - "fail"
Cohesion: 0.31
Nodes (9): fail(), parseCells(), parseData(), parseScalar(), Reader, readHeader(), readKey(), readQuoted() (+1 more)

### Community 7 - "token-consumption.mts"
Cohesion: 0.05
Nodes (84): activeContext, addNumber(), applyDimensions(), applyFlows(), applyRecord(), applyToRow(), applyToSnapshot(), applyTranscript() (+76 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.07
Nodes (57): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf() (+49 more)

### Community 10 - "main"
Cohesion: 0.16
Nodes (45): runWorkflow(), inspectWorkflowEnv(), main(), absolute(), checkAgent(), checkCavemanState(), checkClaudeCaptureWiring(), checkClaudeStartupWiring() (+37 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.11
Nodes (32): allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, createReports(), display() (+24 more)

### Community 12 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (11): BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel(), SQLITE_0 (+3 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.10
Nodes (43): assertPinned(), buildModel(), ConfigMigration, DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory() (+35 more)

### Community 14 - "index.md"
Cohesion: 0.04
Nodes (56): Decisions (33 entries, 33 accepted, 0 superseded, 0 deprecated), Entities (2 entries), Issues (79 entries), Knowledge Index, Patterns (66 entries), Traversal, Issue: a headless CLI can work in the wrong directory even when the process cwd is right, Prevention (+48 more)

### Community 15 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.06
Nodes (33): Consistency, Control & Freedom, Efficiency, Error Handling, H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom (+25 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "semver-range.mts"
Cohesion: 0.07
Nodes (41): Facts contract (`schemaVersion: 1`), What was dropped from the old report, engineRange, bump(), Comparator, compareVersions(), desugar(), holds() (+33 more)

### Community 18 - "Context Management"
Cohesion: 0.05
Nodes (34): resume, 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority (+26 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (30): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+22 more)

### Community 20 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.05
Nodes (42): Consequences, Decision, Decision: how Orca starts automatically on workflow phases, Summary, Dependencies, Entity: Orca Policy loader (`.project/orchestration.json`), Interactions, Key APIs (+34 more)

### Community 21 - ".cursor/agents/architect.md"
Cohesion: 0.07
Nodes (27): 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security, 4. Trade-Off Analysis (+19 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.05
Nodes (43): valid(), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — stale `.state-stage` blocks --apply, Acknowledged → log.md, Acknowledged → log.md / followups, Acknowledged → log.md / followups (+35 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.05
Nodes (73): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+65 more)

### Community 24 - "Check questions (frozen before any compact text existed)"
Cohesion: 0.07
Nodes (27): Check questions (frozen before any compact text existed), Q01 (rule, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q02 (rule, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q03 (limit, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q04 (evidence, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q05 (conflict, a-ledger-for-judged-files-lists-every-file), Q06 (exception, a-ledger-for-judged-files-lists-every-file), Q07 (rule, live-test-evidence-outlived-its-pitch-path) (+19 more)

### Community 25 - "node.mts"
Cohesion: 0.05
Nodes (30): adapterDeps(), FakeNet, here, Holder, LOCK_MODULE, runtimeDir, startAdapterHolder(), startHolder() (+22 more)

### Community 26 - "graphify.mts"
Cohesion: 0.04
Nodes (57): OpenCode port before the first OpenCode worker, buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue (+49 more)

### Community 27 - "project-state.mts"
Cohesion: 0.14
Nodes (29): BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, hasBundleSetup() (+21 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 29 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 30 - "FsDeps"
Cohesion: 0.03
Nodes (45): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention, Testing Checklist for New Features (+37 more)

### Community 31 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.29
Nodes (7): Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

### Community 32 - "workspace-report.mts"
Cohesion: 0.08
Nodes (42): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+34 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (23): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+15 more)

### Community 35 - "stuck-uphill-detector.mts"
Cohesion: 0.30
Nodes (13): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+5 more)

### Community 36 - ".project/knowledge/decisions/workspace-report-reads-and-never-acts.md"
Cohesion: 0.09
Nodes (19): Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits, Summary, Issue: "not in the Git listing" does not mean "untracked", Prevention, Root Cause, Solution (+11 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "toon-machine-data"
Cohesion: 0.11
Nodes (17): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold), Contracts, Data grammar 1.0, Decision: TOON data grammar 1.0 for workflow-only data files, Why a second grammar (+9 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.08
Nodes (32): ADMIT_BUDGET_MS, admitDiff(), AdmitOptions, AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder (+24 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (32): buildSnapshot(), byteLength(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot, diffContract() (+24 more)

### Community 41 - "runtime.test.mts"
Cohesion: 0.05
Nodes (48): project(), Fake, fixture(), tmpdir(), withCli(), write(), Fake, adapters (+40 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.12
Nodes (23): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+15 more)

### Community 43 - ".project/knowledge/issues/hardening-a-shared-reader-made-its-writer-destructive.md"
Cohesion: 0.04
Nodes (65): Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Consequences (+57 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "workflow-metrics-state.mts"
Cohesion: 0.05
Nodes (71): nativeAt(), scenario(), activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent() (+63 more)

### Community 46 - "orca-start.mts"
Cohesion: 0.12
Nodes (26): ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget, decideStart(), Env, hasNormalBypass(), listPages() (+18 more)

### Community 47 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.04
Nodes (56): Consequences, Context, Decision, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Consequences, Decision (+48 more)

### Community 48 - ".project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md"
Cohesion: 0.04
Nodes (46): Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route (+38 more)

### Community 49 - "changelog.test.mts"
Cohesion: 0.17
Nodes (21): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+13 more)

### Community 50 - "Pattern: green fixture tests do not prove the real config file loads"
Cohesion: 0.04
Nodes (49): Context, Decision, Decision: one `ai-workflow.toon`, schemaVersion 2, Orca nested under `integrations.orca`, Fix, How to avoid, Issue: bumping `ai-workflow.toon` to schemaVersion 3 left `config-migrate` writing 2 and 98 tests red at HEAD, Summary, Issue: Node's strip-only TypeScript mode rejects constructor parameter properties (+41 more)

### Community 51 - "skill-defaults.mts"
Cohesion: 0.07
Nodes (33): loadWorkflowEnv(), readLegacyFile(), CatalogEntry, catalogJson, cli(), CliOptions, defaultDeps(), defaultRegistry (+25 more)

### Community 52 - "workflow-metrics-state.test.mts"
Cohesion: 0.08
Nodes (33): usageState(), blankState(), LIMITS, migrateV1Text(), name(), now(), SCHEMA_VERSION, apply() (+25 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.06
Nodes (52): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+44 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (47): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+39 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (78): Agg, Availability, Bounds, cells(), child(), cmp(), count(), entries() (+70 more)

### Community 56 - "loadConfig"
Cohesion: 0.08
Nodes (42): errorCode(), errorCodes, inspectConfig(), inspectPath(), loadConfig(), MAX_CONFIG_BYTES, missing(), oexLock() (+34 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (66): Failure mode this prevents, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare() (+58 more)

### Community 58 - "flow-report.mts"
Cohesion: 0.10
Nodes (44): REASONS, Format, Rendered, renderFormats(), applyReport(), Chain, Collected, collectSources() (+36 more)

### Community 59 - "orca-dispatch.mts"
Cohesion: 0.06
Nodes (52): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+44 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.06
Nodes (33): Issue: guard tests can fail for the wrong reason, Issue: rounding a remaining budget to zero disables subprocess cancellation, Pattern: structure checks on documentation name the file that owns each heading, Pattern: explicit opt-in precedes runtime discovery, Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract (+25 more)

### Community 62 - "facts-project.mts"
Cohesion: 0.10
Nodes (23): Depth, Fact, Facts, INERT, Limits, REPORT_DIRECTORY, Status, STATUSES (+15 more)

### Community 63 - "skill-source.mts"
Cohesion: 0.21
Nodes (16): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+8 more)

### Community 64 - "skill-vendors.test.mts"
Cohesion: 0.09
Nodes (19): directory(), state(), BUNDLE, captureDeps(), { context, readRegistry }, __dirname, { discoverVendors, externalSkillReport, cursorMirrors }, fixture() (+11 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "config-migrate.test.mts"
Cohesion: 0.09
Nodes (14): BACKUP_DIR, STATE_FILE, after(), capture(), deps, LEGACY, POLICY, project() (+6 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.13
Nodes (15): Always, Cascade Pipeline, Conditional Phases, Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy (+7 more)

### Community 69 - "orca-run.test.mts"
Cohesion: 0.08
Nodes (26): bytes(), tree(), Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture (+18 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.09
Nodes (38): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+30 more)

### Community 71 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 72 - "Pattern: retry a launch only on positive proof that the failure left nothing behind"
Cohesion: 0.06
Nodes (35): Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives, Fix, Issue: a `failedStage` that was not a string read as "no failed stage", so an empty residual list looked cleanly retryable, Lesson, Summary (+27 more)

### Community 73 - "Source-review supplement: token-attribution"
Cohesion: 0.18
Nodes (15): leafCount(), leastRecentPitch(), resolveFlow(), routedTo(), From token-attribution (2026-10-19), Audit history, Build notes, Deviations (+7 more)

### Community 74 - "skill-vendors.mts"
Cohesion: 0.13
Nodes (19): context(), Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults, defaultsJson (+11 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.06
Nodes (31): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+23 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - "OpenCode + Orca Handoff"
Cohesion: 0.12
Nodes (14): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+6 more)

### Community 78 - "test-helpers.mts"
Cohesion: 0.04
Nodes (88): blocked(), blockedText(), deps, fixture(), run(), PHASES, repo, script (+80 more)

### Community 79 - ".claude/skills/add-skill/SKILL.md"
Cohesion: 0.12
Nodes (12): Add Skill, Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use, Add Skill (+4 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (21): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+13 more)

### Community 81 - ".project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md"
Cohesion: 0.05
Nodes (41): Decision: shared compaction recovery context and trusted directories, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary, Symptoms (+33 more)

### Community 82 - "orca-eval-grader.test.mts"
Cohesion: 0.05
Nodes (42): dispatchScope(), resumeExisting(), DATASET_FILE, GradeOptions, GradeReport, GraderLibraries, HOSTILE_SUMMARY_CASE, main() (+34 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 85 - "createFactsGather"
Cohesion: 0.23
Nodes (20): createFactsGather(), clean(), cli(), explainer(), gather(), label(), ownedDraft(), pitches() (+12 more)

### Community 86 - "toon-data.mts"
Cohesion: 0.12
Nodes (27): toon(), DATA_GRAMMAR_VERSION, DATA_HEADER, DataError, dataErrorCodes, DataProblem, encodeArray(), encodeData() (+19 more)

### Community 87 - "add-skill.mts"
Cohesion: 0.13
Nodes (20): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+12 more)

### Community 88 - ".project/knowledge/decisions/workflow-checks-treat-a-checked-project-as-data.md"
Cohesion: 0.05
Nodes (38): Decision, Decision: the 2.64.1 link fix claims only reproduced cases, Limits and open items, References, Summary, Why not the alternatives, Decision, Decision: workflow checks treat the checked project as data (+30 more)

### Community 89 - "orca-start.test.mts"
Cohesion: 0.12
Nodes (17): RunOptions, base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL, env, example, fail() (+9 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (32): MAX_LEDGER_BYTES, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf(), CursorReport (+24 more)

### Community 92 - "spawnSync"
Cohesion: 0.08
Nodes (36): fixture(), run(), flags, repo, script, testDeps, tmpdir(), ADD_SKILL (+28 more)

### Community 93 - "orca-launch-gate.mts"
Cohesion: 0.10
Nodes (25): BriefResult, CONTROL, defaultDeps(), Env, InstalledAgentsOptions, Json, LaunchDecision, launcherAcceptable() (+17 more)

### Community 94 - "orca-diff-admit.test.mts"
Cohesion: 0.10
Nodes (17): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+9 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.10
Nodes (20): Acknowledged (log.md), Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch) (+12 more)

### Community 96 - "Pattern: git run against a worker's tree executes worker code unless every command is guarded"
Cohesion: 0.08
Nodes (21): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Fix and rule, How it was missed (+13 more)

### Community 97 - "Plan: connected-memory-consolidation"
Cohesion: 0.14
Nodes (14): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+6 more)

### Community 98 - "config.mts"
Cohesion: 0.07
Nodes (44): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, expectBoolean(), expectInteger() (+36 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.07
Nodes (44): accountFiles(), bodyHashOf(), checkEntry(), CLASSES, destinationPath(), destinationRefusal(), Disposition, DISPOSITIONS (+36 more)

### Community 100 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 101 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 102 - "Optional Orca vendor policy"
Cohesion: 0.13
Nodes (16): claude(), Automatic start (every workflow phase), CLI, grader and live-smoke status, Codex startup and coordinator preparation, Contract check, Dispatch core (opt-in, library only), Explicit runtime inspection, Inspect without execution (+8 more)

### Community 103 - ".claude/agents/planner.md"
Cohesion: 0.07
Nodes (24): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Red Flags to Check (+16 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.07
Nodes (24): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+16 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - ".project/knowledge/patterns/sync-tools-refuse-symlinks-in-source-and-destination.md"
Cohesion: 0.07
Nodes (23): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary (+15 more)

### Community 107 - "orca-preflight.mts"
Cohesion: 0.08
Nodes (35): refusal(), absolutePathEntries(), byteLength(), CALLS, cli(), Context, DEFAULT_ENGINE_RANGE, defaultDeps() (+27 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.07
Nodes (26): Issue: a killed in-place mutation script leaves the source mutated, Prevention, Resolution, Summary, Pattern: shorten instructions behind a frozen baseline; keep rejected candidates and defer a scope rather than tune it, Summary, Evidence, Pattern: a grader reports executed and unexecuted cases separately (+18 more)

### Community 111 - "harnesses.md"
Cohesion: 0.11
Nodes (16): Examples in Codebase, Pattern: Mandatory config files emit one top-level failure, not N per-consumer failures, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use, Examples in Codebase (+8 more)

### Community 112 - "toon-convert.test.mts"
Cohesion: 0.16
Nodes (16): dataEquals(), Conversion, convertOne(), formatMeasure(), main(), measure, deps, project() (+8 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (47): DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveOutcomeRefs(), deriveRefs(), DeriveResult, dropHubTargets() (+39 more)

### Community 114 - "Pattern: a source scanner fails closed on whatever it cannot read"
Cohesion: 0.10
Nodes (18): Consequences, Decision, Decision: how the runtime boundary is validated, Summary, Fix and rule, Issue: a name check built on word boundaries and a length cut let credential-shaped names through, Symptom, Pattern: resolve a caller-supplied limits object once, into a plain snapshot, before any cap is checked (+10 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+3 more)

### Community 116 - ".project/knowledge/decisions/kickoff-recovery-is-offered-only-for-missing-files-before-code-or-shaping.md"
Cohesion: 0.11
Nodes (17): Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References, Summary, Why not the alternatives, Decision: setup detects the project state and asks when it cannot be sure, Limits (+9 more)

### Community 117 - "createNodeDeps"
Cohesion: 0.04
Nodes (57): defaultDeps(), anchorsOf(), BrokenLink, checkLinks(), collect(), defaultDeps(), LinkReport, linksOf() (+49 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "README.md"
Cohesion: 0.15
Nodes (12): Design notes, Managed-write safety and interrupted compaction, How to improve this flow, Set up, Token Consumption, What you get, Bundle-only checks, Project-owned model routing (+4 more)

### Community 121 - "AGENTS.md"
Cohesion: 0.14
Nodes (13): AGENTS.md, Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics (+5 more)

### Community 122 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 123 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 124 - "Compaction record: native-safety-feasibility"
Cohesion: 0.11
Nodes (16): Assurance limits, Audit triage, Problem and plan contract, Source-review supplement: native-safety-feasibility, Compaction record: native-safety-feasibility, Section 10: log.md#2026-09-26-shipped, Section 1: SHIPPED.md#reconciliation, Section 2: SHIPPED.md#verification-and-audit (+8 more)

### Community 125 - "Issue: a skill installed in the source checkout ships to every synced project as a broken orphan"
Cohesion: 0.08
Nodes (24): Issue: a new install kept this bundle's own project description and passed validation, Prevention, Root Cause, Solution, Summary, Symptoms, Issue: a missing tracked file is not an undeleted deletion, Prevention (+16 more)

### Community 126 - "/setup — Project Setup & Context Generation"
Cohesion: 0.10
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.07
Nodes (56): ATTEMPT_PREFIX, authorizedPathsOverlap(), canonical(), ClaimResult, createLedger(), acquireIntegration(), acquireLock(), claim() (+48 more)

### Community 128 - "skill-sync.mts"
Cohesion: 0.10
Nodes (22): CONFIG_NAMES, { context, digest, json, snapshot, readRegistry, transact, resolveFile }, defaultDeps(), discoverFormatter(), { discoverVendors, adapters }, formatFiles(), FormatResult, Formatter (+14 more)

### Community 129 - "types.mts"
Cohesion: 0.07
Nodes (39): discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs(), select() (+31 more)

### Community 130 - "Issue: Matching entities by a bare `${id}-` prefix lets one entity resolve to another's"
Cohesion: 0.12
Nodes (15): Issue: Matching entities by a bare `${id}-` prefix lets one entity resolve to another's, Prevention, Related, Root Cause, Solution, Summary, Symptoms, Audit failures, fixes and confidence (+7 more)

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.11
Nodes (31): asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource, CLI_BY_MANAGER, diffSanity() (+23 more)

### Community 134 - "validUsage"
Cohesion: 0.26
Nodes (23): count(), date(), keysAre(), normalizeEvent(), object(), scopeKey(), storedName(), storedPitch() (+15 more)

### Community 135 - ".claude/skills/project-kickoff/SKILL.md"
Cohesion: 0.07
Nodes (23): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records, Core Capabilities (+15 more)

### Community 136 - "Feature: [Feature Name]"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 137 - ".project/knowledge/decisions/judge-knowledge-search-changes-on-blind-tasks-not-citations.md"
Cohesion: 0.12
Nodes (14): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Cause (partly known) (+6 more)

### Community 138 - "connected-memory-consolidation"
Cohesion: 0.03
Nodes (56): Consequences, Context, Decision, Decision: accept reviewed destination drift by binding both versions, Consequences, Decision, Decision: how `/pitch-compress` decides a deletion is safe, References (+48 more)

### Community 139 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 140 - "data-file.mts"
Cohesion: 0.14
Nodes (28): What to do, candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult (+20 more)

### Community 141 - "token-consumption.ts"
Cohesion: 0.15
Nodes (18): hook(), recordCapture(), recordCompletion(), recordSkillUse(), subscribe(), tokenConsumptionV1(), tokenConsumptionV2(), V1BusEvent (+10 more)

### Community 142 - "orca-dispatch.test.mts"
Cohesion: 0.08
Nodes (38): ORCA_TIMEOUT_MARGIN_MS, agentOf(), agentsOf(), assertRequestRefusal(), assigned(), base(), Behaviour, done() (+30 more)

### Community 143 - ".claude/skills/ship-pitch/SKILL.md"
Cohesion: 0.11
Nodes (15): Ship pitch, Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use (+7 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.06
Nodes (43): OpenCode agent id, request ids and releasing workers, Existing, Prior, invalidOverrides, boundedInteger(), cli(), Coordinator, errorCode() (+35 more)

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

### Community 149 - "Compaction record: readme-split"
Cohesion: 0.12
Nodes (14): Audit evidence and exclusions, Checker limits and review provenance, Documentation ownership, Source-review supplement: readme-split, Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+6 more)

### Community 150 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "upgrade.test.mts"
Cohesion: 0.19
Nodes (16): assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig(), nodeExecutable, oldProject() (+8 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.17
Nodes (12): A1 prerequisite, Historical contradictions, Limits and open items, Measurements, Plan and event mapping, Rollout check, Scope and contract, Shaping origin and part B (+4 more)

### Community 155 - ".project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md"
Cohesion: 0.14
Nodes (14): Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run, Limits (kept), Summary, Fix and rule, Issue: a worker that fails before it is claimed never gains load, so least-load picks it every time, Symptom, How to apply (+6 more)

### Community 156 - "opencode-service.mts"
Cohesion: 0.21
Nodes (14): commandOf(), defaultDeps(), freeOpencodePort(), FreeOptions, FreeResult, FreeStatus, isServe(), Listener (+6 more)

### Community 157 - ".claude/skills/dependency-security/SKILL.md"
Cohesion: 0.13
Nodes (11): Dependency Security, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules, After Approved Remediation, Dependency Security (+3 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "createProjectFacts"
Cohesion: 0.24
Nodes (24): Project depth (pitch `state-project-depth`), createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces(), expandWorkspace(), fileExists() (+16 more)

### Community 160 - "consolidation-migrate.mts"
Cohesion: 0.07
Nodes (49): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES (+41 more)

### Community 161 - "pitch-archive.test.mts"
Cohesion: 0.24
Nodes (15): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), killMidTransaction(), placeLedger() (+7 more)

### Community 162 - "legacy-upgrade.mts"
Cohesion: 0.10
Nodes (42): projectNames(), readProjectBytes(), readProjectText(), apply(), ApplyOptions, approvedSources(), checkSlug(), committedDestinations() (+34 more)

### Community 163 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.18
Nodes (11): Knowledge Graph, Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes, Responsibilities (+3 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "add-skill.test.mts"
Cohesion: 0.24
Nodes (11): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here (+3 more)

### Community 167 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 168 - "orca-run.mts"
Cohesion: 0.11
Nodes (43): Assignment, DispatchOptions, dispatchWithRetries(), report(), bad(), checkCatalog(), CliError, collectInput() (+35 more)

### Community 169 - "Source-review supplement: instruction-compression"
Cohesion: 0.12
Nodes (16): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+8 more)

### Community 170 - "hooks"
Cohesion: 0.15
Nodes (12): _comment, hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart (+4 more)

### Community 171 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 172 - "orca-reconcile.test.mts"
Cohesion: 0.12
Nodes (13): taskKeyOf(), CheckSpec, CATALOG, complete(), deps, ENV, Fixture, git() (+5 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "orca-vendors.md"
Cohesion: 0.08
Nodes (22): Audit, Audit, Execute, Optional Orca coordination, Audit, Execute, Optional Orca coordination, Fix (+14 more)

### Community 176 - "metrics-lock.mts"
Cohesion: 0.15
Nodes (15): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+7 more)

### Community 177 - "orca-launch-gate.test.mts"
Cohesion: 0.11
Nodes (19): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+11 more)

### Community 178 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 179 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 180 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.05
Nodes (34): Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix, Historical naming, Mutation proof, Review and verification chronology, Scope and problem, Source-review supplement: state-quoted-fonts (+26 more)

### Community 181 - "Steps"
Cohesion: 0.12
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 182 - "Phase 5: Cooldown"
Cohesion: 0.06
Nodes (27): Cooldown, 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order) (+19 more)

### Community 183 - "Eval Harness"
Cohesion: 0.18
Nodes (11): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+3 more)

### Community 184 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 185 - "project-state.test.mts"
Cohesion: 0.11
Nodes (24): capabilityMutant(), mutant(), MAX_SCAN_DEPTH, MAX_SCAN_ENTRIES, accessSync(), addFile(), assertState(), bundle (+16 more)

### Community 186 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 187 - "orca-evidence.test.mts"
Cohesion: 0.10
Nodes (18): copy(), deps, entries, ENTRY, Fixture, git(), POSITIVE, proven() (+10 more)

### Community 188 - "Phase 1: Plan"
Cohesion: 0.13
Nodes (15): 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order), Adaptive plan size (+7 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 190 - "Source-review supplement: state-deep-evidence"
Cohesion: 0.13
Nodes (15): Audit and owner decisions, Audit chronology, Build log highlights, Critique rulings, Design decisions, Historical contradictions, Knowledge and followups, Limits and open items (+7 more)

### Community 191 - "token-report.test.mts"
Cohesion: 0.13
Nodes (11): Dimensions, Flows, Snapshot, main(), here, Loose, Nested, SnapshotParts (+3 more)

### Community 192 - "Internationalization (i18n) Rules"
Cohesion: 0.20
Nodes (10): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+2 more)

### Community 193 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 194 - "usableShape"
Cohesion: 0.35
Nodes (13): hasFields(), isCount(), isCountOrNull(), isObject(), isStoredFlow(), isStoredRecord(), isText(), routingResolves() (+5 more)

### Community 195 - ".claude/skills/bundle-sync/SKILL.md"
Cohesion: 0.14
Nodes (9): Bundle Sync, One source, every vendor, Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons (+1 more)

### Community 196 - "makeSync"
Cohesion: 0.18
Nodes (31): argValue(), codeOf(), main(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath(), caseRenamePaths() (+23 more)

### Community 197 - "Phase 2: Build"
Cohesion: 0.13
Nodes (15): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, Output, Parallel subagents, Per-scope inner loop (+7 more)

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.12
Nodes (16): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+8 more)

### Community 200 - "Steps"
Cohesion: 0.06
Nodes (27): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+19 more)

### Community 201 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 202 - "workflow-contracts.test.mts"
Cohesion: 0.25
Nodes (7): auditRequirements(), buildRequirements(), { fs, path }, kickoffHeadings(), kickoffSection(), read(), ROOT

### Community 203 - "validate.test.mts"
Cohesion: 0.08
Nodes (24): NODE_FLAGS, ADAPTERS, boundaryFindings(), files, root, SKIP, sources, testDeps (+16 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - ".claude/agents/build-error-resolver.md"
Cohesion: 0.10
Nodes (13): test-strategy, 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T (+5 more)

### Community 206 - "Code review of the doctor fixture copier"
Cohesion: 0.18
Nodes (8): Commands and results, Cycle 2 security review, Security summary, Attempts that did not work, Code review of the doctor fixture copier, Manifest ownership and preserved coverage, Reproduction, Review summary

### Community 207 - "bundle-sync.mts"
Cohesion: 0.11
Nodes (18): BaseLookup, classify(), colors, Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES, Manifest (+10 more)

### Community 208 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 209 - "skill-sync.test.mts"
Cohesion: 0.07
Nodes (39): Formatting installed content, files(), walk(), BrowserReport, catalogEntry(), cli(), CliOptions, CliState (+31 more)

### Community 210 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 211 - "/search — Search Project Knowledge"
Cohesion: 0.14
Nodes (10): search, Date filter (`since:`), Decision filter (`decision:`), Error filter (`error:`), Important Rules, /search — Search Project Knowledge, Search Tips, Special Filters (+2 more)

### Community 212 - "/impact — Impact Analysis"
Cohesion: 0.13
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 213 - "Project Kickoff"
Cohesion: 0.18
Nodes (11): Context documents, Definition format, Gate, Interview, Labels, Project Kickoff, Publication and recovery, Rules, decision records, and behavior requirements (+3 more)

### Community 214 - "Architectural Boundaries"
Cohesion: 0.06
Nodes (28): impact, App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose (+20 more)

### Community 215 - "2. Search by Scope"
Cohesion: 0.18
Nodes (11): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Knowledge (`/search knowledge "query"`) (+3 more)

### Community 216 - "Pitch: knowledge-distill"
Cohesion: 0.15
Nodes (13): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Evaluation (AI-prompt scope), Knowledge consulted, No-gos (this pitch), Pitch: knowledge-distill, Problem, Rabbit holes (+5 more)

### Community 217 - "Pitch Compress"
Cohesion: 0.17
Nodes (12): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+4 more)

### Community 218 - "installed-upgrade.test.mts"
Cohesion: 0.17
Nodes (19): SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags, git() (+11 more)

### Community 219 - "2. Search by Scope"
Cohesion: 0.18
Nodes (11): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Knowledge (`/search knowledge "query"`) (+3 more)

### Community 220 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 221 - "Re-shape knowledge distill around selective source loading"
Cohesion: 0.15
Nodes (13): Bet decision, Boundaries, Critique findings, Critique round 2 (2026-11-27, Orca), Initial evidence, Knowledge consulted, No-gos (this pitch), Problem (+5 more)

### Community 222 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 223 - "Source-review supplement: agent-model-sweep"
Cohesion: 0.18
Nodes (12): extractAgentProfile(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits, Historical contradictions, Knowledge and lessons, No-gos and resolved rabbit holes (+4 more)

### Community 224 - ".project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md"
Cohesion: 0.24
Nodes (9): Alternatives Considered, Consequences, Context, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status (+1 more)

### Community 225 - "stack.md"
Cohesion: 0.05
Nodes (31): Plan, ui-design, Constraints, Inputs (provided by dispatcher), Output structure, Process, Activities, Adaptive plan size (+23 more)

### Community 226 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "opencode.json"
Cohesion: 0.29
Nodes (5): agent, instructions, model, plugin, $schema

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.12
Nodes (16): Token Consumption Collector, partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record (+8 more)

### Community 229 - "Build Error Resolver"
Cohesion: 0.15
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 230 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 232 - "Shipped: connected-process-graph"
Cohesion: 0.05
Nodes (41): Approval and closure, Approval and closure, Approval and closure, Approval and closure, Approval receipt (p1.approved.toon), Approval receipt (p2a.approved.toon), Approval receipt (p2c.approved.toon), Approval receipt (p2d.approved.toon) (+33 more)

### Community 233 - "transcript-usage.mts"
Cohesion: 0.19
Nodes (15): TranscriptRead, admit(), claudeProjects(), count(), field(), isObject(), MessageUsage, parse() (+7 more)

### Community 234 - "migrate.mts"
Cohesion: 0.36
Nodes (11): addMissingHooks(), FILES, groupScripts(), isRecord(), migrateHooks(), migrateInstanceEntries(), REFERENCES, regular() (+3 more)

### Community 235 - "workflow-doctor.mts"
Cohesion: 0.13
Nodes (11): Workflow Doctor, hasRawHook(), HOOK_EVENTS, HOOK_START, LEGACY_HOOK_EVENTS, checkUsedAgainstSnapshot(), readSnapshotFile(), validateRuntimeImports() (+3 more)

### Community 237 - "Gate-question comparison"
Cohesion: 0.33
Nodes (5): Gate-question comparison, Limits, Method, Reading, Result

### Community 238 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 239 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 240 - "Plan: knowledge-distill"
Cohesion: 0.17
Nodes (12): Exit criteria per scope (machine-checkable), Living-spec deviations log, Parallel dispatch plan, Plan: knowledge-distill, Risks (inherited from pitch rabbit holes), S0, S0 pilot, S1 (+4 more)

### Community 241 - "migrate.test.mts"
Cohesion: 0.28
Nodes (7): fixture(), readFileSync(), settings, sourceSettings, testDeps, tmpdir(), write()

### Community 242 - ".claude/skills/switch/SKILL.md"
Cohesion: 0.18
Nodes (7): switch, Parallel pitches, Steps, /switch — Switch Pitches, Parallel pitches, Steps, /switch — Switch Pitches

### Community 243 - "Pitch compaction"
Cohesion: 0.22
Nodes (9): Deletion gate, Evidence retention, Group coverage, Individual judgment, Inventory and records, Live evidence repair, Pitch compaction, Recovery (+1 more)

### Community 244 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 245 - "reconcile"
Cohesion: 0.23
Nodes (5): checkCollisions(), reconcile(), reconcileEntry(), RegistryApi, VendorsApi

### Community 246 - "workflow-capture.mts"
Cohesion: 0.07
Nodes (46): resolvePhaseContext(), Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent (+38 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (70): LEDGER_V1, AcceptedGap, assertPlainPath(), buildLedger(), checkDestination(), classify(), CliOptions, codeOf() (+62 more)

### Community 248 - "Compaction record: ts-runtime-injection"
Cohesion: 0.25
Nodes (8): Compaction record: ts-runtime-injection, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 249 - "skill-compress-guard.test.mts"
Cohesion: 0.21
Nodes (8): canCompress(), CompressVerdict, defaultDeps(), PROTECTED_DIRS, pythonAvailable(), resolveReal(), testDeps, Examples in Codebase

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "knowledge"
Cohesion: 0.12
Nodes (17): What this project uses, knowledge(), Step 5b: Build the Knowledge Graph, What this project uses, Step 5b: Build the Knowledge Graph, 1. Is the "disconnected files" problem real?, 2. What already works (extend, do not replace), 3. What fails the brief (+9 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Solution sketch (breadboard)

### Community 254 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 255 - "result.md"
Cohesion: 0.22
Nodes (6): Answers, Independent check: **not passed**, Golden cases, Pilot result: **stop**, Source untouched, What the pilot showed

### Community 256 - "Shape"
Cohesion: 0.25
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 257 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 258 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 259 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 260 - "AGENTS.md"
Cohesion: 0.14
Nodes (12): Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+4 more)

### Community 261 - "Done Work"
Cohesion: 0.09
Nodes (22): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 08-knowledge-query-recall — shipped 2026-11-28, archify-replaces-state — shipped 2026-11-23, connected-memory-consolidation — shipped 2026-10-23 (+14 more)

### Community 262 - "_followups.md"
Cohesion: 0.04
Nodes (30): shape-lite, State, Reports, Structure, Fix and rule, Issue: a lazy fence-stripping regex over CLAUDE.md was quadratic, Pattern: reconcile a whole wave of workers before committing any of its scopes, Summary (+22 more)

### Community 263 - ".claude/skills/fix/SKILL.md"
Cohesion: 0.13
Nodes (11): fix, 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix, 1. Triage (gated), 2. Build → Audit → Ship (+3 more)

### Community 264 - "Pitch Compress"
Cohesion: 0.14
Nodes (14): decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md (+6 more)

### Community 266 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 267 - "Audit cycle 1 — fix-sync-worktree-and-installed-tests (2026-11-30)"
Cohesion: 0.25
Nodes (7): Audit cycle 1 — fix-sync-worktree-and-installed-tests (2026-11-30), code-reviewer, Findings, Incidents, Other checks (author-run, not reviews), security-reviewer, test-coverage-checker

### Community 268 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 269 - "flow-render.mts"
Cohesion: 0.10
Nodes (31): Cellish, checked(), esc(), FILE_NAMES, flatten(), GENERATOR, MARKER_LINE(), MARKER_START (+23 more)

### Community 270 - "Bug-fix log: sync in a worktree, and tests outside the source repository"
Cohesion: 0.40
Nodes (4): Bug-fix log: sync in a worktree, and tests outside the source repository, Build (2026-11-30, Orca run `run_4a2a36bc5503`, one codex worker, released), Seen during triage, not reported, Triage

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.10
Nodes (19): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+11 more)

### Community 273 - "standalone"
Cohesion: 0.25
Nodes (8): standalone(), Process relations in the graph, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives, P1-S4 — Graphify integration, 6. Acceptance scenarios

### Community 274 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 275 - ".claude/agents/architect.md"
Cohesion: 0.07
Nodes (27): 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security, 4. Trade-Off Analysis (+19 more)

### Community 276 - "Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit"
Cohesion: 0.29
Nodes (7): Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists

### Community 278 - "ownedPaths"
Cohesion: 0.18
Nodes (10): copyDoctorFixture(), ownedPaths(), Commands and observed output, Security review of the doctor fixture copier, Security summary, Findings, Installed-project fixture test coverage, Mutation results (+2 more)

### Community 279 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 280 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 281 - "re-shape-retrieval.md"
Cohesion: 0.19
Nodes (5): Cross-pitch projection: 03-knowledge-distill re-shape-retrieval, Selective routing eval critique, Skeptic critique of selective source loading, Hill chart for selective source loading, Knowledge distill parked

### Community 282 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 283 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 284 - "Code review"
Cohesion: 0.17
Nodes (10): seedDoctorConfig(), Attempts and limits, Code review, Cross-file review, Findings, Reproduction, Review summary, Code review of the installed-project test fixes (+2 more)

### Community 285 - "Distillation retry using question-specific excerpts"
Cohesion: 0.25
Nodes (8): 1. compact a finished pitch and delete its files safely, 2. ledger coverage cap too many files in a pitch folder, 3. retiring a pitch directory that tests still read, Distillation retry using question-specific excerpts, Independent check status, Packets, Result, Revised pilot boundary

### Community 286 - "Portable AI Development Workflow"
Cohesion: 0.29
Nodes (7): Checking a project without running its code, Choose the script runtime, Concepts (read this first), Documentation, Orca mode (multi-agent), Portable AI Development Workflow, Set up

### Community 287 - "convertV2"
Cohesion: 0.15
Nodes (14): Built, convertV2(), ConfigModel, orca-role-pools followups (shipped 2026-10-17, v2.27.0), Follow-ups and historical limits, Historical contradictions, Audit and review chronology, Delivered behavior (+6 more)

### Community 288 - ".claude/skills/checkpoint/SKILL.md"
Cohesion: 0.22
Nodes (5): checkpoint, /checkpoint — Save Pitch Progress, Steps, /checkpoint — Save Pitch Progress, Steps

### Community 289 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 290 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 291 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 293 - "Codex Orca coordinator parity: retained source evidence"
Cohesion: 0.20
Nodes (10): Audit method and attribution, Codex Orca coordinator parity: retained source evidence, Coverage and guard lessons, Findings and dispositions, Historical discrepancies and durable drift, Host and bootstrap limits, Knowledge and followups, Per-review evidence limits (+2 more)

### Community 295 - "Shape Lite"
Cohesion: 0.29
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 296 - "Project Kickoff"
Cohesion: 0.17
Nodes (11): Context documents, Definition format, Gate, Interview, Labels, Project Kickoff, Publication and recovery, Rules, decision records, and behavior requirements (+3 more)

### Community 297 - "ProcDeps"
Cohesion: 0.12
Nodes (13): commandFailure(), runSkillSync(), script(), ProcDeps, Attempts and limits, Code review — sync in a Git worktree and installed tests, Findings, Root and installed-project test coverage (+5 more)

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 299 - "Shape Lite"
Cohesion: 0.33
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 304 - "token-consumption.test.mts"
Cohesion: 0.07
Nodes (29): CollectorInput, CompletionRecord, Routing, SNAPSHOT_REVISION, BLOCKS, Claude, CLI, COLLECTOR (+21 more)

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.29
Nodes (6): Bundle fixes found by this run (applied), Per-project steps for the PR, Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 306 - "Shipped: sync in a Git worktree, and tests outside the source repository (2.65.0)"
Cohesion: 0.29
Nodes (6): Evidence, Followups, Limits, Reconciliation, Shipped: sync in a Git worktree, and tests outside the source repository (2.65.0), Summary

### Community 307 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 308 - "Findings"
Cohesion: 0.18
Nodes (10): Cycle 2 test coverage review, Findings, Limits and failed attempts, Must-fix / ai-framework/scripts/orca-dispatch.mts:474 / Testing Rule and Guards and Fixes, Must-fix / ai-framework/scripts/orca-preflight.test.mts:579 / Test as You Build and the valid-overlay exit criterion, Remaining audit-fix evidence, Second skill-defaults seed, Should-fix / ai-framework/scripts/orca-preflight.test.mts:481 / Guards and Fixes, Prove the Test Can Fail (+2 more)

### Community 310 - "runDirect"
Cohesion: 0.09
Nodes (29): prompt(), evaluateLaunch(), isWorkerContext(), resolveExecutable(), runDirect(), Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`) (+21 more)

### Community 312 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 316 - ".project/knowledge/patterns/a-thin-cli-keeps-every-guard-in-the-library.md"
Cohesion: 0.10
Nodes (18): Evidence, Pattern: a thin CLI keeps every guard in the library, Summary, The Pattern, Historical assurance and limitations, Review and commit provenance, Scope and build decisions, Source-review supplement: orca-vendor-reconcile-integration (+10 more)

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 319 - "/search — Search Project Knowledge"
Cohesion: 0.22
Nodes (9): Date filter (`since:`), Decision filter (`decision:`), Error filter (`error:`), Important Rules, /search — Search Project Knowledge, Search Tips, Special Filters, Usage Patterns (+1 more)

### Community 320 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 321 - "Source-review supplement: state-fragment-sanitizer"
Cohesion: 0.22
Nodes (9): Build history, Design decisions, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-fragment-sanitizer, Standing constraints, Verification history (+1 more)

### Community 323 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 328 - "Source-review supplement: workflow-usage-metrics"
Cohesion: 0.33
Nodes (6): Audit triage and provenance, Contract limits (historical), Historical counts, Limitations, Scope and revision, Source-review supplement: workflow-usage-metrics

### Community 329 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 332 - "Status"
Cohesion: 0.25
Nodes (8): Active pitches, /cooldown due now (21 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped), Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 333 - "Bundle default skills"
Cohesion: 0.25
Nodes (8): Browser runtime, Bundle default skills, Caveman mode, Compress guard, Coverage: every skill and every agent, Existing projects (upgrading from an older bundle version), Token-usage attribution, Verification

### Community 334 - "Workflow usage metrics"
Cohesion: 0.29
Nodes (7): Bounds and failures, Hook-to-event mapping (planned), Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics

### Community 335 - ".claude/skills/setup/SKILL.md"
Cohesion: 0.09
Nodes (16): setup, Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status (+8 more)

### Community 338 - ".claude/agents/code-reviewer.md"
Cohesion: 0.06
Nodes (28): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+20 more)

### Community 339 - "Instance-managed skills"
Cohesion: 0.25
Nodes (8): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages, Verification

### Community 340 - "Implementation plan for selective source loading"
Cohesion: 0.29
Nodes (7): Approval, Blast radius, Command and data contract, Exit criteria, Implementation plan for selective source loading, Risks, Scope

### Community 345 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.04
Nodes (47): Consequences, Context, Decision, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: `/shape-lite` is a compressed variant of `/shape` that escalates mechanically (+39 more)

### Community 347 - "env.mts"
Cohesion: 0.25
Nodes (6): LegacyFs, LegacyRead, WORKFLOW_ENV_FILE, WORKFLOW_ENV_KEYS, WORKFLOW_ENV_MAX_BYTES, WorkflowEnvReport

### Community 351 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 352 - "consolidation"
Cohesion: 0.13
Nodes (15): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), Bundle Sync, Next steps (what a sync cannot do for the project) (+7 more)

### Community 354 - "skills.md"
Cohesion: 0.20
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: archify-local-library, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 361 - "Hill chart: knowledge-distill"
Cohesion: 0.40
Nodes (4): Hill chart: knowledge-distill, Hill positions reference, Positions, Stuck-uphill watch

### Community 370 - "State report"
Cohesion: 0.09
Nodes (23): Failure modes, How it is run here, Ownership and reset, Pinned Archify, Related, Run it, State report, What it reads, and what it never does (+15 more)

### Community 373 - "Changelog"
Cohesion: 0.07
Nodes (29): [1.2.0] - 2026-09-23, [2.0.1] - 2026-09-23, [2.12.0] - 2026-10-08, [2.14.0] - 2026-10-08, [2.16.1] - 2026-10-08, [2.21.0] - 2026-10-09, [2.22.0] - 2026-10-09, [2.31.7] - 2026-10-19 (+21 more)

### Community 378 - "isBundleSetup"
Cohesion: 0.19
Nodes (13): isBundleSetup(), hookBlock(), hooksDir(), installHooks(), replaceBlock(), Worktree and cross-file review, Acknowledged, Contract rule 2 — Tests that need a root `SETUP.md` (+5 more)

### Community 381 - "Plan: {slug}"
Cohesion: 0.22
Nodes (8): Exit criteria per scope (machine-checkable, ≥1 per scope), Living-spec deviations log, Parallel dispatch plan, Plan: {slug}, Risks (inherited from pitch rabbit holes), S1 — {name}, Scopes, Wireframes (UI scopes only, light)

### Community 382 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 383 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 385 - "Pattern: Warn text patches need their own test assertion"
Cohesion: 0.25
Nodes (8): Examples in Codebase, Pattern: Warn text patches need their own test assertion, Related Patterns, Summary, The Pattern, What happened, When NOT to Use, When to Use

### Community 392 - "outcome"
Cohesion: 0.29
Nodes (6): outcome(), Coverage and mutation checks, Findings, Installed-project tests and Orca report payload audit, Limits and failed attempts, P2a-S4 — Outcome-record template + lint

### Community 393 - "Shipped: tests in installed projects, and an object payload in a worker report (2.65.1)"
Cohesion: 0.29
Nodes (6): Evidence, Followups, Limits, Reconciliation, Shipped: tests in installed projects, and an object payload in a worker report (2.65.1), Summary

### Community 394 - "retry-excerpts.md"
Cohesion: 0.17
Nodes (8): Batch, Context, Pattern, Pattern: when a person must judge each file, give each file its own ledger entry, Independent check of the excerpt retry, Load and remaining evidence, Results, Revised excerpt text

### Community 396 - "Automated selective loading pilot"
Cohesion: 0.50
Nodes (4): Automated selective loading pilot, Scope of the result, What ran, Words loaded

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 404 - "Decision: TOON subset grammar for `ai-workflow.toon`"
Cohesion: 0.33
Nodes (6): Decision: TOON subset grammar for `ai-workflow.toon`, Line/column contract, Migration rule, Rejection modes, Spec version, Subset grammar

### Community 408 - "Audit cycle 1 — fix-installed-project-tests (2026-11-30)"
Cohesion: 0.33
Nodes (5): Audit cycle 1 — fix-installed-project-tests (2026-11-30), code-reviewer, Findings (planted defect left out), security-reviewer, test-coverage-checker

### Community 409 - "Audit cycle 2 — fix-installed-project-tests (2026-11-30)"
Cohesion: 0.33
Nodes (5): Audit cycle 2 — fix-installed-project-tests (2026-11-30), code-reviewer, Findings (planted defect left out), security-reviewer, test-coverage-checker

### Community 410 - "Audit cycle 3 — fix-installed-project-tests (2026-11-30)"
Cohesion: 0.33
Nodes (5): Audit cycle 3 — fix-installed-project-tests (2026-11-30), code-reviewer, Findings (planted defect left out), security-reviewer, test-coverage-checker

### Community 413 - "Bug-fix log: tests that fail in installed projects, and the Orca report format"
Cohesion: 0.33
Nodes (5): Audit (details: `audit-cycle-1.md` to `audit-cycle-3.md`), Bug-fix log: tests that fail in installed projects, and the Orca report format, Build (2026-11-30, Orca run `run_d52f9c2f1886`, one codex worker, released), Orca report format, Triage

### Community 421 - "Setup Validator"
Cohesion: 0.40
Nodes (5): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks

### Community 423 - "Testing"
Cohesion: 0.40
Nodes (5): Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options, Testing, Why some tests stay slow

### Community 433 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 435 - ".project/knowledge/issues/fixtures-built-from-the-shipped-list-hide-what-a-real-install-holds.md"
Cohesion: 0.17
Nodes (12): Issue: a path under .git fails with ENOTDIR in a linked worktree, Prevention, Root Cause, Solution, Summary, Issue: tests passed while real installs reported `unclear`, Prevention, Root Cause (+4 more)

### Community 451 - "Load test: **failed**"
Cohesion: 0.29
Nodes (5): Best possible case for this batch, Load test: **failed**, Load test, fixed before any compact text was written, Today, With the compact form

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 501 - "RuntimeDeps"
Cohesion: 0.08
Nodes (39): AdmittedEntry, applyAdmitted(), ApplyOptions, ApplyResult, Ctx, ensureParents(), entryPaths(), ENV_ALLOWLIST (+31 more)

### Community 514 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.18
Nodes (11): slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Live harness and matrix, Review rounds, Scope and contract (+3 more)

## Knowledge Gaps
- **4003 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+3998 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4424 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **128 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `skill-registry.mts`, `orca-reconcile.mts`, `Source-review supplement: state-ai-authoring`, `Followups`, `token-consumption.mts`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `config-migrate.mts`, `Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason`, `review-bench.mts`, `node.mts`, `graphify.mts`, `project-state.mts`, `FsDeps`, `workspace-report.mts`, `stuck-uphill-detector.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `runtime.test.mts`, `workflow-metrics-state.mts`, `orca-start.mts`, `changelog.test.mts`, `skill-defaults.mts`, `workflow-metrics-state.test.mts`, `instruction-loading.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `loadConfig`, `orca-eval-grader.mts`, `flow-report.mts`, `orca-dispatch.mts`, `facts-project.mts`, `skill-source.mts`, `skill-vendors.test.mts`, `config-migrate.test.mts`, `orca-run.test.mts`, `graphify-relations.mts`, `facts-project.test.mts`, `skill-vendors.mts`, `test-helpers.mts`, `orca-eval-grader.test.mts`, `add-skill.mts`, `orca-start.test.mts`, `setup-validator.mts`, `orca-launch-gate.mts`, `orca-diff-admit.test.mts`, `config.mts`, `orca-preflight.mts`, `toon-convert.test.mts`, `outcome-record.mts`, `Pattern: a source scanner fails closed on whatever it cannot read`, `createNodeDeps`, `orca-ledger.mts`, `skill-sync.mts`, `types.mts`, `pre-ship-verify.mts`, `data-file.mts`, `orca-dispatch.test.mts`, `orca-policy.mts`, `opencode-service.mts`, `consolidation-migrate.mts`, `legacy-upgrade.mts`, `Entity: Graphify (knowledge-graph front end)`, `add-skill.test.mts`, `orca-run.mts`, `metrics-lock.mts`, `orca-launch-gate.test.mts`, `project-state.test.mts`, `orca-evidence.test.mts`, `validate.test.mts`, `orca-apply.test.mts`, `bundle-sync.mts`, `skill-sync.test.mts`, `transcript-usage.mts`, `migrate.mts`, `workflow-doctor.mts`, `workflow-capture.mts`, `pitch-compress.mts`, `Compaction record: ts-runtime-injection`, `skill-compress-guard.test.mts`, `token-consumption.test.mts`, `runDirect`, `Implementation plan for selective source loading`, `env.mts`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Are the 10 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 10 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4003 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skill-registry.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.08985200845665962 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `[2.19.1] - 2026-10-08`, `[2.30.0] - 2026-10-17`, `[2.45.0] - 2026-10-22`, `[2.62.0] - 2026-11-28`, `[2.50.1] - 2026-10-23`, `_followups.md`, `[2.35.0] - 2026-10-20`, `[2.51.0] - 2026-11-23`, `[2.31.8] - 2026-10-19`, `[2.34.0] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.22.3] - 2026-10-09`, `[2.55.0] - 2026-11-25`, `[2.8.4] - 2026-09-26`, `[1.1.0] - 2026-09-23`, `[2.31.5] - 2026-10-18`, `[2.16.0] - 2026-10-08`, `[1.2.1] - 2026-09-23`, `[2.29.0] - 2026-10-17`, `[2.37.0] - 2026-10-20`, `[2.2.0] - 2026-09-23`, `[2.13.0] - 2026-10-08`, `[2.17.0] - 2026-10-08`, `[2.58.1] - 2026-11-26`, `[2.53.0] - 2026-11-24`, `[2.19.0] - 2026-10-08`, `[2.22.2] - 2026-10-09`, `[2.44.0] - 2026-10-22`, `[2.64.1] - 2026-11-29`, `[2.8.0] - 2026-09-25`, `[2.8.5] - 2026-09-26`, `[2.47.1] - 2026-10-22`, `[2.63.0] - 2026-11-28`, `[2.16.2] - 2026-10-08`, `[2.65.0] - 2026-11-30`, `[2.6.0] - 2026-09-25`, `[2.1.0] - 2026-09-23`, `[2.50.2] - 2026-11-23`, `[2.31.3] - 2026-10-18`, `[2.8.2] - 2026-09-26`, `[2.30.1] - 2026-10-17`, `[2.15.1] - 2026-10-08`, `[2.22.1] - 2026-10-09`, `[2.31.2] - 2026-10-18`, `[2.39.0] - 2026-10-21`, `[2.31.0] - 2026-10-17`, `[2.48.1] - 2026-10-22`, `[2.42.0] - 2026-10-22`, `[2.32.1] - 2026-10-19`, `[2.8.3] - 2026-09-26`, `[2.18.1] - 2026-10-08`, `[2.25.0] - 2026-10-16`, `[2.26.0] - 2026-10-16`, `[2.35.1] - 2026-10-20`, `[2.31.6] - 2026-10-19`, `[2.37.1] - 2026-10-20`, `[2.20.1] - 2026-10-08`, `[2.9.1] - 2026-10-07`, `[2.31.1] - 2026-10-18`, `[2.27.0] - 2026-10-16`, `[2.36.0] - 2026-10-20`, `[2.3.0] - 2026-09-24`, `[2.43.0] - 2026-10-22`, `[2.0.0] - 2026-09-23`, `[2.52.0] - 2026-11-23`, `[2.45.1] - 2026-10-22`, `[2.50.3] - 2026-11-23`, `[2.58.0] - 2026-11-26`, `[2.57.0] - 2026-11-25`, `[2.59.0] - 2026-11-26`, `[2.8.1] - 2026-09-25`, `[2.31.4] - 2026-10-18`, `[2.40.0] - 2026-10-21`, `[2.4.0] - 2026-09-25`, `[2.54.0] - 2026-11-24`, `[2.15.0] - 2026-10-08`, `[1.0.0] - 2026-09-23`, `[2.61.0] - 2026-11-28`, `[2.24.0] - 2026-10-16`, `[1.1.1] - 2026-09-23`, `[2.11.0] - 2026-10-08`, `[2.47.0] - 2026-10-22`, `[2.11.1] - 2026-10-08`, `[2.18.0] - 2026-10-08`, `[2.20.0] - 2026-10-08`, `[2.22.5] - 2026-10-09`, `[2.50.0] - 2026-10-23`, `[2.46.0] - 2026-10-22`, `[2.48.0] - 2026-10-22`, `[2.56.0] - 2026-11-25`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.10.0] - 2026-10-07`, `[2.14.1] - 2026-10-08`, `[2.28.0] - 2026-10-16`, `[2.22.4] - 2026-10-09`, `[2.23.0] - 2026-10-16`, `[2.38.0] - 2026-10-21`, `[2.33.0] - 2026-10-19`, `[2.59.2] - 2026-11-26`, `[2.52.1] - 2026-11-24`, `[2.59.3] - 2026-11-27`, `[2.60.0] - 2026-11-27`, `[2.64.0] - 2026-11-28`, `[2.32.0] - 2026-10-19`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `createNodeDeps()` (e.g. with `readStdin()` and `Build decisions and deviations`) actually correct?**
  _`createNodeDeps()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `orca-reconcile.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.0962566844919786 - nodes in this community are weakly interconnected._