# Shipped: 11-state-multi-page (closed with Tracks A and B; Track C parked)

Bet: 2026-12-09  •  Closed: 2026-12-10  •  Appetite: epic in three tracks

## Scopes
| Track | Status | Release | Record |
|-------|--------|---------|--------|
| A, multi-page `/state` | shipped 2026-12-09 | 2.74.0 | `SHIPPED-A.md` |
| B, dependency star map | shipped 2026-12-10 | 2.79.0 | `SHIPPED-B.md` |
| C, API request chain | parked 2026-12-10, not shipped | none | `_parked/11c-state-request-chain/pitch.md` |

## Why Track C was parked
It was built and audited in five security cycles (three allowed for big-batch, two more approved by the owner). Cycles 3, 4 and 5 each
found another way for a secret written in the source to reach the page. The owner chose "Park Track C, close pitch 11" (2026-12-10).
The golden eval never completed a run, so no claim about the model's accuracy exists. None of its code is in a release.

## No-gos honored
- ✅ No change to the Overview page's content or facts contract.
- ✅ No `preview`, `start` or local server; pages are static files.
- ✅ No project code run, no database, no network (update check stays off).
- ✅ No vendored or trimmed Archify.
- ✅ No editing of `status.md`, `runs/` or pitch records from `/state`.

## Followups generated
- The request chain's re-shape idea, and the Track A and B followups, are in `_followups.md`.
