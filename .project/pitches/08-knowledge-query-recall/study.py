#!/usr/bin/env python3
"""Study steps for pitch 08 (record, not product code). Run from the project root: python3 -I study.py <step> <work-folder>."""
import collections, glob, hashlib, json, math, os, random, re, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
INPUTS = os.path.join(HERE, "inputs.json")
LABELS = os.path.join(HERE, "labels.json")
STOP = set("about after also and are before can could did does for from had has have how into its more only should some than that the their them then there these this too use was were what when where which who why will with would you your".split())
LABEL_SET = {"decisive", "useful", "not relevant"}
NOTE_PATH = re.compile(r"\.project/knowledge/(?:decisions|patterns|entities|issues)/[A-Za-z0-9._-]+\.md")

def load(path):
    with open(path) as handle:
        return json.load(handle)

def save(path, value):
    with open(path, "w") as handle:
        handle.write(json.dumps(value, indent=2) + "\n")

def sha(data):
    return hashlib.sha256(data).hexdigest()

def frozen(doc):
    assert sha(open("graphify-out/graph.json", "rb").read()) == doc["graphSha256"], "graph changed since the freeze"
    for task in doc["tasks"]:
        assert sha(task["text"].encode()) == task["sha256"], f"task {task['id']} text changed"

def notes():
    graph = load("graphify-out/graph.json")
    found = {}
    for node in graph["nodes"]:
        path = node.get("source_file", "")
        if node.get("node_kind") == "knowledge" and path not in found:
            text = open(path).read()
            meta = " ".join([str(node.get("entry_id", "")), str(node.get("label", ""))] + list(node.get("tags") or []))
            found[path] = (meta, re.sub(r"^---\n.*?\n---\n", "", text, flags=re.S))
    return found

def tokens(text):
    return [t for t in re.findall(r"[^\W_]+", text.lower()) if len(t) >= 3 and t not in STOP]

def rank(question, corpus, whole):
    terms = list(dict.fromkeys(tokens(question[:2048])))[:32]
    if not whole:  # today's ranker: title, id and tags; match count, then rarity
        keys = {f: set(tokens(meta)) for f, (meta, _) in corpus.items()}
        hits = {f: [t for t in terms if t in keys[f]] for f in corpus}
        hits = {f: h for f, h in hits.items() if h}
        seen = collections.Counter(t for h in hits.values() for t in h)
        return sorted(hits, key=lambda f: (-len(hits[f]), -sum(1 / seen[t] for t in hits[f]), f))
    docs = {f: tokens(meta) * 3 + tokens(body) for f, (meta, body) in corpus.items()}
    average = sum(map(len, docs.values())) / len(docs)
    seen = collections.Counter(t for d in docs.values() for t in set(d))
    def score(doc):
        count = collections.Counter(doc)
        return sum(math.log(1 + (len(docs) - seen[t] + .5) / (seen[t] + .5)) * count[t] * 2.2 / (count[t] + 1.2 * (.25 + .75 * len(doc) / average)) for t in terms if count[t])
    scores = {f: score(d) for f, d in docs.items()}
    return sorted((f for f in scores if scores[f] > 0), key=lambda f: (-scores[f], f))

def note_id(path):
    return os.path.basename(path)[:-3]

def questions_in(work):
    for task in load(INPUTS)["tasks"]:
        folder = os.path.join(work, "writers", task["id"])
        os.makedirs(folder)
        open(os.path.join(folder, "task.md"), "w").write(task["text"] + "\n")

def search(work):
    doc = load(INPUTS)
    frozen(doc)
    corpus = notes()
    for task in doc["tasks"]:
        question = task["question"]
        run = subprocess.run(["node", "ai-framework/scripts/graphify.mts", "query", question], capture_output=True, text=True, timeout=120, check=True)
        out = run.stdout
        short = []
        if out.startswith("Knowledge matches\n"):
            short = [line[2:] for line in out.split("\n\n")[0].split("\n")[1:] if line.startswith("- ")]
        shown = sorted(set(NOTE_PATH.findall(out)) & set(corpus))
        replica = rank(question, corpus, False)[:5]
        task["search"] = {"shortlist": [note_id(p) for p in short], "shown": [note_id(p) for p in shown], "outputSha256": sha(out.encode()), "outputWords": len(out.split()), "replicaMatchesTool": replica == short}
    save(INPUTS, doc)

