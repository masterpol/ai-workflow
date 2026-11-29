# Graph Report - ai-workflow-portable  (2026-11-28)

## Corpus Check
- 826 files · ~868,070 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 8282 nodes · 15810 edges · 474 communities (346 shown, 128 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 808 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `662341cc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- skill-registry.mts
- _followups.md
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- pitch-archive.test.mts
- token-report.mts
- Followups
- toon-data.mts
- token-consumption.mts
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- facts-sql.test.mts
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- .project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md
- Nielsen's 10 Usability Heuristics for Evaluation
- Component Architecture Patterns
- semver-range.mts
- Context Management
- Coding Standards
- index.md
- .cursor/agents/architect.md
- State multipage report: retained source detail
- review-bench.mts
- Check questions (frozen before any compact text existed)
- Source-review supplement: path-safety-hardening
- graphify.mts
- project-state.mts
- Eval Harness Skill
- Eval Harness Skill
- config-migrate.mts
- orca-vendors.md
- workspace-report.mts
- Observability Rules
- Performance Rules
- orca-diff-admit.test.mts
- spawnSync
- CI/CD & Deployment Rules
- Pattern: Resolve the real path before matching it against a protected-directory list
- orca-diff-admit.mts
- orca-contract.mts
- Testing Rules
- facts-sql.mts
- Issue: making a shared reader treat a symlink as "absent" turned its writer into a data-destroyer
- /setup — Project Setup & Context Generation
- workflow-metrics-state.mts
- orca-preflight.mts
- .project/knowledge/decisions/archify-renders-the-state-report.md
- Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit
- changelog.test.mts
- setup-validator.test.mts
- skill-defaults.test.mts
- workflow-metrics-state.test.mts
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- .project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md
- orca-eval-grader.mts
- flow-report.mts
- Architectural Principles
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
- Pattern: a generated-report writer owns only what carries its marker
- /sync — Sync Tasks with Notion
- Security Reviewer
- OpenCode + Orca Handoff
- test-helpers.mts
- .claude/skills/add-skill/SKILL.md
- facts-gather.test.mts
- validUsage
- State
- AI Tool Use Constraints & Enforcement
- Audit reviews: connected-memory-consolidation
- createFactsGather
- toon-machine-data
- add-skill.mts
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- flow-report.test.mts
- PitchCompressApi
- setup-validator.mts
- bundle-sync.test.mts
- README.md
- ownedPaths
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
- .project/knowledge/decisions/kickoff-recovery-is-offered-only-for-missing-files-before-code-or-shaping.md
- orca-launch-gate.mts
- outcome-record.mts
- token-report.test.mts
- Harness Integration Guide
- orca-dispatch.mts
- RuntimeDeps
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- .project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md
- AGENTS.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- Issue: a skill installed in the source checkout ships to every synced project as a broken orphan
- /setup — Project Setup & Context Generation
- orca-ledger.mts
- harnesses.md
- types.mts
- node.mts
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- Result: does a default knowledge search miss notes that matter?
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- Build Error Resolver
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- orca-start.test.mts
- data-file.mts
- skill-sync.mts
- orca-dispatch.test.mts
- .claude/skills/ship-pitch/SKILL.md
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- makeSync
- Plan: knowledge-query-recall (study)
- Entity: Name
- upgrade.test.mts
- Compaction record: independent-rereview-catch-up
- toon-convert.test.mts
- Decision: how `/pitch-compress` decides a deletion is safe
- connected-memory-consolidation
- .claude/skills/dependency-security/SKILL.md
- Bug: [Short Description]
- createProjectFacts
- consolidation-migrate.mts
- Pitch: knowledge-query-recall (study: does the search still hide notes that matter?)
- token-consumption.ts
- skill-sync.test.mts
- Issue: Title
- Pattern: Title
- Phase 5: Cooldown
- Compaction record: readme-split
- orca-run.mts
- workflow-doctor.test.mts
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
- skill-vendors.test.mts
- .claude/agents/skeptic.md
- workspace-report.test.mts
- orcaMultiAgentEnabled
- migrate.mts
- Shipped: knowledge-query-recall (study)
- Security Reviewer
- Source-review supplement: state-deep-evidence
- Plan: knowledge-distill
- browser-runtime.test.mts
- runDirect
- .project/knowledge/decisions/workspace-report-reads-and-never-acts.md
- .claude/skills/checkpoint/SKILL.md
- bundle-sync.mts
- Source-review supplement: fix-instruction-conflicts
- Decision Title
- Activities (in order)
- Steps
- Lossless projection in replace-style upserts
- workflow-contracts.test.mts
- validate.test.mts
- orca-apply.test.mts
- recordEvent
- Earlier proposal: a ranker change (not pursued)
- Portable AI Development Workflow
- .claude/agents/eval-runner.md
- runtime.test.mts
- PitchArchiveApi
- [2.12.0] - 2026-10-08
- .claude/agents/eval-regression-projector.md
- readSnapshot
- Security review: `workspace-report.mts --local`
- Pitch: knowledge-distill
- 08-knowledge-query-recall/SHIPPED.md
- Pitch Compress
- installed-upgrade.test.mts
- 05-workspace-recovery/audit.md
- .claude/skills/changelog/SKILL.md
- Source-review supplement: token-time-report
- Pitch Compress
- Source-review supplement: agent-model-sweep
- Compaction record: orca-vendor-reconcile-integration
- Source-review supplement: vendor-model-toon
- .claude/agents/cross-pitch-projector.md
- Source-review supplement: state-report-redesign
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- Entity: Graphify (knowledge-graph front end)
- fail
- .claude/skills/eval-harness/SKILL.md
- Codex Orca coordinator parity: retained source evidence
- transcript-usage.mts
- Status
- .claude/skills/workflow-doctor/SKILL.md
- [2.50.1] - 2026-10-23
- Shape
- Shipped: connected-process-graph
- consolidation
- loadConfig
- skill-vendors.mts
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- .project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md
- facts-project.mts
- Compaction record: orca-vendor-reconcile
- workflow-capture.mts
- pitch-compress.mts
- Build Error Resolver
- Compaction record: bundle-sync-marker-fix
- AI-Assisted Development Workflow
- 4. Design recommendations
- Runs
- .claude/skills/bundle-sync/SKILL.md
- Shape
- pilot/result.md
- Pitch compaction
- Phase 4: Ship
- Metrics report dimensions: retained source detail
- Project state report: retained source detail
- AGENTS.md
- Done Work
- re-shape-retrieval.md
- .claude/skills/switch/SKILL.md
- Implementation plan for selective source loading
- project/records/shipped/_template.md
- Eval Workflow
- Issue: Matching entities by a bare `${id}-` prefix lets one entity resolve to another's
- Eval Workflow
- flow-render.mts
- Phase 2: Build
- 03-knowledge-distill/deviations.md
- SETUP — Portable AI Development Workflow
- knowledge
- /search — Search Project Knowledge
- Optional Orca vendor policy
- Source-review supplement: instruction-compression
- author-notes.md
- Internationalization (i18n) Rules
- Grader Types
- Integration Patterns
- Source-review supplement: fix-orca-dispatch-resume-gate
- Grader Types
- Integration Patterns
- Portable skill defaults: retained design and verification
- Distillation retry using question-specific excerpts
- Source-review supplement: orca-role-pools
- Source-review supplement: runner-aware-runtime-boundary-validator
- skill-compress-guard.test.mts
- add-skill.test.mts
- Critique
- .claude/agents/test-coverage-checker.md
- Test-coverage review — `--local` view for `workspace-report.mts`
- .claude/skills/pitch-compress/SKILL.md
- [2.35.0] - 2026-10-20
- Pitch: workspace-local-data (folder: workspace-recovery)
- Project Kickoff
- Appetite audit — Knowledge query recall
- Pitch: workflow-v3-rollout
- Phase 1: Plan
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- token-consumption.test.mts
- Pre-bet eval critique — knowledge-query-recall
- Critique
- docs-links.mts
- study.py
- skills.md
- Cross-pitch conflict check: 05-workspace-recovery
- [2.51.0] - 2026-11-23
- .claude/agents/knowledge-historian.md
- Automated selective loading pilot
- [2.31.8] - 2026-10-19
- [2.34.0] - 2026-10-19
- Cross-pitch projection for pitch 08
- isSupportedVersion
- Knowledge historian critique
- entry-import.mts
- Build log: knowledge-query-recall (study)
- .project/knowledge/decisions/legacy-upgrade-drift-acceptance-binds-both-versions.md
- [2.8.6] - 2026-09-28
- Security re-check: `workspace-report.mts --local`
- .cursor/agents/code-reviewer.md
- 08-knowledge-query-recall/critique/skeptic.md
- [2.22.3] - 2026-10-09
- Rollout readiness: workflow-v3-rollout
- 08-knowledge-query-recall/deviations.md
- .file
- standalone
- .project/context/README.md
- Pitch: {slug}
- Source-review supplement: test-execution-performance
- .claude/skills/critique/SKILL.md
- Gate-question comparison
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Pattern: retry a launch only on positive proof that the failure left nothing behind
- .claude/skills/setup-validator/SKILL.md
- planted-entry.md
- [2.55.0] - 2026-11-25
- [2.8.4] - 2026-09-26
- Codex handoff — start here
- .project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md
- validateReport
- Status
- Architecture Context
- [2.31.5] - 2026-10-18
- Pattern: Warn text patches need their own test assertion
- [1.2.1] - 2026-09-23
- Shipped: workspace-local-data (folder: workspace-recovery)
- Compaction record: ts-runtime-injection
- skillDirOfPhase
- Review Checklist
- [2.37.0] - 2026-10-20
- Shape Lite
- Portable skill installation: retained source history
- Plan: workspace-local-data
- [2.58.1] - 2026-11-26
- Hill chart: knowledge-distill
- [2.53.0] - 2026-11-24
- Source-review supplement: toon-machine-data
- Shape Lite
- 08-knowledge-query-recall/hill.md
- [2.16.0] - 2026-10-08
- Source-review supplement: shape-lite
- Source-review supplement: ts-runtime-injection
- Setup Validator
- Testing
- /fix — Bug-Fix Entry
- [2.16.2] - 2026-10-08
- Changelog
- fix-graph-query-hides-knowledge (bug-fix)
- [2.22.0] - 2026-10-09
- .project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md
- Workflow usage metrics
- Ship knowledge extraction and incident triage
- [2.1.0] - 2026-09-23
- [2.50.2] - 2026-11-23
- Shipped: connected-memory-consolidation
- .claude/agents/appetite-auditor.md
- Source-review supplement: orca-vendor-orchestration
- [2.31.3] - 2026-10-18
- [2.8.2] - 2026-09-26
- [2.30.1] - 2026-10-17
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
- orca-apply.mts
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
5. `Followups` - 89 edges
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

## Communities (474 total, 128 thin omitted)

### Community 0 - "skill-registry.mts"
Cohesion: 0.09
Nodes (33): acquire(), cleanup(), codeOf(), Created, defaultDeps(), fromBase64(), Journal, json() (+25 more)

### Community 1 - "_followups.md"
Cohesion: 0.03
Nodes (52): shape-lite, State, Reports, Structure, Consequences, Decision, Decision: how `/state` builds its snapshot and themed HTML report, Independent re-review (`independent-rereview-catch-up`, S3, 2026-09-27) (+44 more)

### Community 2 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.06
Nodes (37): Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Consequences, Context, Decision (+29 more)

### Community 3 - "pitch-archive.test.mts"
Cohesion: 0.26
Nodes (14): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), killMidTransaction(), placeLedger() (+6 more)

### Community 4 - "token-report.mts"
Cohesion: 0.08
Nodes (60): AVAILABILITY, basisText(), change(), cleanDimension(), CleanFlowPhase, CleanFlowPitch, CleanFlows, CleanRecord (+52 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (69): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commit-ledger writes through a symlinked .project/compaction, commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session (+61 more)

### Community 6 - "toon-data.mts"
Cohesion: 0.15
Nodes (24): DATA_GRAMMAR_VERSION, DATA_HEADER, dataEquals(), dataErrorCodes, DataProblem, encodeArray(), encodeData(), encodeObject() (+16 more)

### Community 7 - "token-consumption.mts"
Cohesion: 0.07
Nodes (51): activeContext, ByVendor, codeOf(), contextLive(), DIMENSION_ROW_FIELDS, DimensionField, DimensionName, DirectoryIdentity (+43 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.07
Nodes (56): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf() (+48 more)

### Community 10 - "main"
Cohesion: 0.14
Nodes (51): isBundleSetup(), hasRawHook(), hooksDir(), checkUsedAgainstSnapshot(), readSnapshotFile(), inspectWorkflowEnv(), validateRuntimeImports(), main() (+43 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.09
Nodes (40): main(), allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, createReports() (+32 more)

### Community 12 - "facts-sql.test.mts"
Cohesion: 0.12
Nodes (11): BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel(), SQLITE_0 (+3 more)

### Community 13 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.06
Nodes (37): Consequences, Decision: how Orca starts automatically on workflow phases, Dependencies, Entity: Orca Policy loader (`.project/orchestration.json`), Interactions, Key APIs, Location, Notes (+29 more)

### Community 14 - ".project/knowledge/patterns/a-gate-must-not-audit-its-own-instrument.md"
Cohesion: 0.05
Nodes (33): Consequences, Decision, Decision: how the runtime boundary is validated, Cause (partly known), Issue: a default knowledge search leaves out notes a reader judges decisive, Limits, Symptoms, What to do meanwhile (+25 more)

### Community 15 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.06
Nodes (33): Consistency, Control & Freedom, Efficiency, Error Handling, H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom (+25 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "semver-range.mts"
Cohesion: 0.08
Nodes (38): engineRange, bump(), Comparator, compareVersions(), desugar(), holds(), isDigit(), isPlain() (+30 more)

### Community 18 - "Context Management"
Cohesion: 0.05
Nodes (34): resume, 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority (+26 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (30): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+22 more)

### Community 20 - "index.md"
Cohesion: 0.04
Nodes (53): Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References, Summary, Decisions (31 entries, 31 accepted, 0 superseded, 0 deprecated), Entities (2 entries) (+45 more)

### Community 21 - ".cursor/agents/architect.md"
Cohesion: 0.07
Nodes (27): 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security, 4. Trade-Off Analysis (+19 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.05
Nodes (43): valid(), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — stale `.state-stage` blocks --apply, Acknowledged → log.md, Acknowledged → log.md / followups, Acknowledged → log.md / followups (+35 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.08
Nodes (55): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+47 more)

### Community 24 - "Check questions (frozen before any compact text existed)"
Cohesion: 0.07
Nodes (27): Check questions (frozen before any compact text existed), Q01 (rule, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q02 (rule, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q03 (limit, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q04 (evidence, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q05 (conflict, a-ledger-for-judged-files-lists-every-file), Q06 (exception, a-ledger-for-judged-files-lists-every-file), Q07 (rule, live-test-evidence-outlived-its-pitch-path) (+19 more)

### Community 25 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 26 - "graphify.mts"
Cohesion: 0.05
Nodes (46): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+38 more)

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
Cohesion: 0.09
Nodes (45): Naming Convention, assertPinned(), buildModel(), DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory() (+37 more)

### Community 31 - "orca-vendors.md"
Cohesion: 0.02
Nodes (74): Audit, fix, setup, test-strategy, ui-design, 1. Current State Analysis, 2. Requirements Gathering, 3. Design Proposal (+66 more)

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
Cohesion: 0.07
Nodes (20): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), rejected() (+12 more)

### Community 36 - "spawnSync"
Cohesion: 0.05
Nodes (46): stopped(), fixture(), run(), flags, repo, script, testDeps, tmpdir() (+38 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "Pattern: Resolve the real path before matching it against a protected-directory list"
Cohesion: 0.05
Nodes (36): Consequences, Context, Decision, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: `/shape-lite` is a compressed variant of `/shape` that escalates mechanically (+28 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.06
Nodes (41): ADMIT_BUDGET_MS, admitDiff(), AdmitOptions, AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder (+33 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.10
Nodes (32): buildSnapshot(), byteLength(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot, diffContract() (+24 more)

### Community 41 - "Testing Rules"
Cohesion: 0.20
Nodes (10): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Testing Checklist for New Features, Testing Rules, The Testing Rule: Test as You Build (+2 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.12
Nodes (23): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+15 more)

### Community 43 - "Issue: making a shared reader treat a symlink as "absent" turned its writer into a data-destroyer"
Cohesion: 0.04
Nodes (71): Consequences, Decision, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations (+63 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "workflow-metrics-state.mts"
Cohesion: 0.06
Nodes (70): activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode(), blankPhaseNode() (+62 more)

### Community 46 - "orca-preflight.mts"
Cohesion: 0.07
Nodes (38): refusal(), absolutePathEntries(), byteLength(), CALLS, cli(), Context, DEFAULT_ENGINE_RANGE, defaultDeps() (+30 more)

### Community 47 - ".project/knowledge/decisions/archify-renders-the-state-report.md"
Cohesion: 0.06
Nodes (32): Consequences, Context, Decision, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Consequences, Decision (+24 more)

### Community 48 - "Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit"
Cohesion: 0.25
Nodes (8): Exemptions, Failure mode this prevents, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists

### Community 49 - "changelog.test.mts"
Cohesion: 0.17
Nodes (21): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+13 more)

### Community 50 - "setup-validator.test.mts"
Cohesion: 0.06
Nodes (30): Call, Entry, fakeHost(), project(), testDeps, tmpdir(), toon(), Fake (+22 more)

### Community 51 - "skill-defaults.test.mts"
Cohesion: 0.06
Nodes (38): CatalogEntry, cli(), CliOptions, defaultDeps(), defaultRegistry, DefaultReport, extractInvocationArg(), isRecord() (+30 more)

### Community 52 - "workflow-metrics-state.test.mts"
Cohesion: 0.13
Nodes (20): usageState(), blankState(), name(), SCHEMA_VERSION, apply(), at(), capture(), credited() (+12 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.09
Nodes (25): CASE_STATUS, CaseSpec, Context, Criterion, Dataset, deps, Evidence, Files (+17 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (46): Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence(), CopyResult (+38 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (72): Agg, Availability, Bounds, cells(), child(), cmp(), count(), entries() (+64 more)

### Community 56 - ".project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md"
Cohesion: 0.04
Nodes (51): Decision: shared compaction recovery context and trusted directories, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary, Symptoms (+43 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (66): agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare(), complete() (+58 more)

### Community 58 - "flow-report.mts"
Cohesion: 0.10
Nodes (41): REASONS, Format, renderFormats(), applyReport(), Chain, Collected, collectSources(), failure() (+33 more)

### Community 59 - "Architectural Principles"
Cohesion: 0.16
Nodes (11): 1. Modularity & Separation of Concerns, 2. Scalability, 3. Maintainability, 4. Security, 5. Performance, Architectural Principles, Functional Requirements, Non-Functional Requirements (+3 more)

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
Cohesion: 0.18
Nodes (18): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+10 more)

### Community 64 - "legacy-upgrade.mts"
Cohesion: 0.10
Nodes (44): projectNames(), readProjectBytes(), readProjectText(), deriveOutcomeRefs(), destinationPath(), destinationRefusal(), apply(), ApplyOptions (+36 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "config-migrate.test.mts"
Cohesion: 0.12
Nodes (9): BACKUP_DIR, STATE_FILE, after(), deps, LEGACY, POLICY, project(), SCRIPTS_DIR (+1 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.13
Nodes (15): Always, Cascade Pipeline, Conditional Phases, Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy (+7 more)

### Community 69 - "orca-run.test.mts"
Cohesion: 0.09
Nodes (23): taskKeyOf(), Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, git() (+15 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.09
Nodes (36): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+28 more)

### Community 71 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 72 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 73 - "Source-review supplement: token-attribution"
Cohesion: 0.14
Nodes (20): integerOrNull(), leafCount(), leastRecentPitch(), resolveFlow(), routedTo(), sumCounts(), tokensFrom(), transcriptTokens() (+12 more)

### Community 74 - "Pattern: a generated-report writer owns only what carries its marker"
Cohesion: 0.07
Nodes (25): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary (+17 more)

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
Cohesion: 0.03
Nodes (89): blocked(), blockedText(), deps, fixture(), run(), PHASES, repo, script (+81 more)

### Community 79 - ".claude/skills/add-skill/SKILL.md"
Cohesion: 0.11
Nodes (15): Add Skill, files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle (+7 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (21): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+13 more)

### Community 81 - "validUsage"
Cohesion: 0.14
Nodes (35): count(), date(), keysAre(), normalizeEvent(), object(), scopeKey(), storedName(), storedPitch() (+27 more)

### Community 82 - "State"
Cohesion: 0.13
Nodes (15): preview(), State, Step 1 — Preview the facts, Step 2 — Check Archify is installed (stop here if it is not), Step 3 — Write the draft, Step 4 — Validate and render with Archify, Step 5 — Report, What this skill never touches (+7 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 85 - "createFactsGather"
Cohesion: 0.14
Nodes (29): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages, Verification (+21 more)

### Community 86 - "toon-machine-data"
Cohesion: 0.09
Nodes (22): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+14 more)

### Community 87 - "add-skill.mts"
Cohesion: 0.11
Nodes (23): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+15 more)

### Community 88 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.04
Nodes (51): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Decision, Decision: workflow checks treat the checked project as data (+43 more)

### Community 89 - "flow-report.test.mts"
Cohesion: 0.12
Nodes (22): apply(), bytes(), FsOverrides, full(), generations(), historyText, leaf, NAMES (+14 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (32): CONFIG_FILE, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf(), CursorReport (+24 more)

### Community 92 - "bundle-sync.test.mts"
Cohesion: 0.14
Nodes (25): ADD_SKILL, applyWith(), commit(), __dirname, exists(), fixture(), git(), installSkill() (+17 more)

### Community 93 - "README.md"
Cohesion: 0.15
Nodes (12): Design notes, Managed-write safety and interrupted compaction, How to improve this flow, Set up, Token Consumption, One source, every vendor, What you get, Bundle-only checks (+4 more)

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
Cohesion: 0.07
Nodes (40): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, expectBoolean(), expectInteger() (+32 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.07
Nodes (46): accountFiles(), bodyHashOf(), checkEntry(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS (+38 more)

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
Nodes (27): ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget, decideStart(), Env, hasNormalBypass(), listPages() (+19 more)

### Community 107 - "orca-reconcile.mts"
Cohesion: 0.08
Nodes (28): AdmittedWorker, WorktreeRef, buildWorkerEnv(), ATTEMPT_PREFIX, Ledger, pathAuthorized(), validAuthorizedPaths(), AttemptResult (+20 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 111 - ".project/knowledge/decisions/kickoff-recovery-is-offered-only-for-missing-files-before-code-or-shaping.md"
Cohesion: 0.08
Nodes (23): Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References, Summary, Why not the alternatives, Decision: setup detects the project state and asks when it cannot be sure, Limits (+15 more)

### Community 112 - "orca-launch-gate.mts"
Cohesion: 0.11
Nodes (21): BriefResult, CONTROL, Env, InstalledAgentsOptions, Json, LaunchDecision, LaunchOptions, LaunchRequest (+13 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (45): DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, deriveRefs(), DeriveResult, dropHubTargets(), extractPathMentions(), isRegularFile() (+37 more)

### Community 114 - "token-report.test.mts"
Cohesion: 0.13
Nodes (11): Dimensions, Flows, Snapshot, main(), here, Loose, Nested, SnapshotParts (+3 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+3 more)

### Community 116 - "orca-dispatch.mts"
Cohesion: 0.04
Nodes (82): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+74 more)

### Community 117 - "RuntimeDeps"
Cohesion: 0.10
Nodes (30): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+22 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - ".project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md"
Cohesion: 0.09
Nodes (22): Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Follow-up: make the gate tolerate the next update (2.51.2), Issue: an Orca CLI upgrade silently changed output the launch gate parses, Prevention (+14 more)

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
Nodes (54): canonical(), ClaimResult, createLedger(), acquireIntegration(), acquireLock(), claim(), claimUnlocked(), inspectFile() (+46 more)

### Community 128 - "harnesses.md"
Cohesion: 0.11
Nodes (16): Examples in Codebase, Pattern: Mandatory config files emit one top-level failure, not N per-consumer failures, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use, Examples in Codebase (+8 more)

### Community 129 - "types.mts"
Cohesion: 0.04
Nodes (65): discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs(), select() (+57 more)

### Community 130 - "node.mts"
Cohesion: 0.05
Nodes (22): Event, here, PluginRun, pluginUrl, snapshot(), testDeps, ToolHook, boundedClose() (+14 more)

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.14
Nodes (26): asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource, CLI_BY_MANAGER, diffSanity() (+18 more)

### Community 134 - "Result: does a default knowledge search miss notes that matter?"
Cohesion: 0.20
Nodes (10): Decision by the fixed rule, Extra look (not part of the rule; added after seeing the results), For a next pitch, How firm the six misses are, Limits, Owner decision (2026-11-28), Per task (primary judge), Result: does a default knowledge search miss notes that matter? (+2 more)

### Community 135 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 136 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 137 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 138 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.04
Nodes (58): Context, Decision, Decision: one `ai-workflow.toon`, schemaVersion 2, Orca nested under `integrations.orca`, Fix, How to avoid, Issue: bumping `ai-workflow.toon` to schemaVersion 3 left `config-migrate` writing 2 and 98 tests red at HEAD, Summary, Issue: Node's strip-only TypeScript mode rejects constructor parameter properties (+50 more)

### Community 139 - "orca-start.test.mts"
Cohesion: 0.12
Nodes (17): RunOptions, base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL, env, example, fail() (+9 more)

### Community 140 - "data-file.mts"
Cohesion: 0.14
Nodes (28): candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult, errno() (+20 more)

### Community 141 - "skill-sync.mts"
Cohesion: 0.10
Nodes (21): checkCollisions(), CONFIG_NAMES, { context, digest, json, snapshot, readRegistry, transact, resolveFile }, defaultDeps(), { discoverVendors, adapters }, FormatResult, Formatter, main() (+13 more)

### Community 142 - "orca-dispatch.test.mts"
Cohesion: 0.08
Nodes (36): ORCA_TIMEOUT_MARGIN_MS, agentOf(), agentsOf(), assertRequestRefusal(), assigned(), base(), Behaviour, done() (+28 more)

### Community 143 - ".claude/skills/ship-pitch/SKILL.md"
Cohesion: 0.11
Nodes (15): Ship pitch, Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use (+7 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.08
Nodes (35): boundedInteger(), cli(), Coordinator, errorCode(), hasKeys(), inspectPath(), isRecord(), Json (+27 more)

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

### Community 150 - "Plan: knowledge-query-recall (study)"
Cohesion: 0.22
Nodes (9): Exit criteria (S1), Frozen inputs, Living-spec deviations log, Plan: knowledge-query-recall (study), Review, Risks, Roles and what each may see, Scope (+1 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "upgrade.test.mts"
Cohesion: 0.14
Nodes (19): Beyond the core pipeline, The pipeline, assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig() (+11 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.06
Nodes (31): Compaction review detail, Historical inconsistencies, Metrics and state review detail, Reviewer protocol rationale, Source-review supplement: independent-rereview-catch-up, Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md (+23 more)

### Community 154 - "toon-convert.test.mts"
Cohesion: 0.18
Nodes (14): Conversion, convertOne(), formatMeasure(), main(), measure, deps, project(), REAL (+6 more)

### Community 155 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.10
Nodes (20): Consequences, Decision, Decision: how `/pitch-compress` decides a deletion is safe, References, Summary, Issue: a live evidence consumer outlived its retired pitch path, Prevention, Resolution (+12 more)

### Community 156 - "connected-memory-consolidation"
Cohesion: 0.10
Nodes (12): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes, 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation (+4 more)

### Community 157 - ".claude/skills/dependency-security/SKILL.md"
Cohesion: 0.13
Nodes (11): Dependency Security, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules, After Approved Remediation, Dependency Security (+3 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "createProjectFacts"
Cohesion: 0.20
Nodes (27): Project depth (pitch `state-project-depth`), createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces(), expandWorkspace(), fileExists() (+19 more)

### Community 160 - "consolidation-migrate.mts"
Cohesion: 0.07
Nodes (49): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES (+41 more)

### Community 161 - "Pitch: knowledge-query-recall (study: does the search still hide notes that matter?)"
Cohesion: 0.20
Nodes (10): Bet decision (study), Decision rule (fixed now), Knowledge consulted, Limits (stated before running), Method (fixed now), No-gos (this pitch), Pitch: knowledge-query-recall (study: does the search still hide notes that matter?), Problem (+2 more)

### Community 162 - "token-consumption.ts"
Cohesion: 0.15
Nodes (18): hook(), recordCapture(), recordCompletion(), recordSkillUse(), subscribe(), tokenConsumptionV1(), tokenConsumptionV2(), V1BusEvent (+10 more)

### Community 163 - "skill-sync.test.mts"
Cohesion: 0.18
Nodes (13): options(), discoverFormatter(), formatFiles(), captureDeps(), { context, snapshot }, fixture(), git(), here (+5 more)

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
Cohesion: 0.10
Nodes (43): Assignment, DispatchOptions, dispatchWithRetries(), report(), bad(), checkCatalog(), CliError, collectInput() (+35 more)

### Community 169 - "workflow-doctor.test.mts"
Cohesion: 0.09
Nodes (26): captureSettings(), fixture(), readFileSync(), settings, sourceSettings, testDeps, tmpdir(), write() (+18 more)

### Community 170 - "hooks"
Cohesion: 0.15
Nodes (12): _comment, hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart (+4 more)

### Community 171 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 172 - "orca-reconcile.test.mts"
Cohesion: 0.10
Nodes (17): outcome(), CheckSpec, CATALOG, complete(), deps, ENV, Fixture, git() (+9 more)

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
Cohesion: 0.05
Nodes (57): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+49 more)

### Community 177 - "orca-launch-gate.test.mts"
Cohesion: 0.11
Nodes (19): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+11 more)

### Community 178 - "/impact — Impact Analysis"
Cohesion: 0.06
Nodes (29): impact, 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate (+21 more)

### Community 179 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 180 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.18
Nodes (11): A1 prerequisite, Historical contradictions, Limits and open items, Measurements, Rollout check, Scope and contract, Shaping origin and part B, Source-review supplement: workflow-usage-capture (+3 more)

### Community 181 - "Steps"
Cohesion: 0.12
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 182 - ".claude/skills/cooldown/SKILL.md"
Cohesion: 0.11
Nodes (13): Cooldown, Activities (in order), Cooldown, Output, Per-item approval, Transition, When to use, Activities (in order) (+5 more)

### Community 183 - "skill-vendors.test.mts"
Cohesion: 0.10
Nodes (17): BUNDLE, captureDeps(), { context, readRegistry }, __dirname, { discoverVendors, externalSkillReport, cursorMirrors }, fixture(), git(), MirrorReport (+9 more)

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
Cohesion: 0.27
Nodes (14): ConfigMigration, addMissingHooks(), Change, EntryMigration, FILES, groupScripts(), isRecord(), migrateHooks() (+6 more)

### Community 188 - "Shipped: knowledge-query-recall (study)"
Cohesion: 0.20
Nodes (10): Audit, Docs, Knowledge and follow-up, No-gos honored, Open at close, Rabbit holes, Result, Scopes (+2 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 190 - "Source-review supplement: state-deep-evidence"
Cohesion: 0.12
Nodes (17): Audit and owner decisions, Audit chronology, Build log highlights, Critique rulings, Design decisions, Historical contradictions, Incidents, Knowledge and followups (+9 more)

### Community 191 - "Plan: knowledge-distill"
Cohesion: 0.17
Nodes (12): Exit criteria per scope (machine-checkable), Living-spec deviations log, Parallel dispatch plan, Plan: knowledge-distill, Risks (inherited from pitch rabbit holes), S0, S0 pilot, S1 (+4 more)

### Community 192 - "browser-runtime.test.mts"
Cohesion: 0.06
Nodes (39): Formatting installed content, BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps() (+31 more)

### Community 193 - "runDirect"
Cohesion: 0.13
Nodes (22): prompt(), evaluateLaunch(), isWorkerContext(), resolveExecutable(), runDirect(), Decision, The Pattern, orca-auto-start-all-phases leftovers (audit cycles 1-2, 2026-10-08) (+14 more)

### Community 194 - ".project/knowledge/decisions/workspace-report-reads-and-never-acts.md"
Cohesion: 0.09
Nodes (19): Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits, Summary, Issue: "not in the Git listing" does not mean "untracked", Prevention, Root Cause, Solution (+11 more)

### Community 195 - ".claude/skills/checkpoint/SKILL.md"
Cohesion: 0.22
Nodes (5): checkpoint, /checkpoint — Save Pitch Progress, Steps, /checkpoint — Save Pitch Progress, Steps

### Community 196 - "bundle-sync.mts"
Cohesion: 0.11
Nodes (17): BaseLookup, classify(), colors, Digest, Flagged, FLAGGED_FILES, IGNORE_NAMES, Manifest (+9 more)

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
Nodes (14): createValidator(), lex(), MAX_SOURCE_BYTES, scan(), suggestions, base, check(), evasions (+6 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - "recordEvent"
Cohesion: 0.19
Nodes (22): applyTranscript(), boundedId(), boundedName(), bundleDefaultMode(), currentCavemanMode(), field(), flowIntent(), identityOf() (+14 more)

### Community 206 - "Earlier proposal: a ranker change (not pursued)"
Cohesion: 0.22
Nodes (9): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Earlier proposal: a ranker change (not pursued), Knowledge consulted, No-gos (this pitch), Problem, Rabbit holes, Size and evaluation (+1 more)

### Community 207 - "Portable AI Development Workflow"
Cohesion: 0.14
Nodes (14): claude(), Automatic start (every workflow phase), Contract check, Policy contract (legacy `.project/orchestration.json`), Surviving Orca updates, Context, Checking a project without running its code, Choose the script runtime (+6 more)

### Community 208 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 209 - "runtime.test.mts"
Cohesion: 0.04
Nodes (35): Guards and Fixes, withCli(), modelsToon(), pendingChildPids(), adapters, commandFixture(), delay(), direct() (+27 more)

### Community 212 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 213 - "readSnapshot"
Cohesion: 0.16
Nodes (21): addNumber(), applyDimensions(), applyFlows(), applyRecord(), applyToRow(), applyToSnapshot(), blankDimensions(), blankFlows() (+13 more)

### Community 214 - "Security review: `workspace-report.mts --local`"
Cohesion: 0.12
Nodes (16): f(), Acknowledged, M1. The Git override is switched off for every child of `graphify-out/cache`, M2. Case aliases that detection misses give a tracked entry the REBUILD label, M3. Nested repositories and submodules count as "proven untracked", Must-fix, Other checks, Probe setup (+8 more)

### Community 215 - "Pitch: knowledge-distill"
Cohesion: 0.15
Nodes (13): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Evaluation (AI-prompt scope), Knowledge consulted, No-gos (this pitch), Pitch: knowledge-distill, Problem, Rabbit holes (+5 more)

### Community 216 - "08-knowledge-query-recall/SHIPPED.md"
Cohesion: 0.22
Nodes (6): Audit: knowledge-query-recall (study records), Records check, Audit of the knowledge-query-recall study, Findings, Independent counts, Unverified

### Community 217 - "Pitch Compress"
Cohesion: 0.14
Nodes (14): decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md (+6 more)

### Community 218 - "installed-upgrade.test.mts"
Cohesion: 0.17
Nodes (19): SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags, git() (+11 more)

### Community 219 - "05-workspace-recovery/audit.md"
Cohesion: 0.12
Nodes (11): Code review: workspace-report `--local` view, Evidence, Findings, Other checks, Review summary, Root cause, What I tried that did not work, 2026-11-28 audit cycle 1 fixes (+3 more)

### Community 220 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 221 - "Source-review supplement: token-time-report"
Cohesion: 0.15
Nodes (13): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+5 more)

### Community 222 - "Pitch Compress"
Cohesion: 0.17
Nodes (12): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+4 more)

### Community 223 - "Source-review supplement: agent-model-sweep"
Cohesion: 0.18
Nodes (12): extractAgentProfile(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits, Historical contradictions, Knowledge and lessons, No-gos and resolved rabbit holes (+4 more)

### Community 224 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 225 - "Source-review supplement: vendor-model-toon"
Cohesion: 0.18
Nodes (11): Built, unsupportedVersion(), ConfigModel, ModelEntry, Build incidents, Design decisions, Historical contradictions, Historical limits (+3 more)

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "Source-review supplement: state-report-redesign"
Cohesion: 0.25
Nodes (8): Audit triage, Contract and docs, Historical contradictions, Scope and contract, Source-review supplement: state-report-redesign, Standing constraints, Verification history, What shipped

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.13
Nodes (15): Token Consumption Collector, partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record, P2a-S3 — Decision `status` / `supersedes` (+7 more)

### Community 229 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.08
Nodes (22): Knowledge Graph, snapshotOf(), V1Hooks, V1Plugin, withPlugin(), Dependencies, Entity: Graphify (knowledge-graph front end), Interactions (+14 more)

### Community 230 - "fail"
Cohesion: 0.24
Nodes (11): DataError, fail(), parseCells(), parseData(), parseScalar(), Reader, readHeader(), readKey() (+3 more)

### Community 232 - "Codex Orca coordinator parity: retained source evidence"
Cohesion: 0.20
Nodes (10): Audit method and attribution, Codex Orca coordinator parity: retained source evidence, Coverage and guard lessons, Findings and dispositions, Historical discrepancies and durable drift, Host and bootstrap limits, Knowledge and followups, Per-review evidence limits (+2 more)

### Community 233 - "transcript-usage.mts"
Cohesion: 0.23
Nodes (13): admit(), claudeProjects(), count(), field(), isObject(), MessageUsage, parse(), Parsed (+5 more)

### Community 234 - "Status"
Cohesion: 0.25
Nodes (8): Active pitches, /cooldown due now (18 releases since the 2026-10-23 forced cooldown; the 08 study released no version), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped), Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 235 - ".claude/skills/workflow-doctor/SKILL.md"
Cohesion: 0.29
Nodes (3): Workflow Doctor, Workflow Doctor, Workflow Doctor

### Community 237 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 238 - "Shipped: connected-process-graph"
Cohesion: 0.05
Nodes (41): Approval and closure, Approval and closure, Approval and closure, Approval and closure, Approval receipt (p1.approved.toon), Approval receipt (p2a.approved.toon), Approval receipt (p2c.approved.toon), Approval receipt (p2d.approved.toon) (+33 more)

### Community 239 - "consolidation"
Cohesion: 0.10
Nodes (21): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), Bundle Sync, Next steps (what a sync cannot do for the project) (+13 more)

### Community 240 - "loadConfig"
Cohesion: 0.08
Nodes (39): Dispatch core (opt-in, library only), inspectExisting(), errorCode(), errorCodes, inspectConfig(), inspectPath(), loadConfig(), MAX_CONFIG_BYTES (+31 more)

### Community 241 - "skill-vendors.mts"
Cohesion: 0.14
Nodes (17): context(), Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults, discoverVendors() (+9 more)

### Community 242 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.05
Nodes (35): Evidence, How to apply, Pattern: when a doc says "same as before", test every member of the set, Summary, Pattern: a golden dataset case counts only when a named test passes — and a skip is not a pass, Related, Summary, The Pattern (+27 more)

### Community 243 - ".project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md"
Cohesion: 0.13
Nodes (15): Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run, Limits (kept), Summary, Fix and rule, Issue: a worker that fails before it is claimed never gains load, so least-load picks it every time, Symptom, How to apply (+7 more)

### Community 244 - "facts-project.mts"
Cohesion: 0.10
Nodes (21): Depth, Fact, Facts, INERT, Limits, REPORT_DIRECTORY, Status, STATUSES (+13 more)

### Community 245 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 246 - "workflow-capture.mts"
Cohesion: 0.07
Nodes (46): directory(), resolvePhaseContext(), Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES (+38 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (69): LEDGER_V1, AcceptedGap, assertPlainPath(), buildLedger(), checkDestination(), classify(), CliOptions, codeOf() (+61 more)

### Community 248 - "Build Error Resolver"
Cohesion: 0.15
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 249 - "Compaction record: bundle-sync-marker-fix"
Cohesion: 0.05
Nodes (34): Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix, Historical naming, Mutation proof, Review and verification chronology, Scope and problem, Source-review supplement: state-quoted-fonts (+26 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "4. Design recommendations"
Cohesion: 0.15
Nodes (12): 1. Is the "disconnected files" problem real?, 2. What already works (extend, do not replace), 3. What fails the brief, 4.1 Process connections (capability 1), 4.2 Where consolidation lives (capability 2), 4.3 Destinations and single ownership (capability 2), 4.4 Selective retention (capability 3), 4.5 Retirement and recovery (capability 4) (+4 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - ".claude/skills/bundle-sync/SKILL.md"
Cohesion: 0.14
Nodes (7): Bundle Sync, agent, instructions, model, plugin, $schema, ts-runtime-injection

### Community 254 - "Shape"
Cohesion: 0.25
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 255 - "pilot/result.md"
Cohesion: 0.14
Nodes (10): Answers, Independent check: **not passed**, Best possible case for this batch, Load test: **failed**, Today, With the compact form, Golden cases, Pilot result: **stop** (+2 more)

### Community 256 - "Pitch compaction"
Cohesion: 0.22
Nodes (9): Deletion gate, Evidence retention, Group coverage, Individual judgment, Inventory and records, Live evidence repair, Pitch compaction, Recovery (+1 more)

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
Cohesion: 0.19
Nodes (5): Cross-pitch projection: 03-knowledge-distill re-shape-retrieval, Selective routing eval critique, Skeptic critique of selective source loading, Hill chart for selective source loading, Knowledge distill parked

### Community 263 - ".claude/skills/switch/SKILL.md"
Cohesion: 0.18
Nodes (7): switch, Parallel pitches, Steps, /switch — Switch Pitches, Parallel pitches, Steps, /switch — Switch Pitches

### Community 264 - "Implementation plan for selective source loading"
Cohesion: 0.29
Nodes (7): Approval, Blast radius, Command and data contract, Exit criteria, Implementation plan for selective source loading, Risks, Scope

### Community 266 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 267 - "Issue: Matching entities by a bare `${id}-` prefix lets one entity resolve to another's"
Cohesion: 0.12
Nodes (15): Issue: Matching entities by a bare `${id}-` prefix lets one entity resolve to another's, Prevention, Related, Root Cause, Solution, Summary, Symptoms, Audit failures, fixes and confidence (+7 more)

### Community 268 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 269 - "flow-render.mts"
Cohesion: 0.12
Nodes (27): FlowNode, TokenCell, Cellish, checked(), esc(), FILE_NAMES, flatten(), GENERATOR (+19 more)

### Community 270 - "Phase 2: Build"
Cohesion: 0.13
Nodes (15): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, Output, Parallel subagents, Per-scope inner loop (+7 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.10
Nodes (19): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), Ordinary setup (+11 more)

### Community 273 - "knowledge"
Cohesion: 0.13
Nodes (15): What this project uses, Facts contract (`schemaVersion: 1`), Failure modes, How it is run here, Ownership and reset, Pinned Archify, Related, Run it (+7 more)

### Community 274 - "/search — Search Project Knowledge"
Cohesion: 0.04
Nodes (41): search, 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default) (+33 more)

### Community 275 - "Optional Orca vendor policy"
Cohesion: 0.14
Nodes (15): CLI, grader and live-smoke status, Explicit runtime inspection, Inspect without execution, `integrations.orca` in `ai-workflow.toon` (schemaVersion 3), OpenCode agent id, request ids and releasing workers, Optional Orca vendor policy, Reconcile core (opt-in, library only), Switch: `AI_WORKFLOW_ORCA_MULTI_AGENT` (+7 more)

### Community 276 - "Source-review supplement: instruction-compression"
Cohesion: 0.13
Nodes (15): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+7 more)

### Community 278 - "Internationalization (i18n) Rules"
Cohesion: 0.07
Nodes (23): AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages, Scope (+15 more)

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

### Community 286 - "Source-review supplement: orca-role-pools"
Cohesion: 0.17
Nodes (13): convertV2(), authorizedPathsOverlap(), orca-role-pools followups (shipped 2026-10-17, v2.27.0), Critique findings, Follow-ups and historical limits, Historical contradictions, Incidents, Knowledge and lessons (+5 more)

### Community 287 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 288 - "skill-compress-guard.test.mts"
Cohesion: 0.21
Nodes (8): canCompress(), CompressVerdict, defaultDeps(), PROTECTED_DIRS, pythonAvailable(), resolveReal(), testDeps, Examples in Codebase

### Community 289 - "add-skill.test.mts"
Cohesion: 0.24
Nodes (11): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here (+3 more)

### Community 290 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 291 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 292 - "Test-coverage review — `--local` view for `workspace-report.mts`"
Cohesion: 0.11
Nodes (17): 1. `ai-framework/scripts/workspace-report.mts:176` — rebuild note matches by prefix, not by exact path, 2. `ai-framework/scripts/workspace-report.test.mts:505` — the only test covering five contract rules is red, so five rules have no guard, 3. `ai-framework/scripts/workspace-report.mts:241` — an empty `.opencode` group would be listed; no test covers it, 4. `ai-framework/scripts/workspace-report.test.mts:544` — the "unknown Git tracking" test cannot fail for the reason it names, 5. `ai-framework/scripts/workspace-report.test.mts:570` — the "sanitises names" case does not exercise the local sanitizer, 6. `ai-framework/docs/what-you-get.md:28` — the doc lists five folders, the report lists six, 7. `ai-framework/docs/what-you-get.md:32` — "Notes come from folder names and metadata, not file contents", acknowledged (+9 more)

### Community 295 - "Pitch: workspace-local-data (folder: workspace-recovery)"
Cohesion: 0.17
Nodes (12): Bet decision, Earlier draft (not pursued), Findings to start from (critique of 2026-11-25, `../02-workspace-slim/critique/`), Knowledge consulted, No-gos (carried), No-gos (this pitch), Pitch: workspace-local-data (folder: workspace-recovery), Problem (+4 more)

### Community 296 - "Project Kickoff"
Cohesion: 0.08
Nodes (22): Context documents, Definition format, Gate, Interview, Labels, Project Kickoff, Publication and recovery, Rules, decision records, and behavior requirements (+14 more)

### Community 297 - "Appetite audit — Knowledge query recall"
Cohesion: 0.40
Nodes (4): Appetite audit — Knowledge query recall, Checked in source, Findings and projections, Unverified

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 299 - "Phase 1: Plan"
Cohesion: 0.04
Nodes (40): Plan, 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order) (+32 more)

### Community 304 - "token-consumption.test.mts"
Cohesion: 0.07
Nodes (29): CollectorInput, CompletionRecord, Routing, SNAPSHOT_REVISION, BLOCKS, Claude, CLI, COLLECTOR (+21 more)

### Community 305 - "Pre-bet eval critique — knowledge-query-recall"
Cohesion: 0.40
Nodes (4): Checked, Findings, Pre-bet eval critique — knowledge-query-recall, Unverified

### Community 306 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 307 - "docs-links.mts"
Cohesion: 0.31
Nodes (10): anchorsOf(), BrokenLink, checkLinks(), collect(), defaultDeps(), LinkReport, linksOf(), main() (+2 more)

### Community 308 - "study.py"
Cohesion: 0.07
Nodes (38): Browser runtime, Bundle default skills, Caveman mode, Compress guard, Coverage: every skill and every agent, Existing projects (upgrading from an older bundle version), Token-usage attribution, Verification (+30 more)

### Community 309 - "skills.md"
Cohesion: 0.20
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: archify-local-library, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 310 - "Cross-pitch conflict check: 05-workspace-recovery"
Cohesion: 0.18
Nodes (11): A1. Acknowledged: pitch 07 shares the skill-packages subject, A2. Acknowledged: pitch 06 would deliver this change to other projects, A3. Acknowledged: the graph-query fix is related to the rebuild note, Classification, Cross-pitch conflict check: 05-workspace-recovery, Evidence, Files in `change.diff`, Findings (+3 more)

### Community 312 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 313 - "Automated selective loading pilot"
Cohesion: 0.50
Nodes (4): Automated selective loading pilot, Scope of the result, What ran, Words loaded

### Community 316 - "Cross-pitch projection for pitch 08"
Cohesion: 0.50
Nodes (3): Checked, Cross-pitch projection for pitch 08, Projected contention and ordering

### Community 317 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 318 - "Knowledge historian critique"
Cohesion: 0.50
Nodes (3): Checked, Findings, Knowledge historian critique

### Community 319 - "entry-import.mts"
Cohesion: 0.24
Nodes (9): BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, outsideCode(), resolveClaudeEntry(), Symptom (+1 more)

### Community 321 - ".project/knowledge/decisions/legacy-upgrade-drift-acceptance-binds-both-versions.md"
Cohesion: 0.18
Nodes (8): Consequences, Context, Decision, Decision: accept reviewed destination drift by binding both versions, Containment, Issue: broad review search crossed a per-slug archive authorization boundary, Observation and uncertainty, Prevention

### Community 323 - "Security re-check: `workspace-report.mts --local`"
Cohesion: 0.22
Nodes (8): localNote(), "Can be made again" and permission to delete, Not verified, Section 9, item by item, Security re-check: `workspace-report.mts --local`, Test run, What I tried that did not work, Verdict

### Community 324 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 327 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 329 - ".file"
Cohesion: 0.14
Nodes (14): Audit: workspace-local-data, Code reviewer, Constraint, Cross-pitch conflict checker, Final evidence, Findings, 1. must-fix: a linked listed folder, or a linked parent of one, is silently left out, 3. acknowledged: other presentation limits (+6 more)

### Community 330 - "standalone"
Cohesion: 0.25
Nodes (8): standalone(), Process relations in the graph, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives, P1-S4 — Graphify integration, 6. Acceptance scenarios

### Community 332 - "Pitch: {slug}"
Cohesion: 0.22
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: {slug}, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 333 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 335 - "Gate-question comparison"
Cohesion: 0.33
Nodes (5): Gate-question comparison, Limits, Method, Reading, Result

### Community 338 - "Pattern: retry a launch only on positive proof that the failure left nothing behind"
Cohesion: 0.06
Nodes (35): Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives, Fix, Issue: a `failedStage` that was not a string read as "no failed stage", so an empty residual list looked cleanly retryable, Lesson, Summary (+27 more)

### Community 339 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 340 - "planted-entry.md"
Cohesion: 0.18
Nodes (8): Batch, Context, Pattern, Pattern: when a person must judge each file, give each file its own ledger entry, Independent check of the excerpt retry, Load and remaining evidence, Results, Revised excerpt text

### Community 343 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 344 - ".project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md"
Cohesion: 0.28
Nodes (8): Alternatives Considered, Consequences, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status, When to Revisit

### Community 345 - "validateReport"
Cohesion: 0.36
Nodes (8): criteriaOf(), fixture(), problemsAfter(), sha(), validateReport(), vectorSha(), dataset(), Audit and verification history

### Community 346 - "Status"
Cohesion: 0.25
Nodes (7): Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 347 - "Architecture Context"
Cohesion: 0.25
Nodes (7): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records

### Community 349 - "Pattern: Warn text patches need their own test assertion"
Cohesion: 0.25
Nodes (8): Examples in Codebase, Pattern: Warn text patches need their own test assertion, Related Patterns, Summary, The Pattern, What happened, When NOT to Use, When to Use

### Community 351 - "Shipped: workspace-local-data (folder: workspace-recovery)"
Cohesion: 0.25
Nodes (8): Audit, Docs, Knowledge and follow-up, No-gos honored, Rabbit holes, Scopes, Shipped: workspace-local-data (folder: workspace-recovery), Verification

### Community 352 - "Compaction record: ts-runtime-injection"
Cohesion: 0.25
Nodes (8): Compaction record: ts-runtime-injection, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 353 - "skillDirOfPhase"
Cohesion: 0.48
Nodes (7): cursor(), diskFiles(), loadingProblems(), mutate(), orcaBlock(), wrappers(), skillDirOfPhase()

### Community 354 - "Review Checklist"
Cohesion: 0.29
Nodes (7): Best Practices (LOW), Code Quality (HIGH), Frontend Framework Patterns (HIGH), Node.js/Backend Patterns (HIGH), Performance (MEDIUM), Review Checklist, Security (CRITICAL)

### Community 357 - "Shape Lite"
Cohesion: 0.29
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 358 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 359 - "Plan: workspace-local-data"
Cohesion: 0.13
Nodes (12): Hill chart: workspace-local-data, Hill positions reference, Positions, Behavior (S1 contract), Blast radius, Exit criteria (S1), Living-spec deviations log, Plan: workspace-local-data (+4 more)

### Community 361 - "Hill chart: knowledge-distill"
Cohesion: 0.40
Nodes (4): Hill chart: knowledge-distill, Hill positions reference, Positions, Stuck-uphill watch

### Community 363 - "Source-review supplement: toon-machine-data"
Cohesion: 0.29
Nodes (7): Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data, What shipped

### Community 364 - "Shape Lite"
Cohesion: 0.33
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 367 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 368 - "Source-review supplement: ts-runtime-injection"
Cohesion: 0.33
Nodes (6): Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons

### Community 369 - "Setup Validator"
Cohesion: 0.40
Nodes (5): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks

### Community 370 - "Testing"
Cohesion: 0.40
Nodes (5): Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options, Testing, Why some tests stay slow

### Community 371 - "/fix — Bug-Fix Entry"
Cohesion: 0.40
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 373 - "Changelog"
Cohesion: 0.07
Nodes (27): [1.1.0] - 2026-09-23, [2.13.0] - 2026-10-08, [2.14.0] - 2026-10-08, [2.17.0] - 2026-10-08, [2.19.0] - 2026-10-08, [2.22.2] - 2026-10-09, [2.2.0] - 2026-09-23, [2.44.0] - 2026-10-22 (+19 more)

### Community 376 - ".project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md"
Cohesion: 0.40
Nodes (4): Issue: lint-clean outcome records did not prove navigable retained content, Observation, Prevention, Resolution

### Community 377 - "Workflow usage metrics"
Cohesion: 0.29
Nodes (7): Bounds and failures, Hook-to-event mapping (planned), Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics

### Community 378 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 381 - "Shipped: connected-memory-consolidation"
Cohesion: 0.40
Nodes (5): Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts

### Community 382 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 383 - "Source-review supplement: orca-vendor-orchestration"
Cohesion: 0.40
Nodes (5): Closure and provenance, Configuration and coordination boundaries, Historical feasibility, Source-review supplement: orca-vendor-orchestration, Validation boundaries

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 501 - "orca-apply.mts"
Cohesion: 0.08
Nodes (39): Existing, Prior, AdmittedEntry, applyAdmitted(), ApplyResult, ensureParents(), entryPaths(), ENV_ALLOWLIST (+31 more)

### Community 514 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.14
Nodes (14): value(), slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Knowledge and lessons, Live harness and matrix (+6 more)

## Knowledge Gaps
- **4034 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4029 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4443 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **128 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `skill-registry.mts`, `Source-review supplement: state-ai-authoring`, `Followups`, `token-consumption.mts`, `pitch-archive.mts`, `main`, `workflow-metrics-report.mts`, `Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason`, `review-bench.mts`, `graphify.mts`, `project-state.mts`, `config-migrate.mts`, `workspace-report.mts`, `orca-diff-admit.test.mts`, `spawnSync`, `orca-diff-admit.mts`, `orca-contract.mts`, `workflow-metrics-state.mts`, `orca-preflight.mts`, `changelog.test.mts`, `setup-validator.test.mts`, `skill-defaults.test.mts`, `workflow-metrics-state.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `flow-report.mts`, `skill-source.mts`, `legacy-upgrade.mts`, `config-migrate.test.mts`, `orca-run.test.mts`, `graphify-relations.mts`, `facts-project.test.mts`, `test-helpers.mts`, `add-skill.mts`, `flow-report.test.mts`, `setup-validator.mts`, `config.mts`, `orca-start.mts`, `orca-reconcile.mts`, `orca-launch-gate.mts`, `outcome-record.mts`, `orca-dispatch.mts`, `orca-ledger.mts`, `types.mts`, `node.mts`, `pre-ship-verify.mts`, `orca-start.test.mts`, `data-file.mts`, `skill-sync.mts`, `orca-dispatch.test.mts`, `orca-policy.mts`, `toon-convert.test.mts`, `consolidation-migrate.mts`, `skill-sync.test.mts`, `orca-run.mts`, `workflow-doctor.test.mts`, `createNodeDeps`, `orca-launch-gate.test.mts`, `skill-vendors.test.mts`, `workspace-report.test.mts`, `orcaMultiAgentEnabled`, `migrate.mts`, `browser-runtime.test.mts`, `bundle-sync.mts`, `validate.test.mts`, `orca-apply.test.mts`, `runtime.test.mts`, `Entity: Graphify (knowledge-graph front end)`, `transcript-usage.mts`, `loadConfig`, `skill-vendors.mts`, `facts-project.mts`, `workflow-capture.mts`, `pitch-compress.mts`, `Implementation plan for selective source loading`, `skill-compress-guard.test.mts`, `add-skill.test.mts`, `token-consumption.test.mts`, `docs-links.mts`, `entry-import.mts`, `Codex handoff — start here`, `Compaction record: ts-runtime-injection`, `orca-apply.mts`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Are the 10 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 10 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4034 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skill-registry.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.08985200845665962 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `_followups.md`, `[2.0.1] - 2026-09-23`, `[2.19.1] - 2026-10-08`, `[2.21.0] - 2026-10-09`, `[2.30.0] - 2026-10-17`, `[2.45.0] - 2026-10-22`, `[2.62.0] - 2026-11-28`, `[2.12.0] - 2026-10-08`, `[2.50.1] - 2026-10-23`, `[2.35.0] - 2026-10-20`, `[2.51.0] - 2026-11-23`, `[2.31.8] - 2026-10-19`, `[2.34.0] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.22.3] - 2026-10-09`, `[2.55.0] - 2026-11-25`, `[2.8.4] - 2026-09-26`, `[2.31.5] - 2026-10-18`, `[1.2.1] - 2026-09-23`, `[2.37.0] - 2026-10-20`, `[2.58.1] - 2026-11-26`, `[2.53.0] - 2026-11-24`, `[2.16.0] - 2026-10-08`, `[2.16.2] - 2026-10-08`, `[2.22.0] - 2026-10-09`, `[2.1.0] - 2026-09-23`, `[2.50.2] - 2026-11-23`, `[2.31.3] - 2026-10-18`, `[2.8.2] - 2026-09-26`, `[2.30.1] - 2026-10-17`, `[1.0.0] - 2026-09-23`, `[2.11.0] - 2026-10-08`, `[2.11.1] - 2026-10-08`, `[2.15.1] - 2026-10-08`, `[2.22.1] - 2026-10-09`, `[2.31.2] - 2026-10-18`, `[2.39.0] - 2026-10-21`, `[2.31.0] - 2026-10-17`, `[2.18.0] - 2026-10-08`, `[2.48.1] - 2026-10-22`, `[2.42.0] - 2026-10-22`, `[2.32.1] - 2026-10-19`, `[2.49.0] - 2026-10-23`, `[2.5.0] - 2026-09-25`, `[1.2.0] - 2026-09-23`, `[2.8.3] - 2026-09-26`, `[2.18.1] - 2026-10-08`, `[2.25.0] - 2026-10-16`, `[2.7.0] - 2026-09-25`, `[2.26.0] - 2026-10-16`, `[2.35.1] - 2026-10-20`, `[2.43.1] - 2026-10-22`, `[2.31.6] - 2026-10-19`, `[2.37.1] - 2026-10-20`, `[2.20.1] - 2026-10-08`, `[2.9.1] - 2026-10-07`, `[2.31.1] - 2026-10-18`, `[2.27.0] - 2026-10-16`, `[2.36.0] - 2026-10-20`, `[2.3.0] - 2026-09-24`, `[2.56.0] - 2026-11-25`, `[2.31.7] - 2026-10-19`, `[2.43.0] - 2026-10-22`, `[2.0.0] - 2026-09-23`, `[2.52.0] - 2026-11-23`, `[2.45.1] - 2026-10-22`, `[2.50.3] - 2026-11-23`, `[2.58.0] - 2026-11-26`, `[2.57.0] - 2026-11-25`, `[2.59.0] - 2026-11-26`, `[2.59.1] - 2026-11-26`, `[2.8.1] - 2026-09-25`, `[2.31.4] - 2026-10-18`, `[2.40.0] - 2026-10-21`, `[2.4.0] - 2026-09-25`, `[2.54.0] - 2026-11-24`, `[2.15.0] - 2026-10-08`, `[2.16.1] - 2026-10-08`, `[2.61.0] - 2026-11-28`, `[2.24.0] - 2026-10-16`, `[1.1.1] - 2026-09-23`, `[2.47.0] - 2026-10-22`, `[2.6.0] - 2026-09-25`, `[2.50.0] - 2026-10-23`, `[2.10.0] - 2026-10-07`, `[2.14.1] - 2026-10-08`, `[2.20.0] - 2026-10-08`, `[2.28.0] - 2026-10-16`, `[2.29.0] - 2026-10-17`, `[2.22.4] - 2026-10-09`, `[2.22.5] - 2026-10-09`, `[2.23.0] - 2026-10-16`, `[2.38.0] - 2026-10-21`, `[2.33.0] - 2026-10-19`, `[2.41.0] - 2026-10-22`, `[2.48.0] - 2026-10-22`, `[2.59.2] - 2026-11-26`, `[2.52.1] - 2026-11-24`, `[2.59.3] - 2026-11-27`, `[2.60.0] - 2026-11-27`, `[2.64.0] - 2026-11-28`, `[2.9.0] - 2026-10-07`, `[2.32.0] - 2026-10-19`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `createNodeDeps()` (e.g. with `readStdin()` and `Build decisions and deviations`) actually correct?**
  _`createNodeDeps()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `_followups.md` be split into smaller, more focused modules?**
  _Cohesion score 0.032335907335907334 - nodes in this community are weakly interconnected._