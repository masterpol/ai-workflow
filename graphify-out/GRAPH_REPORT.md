# Graph Report - ai-workflow-portable  (2026-11-28)

## Corpus Check
- 844 files · ~908,180 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 31 file(s) not represented in the graph (top: .toml 18, (none) 9, .toon 4)

## Summary
- 8493 nodes · 16040 edges · 504 communities (378 shown, 126 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 879 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d23dc1ef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- skill-registry.mts
- _followups.md
- Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand
- .project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md
- token-report.mts
- Followups
- toon-data.mts
- token-consumption.mts
- Security Rules
- pitch-archive.mts
- main
- workflow-metrics-report.mts
- Issue: making a shared reader treat a symlink as "absent" turned its writer into a data-destroyer
- skill-defaults.test.mts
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
- metrics-lock.test.mts
- graphify.mts
- project-state.mts
- Eval Harness Skill
- Eval Harness Skill
- config-migrate.mts
- validUsage
- workspace-report.test.mts
- Observability Rules
- Performance Rules
- node.mts
- review-bench.test.mts
- CI/CD & Deployment Rules
- Source-review supplement: unified-toon-config
- orca-diff-admit.mts
- orca-contract.mts
- Source-review supplement: path-safety-hardening
- facts-sql.mts
- index.md
- /setup — Project Setup & Context Generation
- workflow-metrics-state.mts
- orca-preflight.mts
- graphify.test.mts
- hasBundleSetup
- config.test.mts
- runtime.test.mts
- skill-defaults.mts
- workflow-metrics-state.test.mts
- instruction-loading.test.mts
- orca-evidence.mts
- flow-join.mts
- .project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md
- orca-eval-grader.mts
- flow-report.mts
- .claude/skills/audit/SKILL.md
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
- orca-reconcile.test.mts
- State report
- AI Tool Use Constraints & Enforcement
- Audit reviews: connected-memory-consolidation
- createFactsGather
- orca-reconcile.mts
- add-skill.mts
- Pattern: a read-only report over a project tree treats the tree as data, never as code
- facts-sql.test.mts
- PitchCompressApi
- setup-validator.mts
- .project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md
- Issue: tests passed while real installs reported `unclear`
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
- /impact — Impact Analysis
- Rollback Plan: [Feature Name]
- Design: [Feature Name]
- /test-strategy — Smart Testing
- project-state.test.mts
- skill-vendors.test.mts
- outcome-record.mts
- token-report.test.mts
- Harness Integration Guide
- orca-dispatch.mts
- RuntimeDeps
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- 04-greenfield-kickoff/audit.md
- AGENTS.md
- Wireframe: [Feature Name]
- Wireframe: [Feature Name]
- Compaction record: native-safety-feasibility
- orca-diff-admit.test.mts
- /setup — Project Setup & Context Generation
- orca-ledger.mts
- .project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md
- types.mts
- opencode-plugin.test.mts
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- pre-ship-verify.mts
- Source-review supplement: orca-role-pools
- ADR-NNNN: [Decision Title]
- Feature: [Feature Name]
- .claude/skills/setup/SKILL.md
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
- bundle-sync.mts
- add-skill.test.mts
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
- .project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md
- token-consumption.ts
- Project Kickoff
- Issue: Title
- Pattern: Title
- orca-launch-gate.mts
- Phase 1: Plan
- orca-run.mts
- .claude/skills/workflow-doctor/SKILL.md
- hooks
- Compaction record: orca-vendor-dispatch
- Pattern: green fixture tests do not prove the real config file loads
- Issue: Title
- Pattern: Title
- .claude/agents/cross-pitch-conflict-checker.md
- orca-eval-grader.test.mts
- orca-launch-gate.test.mts
- /impact — Impact Analysis
- Decision Title
- Source-review supplement: workflow-usage-capture
- Steps
- Phase 5: Cooldown
- pitch-archive.test.mts
- .claude/agents/skeptic.md
- /fix — Bug-Fix Entry
- Audit — greenfield-kickoff part A
- .claude/skills/bundle-sync/SKILL.md
- Plan: greenfield-kickoff, part B1 (make detection reachable)
- Security Reviewer
- Source-review supplement: state-deep-evidence
- Plan: knowledge-distill
- Steps
- Setup behaviour run
- README.md
- Compaction record: ts-runtime-injection
- Shipped: legacy-upgrade
- Source-review supplement: fix-instruction-conflicts
- Decision Title
- Activities (in order)
- Steps
- Lossless projection in replace-style upserts
- .claude/agents/eval-runner.md
- validate.test.mts
- orca-apply.test.mts
- Project Kickoff
- Source-review supplement: state-ai-authoring
- Optional Orca vendor policy
- Issue: a leftover OpenCode service stalls the workflow doctor
- workflow-doctor.test.mts
- Refactor & Dead Code Cleaner
- [2.12.0] - 2026-10-08
- .claude/agents/eval-regression-projector.md
- skill-vendors.mts
- Entity: Graphify (knowledge-graph front end)
- changelog.test.mts
- stack.md
- Pitch Compress
- [2.13.0] - 2026-10-08
- Test-coverage review: greenfield-kickoff part A (A1 detector)
- .claude/skills/changelog/SKILL.md
- skill-registry.test.mts
- Pitch Compress
- checkAgent
- Compaction record: orca-vendor-reconcile-integration
- .claude/agents/appetite-auditor.md
- .claude/agents/cross-pitch-projector.md
- Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- workflow-contracts.test.mts
- Plan: greenfield-kickoff, part B2a (interview, definition and hand-over)
- .claude/skills/eval-harness/SKILL.md
- Pitch: greenfield-kickoff
- transcript-usage.mts
- usableShape
- audit-b2a.md
- [2.50.1] - 2026-10-23
- Source-review supplement: test-execution-performance
- Shipped: connected-process-graph
- Build log: greenfield-kickoff (part A)
- spawnSync
- Eval Harness
- .project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md
- Compaction record: fix-workflow-runner-env
- facts-project.mts
- Audit — greenfield-kickoff part B1
- workflow-capture.mts
- pitch-compress.mts
- Build Error Resolver
- .project/knowledge/decisions/effective-sync-bases-and-bounded-font-discovery.md
- AI-Assisted Development Workflow
- knowledge
- Runs
- Plan: greenfield-kickoff
- Shipped: consolidation-schemas
- planted-entry.md
- Test coverage review — B2a greenfield-kickoff (project-kickoff skill + setup routing)
- Phase 4: Ship
- Shipped: installed-sync
- Project state report: retained source detail
- AGENTS.md
- Done Work
- re-shape-retrieval.md
- .claude/skills/checkpoint/SKILL.md
- 2. Search by Scope
- project/records/shipped/_template.md
- Eval Workflow
- Compaction record: state-quoted-fonts
- Eval Workflow
- flow-render.mts
- Phase 2: Build
- 03-knowledge-distill/deviations.md
- SETUP — Portable AI Development Workflow
- Pitch: connected-memory-consolidation
- /search — Search Project Knowledge
- 3. Findings
- .claude/agents/build-error-resolver.md
- author-notes.md
- Internationalization (i18n) Rules
- Grader Types
- Integration Patterns
- Source-review supplement: fix-orca-dispatch-resume-gate
- Grader Types
- Integration Patterns
- Portable skill defaults: retained design and verification
- Distillation retry using question-specific excerpts
- Re-shape 2026-11-28 (second): B2b against shipped B2a
- Source-review supplement: runner-aware-runtime-boundary-validator
- parseRange
- .claude/skills/ship-pitch/SKILL.md
- Codex handoff — start here
- Re-shape 2026-11-28: part B2 in two slices
- Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine
- Pitch compaction
- [2.35.0] - 2026-10-20
- .project/knowledge/decisions/unified-toon-config-schema-v2.md
- Instance-managed skills
- Source-review supplement: state-report-redesign
- Pitch: workflow-v3-rollout
- Plan
- analysis/README.md
- project/context/README.md
- Done Work
- project/rules/README.md
- token-consumption.test.mts
- 3. Findings
- .claude/skills/critique/SKILL.md
- runDirect
- Re-shape knowledge distill around selective source loading
- Shipped: greenfield-kickoff
- Metrics report dimensions: retained source detail
- [2.51.0] - 2026-11-23
- .claude/agents/knowledge-historian.md
- Cross-pitch conflict check: greenfield-kickoff B2a
- [2.31.8] - 2026-10-19
- [2.34.0] - 2026-10-19
- overview.md
- Plan
- Critique: greenfield-kickoff — eval-regression-projector
- plan-b1.md
- createNodeDeps
- skill-compress-guard.test.mts
- [2.8.6] - 2026-09-28
- .claude/agents/architect.md
- .cursor/agents/code-reviewer.md
- Shipped: greenfield-kickoff, part A
- [2.22.3] - 2026-10-09
- Rollout readiness: workflow-v3-rollout
- Security review: greenfield-kickoff B2a (project-kickoff skill and setup routing)
- Shipped: greenfield-kickoff, part B2a
- standalone
- .project/context/README.md
- Pattern: Warn text patches need their own test assertion
- Compaction record: orca-vendor-reconcile
- .claude/skills/project-kickoff/SKILL.md
- Shipped: greenfield-kickoff, part B1
- unfinished-pitches-assessment-2026-09-27.md
- .project/rules/README.md
- Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason
- .claude/skills/setup-validator/SKILL.md
- Findings
- [2.55.0] - 2026-11-25
- [2.8.4] - 2026-09-26
- Bundle Sync
- Plan: {slug}
- Status
- Audit: greenfield-kickoff part B2a
- Closing criteria requiring an owner decision
- [2.31.5] - 2026-10-18
- Compaction record: readme-split
- [1.2.1] - 2026-09-23
- PitchArchiveApi
- Decision: setup offers kickoff recovery only for missing files, before code or shaping
- 4. Overlap classification, per pitch, with the ownership line
- greenfield-kickoff-cross-pitch-projector.md
- [2.37.0] - 2026-10-20
- Pitch: workspace-recovery
- opencode.json
- withPlugin
- [2.58.1] - 2026-11-26
- Hill chart: knowledge-distill
- [2.53.0] - 2026-11-24
- Ship pitch
- /search — Search Project Knowledge
- greenfield-kickoff-knowledge-historian.md
- [2.16.0] - 2026-10-08
- .claude/agents/test-coverage-checker.md
- Security review: greenfield-kickoff part B1
- Code review: greenfield-kickoff B2a
- Security re-check: greenfield-kickoff B1 (second, narrow review)
- Portable AI Development Workflow
- [2.16.2] - 2026-10-08
- Changelog
- fix-graph-query-hides-knowledge (bug-fix)
- [2.22.0] - 2026-10-09
- Pitch: archify-local-library
- Workflow usage metrics
- .project/knowledge/decisions/legacy-upgrade-drift-acceptance-binds-both-versions.md
- [2.1.0] - 2026-09-23
- [2.50.2] - 2026-11-23
- Implementation plan for selective source loading
- Shape Lite
- Build Error Resolver
- Shape Lite
- [2.22.2] - 2026-10-09
- Pattern: check a project before an install writes into it
- [2.31.3] - 2026-10-18
- .project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md
- [2.8.2] - 2026-09-26
- [2.30.1] - 2026-10-17
- Should-fix
- .claude/skills/pitch-compress/SKILL.md
- Decision: TOON subset grammar for `ai-workflow.toon`
- Decision: caveman brevity mode is the default for every skill, agent, and session
- .project/records/shipped/_template.md
- .project/knowledge/issues/verified-cache-review-does-not-authorize-archive-search.md
- Shape
- Bundle Sync
- should-fix
- Hill chart: {slug}
- Critique
- Pitch compaction: retained delivery and safety history
- [2.31.0] - 2026-10-17
- [2.18.0] - 2026-10-08
- [2.48.1] - 2026-10-22
- Portable skill installation: retained source history
- [2.32.1] - 2026-10-19
- Measurement scripts: connected-memory-consolidation
- [1.2.0] - 2026-09-23
- Critique
- .claude/agents/i18n-checker.md
- isSupportedVersion
- Review Checklist
- [2.18.1] - 2026-10-08
- Cross-pitch projection for greenfield kickoff B2
- [2.2.0] - 2026-09-23
- .project/knowledge/patterns/a-version-migrator-edits-the-token-not-the-model.md
- [2.25.0] - 2026-10-16
- B2a golden-eval critique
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
- [2.46.0] - 2026-10-22
- [2.3.0] - 2026-09-24
- [2.56.0] - 2026-11-25
- Exit criteria per scope (machine-checkable, ≥1 per scope)
- [2.31.7] - 2026-10-19
- [2.43.0] - 2026-10-22
- [2.0.0] - 2026-09-23
- Knowledge historian critique of greenfield kickoff B2
- [2.52.0] - 2026-11-23
- Source-review supplement: shape-lite
- [2.45.1] - 2026-10-22
- [2.50.3] - 2026-11-23
- [2.58.0] - 2026-11-26
- [2.57.0] - 2026-11-25
- [2.59.0] - 2026-11-26
- usage-log.md
- [2.59.1] - 2026-11-26
- Setup Validator
- [2.8.1] - 2026-09-25
- [2.31.4] - 2026-10-18
- [2.40.0] - 2026-10-21
- Testing
- [2.4.0] - 2026-09-25
- [2.54.0] - 2026-11-24
- b2-appetite-auditor.md
- b2-skeptic.md
- [2.15.0] - 2026-10-08
- [2.16.1] - 2026-10-08
- [2.61.0] - 2026-11-28
- [2.24.0] - 2026-10-16
- [1.1.1] - 2026-09-23
- [2.47.0] - 2026-10-22
- [2.6.0] - 2026-09-25
- [2.47.1] - 2026-10-22
- B2b cross-pitch projection
- [2.50.0] - 2026-10-23
- Pre-bet eval critique for greenfield kickoff B2b
- Hill chart: {slug}
- B2b pre-bet critique from the knowledge historian
- [2.10.0] - 2026-10-07
- [2.14.1] - 2026-10-08
- [2.19.0] - 2026-10-08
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
- [2.63.0] - 2026-11-28
- [2.8.0] - 2026-09-25
- [2.8.5] - 2026-09-26
- [2.9.0] - 2026-10-07
- orca-apply.mts
- [2.32.0] - 2026-10-19
- cmp
- [2.0.1] - 2026-09-23
- [2.14.0] - 2026-10-08
- [2.17.0] - 2026-10-08
- [2.19.1] - 2026-10-08
- [2.21.0] - 2026-10-09
- [2.30.0] - 2026-10-17
- [2.45.0] - 2026-10-22
- [2.62.0] - 2026-11-28
- Appetite-auditor critique: workspace-slim + knowledge-distill

## God Nodes (most connected - your core abstractions)
1. `RuntimeDeps` - 172 edges
2. `createNodeDeps()` - 124 edges
3. `Changelog` - 115 edges
4. `createTestDeps()` - 103 edges
5. `Followups` - 87 edges
6. `tempFixture()` - 76 edges
7. `createPitchCompress()` - 70 edges
8. `runDirect()` - 59 edges
9. `spawnSync()` - 59 edges
10. `main()` - 59 edges

## Surprising Connections (you probably didn't know these)
- `F3 — medium — the detector gains a dependency (`entry-import.mts`) that no active record owns, and keeps one (`consolidation-migrate.mts`) that pitch 06 owns and syncs` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/04-greenfield-kickoff/audit-b1-reports/cross.md → ai-framework/scripts/consolidation-migrate.mts
- `From fix-graphify-knowledge-query (2026-11-26)` --references--> `readProjectText()`  [INFERRED]
  .project/pitches/_followups.md → ai-framework/scripts/consolidation-migrate.mts
- `P2d-S2 implementation and test strategy (2026-10-22)` --references--> `legacyInventory()`  [INFERRED]
  .project/records/consolidation/plan.md → ai-framework/scripts/consolidation-migrate.mts
- `1. HIGH: the source-folder skip never checks the SETUP.md title, so a project can be reported `empty`` --references--> `isBundleSetup()`  [INFERRED]
  .project/pitches/04-greenfield-kickoff/audit-b1-reports/security.md → ai-framework/scripts/entry-import.mts
- `Problem and corrections` --references--> `pitches()`  [INFERRED]
  .project/records/legacy-upgrades/state-deep-evidence.md → ai-framework/scripts/facts-gather.mts

## Import Cycles
- None detected.

## Communities (504 total, 126 thin omitted)

### Community 0 - "skill-registry.mts"
Cohesion: 0.14
Nodes (27): acquire(), cleanup(), codeOf(), Created, defaultDeps(), fromBase64(), Journal, json() (+19 more)

### Community 1 - "_followups.md"
Cohesion: 0.04
Nodes (43): State, Reports, Structure, Consequences, Decision: how Orca starts automatically on workflow phases, Fix and rule, Issue: a lazy fence-stripping regex over CLAUDE.md was quadratic, Pattern: reconcile a whole wave of workers before committing any of its scopes (+35 more)

### Community 2 - "Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand"
Cohesion: 0.06
Nodes (33): Consequences, Context, Decision, Decision: workflow-tooling pitches share the same no-gos, and the installer's design answers stand, References, Summary, Issue: macOS resolves `os.tmpdir()` through a `/private/var` alias, breaking exact-path assertions in tests, Prevention (+25 more)

### Community 3 - ".project/knowledge/patterns/a-gate-must-not-trust-its-own-author.md"
Cohesion: 0.03
Nodes (58): Consequences, Decision, Decision: `/shape-lite` is a compressed variant of `/shape` that escalates mechanically, Also seen, Fix, Issue: a scratch copy that cannot load the suite makes three reviewers return INCOMPLETE, Summary, Issue: Matching entities by a bare `${id}-` prefix lets one entity resolve to another's (+50 more)

### Community 4 - "token-report.mts"
Cohesion: 0.08
Nodes (60): AVAILABILITY, basisText(), change(), cleanDimension(), CleanFlowPhase, CleanFlowPitch, CleanFlows, CleanRecord (+52 more)

### Community 5 - "Followups"
Cohesion: 0.03
Nodes (71): lookupWorker(), FsConstants, agent-model-sweep-bet-3 (cooldown 2026-10-17, bundled from SHIPPED.md followups) — **approved as a candidate pitch 2026-10-22**, bundle-sync-stale-ledger (cooldown 2026-10-17, bundled) — **approved as a candidate pitch 2026-10-22**, Candidate pitches (cooldown 2026-09-25, approved item by item), codex-orca-coordinator-parity — 2026-10-08, codex-trusted-hook-smoke (cooldown 2026-10-08 C2, approved 2026-10-22 as a candidate pitch), commitLedger's transaction context differs from pitch-archive's guard and recover (+63 more)

### Community 6 - "toon-data.mts"
Cohesion: 0.14
Nodes (24): toon(), DATA_GRAMMAR_VERSION, DATA_HEADER, dataErrorCodes, DataProblem, encodeArray(), encodeData(), encodeObject() (+16 more)

### Community 7 - "token-consumption.mts"
Cohesion: 0.06
Nodes (65): LockOptions, activeContext, applyTranscript(), boundedId(), boundedName(), bundleDefaultMode(), ByVendor, codeOf() (+57 more)

### Community 8 - "Security Rules"
Cohesion: 0.05
Nodes (44): 1. Authentication & Authorization, 2. Data Validation, 3. Secrets & Credentials, 4. Input Safety (XSS Prevention), 5. API Routes, 6. Multi-Tenancy / Organization Isolation, 7. File Uploads (if applicable), 8. Security Anti-Patterns (Auto-Flagged) (+36 more)

### Community 9 - "pitch-archive.mts"
Cohesion: 0.07
Nodes (57): LedgerFileV2, LedgerSectionV2, ApprovedUpgrade, archive(), ArchiveOptions, ArchiveResult, CliOptions, codeOf() (+49 more)

### Community 10 - "main"
Cohesion: 0.16
Nodes (44): checkUsedAgainstSnapshot(), readSnapshotFile(), validateRuntimeImports(), main(), absolute(), checkCavemanState(), checkClaudeCaptureWiring(), checkClaudeStartupWiring() (+36 more)

### Community 11 - "workflow-metrics-report.mts"
Cohesion: 0.09
Nodes (41): state(), main(), allTables(), buildReport(), Capture, CAPTURE_NOTES, captureStatus(), Cell (+33 more)

### Community 12 - "Issue: making a shared reader treat a symlink as "absent" turned its writer into a data-destroyer"
Cohesion: 0.06
Nodes (29): Decision: shared compaction recovery context and trusted directories, Decision and consequences, Decision: Inode anchoring and stable-inode locks, Observations, Consequences, Decision: how the default-skills machinery attributes, guards, and reports readiness, References, Summary (+21 more)

### Community 13 - "skill-defaults.test.mts"
Cohesion: 0.07
Nodes (26): BUNDLE_SETUP_TITLE, defaultDeps(), effectiveEntryText(), EntryKind, EntryResolution, outsideCode(), resolveClaudeEntry(), __dirname (+18 more)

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
Nodes (32): Facts contract (`schemaVersion: 1`), What was dropped from the old report, versionDetail(), bump(), Comparator, compareVersions(), desugar(), holds() (+24 more)

### Community 18 - "Context Management"
Cohesion: 0.05
Nodes (34): resume, 1. Loading Everything, 2. No Transition Summaries, 3. Ignoring Previous Sessions, 4. Inline History, Anti-Patterns, Before Each Skill Runs, Context Loading Priority (+26 more)

### Community 19 - "Coding Standards"
Cohesion: 0.07
Nodes (30): Avoiding Future Refactors, Booleans: prefix with `is/has/can/should`, Code Organization Checklist, Code Quality Principles, Coding Standards, Cohesive module size exceptions, Comments, Constants: `UPPER_SNAKE_CASE` (+22 more)

### Community 20 - ".project/knowledge/decisions/project-state-report-design.md"
Cohesion: 0.03
Nodes (60): Consequences, Context, Decision, Decision: `/state` is a fact collector plus the pinned Archify skill, not a bundled renderer, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23), Summary, Consequences, Decision (+52 more)

