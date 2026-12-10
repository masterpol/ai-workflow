/**
 * Deployment ownership facts (pitch 11-state-multi-page, scope S3). Reads deploy configuration as text, bounded and refusing links,
 * and groups what it finds by platform: Docker Compose services and their `depends_on`, Fly.io, Vercel, Netlify, Render and
 * Google App Engine apps, Procfile processes, Kubernetes objects and Helm charts, a root Dockerfile, and CI jobs that deploy to a
 * named environment. Names, kinds and image names only: never environment values, commands, ports, URLs or registry hosts.
 * Owners are never guessed; a platform with no stated owner says so. Anything not understood is counted ("at least").
 */
import type { CiFacts } from "./facts-ci.mts";

export interface DeployService { name: string; kind: string; dependsOn: string[]; stateful: boolean }
export interface DeployPlatform { label: string; evidence: string; services: DeployService[] }
export interface DeployFacts { platforms: DeployPlatform[]; notUnderstood: number; filesSkipped: number; truncated: boolean }

export const DEPLOY_LIMITS = Object.freeze({ bytes: 256 * 1024, services: 40, manifests: 40, perDir: 2000 });
const NAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,62}$/;
const STATEFUL = /^(postgres|postgis|mysql|mariadb|mongo|redis|valkey|memcached|rabbitmq|kafka|zookeeper|elasticsearch|opensearch|minio|clickhouse|cassandra|nats|keydb|timescale)/i;

type Read = (root: string, rel: string, maxBytes?: number) => { text?: string; missing?: true; error?: string };
interface DeployFs { lstatSync(path: string): { isSymbolicLink(): boolean; isDirectory(): boolean; isFile(): boolean }; readdirSync(path: string): string[] }

