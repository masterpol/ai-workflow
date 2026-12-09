# Skeptic critique

| ID | Perspective | Severity | Type | Suggestion |
|----|-------------|----------|------|------------|
| S1 | skeptic | high | missed-rabbit-hole | A vendor status command can return without prompting and still start background work. This repository observed OpenCode loading project plugins after `opencode debug config` returned. Treat this as a probe acceptance test for each vendor, including delayed child processes, with synthetic configs in a temporary home and worktree. Have workflow doctor inspect configuration and cached results. Make live probes explicit and publish `unknown` where no command can meet the pitch's server-start constraint. |
| S2 | skeptic | medium | missed-rabbit-hole | Reusing the skill installer's whole-file journal would copy pre-existing config bytes into a recovery artifact. An unrelated hand-added server could already contain a literal credential, even when the entry being installed uses environment references. Define what the writer may inspect and recover at the managed-key boundary. Make preview, diagnostics and recovery artifacts safe for unrelated entries, and refuse an edit if recovery requires capturing a secret-bearing value. Exercise apply, interruption and recovery with synthetic credentials in unrelated entries across JSON and TOML. |
| S3 | skeptic | medium | missed-rabbit-hole | A Git-tracked project record can be present in multiple clones or Orca worktrees, while a vendor's user config is shared by local worktrees and differs across users and hosts. Define global ownership and mutation locking at the resolved user-config destination. Record which scope and definition a probe result describes, since a same-name project entry can make a vendor status ambiguous. Test removal from a second checkout and conflicting project and user definitions before treating a positive status as evidence for a registry ID. |

## Evidence checked

- `.project/pitches/09-mcp-registry/pitch.md` proposes the shared project registry, project and global mutations, doctor integration, and preview and recovery flow.
- `.project/pitches/10-mcp-aware-routing/pitch.md` identifies the downstream worktree consumer of the access snapshot.
- `.project/context/stack.md` describes the direct Node and Bun runtime and project guardrails.
- `.project/knowledge/issues/opencode-debug-config-loads-project-plugins.md` records delayed plugin execution. `.project/knowledge/patterns/a-doctor-check-stays-offline-and-the-live-check-is-its-own-command.md` documents the existing probe separation.
- `ai-framework/integrations/skills.md` and `ai-framework/scripts/skill-registry.mts` describe and implement the whole-file recovery journal and user-root transaction state that the pitch cites as its model.
