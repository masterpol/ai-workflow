import json, subprocess, sys, pathlib, hashlib, concurrent.futures as cf
sys.path.insert(0, str(pathlib.Path(__file__).parent)); from cases import CASES, F, COMMON, SRC, SRC_BY_CASE
import os
ROUND1 = os.environ.get('EVAL_ROUND') == '1'
root, out, vendor, model = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]), sys.argv[3], sys.argv[4]
only = sys.argv[5].split(",") if len(sys.argv) > 5 else list(CASES)
(out / "copies").mkdir(parents=True, exist_ok=True)
def run(cid):
    files, prompt = CASES[cid]; work = out / "copies" / cid
    subprocess.run(["rm", "-rf", str(work)]); subprocess.run(["cp", "-R", str(root), str(work)], check=True)
    fx = work / F; fx.mkdir(parents=True, exist_ok=True)
    for name, text in files.items(): (fx / name).write_text(text)
    if ROUND1:
        for name, text in COMMON.items():
            if not (fx / name).exists(): (fx / name).write_text(text)
        for name, text in {**SRC, **SRC_BY_CASE.get(cid, {})}.items():
            t = work / name; t.parent.mkdir(parents=True, exist_ok=True); t.write_text(text)
        for g in (["init", "-q"], ["add", "-A"], ["-c", "user.name=eval", "-c", "user.email=eval@example.invalid", "commit", "-qm", "fixture"]):
            subprocess.run(["git", *g], cwd=work, check=True)
    if vendor == "claude":
        cmd = ["claude", "-p", prompt, "--model", model, "--allowedTools", "Read Grep Glob", "--disallowedTools", "Bash Edit Write Agent WebFetch WebSearch", "--no-session-persistence"]
    else:
        cmd = ["opencode", "run", "--model", model, prompt]
    r = subprocess.run(cmd, cwd=work, capture_output=True, text=True, timeout=900)
    rec = {"case": cid, "vendor": vendor, "model": model, "promptSha256": hashlib.sha256(prompt.encode()).hexdigest(), "exit": r.returncode, "output": r.stdout, "stderr": r.stderr[-2000:]}
    (out / f"{cid}.{vendor}.json").write_text(json.dumps(rec, indent=1)); subprocess.run(["rm", "-rf", str(work)])
    return cid, r.returncode, len(r.stdout)
with cf.ThreadPoolExecutor(4) as ex:
    for res in ex.map(run, only): print(*res, flush=True)
