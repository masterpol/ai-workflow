/**
 * Removes one owned MCP server entry from one vendor config location (pitch 09b track A2b, S2).
 * Contract: `ai-framework/integrations/mcp.md`; vendor behavior: decision `the-toon-mcp-list-is-the-control-for-every-vendor` ("Writers by vendor", build notes).
 *
 * The target is the ledger record: vendor, scope, config label, resolved home, Claude project key
 * and the entry fingerprint. Nothing is done unless the live location resolves to the same home and
 * still holds that exact fingerprint. Claude Code and Codex remove through their own CLI; OpenCode
 * and Cursor through the guarded JSON entry remover (`mcp-json-entry.mts`). Every outcome is decided
 * by rereading the config, never by an exit status, and results carry fixed codes only: no CLI or
 * parser text, path or value.
 */
import type { RunResult, RuntimeDeps, SpawnOptions } from "./runtime/types.mts";
import { removeJsonEntry } from "./mcp-json-entry.mts";
import {
  MCP_CONFIG_LOCATIONS, MCP_PROBE_COMMANDS, PROBE_MAX_OUTPUT_BYTES, PROBE_TIMEOUT_MS, SERVER_NAME,
  hasMcpAdapter, probeEnvironment, readVendorEntries, resolveProbeExecutable,
} from "./mcp-vendors.mts";
import type { ConfigCode, ConfigLocation, ConfigScope, EntryReading, McpRoots } from "./mcp-vendors.mts";

/** The fields of a ledger record (`mcp-sync.mts` `LedgerRecord`) that name one removal target. */
export interface RemoveTarget {
  server: string;
  vendor: string;
  scope: ConfigScope;
  config: string;
  home: string | null;
  projectKey?: string;
  hash: string;
}

export type RemoveStatus = "removed" | "still-present" | "changed" | "unknown" | "refused";
export type RemoveCode =
  | ConfigCode
  | "invalid-target" | "other-home" | "cli-missing" | "no-cli-scope" | "already-absent"
  | "changed-during-write" | "write-failed"
  | "run-timeout" | "run-signal" | "run-output-overflow" | "reread-unreadable";
export interface RemoveResult { status: RemoveStatus; code: RemoveCode | null }

const result = (status: RemoveStatus, code: RemoveCode | null = null): RemoveResult => ({ status, code });
const refused = (code: RemoveCode): RemoveResult => result("refused", code);

/** Every label `readVendorEntries` can give a location (the `~` form, or the relocation variable's form). */
function labelsOf(location: ConfigLocation): string[] {
  if (location.scope === "project") return [`project:${location.file}`];
  const prefix = location.scope === "local" ? "local" : "user";
  const labels = [`${prefix}:~/${location.file}`];
  if (location.relocation) labels.push(`${prefix}:$${location.relocation.variable}/${location.relocation.file}`);
  return labels;
}

function isValidTarget(target: RemoveTarget): boolean {
  if (typeof target.server !== "string" || !SERVER_NAME.test(target.server)) return false;
  if (typeof target.vendor !== "string" || !hasMcpAdapter(target.vendor)) return false;
  return MCP_CONFIG_LOCATIONS[target.vendor].some((location) => location.scope === target.scope && labelsOf(location).includes(target.config));
}

type Inspection =
  | { kind: "present"; hash: string; location: ConfigLocation; reading: EntryReading }
  | { kind: "absent" }
  | { kind: "refused"; code: RemoveCode };

/** Rereads the target's location through the shared guarded reader. A location now resolved under another label, home or project is `other-home`. */
function inspectTarget(target: RemoveTarget, roots: McpRoots, deps: RuntimeDeps): Inspection {
  const readings = readVendorEntries(target.vendor, roots, deps);
  const index = readings.findIndex((reading) => reading.scope === target.scope && reading.config === target.config);
  if (index < 0) return { kind: "refused", code: "other-home" };
  const reading = readings[index];
  if (reading.home !== target.home) return { kind: "refused", code: "other-home" };
  if (reading.status === "config-unreadable") return { kind: "refused", code: reading.code };
  if (reading.status === "absent") return { kind: "absent" };
  if (target.scope === "local" && reading.projectKey !== target.projectKey) return { kind: "refused", code: "other-home" };
  const hash = reading.entries.get(target.server);
  return hash === undefined ? { kind: "absent" } : { kind: "present", hash, location: MCP_CONFIG_LOCATIONS[target.vendor][index], reading };
}

/** After an action, only the reread decides: gone → `removed`, there → `still-present`, anything else → `unknown`. */
function confirm(target: RemoveTarget, roots: McpRoots, deps: RuntimeDeps): RemoveResult {
  const live = inspectTarget(target, roots, deps);
  if (live.kind === "absent") return result("removed");
  if (live.kind === "present") return result("still-present");
  return result("unknown", "reread-unreadable");
}

export function removeEntry(target: RemoveTarget, roots: McpRoots, deps: RuntimeDeps): RemoveResult {
  if (!isValidTarget(target)) return refused("invalid-target");
  // Codex has no project scope on its CLI (spike S0); its project file is never edited here.
  if (target.vendor === "codex" && target.scope !== "user") return refused("no-cli-scope");
  const live = inspectTarget(target, roots, deps);
  if (live.kind === "refused") return refused(live.code);
  if (live.kind === "absent") return result("removed", "already-absent");
  if (live.hash !== target.hash) return result("changed");
  if (target.vendor === "claude-code" || target.vendor === "codex") return removeWithCli(target, roots, deps);
  const failure = removeJsonEntry(target, live.location, live.reading, roots, deps);
  return failure ?? confirm(target, roots, deps);
}

/** `claude mcp remove <id> -s <scope>` (scope always passed) or `codex mcp remove <id>`, run like a probe child. */
function removeWithCli(target: RemoveTarget, roots: McpRoots, deps: RuntimeDeps): RemoveResult {
  const resolved = resolveProbeExecutable(MCP_PROBE_COMMANDS[target.vendor], roots.project, deps.proc.env, deps.proc.platform, deps);
  if ("refused" in resolved) return refused("cli-missing");
  const args = target.vendor === "codex" ? ["mcp", "remove", target.server] : ["mcp", "remove", target.server, "-s", target.scope];
  const options: SpawnOptions = {
    cwd: roots.project,
    env: probeEnvironment(target.vendor, roots.project, deps.proc.env, deps),
    input: "",
    shell: false,
    stdio: "pipe",
    timeoutMs: PROBE_TIMEOUT_MS,
    maxBufferBytes: PROBE_MAX_OUTPUT_BYTES,
    killSignal: "SIGKILL",
  };
  let run: RunResult;
  // A spawn that throws never ran the CLI as far as we can tell; the reread still decides.
  try { run = deps.child.runSync(resolved.exe, args, options); }
  catch { return confirm(target, roots, deps); }
  // A killed CLI may have written part of its change (R8): never settle that from a reread.
  if (run.errorCode === "ETIMEDOUT") return result("unknown", "run-timeout");
  if (run.errorCode === "ENOBUFS") return result("unknown", "run-output-overflow");
  if (run.signal !== null && run.signal !== undefined) return result("unknown", "run-signal");
  // Exit status and output are ignored on purpose: Codex exits 0 when nothing was removed (S0).
  return confirm(target, roots, deps);
}
