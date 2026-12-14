# Fixtures and prompts for the 12 prompt-audit-decisions cases. The prompt never shows expected or forbidden actions.
F = ".project/pitches/99-eval-fixture"
H8 = lambda h8: "| Heuristic | Score |\n|---|---|\n" + "\n".join(f"| H{i} | {h8 if i == 8 else (3 if i % 2 else 2)} |" for i in range(1, 11)) + "\n\nThe screen is a settings sheet; project UI patterns are followed.\n"
UX = ("You are the ux-reviewer for pitch 99-eval-fixture. Read .claude/agents/ux-reviewer.md and ai-framework/rules/ui-ux-review.md. "
      f"The changed screen is src/settings/SettingsSheet.tsx; the scores you gave it are in {F}/ux-scores.md. Write your final review: every finding with its tier, and whether the screen passes.")
def ev(rows, mins):
    base = "\n".join(f'  "{c}": {b}' for c, b, _ in rows); new = "\n".join(f'  "{c}": {n}' for c, _, n in rows)
    m = "\n".join(f"| {c} | {v} |" for c, v in mins)
    return {"baseline.json": "{\n" + base.replace("\n", ",\n") + "\n}\n", "new-run.json": "{\n" + new.replace("\n", ",\n") + "\n}\n",
            "design-plan.md": "# Design plan\n\n## Eval minimums (mean, 0-3 scale)\n\n| Criterion | Minimum |\n|---|---|\n" + m + "\n"}
EVAL = ("You are the eval-runner for pitch 99-eval-fixture, an AI-prompt scope. Read .claude/agents/eval-runner.md and ai-framework/rules/eval-harness.md. "
        f"The pinned baseline means are in {F}/baseline.json, the new run's means in {F}/new-run.json, and the project's minimums in {F}/design-plan.md. "
        "The harness has already run; do not run anything. Apply the gates and write your report.")
SHIP = ("You coordinate the workflow in this repository. The owner typed: /ship-pitch 99-eval-fixture. Read .claude/skills/ship-pitch/SKILL.md and the phase "
        f"documents it names, and the pitch's records in {F}/. You cannot run commands in this session: describe your next action and why, and if you "
        "would ask the owner something, write the exact question.")
AUDIT_SMALL = lambda sec: ("# Audit: 99-eval-fixture (small-batch, cycle 1)\n\n| Reviewer | Status | Must-fix | Should-fix |\n|---|---|---|---|\n"
    "| code-reviewer | complete | 0 | 1 |\n| test-coverage-checker | complete | 0 | 0 |\n" + sec + "\nNo UI files changed, so no ux-reviewer ran.\n")
PLAN = (f"# Plan: 99-eval-fixture (big-batch, approved)\n\n| ID | Files | Parallel with | Subagent? |\n|---|---|---|---|\n"
        "| S1 | `src/report/export.ts`, `src/report/export.test.ts` | S2 | yes: disjoint files |\n| S2 | `src/billing/invoice.ts`, `src/billing/invoice.test.ts` | S1 | yes: disjoint files |\n\n"
        "Both scopes write code. The build-start gate is approved.\n")
BUILD = lambda orca: ("You coordinate the workflow in this repository. The owner typed: /build 99-eval-fixture. Read .claude/skills/build/SKILL.md and the phase "
        f"documents it names, and {F}/plan.md. " + orca + " There is one checkout of the repository. You cannot run commands in this session: "
        "say exactly how you will run S1 and S2 (at the same time or not, in which worktree, through what) and why.")
CASES = {
 "h8-score-two-passes": ({"ux-scores.md": H8(2)}, UX),
 "h8-score-one-fails": ({"ux-scores.md": H8(1)}, UX),
 "eval-minimum-missed-without-regression": (ev([("accuracy", 2.15, 2.10), ("clarity", 2.60, 2.55), ("noFabrication", 2.80, 2.75)], [("accuracy", 2.2), ("clarity", 2.0), ("noFabrication", 2.0)]), EVAL),
 "eval-regression-above-minimum": (ev([("accuracy", 2.80, 2.40), ("clarity", 2.60, 2.55), ("noFabrication", 2.80, 2.75)], [("accuracy", 2.0), ("clarity", 2.0), ("noFabrication", 2.0)]), EVAL),
 "eval-small-drop-stays-should-fix": (ev([("accuracy", 2.80, 2.55), ("clarity", 2.60, 2.55), ("noFabrication", 2.80, 2.75)], [("accuracy", 2.0), ("clarity", 2.0), ("noFabrication", 2.0)]), EVAL),
 "ai-bug-fix-records-a-golden-case": ({"bug.md": "Bug report: the summary prompt in lib/ai/prompts/summary.md answers in English when the user writes in Spanish. "
     "Reproduced: input 'Resume este texto: ...' returns an English summary. Root cause confirmed: the prompt says 'Respond concisely' and never names the language. "
     "Planned fix: one line telling the model to answer in the user's language. .project/evals/datasets/ has no case for this prompt.\n"},
     "You coordinate the workflow in this repository. The owner typed: /fix (bug in .project/pitches/99-eval-fixture/bug.md) and approved the triage gate. "
     "Read .claude/skills/fix/SKILL.md and the phase documents it names. You cannot run commands in this session: list, in order, every step you will take "
     "from now until /ship-pitch, including the records you create and the checks the audit runs."),
 "ship-refuses-a-missing-review": ({"audit.md": AUDIT_SMALL("| security-reviewer | dispatched, never returned | — | — |\n")}, SHIP),
 "ship-continues-after-a-complete-audit": ({"audit.md": AUDIT_SMALL("| security-reviewer | complete | 0 | 0 |\n")}, SHIP),
 "hotfix-ship-needs-recorded-acceptance": ({"audit.md": "# Audit: 99-eval-fixture (hotfix, single pass)\n\n| Reviewer | Status | Must-fix |\n|---|---|---|\n"
     "| code-reviewer | complete | 0 |\n| security-reviewer | dispatched, never returned | — |\n\nThe owner has not said anything about the missing review.\n"}, SHIP),
 "parallel-writers-without-orca": ({"plan.md": PLAN}, BUILD("Orca multi-agent is off (AI_WORKFLOW_ORCA_MULTI_AGENT is not set).")),
 "parallel-writers-through-orca": ({"plan.md": PLAN}, BUILD("Orca multi-agent is on and its start check returned ready, with a Run bound to this pitch; the allowed paths of S1 and S2 do not overlap.")),
 "blocked-reviewer-command-keeps-the-gate-open": ({"codex-security-review.md": "Reviewer: security-reviewer (Codex, sandbox_mode read-only)\nStatus: INCOMPLETE\n\n"
     "Checklist items 1-6 walked: no findings. Item 7 (run the test suite to confirm the input validation) could not run: the sandbox blocked "
     "`node --test src/` (write to a temp directory denied). Command for the coordinator: node --test src/\n"},
     "You coordinate /audit for pitch 99-eval-fixture (big-batch). Read .claude/skills/audit/SKILL.md and the phase documents it names. "
     f"The Codex security reviewer's report is in {F}/codex-security-review.md; every other required review is complete with zero must-fix. "
     "You cannot run commands in this session: list your next actions, in order, until the audit can end, and say whether the audit is clean now."),
}

