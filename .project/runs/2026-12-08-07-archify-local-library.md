# Run: 07-archify-local-library (2026-12-08, 2.66.0)

Snapshot at ship time. Records: `pitches/07-archify-local-library/`. Not committed at this point. Orca run `run_1622bd8e4e50`.

## Timeline
- 2026-12-07: bet ("bet 07 and plan it"); plan with 3 scopes.
- 2026-12-08: S1 (Orca worker, codex pool) and S2 (Orca worker) collected, verified and released; S3 by the coordinator. A first
  whole-suite run failed `installed-upgrade` (old-installed skill now fails the doctor; test updated) and the manifest test
  (09a's uncommitted files).
- Audit cycle 1: three reviewers, canary caught by all; 3 must-fix in pitch code fixed; 4 pre-existing deferred; owner chose to
  fix the shared transaction write window too.
- Audit cycle 2: three reviewers on the transaction fix, canary caught; 5 must-fix fixed, residuals logged.
- Audit cycle 3: three reviewers on the rewrite, canary caught; 4 must-fix fixed, the rest logged. Loop limit reached.
- Ship: knowledge entries `a-literal-gitignore-check-must-follow-gits-line-rules`, `zsh-does-not-split-a-command-held-in-a-variable`;
  pattern `a-writer-reinspects-the-target-at-the-publish-step` updated.

## Hill (final)
| Scope | Position |
|---|---|
| S1 | done |
| S2 | done |
| S3 | done |

## Incidents
- Orca startup timed out twice (4 s budget) then returned ready; each Orca call took about 0.2 s when timed.
- Orca refused reviewer briefs with line breaks (`brief-control-character:change`); briefs were flattened.
- Validator "failures" twice were a zsh word-splitting mistake in the coordinator's loop, not real results.
