/**
 * secret-patterns.mts — the bundle's credential shapes, in one place.
 *
 * `SECRET_PATTERNS` is deliberately broad: /state redacts with it, where hiding a harmless word costs nothing.
 * `findSecret` is deliberately narrow: pre-ship-verify blocks a release with it, so it reports only a value that
 * looks real. Environment references, placeholders, public keys and bare keyword names pass.
 */

const PRIVATE_KEY = /-----BEGIN [A-Z ]*PRIVATE KEY[A-Z ]*-----[\s\S]*?(?:-----END [A-Z ]*PRIVATE KEY[A-Z ]*-----|$)/g;
const AWS_KEY = /AKIA[0-9A-Z]{16}/g;
const NPM_TOKEN = /\bnpm_[A-Za-z0-9]{20,}/g;
const GITLAB_TOKEN = /\bglpat-[A-Za-z0-9_-]{16,}/g;
const DIGITALOCEAN_TOKEN = /\bdop_v1_[a-f0-9]{20,}/g;
const WEBHOOK_SECRET = /\bwhsec_[A-Za-z0-9]{16,}/g;
const SENDGRID_KEY = /\bSG\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g;
const SLACK_WEBHOOK = /hooks\.slack\.com\/services\/\S+/g;
const PREFIXED_KEY = /\b(?:sk|pk|rk)[-_](?:live_|test_)?[A-Za-z0-9_-]{16,}/g;
const GITHUB_TOKEN = /\bgh[pousr]_[A-Za-z0-9]{20,}/g;
const GITHUB_PAT = /\bgithub_pat_[A-Za-z0-9_]{20,}/g;
const SLACK_TOKEN = /\bxox[baprs]-[A-Za-z0-9-]{10,}/g;
const GOOGLE_KEY = /\bAIza[0-9A-Za-z_-]{30,}/g;
const JWT = /\beyJ[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]*/g;
const BEARER = /\b(?:Bearer|Basic)\s+[A-Za-z0-9._~+\/=-]{8,}/g;
const URL_CREDENTIAL = /\b[a-z][a-z0-9+.-]{0,31}:\/\/[^\/\s:@]*:[^\/\s]+@/gi;

