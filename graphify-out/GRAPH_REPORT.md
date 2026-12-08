# Graph Report - ai-workflow-portable  (2026-12-08)

## Corpus Check
- 905 files · ~993,056 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 8998 nodes · 17094 edges · 545 communities (410 shown, 135 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 1159 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `afd84b25`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- skill-registry.mts
- mcp.mts
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- opencode-plugin.test.mts
- token-report.mts
- Followups
- toon-data.mts
- token-consumption.mts
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- facts-sql.test.mts
- config-migrate.mts
- Issue: guard tests can fail for the wrong reason
- Review Checklist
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
- runtime.test.mts
- Source-review supplement: fix-instruction-conflicts
- workspace-report.mts
- Observability Rules
- Performance Rules
- types.mts
- project-state.test.mts
- CI/CD & Deployment Rules
- Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine
- orca-diff-admit.mts
- orca-contract.mts
- Source-review supplement: unified-toon-config
- facts-sql.mts
- Pattern: Allow-list untrusted labels at ingest, and again at the place they are rendered
- /setup — Project Setup & Context Generation
- workflow-metrics-state.mts
- orca-start.mts
- .project/knowledge/decisions/project-state-report-design.md
- .project/knowledge/issues/package-less-bundle-ship-wrapper-cannot-select-checks.md
- NODE_FLAGS
- Codex Orca coordinator parity: retained source evidence
- reconcile
- workflow-metrics-state.test.mts
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- config.test.mts
- orca-eval-grader.mts
- flow-report.mts
- orca-vendors.md
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- facts-project.mts
- skill-source.mts
- skill-vendors.test.mts
- Knowledge Graph
- Knowledge Graph
- .rmSync
- Model Routing Strategy
- orca-run.test.mts
- graphify-relations.mts
- facts-project.test.mts
- Audit of pitch 07-archify-local-library: test coverage
- Source-review supplement: token-attribution
- orca-launch-gate.mts
- /sync — Sync Tasks with Notion
- Security Reviewer
- OpenCode + Orca Handoff
- createTestDeps
- .claude/skills/add-skill/SKILL.md
- facts-gather.test.mts
- .project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md
- orca-dispatch.mts
- AI Tool Use Constraints & Enforcement
- Audit reviews: connected-memory-consolidation
- createFactsGather
- .project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md
- installed-upgrade.test.mts
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- Findings
- PitchCompressApi
- setup-validator.mts
- spawnSync
- workflow-doctor.test.mts
- Security review
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- .project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md
- Plan: connected-memory-consolidation
- config.mts
- ledger-schema.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- Optional Orca vendor policy
- .claude/agents/planner.md
- Refactor & Dead Code Cleaner
- Steps
- add-skill.test.mts
- orca-preflight.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- find
- mcp-vendors.mts
- isSameVersion
- ref_node_assert
- /test-strategy — Smart Testing
- Harness Integration Guide
- index.md
- createNodeDeps
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- harnesses.md
- AGENTS.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- loadConfig
- /setup — Project Setup & Context Generation
- orca-ledger.mts
- orca-launch-gate.test.mts
- entry.mts
- Pitch compaction: retained delivery and safety history
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- validUsage
- .claude/skills/setup/SKILL.md
- Feature: [Feature Name]
- setup-validator.test.mts
- orca-reconcile.test.mts
- /test-strategy — Smart Testing
- data-file.mts
- token-consumption.ts
- orca-dispatch.test.mts
- post-edit-check.mts
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- Compaction record: readme-split
- review-bench.test.mts
- Entity: Name
- runDirect
- Compaction record: independent-rereview-catch-up
- Source-review supplement: workflow-usage-capture
- .claude/agents/test-coverage-checker.md
- .claude/skills/workflow-doctor/SKILL.md
- .claude/skills/dependency-security/SKILL.md
- Bug: [Short Description]
- createProjectFacts
- consolidation-migrate.mts
- pitch-archive.test.mts
- legacy-upgrade.mts
- orca-reconcile.mts
- Issue: Title
- Pattern: Title
- config-migrate.test.mts
- .claude/agents/cross-pitch-conflict-checker.md
- orca-run.mts
- opencode.json
- hooks
- mcp.test.mts
- Codex handoff — start here
- Issue: Title
- Pattern: Title
- Source-review supplement: orca-vendor-orchestration
- test-helpers.mts
- orca-start.test.mts
- orca-diff-admit.test.mts
- Decision Title
- connected-memory-consolidation
- Steps
- .claude/skills/cooldown/SKILL.md
- docs-links.mts
- .claude/agents/skeptic.md
- Compaction record: workflow-usage-metrics
- .claude/agents/knowledge-historian.md
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- skill-sync.mts
- Security Reviewer
- Source-review supplement: state-deep-evidence
- token-report.test.mts
- README.md
- migrate.test.mts
- Pitch: 09b-manage-mcp
- Issue: a subagent's audit report contained numbers and names the code and the test run contradicted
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
- Issue: `test.skip` is a follow-up, not a finish
- bundle-sync.mts
- .claude/agents/eval-runner.md
- browser-runtime.test.mts
- Pitch: {slug}
- /search — Search Project Knowledge
- /impact — Impact Analysis
- Project Kickoff
- Architectural Boundaries
- upgrade.test.mts
- Pitch: knowledge-distill
- Pitch Compress
- Pitch 07, audit cycle 3: test coverage of the transaction rewrite
- Compaction record: fix-workflow-runner-env
- .claude/skills/changelog/SKILL.md
- Re-shape knowledge distill around selective source loading
- after
- Source-review supplement: agent-model-sweep
- workspace-report.test.mts
- .claude/agents/i18n-checker.md
- .claude/agents/eval-regression-projector.md
- MCP servers: registry and access contract
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- Build Error Resolver
- Source-review supplement: token-time-report
- .claude/skills/eval-harness/SKILL.md
- Shipped: consolidation-schemas
- transcript-usage.mts
- migrate.mts
- skillIgnoreRules
- [2.50.1] - 2026-10-23
- convertV2
- Source-review supplement: runner-aware-runtime-boundary-validator
- Bundle Sync
- Plan: knowledge-distill
- standalone
- .claude/skills/switch/SKILL.md
- Pitch compaction
- afterWrite
- add-skill.mts
- workflow-capture.mts
- pitch-compress.mts
- graphify.test.mts
- .project/knowledge/decisions/judge-knowledge-search-changes-on-blind-tasks-not-citations.md
- AI-Assisted Development Workflow
- knowledge
- Runs
- Pitch: connected-memory-consolidation
- Pitch 07 code review
- stack.md
- Plan: 09a-mcp-access-check
- Phase 4: Ship
- Source-review supplement: instruction-compression
- Project state report: retained source detail
- AGENTS.md
- Done Work
- _followups.md
- Eval Harness
- Pitch Compress
- project/records/shipped/_template.md
- Eval Workflow
- Audit cycle 1 — fix-sync-worktree-and-installed-tests (2026-11-30)
- Eval Workflow
- flow-render.mts
- Bug-fix log: sync in a worktree, and tests outside the source repository
- 03-knowledge-distill/deviations.md
- SETUP — Portable AI Development Workflow
- .lstat
- Critique
- .claude/agents/architect.md
- Pitch 07 · Audit cycle 3 · Code review
- author-notes.md
- Setup Validator
- Grader Types
- Integration Patterns
- re-shape-retrieval.md
- Grader Types
- Integration Patterns
- Code review
- Distillation retry using question-specific excerpts
- orcaMultiAgentEnabled
- Pitch 07 · Audit cycle 3 · Code review
- fail
- writeAccessJson
- S1 probe spike: vendor MCP status commands
- .claude/skills/bundle-sync/SKILL.md
- .claude/skills/critique/SKILL.md
- ownedPaths
- [2.35.0] - 2026-10-20
- .claude/skills/shape-lite/SKILL.md
- Project Kickoff
- Shape
- Pitch: workflow-v3-rollout
- Compaction record: bundle-sync-marker-fix
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- token-consumption.test.mts
- Rollout readiness: workflow-v3-rollout
- Shipped: sync in a Git worktree, and tests outside the source repository (2.65.0)
- Audit of pitch 07-archify-local-library: test coverage
- Phase 5: Cooldown
- Code review of the doctor fixture copier
- 09a-mcp-access-check: test-coverage-checker report
- [2.51.0] - 2026-11-23
- Code review · 09a MCP access check · audit cycle 2
- Compaction record: orca-vendor-dispatch
- [2.31.8] - 2026-10-19
- [2.34.0] - 2026-10-19
- Compaction record: orca-vendor-reconcile-integration
- ADR-NNNN: [Decision Title]
- Collector robustness: retained implementation history
- Plan: 07-archify-local-library
- Instance-managed skills
- /impact — Impact Analysis
- [2.8.6] - 2026-09-28
- Source-review supplement: path-safety-hardening
- .existsSync
- usableShape
- skill-sync.test.mts
- .claude/agents/cross-pitch-projector.md
- Shipped: tests in installed projects, and an object payload in a worker report (2.65.1)
- Metrics report dimensions: retained source detail
- Phase 1: Plan
- .project/context/README.md
- toon-convert.test.mts
- Bundle default skills
- Refactor & Dead Code Cleaner
- PitchArchiveApi
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- .cursor/agents/code-reviewer.md
- .claude/skills/pitch-compress/SKILL.md
- Implementation plan for selective source loading
- Internationalization (i18n) Rules
- [2.8.4] - 2026-09-26
- .claude/skills/ship-pitch/SKILL.md
- Pitch: archify-local-library
- Entity: Graphify (knowledge-graph front end)
- resolveAssignment
- Critique
- [2.31.5] - 2026-10-18
- Shipped: connected-process-graph
- [2.0.1] - 2026-09-23
- Shipped: installed-sync
- [2.13.0] - 2026-10-08
- [2.18.0] - 2026-10-08
- Closing criteria requiring an owner decision
- [2.37.0] - 2026-10-20
- Compaction record: orca-vendor-reconcile
- Source-review supplement: fix-orca-dispatch-resume-gate
- [2.17.0] - 2026-10-08
- [2.58.1] - 2026-11-26
- Hill chart: knowledge-distill
- [2.53.0] - 2026-11-24
- Portable skill defaults: retained design and verification
- [2.22.2] - 2026-10-09
- [2.19.0] - 2026-10-08
- [2.64.1] - 2026-11-29
- [2.8.0] - 2026-09-25
- [2.8.5] - 2026-09-26
- .project/status.md
- State report
- Compaction record: state-quoted-fonts
- [2.16.2] - 2026-10-08
- Changelog
- fix-graph-query-hides-knowledge (bug-fix)
- Pitch: 09a-mcp-access-check
- [2.6.0] - 2026-09-25
- fix-sync-worktree-and-installed-tests/deviations.md
- isBundleSetup
- [2.1.0] - 2026-09-23
- [2.50.2] - 2026-11-23
- unsupported
- .claude/agents/appetite-auditor.md
- Source-review supplement: shape-lite
- readData
- Issue: a skill installed in the source checkout ships to every synced project as a broken orphan
- Audit cycle 2 — 07-archify-local-library (2026-12-08)
- [2.31.3] - 2026-10-18
- Audit cycle 3 — 07-archify-local-library (2026-12-08)
- [2.29.0] - 2026-10-17
- [2.30.1] - 2026-10-17
- Shipped: add-skill keeps installed skill packages out of Git (2.66.0)
- outcome
- Testing Rules
- retry-excerpts.md
- .project/records/shipped/_template.md
- .claude/agents/code-reviewer.md
- [1.1.0] - 2026-09-23
- [2.15.1] - 2026-10-08
- [2.22.1] - 2026-10-09
- Hill chart: {slug}
- [2.31.2] - 2026-10-18
- [2.39.0] - 2026-10-21
- [2.31.0] - 2026-10-17
- [2.31.1] - 2026-10-18
- [2.11.0] - 2026-10-08
- [2.42.0] - 2026-10-22
- [2.32.1] - 2026-10-19
- Audit cycle 1 — fix-installed-project-tests (2026-11-30)
- Audit cycle 2 — fix-installed-project-tests (2026-11-30)
- Audit cycle 3 — fix-installed-project-tests (2026-11-30)
- [2.8.3] - 2026-09-26
- [2.47.0] - 2026-10-22
- Cross-pitch projection: 09-mcp-registry
- Nielsen's 10 Usability Heuristics for Evaluation
- [2.18.1] - 2026-10-08
- [2.47.1] - 2026-10-22
- [2.48.0] - 2026-10-22
- Hill chart: 09a-mcp-access-check
- [2.25.0] - 2026-10-16
- [2.14.1] - 2026-10-08
- [2.48.1] - 2026-10-22
- [2.26.0] - 2026-10-16
- [2.65.0] - 2026-11-30
- [2.35.1] - 2026-10-20
- UI/UX Review Standards
- [2.16.0] - 2026-10-08
- [2.37.1] - 2026-10-20
- Shape
- [2.9.1] - 2026-10-07
- [2.67.0] - 2026-12-08
- [2.20.0] - 2026-10-08
- [2.36.0] - 2026-10-20
- Live runs: state-ai-authoring
- [2.3.0] - 2026-09-24
- Shipped: MCP access check (2.67.0)
- Bundle Sync
- Hill chart: 07-archify-local-library
- [2.27.0] - 2026-10-16
- Portable skill installation: retained source history
- [2.0.0] - 2026-09-23
- Skeptic critique
- [2.52.0] - 2026-11-23
- [1.2.0] - 2026-09-23
- [2.12.0] - 2026-10-08
- [2.45.1] - 2026-10-22
- [2.50.3] - 2026-11-23
- [2.58.0] - 2026-11-26
- [2.57.0] - 2026-11-25
- [2.59.0] - 2026-11-26
- usage-log.md
- Decision: how `/pitch-compress` decides a deletion is safe
- Architecture Context
- Audit cycle 1 — 09a-mcp-access-check (2026-12-08)
- [2.31.4] - 2026-10-18
- [2.2.0] - 2026-09-23
- [2.40.0] - 2026-10-21
- [2.4.0] - 2026-09-25
- [2.54.0] - 2026-11-24
- installHooks
- [2.41.0] - 2026-10-22
- [2.15.0] - 2026-10-08
- [2.43.1] - 2026-10-22
- [2.61.0] - 2026-11-28
- [2.24.0] - 2026-10-16
- [1.1.1] - 2026-09-23
- [2.55.0] - 2026-11-25
- [2.59.1] - 2026-11-26
- [2.11.1] - 2026-10-08
- [2.65.1] - 2026-11-30
- .claude/skills/fix/SKILL.md
- [2.8.2] - 2026-09-26
- [2.50.0] - 2026-10-23
- [2.46.0] - 2026-10-22
- .claude/skills/project-kickoff/SKILL.md
- Hill chart: {slug}
- [2.56.0] - 2026-11-25
- [2.5.0] - 2026-09-25
- [2.7.0] - 2026-09-25
- Knowledge Index
- 2. Search by Scope
- [2.66.0] - 2026-12-08
- fix-installed-project-tests/deviations.md
- [2.28.0] - 2026-10-16
- [2.9.0] - 2026-10-07
- [2.22.4] - 2026-10-09
- Bug-fix log: tests that fail in installed projects, and the Orca report format
- [2.23.0] - 2026-10-16
- [2.38.0] - 2026-10-21
- [2.33.0] - 2026-10-19
- Source-review supplement: orca-vendor-foundation
- Source-review supplement: ts-runtime-injection
- [2.59.2] - 2026-11-26
- [2.52.1] - 2026-11-24
- [2.59.3] - 2026-11-27
- [2.60.0] - 2026-11-27
- Source-review supplement: workflow-usage-metrics
- 2. Search by Scope
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- isSupportedVersion
- Shipped: legacy-upgrade
- RuntimeDeps
- .cursor/agents/ux-reviewer.md
- Source-review supplement: independent-rereview-catch-up
- /search — Search Project Knowledge
- Plan
- Plan: {slug}
- [2.32.0] - 2026-10-19
- [2.16.1] - 2026-10-08
- [2.21.0] - 2026-10-09
- Source-review supplement: state-quoted-fonts
- [2.22.3] - 2026-10-09
- [2.31.7] - 2026-10-19
- [2.44.0] - 2026-10-22
- Source-review supplement: state-ai-authoring
- 9. Scripts That Read or Write a Project Tree
- Plan
- Pitch 07 code review
- Source-review supplement: toon-machine-data
- Compaction record: ts-runtime-injection
- Phase 0: Shape
- Load test: **failed**
- Code review · 09a MCP access check · audit cycle 2
- [2.19.1] - 2026-10-08
- Portable AI Development Workflow
- [2.30.0] - 2026-10-17
- [2.45.0] - 2026-10-22
- Step 2: Generate Documents
- Cross-pitch projection: 09b-manage-mcp
- Step 2: Generate Documents
- Decision: TOON subset grammar for `ai-workflow.toon`
- Gate-question comparison
- Cross-pitch projection: 09b-manage-mcp
- .claude/skills/test-strategy/SKILL.md
- Testing
- Component Size Rules
- Security review of 09a-mcp-access-check, audit cycle 3
- Ship knowledge extraction and incident triage
- Appetite-auditor critique: workspace-slim + knowledge-distill
- Workflow Doctor
- Automated selective loading pilot
- 09b-manage-mcp appetite critique
- 09b-manage-mcp appetite critique
- 09b-manage-mcp/hill.md

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 175 edges
2. `createNodeDeps()` - 128 edges
3. `Changelog` - 121 edges
4. `createTestDeps()` - 107 edges
5. `Followups` - 96 edges
6. `tempFixture()` - 80 edges
7. `main()` - 72 edges
8. `createPitchCompress()` - 70 edges
9. `spawnSync()` - 59 edges
10. `runDirect()` - 57 edges

## Surprising Connections (you probably didn't know these)
- `What shipped` --references--> `resolvePhaseContext()`  [INFERRED]
  .project/records/legacy-upgrades/token-attribution.md → ai-framework/hooks/scripts/token-consumption.mts
- `Design` --references--> `install()`  [INFERRED]
  .project/pitches/07-archify-local-library/plan.md → ai-framework/scripts/browser-runtime.test.mts
- `Acknowledged` --references--> `readIfExists()`  [INFERRED]
  .project/pitches/fix-sync-worktree-and-installed-tests/audit-reports/tests.md → ai-framework/scripts/bundle-sync.mts
- `Security §9 and checklist G` --references--> `runSkillSync()`  [INFERRED]
  .project/pitches/fix-sync-worktree-and-installed-tests/audit-reports/security.md → ai-framework/scripts/bundle-sync.mts
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts

## Import Cycles
- None detected.

## Communities (545 total, 135 thin omitted)

### Community 0 - "skill-registry.mts"
Cohesion: 0.09
Nodes (36): acquire(), cleanup(), codeOf(), Created, defaultDeps(), fromBase64(), Journal, json() (+28 more)

### Community 1 - "mcp.mts"
Cohesion: 0.06
Nodes (52): HOOK_EVENTS, HOOK_START, LEGACY_HOOK_EVENTS, ACCESS_PATH, AccessRefusal, AccessResult, AccessWrite, addVendorFindings() (+44 more)

### Community 2 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.06
Nodes (37): Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Consequences, Context, Decision (+29 more)

### Community 3 - "opencode-plugin.test.mts"
Cohesion: 0.11
Nodes (12): Event, here, PluginRun, pluginUrl, snapshot(), snapshotOf(), testDeps, ToolHook (+4 more)

### Community 4 - "token-report.mts"
Cohesion: 0.08
Nodes (61): AVAILABILITY, basisText(), change(), cleanDimension(), CleanFlowPhase, CleanFlowPitch, CleanFlows, CleanRecord (+53 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (74): FsConstants, agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+66 more)

### Community 6 - "toon-data.mts"
Cohesion: 0.18
Nodes (18): DATA_GRAMMAR_VERSION, DataError, DataProblem, encodeArray(), encodeObject(), EncodeOutcome, hasLoneSurrogate(), Header (+10 more)

### Community 7 - "token-consumption.mts"
Cohesion: 0.06
Nodes (73): withLease(), activeContext, addNumber(), applyDimensions(), applyFlows(), applyRecord(), applyToRow(), applyToSnapshot() (+65 more)

### Community 8 - "Security Rules"
Cohesion: 0.06
Nodes (36): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+28 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.08
Nodes (52): archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf(), CompactionContext, createPitchArchive(), archive() (+44 more)

### Community 10 - "main"
Cohesion: 0.14
Nodes (50): checkUsedAgainstSnapshot(), readSnapshotFile(), inspectWorkflowEnv(), context(), main(), absolute(), checkAgent(), checkCavemanState() (+42 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.07
Nodes (52): main(), allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, createReports() (+44 more)

### Community 12 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (12): SqlFile, BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel() (+4 more)

### Community 13 - "config-migrate.mts"
Cohesion: 0.10
Nodes (41): assertPinned(), buildModel(), DEFAULT_MODELS_TOON, describe(), DirPin, ensureDirectory(), entry(), errorCode() (+33 more)

### Community 14 - "Issue: guard tests can fail for the wrong reason"
Cohesion: 0.08
Nodes (27): Consequences, Decision: how Orca starts automatically on workflow phases, Dependencies, Entity: Orca Policy loader (`.project/orchestration.json`), Interactions, Key APIs, Location, Notes (+19 more)

### Community 15 - "Review Checklist"
Cohesion: 0.18
Nodes (11): Consistency, Control & Freedom, Efficiency, Error Handling, Help, Language & Concepts, Recognition, Recovery (+3 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.08
Nodes (26): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Cross-feature dependency?, Dual-Path Rendering Parity, Extract a component when:, Extract a hook/composable when:, Extract a utility when: (+18 more)

### Community 17 - "semver-range.mts"
Cohesion: 0.07
Nodes (42): engineRange, versionDetail(), bump(), Comparator, compareVersions(), desugar(), holds(), isDigit() (+34 more)

### Community 18 - "Context Management"
Cohesion: 0.05
Nodes (34): resume, 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority (+26 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (30): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+22 more)

### Community 20 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.04
Nodes (61): Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives, Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23) (+53 more)

### Community 21 - ".cursor/agents/architect.md"
Cohesion: 0.07
Nodes (27): 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security, 4. Trade-Off Analysis (+19 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.05
Nodes (44): valid(), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — second correction to the S0 entry (supersedes the one above), 2026-10-08 — stale `.state-stage` blocks --apply, Acknowledged → log.md, Acknowledged → log.md / followups (+36 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.08
Nodes (55): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+47 more)

### Community 24 - "Check questions (frozen before any compact text existed)"
Cohesion: 0.07
Nodes (27): Check questions (frozen before any compact text existed), Q01 (rule, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q02 (rule, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q03 (limit, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q04 (evidence, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q05 (conflict, a-ledger-for-judged-files-lists-every-file), Q06 (exception, a-ledger-for-judged-files-lists-every-file), Q07 (rule, live-test-evidence-outlived-its-pitch-path) (+19 more)

### Community 25 - "node.mts"
Cohesion: 0.08
Nodes (15): boundedClose(), cleanupError(), closedChildren, nodeNet, ownedChildren, pendingChildPids(), posixGroupIsRunning(), ProcessGroupInspection (+7 more)

### Community 26 - "graphify.mts"
Cohesion: 0.06
Nodes (40): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+32 more)

### Community 27 - "project-state.mts"
Cohesion: 0.12
Nodes (32): BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, hasBundleSetup() (+24 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 29 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 30 - "runtime.test.mts"
Cohesion: 0.04
Nodes (42): project(), tmpdir(), Guards and Fixes, withCli(), absolutePathEntries(), modelsToon(), adapters, commandFixture() (+34 more)

### Community 31 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.29
Nodes (7): Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

### Community 32 - "workspace-report.mts"
Cohesion: 0.13
Nodes (28): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+20 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (23): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+15 more)

### Community 35 - "types.mts"
Cohesion: 0.08
Nodes (27): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+19 more)

### Community 36 - "project-state.test.mts"
Cohesion: 0.16
Nodes (19): manifest(), toon(), accessSync(), addFile(), bundle, bundleSetup, copyInstalledFiles(), copySourceFolder() (+11 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine"
Cohesion: 0.09
Nodes (19): Issue: a headless CLI can work in the wrong directory even when the process cwd is right, Prevention, Solution, Summary, Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine, Rule, Summary, Issue: a `node --test` child started from inside a test inherits `NODE_TEST_CONTEXT` (+11 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.06
Nodes (41): ADMIT_BUDGET_MS, admitDiff(), AdmitOptions, AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder (+33 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (32): buildSnapshot(), byteLength(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot, diffContract() (+24 more)

### Community 41 - "Source-review supplement: unified-toon-config"
Cohesion: 0.12
Nodes (16): ConfigMigration, errorCode(), oexLock(), tempPath(), wxRename(), Change, EntryMigration, Design and rabbit holes (+8 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.12
Nodes (23): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+15 more)

### Community 43 - "Pattern: Allow-list untrusted labels at ingest, and again at the place they are rendered"
Cohesion: 0.04
Nodes (58): Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary, Consequences, Decision, Decision: how token metrics record and report vendor, model, agent, effort and skill, References (+50 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.12
Nodes (15): Check for kickoff recovery first, Check installed context, If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, /setup — Project Setup & Context Generation, Step 0: Detect Existing Setup, Step 1: Scan Project Structure (+7 more)

### Community 45 - "workflow-metrics-state.mts"
Cohesion: 0.06
Nodes (70): activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode(), blankPhaseNode() (+62 more)

### Community 46 - "orca-start.mts"
Cohesion: 0.11
Nodes (26): fake(), ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget, decideStart(), Env, hasNormalBypass() (+18 more)

### Community 47 - ".project/knowledge/decisions/project-state-report-design.md"
Cohesion: 0.03
Nodes (66): Consequences, Context, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Consequences, Decision, Decision: how `/state` builds its snapshot and themed HTML report (+58 more)

### Community 48 - ".project/knowledge/issues/package-less-bundle-ship-wrapper-cannot-select-checks.md"
Cohesion: 0.06
Nodes (29): _comment, $schema, Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References, Summary (+21 more)

### Community 49 - "NODE_FLAGS"
Cohesion: 0.16
Nodes (22): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+14 more)

### Community 50 - "Codex Orca coordinator parity: retained source evidence"
Cohesion: 0.20
Nodes (10): Audit method and attribution, Codex Orca coordinator parity: retained source evidence, Coverage and guard lessons, Findings and dispositions, Historical discrepancies and durable drift, Host and bootstrap limits, Knowledge and followups, Per-review evidence limits (+2 more)

### Community 51 - "reconcile"
Cohesion: 0.23
Nodes (5): checkCollisions(), reconcile(), reconcileEntry(), RegistryApi, VendorsApi

### Community 52 - "workflow-metrics-state.test.mts"
Cohesion: 0.07
Nodes (34): usageState(), blankState(), name(), SCHEMA_VERSION, apply(), at(), capture(), credited() (+26 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.08
Nodes (33): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, Dataset, deps, Evidence (+25 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (47): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+39 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (75): Agg, Availability, Bounds, cells(), child(), cmp(), count(), entries() (+67 more)

### Community 56 - "config.test.mts"
Cohesion: 0.12
Nodes (15): Existing, Prior, PinnedDirectory, Location, errorCodes, Location, MAX_CONFIG_BYTES, BASELINE_TOON (+7 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (71): Failure mode this prevents, Placement, ScopeSpec, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS (+63 more)

### Community 58 - "flow-report.mts"
Cohesion: 0.15
Nodes (27): Format, ownsFormat(), renderFormats(), applyReport(), Chain, Collected, collectSources(), failure() (+19 more)

### Community 59 - "orca-vendors.md"
Cohesion: 0.04
Nodes (50): Audit, Audit, Execute, Optional Orca coordination, Audit, Execute, Optional Orca coordination, Fix (+42 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.09
Nodes (22): Compaction record: orca-vendor-foundation, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#d1-explicit-orca-opt-in, Section 13: deviations.md#d2-portable-fixture-assertions, Section 14: deviations.md#d3-cohesive-policy-module, Section 15: deviations.md#d4-conservative-runtime-proof, Section 16: log.md#s1-test-review (+14 more)

### Community 62 - "facts-project.mts"
Cohesion: 0.11
Nodes (20): Depth, Fact, Facts, INERT, Limits, REPORT_DIRECTORY, Status, STATUSES (+12 more)

### Community 63 - "skill-source.mts"
Cohesion: 0.14
Nodes (22): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+14 more)

### Community 64 - "skill-vendors.test.mts"
Cohesion: 0.06
Nodes (38): Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults, defaultsJson, discoverVendors() (+30 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - ".rmSync"
Cohesion: 0.11
Nodes (24): notWritten(), Caller tests, Checklist (`ai-framework/rules/testing.md`), Evidence, F2: the journal is trimmed only in memory until line 313 succeeds, F3: a cleanup error hides the refusal marker, F5, F6, F7: guards that survive mutation, F8: temporary file left after publication (+16 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.13
Nodes (15): Always, Cascade Pipeline, Conditional Phases, Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy (+7 more)

### Community 69 - "orca-run.test.mts"
Cohesion: 0.09
Nodes (22): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, git(), Harness (+14 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.09
Nodes (36): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+28 more)

### Community 71 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 72 - "Audit of pitch 07-archify-local-library: test coverage"
Cohesion: 0.17
Nodes (11): missingSkillIgnoreRules(), 1. Wrapper rules ignore entire vendor directories (must-fix), 2. `remove` leaving `.gitignore` untouched is not proven (should-fix), 3. Doctor unsafe-`.gitignore` branch is untested (should-fix), Audit of pitch 07-archify-local-library: test coverage, Check the must-fix against the main checkout first, Checklist: `ai-framework/rules/testing.md`, Findings (+3 more)

### Community 73 - "Source-review supplement: token-attribution"
Cohesion: 0.18
Nodes (15): leafCount(), leastRecentPitch(), resolveFlow(), routedTo(), From token-attribution (2026-10-19), Audit history, Build notes, Historical contradictions (+7 more)

### Community 74 - "orca-launch-gate.mts"
Cohesion: 0.10
Nodes (27): OpenCode agent id, request ids and releasing workers, BriefResult, buildWorkerEnv(), CONTROL, defaultDeps(), Env, InstalledAgentsOptions, Json (+19 more)

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.06
Nodes (31): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+23 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - "OpenCode + Orca Handoff"
Cohesion: 0.12
Nodes (14): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+6 more)

### Community 78 - "createTestDeps"
Cohesion: 0.04
Nodes (84): Holder, blocked(), blockedText(), deps, fixture(), run(), PHASES, repo (+76 more)

### Community 79 - ".claude/skills/add-skill/SKILL.md"
Cohesion: 0.11
Nodes (15): Add Skill, files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle (+7 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (21): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+13 more)

### Community 81 - ".project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md"
Cohesion: 0.08
Nodes (24): Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary, Symptoms, Issue: a temp-fixture helper that realpaths its result silently voids a macOS alias guard (+16 more)

### Community 82 - "orca-dispatch.mts"
Cohesion: 0.04
Nodes (79): Switch: `AI_WORKFLOW_ORCA_MULTI_AGENT`, invalidOverrides, Assignment, buildAdmit(), classifyLiveness(), collectReport(), defaultDeps(), dispatchIdOf() (+71 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 85 - "createFactsGather"
Cohesion: 0.19
Nodes (23): createFactsGather(), clean(), cli(), explainer(), gather(), label(), ownedDraft(), pitches() (+15 more)

### Community 86 - ".project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md"
Cohesion: 0.05
Nodes (34): Decision: shared compaction recovery context and trusted directories, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits, Summary (+26 more)

### Community 87 - "installed-upgrade.test.mts"
Cohesion: 0.19
Nodes (17): SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags, git() (+9 more)

### Community 88 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.04
Nodes (56): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Decision, Decision: workflow checks treat the checked project as data (+48 more)

### Community 89 - "Findings"
Cohesion: 0.18
Nodes (10): Cycle 2 test coverage review, Findings, Limits and failed attempts, Must-fix / ai-framework/scripts/orca-dispatch.mts:474 / Testing Rule and Guards and Fixes, Must-fix / ai-framework/scripts/orca-preflight.test.mts:579 / Test as You Build and the valid-overlay exit criterion, Remaining audit-fix evidence, Second skill-defaults seed, Should-fix / ai-framework/scripts/orca-preflight.test.mts:481 / Guards and Fixes, Prove the Test Can Fail (+2 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.10
Nodes (36): Setup Validator, runWorkflow(), BUNDLE_IDENTITY, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry (+28 more)

### Community 92 - "spawnSync"
Cohesion: 0.08
Nodes (36): stopped(), fixture(), run(), flags, repo, script, testDeps, tmpdir() (+28 more)

### Community 93 - "workflow-doctor.test.mts"
Cohesion: 0.10
Nodes (28): bunProbe, CaptureGroup, captureMiswirings, captureWiring(), Check, checks(), contractCheck(), discoverMcpVendors() (+20 more)

### Community 94 - "Security review"
Cohesion: 0.40
Nodes (4): Findings, Security §9 and checklist G, Security review, Security summary

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.10
Nodes (20): Acknowledged (log.md), Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch) (+12 more)

### Community 96 - ".project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md"
Cohesion: 0.14
Nodes (14): Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run, Limits (kept), Summary, Fix and rule, Issue: a worker that fails before it is claimed never gains load, so least-load picks it every time, Symptom, How to apply (+6 more)

### Community 97 - "Plan: connected-memory-consolidation"
Cohesion: 0.15
Nodes (13): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+5 more)

### Community 98 - "config.mts"
Cohesion: 0.08
Nodes (38): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, expectBoolean(), expectInteger() (+30 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.06
Nodes (50): legacyInventory(), accountFiles(), bodyHashOf(), checkEntry(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE (+42 more)

### Community 100 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 101 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 102 - "Optional Orca vendor policy"
Cohesion: 0.09
Nodes (23): claude(), Fix table, Automatic start (every workflow phase), CLI, grader and live-smoke status, Codex startup and coordinator preparation, Contract check, Explicit runtime inspection, Inspect without execution (+15 more)

### Community 103 - ".claude/agents/planner.md"
Cohesion: 0.07
Nodes (24): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Red Flags to Check (+16 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.12
Nodes (12): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+4 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "add-skill.test.mts"
Cohesion: 0.21
Nodes (12): phases, captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here, IGNORE_RULES (+4 more)

### Community 107 - "orca-preflight.mts"
Cohesion: 0.07
Nodes (35): Probe child process policy, refusal(), byteLength(), CALLS, cli(), Context, DEFAULT_ENGINE_RANGE, defaultDeps() (+27 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - "find"
Cohesion: 0.18
Nodes (11): find(), Appetite audit: 09-mcp-registry, Evidence, File projection, Findings, Suggested cut, Bet decision, No-gos (this pitch) (+3 more)

### Community 111 - "mcp-vendors.mts"
Cohesion: 0.06
Nodes (65): buildCheck(), advance(), allowed(), CLAUDE_STATUS_MAP, ClaudeProbe, ClaudeProbeEntry, claudeUserConfig, CodexProbeEntry (+57 more)

### Community 112 - "isSameVersion"
Cohesion: 0.07
Nodes (39): isOwnTemp(), isSameFile(), isSameVersion(), 09a MCP access check · Audit cycle 3 code review, Checklist, Evidence, Findings, Review summary (+31 more)

### Community 113 - "ref_node_assert"
Cohesion: 0.06
Nodes (46): AGENTS_DIR, ALLOWED_PROFILES, BUNDLE_ROOT, testDeps, scanRecords(), DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS (+38 more)

### Community 114 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+3 more)

### Community 116 - "index.md"
Cohesion: 0.04
Nodes (57): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References (+49 more)

### Community 117 - "createNodeDeps"
Cohesion: 0.03
Nodes (70): FakeNet, defaultDeps(), BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, outsideCode() (+62 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "harnesses.md"
Cohesion: 0.05
Nodes (39): Alternatives Considered, Consequences, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status, When to Revisit (+31 more)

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

### Community 125 - "loadConfig"
Cohesion: 0.15
Nodes (26): Dispatch core (opt-in, library only), emitToon(), inspectExisting(), inspectConfig(), inspectPath(), loadConfig(), missing(), readBoundedFile() (+18 more)

### Community 126 - "/setup — Project Setup & Context Generation"
Cohesion: 0.13
Nodes (15): Check for kickoff recovery first, Check installed context, If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, /setup — Project Setup & Context Generation, Step 0: Detect Existing Setup, Step 1: Scan Project Structure (+7 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.06
Nodes (60): authorizedPathsOverlap(), canonical(), ClaimResult, computeArgsDigest(), createLedger(), acquireIntegration(), acquireLock(), claim() (+52 more)

### Community 128 - "orca-launch-gate.test.mts"
Cohesion: 0.11
Nodes (19): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+11 more)

### Community 129 - "entry.mts"
Cohesion: 0.06
Nodes (54): discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs(), select() (+46 more)

### Community 130 - "Pitch compaction: retained delivery and safety history"
Cohesion: 0.29
Nodes (7): Audit failures, fixes and confidence, Build verification and unique lessons, Followups, version and later narrative, Pitch compaction: retained delivery and safety history, Preservation and deletion contract, Scope and eligibility, Shared machinery and generated context

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.14
Nodes (26): asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource, CLI_BY_MANAGER, diffSanity() (+18 more)

### Community 134 - "validUsage"
Cohesion: 0.23
Nodes (25): count(), date(), keysAre(), leavesWithin(), normalizeEvent(), object(), scopeKey(), storedModelName() (+17 more)

### Community 135 - ".claude/skills/setup/SKILL.md"
Cohesion: 0.11
Nodes (12): setup, Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status (+4 more)

### Community 136 - "Feature: [Feature Name]"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 137 - "setup-validator.test.mts"
Cohesion: 0.06
Nodes (27): captureSettings(), ALLOWED, BUNDLE_DIRS, deps, ENTRY_FILES, OLD_ADAPTERS, ROOT, RULES (+19 more)

### Community 138 - "orca-reconcile.test.mts"
Cohesion: 0.11
Nodes (15): CheckSpec, CATALOG, complete(), deps, ENV, Fixture, git(), node() (+7 more)

### Community 139 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 140 - "data-file.mts"
Cohesion: 0.12
Nodes (28): checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult, defaultDeps(), errno() (+20 more)

### Community 141 - "token-consumption.ts"
Cohesion: 0.15
Nodes (18): hook(), recordCapture(), recordCompletion(), recordSkillUse(), subscribe(), tokenConsumptionV1(), tokenConsumptionV2(), V1BusEvent (+10 more)

### Community 142 - "orca-dispatch.test.mts"
Cohesion: 0.07
Nodes (41): ORCA_TIMEOUT_MARGIN_MS, agentOf(), agentsOf(), assertRequestRefusal(), assigned(), base(), Behaviour, done() (+33 more)

### Community 143 - "post-edit-check.mts"
Cohesion: 0.20
Nodes (11): check(), fileUrl(), loadTypescript(), main(), Plain, resolveMain(), Fake, projectWithTypescript() (+3 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.06
Nodes (41): boundedInteger(), cli(), Coordinator, defaultDeps(), errorCode(), hasKeys(), inspectPath(), isRecord() (+33 more)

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

### Community 150 - "review-bench.test.mts"
Cohesion: 0.07
Nodes (31): Call, Entry, fakeHost(), testDeps, toon(), Fake, ProbeCall, CANARY (+23 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "runDirect"
Cohesion: 0.12
Nodes (23): prompt(), evaluateLaunch(), isWorkerContext(), resolveExecutable(), runDirect(), Decision, Fix / rule, Summary (+15 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.14
Nodes (15): resolvePhaseContext(), A1 prerequisite, Delivered behavior, Historical contradictions, Limits and open items, Measurements, Payload facts, Rollout check (+7 more)

### Community 155 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 156 - ".claude/skills/workflow-doctor/SKILL.md"
Cohesion: 0.29
Nodes (3): Workflow Doctor, Workflow Doctor, Workflow Doctor

### Community 157 - ".claude/skills/dependency-security/SKILL.md"
Cohesion: 0.13
Nodes (11): Dependency Security, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules, After Approved Remediation, Dependency Security (+3 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "createProjectFacts"
Cohesion: 0.17
Nodes (30): Project depth (pitch `state-project-depth`), createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces(), expandWorkspace(), fileExists() (+22 more)

### Community 160 - "consolidation-migrate.mts"
Cohesion: 0.07
Nodes (43): Change, ensureDirectory(), errorCode(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES, migrate(), MigrationResult (+35 more)

### Community 161 - "pitch-archive.test.mts"
Cohesion: 0.27
Nodes (14): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), placeLedger(), read() (+6 more)

### Community 162 - "legacy-upgrade.mts"
Cohesion: 0.10
Nodes (47): inspect(), projectNames(), readProjectBytes(), readProjectText(), legacyEntries(), deriveOutcomeRefs(), destinationPath(), destinationRefusal() (+39 more)

### Community 163 - "orca-reconcile.mts"
Cohesion: 0.08
Nodes (25): AdmittedWorker, WorktreeRef, ATTEMPT_PREFIX, Ledger, pathAuthorized(), validAuthorizedPaths(), AttemptResult, AttemptState (+17 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "config-migrate.test.mts"
Cohesion: 0.12
Nodes (8): BACKUP_DIR, STATE_FILE, deps, LEGACY, POLICY, SCRIPTS_DIR, V2_FILE, CONFIG_FILE

### Community 167 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 168 - "orca-run.mts"
Cohesion: 0.11
Nodes (40): report(), bad(), checkCatalog(), CliError, collectInput(), Command, COMMANDS, defaultDeps() (+32 more)

### Community 169 - "opencode.json"
Cohesion: 0.13
Nodes (12): Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists, agent (+4 more)

### Community 170 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

### Community 171 - "mcp.test.mts"
Cohesion: 0.09
Nodes (20): AccessFileData, CheckReportPrinted, ListReport, main(), base, CheckRun, checkSetup(), CheckWorld (+12 more)

### Community 172 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - "Source-review supplement: orca-vendor-orchestration"
Cohesion: 0.40
Nodes (5): Closure and provenance, Configuration and coordination boundaries, Historical feasibility, Source-review supplement: orca-vendor-orchestration, Validation boundaries

### Community 176 - "test-helpers.mts"
Cohesion: 0.09
Nodes (29): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+21 more)

### Community 177 - "orca-start.test.mts"
Cohesion: 0.10
Nodes (21): RunOptions, capabilityMutant(), base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL, env, example (+13 more)

### Community 178 - "orca-diff-admit.test.mts"
Cohesion: 0.08
Nodes (20): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), script() (+12 more)

### Community 179 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 180 - "connected-memory-consolidation"
Cohesion: 0.11
Nodes (12): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts (+4 more)

### Community 181 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 182 - ".claude/skills/cooldown/SKILL.md"
Cohesion: 0.11
Nodes (13): Cooldown, Activities (in order), Cooldown, Output, Per-item approval, Transition, When to use, Activities (in order) (+5 more)

### Community 183 - "docs-links.mts"
Cohesion: 0.31
Nodes (10): anchorsOf(), BrokenLink, checkLinks(), collect(), defaultDeps(), LinkReport, linksOf(), main() (+2 more)

### Community 184 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 185 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 186 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 187 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.05
Nodes (44): Consequences, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: `/shape-lite` is a compressed variant of `/shape` that escalates mechanically, Consequences, Decision: how the default-skills machinery attributes, guards, and reports readiness (+36 more)

### Community 188 - "skill-sync.mts"
Cohesion: 0.10
Nodes (22): CONFIG_NAMES, { context, digest, json, snapshot, readRegistry, transact, resolveFile }, defaultDeps(), discoverFormatter(), { discoverVendors, adapters }, formatFiles(), FormatResult, Formatter (+14 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 190 - "Source-review supplement: state-deep-evidence"
Cohesion: 0.14
Nodes (14): Audit and owner decisions, Audit chronology, Build log highlights, Critique rulings, Design decisions, Historical contradictions, Knowledge and followups, Limits and open items (+6 more)

### Community 191 - "token-report.test.mts"
Cohesion: 0.10
Nodes (23): blankDimensions(), blankFlows(), blankRow(), blankSnapshot(), blankTotals(), Dimensions, flowContainers(), Flows (+15 more)

### Community 192 - "README.md"
Cohesion: 0.17
Nodes (9): Design notes, Managed-write safety and interrupted compaction, How to improve this flow, Set up, Token Consumption, MCP servers: which vendor can reach what, One source, every vendor, What you get (+1 more)

### Community 193 - "migrate.test.mts"
Cohesion: 0.28
Nodes (7): fixture(), readFileSync(), settings, sourceSettings, testDeps, tmpdir(), write()

### Community 194 - "Pitch: 09b-manage-mcp"
Cohesion: 0.10
Nodes (18): Beyond the core pipeline, The pipeline, sync(), S2. "Line missing" is not enough proof of intent to remove, S3. Project-scope writes change tracked, shared files, Skeptic critique: 09b-manage-mcp, S2. "Line missing" is not enough proof of intent to remove, S3. Project-scope writes change tracked, shared files (+10 more)

### Community 195 - "Issue: a subagent's audit report contained numbers and names the code and the test run contradicted"
Cohesion: 0.04
Nodes (46): Contracts, Data grammar 1.0, Decision: TOON data grammar 1.0 for workflow-only data files, Why a second grammar, Decision: workflow data files use their own TOON grammar, separate from the configuration parser, Issue: hand-written fixtures that list the contract broke four times as the contract grew, What helped, Issue: a read-access check only tested that the file existed (+38 more)

### Community 196 - "makeSync"
Cohesion: 0.19
Nodes (29): argValue(), codeOf(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath(), caseRenamePaths(), compareDir() (+21 more)

### Community 197 - "Phase 2: Build"
Cohesion: 0.12
Nodes (16): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, Optional Orca coordination, Output, Parallel subagents (+8 more)

### Community 198 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 199 - "Activities (in order)"
Cohesion: 0.22
Nodes (9): 1. Knowledge gate (mandatory, FIRST), 2. Set boundaries, 3. Breadboard (not wireframe), 4. Address rabbit holes, 5. Write no-gos, 6. /critique (auto for big-batch + AI-prompt scopes), 7. Bet decision (three outcomes), Activities (in order) (+1 more)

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
Cohesion: 0.09
Nodes (25): ADAPTERS, boundaryFindings(), files, plantedDeps(), root, SKIP, sources, testDeps (+17 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - ".claude/agents/build-error-resolver.md"
Cohesion: 0.12
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 206 - "Issue: `test.skip` is a follow-up, not a finish"
Cohesion: 0.10
Nodes (18): Examples in Codebase, Failure mode this prevents, Issue: `test.skip` is a follow-up, not a finish, Prevention, Related Entries, Summary, What happened, Evidence (+10 more)

### Community 207 - "bundle-sync.mts"
Cohesion: 0.10
Nodes (22): BaseLookup, classify(), colors, commandFailure(), Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES (+14 more)

### Community 208 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 209 - "browser-runtime.test.mts"
Cohesion: 0.07
Nodes (38): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+30 more)

### Community 210 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 211 - "/search — Search Project Knowledge"
Cohesion: 0.14
Nodes (10): search, Date filter (`since:`), Decision filter (`decision:`), Error filter (`error:`), Important Rules, /search — Search Project Knowledge, Search Tips, Special Filters (+2 more)

### Community 212 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 213 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 214 - "Architectural Boundaries"
Cohesion: 0.11
Nodes (14): impact, App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose (+6 more)

### Community 215 - "upgrade.test.mts"
Cohesion: 0.17
Nodes (16): assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig(), nodeExecutable, oldProject() (+8 more)

### Community 216 - "Pitch: knowledge-distill"
Cohesion: 0.15
Nodes (13): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Evaluation (AI-prompt scope), Knowledge consulted, No-gos (this pitch), Pitch: knowledge-distill, Problem, Rabbit holes (+5 more)

### Community 217 - "Pitch Compress"
Cohesion: 0.14
Nodes (14): decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md (+6 more)

### Community 218 - "Pitch 07, audit cycle 3: test coverage of the transaction rewrite"
Cohesion: 0.11
Nodes (15): Callers, Findings, Focus areas with no defect found, Mutants, Pitch 07, audit cycle 3: test coverage of the transaction rewrite, testing.md checklist, What did not work, and limits, The Pattern (+7 more)

### Community 219 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 220 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 221 - "Re-shape knowledge distill around selective source loading"
Cohesion: 0.15
Nodes (13): Bet decision, Boundaries, Critique findings, Critique round 2 (2026-11-27, Orca), Initial evidence, Knowledge consulted, No-gos (this pitch), Problem (+5 more)

### Community 222 - "after"
Cohesion: 0.11
Nodes (16): after(), project(), Commands and results, Per-item checklist, Pitch 07 code review, audit cycle 2, Probe A output, Probe A source, Review summary (+8 more)

### Community 223 - "Source-review supplement: agent-model-sweep"
Cohesion: 0.18
Nodes (12): extractAgentProfile(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits, Historical contradictions, Knowledge and lessons, No-gos and resolved rabbit holes (+4 more)

### Community 224 - "workspace-report.test.mts"
Cohesion: 0.16
Nodes (15): base, capture(), git(), gitEnv, gitOk(), localReport(), lstatSync(), marker() (+7 more)

### Community 225 - ".claude/agents/i18n-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 226 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "MCP servers: registry and access contract"
Cohesion: 0.24
Nodes (10): Access data: `.project/mcp/access.json`, `list --json`, MCP servers: registry and access contract, Names only, Reading rules, Registry: `.project/mcp/registry.json`, Vendor MCP configs are project instance data, registry() (+2 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.14
Nodes (14): Token Consumption Collector, partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record, P2a-S3 — Decision `status` / `supersedes` (+6 more)

### Community 229 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 230 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 232 - "Shipped: consolidation-schemas"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2a.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2a consolidation-schemas, Scope reconciliation (+2 more)

### Community 233 - "transcript-usage.mts"
Cohesion: 0.19
Nodes (15): TranscriptRead, admit(), claudeProjects(), count(), field(), isObject(), MessageUsage, parse() (+7 more)

### Community 234 - "migrate.mts"
Cohesion: 0.36
Nodes (11): addMissingHooks(), FILES, groupScripts(), isRecord(), migrateHooks(), migrateInstanceEntries(), REFERENCES, regular() (+3 more)

### Community 235 - "skillIgnoreRules"
Cohesion: 0.12
Nodes (16): skillIgnoreRules(), Mutation results, Audit cycle 1 — 07-archify-local-library (2026-12-08), code-reviewer, Findings, Other checks (author-run, not reviews), Mutation results, security-reviewer (+8 more)

### Community 237 - "convertV2"
Cohesion: 0.12
Nodes (16): Built, convertV2(), unsupportedVersion(), ConfigModel, ModelEntry, Why, Follow-ups and historical limits, Historical contradictions (+8 more)

### Community 238 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 239 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 240 - "Plan: knowledge-distill"
Cohesion: 0.17
Nodes (12): Exit criteria per scope (machine-checkable), Living-spec deviations log, Parallel dispatch plan, Plan: knowledge-distill, Risks (inherited from pitch rabbit holes), S0, S0 pilot, S1 (+4 more)

### Community 241 - "standalone"
Cohesion: 0.25
Nodes (8): standalone(), Process relations in the graph, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives, P1-S4 — Graphify integration, 6. Acceptance scenarios

### Community 242 - ".claude/skills/switch/SKILL.md"
Cohesion: 0.18
Nodes (7): switch, Parallel pitches, Steps, /switch — Switch Pitches, Parallel pitches, Steps, /switch — Switch Pitches

### Community 243 - "Pitch compaction"
Cohesion: 0.11
Nodes (15): Answers, Independent check: **not passed**, Deletion gate, Evidence retention, Group coverage, Individual judgment, Inventory and records, Live evidence repair (+7 more)

### Community 244 - "afterWrite"
Cohesion: 0.09
Nodes (23): afterWrite(), v1(), Checklist, Evidence, Pitch 07 security review — audit cycle 2, Security summary, Throw and interruption review, F4: a restore overwrites an edit made while it runs (+15 more)

### Community 245 - "add-skill.mts"
Cohesion: 0.11
Nodes (23): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+15 more)

### Community 246 - "workflow-capture.mts"
Cohesion: 0.08
Nodes (42): directory(), Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent (+34 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.05
Nodes (79): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, LedgerV2, AcceptedGap, assertPlainPath(), buildLedger(), checkDestination() (+71 more)

### Community 248 - "graphify.test.mts"
Cohesion: 0.14
Nodes (14): hasRawHook(), RAW_HOOK_END, RAW_HOOK_START, REF_HUB_LIMIT, BASE_GRAPH, cleanTree(), decisionTree(), deps (+6 more)

### Community 249 - ".project/knowledge/decisions/judge-knowledge-search-changes-on-blind-tasks-not-citations.md"
Cohesion: 0.12
Nodes (14): Decision: judge a knowledge-search change on blind tasks, with the rule fixed first, Limits, Method that worked, Ranking measurements before the study (dev sets, weak), Summary, The study's data, for tuning only, Why not citations or old questions, Cause (partly known) (+6 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "knowledge"
Cohesion: 0.12
Nodes (17): Knowledge Graph, knowledge(), Step 5b: Build the Knowledge Graph, What this project uses, Step 5b: Build the Knowledge Graph, 1. Is the "disconnected files" problem real?, 2. What already works (extend, do not replace), 3. What fails the brief (+9 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Pitch: connected-memory-consolidation"
Cohesion: 0.20
Nodes (9): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Rabbit holes (+1 more)

### Community 254 - "Pitch 07 code review"
Cohesion: 0.25
Nodes (7): Architectural boundaries checklist, Checks that did not run as intended, Coding standards checklist, Evidence, Findings, Pitch 07 code review, Review summary

### Community 255 - "stack.md"
Cohesion: 0.13
Nodes (7): Plan, ui-design, Commands, Environment, Not Applicable, Runtime, Stack Context

### Community 256 - "Plan: 09a-mcp-access-check"
Cohesion: 0.17
Nodes (11): Blast radius, Exit criteria per scope (machine-checkable, ≥1 per scope), Living-spec deviations log, Parallel dispatch plan, Plan: 09a-mcp-access-check, S1 — Probe spike, S2 — Contract, readers, `list`, S3 — Probes, `check`, access writer (+3 more)

### Community 257 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 258 - "Source-review supplement: instruction-compression"
Cohesion: 0.13
Nodes (15): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+7 more)

### Community 259 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 260 - "AGENTS.md"
Cohesion: 0.13
Nodes (13): Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+5 more)

### Community 261 - "Done Work"
Cohesion: 0.09
Nodes (22): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 04-greenfield-kickoff — shipped 2026-11-28, 05-workspace-recovery — shipped 2026-11-28, 08-knowledge-query-recall — shipped 2026-11-28, archify-replaces-state — shipped 2026-11-23, connected-memory-consolidation — shipped 2026-10-23 (+14 more)

### Community 262 - "_followups.md"
Cohesion: 0.04
Nodes (38): State, Reports, Structure, Context, Decision, Decision: one `ai-workflow.toon`, schemaVersion 2, Orca nested under `integrations.orca`, Pattern: green fixture tests do not prove the real config file loads, Summary (+30 more)

### Community 263 - "Eval Harness"
Cohesion: 0.18
Nodes (11): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+3 more)

### Community 264 - "Pitch Compress"
Cohesion: 0.17
Nodes (12): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+4 more)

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
Cohesion: 0.09
Nodes (33): TokenCell, Cellish, checked(), esc(), FILE_NAMES, flatten(), GENERATOR, MARKER_LINE() (+25 more)

### Community 270 - "Bug-fix log: sync in a worktree, and tests outside the source repository"
Cohesion: 0.40
Nodes (4): Bug-fix log: sync in a worktree, and tests outside the source repository, Build (2026-11-30, Orca run `run_4a2a36bc5503`, one codex worker, released), Seen during triage, not reported, Triage

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.10
Nodes (19): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+11 more)

### Community 273 - ".lstat"
Cohesion: 0.04
Nodes (45): Findings, Security checklist, Security review of pitch 07 — Archify local library, Security summary, Verification evidence, 1. Symlinked ancestors are accepted (must-fix), 2. Unknown `link` errors (should-fix), 3. Link-unsupported codes (should-fix) (+37 more)

### Community 274 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 275 - ".claude/agents/architect.md"
Cohesion: 0.07
Nodes (27): 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security, 4. Trade-Off Analysis (+19 more)

### Community 276 - "Pitch 07 · Audit cycle 3 · Code review"
Cohesion: 0.17
Nodes (11): Architectural Boundaries checklist, Checks and limitations, Coding Standards checklist, Common fixture, Findings, Pitch 07 · Audit cycle 3 · Code review, Probe A, Probe B (+3 more)

### Community 278 - "Setup Validator"
Cohesion: 0.40
Nodes (5): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks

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

### Community 286 - "orcaMultiAgentEnabled"
Cohesion: 0.23
Nodes (13): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+5 more)

### Community 287 - "Pitch 07 · Audit cycle 3 · Code review"
Cohesion: 0.17
Nodes (11): Architectural Boundaries checklist, Checks and limitations, Coding Standards checklist, Common fixture, Findings, Pitch 07 · Audit cycle 3 · Code review, Probe A, Probe B (+3 more)

### Community 288 - "fail"
Cohesion: 0.31
Nodes (8): fail(), parseCells(), parseScalar(), Reader, readHeader(), readKey(), readQuoted(), unquotedValue()

### Community 289 - "writeAccessJson"
Cohesion: 0.10
Nodes (25): areUnchanged(), codeOf(), inspectDestination(), lstatIfPresent(), pinDirectories(), publish(), refuse(), removeOwnTemp() (+17 more)

### Community 290 - "S1 probe spike: vendor MCP status commands"
Cohesion: 0.17
Nodes (11): Findings that change S2 and S3, Real capture with the Figma MCP server (2026-12-07, owner-approved), Real-home capture (not run), S1 probe spike: vendor MCP status commands, Second Figma run through `mcp.mts check` (2026-12-07, owner-requested), Summary, Vendor: claude-code, Vendor: codex (+3 more)

### Community 291 - ".claude/skills/bundle-sync/SKILL.md"
Cohesion: 0.17
Nodes (7): Bundle Sync, Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, ts-runtime-injection

### Community 293 - "ownedPaths"
Cohesion: 0.18
Nodes (12): mutatedScript(), copyDoctorFixture(), copyTree(), ownedPaths(), Commands and observed output, Security review of the doctor fixture copier, Security summary, Findings (+4 more)

### Community 295 - ".claude/skills/shape-lite/SKILL.md"
Cohesion: 0.11
Nodes (13): shape-lite, Arguments, Guardrails, Shape Lite, Steps, Transition, When to use, Arguments (+5 more)

### Community 296 - "Project Kickoff"
Cohesion: 0.17
Nodes (12): Context documents, Definition format, Gate, Hand-over, Interview, Labels, Project Kickoff, Publication and recovery (+4 more)

### Community 297 - "Shape"
Cohesion: 0.25
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 299 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.11
Nodes (16): Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix, Compaction record: bundle-sync-marker-fix, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification (+8 more)

### Community 304 - "token-consumption.test.mts"
Cohesion: 0.06
Nodes (34): CollectorInput, CompletionRecord, Routing, SNAPSHOT_REVISION, BLOCKS, Claude, COLLECTOR, FakeRun (+26 more)

### Community 305 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 306 - "Shipped: sync in a Git worktree, and tests outside the source repository (2.65.0)"
Cohesion: 0.29
Nodes (6): Evidence, Followups, Limits, Reconciliation, Shipped: sync in a Git worktree, and tests outside the source repository (2.65.0), Summary

### Community 307 - "Audit of pitch 07-archify-local-library: test coverage"
Cohesion: 0.20
Nodes (9): 1. Wrapper rules ignore entire vendor directories (must-fix), 2. `remove` leaving `.gitignore` untouched is not proven (should-fix), 3. Doctor unsafe-`.gitignore` branch is untested (should-fix), Audit of pitch 07-archify-local-library: test coverage, Check the must-fix against the main checkout first, Findings, Not run, and what did not work, Plan exit cases (from the contract summary in the brief) (+1 more)

### Community 308 - "Phase 5: Cooldown"
Cohesion: 0.14
Nodes (14): 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order), Adaptive frequency (+6 more)

### Community 309 - "Code review of the doctor fixture copier"
Cohesion: 0.18
Nodes (8): Commands and results, Cycle 2 security review, Security summary, Attempts that did not work, Code review of the doctor fixture copier, Manifest ownership and preserved coverage, Reproduction, Review summary

### Community 310 - "09a-mcp-access-check: test-coverage-checker report"
Cohesion: 0.09
Nodes (24): configFile(), describe(), describeAccessDeclared(), label(), renderCheck(), renderList(), 09a-mcp-access-check: test-coverage-checker report, Checklist (`ai-framework/rules/testing.md`) (+16 more)

### Community 312 - "Code review · 09a MCP access check · audit cycle 2"
Cohesion: 0.29
Nodes (6): Architectural boundaries checklist, Code review · 09a MCP access check · audit cycle 2, Coding standards checklist, Findings, Review summary, Verification

### Community 313 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 316 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 317 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 318 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 319 - "Plan: 07-archify-local-library"
Cohesion: 0.18
Nodes (10): Design, Exit criteria per scope (machine-checkable, ≥1 per scope), Living-spec deviations log, Parallel dispatch plan, Plan: 07-archify-local-library, Risks (inherited from pitch rabbit holes), S1 — `add-skill` writes the ignore rules, S2 — Doctor check (+2 more)

### Community 320 - "Instance-managed skills"
Cohesion: 0.22
Nodes (9): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+1 more)

### Community 321 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 323 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 324 - ".existsSync"
Cohesion: 0.12
Nodes (14): ConfigOutcome, GuardedRead, 09a MCP access check code review, Checklist, Evidence, Findings, Review summary, Knowledge historian critique for 09b-manage-mcp (+6 more)

### Community 325 - "usableShape"
Cohesion: 0.35
Nodes (13): hasFields(), isCount(), isCountOrNull(), isObject(), isStoredFlow(), isStoredRecord(), isText(), routingResolves() (+5 more)

### Community 326 - "skill-sync.test.mts"
Cohesion: 0.24
Nodes (9): captureDeps(), { context, snapshot }, fixture(), git(), here, installFakePrettier(), sourceRepo(), testDeps (+1 more)

### Community 327 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 328 - "Shipped: tests in installed projects, and an object payload in a worker report (2.65.1)"
Cohesion: 0.29
Nodes (6): Evidence, Followups, Limits, Reconciliation, Shipped: tests in installed projects, and an object payload in a worker report (2.65.1), Summary

### Community 329 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 330 - "Phase 1: Plan"
Cohesion: 0.13
Nodes (15): 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order), Adaptive plan size (+7 more)

### Community 332 - "toon-convert.test.mts"
Cohesion: 0.14
Nodes (21): dataEquals(), encodeData(), parseData(), Box, refusedCode(), roundTrip(), Conversion, convertOne() (+13 more)

### Community 333 - "Bundle default skills"
Cohesion: 0.25
Nodes (8): Browser runtime, Bundle default skills, Caveman mode, Compress guard, Coverage: every skill and every agent, Existing projects (upgrading from an older bundle version), Token-usage attribution, Verification

### Community 334 - "Refactor & Dead Code Cleaner"
Cohesion: 0.17
Nodes (12): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+4 more)

### Community 338 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 340 - "Implementation plan for selective source loading"
Cohesion: 0.29
Nodes (7): Approval, Blast radius, Command and data contract, Exit criteria, Implementation plan for selective source loading, Risks, Scope

### Community 341 - "Internationalization (i18n) Rules"
Cohesion: 0.20
Nodes (10): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+2 more)

### Community 343 - ".claude/skills/ship-pitch/SKILL.md"
Cohesion: 0.11
Nodes (15): Ship pitch, Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use (+7 more)

### Community 344 - "Pitch: archify-local-library"
Cohesion: 0.25
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: archify-local-library, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 345 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.15
Nodes (12): Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes, Responsibilities, Summary (+4 more)

### Community 346 - "resolveAssignment"
Cohesion: 0.12
Nodes (24): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+16 more)

### Community 347 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 349 - "Shipped: connected-process-graph"
Cohesion: 0.18
Nodes (11): Approval and closure, Approval receipt (p1.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P1 connected-process-graph, Scope reconciliation (+3 more)

### Community 351 - "Shipped: installed-sync"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2d.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2d installed-sync, Scope reconciliation (+2 more)

### Community 354 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 357 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 358 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 361 - "Hill chart: knowledge-distill"
Cohesion: 0.40
Nodes (4): Hill chart: knowledge-distill, Hill positions reference, Positions, Stuck-uphill watch

### Community 363 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 369 - ".project/status.md"
Cohesion: 0.11
Nodes (13): checkpoint, /checkpoint — Save Pitch Progress, Steps, /checkpoint — Save Pitch Progress, Steps, Active pitches, /cooldown due now (23 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped) (+5 more)

### Community 370 - "State report"
Cohesion: 0.08
Nodes (25): Facts contract (`schemaVersion: 1`), Failure modes, How it is run here, Ownership and reset, Pinned Archify, Related, Run it, State report (+17 more)

### Community 371 - "Compaction record: state-quoted-fonts"
Cohesion: 0.17
Nodes (12): Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+4 more)

### Community 373 - "Changelog"
Cohesion: 0.07
Nodes (29): [1.0.0] - 2026-09-23, [1.2.1] - 2026-09-23, [2.10.0] - 2026-10-07, [2.14.0] - 2026-10-08, [2.20.1] - 2026-10-08, [2.22.0] - 2026-10-09, [2.22.5] - 2026-10-09, [2.31.6] - 2026-10-19 (+21 more)

### Community 375 - "Pitch: 09a-mcp-access-check"
Cohesion: 0.25
Nodes (7): Bet decision, Critique findings, Knowledge consulted, No-gos (this pitch), Pitch: 09a-mcp-access-check, Problem, Rabbit holes

### Community 378 - "isBundleSetup"
Cohesion: 0.28
Nodes (8): isBundleSetup(), Acknowledged, Contract rule 2 — Tests that need a root `SETUP.md`, Finding 2 — should-fix — `ai-framework/scripts/workflow-contracts.test.mts:14`, Summary of findings, Test coverage review — `fix-sync-worktree-and-installed-tests`, Verdict, What I ran, and what did not work

### Community 381 - "unsupported"
Cohesion: 0.20
Nodes (14): `check`: probes, Vendors and config locations, Fake, unsupported(), cursor(), diskFiles(), loadingProblems(), mutate() (+6 more)

### Community 382 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 383 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 384 - "readData"
Cohesion: 0.14
Nodes (14): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold), What to do, candidates(), readData(), Appetite-auditor critique of selective source loading (+6 more)

### Community 385 - "Issue: a skill installed in the source checkout ships to every synced project as a broken orphan"
Cohesion: 0.04
Nodes (51): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Issue: a new install kept this bundle's own project description and passed validation, Prevention, Root Cause, Solution (+43 more)

### Community 386 - "Audit cycle 2 — 07-archify-local-library (2026-12-08)"
Cohesion: 0.29
Nodes (6): Audit cycle 2 — 07-archify-local-library (2026-12-08), code-reviewer, Findings, security-reviewer, test-coverage-checker, Verification after fixes (author-run, not reviews)

### Community 388 - "Audit cycle 3 — 07-archify-local-library (2026-12-08)"
Cohesion: 0.29
Nodes (6): Audit cycle 3 — 07-archify-local-library (2026-12-08), code-reviewer, Findings, security-reviewer, test-coverage-checker, Verification after fixes (author-run, not reviews)

### Community 391 - "Shipped: add-skill keeps installed skill packages out of Git (2.66.0)"
Cohesion: 0.29
Nodes (6): Evidence, Followups, Limits, Reconciliation, Shipped: add-skill keeps installed skill packages out of Git (2.66.0), Summary

### Community 392 - "outcome"
Cohesion: 0.29
Nodes (6): outcome(), Coverage and mutation checks, Findings, Installed-project tests and Orca report payload audit, Limits and failed attempts, P2a-S4 — Outcome-record template + lint

### Community 393 - "Testing Rules"
Cohesion: 0.18
Nodes (11): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Naming Convention, Testing Checklist for New Features, Testing Rules (+3 more)

### Community 394 - "retry-excerpts.md"
Cohesion: 0.17
Nodes (8): Batch, Context, Pattern, Pattern: when a person must judge each file, give each file its own ledger entry, Independent check of the excerpt retry, Load and remaining evidence, Results, Revised excerpt text

### Community 396 - ".claude/agents/code-reviewer.md"
Cohesion: 0.12
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 408 - "Audit cycle 1 — fix-installed-project-tests (2026-11-30)"
Cohesion: 0.33
Nodes (5): Audit cycle 1 — fix-installed-project-tests (2026-11-30), code-reviewer, Findings (planted defect left out), security-reviewer, test-coverage-checker

### Community 409 - "Audit cycle 2 — fix-installed-project-tests (2026-11-30)"
Cohesion: 0.33
Nodes (5): Audit cycle 2 — fix-installed-project-tests (2026-11-30), code-reviewer, Findings (planted defect left out), security-reviewer, test-coverage-checker

### Community 410 - "Audit cycle 3 — fix-installed-project-tests (2026-11-30)"
Cohesion: 0.33
Nodes (5): Audit cycle 3 — fix-installed-project-tests (2026-11-30), code-reviewer, Findings (planted defect left out), security-reviewer, test-coverage-checker

### Community 413 - "Cross-pitch projection: 09-mcp-registry"
Cohesion: 0.33
Nodes (5): Cross-pitch projection: 09-mcp-registry, Evidence, Findings, Ordering summary, Projected file sets

### Community 414 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.18
Nodes (11): H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom, H4: Consistency & Standards, H5: Error Prevention, H6: Recognition vs Recall, H7: Flexibility & Efficiency (+3 more)

### Community 418 - "Hill chart: 09a-mcp-access-check"
Cohesion: 0.40
Nodes (4): Hill chart: 09a-mcp-access-check, Hill positions reference, Positions, Stuck-uphill watch

### Community 425 - "UI/UX Review Standards"
Cohesion: 0.18
Nodes (11): Pattern: Clarity Over Cleverness, Pattern: Cognitive Load Limit, Pattern: Progressive Disclosure, Pattern: Responsive Sidebar → Sheet, Pattern: Task-Focused Sidebars, Project-Specific Patterns, Purpose, References (+3 more)

### Community 428 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 433 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 435 - "Shipped: MCP access check (2.67.0)"
Cohesion: 0.29
Nodes (6): Evidence, Followups, Limits, Reconciliation, Shipped: MCP access check (2.67.0), Summary

### Community 436 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 439 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 451 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.05
Nodes (35): Consequences, Context, Decision, Decision: accept reviewed destination drift by binding both versions, Consequences, Decision, Decision: how `/pitch-compress` decides a deletion is safe, References (+27 more)

### Community 452 - "Architecture Context"
Cohesion: 0.25
Nodes (7): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records

### Community 453 - "Audit cycle 1 — 09a-mcp-access-check (2026-12-08)"
Cohesion: 0.29
Nodes (6): Audit cycle 1 — 09a-mcp-access-check (2026-12-08), code-reviewer, Findings, security-reviewer, test-coverage-checker, Verification after fixes (author-run, not reviews)

### Community 459 - "installHooks"
Cohesion: 0.22
Nodes (10): hookBlock(), hooksDir(), installHooks(), replaceBlock(), Attempts and limits, Code review — sync in a Git worktree and installed tests, Findings, Root and installed-project test coverage (+2 more)

### Community 470 - ".claude/skills/fix/SKILL.md"
Cohesion: 0.13
Nodes (11): fix, 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix, 1. Triage (gated), 2. Build → Audit → Ship (+3 more)

### Community 474 - ".claude/skills/project-kickoff/SKILL.md"
Cohesion: 0.17
Nodes (6): Core Capabilities, Product, Product Constraints, Product Context, Product Goal, Users

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 479 - "Knowledge Index"
Cohesion: 0.33
Nodes (6): Decisions (33 entries, 33 accepted, 0 superseded, 0 deprecated), Entities (2 entries), Issues (82 entries), Knowledge Index, Patterns (66 entries), Traversal

### Community 480 - "2. Search by Scope"
Cohesion: 0.18
Nodes (11): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Knowledge (`/search knowledge "query"`) (+3 more)

### Community 486 - "Bug-fix log: tests that fail in installed projects, and the Orca report format"
Cohesion: 0.33
Nodes (5): Audit (details: `audit-cycle-1.md` to `audit-cycle-3.md`), Bug-fix log: tests that fail in installed projects, and the Orca report format, Build (2026-11-30, Orca run `run_d52f9c2f1886`, one codex worker, released), Orca report format, Triage

### Community 490 - "Source-review supplement: orca-vendor-foundation"
Cohesion: 0.33
Nodes (6): Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence

### Community 491 - "Source-review supplement: ts-runtime-injection"
Cohesion: 0.33
Nodes (6): Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons

### Community 496 - "Source-review supplement: workflow-usage-metrics"
Cohesion: 0.33
Nodes (6): Audit triage and provenance, Contract limits (historical), Historical counts, Limitations, Scope and revision, Source-review supplement: workflow-usage-metrics

### Community 497 - "2. Search by Scope"
Cohesion: 0.18
Nodes (11): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Knowledge (`/search knowledge "query"`) (+3 more)

### Community 498 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.18
Nodes (10): Exit criteria per scope (machine-checkable, ≥1 per scope), Parallel dispatch plan, Plan: 09b-manage-mcp — Track A1 (list in the toon, read-only), Risks (inherited from pitch rabbit holes), S0 — Vendor CLI write spike, S2 — Readers cut over to the toon; `check --vendor` merge, S3 — `migrate` and the toon block writer, S4 — Ignore rules, contract and release (+2 more)

### Community 499 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 500 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 501 - "RuntimeDeps"
Cohesion: 0.07
Nodes (42): AdmittedEntry, applyAdmitted(), ApplyOptions, ApplyResult, Ctx, ensureParents(), entryPaths(), ENV_ALLOWLIST (+34 more)

### Community 502 - ".cursor/agents/ux-reviewer.md"
Cohesion: 0.40
Nodes (4): Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 503 - "Source-review supplement: independent-rereview-catch-up"
Cohesion: 0.40
Nodes (5): Compaction review detail, Historical inconsistencies, Metrics and state review detail, Reviewer protocol rationale, Source-review supplement: independent-rereview-catch-up

### Community 504 - "/search — Search Project Knowledge"
Cohesion: 0.22
Nodes (9): Date filter (`since:`), Decision filter (`decision:`), Error filter (`error:`), Important Rules, /search — Search Project Knowledge, Search Tips, Special Filters, Usage Patterns (+1 more)

### Community 505 - "Plan"
Cohesion: 0.22
Nodes (8): Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit, When to use

### Community 506 - "Plan: {slug}"
Cohesion: 0.22
Nodes (8): Exit criteria per scope (machine-checkable, ≥1 per scope), Living-spec deviations log, Parallel dispatch plan, Plan: {slug}, Risks (inherited from pitch rabbit holes), S1 — {name}, Scopes, Wireframes (UI scopes only, light)

### Community 510 - "Source-review supplement: state-quoted-fonts"
Cohesion: 0.25
Nodes (6): Historical naming, Mutation proof, Review and verification chronology, Scope and problem, Source-review supplement: state-quoted-fonts, state-quoted-fonts

### Community 514 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Follow-ups and limits, Historical contradictions, Knowledge and lessons, Live harness and matrix, Review rounds, Source-review supplement: state-ai-authoring, Standing constraints (+1 more)

### Community 515 - "9. Scripts That Read or Write a Project Tree"
Cohesion: 0.25
Nodes (8): 9. Scripts That Read or Write a Project Tree, ✅ Bound input before every regex, and again after any transformation that can grow it, ✅ Execute only bundle code, ✅ Never copy error text into output; write atomically, 🚫 Never let a helper's "absent" result stand for "refused", ✅ Parse and re-emit untrusted values; allow-list labels at ingest and again at render, ✅ Read through one guarded reader, ✅ Resolve config only from a trusted root

### Community 516 - "Plan"
Cohesion: 0.25
Nodes (8): Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit, When to use

### Community 517 - "Pitch 07 code review"
Cohesion: 0.25
Nodes (7): Architectural boundaries checklist, Checks that did not run as intended, Coding standards checklist, Evidence, Findings, Pitch 07 code review, Review summary

### Community 518 - "Source-review supplement: toon-machine-data"
Cohesion: 0.25
Nodes (8): Build decisions and deviations, Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data, What shipped

### Community 519 - "Compaction record: ts-runtime-injection"
Cohesion: 0.25
Nodes (8): Compaction record: ts-runtime-injection, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 520 - "Phase 0: Shape"
Cohesion: 0.29
Nodes (7): Confirmation gate, Lite variant, Output, Phase 0: Shape, Purpose, Transition, Trigger

### Community 522 - "Load test: **failed**"
Cohesion: 0.29
Nodes (5): Best possible case for this batch, Load test: **failed**, Load test, fixed before any compact text was written, Today, With the compact form

### Community 523 - "Code review · 09a MCP access check · audit cycle 2"
Cohesion: 0.29
Nodes (6): Architectural boundaries checklist, Code review · 09a MCP access check · audit cycle 2, Coding standards checklist, Findings, Review summary, Verification

### Community 525 - "Portable AI Development Workflow"
Cohesion: 0.29
Nodes (7): Checking a project without running its code, Choose the script runtime, Concepts (read this first), Documentation, Orca mode (multi-agent), Portable AI Development Workflow, Set up

### Community 528 - "Step 2: Generate Documents"
Cohesion: 0.33
Nodes (6): `AGENTS.md` project specifics (project root), `CLAUDE.md` (required project root mirror), `.project/context/architecture.md`, `.project/context/product.md`, `.project/context/stack.md`, Step 2: Generate Documents

### Community 529 - "Cross-pitch projection: 09b-manage-mcp"
Cohesion: 0.33
Nodes (5): Compared against, Cross-pitch projection: 09b-manage-mcp, Limits, Overlap classification, Projected file sets

### Community 530 - "Step 2: Generate Documents"
Cohesion: 0.33
Nodes (6): `AGENTS.md` project specifics (project root), `CLAUDE.md` (required project root mirror), `.project/context/architecture.md`, `.project/context/product.md`, `.project/context/stack.md`, Step 2: Generate Documents

### Community 531 - "Decision: TOON subset grammar for `ai-workflow.toon`"
Cohesion: 0.33
Nodes (6): Decision: TOON subset grammar for `ai-workflow.toon`, Line/column contract, Migration rule, Rejection modes, Spec version, Subset grammar

### Community 532 - "Gate-question comparison"
Cohesion: 0.33
Nodes (5): Gate-question comparison, Limits, Method, Reading, Result

### Community 533 - "Cross-pitch projection: 09b-manage-mcp"
Cohesion: 0.33
Nodes (5): Compared against, Cross-pitch projection: 09b-manage-mcp, Limits, Overlap classification, Projected file sets

### Community 535 - "Testing"
Cohesion: 0.40
Nodes (5): Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options, Testing, Why some tests stay slow

### Community 536 - "Component Size Rules"
Cohesion: 0.40
Nodes (5): Component Size Rules, Enforcement during `/build`, The 3-Responsibility Rule, The Hard Line-Count Limit, The same limit applies to non-component modules

### Community 537 - "Security review of 09a-mcp-access-check, audit cycle 3"
Cohesion: 0.40
Nodes (4): Checklist, Evidence, Security review of 09a-mcp-access-check, audit cycle 3, Security summary

### Community 538 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 540 - "Workflow Doctor"
Cohesion: 0.50
Nodes (4): Bundle-only checks, Project-owned model routing, Syncing a project, Workflow Doctor

### Community 541 - "Automated selective loading pilot"
Cohesion: 0.50
Nodes (4): Automated selective loading pilot, Scope of the result, What ran, Words loaded

## Knowledge Gaps
- **4315 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4310 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4810 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **135 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `skill-registry.mts`, `mcp.mts`, `Followups`, `token-consumption.mts`, `Compaction record: ts-runtime-injection`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `config-migrate.mts`, `Issue: guard tests can fail for the wrong reason`, `review-bench.mts`, `node.mts`, `graphify.mts`, `project-state.mts`, `runtime.test.mts`, `workspace-report.mts`, `types.mts`, `project-state.test.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `workflow-metrics-state.mts`, `orca-start.mts`, `NODE_FLAGS`, `workflow-metrics-state.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `config.test.mts`, `orca-eval-grader.mts`, `flow-report.mts`, `facts-project.mts`, `skill-source.mts`, `skill-vendors.test.mts`, `orca-run.test.mts`, `graphify-relations.mts`, `facts-project.test.mts`, `orca-launch-gate.mts`, `createTestDeps`, `orca-dispatch.mts`, `setup-validator.mts`, `workflow-doctor.test.mts`, `config.mts`, `add-skill.test.mts`, `orca-preflight.mts`, `mcp-vendors.mts`, `ref_node_assert`, `createNodeDeps`, `orca-ledger.mts`, `orca-launch-gate.test.mts`, `entry.mts`, `pre-ship-verify.mts`, `setup-validator.test.mts`, `data-file.mts`, `orca-dispatch.test.mts`, `post-edit-check.mts`, `orca-policy.mts`, `review-bench.test.mts`, `consolidation-migrate.mts`, `legacy-upgrade.mts`, `orca-reconcile.mts`, `config-migrate.test.mts`, `orca-run.mts`, `mcp.test.mts`, `Codex handoff — start here`, `test-helpers.mts`, `orca-start.test.mts`, `orca-diff-admit.test.mts`, `docs-links.mts`, `skill-sync.mts`, `validate.test.mts`, `orca-apply.test.mts`, `bundle-sync.mts`, `browser-runtime.test.mts`, `workspace-report.test.mts`, `transcript-usage.mts`, `migrate.mts`, `add-skill.mts`, `workflow-capture.mts`, `pitch-compress.mts`, `graphify.test.mts`, `orcaMultiAgentEnabled`, `token-consumption.test.mts`, `skill-sync.test.mts`, `toon-convert.test.mts`, `Implementation plan for selective source loading`, `Entity: Graphify (knowledge-graph front end)`, `unsupported`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Are the 10 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 10 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4315 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skill-registry.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.0851063829787234 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `[2.31.7] - 2026-10-19`, `[2.44.0] - 2026-10-22`, `[2.19.1] - 2026-10-08`, `[2.30.0] - 2026-10-17`, `[2.45.0] - 2026-10-22`, `[2.50.1] - 2026-10-23`, `_followups.md`, `[2.35.0] - 2026-10-20`, `[2.51.0] - 2026-11-23`, `[2.31.8] - 2026-10-19`, `[2.34.0] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.8.4] - 2026-09-26`, `[2.31.5] - 2026-10-18`, `[2.0.1] - 2026-09-23`, `[2.13.0] - 2026-10-08`, `[2.18.0] - 2026-10-08`, `[2.37.0] - 2026-10-20`, `[2.17.0] - 2026-10-08`, `[2.58.1] - 2026-11-26`, `[2.53.0] - 2026-11-24`, `[2.22.2] - 2026-10-09`, `[2.19.0] - 2026-10-08`, `[2.64.1] - 2026-11-29`, `[2.8.0] - 2026-09-25`, `[2.8.5] - 2026-09-26`, `[2.16.2] - 2026-10-08`, `[2.6.0] - 2026-09-25`, `[2.1.0] - 2026-09-23`, `[2.50.2] - 2026-11-23`, `[2.31.3] - 2026-10-18`, `[2.29.0] - 2026-10-17`, `[2.30.1] - 2026-10-17`, `[1.1.0] - 2026-09-23`, `[2.15.1] - 2026-10-08`, `[2.22.1] - 2026-10-09`, `[2.31.2] - 2026-10-18`, `[2.39.0] - 2026-10-21`, `[2.31.0] - 2026-10-17`, `[2.31.1] - 2026-10-18`, `[2.11.0] - 2026-10-08`, `[2.42.0] - 2026-10-22`, `[2.32.1] - 2026-10-19`, `[2.8.3] - 2026-09-26`, `[2.47.0] - 2026-10-22`, `[2.18.1] - 2026-10-08`, `[2.47.1] - 2026-10-22`, `[2.48.0] - 2026-10-22`, `[2.25.0] - 2026-10-16`, `[2.14.1] - 2026-10-08`, `[2.48.1] - 2026-10-22`, `[2.26.0] - 2026-10-16`, `[2.65.0] - 2026-11-30`, `[2.35.1] - 2026-10-20`, `[2.16.0] - 2026-10-08`, `[2.37.1] - 2026-10-20`, `[2.9.1] - 2026-10-07`, `[2.67.0] - 2026-12-08`, `[2.20.0] - 2026-10-08`, `[2.36.0] - 2026-10-20`, `[2.3.0] - 2026-09-24`, `[2.27.0] - 2026-10-16`, `[2.0.0] - 2026-09-23`, `[2.52.0] - 2026-11-23`, `[1.2.0] - 2026-09-23`, `[2.12.0] - 2026-10-08`, `[2.45.1] - 2026-10-22`, `[2.50.3] - 2026-11-23`, `[2.58.0] - 2026-11-26`, `[2.57.0] - 2026-11-25`, `[2.59.0] - 2026-11-26`, `[2.31.4] - 2026-10-18`, `[2.2.0] - 2026-09-23`, `[2.40.0] - 2026-10-21`, `[2.4.0] - 2026-09-25`, `[2.54.0] - 2026-11-24`, `[2.41.0] - 2026-10-22`, `[2.15.0] - 2026-10-08`, `[2.43.1] - 2026-10-22`, `[2.61.0] - 2026-11-28`, `[2.24.0] - 2026-10-16`, `[1.1.1] - 2026-09-23`, `[2.55.0] - 2026-11-25`, `[2.59.1] - 2026-11-26`, `[2.11.1] - 2026-10-08`, `[2.65.1] - 2026-11-30`, `[2.8.2] - 2026-09-26`, `[2.50.0] - 2026-10-23`, `[2.46.0] - 2026-10-22`, `[2.56.0] - 2026-11-25`, `[2.5.0] - 2026-09-25`, `[2.7.0] - 2026-09-25`, `[2.66.0] - 2026-12-08`, `[2.28.0] - 2026-10-16`, `[2.9.0] - 2026-10-07`, `[2.22.4] - 2026-10-09`, `[2.23.0] - 2026-10-16`, `[2.38.0] - 2026-10-21`, `[2.33.0] - 2026-10-19`, `[2.59.2] - 2026-11-26`, `[2.52.1] - 2026-11-24`, `[2.59.3] - 2026-11-27`, `[2.60.0] - 2026-11-27`, `[2.32.0] - 2026-10-19`, `[2.16.1] - 2026-10-08`, `[2.21.0] - 2026-10-09`, `[2.22.3] - 2026-10-09`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `createNodeDeps()` (e.g. with `readStdin()` and `Checklist: `ai-framework/rules/testing.md``) actually correct?**
  _`createNodeDeps()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Should `mcp.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.0593990216631726 - nodes in this community are weakly interconnected._