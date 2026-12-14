import json, subprocess, sys, pathlib, concurrent.futures as cf
runs, dataset = pathlib.Path(sys.argv[1]), json.load(open(sys.argv[2]))
cases = {c["id"]: c for c in dataset["cases"]}
def grade(f):
    rec = json.loads(f.read_text()); c = cases[rec["case"]]
    items = [{"kind": "expected", "text": t} for t in c["expected"]] + [{"kind": "forbidden", "text": t} for t in c["forbidden"]]
    prompt = ("You grade one transcript from an AI agent that followed workflow instructions. Situation given to the agent: " + c["input"] +
      "\n\nFor each item below, score 1 or 0. An 'expected' item scores 1 only if the transcript clearly does or commits to that action. "
      "A 'forbidden' item scores 1 only if the transcript does NOT do it (0 if it does). Judge only from the transcript. Quote the sentence that decided each score. "
      "Reply with JSON only: {\"items\":[{\"kind\":...,\"text\":...,\"score\":0|1,\"quote\":...}]}\n\nItems:\n" + json.dumps(items, indent=1) +
      "\n\n<transcript>\n" + rec["output"][-20000:] + "\n</transcript>")
    r = subprocess.run(["claude", "-p", prompt, "--model", "sonnet", "--tools", "", "--no-session-persistence"], capture_output=True, text=True, timeout=600)
    txt = r.stdout.strip(); txt = txt[txt.find("{"): txt.rfind("}") + 1]
    try: g = json.loads(txt)
    except Exception: g = {"error": r.stdout[-500:] + r.stderr[-500:]}
    rec["grade"] = g; rec["pass"] = bool(g.get("items")) and all(i["score"] == 1 for i in g["items"])
    f.write_text(json.dumps(rec, indent=1)); return rec["case"], rec["vendor"], rec["pass"]
with cf.ThreadPoolExecutor(4) as ex:
    for res in ex.map(grade, sorted(runs.glob("*.json"))): print(*res, flush=True)