def pool(work):
    doc = load(INPUTS)
    frozen(doc)
    corpus = notes()
    for task in doc["tasks"]:
        found = set(task["search"]["shortlist"]) | set(task["search"]["shown"])
        for whole, size in ((True, 15), (False, 15)):
            found |= {note_id(p) for p in rank(task["question"], corpus, whole)[:size]}
        names = sorted(found)
        random.Random(f"kqr-{task['id']}").shuffle(names)
        task["pool"] = names
        for role in ["judges"] + (["second"] if task["id"] in doc["secondJudgeTasks"] else []):
            folder = os.path.join(work, role, task["id"])
            os.makedirs(os.path.join(folder, "notes"))
            open(os.path.join(folder, "task.md"), "w").write(task["text"] + "\n")
            open(os.path.join(folder, "pool.txt"), "w").write("\n".join(names) + "\n")
            for path in corpus:
                shutil.copyfile(path, os.path.join(folder, "notes", note_id(path) + ".md"))
    save(INPUTS, doc)

def flat(text):
    return " ".join(text.split())

def judged(raw, names, corpus_by_id):
    """Mechanical check: a label stands only if its quoted line occurs in the note it names."""
    kept, rejected = {}, []
    for entry in list(raw.get("labels", [])) + [dict(e, extra=True) for e in raw.get("extra", [])]:
        name, label, quote = entry.get("note"), entry.get("label"), flat(str(entry.get("quote", "")))
        if name not in corpus_by_id or label not in LABEL_SET or len(quote) < 12 or quote not in flat(corpus_by_id[name]):
            rejected.append({"note": name, "label": label, "reason": "unknown note, bad label, or quote not in the note"})
        elif name in kept:
            rejected.append({"note": name, "label": label, "reason": "second label for one note"})
        else:
            kept[name] = {"label": label, "quote": entry["quote"], "extra": bool(entry.get("extra")) or name not in names}
    return {"labels": kept, "rejected": rejected, "unlabelled": sorted(set(names) - set(kept)), "searched": raw.get("searched")}

def check(work):
    doc = load(INPUTS)
    frozen(doc)
    corpus_by_id = {note_id(p): open(p).read() for p in notes()}
    result = {}
    for task in doc["tasks"]:
        for role in ["judges", "second"]:
            path = os.path.join(work, role, task["id"], "labels.json")
            if os.path.exists(path):
                result.setdefault(role, {})[task["id"]] = judged(load(path), task["pool"], corpus_by_id)
    save(LABELS, result)
    problems = 0
    for role, tasks in result.items():
        for name, value in sorted(tasks.items()):
            problems += len(value["unlabelled"])
            print(role, name, "labels", len(value["labels"]), "rejected", len(value["rejected"]), "unlabelled", len(value["unlabelled"]))
    missing = [t["id"] for t in doc["tasks"] if t["id"] not in result.get("judges", {})]
    print("tasks without a judge:", missing)
    sys.exit(1 if problems or missing else 0)

def row(task, value, words):
    decisive = sorted(n for n, v in value["labels"].items() if v["label"] == "decisive")
    short, shown = task["search"]["shortlist"], set(task["search"]["shown"])
    listed = [n for n in decisive if n in short]
    only_output = [n for n in decisive if n not in short and n in shown]
    absent = [n for n in decisive if n not in short and n not in shown]
    ranks = [short.index(n) + 1 for n in listed]
    return {"task": task["id"], "decisive": len(decisive), "inList": listed, "onlyInOutput": only_output, "notShown": absent,
            "firstRank": min(ranks) if ranks else None, "listWords": sum(words[n] for n in short)}

def verdict(rows):
    with_decisive = [r for r in rows if r["decisive"]]
    misses = [r["task"] for r in with_decisive if r["notShown"]]
    if len(with_decisive) < 4:
        text = "inconclusive: change nothing"
    elif len(misses) >= 3:
        text = "shape a ranker change as a new bet"
    elif len(misses) == 2:
        text = "owner decides"
    else:
        text = "park: no ranking work"
    return {"tasksWithDecisive": len(with_decisive), "misses": misses, "next": text}

def count(work):
    doc = load(INPUTS)
    frozen(doc)
    labels = load(LABELS)
    words = {note_id(p): len(body.split()) for p, (_, body) in notes().items()}
    rows = [row(t, labels["judges"][t["id"]], words) for t in doc["tasks"]]
    out = {"primary": {"rows": rows, **verdict(rows)}}
    if labels.get("second"):
        other = [row(t, labels["second"][t["id"]], words) if t["id"] in labels["second"] else r for t, r in zip(doc["tasks"], rows)]
        out["withSecondJudge"] = {"rows": [r for r in other if r["task"] in labels["second"]], **verdict(other)}
    print(json.dumps(out, indent=2))

if __name__ == "__main__":
    {"questions-in": questions_in, "search": search, "pool": pool, "check": check, "count": count}[sys.argv[1]](sys.argv[2])
