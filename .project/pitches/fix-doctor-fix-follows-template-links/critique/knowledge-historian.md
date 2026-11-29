# Pre-bet critique — knowledge historian

## Checked

I read the pitch, its cited-entry list, the knowledge index, and matching entries on sync delivery, subprocess validation, refusal reporting, and guard verification. I checked the documented upgrade entry point and read the sync reconciliation call site. The table excludes entries already cited by the pitch.

## Inferences for the pitch

| ID | Perspective | Severity | Type | Suggestion |
| --- | --- | --- | --- | --- |
| K1 | knowledge-historian | high | missed-knowledge | The documented upgrade starts in the installed project, so a 2.64.0 installation ordinarily starts with the old sync tool. Make the first-upgrade route an explicit release deliverable. Verify a disposable old installation can enter the upgrade through the patched tool before applying changes, and explain that route in the release guidance. `.project/knowledge/issues/installed-skill-wrappers-ship-as-orphans.md:29–49` · `ai-framework/docs/versioning-and-sync.md:10–16` · `pitch.md:84–90` |
| K2 | knowledge-historian | high | missed-pattern | The on-disk reconciliation subprocess deliberately validates the newly installed contract. Account for that purpose when defining sync's preflight and refusal promise. Review the child entry point and its filesystem dependencies for preview and apply. Decide before betting whether a child refusal must happen before parent writes or whether the contract explicitly treats reconciliation as a post-apply step. `.project/knowledge/patterns/subprocess-revalidation-against-on-disk-code.md:14–37` · `ai-framework/scripts/bundle-sync.mts:628–647` · `pitch.md:39–49, 67–69` |
| K3 | knowledge-historian | high | missed-pattern | Give human and JSON output the same refusal contract. The project-relative label itself is filesystem text, and reconciliation currently has a raw diagnostic fallback. Quote, bound, and escape path labels for display and check each formatter that receives a refusal, including child diagnostics. `.project/knowledge/patterns/untrusted-text-reaches-the-terminal-through-error-messages.md:13–19` · `ai-framework/scripts/bundle-sync.mts:639–646` · `pitch.md:43–46` |
| K4 | knowledge-historian | high | missed-knowledge | Require a clean baseline in the same installed fixture for every entry point. Assert that the changed run refuses the selected path and, where the contract requires it, that instrumentation recorded zero reads across the boundary. A harmless outside marker can stay out of output even when its contents were read and discarded. `.project/knowledge/issues/guard-tests-can-fail-for-the-wrong-reason.md:14–29, 42–46` · `pitch.md:51–54` |
| K5 | knowledge-historian | medium | missed-knowledge | Coverage for links alone leaves the plain-file/plain-folder rule unverified. Add a bounded refusal check for representative special entries on supported platforms. Review helpers reached by the two entry points, because an older change exposed a blocking reader inside a reused transaction. `.project/knowledge/issues/reusing-a-transaction-exposes-its-lock-reader-to-new-callers.md:13–25` · `pitch.md:39–54` |
| K6 | knowledge-historian | medium | missed-knowledge | Exercise the accepted root alias with a real alias and verify that the fixture passes the unresolved root string to each entry point. Compare the alias and its resolved form before invoking the tool. A previous helper silently normalized away this case and the guard still passed after root resolution was removed. `.project/knowledge/issues/a-temp-helper-that-realpaths-silently-voids-an-alias-guard.md:15–35, 47–53` · `pitch.md:36–37` |

## Unverified

This is a static critique. The old-to-patched upgrade route, child filesystem coverage, output serialization, special-file refusal, and root-alias behavior remain unverified at runtime.
