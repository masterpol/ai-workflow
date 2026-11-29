# Cross-pitch projection for pitch 08

## Checked

Pitch 08 names four likely edits at `.project/pitches/08-knowledge-query-recall/pitch.md:35` and `:77–78`. The paths are `ai-framework/scripts/graphify.mts`, `ai-framework/scripts/graphify.test.mts`, `ai-framework/docs/knowledge-graph.md`, and `.project/evals/datasets/knowledge-query-recall.json`. The pitch also mentions retaining the scoring script in its own folder. Its final filename is unspecified.

I compared the 03 plan and parking decision, the 06 and 07 breadboards, the 06 consolidation amendment, and the predecessor fix log against the release entry and project status. No final-group archive was accessed and no tests or scoring were run. Future implementation diffs and downstream rollout manifests are unverified.

## Projected contention and ordering

| ID | Perspective | Severity | Type | Suggestion |
|---|---|---|---|---|
| X1 | cross-pitch-projector | acknowledged | historical pure overlap | The unfinished fix log names `graphify.mts` and its test, and the shipped 2.59.2 entry also names the guide. All three are in 08. Use 2.59.2 as the shipped behavior baseline and leave the leftover fix folder alone. If someone reopens it as implementation work, consolidate that work into 08 before either edits the ranker. Evidence: `.project/pitches/fix-graph-query-hides-knowledge/log.md:26–30`, `CHANGELOG.md:68–74`, `.project/pitches/08-knowledge-query-recall/pitch.md:83`. |
| X2 | cross-pitch-projector | acknowledged | parked, adjacent if revived | Pitch 03's planned loader, test and guide are distinct files. Its fallback calls the default Graphify query, and 08's dataset references its historical pilot questions. Keep 03 parked and use the pilot input as a fixed reference. If 03 is revived, finish 08 first or pin the fallback version before comparing word counts and rerun 03's fallback verification against the shipped ranker. Evidence: `.project/status.md:23–24`, `.project/pitches/03-knowledge-distill/plan.md:7–17` and `:27–36`, `.project/evals/datasets/knowledge-query-recall.json:265–267`. |
| X3 | cross-pitch-projector | medium | projected-adjacent | Pitch 06 syncs a pinned release into three downstream `ai-framework/` trees. Its amendment references Graphify setup and check as rollout/verification surfaces. No common source-checkout edit is projected, but rollout may carry the revised ranker if its pin includes 08. Record the pin and test that version downstream. If the rollout is meant to include the recall change, settle 08 before pinning 06. Evidence: `.project/pitches/06-workflow-v3-rollout/pitch.md:19–30`, `.project/pitches/06-workflow-v3-rollout/consolidation-carry.md:11` and `:33`, `.project/status.md:19`. |
| X4 | cross-pitch-projector | acknowledged | disjoint | Pitch 07 projects installer, doctor, Git ignore and setup documentation changes. None intersects 08's four likely edits. No file-based ordering dependency is projected. Preserve 07's recorded queue position unless the owner changes it. Evidence: `.project/pitches/07-archify-local-library/pitch.md:20–25` and `:61`, `.project/pitches/08-knowledge-query-recall/pitch.md:77–78`. |

No projected cross-pitch file contention against the two active comparison pitches, 06 and 07. Recheck actual diffs at audit. Keep 06's rollout pin explicit and preserve the existing queue unless the rollout is intended to include 08.
