Cycle 2 security review (scratch copy). Verdict: BLOCK (1 must-fix).
Note: the reviewer wrote one log next to its allowed folder (scratchpad/09b-a1c2-security-tmp.log), then deleted it; repo untouched.

| Severity | Location | Issue |
|---|---|---|
| must-fix | ai-framework/scripts/runtime/config.mts:1024 | cleanup computes `ours` but unlinks whenever the temp name exists; deletes a swapped-in file or symlink |
| nit | ai-framework/scripts/runtime/config.mts:995 | fstat failure right after open leaves the empty temp (probe2.mts) |
| nit | ai-framework/scripts/runtime/config.mts:930 | toon recheck ignores mode; owner chmod 600 during the write is reverted to 644 |
| nit | ai-framework/scripts/mcp.test.mts:1456 | no symlink/hard-link variant of the swap test; edited-temp test does not assert what is left |

Checklist: (a) fail (must-fix, nit); (b) pass with nit (set-id/sticky bits stripped); (c) pass; (d) pass; (e) pass.
Not a security issue: vendor list order is kept, so [a,b] and [b,a] render differently while sameVendors treats them equal.
cross-file interactions: reviewed (renderer shared by migrate and writer; forbidden ids vs toon keys; lock code flow; access-row validator shared by merge and doctor)
