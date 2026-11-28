# Graph Report - ai-workflow-portable  (2026-11-27)

## Corpus Check
- 818 files · ~872,526 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 8274 nodes · 15782 edges · 461 communities (339 shown, 122 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 870 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `13eaa7e1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- skill-registry.mts
- _followups.md
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- Pattern: Resolve the real path before matching it against a protected-directory list
- token-report.mts
- Followups
- toon-data.mts
- token-consumption.mts
- Security Rules
- pitch-archive.mts
- flow-report.test.mts
- workflow-metrics-report.mts
- orca-start.test.mts
- recordEvent
- Decision: how `/pitch-compress` decides a deletion is safe
- Nielsen's 10 Usability Heuristics for Evaluation
- Component Architecture Patterns
- semver-range.mts
- Context Management
- Coding Standards
- .project/knowledge/decisions/project-state-report-design.md
- .cursor/agents/architect.md
- State multipage report: retained source detail
- review-bench.mts
- Check questions (frozen before any compact text existed)
- .project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md
- graphify.mts
- project-state.mts
- Eval Harness Skill
- Eval Harness Skill
- config-migrate.mts
- validUsage
- workspace-report.test.mts
- Observability Rules
- Performance Rules
- types.mts
- review-bench.test.mts
- CI/CD & Deployment Rules
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- orca-diff-admit.mts
- main
- Issue: making a shared reader treat a symlink as "absent" turned its writer into a data-destroyer
- facts-sql.mts
- Pattern: When aggregates can be undone, store where each record was counted, and never clamp
- /setup — Project Setup & Context Generation
- workflow-metrics-state.mts
- orca-preflight.mts
- skill-vendors.test.mts
- hasBundleSetup
- loadConfig
- runtime.test.mts
- skill-defaults.mts
- workflow-metrics-state.test.mts
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- .project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md
- orca-eval-grader.mts
- flow-report.mts
- toon-convert.test.mts
- Phase 3: Audit
- Compaction record: orca-vendor-foundation
- /test-strategy — Smart Testing
- skill-source.mts
- Rule: workflow-only data that agents load starts as TOON
- Knowledge Graph
- Knowledge Graph
- config-migrate.test.mts
- Model Routing Strategy
- orca-run.test.mts
- graphify-relations.mts
- facts-project.test.mts
- Compaction record: workflow-usage-metrics
- Pattern: Allow-list untrusted labels at ingest, and again at the place they are rendered
- orca-diff-admit.test.mts
- /sync — Sync Tasks with Notion
- Security Reviewer
- OpenCode + Orca Handoff
- createTestDeps
- .claude/skills/add-skill/SKILL.md
- facts-gather.test.mts
- orca-reconcile.test.mts
- State report
- AI Tool Use Constraints & Enforcement
- Audit reviews: connected-memory-consolidation
- createFactsGather
- orca-reconcile.mts
- orca-launch-gate.mts
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- facts-sql.test.mts
- PitchCompressApi
- setup-validator.mts
- createLedger
- .project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md
- Codex handoff — start here
- Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)
- .project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md
- Plan: connected-memory-consolidation
- config.mts
- ledger-schema.mts
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- Collector robustness: retained implementation history
- .claude/agents/planner.md
- Refactor & Dead Code Cleaner
- Steps
- runDirect
- /impact — Impact Analysis
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- /test-strategy — Smart Testing
- project-state.test.mts
- installed-upgrade.test.mts
- outcome-record.mts
- token-report.test.mts
- Harness Integration Guide
- orca-dispatch.mts
- stuck-uphill-detector.mts
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Audit — greenfield-kickoff part A
- AGENTS.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- .claude/skills/bundle-sync/SKILL.md
- /setup — Project Setup & Context Generation
- orca-ledger.mts
- result.md
- entry.mts
- opencode-plugin.test.mts
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- toon-machine-data
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- .claude/skills/setup/SKILL.md
- skill-sync.mts
- orca-launch-gate.test.mts
- data-file.mts
- add-skill.mts
- orca-dispatch.test.mts
- Issue: a skill installed in the source checkout ships to every synced project as a broken orphan
- orca-policy.mts
- Entity: Name
- Pitch: {slug}
- Plan: {slug}
- Bug: [Short Description]
- orca-assign.mts
- test-helpers.mts
- Entity: Name
- upgrade.test.mts
- Compaction record: independent-rereview-catch-up
- orca-contract.mts
- browser-runtime.mts
- connected-memory-consolidation
- .claude/skills/dependency-security/SKILL.md
- Bug: [Short Description]
- createProjectFacts
- consolidation-migrate.mts
- orca-start-codex-hook.mts
- browser-runtime.test.mts
- Source-review supplement: agent-model-sweep
- Issue: Title
- Pattern: Title
- Source-review supplement: instruction-compression
- Changelog
- orca-run.mts
- .claude/skills/workflow-doctor/SKILL.md
- hooks
- Compaction record: orca-vendor-dispatch
- README.md
- Issue: Title
- Pattern: Title
- .claude/agents/cross-pitch-conflict-checker.md
- Pitch: knowledge-distill
- skill-defaults.test.mts
- Task 1: re-run in `<eval>/rerun`
- Decision Title
- Source-review supplement: workflow-usage-capture
- Steps
- .claude/skills/cooldown/SKILL.md
- pitch-archive.test.mts
- .claude/agents/skeptic.md
- Architectural Boundaries
- Ship pitch
- bundle-sync.mts
- Plan: greenfield-kickoff, part B1 (make detection reachable)
- Security Reviewer
- Source-review supplement: state-deep-evidence
- Plan: knowledge-distill
- Codex Orca coordinator parity: retained source evidence
- Setup behaviour run
- Compaction record: readme-split
- Source-review supplement: token-attribution
- Shipped: legacy-upgrade
- Source-review supplement: fix-instruction-conflicts
- Decision Title
- Activities (in order)
- Steps
- Lossless projection in replace-style upserts
- .claude/agents/eval-runner.md
- validate.test.mts
- orca-apply.test.mts
- post-edit-check.mts
- Source-review supplement: state-ai-authoring
- Optional Orca vendor policy
- harnesses.md
- workflow-doctor.test.mts
- setup-validator.test.mts
- [2.12.0] - 2026-10-08
- .claude/agents/eval-regression-projector.md
- skill-vendors.mts
- Entity: Graphify (knowledge-graph front end)
- changelog.test.mts
- Phase 1: Plan
- Pitch Compress
- [2.13.0] - 2026-10-08
- convertV2
- .claude/skills/changelog/SKILL.md
- add-skill.test.mts
- validateReport
- skill-sync.test.mts
- legacy-upgrades/orca-vendor-orchestration.md
- isBundleSetup
- .claude/agents/cross-pitch-projector.md
- Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- Source-review supplement: toon-machine-data
- resolveMode
- .claude/skills/eval-harness/SKILL.md
- Pitch: greenfield-kickoff
- transcript-usage.mts
- usableShape
- Pitch compaction: retained delivery and safety history
- [2.50.1] - 2026-10-23
- Phase 5: Cooldown
- Shipped: connected-process-graph
- Build log: greenfield-kickoff (part A)
- bundle-sync.test.mts
- Bundle default skills
- orca-vendors.md
- orca-evidence.test.mts
- facts-project.mts
- Audit — greenfield-kickoff part B1
- workflow-capture.mts
- pitch-compress.mts
- parseRange
- Source-review supplement: orca-role-pools
- AI-Assisted Development Workflow
- knowledge
- Runs
- Plan: greenfield-kickoff
- Shipped: consolidation-schemas
- planted-entry.md
- fail
- Phase 4: Ship
- Shipped: installed-sync
- Project state report: retained source detail
- AGENTS.md
- Done Work
- re-shape-retrieval.md
- Compaction record: fix-workflow-runner-env
- Pattern: Warn text patches need their own test assertion
- project/records/shipped/_template.md
- Eval Workflow
- .project/knowledge/decisions/effective-sync-bases-and-bounded-font-discovery.md
- Eval Workflow
- flow-render.mts
- Phase 2: Build
- 03-knowledge-distill/deviations.md
- SETUP — Portable AI Development Workflow
- Pitch: connected-memory-consolidation
- Compaction record: ts-runtime-injection
- 3. Findings
- docs-links.mts
- author-notes.md
- workflow-contracts.test.mts
- Grader Types
- Integration Patterns
- Ledger
- Grader Types
- Integration Patterns
- Portable AI Development Workflow
- Distillation retry using question-specific excerpts
- consolidation
- Setup Validator
- Testing
- Ship pitch
- legacy-upgrade.mts
- Pitch Compress
- index.md
- .claude/skills/switch/SKILL.md
- [2.35.0] - 2026-10-20
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- Ship knowledge extraction and incident triage
- Audit
- Pitch: workflow-v3-rollout
- Issue: `test.skip` is a follow-up, not a finish
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- token-consumption.test.mts
- Implementation plan for selective source loading
- Re-shape knowledge distill around selective source loading
- [2.49.0] - 2026-10-23
- [2.51.0] - 2026-11-23
- .claude/skills/shape-lite/SKILL.md
- .project/knowledge/patterns/warn-text-must-be-self-consistent-with-the-code-it-ships.md
- [2.31.8] - 2026-10-19
- [2.34.0] - 2026-10-19
- .project/status.md
- Critique: greenfield-kickoff — eval-regression-projector
- createNodeDeps
- skill-compress-guard.test.mts
- [2.8.6] - 2026-09-28
- .claude/agents/architect.md
- .cursor/agents/code-reviewer.md
- [2.22.3] - 2026-10-09
- report
- .claude/skills/critique/SKILL.md
- [2.8.3] - 2026-09-26
- standalone
- .project/context/README.md
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- Bundle Sync
- Shipped: greenfield-kickoff, part B1
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Pattern: retry a launch only on positive proof that the failure left nothing behind
- Findings
- [2.55.0] - 2026-11-25
- [2.8.4] - 2026-09-26
- Gate-question comparison
- Source-review supplement: test-execution-performance
- Closing criteria requiring an owner decision
- [2.31.5] - 2026-10-18
- [1.2.1] - 2026-09-23
- 3. Findings
- greenfield-kickoff-cross-pitch-projector.md
- [2.37.0] - 2026-10-20
- Pitch: workspace-recovery
- migrate.test.mts
- [2.58.1] - 2026-11-26
- Hill chart: knowledge-distill
- [2.53.0] - 2026-11-24
- /search — Search Project Knowledge
- greenfield-kickoff-knowledge-historian.md
- [2.16.0] - 2026-10-08
- .claude/agents/test-coverage-checker.md
- Security review: greenfield-kickoff part B1
- skills.md
- [2.16.2] - 2026-10-08
- [2.14.1] - 2026-10-08
- fix-graph-query-hides-knowledge (bug-fix)
- [2.22.0] - 2026-10-09
- .claude/skills/pitch-compress/SKILL.md
- Pitch compaction
- [2.1.0] - 2026-09-23
- [2.50.2] - 2026-11-23
- .claude/agents/appetite-auditor.md
- .claude/agents/build-error-resolver.md
- .project/knowledge/decisions/legacy-upgrade-drift-acceptance-binds-both-versions.md
- [2.22.2] - 2026-10-09
- Source-review supplement: state-fragment-sanitizer
- [2.31.3] - 2026-10-18
- .project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md
- [2.8.2] - 2026-09-26
- [2.30.1] - 2026-10-17
- Automated selective loading pilot
- .project/records/shipped/_template.md
- metrics-lock.mts
- Hill chart: {slug}
- [2.31.2] - 2026-10-18
- [2.31.0] - 2026-10-17
- [2.18.0] - 2026-10-08
- [2.48.1] - 2026-10-22
- [2.32.1] - 2026-10-19
- [1.0.0] - 2026-09-23
- [1.2.0] - 2026-09-23
- [2.11.0] - 2026-10-08
- stack.md
- isSupportedVersion
- .claude/agents/code-reviewer.md
- [2.2.0] - 2026-09-23
- [2.22.1] - 2026-10-09
- [2.25.0] - 2026-10-16
- [2.7.0] - 2026-09-25
- [2.26.0] - 2026-10-16
- [2.35.1] - 2026-10-20
- [2.43.1] - 2026-10-22
- [2.31.6] - 2026-10-19
- [2.37.1] - 2026-10-20
- [2.19.0] - 2026-10-08
- [2.9.1] - 2026-10-07
- [2.31.1] - 2026-10-18
- [2.44.0] - 2026-10-22
- [2.46.0] - 2026-10-22
- [2.3.0] - 2026-09-24
- [2.56.0] - 2026-11-25
- [2.31.7] - 2026-10-19
- [2.0.0] - 2026-09-23
- [2.52.0] - 2026-11-23
- skillDirOfPhase
- [2.45.1] - 2026-10-22
- [2.20.0] - 2026-10-08
- [2.58.0] - 2026-11-26
- [2.29.0] - 2026-10-17
- usage-log.md
- [2.59.2] - 2026-11-26
- [2.31.4] - 2026-10-18
- [2.40.0] - 2026-10-21
- [2.41.0] - 2026-10-22
- [2.4.0] - 2026-09-25
- [2.54.0] - 2026-11-24
- [2.15.0] - 2026-10-08
- [2.16.1] - 2026-10-08
- [2.61.0] - 2026-11-28
- [2.24.0] - 2026-10-16
- [1.1.1] - 2026-09-23
- [2.38.0] - 2026-10-21
- [2.47.0] - 2026-10-22
- [2.6.0] - 2026-09-25
- [2.47.1] - 2026-10-22
- [2.8.0] - 2026-09-25
- [2.15.1] - 2026-10-08
- [2.50.0] - 2026-10-23
- [2.5.0] - 2026-09-25
- Hill chart: {slug}
- Issue: tests passed while real installs reported `unclear`
- [2.11.1] - 2026-10-08
- [2.22.4] - 2026-10-09
- [2.22.5] - 2026-10-09
- [2.23.0] - 2026-10-16
- [2.33.0] - 2026-10-19
- [2.39.0] - 2026-10-21
- [2.48.0] - 2026-10-22
- [2.52.1] - 2026-11-24
- [2.59.3] - 2026-11-27
- [2.60.0] - 2026-11-27
- RuntimeDeps
- [2.32.0] - 2026-10-19
- Workflow usage metrics
- Live runs: state-ai-authoring
- cmp
- [2.0.1] - 2026-09-23
- [2.10.0] - 2026-10-07
- [2.14.0] - 2026-10-08
- [2.17.0] - 2026-10-08
- [2.19.1] - 2026-10-08
- [2.21.0] - 2026-10-09
- [2.30.0] - 2026-10-17
- [2.45.0] - 2026-10-22
- [2.62.0] - 2026-11-28
- [2.8.5] - 2026-09-26
- [2.9.0] - 2026-10-07
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 172 edges
2. `createNodeDeps()` - 124 edges
3. `Changelog` - 114 edges
4. `createTestDeps()` - 103 edges
5. `Followups` - 86 edges
6. `tempFixture()` - 76 edges
7. `createPitchCompress()` - 70 edges
8. `spawnSync()` - 59 edges
9. `main()` - 59 edges
10. `runDirect()` - 58 edges

## Surprising Connections (you probably didn't know these)
- `F3 — medium — the detector gains a dependency (`entry-import.mts`) that no active record owns, and keeps one (`consolidation-migrate.mts`) that pitch 06 owns and syncs` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/04-greenfield-kickoff/audit-b1-reports/cross.md → ai-framework/scripts/consolidation-migrate.mts
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts
- `P2d-S2 implementation and test strategy (2026-10-22)` --references--> `legacyInventory()`  [INFERRED]
  .project/records/consolidation/plan.md → ai-framework/scripts/consolidation-migrate.mts
- `Instructions review (`SETUP.md` + setup skill, with `DOCS.patch`)` --references--> `isBundleSetup()`  [INFERRED]
  .project/pitches/04-greenfield-kickoff/audit-b1-reports/code.md → ai-framework/scripts/entry-import.mts
- `1. HIGH: the source-folder skip never checks the SETUP.md title, so a project can be reported `empty`` --references--> `isBundleSetup()`  [INFERRED]
  .project/pitches/04-greenfield-kickoff/audit-b1-reports/security.md → ai-framework/scripts/entry-import.mts

## Import Cycles
- None detected.

## Communities (461 total, 122 thin omitted)

### Community 0 - "skill-registry.mts"
Cohesion: 0.09
Nodes (33): acquire(), cleanup(), codeOf(), Created, defaultDeps(), fromBase64(), Journal, json() (+25 more)

### Community 1 - "_followups.md"
Cohesion: 0.04
Nodes (44): Context, Decision, Decision: one `ai-workflow.toon`, schemaVersion 2, Orca nested under `integrations.orca`, Fix, How to avoid, Issue: bumping `ai-workflow.toon` to schemaVersion 3 left `config-migrate` writing 2 and 98 tests red at HEAD, Summary, Fix and rule (+36 more)

### Community 2 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.06
Nodes (39): Consequences, Context, Decision, Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand, References, Summary, Issue: macOS resolves `os.tmpdir()` through a `/private/var` alias, breaking exact-path assertions in tests, Prevention (+31 more)

### Community 3 - "Pattern: Resolve the real path before matching it against a protected-directory list"
Cohesion: 0.05
Nodes (39): Consequences, Context, Decision, Decision: caveman brevity mode is the default for every skill, agent, and session, Related, Consequences, Decision, Decision: `/shape-lite` is a compressed variant of `/shape` that escalates mechanically (+31 more)

### Community 4 - "token-report.mts"
Cohesion: 0.08
Nodes (60): AVAILABILITY, basisText(), change(), cleanDimension(), CleanFlowPhase, CleanFlowPitch, CleanFlows, CleanRecord (+52 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (64): agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commitLedger's transaction context differs from pitch-archive's guard and recover, Confirm the new Claude Skill hook fires in a fresh session, connected-memory-consolidation — ship preparation (2026-10-23) (+56 more)

### Community 6 - "toon-data.mts"
Cohesion: 0.14
Nodes (24): toon(), DATA_GRAMMAR_VERSION, DATA_HEADER, dataErrorCodes, DataProblem, encodeArray(), encodeData(), encodeObject() (+16 more)

### Community 7 - "token-consumption.mts"
Cohesion: 0.06
Nodes (57): activeContext, addNumber(), applyDimensions(), applyFlows(), applyRecord(), applyToRow(), applyToSnapshot(), blankDimensions() (+49 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.06
Nodes (58): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf() (+50 more)

### Community 10 - "flow-report.test.mts"
Cohesion: 0.11
Nodes (24): apply(), bytes(), FsOverrides, full(), generations(), Harness, historyText, leaf (+16 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.08
Nodes (44): main(), allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell, createReports() (+36 more)

### Community 12 - "orca-start.test.mts"
Cohesion: 0.11
Nodes (20): capabilityMutant(), base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL, env, example, fail() (+12 more)

### Community 13 - "recordEvent"
Cohesion: 0.17
Nodes (25): applyTranscript(), boundedId(), boundedName(), bundleDefaultMode(), currentCavemanMode(), field(), flowIntent(), identityOf() (+17 more)

### Community 14 - "Decision: how `/pitch-compress` decides a deletion is safe"
Cohesion: 0.10
Nodes (20): Consequences, Decision, Decision: how `/pitch-compress` decides a deletion is safe, References, Summary, Issue: a live evidence consumer outlived its retired pitch path, Prevention, Resolution (+12 more)

### Community 15 - "Nielsen's 10 Usability Heuristics for Evaluation"
Cohesion: 0.06
Nodes (33): Consistency, Control & Freedom, Efficiency, Error Handling, H10: Help & Documentation, H1: Visibility of System Status, H2: Match Between System and Real World, H3: User Control & Freedom (+25 more)

### Community 16 - "Component Architecture Patterns"
Cohesion: 0.06
Nodes (31): Accept the minimum data needed, Component Architecture Patterns, Component Layers, Component Size Rules, Cross-feature dependency?, Dual-Path Rendering Parity, Enforcement during `/build`, Extract a component when: (+23 more)

### Community 17 - "semver-range.mts"
Cohesion: 0.09
Nodes (32): versionDetail(), bump(), Comparator, compareVersions(), desugar(), holds(), isDigit(), isPlain() (+24 more)

### Community 18 - "Context Management"
Cohesion: 0.07
Nodes (29): 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority, Context Loading Protocol (+21 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (30): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+22 more)

### Community 20 - ".project/knowledge/decisions/project-state-report-design.md"
Cohesion: 0.03
Nodes (73): State, Reports, Structure, Consequences, Context, Decision, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23) (+65 more)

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

### Community 25 - ".project/knowledge/issues/orca-worker-list-concise-view-hides-the-worker-identity-fields.md"
Cohesion: 0.09
Nodes (22): Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Follow-up: make the gate tolerate the next update (2.51.2), Issue: an Orca CLI upgrade silently changed output the launch gate parses, Prevention (+14 more)

### Community 26 - "graphify.mts"
Cohesion: 0.05
Nodes (46): buildGraph(), DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), extractTitle(), extractWikiLinks(), FrontmatterValue, GITIGNORE_BLOCK (+38 more)

### Community 27 - "project-state.mts"
Cohesion: 0.10
Nodes (40): BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, IGNORED_FILES (+32 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 29 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 30 - "config-migrate.mts"
Cohesion: 0.10
Nodes (41): Naming Convention, assertPinned(), buildModel(), DEFAULT_MODELS_TOON, describe(), DirPin, emitToon(), ensureDirectory() (+33 more)

### Community 31 - "validUsage"
Cohesion: 0.24
Nodes (25): count(), date(), keysAre(), migrateV1Text(), normalizeEvent(), object(), readWorkflowState(), scopeKey() (+17 more)

### Community 32 - "workspace-report.test.mts"
Cohesion: 0.11
Nodes (30): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), main(), newCount() (+22 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (23): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+15 more)

### Community 35 - "types.mts"
Cohesion: 0.05
Nodes (26): MAX_WORKERS, base, here, Launched, boundedClose(), cleanupError(), closedChildren, nodeNet (+18 more)

### Community 36 - "review-bench.test.mts"
Cohesion: 0.12
Nodes (19): CANARY, checkGitScenario(), Env, git(), gitScenario(), GUARD_GIT, here, markerProgram() (+11 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.09
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.04
Nodes (51): Consequences, Decision, Decision: how Orca starts automatically on workflow phases, Summary, Dependencies, Entity: Orca Policy loader (`.project/orchestration.json`), Interactions, Key APIs (+43 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.09
Nodes (29): ADMIT_BUDGET_MS, admitDiff(), AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder, EntryKind (+21 more)

### Community 40 - "main"
Cohesion: 0.13
Nodes (53): hasRawHook(), hooksDir(), checkUsedAgainstSnapshot(), readSnapshotFile(), errorCodes, ModelsConfig, runWorkflow(), inspectWorkflowEnv() (+45 more)

### Community 41 - "Issue: making a shared reader treat a symlink as "absent" turned its writer into a data-destroyer"
Cohesion: 0.09
Nodes (22): Decision: shared compaction recovery context and trusted directories, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Issue: making a shared reader treat a symlink as "absent" turned its writer into a data-destroyer, Prevention, Root Cause, Solution (+14 more)

### Community 42 - "facts-sql.mts"
Cohesion: 0.12
Nodes (23): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+15 more)

### Community 43 - "Pattern: When aggregates can be undone, store where each record was counted, and never clamp"
Cohesion: 0.05
Nodes (51): Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary, Issue: a forced-fold loop spins on a hand-edited frontier, Prevention, Root Cause, Solution (+43 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.10
Nodes (19): `AGENTS.md` project specifics (project root), `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If no context documents exist (first-time mode):, Important Rules, `.project/context/architecture.md`, `.project/context/product.md`, `.project/context/stack.md` (+11 more)

### Community 45 - "workflow-metrics-state.mts"
Cohesion: 0.05
Nodes (73): usageState(), activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode() (+65 more)

### Community 46 - "orca-preflight.mts"
Cohesion: 0.07
Nodes (37): refusal(), absolutePathEntries(), byteLength(), CALL_TIMEOUT_MS, CALLS, cli(), Context, DEFAULT_ENGINE_RANGE (+29 more)

### Community 47 - "skill-vendors.test.mts"
Cohesion: 0.10
Nodes (17): BUNDLE, captureDeps(), { context, readRegistry }, __dirname, { discoverVendors, externalSkillReport, cursorMirrors }, fixture(), git(), MirrorReport (+9 more)

### Community 48 - "hasBundleSetup"
Cohesion: 0.07
Nodes (33): hasBundleSetup(), isProjectFile(), Code review: greenfield-kickoff B1 (read-only), Finding 1 — `must-fix`, Finding 2 — `should-fix`, Findings, Instructions review (`SETUP.md` + setup skill, with `DOCS.patch`), Known recorded/accepted/deferred — not reported (per task) (+25 more)

### Community 49 - "loadConfig"
Cohesion: 0.09
Nodes (37): Dispatch core (opt-in, library only), inspectExisting(), errorCode(), inspectConfig(), inspectPath(), loadConfig(), missing(), oexLock() (+29 more)

### Community 50 - "runtime.test.mts"
Cohesion: 0.05
Nodes (30): Guards and Fixes, withCli(), write(), modelsToon(), adapters, commandFixture(), delay(), direct() (+22 more)

### Community 51 - "skill-defaults.mts"
Cohesion: 0.13
Nodes (19): CatalogEntry, cli(), CliOptions, defaultDeps(), defaultRegistry, DefaultReport, isRecord(), loadLegacyModes() (+11 more)

### Community 52 - "workflow-metrics-state.test.mts"
Cohesion: 0.08
Nodes (32): FsConstants, name(), recordDroppedCapture(), SCHEMA_VERSION, apply(), at(), capture(), credited() (+24 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.09
Nodes (25): CASE_STATUS, CaseSpec, Context, Criterion, Dataset, deps, Evidence, Files (+17 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (47): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+39 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (73): Agg, Availability, Bounds, cells(), child(), count(), entries(), exactPhase() (+65 more)

### Community 56 - ".project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md"
Cohesion: 0.11
Nodes (17): Issue: a temp-fixture helper that realpaths its result silently voids a macOS alias guard, Prevention, Related, Root Cause, Solution, Summary, Pattern: keep the fake's guarantee the same as the thing it replaces, Related Patterns (+9 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (67): Failure mode this prevents, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare() (+59 more)

### Community 58 - "flow-report.mts"
Cohesion: 0.15
Nodes (29): REASONS, Format, renderFormats(), applyReport(), Collected, collectSources(), failure(), inspectOwned() (+21 more)

### Community 59 - "toon-convert.test.mts"
Cohesion: 0.18
Nodes (16): readDataFile(), dataEquals(), Conversion, convertOne(), formatMeasure(), main(), measure, deps (+8 more)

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
Cohesion: 0.15
Nodes (19): defaultDeps(), frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource (+11 more)

### Community 64 - "Rule: workflow-only data that agents load starts as TOON"
Cohesion: 0.40
Nodes (5): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold), What to do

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
Cohesion: 0.10
Nodes (21): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, git(), INSTALLED_AGENTS (+13 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.09
Nodes (37): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+29 more)

### Community 71 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 72 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.10
Nodes (21): Compaction record: workflow-usage-metrics, Section 10: deviations.md#d3-audit-hardening-and-path-check-boundary, Section 11: deviations.md#d4-coupled-modules-and-explicit-schema-validation, Section 12: log.md#2026-10-08-s1-start, Section 13: log.md#s1-verification-attempt-1, Section 14: log.md#s1-compatibility-run, Section 15: log.md#s1-exit-evidence-complete, Section 16: log.md#s2-start-approved (+13 more)

### Community 73 - "Pattern: Allow-list untrusted labels at ingest, and again at the place they are rendered"
Cohesion: 0.05
Nodes (44): Consequences, Decision, Decision: how token metrics record and report vendor, model, agent, effort and skill, References, Summary, Issue: A hook that fires at launch was counted as a completion, so async agents counted twice, Prevention, Related (+36 more)

### Community 74 - "orca-diff-admit.test.mts"
Cohesion: 0.11
Nodes (14): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+6 more)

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
Cohesion: 0.03
Nodes (78): blocked(), blockedText(), deps, fixture(), run(), PHASES, repo, script (+70 more)

### Community 79 - ".claude/skills/add-skill/SKILL.md"
Cohesion: 0.11
Nodes (15): Add Skill, files(), walk(), Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle (+7 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (21): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+13 more)

### Community 81 - "orca-reconcile.test.mts"
Cohesion: 0.10
Nodes (17): outcome(), CheckSpec, CATALOG, complete(), deps, ENV, Fixture, git() (+9 more)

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
Cohesion: 0.13
Nodes (30): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Formatting installed content, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages (+22 more)

### Community 86 - "orca-reconcile.mts"
Cohesion: 0.14
Nodes (19): GIT_HARDENING, WorktreeRef, AttemptResult, AttemptState, CHECK_DEFINITIONS, CheckResult, claimsMatch(), commandAcceptable() (+11 more)

### Community 87 - "orca-launch-gate.mts"
Cohesion: 0.09
Nodes (29): OpenCode agent id, request ids and releasing workers, BriefResult, buildWorkerEnv(), CONTROL, defaultDeps(), Env, InstalledAgentsOptions, Json (+21 more)

### Community 88 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.03
Nodes (67): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Decision, Decision: workflow checks treat the checked project as data (+59 more)

### Community 89 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (11): BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel(), SQLITE_0 (+3 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.10
Nodes (35): Setup Validator, CONFIG_FILE, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf() (+27 more)

### Community 92 - "createLedger"
Cohesion: 0.22
Nodes (25): settleWithoutEvidence(), canonical(), createLedger(), acquireIntegration(), acquireLock(), claim(), claimUnlocked(), inspectFile() (+17 more)

### Community 93 - ".project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md"
Cohesion: 0.13
Nodes (15): Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run, Limits (kept), Summary, Fix and rule, Issue: a worker that fails before it is claimed never gains load, so least-load picks it every time, Symptom, How to apply (+7 more)

### Community 94 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.10
Nodes (20): Acknowledged (log.md), Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch) (+12 more)

