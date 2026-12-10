# Shipped: 11-state-multi-page, Track B (dependency star map)

Bet: 2026-12-09  •  Shipped: 2026-12-10  •  Appetite: big-batch (Track B of an epic; Track C follows)
Release: 2.79.0. Gates taken as the owner's pre-approved recommended picks (2026-12-10).

## Scopes
| ID | Status | Hill done | Notes |
|----|--------|-----------|-------|
| S0 | shipped | 2026-12-10 | spike `.project/analysis/2026-12-star-map-spike.md`: `prepare` runs no project code and no network, only read-only `git` |
| B1 | shipped | 2026-12-10 | `state-star-map.mts`: opt-in `--apply`, fixed arguments, allow-listed environment, the script's own exclude config, fresh `mkdtemp` run folder, owned copy of the page, recorded result |
| B2 | shipped | 2026-12-10 | report map node "Dependency star map": linked when built, otherwise skipped with its recorded reason |
| B3 | shipped | 2026-12-10 | state playbook Step 3a and mirror, the contract section, 2.79.0; live run in a clean clone and on this checkout |

Ran on the coordinator, not Orca workers. Audit: 2 cycles, 1 real must-fix (planted-folder write redirect) found and fixed
(`audit-B.md`).

## Deviations
- The spike's "never `--config`" became "only the script's own config": Archify ignores `.gitignore`, mapped the installed skill
  packages (337 files instead of 96) and ran out of memory on this checkout's eval-run copies. Now 95 files in about 6 s.
- `--out` is a fresh `run-XXXXXX` folder inside the marked work folder, not the work folder itself (audit M1).

## No-gos honored
- ✅ No change to the Overview page's content or facts contract.
- ✅ No `preview`, `start` or local server; the page is a static file.
- ✅ No project code run, no database, no network (update check off; fixed arguments and environment).
- ✅ No vendored or trimmed Archify.
- ✅ `/state` does not edit `status.md`, `runs/` or pitch records.

## Followups generated
- Pin the Archify install (hash) before running it; shared with validate and deliver (audit A1).
- Run the star map once on Windows to confirm the environment allow-list (audit N4).