export const SECRET_PATTERNS = [
  PRIVATE_KEY,
  AWS_KEY,
  NPM_TOKEN,
  GITLAB_TOKEN,
  DIGITALOCEAN_TOKEN,
  WEBHOOK_SECRET,
  SENDGRID_KEY,
  SLACK_WEBHOOK,
  /\bssh-(?:rsa|ed25519|dss)\s+[A-Za-z0-9+\/=]{20,}/g,
  /\bAuthorization\s{0,3}:\s{0,3}(?:(?:Bearer|Basic|Token|Digest|ApiKey|OAuth|AWS4-HMAC-SHA256)\s+\S+|[A-Za-z0-9._~+\/=-]{20,})/gi,
  /--(?:password|passwd|token|secret|api-?key)[ =]\S+/gi,
  PREFIXED_KEY,
  GITHUB_TOKEN,
  GITHUB_PAT,
  SLACK_TOKEN,
  GOOGLE_KEY,
  JWT,
  BEARER,
  URL_CREDENTIAL,
  // No leading \b: DB_PASSWORD and AWS_SECRET_ACCESS_KEY have the keyword after an underscore.
  /(?:password|passwd|secret|token|api[_-]?key|access[_-]?key|private[_-]?key|credential)[A-Za-z0-9_-]{0,40}["']?\s{0,3}[:=]\s{0,3}["']?\S+/gi,
  // Short words only at a word start, so "compass: north" is not touched.
  /(?<![A-Za-z])(?:pwd|pass|passphrase|auth|signature|sig)["']?\s{0,3}[:=]\s{0,3}["']?\S+/gi,
];

const PLACEHOLDER = /example|placeholder|dummy|fake|sample|redacted|change[-_]?me|your[-_]|not[-_]?a[-_]?real|x{6,}|\*{3}|\.{3}|0{8}|123456789|abcdefgh/i;

/** A part without separators, long enough and mixing letters with digits: what a generated key has and a name does not. */
const looksRandom = (value: string): boolean =>
  value.split(/[^A-Za-z0-9]+/).some((run) => run.length >= 12 && /\d/.test(run) && /[A-Za-z]/.test(run));

interface Rule {
  kind: string;
  pattern: RegExp;
  accepts: (match: RegExpMatchArray, file: string) => boolean;
}

const random = (match: RegExpMatchArray): boolean => looksRandom(match[0]);
const shape = (kind: string, pattern: RegExp, accepts: Rule["accepts"] = random): Rule => ({ kind, pattern, accepts });

const RULES: Rule[] = [
  // An AWS access key id may be all letters, so only the placeholder test applies to it.
  shape("AWS access key", AWS_KEY, () => true),
  shape("npm token", NPM_TOKEN),
  shape("GitLab token", GITLAB_TOKEN),
  shape("DigitalOcean token", DIGITALOCEAN_TOKEN),
  shape("webhook secret", WEBHOOK_SECRET),
  shape("SendGrid key", SENDGRID_KEY),
  shape("Slack webhook", SLACK_WEBHOOK),
  // pk_ keys are publishable by design.
  shape("secret API key", PREFIXED_KEY, (match) => !match[0].startsWith("pk") && looksRandom(match[0])),
  shape("GitHub token", GITHUB_TOKEN),
  shape("GitHub token", GITHUB_PAT),
  shape("Slack token", SLACK_TOKEN),
  // Mobile Firebase configuration files carry a client key that is meant to be committed.
  shape("Google API key", GOOGLE_KEY, (match, file) => !/(^|\/)(google-services\.json|GoogleService-Info\.plist)$/.test(file) && looksRandom(match[0])),
  shape("signed token (JWT)", JWT, (match) => (match[0].split(".")[2] ?? "").length >= 10 && looksRandom(match[0])),
  shape("authorization header value", BEARER),
  shape("password in a URL", URL_CREDENTIAL, (match) => {
    const password = /:\/\/[^:]*:(.+)@$/.exec(match[0])?.[1] ?? "";
    return password.length >= 8 && /\d/.test(password) && /[A-Za-z]/.test(password) && !/[${}<>%]/.test(password);
  }),
];

// A header alone on its line (a key file or a multi-line value), or followed by key material in an escaped string.
const KEY_BLOCK = /(?:^\s*["'`]?|[:=]\s*["'`])-----BEGIN [A-Z ]*PRIVATE KEY[A-Z ]*-----\s*$|-----BEGIN [A-Z ]*PRIVATE KEY[A-Z ]*-----(?:\\r|\\n)+[A-Za-z0-9+\/]{16}/;

const NAMED = "(?:password|passwd|secret|token|api[_-]?key|access[_-]?key|private[_-]?key|credential)[A-Za-z0-9_-]{0,40}[\"']?";
// A quoted literal assigned to a secret-named key, with an optional type annotation. An unquoted value in code is an expression.
const QUOTED = new RegExp(`${NAMED}\\s{0,3}(?::\\s{0,3}[A-Za-z]{1,20}\\s{0,3}=|[:=])\\s{0,3}(["'\`])([^"'\`\\s]{16,200})\\1`, "gi");
// Configuration and shell files may leave the value unquoted.
const UNQUOTED = new RegExp(`${NAMED}\\s{0,3}[:=]\\s{0,3}([^\\s"'\`#]{16,200})(?=\\s*(?:#|$))`, "gi");
const CONFIG_FILE = /(?:\.(?:ya?ml|toml|ini|cfg|conf|properties|sh|envrc)|(?:^|\/)\.env\.example)$/i;

const literal = (value: string): boolean => !/[${}()<>[\]]|:\/\/|^[./~]/.test(value) && !PLACEHOLDER.test(value) && looksRandom(value);

/** What kind of real-looking secret one line of a file holds, or null. It never returns any part of the value. */
export function findSecret(line: string, file = ""): string | null {
  if (KEY_BLOCK.test(line)) return "private key";
  for (const rule of RULES) {
    for (const match of line.matchAll(rule.pattern)) {
      if (!PLACEHOLDER.test(match[0]) && rule.accepts(match, file)) return rule.kind;
    }
  }
  for (const match of line.matchAll(QUOTED)) if (literal(match[2] ?? "")) return "secret assigned in code";
  if (CONFIG_FILE.test(file)) {
    for (const match of line.matchAll(UNQUOTED)) if (literal(match[1] ?? "")) return "secret assigned in configuration";
  }
  return null;
}