### Community 96 - ".project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md"
Cohesion: 0.14
Nodes (15): Alternatives Considered, Consequences, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status, When to Revisit (+7 more)

### Community 97 - "Plan: connected-memory-consolidation"
Cohesion: 0.14
Nodes (14): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+6 more)

### Community 98 - "config.mts"
Cohesion: 0.06
Nodes (45): unsupportedVersion(), CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, expectBoolean() (+37 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.07
Nodes (47): accountFiles(), bodyHashOf(), checkEntry(), CLASSES, destinationRefusal(), Disposition, DISPOSITIONS, DONE_WORK_FILE (+39 more)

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

### Community 106 - "runDirect"
Cohesion: 0.07
Nodes (47): prompt(), evaluateLaunch(), isWorkerContext(), Receipt, ACTIVE_DISPATCH, ACTIVE_WORKER, blocked(), Budget (+39 more)

### Community 107 - "/impact — Impact Analysis"
Cohesion: 0.06
Nodes (29): impact, 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate (+21 more)

### Community 108 - "Rollback Plan: [Feature Name]"
Cohesion: 0.15
Nodes (12): Code rollback:, Communication, Deployment Steps, If feature-flagged:, If schema change involved:, Notes, Post-Rollback, Pre-Deployment Checklist (+4 more)

### Community 109 - "Design: [Feature Name]"
Cohesion: 0.15
Nodes (12): Component Design, Data Model Changes, Design Decisions, Design: [Feature Name], Files to Create/Modify, Implementation Steps, Open Questions, Overview (+4 more)

### Community 110 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 111 - "project-state.test.mts"
Cohesion: 0.12
Nodes (24): manifest(), toon(), main(), MAX_SCAN_DEPTH, MAX_SCAN_ENTRIES, accessSync(), addFile(), bundle (+16 more)

### Community 112 - "installed-upgrade.test.mts"
Cohesion: 0.17
Nodes (19): SYNCED_DIRS, baseline(), command(), deps, durableHashes(), exists(), flags, git() (+11 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (45): DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveRefs(), DeriveResult, dropHubTargets(), extractPathMentions() (+37 more)

### Community 114 - "token-report.test.mts"
Cohesion: 0.13
Nodes (11): Dimensions, Flows, Snapshot, main(), here, Loose, Nested, SnapshotParts (+3 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+3 more)

### Community 116 - "orca-dispatch.mts"
Cohesion: 0.04
Nodes (70): Assignment, blockedAssignment(), buildAdmit(), classifyLiveness(), collectReport(), defaultDeps(), dispatchIdOf(), DispatchOptions (+62 more)

### Community 117 - "stuck-uphill-detector.mts"
Cohesion: 0.30
Nodes (13): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+5 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "Audit — greenfield-kickoff part A"
Cohesion: 0.05
Nodes (31): Audit — greenfield-kickoff part A, Code reviewer, cycle 1, Code reviewer, cycle 2, Cross-pitch conflict checker, Eval gate, Eval runner, Evidence, Findings (+23 more)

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

### Community 125 - ".claude/skills/bundle-sync/SKILL.md"
Cohesion: 0.15
Nodes (8): Bundle Sync, Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons, ts-runtime-injection

### Community 126 - "/setup — Project Setup & Context Generation"
Cohesion: 0.11
Nodes (19): `AGENTS.md` project specifics (project root), `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If no context documents exist (first-time mode):, Important Rules, `.project/context/architecture.md`, `.project/context/product.md`, `.project/context/stack.md` (+11 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.07
Nodes (36): ATTEMPT_PREFIX, authorizedPathsOverlap(), ClaimResult, Dir, INTEGRATION_LOCK, LEDGER_DIR_PARTS, LedgerLease, LedgerPatch (+28 more)

### Community 128 - "result.md"
Cohesion: 0.14
Nodes (10): Answers, Independent check: **not passed**, Best possible case for this batch, Load test: **failed**, Today, With the compact form, Golden cases, Pilot result: **stop** (+2 more)

### Community 129 - "entry.mts"
Cohesion: 0.07
Nodes (48): discover(), FULL_ROOTS, launch, main(), Options, parseArgs(), select(), execute() (+40 more)

### Community 130 - "opencode-plugin.test.mts"
Cohesion: 0.11
Nodes (12): Event, here, PluginRun, pluginUrl, snapshot(), snapshotOf(), testDeps, ToolHook (+4 more)

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.14
Nodes (26): asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource, CLI_BY_MANAGER, diffSanity() (+18 more)

### Community 134 - "toon-machine-data"
Cohesion: 0.07
Nodes (27): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+19 more)

### Community 135 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 136 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 137 - ".claude/skills/setup/SKILL.md"
Cohesion: 0.05
Nodes (29): setup, Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status (+21 more)

### Community 138 - "skill-sync.mts"
Cohesion: 0.09
Nodes (25): checkCollisions(), CONFIG_NAMES, { context, digest, json, snapshot, readRegistry, transact, resolveFile }, defaultDeps(), discoverFormatter(), { discoverVendors, adapters }, formatFiles(), FormatResult (+17 more)

### Community 139 - "orca-launch-gate.test.mts"
Cohesion: 0.11
Nodes (19): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+11 more)

### Community 140 - "data-file.mts"
Cohesion: 0.13
Nodes (27): candidates(), checkJsonValue(), dataFileErrorCodes, DataFormat, DataReadResult, DataRefusal, DataWriteResult, errno() (+19 more)

### Community 141 - "add-skill.mts"
Cohesion: 0.12
Nodes (22): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+14 more)

### Community 142 - "orca-dispatch.test.mts"
Cohesion: 0.08
Nodes (37): ORCA_TIMEOUT_MARGIN_MS, agentOf(), agentsOf(), assertRequestRefusal(), assigned(), base(), Behaviour, done() (+29 more)

### Community 143 - "Issue: a skill installed in the source checkout ships to every synced project as a broken orphan"
Cohesion: 0.04
Nodes (54): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Issue: a new install kept this bundle's own project description and passed validation, Prevention, Root Cause, Solution (+46 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.07
Nodes (38): boundedInteger(), cli(), Coordinator, defaultDeps(), errorCode(), hasKeys(), inspectPath(), isRecord() (+30 more)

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

### Community 149 - "orca-assign.mts"
Cohesion: 0.21
Nodes (16): eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer(), PickInput (+8 more)

### Community 150 - "test-helpers.mts"
Cohesion: 0.06
Nodes (37): adapterDeps(), FakeNet, here, Holder, LOCK_MODULE, runtimeDir, startAdapterHolder(), startHolder() (+29 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "upgrade.test.mts"
Cohesion: 0.15
Nodes (18): Beyond the core pipeline, The pipeline, assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig() (+10 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "orca-contract.mts"
Cohesion: 0.10
Nodes (32): buildSnapshot(), byteLength(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot, diffContract() (+24 more)

### Community 155 - "browser-runtime.mts"
Cohesion: 0.15
Nodes (16): BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps(), defaultRegistry (+8 more)

### Community 156 - "connected-memory-consolidation"
Cohesion: 0.11
Nodes (12): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Remaining work: connected-memory-consolidation, Approval and closure, Exceptions and open items carried forward (none waived silently), Followups and what stays un-bet, Shipped: connected-memory-consolidation, Track receipts (+4 more)

### Community 157 - ".claude/skills/dependency-security/SKILL.md"
Cohesion: 0.13
Nodes (11): Dependency Security, After Approved Remediation, Dependency Security, Output, Procedure, Safety Rules, After Approved Remediation, Dependency Security (+3 more)

### Community 158 - "Bug: [Short Description]"
Cohesion: 0.22
Nodes (8): Affected Files, Bug: [Short Description], Description, Environment, Expected Behavior, Fix, Reproduction Steps, Root Cause

### Community 159 - "createProjectFacts"
Cohesion: 0.18
Nodes (29): Project depth (pitch `state-project-depth`), createProjectFacts(), chooseSource(), database(), detectSources(), discoverWorkspaces(), expandWorkspace(), fileExists() (+21 more)

### Community 160 - "consolidation-migrate.mts"
Cohesion: 0.08
Nodes (48): Change, ensureDirectory(), errorCode(), inspect(), legacyInventory(), main(), MAX_MIGRATION_FILES, MAX_TEMPLATE_BYTES (+40 more)

### Community 161 - "orca-start-codex-hook.mts"
Cohesion: 0.23
Nodes (12): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), blockedLine(), main() (+4 more)

### Community 162 - "browser-runtime.test.mts"
Cohesion: 0.17
Nodes (15): commit(), failed, Fake, fixture(), git(), here, install(), ok (+7 more)

### Community 163 - "Source-review supplement: agent-model-sweep"
Cohesion: 0.18
Nodes (12): extractAgentProfile(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits, Historical contradictions, Knowledge and lessons, No-gos and resolved rabbit holes (+4 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "Source-review supplement: instruction-compression"
Cohesion: 0.12
Nodes (16): Baseline experiment and S1 amendment, Delivered scope, Historical contradictions, Native observation and measurements, No-gos, rabbit holes and limits, Open items, Operational lessons, Plan, boundary and exit contract (+8 more)

### Community 167 - "Changelog"
Cohesion: 0.07
Nodes (27): [1.1.0] - 2026-09-23, [2.18.1] - 2026-10-08, [2.20.1] - 2026-10-08, [2.27.0] - 2026-10-16, [2.28.0] - 2026-10-16, [2.36.0] - 2026-10-20, [2.42.0] - 2026-10-22, [2.43.0] - 2026-10-22 (+19 more)

### Community 168 - "orca-run.mts"
Cohesion: 0.11
Nodes (41): dispatchWithRetries(), report(), bad(), checkCatalog(), CliError, collectInput(), Command, COMMANDS (+33 more)

### Community 169 - ".claude/skills/workflow-doctor/SKILL.md"
Cohesion: 0.29
Nodes (3): Workflow Doctor, Workflow Doctor, Workflow Doctor

### Community 170 - "hooks"
Cohesion: 0.15
Nodes (12): _comment, hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart (+4 more)

### Community 171 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.13
Nodes (13): Audit and historical limits, Runtime receipts and ownership, Scope and source discrepancies, Source-review supplement: orca-vendor-dispatch, Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit (+5 more)

### Community 172 - "README.md"
Cohesion: 0.14
Nodes (12): Design notes, Managed-write safety and interrupted compaction, How to improve this flow, Set up, Token Consumption, One source, every vendor, What you get, Bundle-only checks (+4 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 176 - "Pitch: knowledge-distill"
Cohesion: 0.15
Nodes (13): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Evaluation (AI-prompt scope), Knowledge consulted, No-gos (this pitch), Pitch: knowledge-distill, Problem, Rabbit holes (+5 more)

### Community 177 - "skill-defaults.test.mts"
Cohesion: 0.12
Nodes (10): BUNDLE, Canonical, Check, Checks, { externalSkillReport }, Fake, here, IN_BUNDLE_REPO (+2 more)

### Community 178 - "Task 1: re-run in `<eval>/rerun`"
Cohesion: 0.14
Nodes (13): Checks, Content changes from the refresh, Exact question I would ask, Files written (all under `<eval>/rerun`), Not done, Note on the task brief, Observations about the skill, Route taken (+5 more)

### Community 179 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 180 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.12
Nodes (18): isRealPitchDirectory(), resolvePhaseContext(), staysUnderRoot(), What shipped, A1 prerequisite, Delivered behavior, Historical contradictions, Limits and open items (+10 more)

### Community 181 - "Steps"
Cohesion: 0.12
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 182 - ".claude/skills/cooldown/SKILL.md"
Cohesion: 0.11
Nodes (13): Cooldown, Activities (in order), Cooldown, Output, Per-item approval, Transition, When to use, Activities (in order) (+5 more)

### Community 183 - "pitch-archive.test.mts"
Cohesion: 0.26
Nodes (14): overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2(), killMidTransaction(), placeLedger() (+6 more)

### Community 184 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 185 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 186 - "Ship pitch"
Cohesion: 0.29
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 187 - "bundle-sync.mts"
Cohesion: 0.06
Nodes (71): argValue(), BaseLookup, classify(), codeOf(), colors, commandFailure(), Digest, Flagged (+63 more)

### Community 188 - "Plan: greenfield-kickoff, part B1 (make detection reachable)"
Cohesion: 0.15
Nodes (13): B1-S1, B1-S2, Blast radius, Exit criteria, Living-spec deviations log, Owner decisions (2026-11-27), Part B1 at `/ship-pitch`, Plan: greenfield-kickoff, part B1 (make detection reachable) (+5 more)

### Community 189 - "Security Reviewer"
Cohesion: 0.12
Nodes (16): 1. Initial Scan, 2. OWASP Top 10 Check, 3. Code Pattern Review, Analysis Commands, Common False Positives, Core Responsibilities, Emergency Response, Hard rules (always apply, no exceptions) (+8 more)

### Community 190 - "Source-review supplement: state-deep-evidence"
Cohesion: 0.12
Nodes (16): Audit and owner decisions, Audit chronology, Build log highlights, Critique rulings, Design decisions, Historical contradictions, Incidents, Knowledge and followups (+8 more)

### Community 191 - "Plan: knowledge-distill"
Cohesion: 0.17
Nodes (12): Exit criteria per scope (machine-checkable), Living-spec deviations log, Parallel dispatch plan, Plan: knowledge-distill, Risks (inherited from pitch rabbit holes), S0, S0 pilot, S1 (+4 more)

### Community 192 - "Codex Orca coordinator parity: retained source evidence"
Cohesion: 0.20
Nodes (10): Audit method and attribution, Codex Orca coordinator parity: retained source evidence, Coverage and guard lessons, Findings and dispositions, Historical discrepancies and durable drift, Host and bootstrap limits, Knowledge and followups, Per-review evidence limits (+2 more)

### Community 193 - "Setup behaviour run"
Cohesion: 0.09
Nodes (22): Appendix A: Step 1 file list, Check output (exact), Check output (exact), Check output (exact), Commands, in order (from `<P>/code`), Commands, in order (from `<P>/empty`), Commands, in order (from `<P>/starter`), Files created or changed (+14 more)

### Community 194 - "Compaction record: readme-split"
Cohesion: 0.12
Nodes (14): Audit evidence and exclusions, Checker limits and review provenance, Documentation ownership, Source-review supplement: readme-split, Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+6 more)

### Community 195 - "Source-review supplement: token-attribution"
Cohesion: 0.18
Nodes (15): leafCount(), leastRecentPitch(), resolveFlow(), routedTo(), From token-attribution (2026-10-19), Audit history, Build notes, Deviations (+7 more)

### Community 196 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

### Community 197 - "Source-review supplement: fix-instruction-conflicts"
Cohesion: 0.25
Nodes (8): Findings and owners, Historical limits, Knowledge and durable owners, No-gos, Review chronology, Source-review supplement: fix-instruction-conflicts, Validation pass, Verification and evidence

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

### Community 202 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 203 - "validate.test.mts"
Cohesion: 0.09
Nodes (23): ADAPTERS, boundaryFindings(), files, root, SKIP, sources, testDeps, tmpdir() (+15 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - "post-edit-check.mts"
Cohesion: 0.20
Nodes (11): check(), fileUrl(), loadTypescript(), main(), Plain, resolveMain(), Fake, projectWithTypescript() (+3 more)

### Community 206 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.18
Nodes (11): slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Live harness and matrix, Review rounds, Scope and contract (+3 more)

### Community 207 - "Optional Orca vendor policy"
Cohesion: 0.14
Nodes (15): claude(), Automatic start (every workflow phase), CLI, grader and live-smoke status, Codex startup and coordinator preparation, Contract check, Explicit runtime inspection, Inspect without execution, `integrations.orca` in `ai-workflow.toon` (schemaVersion 3) (+7 more)

### Community 208 - "harnesses.md"
Cohesion: 0.21
Nodes (7): Decision: TOON subset grammar for `ai-workflow.toon`, Line/column contract, Migration rule, Rejection modes, Spec version, Subset grammar, vendor-model-toon

### Community 209 - "workflow-doctor.test.mts"
Cohesion: 0.13
Nodes (19): captureSettings(), urlPath(), bunProbe, CaptureGroup, captureMiswirings, captureSettings(), captureWiring(), Check (+11 more)

### Community 210 - "setup-validator.test.mts"
Cohesion: 0.07
Nodes (22): Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes: Prove the Test Can Fail, Mocking Discipline, Testing Checklist for New Features, Testing Rules, The Testing Rule: Test as You Build (+14 more)

### Community 212 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 213 - "skill-vendors.mts"
Cohesion: 0.14
Nodes (17): context(), Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults, discoverVendors() (+9 more)

### Community 214 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.11
Nodes (17): Knowledge Graph, Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes, Responsibilities (+9 more)

### Community 215 - "changelog.test.mts"
Cohesion: 0.17
Nodes (21): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+13 more)

### Community 216 - "Phase 1: Plan"
Cohesion: 0.04
Nodes (40): Plan, 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order) (+32 more)

### Community 217 - "Pitch Compress"
Cohesion: 0.17
Nodes (12): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+4 more)

### Community 219 - "convertV2"
Cohesion: 0.15
Nodes (14): Built, convertV2(), ConfigModel, Why, Follow-ups and historical limits, Historical contradictions, Audit and review chronology, Delivered behavior (+6 more)

### Community 220 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 221 - "add-skill.test.mts"
Cohesion: 0.22
Nodes (12): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, fixture(), git(), here (+4 more)

### Community 222 - "validateReport"
Cohesion: 0.27
Nodes (9): criteriaOf(), fixture(), problemsAfter(), sha(), validateReport(), vectorSha(), dataset(), Skeptic findings: greenfield-kickoff (read-only; nothing was executed against an empty install) (+1 more)

### Community 223 - "skill-sync.test.mts"
Cohesion: 0.23
Nodes (10): execFileSync(), captureDeps(), { context, snapshot }, fixture(), git(), here, installFakePrettier(), sourceRepo() (+2 more)

### Community 224 - "legacy-upgrades/orca-vendor-orchestration.md"
Cohesion: 0.18
Nodes (9): Closure and provenance, Configuration and coordination boundaries, Historical feasibility, Source-review supplement: orca-vendor-orchestration, Validation boundaries, Compaction record: orca-vendor-orchestration, Section 1: pitch.md#no-gos, Section 2: pitch.md#rabbit-holes (+1 more)

### Community 225 - "isBundleSetup"
Cohesion: 0.17
Nodes (12): isBundleSetup(), 04-greenfield-kickoff B1 vs 05-workspace-recovery — **disjoint**, 04-greenfield-kickoff B1 vs 06-workflow-v3-rollout — **adjacent (downstream consumer)**, 04-greenfield-kickoff B1 vs 07-archify-local-library — **adjacent (co-writer of the same files)**, 1. Conclusion first, 2. What the change touches, 4. Overlap classification, per pitch, with the ownership line, 5. Unverified items (+4 more)

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit"
Cohesion: 0.14
Nodes (12): Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists, agent (+4 more)

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.12
Nodes (16): Token Consumption Collector, partial(), Exit criteria per scope (machine-checkable, ≥1 per scope), P1-S1 — Relations manifest reader + validator, P1-S1b — Project-local overlay and registry exemption (so installed projects pass `--check`), P1-S2 — Derived path-reference edges, P1-S3 — Populate `relations.toon`, P1-S5 — Acceptance, docs, release record (+8 more)

### Community 229 - "Source-review supplement: toon-machine-data"
Cohesion: 0.20
Nodes (9): The Pattern, Build decisions and deviations, Followups, Historical limits, Inventory and no-go decision, Lessons and rabbit holes, Scope and limits, Source-review supplement: toon-machine-data (+1 more)

### Community 230 - "resolveMode"
Cohesion: 0.33
Nodes (6): extractInvocationArg(), resolveMode(), Decision, Related, Solution, Symptoms

### Community 232 - "Pitch: greenfield-kickoff"
Cohesion: 0.20
Nodes (10): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Evaluation (AI-prompt scope), Knowledge consulted, No-gos (this pitch), Pitch: greenfield-kickoff, Problem, Rabbit holes (+2 more)

### Community 233 - "transcript-usage.mts"
Cohesion: 0.19
Nodes (15): TranscriptRead, admit(), claudeProjects(), count(), field(), isObject(), MessageUsage, parse() (+7 more)

### Community 234 - "usableShape"
Cohesion: 0.35
Nodes (13): hasFields(), isCount(), isCountOrNull(), isObject(), isStoredFlow(), isStoredRecord(), isText(), routingResolves() (+5 more)

### Community 235 - "Pitch compaction: retained delivery and safety history"
Cohesion: 0.29
Nodes (7): Audit failures, fixes and confidence, Build verification and unique lessons, Followups, version and later narrative, Pitch compaction: retained delivery and safety history, Preservation and deletion contract, Scope and eligibility, Shared machinery and generated context

### Community 237 - "Phase 5: Cooldown"
Cohesion: 0.14
Nodes (14): 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order), Adaptive frequency (+6 more)

### Community 238 - "Shipped: connected-process-graph"
Cohesion: 0.18
Nodes (11): Approval and closure, Approval receipt (p1.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P1 connected-process-graph, Scope reconciliation (+3 more)

### Community 239 - "Build log: greenfield-kickoff (part A)"
Cohesion: 0.15
Nodes (13): 2026-11-27 A1: real installs reported `unclear`, 2026-11-27 A2: neither documented install route can report `empty` (blocker, plan assumption), 2026-11-27 A2 resolution and evidence, 2026-11-27 A leftover OpenCode service made the verifier fail, 2026-11-27 Audit, 2026-11-27 B1 audit, 2026-11-27 B1 build, A1 evidence (coordinator-run, final code) (+5 more)

### Community 240 - "bundle-sync.test.mts"
Cohesion: 0.16
Nodes (23): ADD_SKILL, commit(), __dirname, exists(), fixture(), git(), mutatedScript(), read() (+15 more)

### Community 241 - "Bundle default skills"
Cohesion: 0.25
Nodes (8): Browser runtime, Bundle default skills, Caveman mode, Compress guard, Coverage: every skill and every agent, Existing projects (upgrading from an older bundle version), Token-usage attribution, Verification

### Community 242 - "orca-vendors.md"
Cohesion: 0.09
Nodes (16): Audit, Ship pitch, Audit, Execute, Optional Orca coordination, Fix, Issue: copied instructions drifted into contradictions that changed agent behavior, Root cause (+8 more)

### Community 243 - "orca-evidence.test.mts"
Cohesion: 0.18
Nodes (10): copy(), deps, entries, ENTRY, Fixture, git(), POSITIVE, proven() (+2 more)

### Community 244 - "facts-project.mts"
Cohesion: 0.10
Nodes (21): Depth, Fact, Facts, INERT, Limits, REPORT_DIRECTORY, Status, STATUSES (+13 more)

### Community 245 - "Audit — greenfield-kickoff part B1"
Cohesion: 0.14
Nodes (14): Audit — greenfield-kickoff part B1, Code reviewer, Cross-pitch conflict checker, Cycle 2 (requested by the owner), Eval gate, Eval runner, Eval runner, cycle 2, Evidence (+6 more)

### Community 246 - "workflow-capture.mts"
Cohesion: 0.05
Nodes (60): directory(), Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent (+52 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (68): AcceptedGap, assertPlainPath(), buildLedger(), checkDestination(), classify(), CliOptions, codeOf(), commitLedger() (+60 more)

### Community 248 - "parseRange"
Cohesion: 0.22
Nodes (9): engineRange, parseRange(), Followups, Historical verification, Limits and no-gos, Problem and design, Scopes and behavior, Source-review supplement: orca-engines-range (+1 more)

### Community 249 - "Source-review supplement: orca-role-pools"
Cohesion: 0.22
Nodes (9): Critique findings, Incidents, Knowledge and lessons, No-gos and resolved rabbit holes, Problem and owner decisions, Shipped scope, Source-review supplement: orca-role-pools, Upgrade note (+1 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "knowledge"
Cohesion: 0.12
Nodes (16): knowledge(), Step 5b: Build the Knowledge Graph, What this project uses, Step 5b: Build the Knowledge Graph, 1. Is the "disconnected files" problem real?, 2. What already works (extend, do not replace), 3. What fails the brief, 4.1 Process connections (capability 1) (+8 more)

### Community 252 - "Runs"
Cohesion: 0.50
Nodes (3): Runs, Structure, Who writes here

### Community 253 - "Plan: greenfield-kickoff"
Cohesion: 0.14
Nodes (14): A1: project-state detector, A2: `/setup` routing and definition preservation, Blast radius (impact), Detector output contract (fixed here so A1 and A2 can run in parallel), Entry condition (before `/build` of part A), Exit criteria per scope (machine-checkable), Living-spec deviations log, Parallel dispatch plan (+6 more)

### Community 254 - "Shipped: consolidation-schemas"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2a.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2a consolidation-schemas, Scope reconciliation (+2 more)

### Community 255 - "planted-entry.md"
Cohesion: 0.18
Nodes (8): Batch, Context, Pattern, Pattern: when a person must judge each file, give each file its own ledger entry, Independent check of the excerpt retry, Load and remaining evidence, Results, Revised excerpt text

### Community 256 - "fail"
Cohesion: 0.24
Nodes (11): DataError, fail(), parseCells(), parseData(), parseScalar(), Reader, readHeader(), readKey() (+3 more)

### Community 257 - "Phase 4: Ship"
Cohesion: 0.14
Nodes (14): 1. Final verification (mandatory), 2. Pitch ↔ implementation reconciliation → SHIPPED.md, 3. Knowledge extraction (mandatory, structured), 4. Status compaction (≤100 lines hard cap), 5. Followups handling, 6. Doc updates (conditional, recorded), Activities (in order), Confirmation gate (+6 more)

### Community 258 - "Shipped: installed-sync"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2d.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2d installed-sync, Scope reconciliation (+2 more)

### Community 259 - "Project state report: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2 and destructive-reader regression, Audit cycle 3 and final confidence, Build verification and test-caught defects, Followups, knowledge and later history, Project state report: retained source detail, Report contract and authorities, Scope, vendor requirements and no-gos (+1 more)

### Community 260 - "AGENTS.md"
Cohesion: 0.13
Nodes (13): Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+5 more)

### Community 261 - "Done Work"
Cohesion: 0.11
Nodes (18): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, archify-replaces-state — shipped 2026-11-23, connected-memory-consolidation — shipped 2026-10-23, Done Work, fix-bun-project-preload — shipped 2026-11-27, fix-graphify-knowledge-query — shipped 2026-11-26 (+10 more)

### Community 262 - "re-shape-retrieval.md"
Cohesion: 0.19
Nodes (5): Cross-pitch projection: 03-knowledge-distill re-shape-retrieval, Selective routing eval critique, Skeptic critique of selective source loading, Hill chart for selective source loading, Knowledge distill parked

### Community 263 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 264 - "Pattern: Warn text patches need their own test assertion"
Cohesion: 0.25
Nodes (8): Examples in Codebase, Pattern: Warn text patches need their own test assertion, Related Patterns, Summary, The Pattern, What happened, When NOT to Use, When to Use

### Community 266 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 267 - ".project/knowledge/decisions/effective-sync-bases-and-bounded-font-discovery.md"
Cohesion: 0.05
Nodes (39): Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix (+31 more)

### Community 268 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 269 - "flow-render.mts"
Cohesion: 0.09
Nodes (33): TokenCell, Cellish, checked(), esc(), FILE_NAMES, flatten(), GENERATOR, MARKER_LINE() (+25 more)

### Community 270 - "Phase 2: Build"
Cohesion: 0.13
Nodes (15): Adaptive gate, Bug-fix variant, Confirmation gate (when the overview's `/build end` row says gated: big-batch, bug-fix, hotfix), Inline UX 5-question check (UI scopes only), log.md and deviations.md discipline, Output, Parallel subagents, Per-scope inner loop (+7 more)

### Community 272 - "SETUP — Portable AI Development Workflow"
Cohesion: 0.11
Nodes (18): 2a — Claude Code, 2b — OpenCode, 2c — Codex, 2d — Cursor, 2e — Other CLI agents, Check project state on first-time setup, Guardrails (apply during setup and after), SETUP — Portable AI Development Workflow (+10 more)

### Community 273 - "Pitch: connected-memory-consolidation"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21, human at /plan Revise), Bet decision, Critique findings, Knowledge consulted, No-gos, Pitch: connected-memory-consolidation, Problem, Solution sketch (breadboard)

### Community 274 - "Compaction record: ts-runtime-injection"
Cohesion: 0.25
Nodes (8): Compaction record: ts-runtime-injection, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 275 - "3. Findings"
Cohesion: 0.12
Nodes (17): 1. Inputs and method, 2. Classification of the other active pitches, 3. Findings, 4. Merge order, 5. Checklist, item by item, 6. Findings summary (severity order), 7. What I tried that did not work, 8. Bottom line (+9 more)

### Community 276 - "docs-links.mts"
Cohesion: 0.21
Nodes (14): anchorsOf(), BrokenLink, checkLinks(), collect(), defaultDeps(), LinkReport, linksOf(), main() (+6 more)

### Community 278 - "workflow-contracts.test.mts"
Cohesion: 0.32
Nodes (5): auditRequirements(), buildRequirements(), { fs, path }, read(), ROOT

### Community 279 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 280 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 282 - "Grader Types"
Cohesion: 0.50
Nodes (4): 1. Code-Based Grader, 2. Model-Based Grader, 3. Human Grader, Grader Types

### Community 283 - "Integration Patterns"
Cohesion: 0.50
Nodes (4): During Implementation, Integration Patterns, Post-Implementation, Pre-Implementation

### Community 284 - "Portable AI Development Workflow"
Cohesion: 0.29
Nodes (7): Checking a project without running its code, Choose the script runtime, Concepts (read this first), Documentation, Orca mode (multi-agent), Portable AI Development Workflow, Set up

### Community 285 - "Distillation retry using question-specific excerpts"
Cohesion: 0.25
Nodes (8): 1. compact a finished pitch and delete its files safely, 2. ledger coverage cap too many files in a pitch folder, 3. retiring a pitch directory that tests still read, Distillation retry using question-specific excerpts, Independent check status, Packets, Result, Revised pilot boundary

### Community 286 - "consolidation"
Cohesion: 0.13
Nodes (15): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, consolidation(), Bundle Sync, Next steps (what a sync cannot do for the project) (+7 more)

### Community 287 - "Setup Validator"
Cohesion: 0.40
Nodes (5): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks

### Community 288 - "Testing"
Cohesion: 0.40
Nodes (5): Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options, Testing, Why some tests stay slow

### Community 289 - "Ship pitch"
Cohesion: 0.29
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 290 - "legacy-upgrade.mts"
Cohesion: 0.09
Nodes (46): projectNames(), readProjectBytes(), readProjectText(), RecordMeta, deriveOutcomeRefs(), destinationPath(), apply(), ApplyOptions (+38 more)

### Community 291 - "Pitch Compress"
Cohesion: 0.14
Nodes (14): decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md (+6 more)

### Community 292 - "index.md"
Cohesion: 0.05
Nodes (47): Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References, Summary, Decisions (28 entries, 28 accepted, 0 superseded, 0 deprecated), Entities (2 entries) (+39 more)

### Community 293 - ".claude/skills/switch/SKILL.md"
Cohesion: 0.18
Nodes (7): switch, Parallel pitches, Steps, /switch — Switch Pitches, Parallel pitches, Steps, /switch — Switch Pitches

### Community 295 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.03
Nodes (79): Consequences, Decision, Decision: how the runtime boundary is validated, Summary, Also seen, Fix, Issue: a scratch copy that cannot load the suite makes three reviewers return INCOMPLETE, Summary (+71 more)

### Community 296 - "Ship knowledge extraction and incident triage"
Cohesion: 0.40
Nodes (4): Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage

### Community 297 - "Audit"
Cohesion: 0.50
Nodes (3): Audit, Execute, Optional Orca coordination

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 299 - "Issue: `test.skip` is a follow-up, not a finish"
Cohesion: 0.13
Nodes (14): Examples in Codebase, Failure mode this prevents, Issue: `test.skip` is a follow-up, not a finish, Prevention, Related Entries, Summary, What happened, Pattern: a golden dataset case counts only when a named test passes — and a skip is not a pass (+6 more)

### Community 304 - "token-consumption.test.mts"
Cohesion: 0.07
Nodes (27): CollectorInput, CompletionRecord, Routing, SNAPSHOT_REVISION, BLOCKS, Claude, COLLECTOR, FakeRun (+19 more)

### Community 307 - "Implementation plan for selective source loading"
Cohesion: 0.29
Nodes (7): Approval, Blast radius, Command and data contract, Exit criteria, Implementation plan for selective source loading, Risks, Scope

### Community 308 - "Re-shape knowledge distill around selective source loading"
Cohesion: 0.15
Nodes (13): Bet decision, Boundaries, Critique findings, Critique round 2 (2026-11-27, Orca), Initial evidence, Knowledge consulted, No-gos (this pitch), Problem (+5 more)

### Community 312 - ".claude/skills/shape-lite/SKILL.md"
Cohesion: 0.07
Nodes (21): shape-lite, Constraints, Inputs (provided by dispatcher), Output structure, Process, Arguments, Guardrails, Shape Lite (+13 more)

### Community 313 - ".project/knowledge/patterns/warn-text-must-be-self-consistent-with-the-code-it-ships.md"
Cohesion: 0.12
Nodes (14): Examples in Codebase, Pattern: Mandatory config files emit one top-level failure, not N per-consumer failures, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use, Examples in Codebase (+6 more)

### Community 316 - ".project/status.md"
Cohesion: 0.07
Nodes (18): checkpoint, resume, /checkpoint — Save Pitch Progress, Steps, /resume — Resume a Pitch, Steps, /checkpoint — Save Pitch Progress, Steps (+10 more)

### Community 318 - "Critique: greenfield-kickoff — eval-regression-projector"
Cohesion: 0.40
Nodes (4): Critique: greenfield-kickoff — eval-regression-projector, Summary, What the golden cases currently catch, What they do NOT catch

### Community 320 - "createNodeDeps"
Cohesion: 0.09
Nodes (27): Call, Entry, fakeHost(), project(), testDeps, tmpdir(), defaultDeps(), commandOf() (+19 more)

### Community 321 - "skill-compress-guard.test.mts"
Cohesion: 0.21
Nodes (8): canCompress(), CompressVerdict, defaultDeps(), PROTECTED_DIRS, pythonAvailable(), resolveReal(), testDeps, Examples in Codebase

### Community 323 - ".claude/agents/architect.md"
Cohesion: 0.04
Nodes (38): fix, 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security (+30 more)

### Community 324 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 327 - "report"
Cohesion: 0.47
Nodes (3): RegistryApi, report, runtimeStatus()

### Community 328 - ".claude/skills/critique/SKILL.md"
Cohesion: 0.04
Nodes (36): Critique, Shape, Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use (+28 more)

### Community 330 - "standalone"
Cohesion: 0.20
Nodes (9): standalone(), Process relations in the graph, greenfield-kickoff: appetite-auditor, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives, P1-S4 — Graphify integration (+1 more)

### Community 332 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.06
Nodes (35): Issue: a killed in-place mutation script leaves the source mutated, Prevention, Resolution, Summary, Pattern: shorten instructions behind a frozen baseline; keep rejected candidates and defer a scope rather than tune it, Summary, Evidence, Pattern: a grader reports executed and unexecuted cases separately (+27 more)

### Community 334 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 335 - "Shipped: greenfield-kickoff, part B1"
Cohesion: 0.20
Nodes (10): Audit, Docs, Knowledge and follow-up, No-gos honored, Open at ship, Part B1 goal, Rabbit holes, Scopes (+2 more)

### Community 338 - "Pattern: retry a launch only on positive proof that the failure left nothing behind"
Cohesion: 0.06
Nodes (35): Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives, Fix, Issue: a `failedStage` that was not a string read as "no failed stage", so an empty residual list looked cleanly retryable, Lesson, Summary (+27 more)

### Community 340 - "Findings"
Cohesion: 0.15
Nodes (12): Checklist G, Findings, High — Bun startup can use project configuration before detection, Low — Unreadable regular files can produce a definitive state, Medium — A manifest in the analyzed install can suppress real project files, Medium — Filename controls reach terminal output and evidence has no safe Markdown representation, Medium — Path-based directory checks leave a symlink race, Medium — The directory entry limit applies after the listing allocation (+4 more)

### Community 345 - "Gate-question comparison"
Cohesion: 0.33
Nodes (5): Gate-question comparison, Limits, Method, Reading, Result

### Community 346 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 347 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 353 - "3. Findings"
Cohesion: 0.22
Nodes (9): 3. Findings, F1 — medium — `SETUP.md` is co-owned by two active pitches and pitch 07 was shaped against text the change replaced, F2 — low — `ai-framework/docs/setup.md` — same region, two writers, contradictory routing sentences, F3 — medium — the detector gains a dependency (`entry-import.mts`) that no active record owns, and keeps one (`consolidation-migrate.mts`) that pitch 06 owns and syncs, F4 — medium — the rollout hand-merge of the new routing text is acknowledged but owned by nobody, and B1's plan carries no exit criterion for it, F5 — medium — on the new folder-in-project route the copied root entry files point at a `SETUP.md` that is not at the project root, and the change decided not to touch them, F6 — low — `_followups.md` and `status.md` are shared append targets of all four active pitches, F7 — low — pitch 05 is disjoint from the change, but its recorded position in the implementation order contradicts its real dependency (+1 more)

### Community 357 - "Pitch: workspace-recovery"
Cohesion: 0.40
Nodes (4): Findings to start from (critique of 2026-11-25, `../02-workspace-slim/critique/`), No-gos (carried), Pitch: workspace-recovery, Problem

### Community 359 - "migrate.test.mts"
Cohesion: 0.28
Nodes (7): fixture(), readFileSync(), settings, sourceSettings, testDeps, tmpdir(), write()

### Community 361 - "Hill chart: knowledge-distill"
Cohesion: 0.40
Nodes (4): Hill chart: knowledge-distill, Hill positions reference, Positions, Stuck-uphill watch

### Community 364 - "/search — Search Project Knowledge"
Cohesion: 0.04
Nodes (41): search, 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default) (+33 more)

### Community 367 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 368 - "Security review: greenfield-kickoff part B1"
Cohesion: 0.25
Nodes (7): 1. HIGH: the source-folder skip never checks the SETUP.md title, so a project can be reported `empty`, 2. LOW: the instructions do not say to quote a renamed source path, Findings, Other things tried that did not break it, Scope notes, Security review: greenfield-kickoff part B1, SETUP.md command and instruction changes

### Community 371 - "skills.md"
Cohesion: 0.20
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: archify-local-library, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 378 - "Pitch compaction"
Cohesion: 0.22
Nodes (9): Deletion gate, Evidence retention, Group coverage, Individual judgment, Inventory and records, Live evidence repair, Pitch compaction, Recovery (+1 more)

### Community 382 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 383 - ".claude/agents/build-error-resolver.md"
Cohesion: 0.06
Nodes (25): test-strategy, 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T (+17 more)

### Community 384 - ".project/knowledge/decisions/legacy-upgrade-drift-acceptance-binds-both-versions.md"
Cohesion: 0.18
Nodes (8): Consequences, Context, Decision, Decision: accept reviewed destination drift by binding both versions, Containment, Issue: broad review search crossed a per-slug archive authorization boundary, Observation and uncertainty, Prevention

### Community 386 - "Source-review supplement: state-fragment-sanitizer"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Design decisions, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-fragment-sanitizer, Standing constraints (+2 more)

### Community 388 - ".project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md"
Cohesion: 0.40
Nodes (4): Issue: lint-clean outcome records did not prove navigable retained content, Observation, Prevention, Resolution

### Community 394 - "Automated selective loading pilot"
Cohesion: 0.50
Nodes (4): Automated selective loading pilot, Scope of the result, What ran, Words loaded

### Community 397 - "metrics-lock.mts"
Cohesion: 0.15
Nodes (15): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+7 more)

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 412 - "stack.md"
Cohesion: 0.06
Nodes (24): ui-design, AI Language Behavior (if applicable), Hardcoded Copy Policy, Internationalization (i18n) Rules, Key Design, Locale Strategy, Message File Structure, Plurals and Variable Messages (+16 more)

### Community 413 - "isSupportedVersion"
Cohesion: 0.22
Nodes (11): isSupportedVersion(), satisfies(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items (+3 more)

### Community 414 - ".claude/agents/code-reviewer.md"
Cohesion: 0.12
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 444 - "skillDirOfPhase"
Cohesion: 0.48
Nodes (7): cursor(), diskFiles(), loadingProblems(), mutate(), orcaBlock(), wrappers(), skillDirOfPhase()

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 481 - "Issue: tests passed while real installs reported `unclear`"
Cohesion: 0.07
Nodes (25): Issue: tests passed while real installs reported `unclear`, Prevention, Root Cause, Solution, Summary, Symptoms, Examples in Codebase, Pattern: check a project before an install writes into it (+17 more)

### Community 501 - "RuntimeDeps"
Cohesion: 0.07
Nodes (47): Existing, Chain, Prior, AdmittedEntry, AdmittedWorker, applyAdmitted(), ApplyOptions, ApplyResult (+39 more)

### Community 508 - "Workflow usage metrics"
Cohesion: 0.29
Nodes (7): Bounds and failures, Hook-to-event mapping (planned), Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics

### Community 512 - "Live runs: state-ai-authoring"
Cohesion: 0.40
Nodes (4): rejected(), Grading (S9, 2026-10-20), Harness, Live runs: state-ai-authoring

### Community 514 - "cmp"
Cohesion: 0.09
Nodes (25): cmp(), find(), Read-only confirmation, Behaviour run: "read ai-workflow-portable/SETUP.md and set up the workflow", Check output (exact; the last line is from my `echo`), Check output (exact; the last line is from my `echo`), Check output (exact; the last line is from my `echo`), Commands, in order (+17 more)

## Knowledge Gaps
- **4043 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4038 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4445 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **122 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `skill-registry.mts`, `Followups`, `token-consumption.mts`, `pitch-archive.mts`, `flow-report.test.mts`, `workflow-metrics-report.mts`, `orca-start.test.mts`, `review-bench.mts`, `graphify.mts`, `project-state.mts`, `config-migrate.mts`, `workspace-report.test.mts`, `types.mts`, `review-bench.test.mts`, `Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason`, `orca-diff-admit.mts`, `main`, `workflow-metrics-state.mts`, `orca-preflight.mts`, `skill-vendors.test.mts`, `loadConfig`, `runtime.test.mts`, `skill-defaults.mts`, `workflow-metrics-state.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `flow-report.mts`, `toon-convert.test.mts`, `skill-source.mts`, `config-migrate.test.mts`, `orca-run.test.mts`, `graphify-relations.mts`, `facts-project.test.mts`, `orca-diff-admit.test.mts`, `createTestDeps`, `orca-reconcile.mts`, `orca-launch-gate.mts`, `setup-validator.mts`, `Codex handoff — start here`, `config.mts`, `runDirect`, `project-state.test.mts`, `outcome-record.mts`, `orca-dispatch.mts`, `stuck-uphill-detector.mts`, `orca-ledger.mts`, `entry.mts`, `pre-ship-verify.mts`, `skill-sync.mts`, `orca-launch-gate.test.mts`, `data-file.mts`, `add-skill.mts`, `orca-dispatch.test.mts`, `orca-policy.mts`, `test-helpers.mts`, `orca-contract.mts`, `browser-runtime.mts`, `consolidation-migrate.mts`, `orca-start-codex-hook.mts`, `browser-runtime.test.mts`, `orca-run.mts`, `skill-defaults.test.mts`, `bundle-sync.mts`, `validate.test.mts`, `orca-apply.test.mts`, `post-edit-check.mts`, `Source-review supplement: state-ai-authoring`, `workflow-doctor.test.mts`, `setup-validator.test.mts`, `skill-vendors.mts`, `Entity: Graphify (knowledge-graph front end)`, `changelog.test.mts`, `add-skill.test.mts`, `skill-sync.test.mts`, `transcript-usage.mts`, `orca-evidence.test.mts`, `facts-project.mts`, `workflow-capture.mts`, `pitch-compress.mts`, `Compaction record: ts-runtime-injection`, `docs-links.mts`, `legacy-upgrade.mts`, `.project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md`, `token-consumption.test.mts`, `Implementation plan for selective source loading`, `createNodeDeps`, `skill-compress-guard.test.mts`, `report`, `metrics-lock.mts`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Are the 10 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 10 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4043 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skill-registry.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.08985200845665962 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `_followups.md`, `[2.0.1] - 2026-09-23`, `[2.10.0] - 2026-10-07`, `[2.14.0] - 2026-10-08`, `[2.17.0] - 2026-10-08`, `[2.19.1] - 2026-10-08`, `[2.21.0] - 2026-10-09`, `[2.30.0] - 2026-10-17`, `[2.45.0] - 2026-10-22`, `[2.62.0] - 2026-11-28`, `[2.8.5] - 2026-09-26`, `[2.9.0] - 2026-10-07`, `[2.12.0] - 2026-10-08`, `[2.13.0] - 2026-10-08`, `[2.50.1] - 2026-10-23`, `[2.35.0] - 2026-10-20`, `[2.49.0] - 2026-10-23`, `[2.51.0] - 2026-11-23`, `[2.31.8] - 2026-10-19`, `[2.34.0] - 2026-10-19`, `[2.8.6] - 2026-09-28`, `[2.22.3] - 2026-10-09`, `[2.8.3] - 2026-09-26`, `[2.55.0] - 2026-11-25`, `[2.8.4] - 2026-09-26`, `[2.31.5] - 2026-10-18`, `[1.2.1] - 2026-09-23`, `[2.37.0] - 2026-10-20`, `[2.58.1] - 2026-11-26`, `[2.53.0] - 2026-11-24`, `[2.16.0] - 2026-10-08`, `[2.16.2] - 2026-10-08`, `[2.14.1] - 2026-10-08`, `[2.22.0] - 2026-10-09`, `[2.1.0] - 2026-09-23`, `[2.50.2] - 2026-11-23`, `[2.22.2] - 2026-10-09`, `[2.31.3] - 2026-10-18`, `[2.8.2] - 2026-09-26`, `[2.30.1] - 2026-10-17`, `[2.31.2] - 2026-10-18`, `[2.31.0] - 2026-10-17`, `[2.18.0] - 2026-10-08`, `[2.48.1] - 2026-10-22`, `[2.32.1] - 2026-10-19`, `[1.0.0] - 2026-09-23`, `[1.2.0] - 2026-09-23`, `[2.11.0] - 2026-10-08`, `[2.2.0] - 2026-09-23`, `[2.22.1] - 2026-10-09`, `[2.25.0] - 2026-10-16`, `[2.7.0] - 2026-09-25`, `[2.26.0] - 2026-10-16`, `[2.35.1] - 2026-10-20`, `[2.43.1] - 2026-10-22`, `[2.31.6] - 2026-10-19`, `[2.37.1] - 2026-10-20`, `[2.19.0] - 2026-10-08`, `[2.9.1] - 2026-10-07`, `[2.31.1] - 2026-10-18`, `[2.44.0] - 2026-10-22`, `[2.46.0] - 2026-10-22`, `[2.3.0] - 2026-09-24`, `[2.56.0] - 2026-11-25`, `[2.31.7] - 2026-10-19`, `[2.0.0] - 2026-09-23`, `[2.52.0] - 2026-11-23`, `[2.45.1] - 2026-10-22`, `[2.20.0] - 2026-10-08`, `[2.58.0] - 2026-11-26`, `[2.29.0] - 2026-10-17`, `[2.59.2] - 2026-11-26`, `[2.31.4] - 2026-10-18`, `[2.40.0] - 2026-10-21`, `[2.41.0] - 2026-10-22`, `[2.4.0] - 2026-09-25`, `[2.54.0] - 2026-11-24`, `[2.15.0] - 2026-10-08`, `[2.16.1] - 2026-10-08`, `[2.61.0] - 2026-11-28`, `[2.24.0] - 2026-10-16`, `[1.1.1] - 2026-09-23`, `[2.38.0] - 2026-10-21`, `[2.47.0] - 2026-10-22`, `[2.6.0] - 2026-09-25`, `[2.47.1] - 2026-10-22`, `[2.8.0] - 2026-09-25`, `[2.15.1] - 2026-10-08`, `[2.50.0] - 2026-10-23`, `[2.5.0] - 2026-09-25`, `[2.11.1] - 2026-10-08`, `[2.22.4] - 2026-10-09`, `[2.22.5] - 2026-10-09`, `[2.23.0] - 2026-10-16`, `[2.33.0] - 2026-10-19`, `[2.39.0] - 2026-10-21`, `[2.48.0] - 2026-10-22`, `[2.52.1] - 2026-11-24`, `[2.59.3] - 2026-11-27`, `[2.60.0] - 2026-11-27`, `[2.32.0] - 2026-10-19`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `createNodeDeps()` (e.g. with `readStdin()` and `Build decisions and deviations`) actually correct?**
  _`createNodeDeps()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `_followups.md` be split into smaller, more focused modules?**
  _Cohesion score 0.0372829417773238 - nodes in this community are weakly interconnected._