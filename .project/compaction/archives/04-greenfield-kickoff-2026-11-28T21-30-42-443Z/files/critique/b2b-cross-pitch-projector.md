# B2b cross-pitch projection

## Checked

I read the full 04 pitch and used its second B2b re-shape (§255 onward, especially lines 297–325) as the scope. I compared 03’s plan and parking decision, the 05–07 pitch records, 06’s rollout readiness and consolidation notes, and the graph-query fix log. I spot-checked the shipped adapters, contracts, doctor list, Graphify wrapper and changelog. This was a read-only document and source review.

03 is parked in place by owner decision despite its directory name. The closed plan names `knowledge-load.mts`, its test and `selective-knowledge.md`, all disjoint from B2b; it would reuse shared readers if revived. See `.project/pitches/03-knowledge-distill/parking-decision.md:9` and `.project/pitches/03-knowledge-distill/plan.md:9,26`.

## Projected file set and contention

B2b projects `ai-framework/scripts/kickoff-draft.mts` and its test, the canonical and Cursor mirror of both `project-kickoff` and `setup`, `ai-framework/scripts/workflow-contracts.test.mts`, `ai-framework/scripts/workflow-doctor.mts`, `ai-framework/templates/shipped-files.txt`, `SETUP.md`, `ai-framework/docs/setup.md`, `README.md` and `.project/evals/datasets/greenfield-kickoff.json`. The two other kickoff adapters delegate to the canonical skill. The expected library dependency is `runtime/data-file.mts` (reuse). The local draft and its ignore file are installed-project outputs. See `.project/pitches/04-greenfield-kickoff/pitch.md:287,297–325`, `.project/pitches/04-greenfield-kickoff/plan-b2a.md:39–40`, and `ai-framework/scripts/workflow-doctor.mts:1073`.

| ID | Perspective | Severity | Type | Suggestion |
|---|---|---|---|---|
| X1 | cross-pitch-projector | high | projected-conflict | 07 explicitly names both `SETUP.md` and the doctor, which B2b also projects editing. B2b registers its new script and test; 07 adds a skill-package ignore check. Their expected hunks are distinct, but shared install guidance and doctor verification still need reconciliation. Keep the established order, ship 04 before 07, and plan 07 from that release. Preserve coverage of both the local draft ignore file and the separate skill-package ignore rules. Evidence: `.project/pitches/07-archify-local-library/pitch.md:20–25,61`; `.project/pitches/04-greenfield-kickoff/pitch.md:247,309,324–325`. |
| X2 | cross-pitch-projector | medium | projected-adjacent | 06 syncs separate project checkouts and consumes the bundle release that includes whatever kickoff behavior it intends to deliver. Pin a release containing B2b if rollout is meant to include resume, then rerun the planned per-project dry runs and check the shipped script, canonical instructions and any kept-local setup guidance. A rollout intentionally pinned to B2a has no B2b ship prerequisite. Evidence: `.project/pitches/06-workflow-v3-rollout/pitch.md:21–30,53–57`; `.project/pitches/06-workflow-v3-rollout/consolidation-carry.md:48`; `.project/pitches/04-greenfield-kickoff/pitch.md:247,257,324–325`. |
| X3 | cross-pitch-projector | acknowledged | projected-disjoint | 05’s draft points to archive tooling, the ledger schema and restore proofs. No shared edit is projected and neither pitch needs to ship first. If 05 expands into collecting arbitrary workspace files, keep the intentionally Git-ignored kickoff state outside its Git-backed removal scope. Evidence: `.project/pitches/05-workspace-recovery/pitch.md:7–9,18–26`; `.project/pitches/04-greenfield-kickoff/pitch.md:280–287,324–325`. |
| X4 | cross-pitch-projector | acknowledged | projected-disjoint | The graph-query log names the wrapper, its test and a golden case. No shared file or ordering need is apparent, even if the log is taken as active. The current wrapper advertises ranked knowledge paths and 03 records a shipped v2.59.2 fix. Treat the old log as a likely predecessor and confirm its disposition before scheduling separate work. Evidence: `.project/pitches/fix-graph-query-hides-knowledge/log.md:25–30`; `ai-framework/scripts/graphify.mts:17`; `CHANGELOG.md:59`; `.project/pitches/03-knowledge-distill/parking-decision.md:5`. |

## Unverified

Exact implementation hunks, final file lists for unplanned work, destination drift for 06, and the old graph-query log’s formal disposition are unverified. No tests or installation replays were run. Check actual diffs at audit.