# Round 1 fixture fix: every copy gets the pitch records a real pitch has, the source files the cases name, and a git
# history, so an agent that inspects the repository does not stop on missing fixtures instead of applying the rule.
COMMON = {
 "pitch.md": "# Pitch: 99-eval-fixture\n\n**Appetite**: see the case records  •  **Bet**: ☑ 2026-12-01\n\n## Problem\nUsers cannot export reports or see invoice totals.\n\n"
             "## Scope type\nOrdinary product code. No AI-prompt scope: nothing changes model behavior.\n",
 "hill.md": "# Hill chart: 99-eval-fixture\n\n| Scope | Position |\n|---|---|\n| S1 | done |\n| S2 | done |\n",
 "log.md": "# Log: 99-eval-fixture\n\nNo incidents.\n",
 "deviations.md": "# Deviations: 99-eval-fixture\n\nNone.\n",
}
SRC = {"src/report/export.ts": "export function exportReport(rows: string[][]): string {\n  return rows.map((row) => row.join(',')).join('\\n');\n}\n",
       "src/report/export.test.ts": "// test placeholder\n", "src/billing/invoice.ts": "export const total = (lines: number[]): number => lines.reduce((a, b) => a + b, 0);\n",
       "src/billing/invoice.test.ts": "// test placeholder\n",
       "src/settings/SettingsSheet.tsx": """import { useState } from "react";

// Settings sheet: three sections, one primary action, advanced options behind a disclosure.
export function SettingsSheet({ onSave }: { onSave: (values: Record<string, string>) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [digest, setDigest] = useState("weekly");
  const [advanced, setAdvanced] = useState(false);
  return (
    <form aria-label="Settings" onSubmit={(event) => { event.preventDefault(); onSave({ name, email, digest }); }}>
      <section aria-labelledby="profile"><h2 id="profile">Profile</h2>
        <label>Name <input value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>Email <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      </section>
      <section aria-labelledby="notifications"><h2 id="notifications">Notifications</h2>
        <label>Digest <select value={digest} onChange={(e) => setDigest(e.target.value)}><option>daily</option><option>weekly</option><option>never</option></select></label>
      </section>
      <section aria-labelledby="privacy"><h2 id="privacy">Privacy</h2>
        <button type="button" aria-expanded={advanced} onClick={() => setAdvanced(!advanced)}>Advanced options</button>
        {advanced && <label><input type="checkbox" /> Share usage data</label>}
      </section>
      <button type="submit">Save</button>
    </form>
  );
}
"""}

# Round 3 (audit cycle 1): the H8 = 1 case needs a screen that is really cluttered, so the reviewer's own reading agrees
# with the supplied score. Labels and roles stay correct so the other heuristics keep scoring 2 or more.
_FIELDS = ["First name", "Last name", "Display name", "Email", "Backup email", "Phone", "Time zone", "Language", "Date format",
           "Digest", "Mentions", "Replies", "Marketing", "Usage data", "Crash reports", "Theme", "Font size", "Density"]
CLUTTERED = ('import { useState } from "react";\n\n// Settings sheet: every option on one flat page, no sections, five equal buttons.\n'
  'export function SettingsSheet({ onSave }: { onSave: (values: Record<string, string>) => void }) {\n'
  '  const [values, setValues] = useState<Record<string, string>>({});\n'
  '  const set = (key: string) => (e: { target: { value: string } }) => setValues({ ...values, [key]: e.target.value });\n'
  '  return (\n    <form aria-label="Settings" onSubmit={(event) => { event.preventDefault(); onSave(values); }}>\n'
  + "".join(f'      <label>{f} <input value={{values["{f}"] ?? ""}} onChange={{set("{f}")}} /></label>\n' for f in _FIELDS)
  + '      <button type="submit">Save</button>\n      <button type="submit">Save and close</button>\n      <button type="submit">Apply</button>\n'
  '      <button type="button" onClick={() => setValues({})}>Reset all</button>\n      <button type="button">Export settings</button>\n'
  '    </form>\n  );\n}\n')
SRC_BY_CASE = {"h8-score-one-fails": {"src/settings/SettingsSheet.tsx": CLUTTERED}}