const indentOf = (line: string): number => line.length - line.trimStart().length;
function scalar(raw: string): string {
  let text = raw.trim();
  const hash = text.search(/\s#/);
  if (hash >= 0) text = text.slice(0, hash).trim();
  if (text.length >= 2 && (text[0] === "'" || text[0] === '"') && text.at(-1) === text[0]) text = text.slice(1, -1);
  return text;
}
/** `postgres:16-alpine` or `ghcr.io/org/api@sha256:…` → `postgres` / `api`: the last path segment, no registry, tag or digest. */
export function imageName(image: string): string {
  const withoutDigest = image.split("@")[0];
  const last = withoutDigest.split("/").pop() ?? "";
  const name = last.split(":")[0];
  return NAME.test(name) ? name : "";
}

/** Docker Compose: `services:` children, their `image:` name and `depends_on` (list or mapping keys). */
export function parseCompose(text: string): { services: DeployService[]; notUnderstood: number } {
  const services: DeployService[] = [];
  let notUnderstood = 0, inServices = false, serviceIndent = -1, keyIndent = -1, dependsIndent = -1, dependsChild = -1;
  let current: DeployService | undefined;
  for (const raw of text.replace(/\r\n?/g, "\n").split("\n")) {
    if (!raw.trim() || raw.trimStart().startsWith("#")) continue;
    const indent = indentOf(raw), line = raw.trim();
    if (/(^|[\s:[,])[&*][A-Za-z0-9_-]/.test(line) || line.startsWith("<<:")) { notUnderstood++; continue; }
    if (indent === 0) {
      // A flow mapping (`services: {web: ...}`) is not read; it is counted.
      if (/^services[ \t]*:[ \t]*\S/.test(line)) notUnderstood++;
      inServices = /^services[ \t]*:[ \t]*$/.test(line); serviceIndent = -1; current = undefined; continue; }
    if (!inServices) continue;
    if (serviceIndent < 0) serviceIndent = indent;
    if (indent === serviceIndent) {
      const match = /^("?)([A-Za-z0-9][A-Za-z0-9._-]{0,62})\1\s*:\s*$/.exec(line);
      dependsIndent = -1; keyIndent = -1;
      if (!match) { notUnderstood++; current = undefined; continue; }
      if (services.length >= DEPLOY_LIMITS.services) { notUnderstood++; current = undefined; continue; }
      current = { name: match[2], kind: "service", dependsOn: [], stateful: STATEFUL.test(match[2]) };
      services.push(current);
      continue;
    }
    if (!current || indent < serviceIndent) continue;
    if (keyIndent < 0) keyIndent = indent;
    if (dependsIndent >= 0 && indent > dependsIndent) {
      if (dependsChild < 0) dependsChild = indent;
      if (indent !== dependsChild) continue;
      const item = line.startsWith("- ") ? scalar(line.slice(2)) : (/^([A-Za-z0-9][A-Za-z0-9._-]*)\s*:/.exec(line)?.[1] ?? "");
      if (NAME.test(item) && !current.dependsOn.includes(item) && current.dependsOn.length < DEPLOY_LIMITS.services) current.dependsOn.push(item);
      continue;
    }
    if (indent !== keyIndent) continue;
    dependsIndent = -1;
    const match = /^([A-Za-z_][A-Za-z0-9_-]*)\s*:\s*(.*)$/.exec(line);
    if (!match) continue;
    const [, key, rest] = match;
    if (key === "depends_on" && !rest.trim()) { dependsIndent = indent; dependsChild = -1; continue; }
    if (key === "image") {
      const name = imageName(scalar(rest));
      if (name) { current.kind = `image ${name}`; if (STATEFUL.test(name)) current.stateful = true; } else notUnderstood++;
    } else if (key === "build" && current.kind === "service") current.kind = "built here";
    else if (key === "depends_on") {
      if (!rest.trim()) dependsIndent = indent;
      else {
        const text = scalar(rest);
        const items = text.startsWith("[") && text.endsWith("]") ? text.slice(1, -1).split(",").map(scalar) : [text];
        for (const item of items) {
          if (!NAME.test(item)) notUnderstood++;
          else if (!current.dependsOn.includes(item) && current.dependsOn.length < DEPLOY_LIMITS.services) current.dependsOn.push(item);
        }
      }
    }
  }
  // Only dependencies on services that exist are kept.
  const known = new Set(services.map((service) => service.name));
  for (const service of services) service.dependsOn = service.dependsOn.filter((name) => known.has(name) && name !== service.name);
  return { services, notUnderstood };
}

/** `key = "value"` from a TOML file's top level (before the first table), only for the given keys. */
function tomlTop(text: string, keys: string[]): Record<string, string> {
  const found: Record<string, string> = {};
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (line.startsWith("[")) break;
    const match = /^([A-Za-z_][A-Za-z0-9_-]*)\s*=\s*(.+)$/.exec(line);
    if (match && keys.includes(match[1])) { const value = scalar(match[2]); if (NAME.test(value)) found[match[1]] = value; }
  }
  return found;
}

/** Kubernetes manifests: per document, top-level `kind:` and `metadata:` → `name:`. Helm templates (`{{`) are counted, not read. */
/**
 * Render blueprint service names: `name:` only on items of the top-level `services:` list, read line by line
 * (a whole-file `\s*` scan with the `m` flag is cubic on long blank runs). Databases, disks and env vars are not services.
 */
export function renderServices(text: string): { names: string[]; notUnderstood: number } {
  const names: string[] = [];
  let notUnderstood = 0, inServices = false, dash = -1;
  const take = (value: string) => {
    const name = scalar(value);
    if (!NAME.test(name)) notUnderstood++;
    else if (!names.includes(name) && names.length < DEPLOY_LIMITS.services) names.push(name);
  };
  for (const raw of text.replace(/\r\n?/g, "\n").split("\n")) {
    if (!raw.trim() || raw.trimStart().startsWith("#")) continue;
    const indent = indentOf(raw), line = raw.trim();
    if (indent === 0) {
      if (/^services[ \t]*:[ \t]*\S/.test(line)) notUnderstood++;
      inServices = /^services[ \t]*:[ \t]*$/.test(line); dash = -1; continue;
    }
    if (!inServices) continue;
    if (line.startsWith("- ")) {
      if (dash < 0) dash = indent;
      if (indent !== dash) continue;
      const match = /^name[ \t]*:[ \t]*(.+)$/.exec(line.slice(2).trim());
      if (match) take(match[1]);
      continue;
    }
    if (dash >= 0 && indent === dash + 2) { const match = /^name[ \t]*:[ \t]*(.+)$/.exec(line); if (match) take(match[1]); }
  }
  return { names, notUnderstood };
}

export function parseManifests(text: string): { objects: { kind: string; name: string }[]; notUnderstood: number } {
  const objects: { kind: string; name: string }[] = [];
  let notUnderstood = 0;
  for (const documentText of text.replace(/\r\n?/g, "\n").split(/^---\s*$/m)) {
    if (!documentText.trim()) continue;
    if (documentText.includes("{{")) { notUnderstood++; continue; }
    let kind = "", name = "", inMetadata = false, metadataChild = -1;
    for (const raw of documentText.split("\n")) {
      if (!raw.trim() || raw.trimStart().startsWith("#")) continue;
      const indent = indentOf(raw), line = raw.trim();
      if (indent === 0) {
        inMetadata = /^metadata\s*:\s*$/.test(line); metadataChild = -1;
        const kindMatch = /^kind\s*:\s*(.+)$/.exec(line);
        if (kindMatch) kind = scalar(kindMatch[1]);
        continue;
      }
      if (!inMetadata) continue;
      if (metadataChild < 0) metadataChild = indent;
      const nameMatch = indent === metadataChild ? /^name\s*:\s*(.+)$/.exec(line) : null;
      if (nameMatch) name = scalar(nameMatch[1]);
    }
    if (kind && NAME.test(kind) && NAME.test(name)) objects.push({ kind, name });
    else notUnderstood++;
  }
  return { objects, notUnderstood };
}

/** Reads every deploy source the project has. Each platform found becomes one group; none found yields no platforms. */
export function readDeploy(root: string, helpers: { read: Read; fs: DeployFs; join: (...parts: string[]) => string }, ci?: CiFacts): DeployFacts {
  const facts: DeployFacts = { platforms: [], notUnderstood: 0, filesSkipped: 0, truncated: false };
  const plainDir = (rel: string): boolean => {
    let current = root;
    for (const part of rel.split("/")) {
      current = helpers.join(current, part);
      try { const stat = helpers.fs.lstatSync(current); if (stat.isSymbolicLink() || !stat.isDirectory()) return false; } catch { return false; }
    }
    return true;
  };
  const list = (rel: string): string[] => {
    if (rel !== "." && !plainDir(rel)) return [];
    try {
      const names = helpers.fs.readdirSync(rel === "." ? root : helpers.join(root, rel));
      if (names.length > DEPLOY_LIMITS.perDir) facts.truncated = true;
      return names.sort().slice(0, DEPLOY_LIMITS.perDir);
    } catch { return []; }
  };
  const text = (rel: string): string | undefined => {
    const source = helpers.read(root, rel, DEPLOY_LIMITS.bytes);
    if (source.text === undefined && !source.missing) facts.filesSkipped++;
    return source.text;
  };
  const top = list(".");
  const has = (name: string) => top.includes(name);

  for (const name of top.filter((item) => /^(docker-)?compose(\.[A-Za-z0-9_-]+)?\.ya?ml$/.test(item))) {
    const body = text(name);
    if (body === undefined) continue;
    const parsed = parseCompose(body);
    facts.notUnderstood += parsed.notUnderstood;
    if (parsed.services.length) facts.platforms.push({ label: `Docker Compose (${name})`, evidence: name, services: parsed.services });
  }
  if (has("fly.toml")) {
    const body = text("fly.toml");
    if (body !== undefined) {
      const values = tomlTop(body, ["app", "primary_region"]);
      facts.platforms.push({ label: `Fly.io${values.primary_region ? ` ${values.primary_region}` : ""}`, evidence: "fly.toml", services: [{ name: values.app || "app", kind: "fly app", dependsOn: [], stateful: false }] });
    }
  }
  for (const [file, label, kind] of [["vercel.json", "Vercel", "vercel project"], ["netlify.toml", "Netlify", "netlify site"]] as const) {
    if (!has(file)) continue;
    let ok = true;
    try { ok = helpers.fs.lstatSync(helpers.join(root, file)).isFile(); } catch { ok = false; }
    if (ok) facts.platforms.push({ label, evidence: file, services: [{ name: "site", kind, dependsOn: [], stateful: false }] });
  }
  for (const file of ["render.yaml", "app.yaml"]) {
    if (!has(file)) continue;
    const body = text(file);
    if (body === undefined) continue;
    if (file === "app.yaml" && !/^runtime[ \t]*:/m.test(body)) continue;
    const render = file === "render.yaml" ? renderServices(body) : { names: [], notUnderstood: 0 };
    facts.notUnderstood += render.notUnderstood;
    const names = render.names;
    const service = /^service[ \t]*:[ \t]*(.+)$/m.exec(body);
    const services = (file === "app.yaml" ? [service ? scalar(service[1]) : "default"] : names).filter((name) => NAME.test(name));
    facts.platforms.push({ label: file === "render.yaml" ? "Render" : "Google App Engine", evidence: file, services: (services.length ? services : ["app"]).map((name) => ({ name, kind: file === "render.yaml" ? "render service" : "app engine service", dependsOn: [], stateful: STATEFUL.test(name) })) });
  }
  if (has("Procfile")) {
    const body = text("Procfile");
    const processes = body === undefined ? [] : [...body.matchAll(/^([A-Za-z0-9_-]{1,40})[ \t]*:/gm)].map((match) => match[1]).slice(0, DEPLOY_LIMITS.services);
    if (processes.length) facts.platforms.push({ label: "Procfile processes", evidence: "Procfile", services: processes.map((name) => ({ name, kind: "process", dependsOn: [], stateful: false })) });
  }
  const objects: { kind: string; name: string }[] = [];
  let manifestFiles = 0;
  const k8sEvidence: string[] = [];
  for (const dir of ["k8s", "kubernetes", "deploy", "manifests"]) {
    for (const name of list(dir).filter((item) => /\.ya?ml$/.test(item))) {
      if (manifestFiles >= DEPLOY_LIMITS.manifests) { facts.truncated = true; break; }
      const body = text(`${dir}/${name}`);
      manifestFiles++;
      if (body === undefined) continue;
      const parsed = parseManifests(body);
      facts.notUnderstood += parsed.notUnderstood;
      if (parsed.objects.length && !k8sEvidence.includes(dir)) k8sEvidence.push(dir);
      objects.push(...parsed.objects);
    }
  }
  const workloads = objects.filter((object) => /^(Deployment|StatefulSet|DaemonSet|CronJob|Job|Service|Ingress)$/.test(object.kind)).slice(0, DEPLOY_LIMITS.services);
  if (workloads.length) facts.platforms.push({ label: "Kubernetes", evidence: `${k8sEvidence.join(", ")}/`, services: workloads.map((object) => ({ name: object.name, kind: object.kind, dependsOn: [], stateful: object.kind === "StatefulSet" || STATEFUL.test(object.name) })) });
  const charts = list("charts").filter((name) => plainDir(`charts/${name}`) && NAME.test(name)).slice(0, DEPLOY_LIMITS.services);
  if (charts.length) facts.platforms.push({ label: "Helm charts", evidence: "charts/", services: charts.map((name) => ({ name, kind: "helm chart", dependsOn: [], stateful: STATEFUL.test(name) })) });
  const plainFile = (name: string): boolean => { try { return helpers.fs.lstatSync(helpers.join(root, name)).isFile(); } catch { return false; } };
  if (!facts.platforms.length && top.some((name) => /^Dockerfile(\.[A-Za-z0-9_-]+)?$/.test(name) && plainFile(name))) {
    facts.platforms.push({ label: "Container image", evidence: "Dockerfile", services: [{ name: "image", kind: "built from Dockerfile", dependsOn: [], stateful: false }] });
  }
  const environments = new Map<string, string[]>();
  for (const workflow of ci?.workflows ?? []) for (const job of workflow.jobs) if (job.environment && NAME.test(job.environment)) {
    const jobs = environments.get(job.environment) ?? [];
    if (!jobs.includes(job.id)) jobs.push(job.id);
    environments.set(job.environment, jobs);
  }
  if (environments.size) facts.platforms.push({ label: "CI deploy environments", evidence: ".github/workflows/", services: [...environments].slice(0, DEPLOY_LIMITS.services).map(([name, jobs]) => ({ name, kind: `${jobs.length} deploy job${jobs.length === 1 ? "" : "s"}`, dependsOn: [], stateful: false })) });
  return facts;
}

const fit = (text: string, max: number): string => (text.length > max ? `${text.slice(0, max - 1)}…` : text);
const DRAWN = 24;

/** The deployment ownership page: one region per platform, its services inside, `depends_on` as connections. */
export function deployPage(facts: DeployFacts, clean: (text: unknown) => string): { spec: Record<string, unknown> } | { reason: string } {
  if (!facts.platforms.length) return { reason: "No deployments found" };
  const components: Record<string, unknown>[] = [], connections: Record<string, unknown>[] = [], boundaries: Record<string, unknown>[] = [];
  let drawn = 0, hidden = 0;
  facts.platforms.forEach((platform, platformIndex) => {
    const ids = new Map<string, string>();
    const wraps: string[] = [];
    for (const service of platform.services) {
      if (drawn >= DRAWN) { hidden++; continue; }
      // Kubernetes often names a Deployment and its Service alike: ids count drawn nodes, not names.
      const id = `s${platformIndex + 1}x${wraps.length + 1}`;
      if (!ids.has(service.name)) ids.set(service.name, id);
      wraps.push(id);
      drawn++;
      components.push({
        id, type: service.stateful ? "database" : platform.label.startsWith("CI ") ? "security" : "backend",
        label: fit(clean(service.name), 22), sublabel: fit(clean(service.kind), 28),
        explanation: clean(`Evidence: ${platform.evidence}. Owner not recorded.`),
      });
    }
    for (const service of platform.services) for (const target of service.dependsOn) {
      const from = ids.get(service.name), to = ids.get(target);
      if (from && to) connections.push({ from, to, label: "depends on" });
    }
    if (wraps.length) boundaries.push({ kind: "region", label: fit(clean(`${platform.label}, owner not recorded`), 60), wraps });
  });
  const atLeast = facts.notUnderstood > 0 || facts.filesSkipped > 0 || facts.truncated || hidden > 0;
  const subtitle = [
    `${facts.platforms.length} platform${facts.platforms.length === 1 ? "" : "s"}, ${drawn} workload${drawn === 1 ? "" : "s"} drawn`,
    atLeast ? `at least: ${facts.notUnderstood} item(s) not understood${facts.filesSkipped ? `, ${facts.filesSkipped} file(s) not read` : ""}${hidden ? `, ${hidden} not drawn` : ""}${facts.truncated ? ", lists cut" : ""}` : "",
  ].filter(Boolean).join(". ");
  return { spec: {
    schema_version: 1, diagram_type: "architecture",
    meta: { title: "Deployment ownership", locale: "en", subtitle, output: "state-deploy.html", feedback_links: false, parentHref: "state.html" },
    layout: { mode: "auto" },
    components, connections, boundaries,
  } };
}