### Community 21 - ".cursor/agents/architect.md"
Cohesion: 0.07
Nodes (27): 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security, 4. Trade-Off Analysis (+19 more)

### Community 22 - "State multipage report: retained source detail"
Cohesion: 0.05
Nodes (38): valid(), 2026-10-08 — correction to the S0 entry, 2026-10-08 — S0: Orca policy valid, dispatch not ready, 2026-10-08 — S1 touched `state-theme.test.mts` (1 line), 2026-10-08 — stale `.state-stage` blocks --apply, Acknowledged → log.md, Acknowledged → log.md / followups, Acknowledged → log.md / followups (+30 more)

### Community 23 - "review-bench.mts"
Cohesion: 0.08
Nodes (55): BOOKKEEPING_FILES, BOOKKEEPING_PREFIXES, canaryCheck(), CanaryResult, CanarySpec, checkGitRepository(), checkSection(), Citation (+47 more)

### Community 24 - "Check questions (frozen before any compact text existed)"
Cohesion: 0.07
Nodes (27): Check questions (frozen before any compact text existed), Q01 (rule, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q02 (rule, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q03 (limit, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q04 (evidence, a-bounded-ledger-needs-a-group-entry-bound-by-a-tree-hash), Q05 (conflict, a-ledger-for-judged-files-lists-every-file), Q06 (exception, a-ledger-for-judged-files-lists-every-file), Q07 (rule, live-test-evidence-outlived-its-pitch-path) (+19 more)

### Community 25 - "metrics-lock.test.mts"
Cohesion: 0.09
Nodes (29): acquire(), Acquired, codeOf(), defaultDeps(), Endpoint, endpointFor(), Lease, Leased (+21 more)

### Community 26 - "graphify.mts"
Cohesion: 0.06
Nodes (44): DECISION_STATUSES, DecisionStatus, ensureProjectFiles(), FrontmatterValue, GITIGNORE_BLOCK, Graph, GRAPH_FILE, GraphEdge (+36 more)

### Community 27 - "project-state.mts"
Cohesion: 0.14
Nodes (29): BUNDLE_ROOT, checkedDirectory(), detectProjectState(), errorCode(), evidencePath(), FILESYSTEM_CODES, HARNESS_ROOTS, IGNORED_FILES (+21 more)

### Community 28 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 29 - "Eval Harness Skill"
Cohesion: 0.17
Nodes (12): Best Practices, Capability Evals, Eval Harness Skill, Eval Storage, Eval Types, Example: Adding Authentication, Metrics, pass@k (+4 more)

### Community 30 - "config-migrate.mts"
Cohesion: 0.09
Nodes (50): assertPinned(), buildModel(), ConfigMigration, DEFAULT_MODELS_TOON, DirPin, emitToon(), ensureDirectory(), entry() (+42 more)

### Community 31 - "validUsage"
Cohesion: 0.30
Nodes (21): count(), date(), keysAre(), normalizeEvent(), object(), scopeKey(), storedName(), storedPitch() (+13 more)

### Community 32 - "workspace-report.test.mts"
Cohesion: 0.11
Nodes (30): ancestors(), Area, AREAS, Count, countText(), enclosingProject(), main(), newCount() (+22 more)

### Community 33 - "Observability Rules"
Cohesion: 0.08
Nodes (23): 1. Error Boundaries, 2. User Feedback (Toasts / Alerts / Inline Messages), 3. Loading States, 4. Logging Conventions, 5. Error Recovery Patterns, 6. Not-Found / Missing-Resource Handling, Backend/handler layer: throw user-friendly errors for expected failures, Do NOT put business logic in error boundaries (+15 more)

### Community 34 - "Performance Rules"
Cohesion: 0.09
Nodes (23): 1. Minimize Client-Side JavaScript, 2. Data-Access / Query Performance, 3. Bundle Size, 4. Loading States, 5. Caching, Avoid N+1 queries — don't fetch inside a loop, Avoid unnecessary re-renders, Don't fetch inside loops (+15 more)

### Community 35 - "node.mts"
Cohesion: 0.08
Nodes (15): boundedClose(), cleanupError(), closedChildren, nodeNet, ownedChildren, pendingChildPids(), posixGroupIsRunning(), ProcessGroupInspection (+7 more)

### Community 36 - "review-bench.test.mts"
Cohesion: 0.10
Nodes (24): Fake, CANARY, checkGitScenario(), Env, Fake, git(), gitScenario(), GUARD_GIT (+16 more)

### Community 37 - "CI/CD & Deployment Rules"
Cohesion: 0.10
Nodes (21): 1. Pre-Merge Requirements (Local), 2. Backend/Schema Deployment, 3. Environment Variables, 4. Rollback Plan, 5. Deployment Checklist, 6. What Must NOT Go to Production, 7. Multi-Service Deployment Order, Backend environment variables (+13 more)

### Community 38 - "Source-review supplement: unified-toon-config"
Cohesion: 0.11
Nodes (25): describe(), safeCode(), errorCode(), oexLock(), registerCoordinatorValidator(), registerEngineValidator(), registerIntegrationValidator(), tempPath() (+17 more)

### Community 39 - "orca-diff-admit.mts"
Cohesion: 0.06
Nodes (41): ADMIT_BUDGET_MS, admitDiff(), AdmitOptions, AdmitResult, byteLength(), CONTROL, DIFF_FLAGS, encoder (+33 more)

### Community 40 - "orca-contract.mts"
Cohesion: 0.11
Nodes (31): buildSnapshot(), byteLength(), CONTRACT_MAX_BYTES, ContractDiff, ContractEntry, ContractResult, ContractSnapshot, diffContract() (+23 more)

### Community 41 - "Source-review supplement: path-safety-hardening"
Cohesion: 0.25
Nodes (8): Audit chronology, Contract and delivered behavior, Delivery, Historical contradictions, Historical limits, Scope and no-gos, Source-review supplement: path-safety-hardening, Verification history

### Community 42 - "facts-sql.mts"
Cohesion: 0.12
Nodes (23): BENIGN, Col, Cur, DEF, dollar(), Fk, fold(), HINT (+15 more)

### Community 43 - "index.md"
Cohesion: 0.05
Nodes (59): Consequences, Decision: the metrics collector holds a kernel-owned loopback lease, not a lock file, References, Summary, Consequences, Decision, Decision: how token metrics record and report vendor, model, agent, effort and skill, References (+51 more)

### Community 44 - "/setup — Project Setup & Context Generation"
Cohesion: 0.09
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 45 - "workflow-metrics-state.mts"
Cohesion: 0.06
Nodes (67): activityKey(), add(), addRecord(), addRow(), addSummary(), applyEvent(), blankNode(), blankPhaseNode() (+59 more)

### Community 46 - "orca-preflight.mts"
Cohesion: 0.08
Nodes (34): refusal(), absolutePathEntries(), byteLength(), CALLS, cli(), Context, DEFAULT_ENGINE_RANGE, defaultDeps() (+26 more)

### Community 47 - "graphify.test.mts"
Cohesion: 0.11
Nodes (18): OpenCode port before the first OpenCode worker, extractWikiLinks(), RAW_HOOK_END, RAW_HOOK_START, BASE_GRAPH, cleanTree(), decisionTree(), deps (+10 more)

### Community 48 - "hasBundleSetup"
Cohesion: 0.07
Nodes (35): isBundleSetup(), hasBundleSetup(), isProjectFile(), Code review: greenfield-kickoff B1 (read-only), Finding 1 — `must-fix`, Finding 2 — `should-fix`, Findings, Instructions review (`SETUP.md` + setup skill, with `DOCS.patch`) (+27 more)

### Community 49 - "config.test.mts"
Cohesion: 0.15
Nodes (12): errorCodes, MAX_CONFIG_BYTES, BASELINE_TOON, loadAny(), loadText(), memoryDeps(), modelsToon(), PROBE_SCRIPT (+4 more)

### Community 50 - "runtime.test.mts"
Cohesion: 0.03
Nodes (64): project(), tmpdir(), captureSettings(), Coverage Targets (starting point — adjust per project), E2E Scope, File Organization, Guards and Fixes, Guards and Fixes: Prove the Test Can Fail (+56 more)

### Community 51 - "skill-defaults.mts"
Cohesion: 0.06
Nodes (39): Browser runtime, Bundle default skills, Caveman mode, Compress guard, Coverage: every skill and every agent, Existing projects (upgrading from an older bundle version), Token-usage attribution, Verification (+31 more)

### Community 52 - "workflow-metrics-state.test.mts"
Cohesion: 0.07
Nodes (39): blankState(), failure(), installedVersion(), migrateV1Text(), name(), readWorkflowState(), recordDroppedCapture(), recordWorkflowEvent() (+31 more)

### Community 53 - "instruction-loading.test.mts"
Cohesion: 0.07
Nodes (41): CASE_STATUS, CaseSpec, Context, criteriaOf(), Criterion, cursor(), Dataset, deps (+33 more)

### Community 54 - "orca-evidence.mts"
Cohesion: 0.08
Nodes (47): Reconcile core (opt-in, library only), Entry, absolutePath(), budget(), Bytes, CleanupDecision, CleanupResult, copyEvidence() (+39 more)

### Community 55 - "flow-join.mts"
Cohesion: 0.05
Nodes (75): Agg, Availability, Bounds, cells(), child(), count(), entries(), exactPhase() (+67 more)

### Community 56 - ".project/knowledge/patterns/keep-the-fakes-guarantee-the-thing-they-replace.md"
Cohesion: 0.05
Nodes (37): Issue: hand-written fixtures that list the contract broke four times as the contract grew, What helped, Issue: a sparse array hole skips `every` but is visited by `for-of`, Prevention, Related, Root cause, Solution, Summary (+29 more)

### Community 57 - "orca-eval-grader.mts"
Cohesion: 0.07
Nodes (66): Failure mode this prevents, agentProbe(), allTrue(), argAfter(), Behaviour, BRIEF_FIELDS, CaseResult, compare() (+58 more)

### Community 58 - "flow-report.mts"
Cohesion: 0.13
Nodes (32): withLease(), REASONS, Format, Rendered, renderFormats(), applyReport(), Chain, Collected (+24 more)

### Community 59 - ".claude/skills/audit/SKILL.md"
Cohesion: 0.07
Nodes (15): Audit, impact, Approval criteria, Confidence-Based Filtering, Hard rules (always apply, no exceptions), Output structure, Project-Specific Guidelines, Review Process (+7 more)

### Community 60 - "Phase 3: Audit"
Cohesion: 0.10
Nodes (21): Adaptive gate, Confirmation gate, Cross-pitch conflict check, Eval gate (AI changes — hard), Evidence rule (same as /build), Finding contract (every subagent), Incomplete reviews, Loop discipline (+13 more)

### Community 61 - "Compaction record: orca-vendor-foundation"
Cohesion: 0.04
Nodes (44): Decisions (30 entries, 30 accepted, 0 superseded, 0 deprecated), Entities (2 entries), Issues (74 entries), Knowledge Index, Patterns (65 entries), Traversal, Audit method and attribution, Codex Orca coordinator parity: retained source evidence (+36 more)

### Community 62 - "/test-strategy — Smart Testing"
Cohesion: 0.10
Nodes (20): 1. Load transition summary, 2. Read testing rules, 3. Strategy pass, 4. Build and present test plan, 5. Get approval on the test plan, 6. Write the tests, 7. Run tests, 8. Check coverage (+12 more)

### Community 63 - "skill-source.mts"
Cohesion: 0.16
Nodes (18): frontmatter(), git(), gitBytes(), GitFailure, gitRun(), identity(), InspectedSource, inspectSource() (+10 more)

### Community 64 - "legacy-upgrade.mts"
Cohesion: 0.10
Nodes (43): projectNames(), readProjectBytes(), readProjectText(), destinationPath(), destinationRefusal(), apply(), ApplyOptions, approvedSources() (+35 more)

### Community 65 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 66 - "Knowledge Graph"
Cohesion: 0.12
Nodes (16): Auditing, Confidence Levels, Decisions (`decisions/`), Entities (`entities/`), Entry Format, How Knowledge is Used, Index Format, Issues (`issues/`) (+8 more)

### Community 67 - "config-migrate.test.mts"
Cohesion: 0.12
Nodes (9): BACKUP_DIR, main(), STATE_FILE, capture(), deps, LEGACY, POLICY, SCRIPTS_DIR (+1 more)

### Community 68 - "Model Routing Strategy"
Cohesion: 0.13
Nodes (15): Always, Cascade Pipeline, Conditional Phases, Context budget discipline, Cost Measurement, Cost Optimization Rules, Don't over-front-load context, Model Routing Strategy (+7 more)

### Community 69 - "orca-run.test.mts"
Cohesion: 0.10
Nodes (21): Calls, dispatching(), dispatchInput(), EXAMPLE, failing, Fixture, git(), Harness (+13 more)

### Community 70 - "graphify-relations.mts"
Cohesion: 0.08
Nodes (40): adapterFiles(), canonicalFiles(), canonicalOf(), CheckOptions, checkRelations(), DECLARED, declaredEdges(), DeclaredRelation (+32 more)

### Community 71 - "facts-project.test.mts"
Cohesion: 0.18
Nodes (13): ProjectBudgets, api(), countingReadSql(), deps, drizzle(), fixture(), journal(), put() (+5 more)

### Community 72 - "Compaction record: workflow-usage-metrics"
Cohesion: 0.05
Nodes (40): Audit evidence and limits, Audit triage, Build and Orca history, Cohesive module exceptions, Design decisions, Historical contradictions, Lessons and open items, Release and recovery records (+32 more)

### Community 73 - "Source-review supplement: token-attribution"
Cohesion: 0.09
Nodes (29): addNumber(), applyDimensions(), applyFlows(), applyRecord(), applyToRow(), applyToSnapshot(), blankRow(), bucketKey() (+21 more)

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
Cohesion: 0.12
Nodes (14): Configuration, Current adapter state, How to verify, Known blockers, Next steps to make Orca work from OpenCode, OpenCode + Orca Handoff, Orca runtime probe, Related files (+6 more)

### Community 78 - "test-helpers.mts"
Cohesion: 0.04
Nodes (92): blocked(), blockedText(), deps, fixture(), run(), PHASES, repo, script (+84 more)

### Community 79 - ".claude/skills/add-skill/SKILL.md"
Cohesion: 0.12
Nodes (12): Add Skill, Add Skill, Bundle default skills, Guardrails, Install flow, Lifecycle, When to use, Add Skill (+4 more)

### Community 80 - "facts-gather.test.mts"
Cohesion: 0.09
Nodes (21): api, archify, AWKWARD_TABLES, Block, blocksOf(), databaseNote(), deps, diagrams() (+13 more)

### Community 81 - "orca-reconcile.test.mts"
Cohesion: 0.11
Nodes (15): CheckSpec, CATALOG, complete(), deps, ENV, Fixture, git(), node() (+7 more)

### Community 82 - "State report"
Cohesion: 0.09
Nodes (23): Failure modes, How it is run here, Ownership and reset, Pinned Archify, Related, Run it, State report, What it reads, and what it never does (+15 more)

### Community 83 - "AI Tool Use Constraints & Enforcement"
Cohesion: 0.13
Nodes (14): 1. Document in system prompt, 2. Add server-side deduplication, 3. Add tests, 4. Monitor and log, AI Tool Use Constraints & Enforcement, Checklist, Core Rule, Implementation Pattern (+6 more)

### Community 84 - "Audit reviews: connected-memory-consolidation"
Cohesion: 0.10
Nodes (20): audit-records/2026-10-23-p2d-p2c-repair/actual-ownership.toon, audit-records/2026-10-23-p2d-p2c-repair/baseline-provenance.toon, audit-records/2026-10-23-p2d-p2c-repair/completion-code.md, audit-records/2026-10-23-p2d-p2c-repair/completion-coverage.md, audit-records/2026-10-23-p2d-p2c-repair/completion-security.md, audit-records/2026-10-23-p2d-p2c-repair/cross-complete.md, audit-records/2026-10-23-p2d-p2c-repair/cross.md, audit-records/2026-10-23-p2d-p2c-repair/guard-and-source-witness.toon (+12 more)

### Community 85 - "createFactsGather"
Cohesion: 0.23
Nodes (20): createFactsGather(), clean(), cli(), explainer(), gather(), label(), ownedDraft(), pitches() (+12 more)

### Community 86 - "orca-reconcile.mts"
Cohesion: 0.08
Nodes (27): AdmittedWorker, WorktreeRef, buildWorkerEnv(), ATTEMPT_PREFIX, Ledger, pathAuthorized(), validAuthorizedPaths(), AttemptResult (+19 more)

### Community 87 - "add-skill.mts"
Cohesion: 0.11
Nodes (23): AddSkillOptions, AddSkillResult, checkNamespace(), cli(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, defaultDeps(), { discoverVendors, adapters }, globalLink() (+15 more)

### Community 88 - "Pattern: a read-only report over a project tree treats the tree as data, never as code"
Cohesion: 0.04
Nodes (54): Consequences, Context, Decision, Decision: what the review bench protects against, References, Summary, Decision, Decision: workflow checks treat the checked project as data (+46 more)

### Community 89 - "facts-sql.test.mts"
Cohesion: 0.11
Nodes (11): BIG, cpuClock(), CpuSource, cpuTimed(), deps, probe(), rel(), SQLITE_0 (+3 more)

### Community 91 - "setup-validator.mts"
Cohesion: 0.13
Nodes (33): MAX_LEDGER_BYTES, CONFIG_FILE, bundleScript(), CheckResult, CheckRun, childEnd(), ClaudeEntry, codeOf() (+25 more)

### Community 92 - ".project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md"
Cohesion: 0.06
Nodes (35): Consequences, Decision, Decision: how the runtime boundary is validated, Summary, Fix and rule, Issue: a name check built on word boundaries and a length cut let credential-shaped names through, Symptom, Issue: guard tests can fail for the wrong reason (+27 more)

### Community 93 - "Issue: tests passed while real installs reported `unclear`"
Cohesion: 0.13
Nodes (15): Issue: tests passed while real installs reported `unclear`, Prevention, Root Cause, Solution, Summary, Symptoms, Issue: Orca collect refuses a path that dispatch authorized, Prevention (+7 more)

### Community 94 - "fail"
Cohesion: 0.24
Nodes (11): DataError, fail(), parseCells(), parseData(), parseScalar(), Reader, readHeader(), readKey() (+3 more)

### Community 95 - "Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)"
Cohesion: 0.10
Nodes (20): Acknowledged (log.md), Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit), audit-cycle-1, Audit cycle 1 — connected-memory-consolidation (P1 and P2a), audit-cycle-2, Audit cycle 2 — connected-memory-consolidation, audit-cycle-3, Audit cycle 3 — connected-memory-consolidation (last cycle for big-batch) (+12 more)

### Community 96 - "Architectural Boundaries"
Cohesion: 0.15
Nodes (13): App-local code (routes, screens, UI), Architectural Boundaries, Backend, Checklist, Dependency Placement, Dependency Rule, Purpose, Refactor Triggers (+5 more)

### Community 97 - "Plan: connected-memory-consolidation"
Cohesion: 0.15
Nodes (13): Baseline drift found at plan time (supersedes `shaping-evidence.md` numbers), Downstream rollout, Living-spec deviations log, P2c-S1 preparation contract and test strategy (2026-10-22), P2c-S2 evidence and recovery contract (2026-10-22), P2c-S3 live navigation repair (2026-10-22), P2d-S1 implementation and test strategy (2026-10-22), P2d-S2 implementation and test strategy (2026-10-22) (+5 more)

### Community 98 - "config.mts"
Cohesion: 0.08
Nodes (39): CAVEMAN_MODES, COORDINATOR_KEYS, coordinatorValidators, defaultDeps(), defaultOrca(), engineValidators, expectBoolean(), expectInteger() (+31 more)

### Community 99 - "ledger-schema.mts"
Cohesion: 0.06
Nodes (40): checkEntry(), CLASSES, Disposition, DISPOSITIONS, DONE_WORK_FILE, FILE_KEYS, FileAccount, FileRef (+32 more)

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
Cohesion: 0.12
Nodes (12): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+4 more)

### Community 105 - "Steps"
Cohesion: 0.13
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 106 - "orca-start.mts"
Cohesion: 0.10
Nodes (29): blockedLine(), leadingPhase(), main(), object(), ObjectValue, rootArgument(), Receipt, ACTIVE_DISPATCH (+21 more)

### Community 107 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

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
Cohesion: 0.11
Nodes (24): capabilityMutant(), mutant(), MAX_SCAN_DEPTH, MAX_SCAN_ENTRIES, accessSync(), addFile(), bundle, bundleSetup (+16 more)

### Community 112 - "skill-vendors.test.mts"
Cohesion: 0.08
Nodes (20): fake(), withRoot(), ChildDeps, BUNDLE, captureDeps(), { context, readRegistry }, __dirname, { discoverVendors, externalSkillReport, cursorMirrors } (+12 more)

### Community 113 - "outcome-record.mts"
Cohesion: 0.07
Nodes (47): DEFAULT_PER_FILE_REFS, DEFAULT_REF_BUDGET, DEFAULT_TOTAL_REFS, DeriveInput, deriveOutcomeRefs(), deriveRefs(), DeriveResult, dropHubTargets() (+39 more)

### Community 114 - "token-report.test.mts"
Cohesion: 0.13
Nodes (18): blankDimensions(), blankFlows(), blankSnapshot(), blankTotals(), Dimensions, Flows, nullMap(), readSnapshot() (+10 more)

### Community 115 - "Harness Integration Guide"
Cohesion: 0.18
Nodes (11): Capability Profiles, Caveman Mode, Claude Code, Codex, Harness Integration Guide, Instance-managed Skills, Mandatory: project-root `ai-workflow.toon`, OpenCode (+3 more)

### Community 116 - "orca-dispatch.mts"
Cohesion: 0.06
Nodes (64): Dispatch core (opt-in, library only), eligible(), leastLoaded(), memberLoad(), nextMember(), Pick, PickFailure, pickImplementer() (+56 more)

### Community 117 - "RuntimeDeps"
Cohesion: 0.11
Nodes (28): appendAudit(), checkPitchFile(), detectStuck(), HillRow, insidePitches(), listActivePitches(), main(), parseHill() (+20 more)

### Community 118 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 119 - "Wireframe: [Feature Name]"
Cohesion: 0.17
Nodes (11): Accessibility Notes, Component Map, Design Tokens Used, Desktop (>= 1024px), Interactive Elements, Mobile (< 768px), Open Questions, Screen Layout (+3 more)

### Community 120 - "04-greenfield-kickoff/audit.md"
Cohesion: 0.08
Nodes (17): Code review of the setup and project-state delta, Verification, Checklist, Code review · greenfield-kickoff part A, Commands and limits, Findings, High (must fix) / ai-framework/scripts/project-state.mts:247 / security.md §9, keep refused states distinct, Medium (must fix) / .claude/skills/setup/SKILL.md:89 and .cursor/skills/setup/SKILL.md:89 / security.md §9, parse and re-emit untrusted values (+9 more)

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

### Community 125 - "orca-diff-admit.test.mts"
Cohesion: 0.07
Nodes (23): addCollision(), admitChecked(), AdmitResult, applyToBaseline(), Entry, Fixture, git(), SETUP_ENV (+15 more)

### Community 126 - "/setup — Project Setup & Context Generation"
Cohesion: 0.10
Nodes (21): `AGENTS.md` project specifics (project root), Check for kickoff recovery first, Check installed context, `CLAUDE.md` (required project root mirror), If context documents exist (re-run mode):, If neither context documents nor a definition exist (first-time mode):, Important Rules, `.project/context/architecture.md` (+13 more)

### Community 127 - "orca-ledger.mts"
Cohesion: 0.07
Nodes (56): authorizedPathsOverlap(), canonical(), ClaimResult, createLedger(), acquireIntegration(), acquireLock(), claim(), claimUnlocked() (+48 more)

### Community 128 - ".project/knowledge/patterns/an-ownership-predicate-must-mirror-the-claim-transactions-set.md"
Cohesion: 0.14
Nodes (14): Decision, Decision: an Orca pool pick takes the least-loaded eligible member of the current Run, Limits (kept), Summary, Fix and rule, Issue: a worker that fails before it is claimed never gains load, so least-load picks it every time, Symptom, How to apply (+6 more)

### Community 129 - "types.mts"
Cohesion: 0.05
Nodes (51): discover(), FULL_ROOTS, launch, main(), MAX_WORKERS, Options, parseArgs(), select() (+43 more)

### Community 130 - "opencode-plugin.test.mts"
Cohesion: 0.13
Nodes (8): Event, here, PluginRun, pluginUrl, snapshot(), testDeps, ToolHook, nodeFs

### Community 131 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 132 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 133 - "pre-ship-verify.mts"
Cohesion: 0.12
Nodes (30): asRecord(), buildChecks(), Check, CHECK_KEYS, CheckResult, CheckSource, CLI_BY_MANAGER, diffSanity() (+22 more)

### Community 134 - "Source-review supplement: orca-role-pools"
Cohesion: 0.08
Nodes (25): Built, convertV2(), unsupportedVersion(), ConfigModel, ModelEntry, Why, Build decisions and deviations, Critique findings (+17 more)

### Community 135 - "ADR-NNNN: [Decision Title]"
Cohesion: 0.18
Nodes (10): ADR-NNNN: [Decision Title], Alternatives Considered, Consequences, Context, Decision, Negative, Option A: [Name], Option B: [Name] (+2 more)

### Community 136 - "Feature: [Feature Name]"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Affected Areas, Description, Feature: [Feature Name], i18n Requirements, In Scope, Notes, Out of Scope (+2 more)

### Community 137 - ".claude/skills/setup/SKILL.md"
Cohesion: 0.08
Nodes (16): setup, Active pitches, /cooldown due in: 5 ships, Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status (+8 more)

### Community 138 - "harnesses.md"
Cohesion: 0.11
Nodes (16): Examples in Codebase, Pattern: Mandatory config files emit one top-level failure, not N per-consumer failures, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use, Examples in Codebase (+8 more)

### Community 139 - "orca-start.test.mts"
Cohesion: 0.10
Nodes (21): poolToon(), MAX_OUTPUT_BYTES, RunOptions, toonFixture(), base, clock(), CONCISE_CLOSED, CONCISE_NO_TERMINAL (+13 more)

### Community 140 - "data-file.mts"
Cohesion: 0.10
Nodes (36): Guardrails, Measure, never assume, Rule: workflow-only data that agents load starts as TOON, Scope test (all three must hold), What to do, candidates(), checkJsonValue(), dataFileErrorCodes (+28 more)

### Community 141 - "skill-sync.mts"
Cohesion: 0.09
Nodes (24): checkCollisions(), CONFIG_NAMES, { context, digest, json, snapshot, readRegistry, transact, resolveFile }, defaultDeps(), discoverFormatter(), { discoverVendors, adapters }, formatFiles(), FormatResult (+16 more)

### Community 142 - "orca-dispatch.test.mts"
Cohesion: 0.08
Nodes (37): ORCA_TIMEOUT_MARGIN_MS, agentOf(), agentsOf(), assertRequestRefusal(), assigned(), base(), Behaviour, done() (+29 more)

### Community 143 - "Issue: a skill installed in the source checkout ships to every synced project as a broken orphan"
Cohesion: 0.05
Nodes (41): Decision, Decision: the command a person types is `ship-pitch`; the phase keeps the name `ship`, Limits (kept), Summary, Decision, Decision: the workspace report only reads; the knowledge index drops derived data, Limits, Summary (+33 more)

### Community 144 - "orca-policy.mts"
Cohesion: 0.06
Nodes (48): OpenCode agent id, request ids and releasing workers, Existing, Prior, invalidOverrides, boundedInteger(), cli(), Coordinator, defaultDeps() (+40 more)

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

### Community 149 - "bundle-sync.mts"
Cohesion: 0.05
Nodes (76): argValue(), BaseLookup, classify(), codeOf(), colors, commandFailure(), Digest, Flagged (+68 more)

### Community 150 - "add-skill.test.mts"
Cohesion: 0.07
Nodes (35): phases, afterWrite(), captureDeps(), commit(), { context, digest, json, snapshot, readRegistry, transact, recover, resolveFile }, files(), walk(), fixture() (+27 more)

### Community 151 - "Entity: Name"
Cohesion: 0.22
Nodes (8): Dependencies, Entity: Name, Interactions, Key APIs, Location, Notes, Responsibilities, Summary

### Community 152 - "upgrade.test.mts"
Cohesion: 0.07
Nodes (34): Beyond the core pipeline, The pipeline, assertHealthy(), COMMANDS, comparable(), docsOnlyDoctorFailures(), graphifyShape(), migrateConfig() (+26 more)

### Community 153 - "Compaction record: independent-rereview-catch-up"
Cohesion: 0.08
Nodes (26): Compaction record: independent-rereview-catch-up, Section 10: pitch.md#rabbit-holes, Section 11: audit-cycle-1.md, Section 12: deviations.md#s0-2026-09-26, Section 13: deviations.md#s4-2026-09-26, Section 14: deviations.md#s1-2026-09-26, Section 15: deviations.md#s2-2026-09-26, Section 16: deviations.md#s2-gate-2026-09-27 (+18 more)

### Community 154 - "toon-convert.test.mts"
Cohesion: 0.11
Nodes (23): dataEquals(), Conversion, convertOne(), formatMeasure(), main(), measure, deps, project() (+15 more)

### Community 155 - "browser-runtime.test.mts"
Cohesion: 0.11
Nodes (25): Formatting installed content, BrowserReport, catalogEntry(), cli(), CliOptions, CliState, cliStatus(), defaultDeps() (+17 more)

### Community 156 - "connected-memory-consolidation"
Cohesion: 0.10
Nodes (13): 2026-10-23 — umbrella closure approved and published, Closure log entry: connected-memory-consolidation, Incident dispositions, Knowledge ownership and promotion review, Read accounting, Ship knowledge extraction and incident triage, Remaining work: connected-memory-consolidation, Approval and closure (+5 more)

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

### Community 161 - ".project/knowledge/decisions/profile-detection-lives-in-frontmatter-not-in-the-model-id.md"
Cohesion: 0.24
Nodes (9): Alternatives Considered, Consequences, Context, Decision, Decision: Agent profile detection lives in frontmatter, not in the model id, Negative, Positive, Status (+1 more)

### Community 162 - "token-consumption.ts"
Cohesion: 0.15
Nodes (18): hook(), recordCapture(), recordCompletion(), recordSkillUse(), subscribe(), tokenConsumptionV1(), tokenConsumptionV2(), V1BusEvent (+10 more)

### Community 163 - "Project Kickoff"
Cohesion: 0.18
Nodes (11): Context documents, Definition format, Gate, Interview, Labels, Project Kickoff, Publication and recovery, Rules, decision records, and behavior requirements (+3 more)

### Community 164 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 165 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 166 - "orca-launch-gate.mts"
Cohesion: 0.10
Nodes (25): BriefResult, CONTROL, defaultDeps(), Env, InstalledAgentsOptions, Json, LaunchDecision, launcherAcceptable() (+17 more)

### Community 167 - "Phase 1: Plan"
Cohesion: 0.13
Nodes (15): 1. Decompose into scopes, 2. Define machine-checkable exit criteria per scope, 3. Identify parallelism, 4. Inherit risks from pitch, 5. Wireframes (UI scopes only, light), 6. Initialize hill chart, Activities (in order), Adaptive plan size (+7 more)

### Community 168 - "orca-run.mts"
Cohesion: 0.09
Nodes (48): DispatchOptions, dispatchWithRetries(), report(), bad(), checkCatalog(), CliError, collectInput(), Command (+40 more)

### Community 169 - ".claude/skills/workflow-doctor/SKILL.md"
Cohesion: 0.29
Nodes (3): Workflow Doctor, Workflow Doctor, Workflow Doctor

### Community 170 - "hooks"
Cohesion: 0.20
Nodes (10): hooks, PostToolUse, PreToolUse, SessionEnd, SessionStart, Stop, SubagentStart, SubagentStop (+2 more)

### Community 171 - "Compaction record: orca-vendor-dispatch"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-dispatch, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 172 - "Pattern: green fixture tests do not prove the real config file loads"
Cohesion: 0.06
Nodes (33): Fix, How to avoid, Issue: bumping `ai-workflow.toon` to schemaVersion 3 left `config-migrate` writing 2 and 98 tests red at HEAD, Summary, Examples in Codebase, Failure mode this prevents, Issue: `test.skip` is a follow-up, not a finish, Prevention (+25 more)

### Community 173 - "Issue: Title"
Cohesion: 0.25
Nodes (7): Issue: Title, Prevention, Related, Root Cause, Solution, Summary, Symptoms

### Community 174 - "Pattern: Title"
Cohesion: 0.25
Nodes (7): Examples in Codebase, Pattern: Title, Related Patterns, Summary, The Pattern, When NOT to Use, When to Use

### Community 175 - ".claude/agents/cross-pitch-conflict-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 176 - "orca-eval-grader.test.mts"
Cohesion: 0.09
Nodes (21): DATASET_FILE, GradeOptions, GradeReport, GraderLibraries, HOSTILE_SUMMARY_CASE, main(), caseOf(), deps (+13 more)

### Community 177 - "orca-launch-gate.test.mts"
Cohesion: 0.12
Nodes (16): agentProber(), common, engineRoot(), EXAMPLE, fixture(), nodeDeps, Obj, ok (+8 more)

### Community 178 - "/impact — Impact Analysis"
Cohesion: 0.14
Nodes (14): 1. Load the design plan, 2. Trace downstream consumers, 3. Check boundary violations, 4. Identify affected tests, 5. Check knowledge graph for relevant warnings, 6. Risk summary, Confirmation Gate, Context Budget (+6 more)

### Community 179 - "Decision Title"
Cohesion: 0.29
Nodes (6): Consequences, Context, Decision, Decision Title, References, Summary

### Community 180 - "Source-review supplement: workflow-usage-capture"
Cohesion: 0.10
Nodes (22): blockedLine(), main(), object(), ObjectValue, resolvePhaseContext(), COMMAND_PHASES, phaseOfCommand(), What shipped (+14 more)

### Community 181 - "Steps"
Cohesion: 0.12
Nodes (15): 1. Understand the UI requirement, 2. Load design rules, 3. Design component hierarchy, 4. ASCII wireframe (for complex layouts), 5. Generate component skeletons, 6. Generate i18n key list (if applicable), 7. Self-validate each generated file, 8. Present for approval (+7 more)

### Community 182 - "Phase 5: Cooldown"
Cohesion: 0.06
Nodes (27): Cooldown, 1. Knowledge health audit, 2. Issue → pattern → rule promotion, 3. Parked pitches review, 4. Followups triage, 5. Output: cooldown report, 6. User approval gate, Activities (in order) (+19 more)

### Community 183 - "pitch-archive.test.mts"
Cohesion: 0.22
Nodes (16): buildGraph(), extractTitle(), overlayKnowledge(), renderIndex(), commitFixtureLedger(), editLedger(), fixture(), keepV2() (+8 more)

### Community 184 - ".claude/agents/skeptic.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 185 - "/fix — Bug-Fix Entry"
Cohesion: 0.33
Nodes (5): 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix

### Community 186 - "Audit — greenfield-kickoff part A"
Cohesion: 0.14
Nodes (14): Audit — greenfield-kickoff part A, Code reviewer, cycle 1, Code reviewer, cycle 2, Cross-pitch conflict checker, Eval gate, Eval runner, Evidence, Findings (+6 more)

### Community 187 - ".claude/skills/bundle-sync/SKILL.md"
Cohesion: 0.15
Nodes (8): Bundle Sync, Instrumentation and shared adapters, Module and adapter decisions, Parity and discovery evidence, Scope and historical limits, Source-review supplement: ts-runtime-injection, Upgrade and audit lessons, ts-runtime-injection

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

### Community 192 - "Steps"
Cohesion: 0.15
Nodes (13): 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations, 8. Update usage log (+5 more)

### Community 193 - "Setup behaviour run"
Cohesion: 0.09
Nodes (22): Appendix A: Step 1 file list, Check output (exact), Check output (exact), Check output (exact), Commands, in order (from `<P>/code`), Commands, in order (from `<P>/empty`), Commands, in order (from `<P>/starter`), Files created or changed (+14 more)

### Community 194 - "README.md"
Cohesion: 0.16
Nodes (11): Design notes, Managed-write safety and interrupted compaction, How to improve this flow, Set up, Token Consumption, One source, every vendor, What you get, Bundle-only checks (+3 more)

### Community 195 - "Compaction record: ts-runtime-injection"
Cohesion: 0.25
Nodes (8): Compaction record: ts-runtime-injection, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 196 - "Shipped: legacy-upgrade"
Cohesion: 0.20
Nodes (10): Approval and closure, Approval receipt (p2c.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P2c legacy-upgrade, Scope reconciliation (+2 more)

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
Cohesion: 0.11
Nodes (14): knowledge-health, 1. Inventory all knowledge entries, 2. Check for staleness, 3. Check usage (pattern references), 4. Issue-to-Rule Promotion Check, 5. Cross-reference validation, 6. Tag coverage, 7. Generate recommendations (+6 more)

### Community 201 - "Lossless projection in replace-style upserts"
Cohesion: 0.33
Nodes (5): Anti-pattern, Data Modeling Rules, Lossless projection in replace-style upserts, Three safe options (in preference order), Why this matters

### Community 202 - ".claude/agents/eval-runner.md"
Cohesion: 0.14
Nodes (10): Constraints, Gates, Inputs (provided by dispatcher), Output structure, Process, Constraints, Gates, Inputs (provided by dispatcher) (+2 more)

### Community 203 - "validate.test.mts"
Cohesion: 0.11
Nodes (16): after(), project(), createValidator(), lex(), MAX_SOURCE_BYTES, scan(), suggestions, base (+8 more)

### Community 204 - "orca-apply.test.mts"
Cohesion: 0.14
Nodes (13): BASE, deps, Entry, failSecondWrite(), GIT_ENV, makeRepo(), patchFrom(), put() (+5 more)

### Community 205 - "Project Kickoff"
Cohesion: 0.18
Nodes (11): Context documents, Definition format, Gate, Interview, Labels, Project Kickoff, Publication and recovery, Rules, decision records, and behavior requirements (+3 more)

### Community 206 - "Source-review supplement: state-ai-authoring"
Cohesion: 0.20
Nodes (10): slot(), Audit cycle 1, Build deviations and rulings, Follow-ups and limits, Historical contradictions, Live harness and matrix, Scope and contract, Source-review supplement: state-ai-authoring (+2 more)

### Community 207 - "Optional Orca vendor policy"
Cohesion: 0.14
Nodes (15): claude(), Automatic start (every workflow phase), CLI, grader and live-smoke status, Codex startup and coordinator preparation, Contract check, Explicit runtime inspection, Inspect without execution, `integrations.orca` in `ai-workflow.toon` (schemaVersion 3) (+7 more)

### Community 208 - "Issue: a leftover OpenCode service stalls the workflow doctor"
Cohesion: 0.13
Nodes (13): Alternatives rejected, Decision, Decision: the ship verifier takes its check list from one route, Limits, References, Summary, Issue: a leftover OpenCode service stalls the workflow doctor, Prevention (+5 more)

### Community 209 - "workflow-doctor.test.mts"
Cohesion: 0.13
Nodes (18): bunProbe, CaptureGroup, captureMiswirings, captureWiring(), Check, checks(), contractCheck(), doctorNodeExecutable() (+10 more)

### Community 210 - "Refactor & Dead Code Cleaner"
Cohesion: 0.17
Nodes (12): 1. Analyze, 2. Verify, 3. Remove Safely, 4. Consolidate Duplicates, Core Responsibilities, Detection Commands, Key Principles, Refactor & Dead Code Cleaner (+4 more)

### Community 212 - ".claude/agents/eval-regression-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 213 - "skill-vendors.mts"
Cohesion: 0.14
Nodes (17): context(), Registry, RegistryEntry, AdapterFile, cursorMirrors(), defaultDeps(), defaults, discoverVendors() (+9 more)

### Community 214 - "Entity: Graphify (knowledge-graph front end)"
Cohesion: 0.20
Nodes (10): Knowledge Graph, Dependencies, Entity: Graphify (knowledge-graph front end), Interactions, Key APIs, Location, Notes, Responsibilities (+2 more)

### Community 215 - "changelog.test.mts"
Cohesion: 0.17
Nodes (21): allArgs(), arg(), buildEntry(), bump(), codeOf(), Context, EntryParts, fail() (+13 more)

### Community 216 - "stack.md"
Cohesion: 0.13
Nodes (7): Plan, ui-design, Commands, Environment, Not Applicable, Runtime, Stack Context

### Community 217 - "Pitch Compress"
Cohesion: 0.14
Nodes (14): decision(), Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md (+6 more)

### Community 219 - "Test-coverage review: greenfield-kickoff part A (A1 detector)"
Cohesion: 0.14
Nodes (14): assertState(), Symptoms, The Pattern, When NOT to Use, Commands, F-1 — HIGH — the `.env*` / `credentials.json` / `settings.local.json` exclusion is dead code, F-3 — MEDIUM — the `.project/` scaffold branch has no test that can fail, F-4 — MEDIUM — reason strings are a user-facing contract and are never asserted (+6 more)

### Community 220 - ".claude/skills/changelog/SKILL.md"
Cohesion: 0.15
Nodes (9): Changelog, Changelog, How to run it, What it writes, When to run it, Changelog, How to run it, What it writes (+1 more)

### Community 221 - "skill-registry.test.mts"
Cohesion: 0.14
Nodes (6): Operation, RegistryContext, require, shim, testDeps, withKill()

### Community 222 - "Pitch Compress"
Cohesion: 0.17
Nodes (12): Keep a pitch small while it is built, Ledger version 2 (the authoring format), Pitch Compress, Restore, Step 1 — Inventory, Step 2 — Build the coverage ledger (real extraction work, not a script), Step 3 — Write done-work.md, Step 4 — Archive (recovery, before anything is removed) (+4 more)

### Community 223 - "checkAgent"
Cohesion: 0.17
Nodes (15): checkAgent(), escapeRegExp(), extractAgentProfile(), loadModelsBlock(), What happened, Audit chronology, Build decisions and incidents, Follow-ups and historical limits (+7 more)

### Community 224 - "Compaction record: orca-vendor-reconcile-integration"
Cohesion: 0.22
Nodes (9): Compaction record: orca-vendor-reconcile-integration, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes (+1 more)

### Community 225 - ".claude/agents/appetite-auditor.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 226 - ".claude/agents/cross-pitch-projector.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 227 - "Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit"
Cohesion: 0.29
Nodes (7): Exemptions, Related, Rule: every canonical-file edit ships its Cursor byte-copy regen in the same commit, The rule, Verification, When this rule does NOT apply, Why this rule exists

### Community 228 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.08
Nodes (25): Consolidation scaffold migration, Large pitch folders, Per-pitch legacy upgrades, Upgrade from JavaScript entry files, Version Log & Bundle Sync, Token Consumption Collector, consolidation(), partial() (+17 more)

### Community 229 - "workflow-contracts.test.mts"
Cohesion: 0.27
Nodes (8): auditRequirements(), buildRequirements(), { fs, path }, kickoffHeadings(), kickoffRules(), kickoffSection(), read(), ROOT

### Community 230 - "Plan: greenfield-kickoff, part B2a (interview, definition and hand-over)"
Cohesion: 0.14
Nodes (14): Before S1: command name (owner-assisted), Blast radius, Exit criteria per scope, Golden eval (at `/audit`), Living-spec deviations log, Parallel dispatch plan, Plan: greenfield-kickoff, part B2a (interview, definition and hand-over), Risks (from the pitch) (+6 more)

### Community 232 - "Pitch: greenfield-kickoff"
Cohesion: 0.20
Nodes (10): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Evaluation (AI-prompt scope), Knowledge consulted, No-gos (this pitch), Pitch: greenfield-kickoff, Problem, Rabbit holes (+2 more)

### Community 233 - "transcript-usage.mts"
Cohesion: 0.19
Nodes (15): TranscriptRead, admit(), claudeProjects(), count(), field(), isObject(), MessageUsage, parse() (+7 more)

### Community 234 - "usableShape"
Cohesion: 0.35
Nodes (13): hasFields(), isCount(), isCountOrNull(), isObject(), isStoredFlow(), isStoredRecord(), isText(), routingResolves() (+5 more)

### Community 235 - "audit-b2a.md"
Cohesion: 0.18
Nodes (7): Findings, Review focus results, security.md walk, Security review: greenfield-kickoff B2a, narrow check (security-reviewer, claude-sonnet-5-5), Security summary, The four rules, What I tried that did not work, or found nothing

### Community 237 - "Source-review supplement: test-execution-performance"
Cohesion: 0.20
Nodes (10): Historical contradictions, Measured outcome, No-gos, Open followups, Rabbit holes, Research notes, Scopes and deviations, Source-review supplement: test-execution-performance (+2 more)

### Community 238 - "Shipped: connected-process-graph"
Cohesion: 0.18
Nodes (11): Approval and closure, Approval receipt (p1.approved.toon), Audit acceptance, Deviations, no-gos and rabbit holes, Knowledge, followups and documentation, Ownership and release attribution, P1 connected-process-graph, Scope reconciliation (+3 more)

### Community 239 - "Build log: greenfield-kickoff (part A)"
Cohesion: 0.11
Nodes (18): 2026-11-27 A1: real installs reported `unclear`, 2026-11-27 A1: the full verifier failed after the worker reported green, 2026-11-27 A2: neither documented install route can report `empty` (blocker, plan assumption), 2026-11-27 A2 resolution and evidence, 2026-11-27 A leftover OpenCode service made the verifier fail, 2026-11-27 Audit, 2026-11-27 B1 audit, 2026-11-27 B1 build (+10 more)

### Community 240 - "spawnSync"
Cohesion: 0.09
Nodes (34): stopped(), fixture(), run(), flags, repo, script, testDeps, tmpdir() (+26 more)

### Community 241 - "Eval Harness"
Cohesion: 0.18
Nodes (11): Adding a new case, Adding a new judge rubric, Cost control, Dataset format, Directory map, Eval Harness, Interpreting the report, Known scope (example) (+3 more)

### Community 242 - ".project/knowledge/patterns/a-grader-reports-executed-and-unexecuted-cases-separately.md"
Cohesion: 0.05
Nodes (36): Issue: a killed in-place mutation script leaves the source mutated, Prevention, Resolution, Summary, Pattern: shorten instructions behind a frozen baseline; keep rejected candidates and defer a scope rather than tune it, Summary, Evidence, Pattern: a grader reports executed and unexecuted cases separately (+28 more)

### Community 243 - "Compaction record: fix-workflow-runner-env"
Cohesion: 0.20
Nodes (10): Compaction record: fix-workflow-runner-env, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored, Section 4: SHIPPED.md#known-behavior-change, Section 5: SHIPPED.md#knowledge-extracted, Section 6: SHIPPED.md#followups, Section 7: log.md#verified-triage (+2 more)

### Community 244 - "facts-project.mts"
Cohesion: 0.11
Nodes (20): Depth, Fact, Facts, INERT, Limits, REPORT_DIRECTORY, Status, STATUSES (+12 more)

### Community 245 - "Audit — greenfield-kickoff part B1"
Cohesion: 0.14
Nodes (14): Audit — greenfield-kickoff part B1, Code reviewer, Cross-pitch conflict checker, Cycle 2 (requested by the owner), Eval gate, Eval runner, Eval runner, cycle 2, Evidence (+6 more)

### Community 246 - "workflow-capture.mts"
Cohesion: 0.08
Nodes (40): Activity, AgentKind, argumentsOf(), boundedText(), capture(), CAPTURE_MESSAGES, CaptureEvent, CaptureResolver (+32 more)

### Community 247 - "pitch-compress.mts"
Cohesion: 0.06
Nodes (77): accountFiles(), bodyHashOf(), groupHashOf(), isGroupPath(), AcceptedGap, assertPlainPath(), buildLedger(), checkDestination() (+69 more)

### Community 248 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 249 - ".project/knowledge/decisions/effective-sync-bases-and-bounded-font-discovery.md"
Cohesion: 0.07
Nodes (27): Consequences, Decision, Decision: Effective sync bases and bounded font discovery, References, Summary, Audit context, Effective-base contract and boundaries, Source-review supplement: bundle-sync-marker-fix (+19 more)

### Community 250 - "AI-Assisted Development Workflow"
Cohesion: 0.12
Nodes (17): Adaptive confirmation gate, AI-Assisted Development Workflow, Big-batch feature (full pipeline), Bug fix, Confirmation gate philosophy, Hill chart, Hotfix, Lite shape (small task or user rejection) (+9 more)

### Community 251 - "knowledge"
Cohesion: 0.11
Nodes (19): What this project uses, knowledge(), outcome(), Step 5b: Build the Knowledge Graph, What this project uses, Step 5b: Build the Knowledge Graph, P2a-S4 — Outcome-record template + lint, 1. Is the "disconnected files" problem real? (+11 more)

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

### Community 256 - "Test coverage review — B2a greenfield-kickoff (project-kickoff skill + setup routing)"
Cohesion: 0.18
Nodes (10): 1. The `kickoff:` suite is red: the setup skill contradicts the owner decision it is supposed to encode, A. Rules that are correctly guarded, acknowledged, B. `setup-validator.mts` covers two rules the text tests also cover, C. The eval dataset could not be reviewed, D. `kickoff:` suite vs the rest of the file, must-fix, Reproducing this review (+2 more)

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
Cohesion: 0.14
Nodes (12): Architecture, Codex Orca coordination, Confirmation gate (always), Guardrails, Product, Project Records, Project specifics, Response style (caveman mode) (+4 more)

### Community 261 - "Done Work"
Cohesion: 0.11
Nodes (18): 00-package-less-ship-verification — shipped 2026-11-25, 01-review-bench-hardening — shipped 2026-11-26, 02-workspace-slim — shipped 2026-11-26, archify-replaces-state — shipped 2026-11-23, connected-memory-consolidation — shipped 2026-10-23, Done Work, fix-bun-project-preload — shipped 2026-11-27, fix-graphify-knowledge-query — shipped 2026-11-26 (+10 more)

### Community 262 - "re-shape-retrieval.md"
Cohesion: 0.06
Nodes (27): Cross-pitch projection: 03-knowledge-distill re-shape-retrieval, Selective routing eval critique, Skeptic critique of selective source loading, Hill chart for selective source loading, Knowledge distill parked, Gate-question comparison, Limits, Method (+19 more)

### Community 263 - ".claude/skills/checkpoint/SKILL.md"
Cohesion: 0.22
Nodes (5): checkpoint, /checkpoint — Save Pitch Progress, Steps, /checkpoint — Save Pitch Progress, Steps

### Community 264 - "2. Search by Scope"
Cohesion: 0.18
Nodes (11): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Knowledge (`/search knowledge "query"`) (+3 more)

### Community 266 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 267 - "Compaction record: state-quoted-fonts"
Cohesion: 0.17
Nodes (12): Compaction record: state-quoted-fonts, Section 10: audit-cycle-1.md, Section 11: log.md#s1-2026-09-26, Section 1: SHIPPED.md#scope-reconciliation, Section 2: SHIPPED.md#verification, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#rabbit-holes-and-deviations (+4 more)

### Community 268 - "Eval Workflow"
Cohesion: 0.40
Nodes (5): 1. Define (Before Coding), 2. Implement, 3. Evaluate, 4. Report, Eval Workflow

### Community 269 - "flow-render.mts"
Cohesion: 0.16
Nodes (23): Cellish, checked(), esc(), FILE_NAMES, flatten(), GENERATOR, MARKER_LINE(), MARKER_START (+15 more)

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
Cohesion: 0.10
Nodes (20): 1. Parse Search Query, 2. Search by Scope, 3. Rank Results, 4. Present Results, 5. Offer Actions, ADRs (`/search adrs "query"`), All (default), Date filter (`since:`) (+12 more)

### Community 275 - "3. Findings"
Cohesion: 0.12
Nodes (17): 1. Inputs and method, 2. Classification of the other active pitches, 3. Findings, 4. Merge order, 5. Checklist, item by item, 6. Findings summary (severity order), 7. What I tried that did not work, 8. Bottom line (+9 more)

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

### Community 286 - "Re-shape 2026-11-28 (second): B2b against shipped B2a"
Cohesion: 0.20
Nodes (10): Appetite, Bet decision (B2b), Breadboard, Critique of B2b (2026-11-28), Evaluation, Knowledge consulted, No-gos (B2b), Problem (+2 more)

### Community 287 - "Source-review supplement: runner-aware-runtime-boundary-validator"
Cohesion: 0.20
Nodes (10): Audit triage, Build history, Deviations, Historical contradictions, Limits and open items, Related records, Scope and risks, Source-review supplement: runner-aware-runtime-boundary-validator (+2 more)

### Community 288 - "parseRange"
Cohesion: 0.22
Nodes (9): engineRange, parseRange(), Followups, Historical verification, Limits and no-gos, Problem and design, Scopes and behavior, Source-review supplement: orca-engines-range (+1 more)

### Community 289 - ".claude/skills/ship-pitch/SKILL.md"
Cohesion: 0.17
Nodes (8): Ship pitch, Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 290 - "Codex handoff — start here"
Cohesion: 0.22
Nodes (8): Codex handoff — start here, How Codex finds things here, Orca (opt-in, off unless `AI_WORKFLOW_ORCA_MULTI_AGENT` is exactly `true`), Rules that bite, Run and verify, State right now, Suggested first steps in Codex, What this repository is

### Community 291 - "Re-shape 2026-11-28: part B2 in two slices"
Cohesion: 0.22
Nodes (9): B2a: interview, definition and hand-over, B2b: saved draft and resume, Bet decision (B2a), Critique of B2 (2026-11-28), Evaluation (B2), No-gos (B2), Problem (B2), Rabbit holes (B2) (+1 more)

### Community 292 - "Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine"
Cohesion: 0.07
Nodes (24): Issue: a headless CLI can work in the wrong directory even when the process cwd is right, Prevention, Solution, Summary, Issue: the git-ignored `ai_workflow_env.json` (runner `bun`) makes a test that empties PATH fail on a developer machine, Rule, Summary, Issue: a `node --test` child started from inside a test inherits `NODE_TEST_CONTEXT` (+16 more)

### Community 293 - "Pitch compaction"
Cohesion: 0.11
Nodes (15): Answers, Independent check: **not passed**, Deletion gate, Evidence retention, Group coverage, Individual judgment, Inventory and records, Live evidence repair (+7 more)

### Community 295 - ".project/knowledge/decisions/unified-toon-config-schema-v2.md"
Cohesion: 0.07
Nodes (24): _comment, $schema, Contracts, Data grammar 1.0, Decision: TOON data grammar 1.0 for workflow-only data files, Why a second grammar, Decision: workflow data files use their own TOON grammar, separate from the configuration parser, Context (+16 more)

### Community 296 - "Instance-managed skills"
Cohesion: 0.25
Nodes (8): All vendors available in the project, Bundle-sync migration (`skill-sync.mts`), Doctor and setup integration, Inspect, choose and install, Instance-managed skills, Lifecycle and recovery, Registry and source packages, Verification

### Community 297 - "Source-review supplement: state-report-redesign"
Cohesion: 0.22
Nodes (9): Audit triage, Contract and docs, Historical contradictions, Limits and open items, Scope and contract, Source-review supplement: state-report-redesign, Standing constraints, Verification history (+1 more)

### Community 298 - "Pitch: workflow-v3-rollout"
Cohesion: 0.22
Nodes (8): Amendment (2026-10-21), Bet decision, Knowledge consulted, No-gos (this pitch), Pitch: workflow-v3-rollout, Problem, Rabbit holes, Solution sketch (breadboard)

### Community 299 - "Plan"
Cohesion: 0.25
Nodes (8): Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit, When to use

### Community 304 - "token-consumption.test.mts"
Cohesion: 0.07
Nodes (29): CollectorInput, CompletionRecord, Routing, SNAPSHOT_REVISION, BLOCKS, Claude, CLI, COLLECTOR (+21 more)

### Community 305 - "3. Findings"
Cohesion: 0.22
Nodes (9): 3. Findings, F1 — medium — `SETUP.md` is co-owned by two active pitches and pitch 07 was shaped against text the change replaced, F2 — low — `ai-framework/docs/setup.md` — same region, two writers, contradictory routing sentences, F3 — medium — the detector gains a dependency (`entry-import.mts`) that no active record owns, and keeps one (`consolidation-migrate.mts`) that pitch 06 owns and syncs, F4 — medium — the rollout hand-merge of the new routing text is acknowledged but owned by nobody, and B1's plan carries no exit criterion for it, F5 — medium — on the new folder-in-project route the copied root entry files point at a `SETUP.md` that is not at the project root, and the change decided not to touch them, F6 — low — `_followups.md` and `status.md` are shared append targets of all four active pitches, F7 — low — pitch 05 is disjoint from the change, but its recorded position in the implementation order contradicts its real dependency (+1 more)

### Community 306 - ".claude/skills/critique/SKILL.md"
Cohesion: 0.12
Nodes (9): Critique, Shape, Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition (+1 more)

### Community 307 - "runDirect"
Cohesion: 0.10
Nodes (26): prompt(), evaluateLaunch(), isWorkerContext(), resolveExecutable(), runDirect(), Decision, The Pattern, B2b appetite critique (+18 more)

### Community 308 - "Re-shape knowledge distill around selective source loading"
Cohesion: 0.15
Nodes (13): Bet decision, Boundaries, Critique findings, Critique round 2 (2026-11-27, Orca), Initial evidence, Knowledge consulted, No-gos (this pitch), Problem (+5 more)

### Community 309 - "Shipped: greenfield-kickoff"
Cohesion: 0.22
Nodes (9): Docs, Followups generated, No-gos honored, Rabbit holes, Scopes, Shipped: greenfield-kickoff, The promised outcome, Verification (+1 more)

### Community 310 - "Metrics report dimensions: retained source detail"
Cohesion: 0.22
Nodes (9): Audit cycle 1, Audit cycle 2, Behavior and schema contract, Constraints and bounds, Followups, lessons and later history, Metrics report dimensions: retained source detail, Payload spike and async correction, Scope execution and deviations (+1 more)

### Community 312 - ".claude/agents/knowledge-historian.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 313 - "Cross-pitch conflict check: greenfield-kickoff B2a"
Cohesion: 0.20
Nodes (10): Change set, Classification by pitch, Cross-pitch conflict check: greenfield-kickoff B2a, F1. acknowledged: pure overlap on `SETUP.md` with pitch 07, F2. acknowledged: adjacent overlap between kickoff recovery and installed skill packages (pitch 07), Findings, Limits and unverified items, Merge order (+2 more)

### Community 316 - "overview.md"
Cohesion: 0.09
Nodes (14): fix, shape-lite, switch, 1. Triage (gated), 2. Build → Audit → Ship, Agent recommendations, /fix — Bug-Fix Entry, When NOT to use /fix (+6 more)

### Community 317 - "Plan"
Cohesion: 0.25
Nodes (8): Activities, Adaptive plan size, Confirmation gate, Output, Plan, Transition, Verification at /plan exit, When to use

### Community 318 - "Critique: greenfield-kickoff — eval-regression-projector"
Cohesion: 0.40
Nodes (4): Critique: greenfield-kickoff — eval-regression-projector, Summary, What the golden cases currently catch, What they do NOT catch

### Community 319 - "plan-b1.md"
Cohesion: 0.36
Nodes (3): Hill chart: greenfield-kickoff, Hill positions reference, Positions

### Community 320 - "createNodeDeps"
Cohesion: 0.07
Nodes (38): defaultDeps(), anchorsOf(), BrokenLink, checkLinks(), collect(), defaultDeps(), LinkReport, linksOf() (+30 more)

### Community 321 - "skill-compress-guard.test.mts"
Cohesion: 0.21
Nodes (8): canCompress(), CompressVerdict, defaultDeps(), PROTECTED_DIRS, pythonAvailable(), resolveReal(), testDeps, Examples in Codebase

### Community 323 - ".claude/agents/architect.md"
Cohesion: 0.07
Nodes (27): 1. Current State Analysis, 1. Modularity & Separation of Concerns, 2. Requirements Gathering, 2. Scalability, 3. Design Proposal, 3. Maintainability, 4. Security, 4. Trade-Off Analysis (+19 more)

### Community 324 - ".cursor/agents/code-reviewer.md"
Cohesion: 0.13
Nodes (14): Approval criteria, Best Practices (LOW), Code Quality (HIGH), Confidence-Based Filtering, Frontend Framework Patterns (HIGH), Hard rules (always apply, no exceptions), Node.js/Backend Patterns (HIGH), Output structure (+6 more)

### Community 325 - "Shipped: greenfield-kickoff, part A"
Cohesion: 0.25
Nodes (8): Docs, Knowledge and follow-up, No-gos honored, Open at ship, Rabbit holes (part A), Scopes, Shipped: greenfield-kickoff, part A, Verification

### Community 327 - "Rollout readiness: workflow-v3-rollout"
Cohesion: 0.25
Nodes (7): Bundle fixes found by this run (applied), Per-project steps for the PR, Resolved after this run (2026-10-17, same day), Results, Rollout readiness: workflow-v3-rollout, Rollout step added, Still open (flagged)

### Community 328 - "Security review: greenfield-kickoff B2a (project-kickoff skill and setup routing)"
Cohesion: 0.20
Nodes (9): A1. Secrets in existing files can reach tool output or arguments, A2. Replacing a file is not atomic, Acknowledged, `ai-framework/rules/security.md`, item by item, Focus results, M1. The re-check just before each write is missing, and its replacement sentence cannot be followed, Must-fix, Security review: greenfield-kickoff B2a (project-kickoff skill and setup routing) (+1 more)

### Community 329 - "Shipped: greenfield-kickoff, part B2a"
Cohesion: 0.22
Nodes (9): Audit, Docs, Knowledge and follow-up, No-gos honored, Open at ship, Rabbit holes, Scopes, Shipped: greenfield-kickoff, part B2a (+1 more)

### Community 330 - "standalone"
Cohesion: 0.20
Nodes (9): standalone(), Process relations in the graph, greenfield-kickoff: appetite-auditor, Consequences for the rollout, Open inputs the rollout must close before bet, Rollout input: connected-memory-consolidation work, What is being built and what each project receives, P1-S4 — Graphify integration (+1 more)

### Community 332 - "Pattern: Warn text patches need their own test assertion"
Cohesion: 0.25
Nodes (8): Examples in Codebase, Pattern: Warn text patches need their own test assertion, Related Patterns, Summary, The Pattern, What happened, When NOT to Use, When to Use

### Community 333 - "Compaction record: orca-vendor-reconcile"
Cohesion: 0.25
Nodes (8): Compaction record: orca-vendor-reconcile, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#audit, Section 4: SHIPPED.md#no-gos-honored, Section 5: SHIPPED.md#followups, Section 6: pitch.md#no-gos, Section 7: pitch.md#rabbit-holes

### Community 334 - ".claude/skills/project-kickoff/SKILL.md"
Cohesion: 0.07
Nodes (21): Architecture Context, Data Flow, Integrations, Layout, Optional Orca policy diagnostics, Overview, Project Records, Core Capabilities (+13 more)

### Community 335 - "Shipped: greenfield-kickoff, part B1"
Cohesion: 0.20
Nodes (10): Audit, Docs, Knowledge and follow-up, No-gos honored, Open at ship, Part B1 goal, Rabbit holes, Scopes (+2 more)

### Community 338 - "Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason"
Cohesion: 0.03
Nodes (72): Consequences, Decision: the OpenCode `--agent` id is read from the host's installed agents, never guessed from a version, Summary, Why not the alternatives, Context, Decision, Decision: the Orca caller-identity lookup is bounded by live work, and a refused start keeps its reason without weakening ownership, Delivered scopes, no-gos and rabbit holes (kept when the pitch folder was compacted, 2026-11-23) (+64 more)

### Community 339 - ".claude/skills/setup-validator/SKILL.md"
Cohesion: 0.29
Nodes (3): Setup Validator, Setup Validator, Setup Validator

### Community 340 - "Findings"
Cohesion: 0.15
Nodes (12): Checklist G, Findings, High — Bun startup can use project configuration before detection, Low — Unreadable regular files can produce a definitive state, Medium — A manifest in the analyzed install can suppress real project files, Medium — Filename controls reach terminal output and evidence has no safe Markdown representation, Medium — Path-based directory checks leave a symlink race, Medium — The directory entry limit applies after the listing allocation (+4 more)

### Community 343 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 344 - "Plan: {slug}"
Cohesion: 0.22
Nodes (8): Exit criteria per scope (machine-checkable, ≥1 per scope), Living-spec deviations log, Parallel dispatch plan, Plan: {slug}, Risks (inherited from pitch rabbit holes), S1 — {name}, Scopes, Wireframes (UI scopes only, light)

### Community 345 - "Status"
Cohesion: 0.25
Nodes (8): Active pitches, /cooldown due now (17 ships since the 2026-10-23 forced cooldown), /cooldown reviewed 2026-10-21 (forced; 5 ships since; due now, no decision pre-approved; consolidation shipped), Followups backlog, Open rabbit holes across active pitches, Parked pitches, Recent ships (last 5), Status

### Community 346 - "Audit: greenfield-kickoff part B2a"
Cohesion: 0.22
Nodes (9): Audit: greenfield-kickoff part B2a, Behavior runner, Code reviewer, Cross-pitch conflict checker, Evidence, Findings, Security recheck (cycle 2), Security reviewer (+1 more)

### Community 347 - "Closing criteria requiring an owner decision"
Cohesion: 0.33
Nodes (5): Closing criteria requiring an owner decision, Decision, Existing history collector reads recovery archives, Owner decision — 2026-10-23, Scenario-C retained bytes

### Community 349 - "Compaction record: readme-split"
Cohesion: 0.12
Nodes (14): Audit evidence and exclusions, Checker limits and review provenance, Documentation ownership, Source-review supplement: readme-split, Compaction record: readme-split, Section 1: SHIPPED.md#final-verification, Section 2: SHIPPED.md#reconciliation, Section 3: SHIPPED.md#no-gos-honored (+6 more)

### Community 352 - "Decision: setup offers kickoff recovery only for missing files, before code or shaping"
Cohesion: 0.20
Nodes (10): Decision: the kickoff ships without a saved draft, Summary, What a later attempt has to solve, Why, Accepted costs, Decision, Decision: setup offers kickoff recovery only for missing files, before code or shaping, References (+2 more)

### Community 353 - "4. Overlap classification, per pitch, with the ownership line"
Cohesion: 0.40
Nodes (5): 04-greenfield-kickoff B1 vs 05-workspace-recovery — **disjoint**, 04-greenfield-kickoff B1 vs 06-workflow-v3-rollout — **adjacent (downstream consumer)**, 04-greenfield-kickoff B1 vs 07-archify-local-library — **adjacent (co-writer of the same files)**, 4. Overlap classification, per pitch, with the ownership line, Cross-check against the previous audit

### Community 357 - "Pitch: workspace-recovery"
Cohesion: 0.40
Nodes (4): Findings to start from (critique of 2026-11-25, `../02-workspace-slim/critique/`), No-gos (carried), Pitch: workspace-recovery, Problem

### Community 358 - "opencode.json"
Cohesion: 0.29
Nodes (5): agent, instructions, model, plugin, $schema

### Community 359 - "withPlugin"
Cohesion: 0.33
Nodes (4): snapshotOf(), V1Hooks, V1Plugin, withPlugin()

### Community 361 - "Hill chart: knowledge-distill"
Cohesion: 0.40
Nodes (4): Hill chart: knowledge-distill, Hill positions reference, Positions, Stuck-uphill watch

### Community 363 - "Ship pitch"
Cohesion: 0.29
Nodes (7): Activities (in order), Confirmation gate, Optional Orca multi-agent (off by default), Output, Ship pitch, Transition, When to use

### Community 364 - "/search — Search Project Knowledge"
Cohesion: 0.14
Nodes (10): search, Date filter (`since:`), Decision filter (`decision:`), Error filter (`error:`), Important Rules, /search — Search Project Knowledge, Search Tips, Special Filters (+2 more)

### Community 367 - ".claude/agents/test-coverage-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 368 - "Security review: greenfield-kickoff part B1"
Cohesion: 0.22
Nodes (8): 1. HIGH: the source-folder skip never checks the SETUP.md title, so a project can be reported `empty`, 2. LOW: the instructions do not say to quote a renamed source path, Checklist walk, Findings, Other things tried that did not break it, Scope notes, Security review: greenfield-kickoff part B1, SETUP.md command and instruction changes

### Community 369 - "Code review: greenfield-kickoff B2a"
Cohesion: 0.29
Nodes (6): Code review: greenfield-kickoff B2a, Findings, must-fix — publication write order contradicts the contract and the contract test, Scope, Unverified due to partial review folder, What was verified and passed

### Community 370 - "Security re-check: greenfield-kickoff B1 (second, narrow review)"
Cohesion: 0.29
Nodes (6): Evidence, Findings, Quoting instructions (`SETUP.md:69-74`), Security re-check: greenfield-kickoff B1 (second, narrow review), Security summary, Skip conditions and starter-file rule

### Community 371 - "Portable AI Development Workflow"
Cohesion: 0.29
Nodes (7): Checking a project without running its code, Choose the script runtime, Concepts (read this first), Documentation, Orca mode (multi-agent), Portable AI Development Workflow, Set up

### Community 373 - "Changelog"
Cohesion: 0.07
Nodes (27): [1.0.0] - 2026-09-23, [1.1.0] - 2026-09-23, [2.11.0] - 2026-10-08, [2.11.1] - 2026-10-08, [2.15.1] - 2026-10-08, [2.22.1] - 2026-10-09, [2.31.2] - 2026-10-18, [2.39.0] - 2026-10-21 (+19 more)

### Community 376 - "Pitch: archify-local-library"
Cohesion: 0.25
Nodes (8): Bet decision, Critique findings (auto-populated by /critique for big-batch + AI scopes), Knowledge consulted, No-gos (this pitch), Pitch: archify-local-library, Problem, Rabbit holes, Solution sketch (breadboard, NOT wireframe)

### Community 377 - "Workflow usage metrics"
Cohesion: 0.29
Nodes (7): Bounds and failures, Hook-to-event mapping (planned), Joined token/time report, Reading the evidence, Record and report, Time and flow, Workflow usage metrics

### Community 378 - ".project/knowledge/decisions/legacy-upgrade-drift-acceptance-binds-both-versions.md"
Cohesion: 0.18
Nodes (8): Consequences, Context, Decision, Decision: accept reviewed destination drift by binding both versions, Best possible case for this batch, Load test: **failed**, Today, With the compact form

### Community 381 - "Implementation plan for selective source loading"
Cohesion: 0.29
Nodes (7): Approval, Blast radius, Command and data contract, Exit criteria, Implementation plan for selective source loading, Risks, Scope

### Community 382 - "Shape Lite"
Cohesion: 0.29
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 383 - "Build Error Resolver"
Cohesion: 0.17
Nodes (12): 1. Collect All Errors, 2. Fix Strategy (MINIMAL CHANGES), 3. Common Fixes, Build Error Resolver, Core Responsibilities, Diagnostic Commands, DO and DON'T, Priority Levels (+4 more)

### Community 384 - "Shape Lite"
Cohesion: 0.33
Nodes (6): Arguments, Guardrails, Shape Lite, Steps, Transition, When to use

### Community 386 - "Pattern: check a project before an install writes into it"
Cohesion: 0.33
Nodes (6): Examples in Codebase, Pattern: check a project before an install writes into it, Summary, The Pattern, When NOT to Use, When to Use

### Community 388 - ".project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md"
Cohesion: 0.40
Nodes (4): Issue: lint-clean outcome records did not prove navigable retained content, Observation, Prevention, Resolution

### Community 391 - "Should-fix"
Cohesion: 0.33
Nodes (6): S1. The kickoff skill never says that a "safe" check must not follow links, S2. "Show the definition" has no credential exception, S3. Setup's recovery inventory and shape check have no "ignore instructions" rule, S4. The route choice note is written on the kickoff branch without being previewed, S5. The contract tests do not protect most of the read-side and secrets rules, Should-fix

### Community 393 - "Decision: TOON subset grammar for `ai-workflow.toon`"
Cohesion: 0.40
Nodes (5): Decision: TOON subset grammar for `ai-workflow.toon`, Migration rule, Rejection modes, Spec version, Subset grammar

### Community 394 - "Decision: caveman brevity mode is the default for every skill, agent, and session"
Cohesion: 0.40
Nodes (5): Consequences, Context, Decision, Decision: caveman brevity mode is the default for every skill, agent, and session, Related

### Community 396 - ".project/knowledge/issues/verified-cache-review-does-not-authorize-archive-search.md"
Cohesion: 0.40
Nodes (4): Containment, Issue: broad review search crossed a per-slug archive authorization boundary, Observation and uncertainty, Prevention

### Community 397 - "Shape"
Cohesion: 0.29
Nodes (7): Activities (in order), AI-prompt scopes (extra discipline), Confirmation gate, Output, Shape, Transition, When to use

### Community 398 - "Bundle Sync"
Cohesion: 0.29
Nodes (7): Bundle Sync, Next steps (what a sync cannot do for the project), Step 1 — Dry run, Step 2 — Gate, Step 3 — Apply (only after approval), Step 4 — Verify, What it compares

### Community 399 - "should-fix"
Cohesion: 0.40
Nodes (5): 2. Required setup Step 0 rules have no assertion: reversing them keeps the suite green, 3. Required publication rules in the kickoff skill have no assertion, 4. The docs and README rules are asserted only by absence, not by content, 5. The shipped-files and relations entries for the new skill are not asserted by any `kickoff:` test, should-fix

### Community 400 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 401 - "Critique"
Cohesion: 0.29
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 402 - "Pitch compaction: retained delivery and safety history"
Cohesion: 0.29
Nodes (7): Audit failures, fixes and confidence, Build verification and unique lessons, Followups, version and later narrative, Pitch compaction: retained delivery and safety history, Preservation and deletion contract, Scope and eligibility, Shared machinery and generated context

### Community 406 - "Portable skill installation: retained source history"
Cohesion: 0.29
Nodes (7): Audit findings and confidence, Delivered behavior and ownership, Followups and release history, Portable skill installation: retained source history, Sync and formatting decisions, Vendor parity and activation, Verification and incidents

### Community 408 - "Measurement scripts: connected-memory-consolidation"
Cohesion: 0.50
Nodes (3): baseline.mts, Measurement scripts: connected-memory-consolidation, precision.mts

### Community 411 - "Critique"
Cohesion: 0.33
Nodes (6): Critique, Disposition (advisory, not gating), Output, Perspective subagents (parallel fan-out), Transition, When to use

### Community 412 - ".claude/agents/i18n-checker.md"
Cohesion: 0.17
Nodes (8): Constraints, Inputs (provided by dispatcher), Output structure, Process, Constraints, Inputs (provided by dispatcher), Output structure, Process

### Community 413 - "isSupportedVersion"
Cohesion: 0.24
Nodes (10): isSupportedVersion(), Build log and lessons, Delivered scope, Drift ledger and sync proof, Historical contradictions, Problem and pitch, Release state and open items, Scope and limits (+2 more)

### Community 414 - "Review Checklist"
Cohesion: 0.29
Nodes (7): Best Practices (LOW), Code Quality (HIGH), Frontend Framework Patterns (HIGH), Node.js/Backend Patterns (HIGH), Performance (MEDIUM), Review Checklist, Security (CRITICAL)

### Community 416 - "Cross-pitch projection for greenfield kickoff B2"
Cohesion: 0.40
Nodes (4): Checked, Cross-pitch projection for greenfield kickoff B2, Findings, Projected file sets

### Community 418 - ".project/knowledge/patterns/a-version-migrator-edits-the-token-not-the-model.md"
Cohesion: 0.12
Nodes (15): Issue: a read-access check only tested that the file existed, Prevention, Root Cause, Solution, Summary, Symptoms, Issue: Node's strip-only TypeScript mode rejects constructor parameter properties, Prevention (+7 more)

### Community 420 - "B2a golden-eval critique"
Cohesion: 0.40
Nodes (4): B2a golden-eval critique, Findings inferred from the case design, What I checked, What the B2a cases can establish as written

### Community 436 - "Exit criteria per scope (machine-checkable, ≥1 per scope)"
Cohesion: 0.40
Nodes (5): Exit criteria per scope (machine-checkable, ≥1 per scope), S0 — Enable Orca policy, S1 — Snapshot: structure + base/project skills, S2 — Multipage render + staged atomic write, S3 — Docs, skill mirrors, changelog

### Community 441 - "Knowledge historian critique of greenfield kickoff B2"
Cohesion: 0.50
Nodes (3): Checked, Knowledge historian critique of greenfield kickoff B2, Unverified

### Community 443 - "Source-review supplement: shape-lite"
Cohesion: 0.33
Nodes (6): Audit and review chronology, Build decisions and deviations, Historical limits, Release and deliverables, Scope and limits, Source-review supplement: shape-lite

### Community 452 - "Setup Validator"
Cohesion: 0.40
Nodes (5): Copied bundle identity, File reads, Output and helpers, Setup Validator, Syntax checks

### Community 456 - "Testing"
Cohesion: 0.40
Nodes (5): Full and partial runs, Measured speed (2026-10-21, full suite, 75 files), Options, Testing, Why some tests stay slow

### Community 470 - "B2b cross-pitch projection"
Cohesion: 0.40
Nodes (4): B2b cross-pitch projection, Checked, Projected file set and contention, Unverified

### Community 474 - "Pre-bet eval critique for greenfield kickoff B2b"
Cohesion: 0.50
Nodes (3): Checked, Inferred coverage and scoring gaps, Pre-bet eval critique for greenfield kickoff B2b

### Community 475 - "Hill chart: {slug}"
Cohesion: 0.40
Nodes (4): Hill chart: {slug}, Hill positions reference, Positions, Stuck-uphill watch

### Community 476 - "B2b pre-bet critique from the knowledge historian"
Cohesion: 0.50
Nodes (3): B2b pre-bet critique from the knowledge historian, Checked, Findings and inferred implications

### Community 501 - "orca-apply.mts"
Cohesion: 0.10
Nodes (34): AdmittedEntry, applyAdmitted(), ApplyResult, ensureParents(), entryPaths(), ENV_ALLOWLIST, errorCode(), Fail (+26 more)

### Community 514 - "cmp"
Cohesion: 0.06
Nodes (37): cmp(), find(), Read-only confirmation, Behaviour run: "read ai-workflow-portable/SETUP.md and set up the workflow", Check output (exact; the last line is from my `echo`), Check output (exact; the last line is from my `echo`), Check output (exact; the last line is from my `echo`), Commands, in order (+29 more)

## Knowledge Gaps
- **4190 isolated node(s):** `TsDiagnostic`, `Plain`, `testDeps`, `$schema`, `plugin` (+4185 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4602 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **126 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RuntimeDeps` connect `RuntimeDeps` to `skill-registry.mts`, `Followups`, `token-consumption.mts`, `pitch-archive.mts`, `workflow-metrics-report.mts`, `skill-defaults.test.mts`, `review-bench.mts`, `metrics-lock.test.mts`, `graphify.mts`, `project-state.mts`, `config-migrate.mts`, `workspace-report.test.mts`, `node.mts`, `review-bench.test.mts`, `orca-diff-admit.mts`, `orca-contract.mts`, `workflow-metrics-state.mts`, `orca-preflight.mts`, `graphify.test.mts`, `config.test.mts`, `runtime.test.mts`, `skill-defaults.mts`, `workflow-metrics-state.test.mts`, `orca-evidence.mts`, `flow-join.mts`, `orca-eval-grader.mts`, `flow-report.mts`, `skill-source.mts`, `legacy-upgrade.mts`, `config-migrate.test.mts`, `orca-run.test.mts`, `graphify-relations.mts`, `facts-project.test.mts`, `test-helpers.mts`, `orca-reconcile.mts`, `add-skill.mts`, `setup-validator.mts`, `.project/knowledge/patterns/prove-a-guard-test-with-an-in-memory-mutant.md`, `config.mts`, `orca-start.mts`, `project-state.test.mts`, `skill-vendors.test.mts`, `outcome-record.mts`, `orca-dispatch.mts`, `orca-diff-admit.test.mts`, `orca-ledger.mts`, `types.mts`, `pre-ship-verify.mts`, `orca-start.test.mts`, `data-file.mts`, `skill-sync.mts`, `orca-dispatch.test.mts`, `orca-policy.mts`, `bundle-sync.mts`, `add-skill.test.mts`, `toon-convert.test.mts`, `browser-runtime.test.mts`, `consolidation-migrate.mts`, `orca-launch-gate.mts`, `orca-run.mts`, `orca-eval-grader.test.mts`, `orca-launch-gate.test.mts`, `Source-review supplement: workflow-usage-capture`, `Compaction record: ts-runtime-injection`, `validate.test.mts`, `orca-apply.test.mts`, `Source-review supplement: state-ai-authoring`, `workflow-doctor.test.mts`, `skill-vendors.mts`, `Entity: Graphify (knowledge-graph front end)`, `changelog.test.mts`, `skill-registry.test.mts`, `transcript-usage.mts`, `facts-project.mts`, `workflow-capture.mts`, `pitch-compress.mts`, `Codex handoff — start here`, `token-consumption.test.mts`, `createNodeDeps`, `skill-compress-guard.test.mts`, `Issue: a worker's environment differs from the coordinator's, and the first live smoke tests failed for that reason`, `Implementation plan for selective source loading`, `orca-apply.mts`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Are the 10 inferred relationships involving `RuntimeDeps` (e.g. with `Event contract` and `Boundary validator`) actually correct?**
  _`RuntimeDeps` has 10 INFERRED edges - model-reasoned connections that need verification._
- **What connects `TsDiagnostic`, `Plain`, `testDeps` to the rest of the system?**
  _4190 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `skill-registry.mts` be split into smaller, more focused modules?**
  _Cohesion score 0.14482758620689656 - nodes in this community are weakly interconnected._
- **Why does `connected-memory-consolidation` connect `connected-memory-consolidation` to `legacy-upgrade.mts`, `_followups.md`, `ledger-schema.mts`, `.project/knowledge/issues/valid-outcome-records-can-lack-queryable-navigation.md`, `graphify-relations.mts`, `Issue: making a shared reader treat a symlink as "absent" turned its writer into a data-destroyer`, `.project/knowledge/issues/verified-cache-review-does-not-authorize-archive-search.md`, `Decision: how `/pitch-compress` decides a deletion is safe`, `Closing criteria requiring an owner decision`, `Measurement scripts: connected-memory-consolidation`, `.project/knowledge/decisions/legacy-upgrade-drift-acceptance-binds-both-versions.md`, `.claude/skills/bundle-sync/SKILL.md`, `Audit cycle1 — P2d and P2c (separate from completed P1/P2a audit)`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `createNodeDeps()` (e.g. with `readStdin()` and `Build decisions and deviations`) actually correct?**
  _`createNodeDeps()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `_followups.md` be split into smaller, more focused modules?**
  _Cohesion score 0.03797979797979798 - nodes in this community are weakly interconnected._