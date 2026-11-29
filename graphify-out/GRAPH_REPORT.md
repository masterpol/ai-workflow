# Graph Report - ai-workflow-portable  (2026-11-28)

## Corpus Check
- 807 files · ~848,000 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 8156 nodes · 15647 edges · 468 communities (345 shown, 123 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 804 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0b12ad31`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- skill-registry.mts
- _followups.md
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- Source-review supplement: independent-rereview-catch-up
- token-report.mts
- Followups
- toon-data.mts
- token-consumption.mts
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- .project/knowledge/decisions/project-state-report-design.md
- index.md
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- Nielsen's 10 Usability Heuristics for Evaluation
- Component Architecture Patterns
- semver-range.mts
- Context Management
- Coding Standards
- .claude/skills/audit/SKILL.md
- .cursor/agents/architect.md
- State multipage report: retained source detail
- review-bench.mts
- Check questions (frozen before any compact text existed)
- Issue: making a shared reader treat a symlink as "absent" turned its writer into a data-destroyer
- graphify.mts
- project-state.mts
- Eval Harness Skill
- Eval Harness Skill
- config-migrate.mts
- .claude/skills/setup/SKILL.md
- workspace-report.mts
- Observability Rules
- Performance Rules
- orca-diff-admit.test.mts
- review-bench.test.mts
- CI/CD & Deployment Rules
- Pattern: Resolve the real path before matching it against a protected-directory list
- orca-diff-admit.mts
- orca-contract.mts
- Testing Rules
- facts-sql.mts
- Pattern: Allow-list untrusted labels at ingest, and again at the place they are rendered
- /setup — Project Setup & Context Generation
- workflow-metrics-state.mts
- orca-preflight.mts
- skill-compress-guard.test.mts
- Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit
- NODE_FLAGS
- runtime.test.mts
- skill-defaults.mts
- workflow-metrics-state.test.mts
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- .project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md
- orca-eval-grader.mts
- flow-report.mts
- overview.md
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- /test-strategy — Smart Testing
- skill-source.mts
- legacy-upgrade.mts
- Knowledge Graph
- Knowledge Graph
- config-migrate.test.mts
- Model Routing Strategy
- orca-run.test.mts
- graphify-relations.mts
- facts-project.test.mts
- Compaction record: workflow-usage-metrics
- Source-review supplement: token-attribution
- Live runs: state-ai-authoring
- /sync — Sync Tasks with Notion
- Security Reviewer
- OpenCode + Orca Handoff
- test-helpers.mts
- .claude/skills/add-skill/SKILL.md
- facts-gather.test.mts
- validUsage
- State report
- AI Tool Use Constraints & Enforcement
- Audit reviews: connected-memory-consolidation
- createFactsGather
- .project/knowledge/patterns/a-writer-reinspects-the-target-at-the-publish-step.md
- add-skill.mts
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- flow-report.test.mts
- PitchCompressApi
- setup-validator.mts
- spawnSync
- .project/knowledge/decisions/kickoff-recovery-is-offered-only-for-missing-files-before-code-or-shaping.md
- fail
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- Architectural Boundaries
- Plan: connected-memory-consolidation
- config.mts
- ledger-schema.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- Collector robustness: retained implementation history
- .claude/agents/planner.md
- Refactor & Dead Code Cleaner
- Steps
- orca-start.mts
- orca-reconcile.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- /test-strategy — Smart Testing
- graphify.test.mts
- orca-launch-gate.mts
- outcome-record.mts
- token-report.test.mts
- Harness Integration Guide
- orca-dispatch.mts
- stuck-uphill-detector.mts
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- orca-assign.mts
- AGENTS.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- installed-upgrade.test.mts
- /setup — Project Setup & Context Generation
- orca-ledger.mts
- .project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md
- types.mts
- node.mts
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- Source-review supplement: orca-role-pools
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- .claude/agents/i18n-checker.md
- harnesses.md
- orca-start.test.mts
- data-file.mts
- skill-sync.mts
- orca-dispatch.test.mts
- Issue: a skill installed in the source checkout ships to every synced project as a broken orphan
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- makeSync
- stack.md
- Entity: Name
- upgrade.test.mts
- Compaction record: independent-rereview-catch-up
- toon-convert.test.mts
- browser-runtime.test.mts
- connected-memory-consolidation
- .claude/skills/dependency-security/SKILL.md
- Bug: [Short Description]
- createProjectFacts
- consolidation-migrate.mts
- skill-vendors.test.mts
- token-consumption.ts
- add-skill.test.mts
- Issue: Title
- Pattern: Title
- Phase 5: Cooldown
- Compaction record: readme-split
- orca-run.mts
- opencode-service.mts
- hooks
- Compaction record: orca-vendor-dispatch
- orca-reconcile.test.mts
- Issue: Title
- Pattern: Title
- .claude/agents/cross-pitch-conflict-checker.md
- createNodeDeps
- orca-launch-gate.test.mts
- /impact — Impact Analysis
- Decision Title
- Source-review supplement: workflow-usage-capture
- Steps
- .claude/skills/cooldown/SKILL.md
- opencode-plugin.test.mts
- .claude/agents/skeptic.md
- workspace-report.test.mts
- orcaMultiAgentEnabled
- migrate.mts
- config.test.mts
- Security Reviewer
- Source-review supplement: state-deep-evidence
- Plan: knowledge-distill
- orca-evidence.test.mts
- runDirect
- README.md
- Compaction record: ts-runtime-injection
- bundle-sync.mts
- Source-review supplement: fix-instruction-conflicts
- Decision Title
- Activities (in order)
- Steps
- Lossless projection in replace-style upserts
- workflow-contracts.test.mts
- validate.test.mts
- orca-apply.test.mts
- Project Kickoff
- .claude/skills/bundle-sync/SKILL.md
- Optional Orca vendor policy
- .claude/agents/eval-runner.md
- workflow-doctor.test.mts
- .claude/agents/test-coverage-checker.md
- [2.12.0] - 2026-10-08
- .claude/agents/eval-regression-projector.md
- usableShape
- Security review: `workspace-report.mts --local`
- Pitch: knowledge-distill
- wxRename
- Pitch Compress
- .claude/skills/ui-design/SKILL.md
- 05-workspace-recovery/audit.md
- .claude/skills/changelog/SKILL.md
- Source-review supplement: token-time-report
- Pitch Compress
- checkAgent
- Compaction record: orca-vendor-reconcile-integration
- Source-review supplement: vendor-model-toon
- .claude/agents/cross-pitch-projector.md
- Issue: Node's strip-only TypeScript mode rejects constructor parameter properties
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- Entity: Graphify (knowledge-graph front end)
- 2. Search by Scope
- .claude/skills/eval-harness/SKILL.md
- Codex Orca coordinator parity: retained source evidence
- transcript-usage.mts
- Issue: `dispatchReady: false` from `orca-run status` was read as "Orca cannot launch", so whole phases ran without Orca
- Source-review supplement: path-safety-hardening
- [2.50.1] - 2026-10-23
- Source-review supplement: test-execution-performance
- Shipped: connected-process-graph
- Bundle default skills
- Source-review supplement: unified-toon-config
- Eval Harness
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- Compaction record: fix-workflow-runner-env
- facts-project.mts
- Compaction record: orca-vendor-reconcile
- workflow-capture.mts
- pitch-compress.mts
- .claude/agents/build-error-resolver.md
- .project/knowledge/decisions/effective-sync-bases-and-bounded-font-discovery.md
- AI-Assisted Development Workflow
- knowledge
- Runs
- 2. Search by Scope
- parseData
- Decision: how `/pitch-compress` decides a deletion is safe
- Pitch compaction
- Phase 4: Ship
- Metrics report dimensions: retained source detail
- Project state report: retained source detail
- AGENTS.md
- Done Work
- re-shape-retrieval.md
- .project/status.md
- Implementation plan for selective source loading
- project/records/shipped/_template.md
- Eval Workflow
- workflow-doctor.mts
- Eval Workflow
- flow-render.mts
- Phase 2: Build
- 03-knowledge-distill/deviations.md
- SETUP — Portable AI Development Workflow
- Pitch: connected-memory-consolidation
- /search — Search Project Knowledge
- /search — Search Project Knowledge
- Code review: workspace-report `--local` view
- author-notes.md
- Internationalization (i18n) Rules
- Grader Types
- Integration Patterns
- Source-review supplement: fix-orca-dispatch-resume-gate
- Grader Types
- Integration Patterns
- Portable skill defaults: retained design and verification
- Distillation retry using question-specific excerpts
- /impact — Impact Analysis
- Source-review supplement: runner-aware-runtime-boundary-validator
- Source-review supplement: orca-engines-range
- .claude/skills/ship-pitch/SKILL.md
- Codex handoff — start here
- Instance-managed skills
- Findings
- Portable skill installation: retained source history
- [2.35.0] - 2026-10-20
- boundaries.md
- Project Kickoff
- Source-review supplement: ts-runtime-injection
- Pitch: workflow-v3-rollout
- Phase 1: Plan
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- token-consumption.test.mts
- Setup Validator
- .claude/skills/critique/SKILL.md
- consolidation
- Re-shape knowledge distill around selective source loading
- withPlugin
- Cross-pitch conflict check: 05-workspace-recovery
- [2.51.0] - 2026-11-23
- .claude/agents/knowledge-historian.md
- Step 2: Generate Documents
- [2.31.8] - 2026-10-19
- [2.34.0] - 2026-10-19
- Issue: Matching entities by a bare `${id}-` prefix lets one entity resolve to another's
- isSupportedVersion
- .claude/agents/architect.md
- .claude/agents/code-reviewer.md
- Step 2: Generate Documents
- Source-review supplement: orca-vendor-foundation
- [2.8.6] - 2026-09-28
- Security re-check: `workspace-report.mts --local`
- .cursor/agents/code-reviewer.md
- Architectural Principles
- [2.22.3] - 2026-10-09
- Rollout readiness: workflow-v3-rollout
- .claude/skills/test-strategy/SKILL.md
- Audit: workspace-local-data
- standalone
- .project/context/README.md
- .claude/skills/project-kickoff/SKILL.md
- Knowledge Index
- Plan: {slug}
- Gate-question comparison
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- .claude/skills/setup-validator/SKILL.md
- planted-entry.md
- [2.55.0] - 2026-11-25
- [2.8.4] - 2026-09-26
- .project/knowledge/decisions/legacy-upgrade-drift-acceptance-binds-both-versions.md
- .project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md
- Plan
- Testing
- .project/knowledge/issues/verified-cache-review-does-not-authorize-archive-search.md
- [2.31.5] - 2026-10-18
- Architecture Review Process
- [1.2.1] - 2026-09-23
- Source-review supplement: workflow-usage-metrics
- [2.37.0] - 2026-10-20
- Pitch: workspace-local-data (folder: workspace-recovery)
- [2.58.1] - 2026-11-26
- Hill chart: knowledge-distill
- [2.53.0] - 2026-11-24
- Test-coverage review — `--local` view for `workspace-report.mts`
- Portable AI Development Workflow
- [2.16.0] - 2026-10-08
- Source-review supplement: orca-vendor-orchestration
- Architectural Principles
- legacy-upgrades/opencode-handoff.md
- [2.16.2] - 2026-10-08
- Changelog
- fix-graph-query-hides-knowledge (bug-fix)
- [2.22.0] - 2026-10-09
- Pitch: archify-local-library
- Workflow usage metrics
- checkProjectScaffold
- [2.1.0] - 2026-09-23
- [2.50.2] - 2026-11-23
- Architecture Review Process
- .claude/skills/shape-lite/SKILL.md
- Common Patterns
- [2.31.3] - 2026-10-18
- [2.8.2] - 2026-09-26
- [2.30.1] - 2026-10-17
- Workflow Doctor
- [1.0.0] - 2026-09-23
- .project/records/shipped/_template.md
- [2.11.0] - 2026-10-08
- [2.11.1] - 2026-10-08
- [2.15.1] - 2026-10-08
- [2.22.1] - 2026-10-09
- Hill chart: {slug}
- [2.31.2] - 2026-10-18
- [2.39.0] - 2026-10-21
- [2.31.0] - 2026-10-17
- [2.18.0] - 2026-10-08
- [2.48.1] - 2026-10-22
- [2.42.0] - 2026-10-22
- [2.32.1] - 2026-10-19
- [2.49.0] - 2026-10-23
- [2.5.0] - 2026-09-25
- [1.2.0] - 2026-09-23
- [2.8.3] - 2026-09-26
- [2.18.1] - 2026-10-08
- [2.25.0] - 2026-10-16
- [2.7.0] - 2026-09-25
- [2.26.0] - 2026-10-16
- [2.35.1] - 2026-10-20
- [2.43.1] - 2026-10-22
- [2.31.6] - 2026-10-19
- [2.37.1] - 2026-10-20
- [2.20.1] - 2026-10-08
- [2.9.1] - 2026-10-07
- [2.31.1] - 2026-10-18
- [2.27.0] - 2026-10-16
- [2.36.0] - 2026-10-20
- [2.3.0] - 2026-09-24
- [2.56.0] - 2026-11-25
- [2.31.7] - 2026-10-19
- [2.43.0] - 2026-10-22
- [2.0.0] - 2026-09-23
- [2.52.0] - 2026-11-23
- [2.45.1] - 2026-10-22
- [2.50.3] - 2026-11-23
- [2.58.0] - 2026-11-26
- [2.57.0] - 2026-11-25
- [2.59.0] - 2026-11-26
- usage-log.md
- [2.59.1] - 2026-11-26
- Rule: workflow-only data that agents load starts as TOON
- [2.8.1] - 2026-09-25
- [2.31.4] - 2026-10-18
- [2.40.0] - 2026-10-21
- [2.4.0] - 2026-09-25
- [2.54.0] - 2026-11-24
- [2.15.0] - 2026-10-08
- [2.16.1] - 2026-10-08
- [2.61.0] - 2026-11-28
- [2.24.0] - 2026-10-16
- [1.1.1] - 2026-09-23
- [2.47.0] - 2026-10-22
- [2.6.0] - 2026-09-25
- [2.50.0] - 2026-10-23
- Hill chart: {slug}
- [2.10.0] - 2026-10-07
- [2.14.1] - 2026-10-08
- [2.20.0] - 2026-10-08
- [2.28.0] - 2026-10-16
- [2.29.0] - 2026-10-17
- [2.22.4] - 2026-10-09
- [2.22.5] - 2026-10-09
- [2.23.0] - 2026-10-16
- [2.38.0] - 2026-10-21
- [2.33.0] - 2026-10-19
- [2.41.0] - 2026-10-22
- [2.48.0] - 2026-10-22
- [2.59.2] - 2026-11-26
- [2.52.1] - 2026-11-24
- [2.59.3] - 2026-11-27
- [2.60.0] - 2026-11-27
- [2.64.0] - 2026-11-28
- [2.9.0] - 2026-10-07
- RuntimeDeps
- [2.32.0] - 2026-10-19
- Source-review supplement: state-ai-authoring
- [2.0.1] - 2026-09-23
- [2.19.1] - 2026-10-08
- [2.21.0] - 2026-10-09
- [2.30.0] - 2026-10-17
- [2.45.0] - 2026-10-22
- [2.62.0] - 2026-11-28
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 172 edges
2. `createNodeDeps()` - 124 edges
3. `Changelog` - 116 edges
4. `createTestDeps()` - 103 edges
5. `Followups` - 88 edges
6. `tempFixture()` - 74 edges
7. `createPitchCompress()` - 70 edges
8. `spawnSync()` - 59 edges
9. `main()` - 59 edges
10. `runDirect()` - 56 edges

## Surprising Connections (you probably didn't know these)
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts
- `P2d-S2 implementation and test strategy (2026-10-22)` --references--> `legacyInventory()`  [INFERRED]
  .project/records/consolidation/plan.md → ai-framework/scripts/consolidation-migrate.mts
- `Problem and corrections` --references--> `pitches()`  [INFERRED]
  .project/records/legacy-upgrades/state-deep-evidence.md → ai-framework/scripts/facts-gather.mts
- `1. Parse Search Query` --references--> `knowledge()`  [INFERRED]
  .claude/skills/search/SKILL.md → ai-framework/scripts/facts-gather.mts
- `1. Parse Search Query` --references--> `knowledge()`  [INFERRED]
  .cursor/skills/search/SKILL.md → ai-framework/scripts/facts-gather.mts

## Import Cycles
- None detected.

## Communities (468 total, 123 thin omitted)

### Community 0 - "skill-registry.mts"
Cohesion: 0.06
Nodes (50): acquire(), cleanup(), codeOf(), context(), Created, defaultDeps(), digest(), fromBase64() (+42 more)

### Community 1 - "_followups.md"
Cohesion: 0.04
Nodes (35): State, Reports, Structure, Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References (+27 more)

### Community 2 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.07
Nodes (32): Consequences, Context, Decision, Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand, References, Summary, Issue: macOS resolves `os.tmpdir()` through a `/private/var` alias, breaking exact-path assertions in tests, Prevention (+24 more)

### Community 3 - "Source-review supplement: independent-rereview-catch-up"
Cohesion: 0.40
Nodes (5): Compaction review detail, Historical inconsistencies, Metrics and state review detail, Reviewer protocol rationale, Source-review supplement: independent-rereview-catch-up

### Community 4 - "token-report.mts"
Cohesion: 0.08
Nodes (60): AVAILABILITY, basisText(), change(), cleanDimension(), CleanFlowPhase, CleanFlowPitch, CleanFlows, CleanRecord (+52 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (69): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session, connected-memory-consolidation — ship preparation (2026-10-23) (+61 more)

### Community 6 - "toon-data.mts"
Cohesion: 0.18
Nodes (18): DATA_GRAMMAR_VERSION, DataError, DataProblem, encodeArray(), encodeObject(), EncodeOutcome, FORBIDDEN_DATA_KEYS, hasLoneSurrogate() (+10 more)

### Community 7 - "token-consumption.mts"
Cohesion: 0.05
Nodes (86): LockOptions, activeContext, addNumber(), applyDimensions(), applyFlows(), applyRecord(), applyToRow(), applyToSnapshot() (+78 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.06
Nodes (54): archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf(), CompactionContext, createPitchArchive(), archive() (+46 more)

### Community 10 - "main"
Cohesion: 0.21
Nodes (34): main(), absolute(), checkCavemanState(), checkClaudeCaptureWiring(), checkClaudeStartupWiring(), checkCodexStartupWiring(), checkConfigValidators(), checkConsolidation() (+26 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.11
Nodes (31): allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, createReports(), display() (+23 more)

### Community 12 - ".project/knowledge/decisions/project-state-report-design.md"
Cohesion: 0.04
Nodes (53): Consequences, Context, Decision, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Decision: the kickoff ships without a saved draft, Summary (+45 more)

### Community 13 - "index.md"
Cohesion: 0.03
Nodes (79): Decision: workflow data files use their own TOON grammar, separate from the configuration parser, Consequences, Decision: how Orca starts automatically on workflow phases, Consequences, Decision, Decision: how the runtime boundary is validated, Summary, Consequences (+71 more)

### Community 14 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.03
Nodes (62): Consequences, Decision, Decision: `/shape-lite` is a compressed variant of `/shape` that escalates mechanically, Issue: removing code can break the graph through records that cite it, Prevention, Root Cause, Solution, Summary (+54 more)

### Community 15 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.06
Nodes (33): Consistency, Control & Freedom, Efficiency, Error Handling, H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom (+25 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "semver-range.mts"
Cohesion: 0.09
Nodes (31): bump(), Comparator, compareVersions(), desugar(), holds(), isDigit(), isPlain(), low() (+23 more)

### Community 18 - "Context Management"
Cohesion: 0.05
Nodes (34): resume, 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority (+26 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (30): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+22 more)

### Community 20 - ".claude/skills/audit/SKILL.md"
Cohesion: 0.06
Nodes (28): Audit, Audit, Execute, Optional Orca coordination, Audit, Execute, Optional Orca coordination, Issue: a headless CLI can work in the wrong directory even when the process cwd is right (+20 more)

### Community 21 - ".cursor/agents/architect.md"
Cohesion: 0.12
Nodes (16): Architecture Decision Records (ADRs), Backend Patterns, Common Patterns, Current Architecture, Data Patterns, Frontend Patterns, Functional Requirements, Key Design Decisions (+8 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.05
Nodes (43): valid(), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — stale `.state-stage` blocks --apply, Acknowledged → log.md, Acknowledged → log.md / followups, Acknowledged → log.md / followups (+35 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.08
Nodes (55): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+47 more)

### Community 24 - "Check questions (frozen before any compact text existed)"
Cohesion: 0.07
Nodes (27): Check questions (frozen before any compact text existed), Q01 (rule, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q02 (rule, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q03 (limit, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q04 (evidence, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q05 (conflict, a-ledger-for-judged-files-lists-every-file), Q06 (exception, a-ledger-for-judged-files-lists-every-file), Q07 (rule, live-test-evidence-outlived-its-pitch-path) (+19 more)

### Community 25 - "Issue: making a shared reader treat a symlink as "absent" turned its writer into a data-destroyer"
Cohesion: 0.07
Nodes (25): Decision: shared compaction recovery context and trusted directories, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits, Summary (+17 more)

### Community 26 - "graphify.mts"
Cohesion: 0.06
Nodes (47): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+39 more)

### Community 27 - "project-state.mts"
Cohesion: 0.07
Nodes (49): manifest(), toon(), BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES (+41 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 29 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 30 - "config-migrate.mts"
Cohesion: 0.10
Nodes (45): assertPinned(), buildModel(), DEFAULT_MODELS_TOON, DirPin, emitToon(), ensureDirectory(), entry(), errorCode() (+37 more)

### Community 31 - ".claude/skills/setup/SKILL.md"
Cohesion: 0.08
Nodes (16): setup, Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status (+8 more)

### Community 32 - "workspace-report.mts"
Cohesion: 0.14
Nodes (26): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), LOCAL_FOLDERS, LocalCount (+18 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (23): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+15 more)

### Community 35 - "orca-diff-admit.test.mts"
Cohesion: 0.06
Nodes (28): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+20 more)

### Community 36 - "review-bench.test.mts"
Cohesion: 0.10
Nodes (24): Fake, CANARY, checkGitScenario(), Env, Fake, git(), gitScenario(), GUARD_GIT (+16 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.10
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "Pattern: Resolve the real path before matching it against a protected-directory list"
Cohesion: 0.05
Nodes (37): Consequences, Context, Decision, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision: how the default-skills machinery attributes, guards, and reports readiness, References (+29 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.06
Nodes (40): ADMIT_BUDGET_MS, admitDiff(), AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder, EntryKind (+32 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.09
Nodes (35): buildSnapshot(), byteLength(), checkUsedAgainstSnapshot(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot (+27 more)

### Community 41 - "Testing Rules"
Cohesion: 0.08
Nodes (22): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Testing Checklist for New Features, Testing Rules (+14 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.12
Nodes (24): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+16 more)

### Community 43 - "Pattern: Allow-list untrusted labels at ingest, and again at the place they are rendered"
Cohesion: 0.05
Nodes (56): Consequences, Decision, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary, Consequences, Decision, Decision: how token metrics record and report vendor, model, agent, effort and skill (+48 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.12
Nodes (15): Check for kickoff recovery first, Check installed context, If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, /setup — Project Setup & Context Generation, Step 0: Detect Existing Setup, Step 1: Scan Project Structure (+7 more)

### Community 45 - "workflow-metrics-state.mts"
Cohesion: 0.06
Nodes (70): nativeAt(), scenario(), activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent() (+62 more)

### Community 46 - "orca-preflight.mts"
Cohesion: 0.07
Nodes (38): refusal(), absolutePathEntries(), byteLength(), CALLS, cli(), Context, DEFAULT_ENGINE_RANGE, defaultDeps() (+30 more)

### Community 47 - "skill-compress-guard.test.mts"
Cohesion: 0.21
Nodes (8): canCompress(), CompressVerdict, defaultDeps(), PROTECTED_DIRS, pythonAvailable(), resolveReal(), testDeps, Examples in Codebase

### Community 48 - "Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit"
Cohesion: 0.14
Nodes (12): Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists, agent (+4 more)

### Community 49 - "NODE_FLAGS"
Cohesion: 0.16
Nodes (22): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+14 more)

### Community 50 - "runtime.test.mts"
Cohesion: 0.04
Nodes (43): project(), tmpdir(), fixture(), tmpdir(), withCli(), write(), pendingChildPids(), adapters (+35 more)

### Community 51 - "skill-defaults.mts"
Cohesion: 0.09
Nodes (29): CATALOG, CatalogEntry, cli(), CliOptions, defaultDeps(), defaultRegistry, DefaultReport, extractInvocationArg() (+21 more)

### Community 52 - "workflow-metrics-state.test.mts"
Cohesion: 0.07
Nodes (37): usageState(), FsConstants, blankState(), migrateV1Text(), name(), SCHEMA_VERSION, apply(), at() (+29 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.05
Nodes (55): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+47 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (46): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+38 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (76): Agg, Availability, Bounds, cells(), child(), cmp(), count(), entries() (+68 more)

### Community 56 - ".project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md"
Cohesion: 0.07
Nodes (26): fs(), Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary, Symptoms (+18 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (65): Failure mode this prevents, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare() (+57 more)

### Community 58 - "flow-report.mts"
Cohesion: 0.11
Nodes (42): Format, ownsFormat(), renderFormats(), applyReport(), Collected, collectSources(), failure(), inspectOwned() (+34 more)

### Community 59 - "overview.md"
Cohesion: 0.10
Nodes (12): fix, 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix, 1. Triage (gated), 2. Build → Audit → Ship (+4 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.09
Nodes (22): Compaction record: orca-vendor-foundation, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#d1-explicit-orca-opt-in, Section 13: deviations.md#d2-portable-fixture-assertions, Section 14: deviations.md#d3-cohesive-policy-module, Section 15: deviations.md#d4-conservative-runtime-proof, Section 16: log.md#s1-test-review (+14 more)

### Community 62 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 63 - "skill-source.mts"
Cohesion: 0.14
Nodes (21): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+13 more)

### Community 64 - "legacy-upgrade.mts"
Cohesion: 0.10
Nodes (46): projectNames(), readProjectBytes(), readProjectText(), legacyEntries(), deriveOutcomeRefs(), destinationPath(), destinationRefusal(), apply() (+38 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "config-migrate.test.mts"
Cohesion: 0.09
Nodes (14): BACKUP_DIR, main(), modelHash(), stable(), STATE_FILE, after(), capture(), deps (+6 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.13
Nodes (15): Always, Cascade Pipeline, Conditional Phases, Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy (+7 more)

### Community 69 - "orca-run.test.mts"
Cohesion: 0.06
Nodes (31): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, git(), Harness (+23 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.09
Nodes (37): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+29 more)

### Community 71 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 72 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 73 - "Source-review supplement: token-attribution"
Cohesion: 0.20
Nodes (14): leafCount(), leastRecentPitch(), resolveFlow(), routedTo(), From token-attribution (2026-10-19), Audit history, Build notes, Historical contradictions (+6 more)

### Community 74 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 75 - "/sync — Sync Tasks with Notion"
Cohesion: 0.06
Nodes (31): sync, After `/ship-pitch`, Arguments, Config File, During `/resume`, Error Handling, First-Time Setup, Full Sync (Default) (+23 more)

### Community 76 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 77 - "OpenCode + Orca Handoff"
Cohesion: 0.18
Nodes (11): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+3 more)

### Community 78 - "test-helpers.mts"
Cohesion: 0.03
Nodes (99): blocked(), blockedText(), deps, fixture(), run(), PHASES, repo, script (+91 more)

### Community 79 - ".claude/skills/add-skill/SKILL.md"
Cohesion: 0.20
Nodes (6): Add Skill, Add Skill, Bundle default skills, Guardrails, Lifecycle, When to use

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (20): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+12 more)

### Community 81 - "validUsage"
Cohesion: 0.24
Nodes (24): count(), date(), keysAre(), leavesWithin(), normalizeEvent(), object(), scopeKey(), storedModelName() (+16 more)

### Community 82 - "State report"
Cohesion: 0.08
Nodes (25): Facts contract (`schemaVersion: 1`), Failure modes, How it is run here, Ownership and reset, Pinned Archify, Related, Run it, State report (+17 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 85 - "createFactsGather"
Cohesion: 0.22
Nodes (21): createFactsGather(), clean(), cli(), explainer(), gather(), label(), ownedDraft(), pitches() (+13 more)

### Community 86 - ".project/knowledge/patterns/a-writer-reinspects-the-target-at-the-publish-step.md"
Cohesion: 0.10
Nodes (17): _comment, $schema, Contracts, Data grammar 1.0, Decision: TOON data grammar 1.0 for workflow-only data files, Why a second grammar, Issue: a mutant that removes a loop's stall guard hangs an unbounded test run, Prevention (+9 more)

### Community 87 - "add-skill.mts"
Cohesion: 0.13
Nodes (20): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+12 more)

### Community 88 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.04
Nodes (52): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Decision, Decision: workflow checks treat the checked project as data (+44 more)

### Community 89 - "flow-report.test.mts"
Cohesion: 0.13
Nodes (21): apply(), bytes(), FsOverrides, full(), generations(), historyText, leaf, NAMES (+13 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (33): MAX_LEDGER_BYTES, CONFIG_FILE, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf() (+25 more)

### Community 92 - "spawnSync"
Cohesion: 0.07
Nodes (45): fixture(), run(), flags, repo, script, testDeps, tmpdir(), ADD_SKILL (+37 more)

### Community 93 - ".project/knowledge/decisions/kickoff-recovery-is-offered-only-for-missing-files-before-code-or-shaping.md"
Cohesion: 0.08
Nodes (23): Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References, Summary, Why not the alternatives, Decision: setup detects the project state and asks when it cannot be sure, Limits (+15 more)

### Community 94 - "fail"
Cohesion: 0.34
Nodes (8): fail(), parseCells(), parseScalar(), Reader, readHeader(), readKey(), readQuoted(), unquotedValue()

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.10
Nodes (20): Acknowledged (log.md), Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch) (+12 more)

### Community 96 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 97 - "Plan: connected-memory-consolidation"
Cohesion: 0.14
Nodes (14): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+6 more)

### Community 98 - "config.mts"
Cohesion: 0.08
Nodes (39): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, expectBoolean(), expectInteger() (+31 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.06
Nodes (47): accountFiles(), bodyHashOf(), checkEntry(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS (+39 more)

### Community 100 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 101 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 102 - "Collector robustness: retained implementation history"
Cohesion: 0.25
Nodes (8): Audit findings and method, Collector robustness: retained implementation history, Confidence and followups, Delivered contract, Identity and migration, Retired lock and planning contradictions, Source-review findings, Verification chronology

### Community 103 - ".claude/agents/planner.md"
Cohesion: 0.07
Nodes (24): 1. Requirements Analysis, 2. Architecture Review, 3. Step Breakdown, 4. Implementation Order, Best Practices, Plan Format, Planning Process, Red Flags to Check (+16 more)

### Community 104 - "Refactor & Dead Code Cleaner"
Cohesion: 0.07
Nodes (24): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+16 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "orca-start.mts"
Cohesion: 0.12
Nodes (26): ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget, decideStart(), Env, hasNormalBypass(), listPages() (+18 more)

### Community 107 - "orca-reconcile.mts"
Cohesion: 0.10
Nodes (22): isApplied(), WorktreeRef, Ledger, pathAuthorized(), validAuthorizedPaths(), AttemptResult, AttemptState, CHECK_DEFINITIONS (+14 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 111 - "graphify.test.mts"
Cohesion: 0.12
Nodes (17): OpenCode port before the first OpenCode worker, RAW_HOOK_END, RAW_HOOK_START, BASE_GRAPH, cleanTree(), decisionTree(), deps, entry() (+9 more)

### Community 112 - "orca-launch-gate.mts"
Cohesion: 0.08
Nodes (34): BriefResult, buildWorkerEnv(), CONTROL, defaultDeps(), Env, evaluateLaunch(), InstalledAgentsOptions, isWorkerContext() (+26 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.06
Nodes (45): Pitch Compress, DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveRefs(), DeriveResult, dropHubTargets() (+37 more)

### Community 114 - "token-report.test.mts"
Cohesion: 0.13
Nodes (11): Dimensions, Flows, Snapshot, main(), here, Loose, Nested, SnapshotParts (+3 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+3 more)

### Community 116 - "orca-dispatch.mts"
Cohesion: 0.05
Nodes (68): blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport(), defaultDeps(), dispatchIdOf(), DispatchOptions, DispatchOutcome (+60 more)

### Community 117 - "stuck-uphill-detector.mts"
Cohesion: 0.30
Nodes (13): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+5 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "orca-assign.mts"
Cohesion: 0.22
Nodes (15): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+7 more)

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

### Community 125 - "installed-upgrade.test.mts"
Cohesion: 0.17
Nodes (19): SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags, git() (+11 more)

### Community 126 - "/setup — Project Setup & Context Generation"
Cohesion: 0.13
Nodes (15): Check for kickoff recovery first, Check installed context, If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, /setup — Project Setup & Context Generation, Step 0: Detect Existing Setup, Step 1: Scan Project Structure (+7 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.06
Nodes (59): ATTEMPT_PREFIX, authorizedPathsOverlap(), canonical(), ClaimResult, createLedger(), acquireIntegration(), acquireLock(), claim() (+51 more)

### Community 128 - ".project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md"
Cohesion: 0.08
Nodes (23): Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run, Limits (kept), Summary, Fix and rule, Issue: a worker that fails before it is claimed never gains load, so least-load picks it every time, Symptom, How to apply (+15 more)

### Community 129 - "types.mts"
Cohesion: 0.05
Nodes (53): discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs(), select() (+45 more)

### Community 130 - "node.mts"
Cohesion: 0.06
Nodes (24): boundedClose(), cleanupError(), closedChildren, nodeNet, ownedChildren, posixGroupIsRunning(), ProcessGroupInspection, reconcileClosedOwner() (+16 more)

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.11
Nodes (32): asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource, CLI_BY_MANAGER, diffSanity() (+24 more)

### Community 134 - "Source-review supplement: orca-role-pools"
Cohesion: 0.18
Nodes (12): convertV2(), Why, Critique findings, Follow-ups and historical limits, Historical contradictions, Incidents, Knowledge and lessons, No-gos and resolved rabbit holes (+4 more)

### Community 135 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 136 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 137 - ".claude/agents/i18n-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 138 - "harnesses.md"
Cohesion: 0.06
Nodes (33): Alternatives Considered, Consequences, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status, When to Revisit (+25 more)

### Community 139 - "orca-start.test.mts"
Cohesion: 0.11
Nodes (19): RunOptions, capabilityMutant(), base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL, env, example (+11 more)

### Community 140 - "data-file.mts"
Cohesion: 0.13
Nodes (30): What to do, candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult (+22 more)

### Community 141 - "skill-sync.mts"
Cohesion: 0.08
Nodes (29): checkCollisions(), CONFIG_NAMES, { context, digest, json, snapshot, readRegistry, transact, resolveFile }, defaultDeps(), discoverFormatter(), { discoverVendors, adapters }, formatFiles(), FormatResult (+21 more)

### Community 142 - "orca-dispatch.test.mts"
Cohesion: 0.08
Nodes (38): ORCA_TIMEOUT_MARGIN_MS, agentOf(), agentsOf(), assertRequestRefusal(), assigned(), base(), Behaviour, done() (+30 more)

### Community 143 - "Issue: a skill installed in the source checkout ships to every synced project as a broken orphan"
Cohesion: 0.04
Nodes (44): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Issue: a new install kept this bundle's own project description and passed validation, Prevention, Root Cause, Solution (+36 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.07
Nodes (37): OpenCode agent id, request ids and releasing workers, invalidOverrides, boundedInteger(), cli(), Coordinator, errorCode(), hasKeys(), inspectPath() (+29 more)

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

### Community 149 - "makeSync"
Cohesion: 0.18
Nodes (29): argValue(), codeOf(), commandFailure(), main(), makeSync(), applyEntry(), archifyPinStep(), assertNoSymlinkPath() (+21 more)

### Community 150 - "stack.md"
Cohesion: 0.11
Nodes (14): Plan, Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit (+6 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "upgrade.test.mts"
Cohesion: 0.14
Nodes (19): Beyond the core pipeline, The pipeline, assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig() (+11 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "toon-convert.test.mts"
Cohesion: 0.19
Nodes (14): dataEquals(), Conversion, convertOne(), formatMeasure(), main(), measure, deps, project() (+6 more)

### Community 155 - "browser-runtime.test.mts"
Cohesion: 0.11
Nodes (24): Formatting installed content, BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps() (+16 more)

### Community 156 - "connected-memory-consolidation"
Cohesion: 0.07
Nodes (21): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes, 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Incident dispositions (+13 more)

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
Nodes (48): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES (+40 more)

### Community 161 - "skill-vendors.test.mts"
Cohesion: 0.09
Nodes (19): directory(), state(), BUNDLE, captureDeps(), { context, readRegistry }, __dirname, { discoverVendors, externalSkillReport, cursorMirrors }, fixture() (+11 more)

### Community 162 - "token-consumption.ts"
Cohesion: 0.15
Nodes (18): hook(), recordCapture(), recordCompletion(), recordSkillUse(), subscribe(), tokenConsumptionV1(), tokenConsumptionV2(), V1BusEvent (+10 more)

### Community 163 - "add-skill.test.mts"
Cohesion: 0.08
Nodes (30): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, files(), walk(), fixture() (+22 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "Phase 5: Cooldown"
Cohesion: 0.14
Nodes (14): 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order), Adaptive frequency (+6 more)

### Community 167 - "Compaction record: readme-split"
Cohesion: 0.12
Nodes (14): Audit evidence and exclusions, Checker limits and review provenance, Documentation ownership, Source-review supplement: readme-split, Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+6 more)

### Community 168 - "orca-run.mts"
Cohesion: 0.11
Nodes (42): Assignment, dispatchWithRetries(), report(), bad(), checkCatalog(), CliError, collectInput(), Command (+34 more)

### Community 169 - "opencode-service.mts"
Cohesion: 0.13
Nodes (17): Workflow Doctor, commandOf(), defaultDeps(), freeOpencodePort(), FreeOptions, FreeResult, FreeStatus, isServe() (+9 more)

### Community 170 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

### Community 171 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 172 - "orca-reconcile.test.mts"
Cohesion: 0.11
Nodes (15): CheckSpec, CATALOG, complete(), deps, ENV, Fixture, git(), node() (+7 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 176 - "createNodeDeps"
Cohesion: 0.04
Nodes (60): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+52 more)

### Community 177 - "orca-launch-gate.test.mts"
Cohesion: 0.13
Nodes (14): agentProber(), common, EXAMPLE, fixture(), nodeDeps, Obj, ok, prober() (+6 more)

### Community 178 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 179 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 180 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.18
Nodes (11): A1 prerequisite, Historical contradictions, Limits and open items, Measurements, Rollout check, Scope and contract, Shaping origin and part B, Source-review supplement: workflow-usage-capture (+3 more)

### Community 181 - "Steps"
Cohesion: 0.22
Nodes (9): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+1 more)

### Community 182 - ".claude/skills/cooldown/SKILL.md"
Cohesion: 0.11
Nodes (13): Cooldown, Activities (in order), Cooldown, Output, Per-item approval, Transition, When to use, Activities (in order) (+5 more)

### Community 183 - "opencode-plugin.test.mts"
Cohesion: 0.13
Nodes (8): Event, here, PluginRun, pluginUrl, snapshot(), testDeps, ToolHook, nodeFs

### Community 184 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 185 - "workspace-report.test.mts"
Cohesion: 0.16
Nodes (15): base, capture(), git(), gitEnv, gitOk(), localReport(), lstatSync(), marker() (+7 more)

### Community 186 - "orcaMultiAgentEnabled"
Cohesion: 0.23
Nodes (13): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+5 more)

### Community 187 - "migrate.mts"
Cohesion: 0.36
Nodes (11): addMissingHooks(), FILES, groupScripts(), isRecord(), migrateHooks(), migrateInstanceEntries(), REFERENCES, regular() (+3 more)

### Community 188 - "config.test.mts"
Cohesion: 0.15
Nodes (12): errorCodes, MAX_CONFIG_BYTES, BASELINE_TOON, loadAny(), loadText(), memoryDeps(), modelsToon(), PROBE_SCRIPT (+4 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 190 - "Source-review supplement: state-deep-evidence"
Cohesion: 0.12
Nodes (16): Audit and owner decisions, Audit chronology, Build log highlights, Critique rulings, Design decisions, Historical contradictions, Incidents, Knowledge and followups (+8 more)

### Community 191 - "Plan: knowledge-distill"
Cohesion: 0.17
Nodes (12): Exit criteria per scope (machine-checkable), Living-spec deviations log, Parallel dispatch plan, Plan: knowledge-distill, Risks (inherited from pitch rabbit holes), S0, S0 pilot, S1 (+4 more)

### Community 192 - "orca-evidence.test.mts"
Cohesion: 0.18
Nodes (10): copy(), deps, entries, ENTRY, Fixture, git(), POSITIVE, proven() (+2 more)

### Community 193 - "runDirect"
Cohesion: 0.16
Nodes (15): lookupWorker(), runDirect(), The Pattern, orca-auto-start-all-phases leftovers (audit cycles 1-2, 2026-10-08), Deviations, Historical contradictions, Lessons and where they live, No-gos (+7 more)

### Community 194 - "README.md"
Cohesion: 0.19
Nodes (9): Design notes, Managed-write safety and interrupted compaction, How to improve this flow, Set up, Token Consumption, One source, every vendor, What you get, 02-workspace-slim (+1 more)

### Community 195 - "Compaction record: ts-runtime-injection"
Cohesion: 0.25
Nodes (8): Compaction record: ts-runtime-injection, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 196 - "bundle-sync.mts"
Cohesion: 0.11
Nodes (18): BaseLookup, classify(), colors, Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES, Manifest (+10 more)

### Community 197 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.29
Nodes (7): Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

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
Cohesion: 0.27
Nodes (8): auditRequirements(), buildRequirements(), { fs, path }, kickoffHeadings(), kickoffRules(), kickoffSection(), read(), ROOT

### Community 203 - "validate.test.mts"
Cohesion: 0.13
Nodes (15): createValidator(), lex(), MAX_SOURCE_BYTES, scan(), suggestions, base, check(), evasions (+7 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - "Project Kickoff"
Cohesion: 0.18
Nodes (11): Context documents, Definition format, Gate, Interview, Labels, Project Kickoff, Publication and recovery, Rules, decision records, and behavior requirements (+3 more)

### Community 207 - "Optional Orca vendor policy"
Cohesion: 0.12
Nodes (18): prompt(), claude(), Automatic start (every workflow phase), CLI, grader and live-smoke status, Codex startup and coordinator preparation, Contract check, Dispatch core (opt-in, library only), Explicit runtime inspection (+10 more)

### Community 208 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 209 - "workflow-doctor.test.mts"
Cohesion: 0.07
Nodes (31): captureSettings(), ADAPTERS, boundaryFindings(), files, root, SKIP, sources, testDeps (+23 more)

### Community 210 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 212 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 213 - "usableShape"
Cohesion: 0.35
Nodes (13): hasFields(), isCount(), isCountOrNull(), isObject(), isStoredFlow(), isStoredRecord(), isText(), routingResolves() (+5 more)

### Community 214 - "Security review: `workspace-report.mts --local`"
Cohesion: 0.15
Nodes (13): f(), Acknowledged, M1. The Git override is switched off for every child of `graphify-out/cache`, M2. Case aliases that detection misses give a tracked entry the REBUILD label, M3. Nested repositories and submodules count as "proven untracked", Must-fix, Other checks, Probe setup (+5 more)

### Community 215 - "Pitch: knowledge-distill"
Cohesion: 0.15
Nodes (13): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Evaluation (AI-prompt scope), Knowledge consulted, No-gos (this pitch), Pitch: knowledge-distill, Problem, Rabbit holes (+5 more)

### Community 216 - "wxRename"
Cohesion: 0.18
Nodes (12): Naming Convention, ConfigMigration, describe(), safeCode(), errorCode(), oexLock(), tempPath(), wxRename() (+4 more)

### Community 217 - "Pitch Compress"
Cohesion: 0.14
Nodes (14): decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md (+6 more)

### Community 218 - ".claude/skills/ui-design/SKILL.md"
Cohesion: 0.17
Nodes (7): ui-design, Confirmation Gate, Context Budget, Output Format, /ui-design — UI Generation, What's Next, Your Goal

### Community 219 - "05-workspace-recovery/audit.md"
Cohesion: 0.22
Nodes (4): 2026-11-28 audit cycle 1 fixes, 2026-11-28 audit cycle 2, 2026-11-28 S1, Build log: workspace-local-data

### Community 220 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 221 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 222 - "Pitch Compress"
Cohesion: 0.17
Nodes (12): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+4 more)

### Community 223 - "checkAgent"
Cohesion: 0.17
Nodes (15): checkAgent(), escapeRegExp(), extractAgentProfile(), loadModelsBlock(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits (+7 more)

### Community 224 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 225 - "Source-review supplement: vendor-model-toon"
Cohesion: 0.17
Nodes (12): Built, unsupportedVersion(), ConfigModel, ModelEntry, Audit and review chronology, Build incidents, Design decisions, Historical contradictions (+4 more)

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "Issue: Node's strip-only TypeScript mode rejects constructor parameter properties"
Cohesion: 0.17
Nodes (12): Issue: a read-access check only tested that the file existed, Prevention, Root Cause, Solution, Summary, Symptoms, Issue: Node's strip-only TypeScript mode rejects constructor parameter properties, Prevention (+4 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.13
Nodes (15): Token Consumption Collector, partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record, P2a-S3 — Decision `status` / `supersedes` (+7 more)

### Community 229 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.20
Nodes (10): Knowledge Graph, Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes, Responsibilities (+2 more)

### Community 230 - "2. Search by Scope"
Cohesion: 0.18
Nodes (11): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Knowledge (`/search knowledge "query"`) (+3 more)

### Community 232 - "Codex Orca coordinator parity: retained source evidence"
Cohesion: 0.20
Nodes (10): Audit method and attribution, Codex Orca coordinator parity: retained source evidence, Coverage and guard lessons, Findings and dispositions, Historical discrepancies and durable drift, Host and bootstrap limits, Knowledge and followups, Per-review evidence limits (+2 more)

### Community 233 - "transcript-usage.mts"
Cohesion: 0.19
Nodes (15): TranscriptRead, admit(), claudeProjects(), count(), field(), isObject(), MessageUsage, parse() (+7 more)

### Community 234 - "Issue: `dispatchReady: false` from `orca-run status` was read as "Orca cannot launch", so whole phases ran without Orca"
Cohesion: 0.22
Nodes (9): Issue: an idempotent replay path returned a success-shaped outcome without re-checking the gate, Prevention, Root Cause, Summary, Symptoms, Fix / rule, Issue: `dispatchReady: false` from `orca-run status` was read as "Orca cannot launch", so whole phases ran without Orca, Summary (+1 more)

### Community 235 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 237 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 238 - "Shipped: connected-process-graph"
Cohesion: 0.05
Nodes (41): Approval and closure, Approval and closure, Approval and closure, Approval and closure, Approval receipt (p1.approved.toon), Approval receipt (p2a.approved.toon), Approval receipt (p2c.approved.toon), Approval receipt (p2d.approved.toon) (+33 more)

### Community 239 - "Bundle default skills"
Cohesion: 0.25
Nodes (8): Browser runtime, Bundle default skills, Caveman mode, Compress guard, Coverage: every skill and every agent, Existing projects (upgrading from an older bundle version), Token-usage attribution, Verification

### Community 240 - "Source-review supplement: unified-toon-config"
Cohesion: 0.11
Nodes (22): registerCoordinatorValidator(), registerEngineValidator(), registerIntegrationValidator(), Config schema (schemaVersion 2), Decision: TOON subset grammar for `ai-workflow.toon`, Line/column contract, Migration rule, Rejection modes (+14 more)

### Community 241 - "Eval Harness"
Cohesion: 0.18
Nodes (11): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+3 more)

### Community 242 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.04
Nodes (46): Issue: a killed in-place mutation script leaves the source mutated, Prevention, Resolution, Summary, Pattern: shorten instructions behind a frozen baseline; keep rejected candidates and defer a scope rather than tune it, Summary, Evidence, How to apply (+38 more)

### Community 243 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 244 - "facts-project.mts"
Cohesion: 0.10
Nodes (23): Depth, Fact, Facts, INERT, Limits, REPORT_DIRECTORY, Status, STATUSES (+15 more)

### Community 245 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 246 - "workflow-capture.mts"
Cohesion: 0.07
Nodes (44): resolvePhaseContext(), Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent (+36 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (73): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, LedgerV2, AcceptedGap, assertPlainPath(), buildLedger(), checkDestination() (+65 more)

### Community 248 - ".claude/agents/build-error-resolver.md"
Cohesion: 0.07
Nodes (24): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+16 more)

### Community 249 - ".project/knowledge/decisions/effective-sync-bases-and-bounded-font-discovery.md"
Cohesion: 0.05
Nodes (39): Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix (+31 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "knowledge"
Cohesion: 0.11
Nodes (19): What this project uses, knowledge(), outcome(), Step 5b: Build the Knowledge Graph, What this project uses, Step 5b: Build the Knowledge Graph, P2a-S4 — Outcome-record template + lint, 1. Is the "disconnected files" problem real? (+11 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "2. Search by Scope"
Cohesion: 0.18
Nodes (11): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Knowledge (`/search knowledge "query"`) (+3 more)

### Community 254 - "parseData"
Cohesion: 0.28
Nodes (7): dataErrorCodes, MAX_DATA_DEPTH, parseData(), splitLines(), Box, refusedCode(), roundTrip()

### Community 255 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.10
Nodes (20): Consequences, Decision, Decision: how `/pitch-compress` decides a deletion is safe, References, Summary, Issue: a live evidence consumer outlived its retired pitch path, Prevention, Resolution (+12 more)

### Community 256 - "Pitch compaction"
Cohesion: 0.09
Nodes (19): Answers, Independent check: **not passed**, Deletion gate, Evidence retention, Group coverage, Individual judgment, Inventory and records, Live evidence repair (+11 more)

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
Cohesion: 0.11
Nodes (19): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, 04-greenfield-kickoff — shipped 2026-11-28, archify-replaces-state — shipped 2026-11-23, connected-memory-consolidation — shipped 2026-10-23, Done Work, fix-bun-project-preload — shipped 2026-11-27 (+11 more)

### Community 262 - "re-shape-retrieval.md"
Cohesion: 0.14
Nodes (9): Cross-pitch projection: 03-knowledge-distill re-shape-retrieval, Selective routing eval critique, Skeptic critique of selective source loading, Hill chart for selective source loading, Knowledge distill parked, Automated selective loading pilot, Scope of the result, What ran (+1 more)

### Community 263 - ".project/status.md"
Cohesion: 0.07
Nodes (20): checkpoint, switch, /checkpoint — Save Pitch Progress, Steps, Parallel pitches, Steps, /switch — Switch Pitches, /checkpoint — Save Pitch Progress (+12 more)

### Community 264 - "Implementation plan for selective source loading"
Cohesion: 0.29
Nodes (7): Approval, Blast radius, Command and data contract, Exit criteria, Implementation plan for selective source loading, Risks, Scope

### Community 266 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 267 - "workflow-doctor.mts"
Cohesion: 0.33
Nodes (6): isBundleSetup(), hasRawHook(), hooksDir(), SNAPSHOT_PATH, inspectWorkflowEnv(), checkGraphHooks()

### Community 268 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 269 - "flow-render.mts"
Cohesion: 0.09
Nodes (34): FLOW_LIMITS, TokenCell, Cellish, checked(), esc(), FILE_NAMES, flatten(), GENERATOR (+26 more)

### Community 270 - "Phase 2: Build"
Cohesion: 0.13
Nodes (15): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, Output, Parallel subagents, Per-scope inner loop (+7 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.10
Nodes (19): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+11 more)

### Community 273 - "Pitch: connected-memory-consolidation"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Solution sketch (breadboard)

### Community 274 - "/search — Search Project Knowledge"
Cohesion: 0.22
Nodes (9): Date filter (`since:`), Decision filter (`decision:`), Error filter (`error:`), Important Rules, /search — Search Project Knowledge, Search Tips, Special Filters, Usage Patterns (+1 more)

### Community 275 - "/search — Search Project Knowledge"
Cohesion: 0.14
Nodes (10): search, Date filter (`since:`), Decision filter (`decision:`), Error filter (`error:`), Important Rules, /search — Search Project Knowledge, Search Tips, Special Filters (+2 more)

### Community 276 - "Code review: workspace-report `--local` view"
Cohesion: 0.29
Nodes (7): Code review: workspace-report `--local` view, Evidence, Findings, Other checks, Review summary, Root cause, What I tried that did not work

### Community 278 - "Internationalization (i18n) Rules"
Cohesion: 0.20
Nodes (10): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+2 more)

### Community 279 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 280 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 281 - "Source-review supplement: fix-orca-dispatch-resume-gate"
Cohesion: 0.20
Nodes (10): Audit history, Contract and later drift, Historical contradictions, Incidents and lessons, Limits and open items, Root cause and fix, Source-review supplement: fix-orca-dispatch-resume-gate, Standing constraints (+2 more)

### Community 282 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 283 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 284 - "Portable skill defaults: retained design and verification"
Cohesion: 0.20
Nodes (10): Audit findings and closure, Binding drift review, D1 mode and catalog behavior, D2 attribution and compression guard, D3 browser readiness, Grounding decisions, Knowledge release and downstream limits, Portable skill defaults: retained design and verification (+2 more)

### Community 285 - "Distillation retry using question-specific excerpts"
Cohesion: 0.25
Nodes (8): 1. compact a finished pitch and delete its files safely, 2. ledger coverage cap too many files in a pitch folder, 3. retiring a pitch directory that tests still read, Distillation retry using question-specific excerpts, Independent check status, Packets, Result, Revised pilot boundary

### Community 286 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 287 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 288 - "Source-review supplement: orca-engines-range"
Cohesion: 0.29
Nodes (7): Followups, Historical verification, Limits and no-gos, Problem and design, Scopes and behavior, Source-review supplement: orca-engines-range, Upgrade note

### Community 289 - ".claude/skills/ship-pitch/SKILL.md"
Cohesion: 0.11
Nodes (15): Ship pitch, Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use (+7 more)

### Community 290 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 291 - "Instance-managed skills"
Cohesion: 0.25
Nodes (8): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages, Verification

### Community 292 - "Findings"
Cohesion: 0.18
Nodes (11): 1. `ai-framework/scripts/workspace-report.mts:176` — rebuild note matches by prefix, not by exact path, 2. `ai-framework/scripts/workspace-report.test.mts:505` — the only test covering five contract rules is red, so five rules have no guard, 3. `ai-framework/scripts/workspace-report.mts:241` — an empty `.opencode` group would be listed; no test covers it, 4. `ai-framework/scripts/workspace-report.test.mts:544` — the "unknown Git tracking" test cannot fail for the reason it names, 5. `ai-framework/scripts/workspace-report.test.mts:570` — the "sanitises names" case does not exercise the local sanitizer, 6. `ai-framework/docs/what-you-get.md:28` — the doc lists five folders, the report lists six, 7. `ai-framework/docs/what-you-get.md:32` — "Notes come from folder names and metadata, not file contents", acknowledged (+3 more)

### Community 293 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 296 - "Project Kickoff"
Cohesion: 0.17
Nodes (11): Context documents, Definition format, Gate, Interview, Labels, Project Kickoff, Publication and recovery, Rules, decision records, and behavior requirements (+3 more)

### Community 297 - "Source-review supplement: ts-runtime-injection"
Cohesion: 0.33
Nodes (6): Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 299 - "Phase 1: Plan"
Cohesion: 0.13
Nodes (15): 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order), Adaptive plan size (+7 more)

### Community 304 - "token-consumption.test.mts"
Cohesion: 0.07
Nodes (29): CollectorInput, CompletionRecord, Routing, SNAPSHOT_REVISION, BLOCKS, Claude, CLI, COLLECTOR (+21 more)

### Community 305 - "Setup Validator"
Cohesion: 0.40
Nodes (5): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks

### Community 306 - ".claude/skills/critique/SKILL.md"
Cohesion: 0.06
Nodes (28): Critique, Shape, Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use (+20 more)

### Community 307 - "consolidation"
Cohesion: 0.10
Nodes (21): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), Bundle Sync, Next steps (what a sync cannot do for the project) (+13 more)

### Community 308 - "Re-shape knowledge distill around selective source loading"
Cohesion: 0.15
Nodes (13): Bet decision, Boundaries, Critique findings, Critique round 2 (2026-11-27, Orca), Initial evidence, Knowledge consulted, No-gos (this pitch), Problem (+5 more)

### Community 309 - "withPlugin"
Cohesion: 0.33
Nodes (4): snapshotOf(), V1Hooks, V1Plugin, withPlugin()

### Community 310 - "Cross-pitch conflict check: 05-workspace-recovery"
Cohesion: 0.18
Nodes (11): A1. Acknowledged: pitch 07 shares the skill-packages subject, A2. Acknowledged: pitch 06 would deliver this change to other projects, A3. Acknowledged: the graph-query fix is related to the rebuild note, Classification, Cross-pitch conflict check: 05-workspace-recovery, Evidence, Files in `change.diff`, Findings (+3 more)

### Community 312 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 313 - "Step 2: Generate Documents"
Cohesion: 0.33
Nodes (6): `AGENTS.md` project specifics (project root), `CLAUDE.md` (required project root mirror), `.project/context/architecture.md`, `.project/context/product.md`, `.project/context/stack.md`, Step 2: Generate Documents

### Community 316 - "Issue: Matching entities by a bare `${id}-` prefix lets one entity resolve to another's"
Cohesion: 0.12
Nodes (15): Issue: Matching entities by a bare `${id}-` prefix lets one entity resolve to another's, Prevention, Related, Root Cause, Solution, Summary, Symptoms, Audit failures, fixes and confidence (+7 more)

### Community 317 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 318 - ".claude/agents/architect.md"
Cohesion: 0.13
Nodes (12): Architecture Decision Records (ADRs), Current Architecture, Functional Requirements, Key Design Decisions, Non-Functional Requirements, Operations, Project-Specific Architecture (Example), Red Flags (+4 more)

### Community 319 - ".claude/agents/code-reviewer.md"
Cohesion: 0.12
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 320 - "Step 2: Generate Documents"
Cohesion: 0.33
Nodes (6): `AGENTS.md` project specifics (project root), `CLAUDE.md` (required project root mirror), `.project/context/architecture.md`, `.project/context/product.md`, `.project/context/stack.md`, Step 2: Generate Documents

### Community 321 - "Source-review supplement: orca-vendor-foundation"
Cohesion: 0.33
Nodes (6): Open items, Pinned runtime contract, Review and release provenance, Scope and policy contract, Source-review supplement: orca-vendor-foundation, Verification and mutation evidence

### Community 323 - "Security re-check: `workspace-report.mts --local`"
Cohesion: 0.17
Nodes (11): localNote(), "Can be made again" and permission to delete, Not verified, Section 9, item by item, Security re-check: `workspace-report.mts --local`, Test run, What I tried that did not work, S1. Cut or unreadable listed folders disappear from the local view (+3 more)

### Community 324 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 325 - "Architectural Principles"
Cohesion: 0.33
Nodes (6): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles

### Community 327 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 329 - "Audit: workspace-local-data"
Cohesion: 0.22
Nodes (9): Audit: workspace-local-data, Code reviewer, Constraint, Cross-pitch conflict checker, Final evidence, Findings, Security re-check (cycle 2, the cap), Security reviewer (+1 more)

### Community 330 - "standalone"
Cohesion: 0.25
Nodes (8): standalone(), Process relations in the graph, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives, P1-S4 — Graphify integration, 6. Acceptance scenarios

### Community 332 - ".claude/skills/project-kickoff/SKILL.md"
Cohesion: 0.07
Nodes (21): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records, Core Capabilities (+13 more)

### Community 333 - "Knowledge Index"
Cohesion: 0.33
Nodes (6): Decisions (31 entries, 31 accepted, 0 superseded, 0 deprecated), Entities (2 entries), Issues (75 entries), Knowledge Index, Patterns (65 entries), Traversal

### Community 334 - "Plan: {slug}"
Cohesion: 0.22
Nodes (8): Exit criteria per scope (machine-checkable, ≥1 per scope), Living-spec deviations log, Parallel dispatch plan, Plan: {slug}, Risks (inherited from pitch rabbit holes), S1 — {name}, Scopes, Wireframes (UI scopes only, light)

### Community 335 - "Gate-question comparison"
Cohesion: 0.33
Nodes (5): Gate-question comparison, Limits, Method, Reading, Result

### Community 338 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.04
Nodes (57): Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives, Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23) (+49 more)

### Community 339 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 340 - "planted-entry.md"
Cohesion: 0.18
Nodes (8): Batch, Context, Pattern, Pattern: when a person must judge each file, give each file its own ledger entry, Independent check of the excerpt retry, Load and remaining evidence, Results, Revised excerpt text

### Community 343 - ".project/knowledge/decisions/legacy-upgrade-drift-acceptance-binds-both-versions.md"
Cohesion: 0.40
Nodes (4): Consequences, Context, Decision, Decision: accept reviewed destination drift by binding both versions

### Community 344 - ".project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md"
Cohesion: 0.40
Nodes (4): Issue: lint-clean outcome records did not prove navigable retained content, Observation, Prevention, Resolution

### Community 345 - "Plan"
Cohesion: 0.22
Nodes (8): Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit, When to use

### Community 346 - "Testing"
Cohesion: 0.40
Nodes (5): Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options, Testing, Why some tests stay slow

### Community 347 - ".project/knowledge/issues/verified-cache-review-does-not-authorize-archive-search.md"
Cohesion: 0.40
Nodes (4): Containment, Issue: broad review search crossed a per-slug archive authorization boundary, Observation and uncertainty, Prevention

### Community 349 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 351 - "Source-review supplement: workflow-usage-metrics"
Cohesion: 0.33
Nodes (6): Audit triage and provenance, Contract limits (historical), Historical counts, Limitations, Scope and revision, Source-review supplement: workflow-usage-metrics

### Community 359 - "Pitch: workspace-local-data (folder: workspace-recovery)"
Cohesion: 0.07
Nodes (24): Hill chart: workspace-local-data, Hill positions reference, Positions, Bet decision, Earlier draft (not pursued), Findings to start from (critique of 2026-11-25, `../02-workspace-slim/critique/`), Knowledge consulted, No-gos (carried) (+16 more)

### Community 361 - "Hill chart: knowledge-distill"
Cohesion: 0.40
Nodes (4): Hill chart: knowledge-distill, Hill positions reference, Positions, Stuck-uphill watch

### Community 363 - "Test-coverage review — `--local` view for `workspace-report.mts`"
Cohesion: 0.29
Nodes (6): Coverage table — every contract rule and its guard, Exit criteria from the contract — status, Method, Recommended order, Test-coverage review — `--local` view for `workspace-report.mts`, What I tried that did not work

### Community 364 - "Portable AI Development Workflow"
Cohesion: 0.29
Nodes (7): Checking a project without running its code, Choose the script runtime, Concepts (read this first), Documentation, Orca mode (multi-agent), Portable AI Development Workflow, Set up

### Community 367 - "Source-review supplement: orca-vendor-orchestration"
Cohesion: 0.40
Nodes (5): Closure and provenance, Configuration and coordination boundaries, Historical feasibility, Source-review supplement: orca-vendor-orchestration, Validation boundaries

### Community 370 - "Architectural Principles"
Cohesion: 0.33
Nodes (6): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles

### Community 371 - "legacy-upgrades/opencode-handoff.md"
Cohesion: 0.40
Nodes (3): Scope and evidence limits, Source-review supplement: opencode-handoff, opencode-handoff

### Community 373 - "Changelog"
Cohesion: 0.07
Nodes (27): [1.1.0] - 2026-09-23, [2.13.0] - 2026-10-08, [2.14.0] - 2026-10-08, [2.17.0] - 2026-10-08, [2.19.0] - 2026-10-08, [2.22.2] - 2026-10-09, [2.2.0] - 2026-09-23, [2.44.0] - 2026-10-22 (+19 more)

### Community 376 - "Pitch: archify-local-library"
Cohesion: 0.25
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: archify-local-library, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 377 - "Workflow usage metrics"
Cohesion: 0.29
Nodes (7): Bounds and failures, Hook-to-event mapping (planned), Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics

### Community 378 - "checkProjectScaffold"
Cohesion: 0.60
Nodes (5): checkProjectScaffold(), copyMissing(), isSafeProjectPath(), statOrNull(), templatePaths()

### Community 381 - "Architecture Review Process"
Cohesion: 0.40
Nodes (5): 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal, 4. Trade-Off Analysis, Architecture Review Process

### Community 382 - ".claude/skills/shape-lite/SKILL.md"
Cohesion: 0.07
Nodes (21): shape-lite, Constraints, Inputs (provided by dispatcher), Output structure, Process, Arguments, Guardrails, Shape Lite (+13 more)

### Community 386 - "Common Patterns"
Cohesion: 0.50
Nodes (4): Backend Patterns, Common Patterns, Data Patterns, Frontend Patterns

### Community 392 - "Workflow Doctor"
Cohesion: 0.67
Nodes (3): Bundle-only checks, Project-owned model routing, Workflow Doctor

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 452 - "Rule: workflow-only data that agents load starts as TOON"
Cohesion: 0.50
Nodes (4): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold)

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 501 - "RuntimeDeps"
Cohesion: 0.06
Nodes (50): Existing, Chain, Prior, AdmittedEntry, AdmittedWorker, applyAdmitted(), ApplyOptions, ApplyResult (+42 more)

### Community 514 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.20
Nodes (10): slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Live harness and matrix, Scope and contract, Source-review supplement: state-ai-authoring (+2 more)

## Knowledge Gaps
- **3968 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+3963 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4364 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **123 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `skill-registry.mts`, `Source-review supplement: state-ai-authoring`, `Followups`, `token-consumption.mts`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `index.md`, `review-bench.mts`, `graphify.mts`, `project-state.mts`, `config-migrate.mts`, `workspace-report.mts`, `orca-diff-admit.test.mts`, `review-bench.test.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `workflow-metrics-state.mts`, `orca-preflight.mts`, `skill-compress-guard.test.mts`, `NODE_FLAGS`, `runtime.test.mts`, `skill-defaults.mts`, `workflow-metrics-state.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `flow-report.mts`, `skill-source.mts`, `legacy-upgrade.mts`, `config-migrate.test.mts`, `orca-run.test.mts`, `graphify-relations.mts`, `facts-project.test.mts`, `test-helpers.mts`, `add-skill.mts`, `flow-report.test.mts`, `setup-validator.mts`, `config.mts`, `orca-start.mts`, `orca-reconcile.mts`, `graphify.test.mts`, `orca-launch-gate.mts`, `outcome-record.mts`, `orca-dispatch.mts`, `stuck-uphill-detector.mts`, `orca-ledger.mts`, `types.mts`, `node.mts`, `pre-ship-verify.mts`, `orca-start.test.mts`, `data-file.mts`, `skill-sync.mts`, `orca-dispatch.test.mts`, `orca-policy.mts`, `toon-convert.test.mts`, `browser-runtime.test.mts`, `consolidation-migrate.mts`, `skill-vendors.test.mts`, `add-skill.test.mts`, `orca-run.mts`, `opencode-service.mts`, `createNodeDeps`, `orca-launch-gate.test.mts`, `workspace-report.test.mts`, `orcaMultiAgentEnabled`, `migrate.mts`, `config.test.mts`, `orca-evidence.test.mts`, `Compaction record: ts-runtime-injection`, `bundle-sync.mts`, `validate.test.mts`, `orca-apply.test.mts`, `workflow-doctor.test.mts`, `Entity: Graphify (knowledge-graph front end)`, `transcript-usage.mts`, `facts-project.mts`, `workflow-capture.mts`, `pitch-compress.mts`, `Implementation plan for selective source loading`, `workflow-doctor.mts`, `Codex handoff — start here`, `token-consumption.test.mts`?**
  _High betweenness centrality (0.151) - this node is a cross-community bridge._
- **Are the 10 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 10 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _3968 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skill-registry.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.061507936507936505 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `[2.0.1] - 2026-09-23`, `[2.19.1] - 2026-10-08`, `index.md`, `[2.21.0] - 2026-10-09`, `[2.30.0] - 2026-10-17`, `[2.45.0] - 2026-10-22`, `[2.62.0] - 2026-11-28`, `[2.12.0] - 2026-10-08`, `[2.50.1] - 2026-10-23`, `[2.35.0] - 2026-10-20`, `[2.51.0] - 2026-11-23`, `[2.31.8] - 2026-10-19`, `[2.34.0] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.22.3] - 2026-10-09`, `[2.55.0] - 2026-11-25`, `[2.8.4] - 2026-09-26`, `[2.31.5] - 2026-10-18`, `[1.2.1] - 2026-09-23`, `[2.37.0] - 2026-10-20`, `[2.58.1] - 2026-11-26`, `[2.53.0] - 2026-11-24`, `[2.16.0] - 2026-10-08`, `[2.16.2] - 2026-10-08`, `[2.22.0] - 2026-10-09`, `[2.1.0] - 2026-09-23`, `[2.50.2] - 2026-11-23`, `[2.31.3] - 2026-10-18`, `[2.8.2] - 2026-09-26`, `[2.30.1] - 2026-10-17`, `[1.0.0] - 2026-09-23`, `[2.11.0] - 2026-10-08`, `[2.11.1] - 2026-10-08`, `[2.15.1] - 2026-10-08`, `[2.22.1] - 2026-10-09`, `[2.31.2] - 2026-10-18`, `[2.39.0] - 2026-10-21`, `[2.31.0] - 2026-10-17`, `[2.18.0] - 2026-10-08`, `[2.48.1] - 2026-10-22`, `[2.42.0] - 2026-10-22`, `[2.32.1] - 2026-10-19`, `[2.49.0] - 2026-10-23`, `[2.5.0] - 2026-09-25`, `[1.2.0] - 2026-09-23`, `[2.8.3] - 2026-09-26`, `[2.18.1] - 2026-10-08`, `[2.25.0] - 2026-10-16`, `[2.7.0] - 2026-09-25`, `[2.26.0] - 2026-10-16`, `[2.35.1] - 2026-10-20`, `[2.43.1] - 2026-10-22`, `[2.31.6] - 2026-10-19`, `[2.37.1] - 2026-10-20`, `[2.20.1] - 2026-10-08`, `[2.9.1] - 2026-10-07`, `[2.31.1] - 2026-10-18`, `[2.27.0] - 2026-10-16`, `[2.36.0] - 2026-10-20`, `[2.3.0] - 2026-09-24`, `[2.56.0] - 2026-11-25`, `[2.31.7] - 2026-10-19`, `[2.43.0] - 2026-10-22`, `[2.0.0] - 2026-09-23`, `[2.52.0] - 2026-11-23`, `[2.45.1] - 2026-10-22`, `[2.50.3] - 2026-11-23`, `[2.58.0] - 2026-11-26`, `[2.57.0] - 2026-11-25`, `[2.59.0] - 2026-11-26`, `[2.59.1] - 2026-11-26`, `[2.8.1] - 2026-09-25`, `[2.31.4] - 2026-10-18`, `[2.40.0] - 2026-10-21`, `[2.4.0] - 2026-09-25`, `[2.54.0] - 2026-11-24`, `[2.15.0] - 2026-10-08`, `[2.16.1] - 2026-10-08`, `[2.61.0] - 2026-11-28`, `[2.24.0] - 2026-10-16`, `[1.1.1] - 2026-09-23`, `[2.47.0] - 2026-10-22`, `[2.6.0] - 2026-09-25`, `[2.50.0] - 2026-10-23`, `[2.10.0] - 2026-10-07`, `[2.14.1] - 2026-10-08`, `[2.20.0] - 2026-10-08`, `[2.28.0] - 2026-10-16`, `[2.29.0] - 2026-10-17`, `[2.22.4] - 2026-10-09`, `[2.22.5] - 2026-10-09`, `[2.23.0] - 2026-10-16`, `[2.38.0] - 2026-10-21`, `[2.33.0] - 2026-10-19`, `[2.41.0] - 2026-10-22`, `[2.48.0] - 2026-10-22`, `[2.59.2] - 2026-11-26`, `[2.52.1] - 2026-11-24`, `[2.59.3] - 2026-11-27`, `[2.60.0] - 2026-11-27`, `[2.64.0] - 2026-11-28`, `[2.9.0] - 2026-10-07`, `[2.32.0] - 2026-10-19`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `createNodeDeps()` (e.g. with `readStdin()` and `Build decisions and deviations`) actually correct?**
  _`createNodeDeps()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `_followups.md` be split into smaller, more focused modules?**
  _Cohesion score 0.03901319563970167 - nodes in this community are weakly interconnected._