# Shipped: 15-prompt-audit-decisions, Track A

Bet: 2026-12-11  •  Shipped: 2026-12-14 (v2.82.0)  •  Appetite: big-batch (Track A of an epic split into five tracks; within budget)

Tracks B to E are not shaped yet; the pitch stays active for them.

## Scopes

| ID | Status | Hill done | Notes |
|----|--------|-----------|-------|
| S1 | shipped | 2026-12-12 | Contract tests Q1 to Q5 and the baseline. Deviation D2: the baseline ran on 2.81.1 (`63f5465`) |
| S2 | shipped | 2026-12-12 | Q1 and Q2 rule text. Part of Q2 shipped early in 2.81.2 (D1) |
| S3 | shipped | 2026-12-12 | Q3 ship trigger and Q5. The Q3 hotfix exception shipped early in 2.81.2 (D1) |
| S4 | shipped | 2026-12-12 | Q4, shipped entirely in 2.81.2 (D1); its test passes |
| S5 | shipped | 2026-12-12 | Live evals: baseline 9 of 12 on Claude; final 12 of 12 on Claude and on OpenCode. Fixture rounds D5 and, at /audit, D6. Codex and Cursor not run |
| S6 | shipped | 2026-12-14 | v2.82.0, changelog, pre-ship-verify |

## No-gos honored

- ✅ Tracks B, C, D and E untouched
- ✅ No gate made weaker without the owner's answer: Q1 lowers the written H8 bar from 3 to 2, as the owner answered at the bet
- ✅ No new phases, agents or rule files
- ✅ The Codex sandbox is not loosened: `git diff d601901 -- .codex` is empty, and a test rejects any rule that widens a reviewer's sandbox

## Rabbit holes

- ✅ `3-audit.md` and `2-build.md` carry two answers each: the scopes ran one after the other
- ✅ The tests that pin "Incomplete reviews" and the read-only sandbox were extended, not loosened
- ✅ Live eval runs: Claude and OpenCode, as fresh `claude -p` and `opencode run` sessions (D3); Codex and Cursor recorded as not run
- ⚠️ Orca's overlap check is case-sensitive: still open in `_followups.md`; Q4's text tells the reader to keep path case consistent
- ⚠️ New: a thin or contradicting fixture fails a live case for reasons unrelated to the rule. Four fixture rounds; pattern below

## Success criterion

- ✅ A contract test shows that no instruction file states a different value for Q1 to Q5 (34 of 34 pass; each of seven reverts fails the suite)
- ⚠️ Every case has a recorded live run that passes on Claude and on OpenCode. Codex and Cursor were not run; the dataset says `partially-run`

## Verification

- `pre-ship-verify.mts`: tests (3,115; 3,098 passed, 0 failed, 17 skipped), setup-validator, knowledge-graph, process-relations, workflow-doctor (811 checks, READY) and diff-sanity passed
- Not applicable: build, type check, lint and i18n. `.project/context/checks.toon` lists every check this bundle has
- `changelog.mts --check` passed; `.codex` unchanged against `d601901`
- Audit: two cycles, 0 must-fix open; each planted defect was caught. See `audit.md`

## Knowledge

- New pattern: `a-live-eval-fixture-must-agree-with-the-scores-it-supplies`
- `log.md`: one incident (a test pattern required the plural "required reviews"); trivial, fixed in S3, not promoted
- `deviations.md` for `/cooldown`: D3 and D6 show that live eval runs need realistic fixtures, and that the two-round rerun limit did not fit them

## Followups generated

Two, in `_followups.md` under "From the 15-prompt-audit-decisions Track A audit": the eval limits written out in three files, and the Orca wording in `2-build.md` beside Q4.

## Docs

No doc updates outside the rule files: the changed files are the workflow's own documents, and the changelog describes the change.

## Note for merge

A second branch of this track, `feat/15-prompt-audit-track-a`, holds different uncommitted text in the main checkout. The owner decides which branch merges; this record describes `feat/prompt-audit-decisions-build`.
