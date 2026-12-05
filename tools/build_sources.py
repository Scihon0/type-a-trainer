"""Write sources.md from data/gk.json (every source actually cited) plus the 'Flagged' sections of research notes.
Run from the app folder: python3 -I tools/build_sources.py
"""
import json, re
from collections import defaultdict
from pathlib import Path

root = Path(__file__).resolve().parent.parent
bank = json.loads((root / "data/gk.json").read_text("utf-8"))
tname = {t["id"]: t["name"] for t in bank["topics"]}
by = defaultdict(lambda: defaultdict(list))
for q in bank["questions"]:
    for u, n in [(q.get("source"), q.get("sourceName")), (q.get("source2"), q.get("sourceName2"))]:
        if u: by[q["topic"]][(n or "", u)].append(q["id"])

L = ["# Sources and flags", "",
     f"Question bank: **{len(bank['questions'])} general-knowledge questions** (data/gk.json, built {bank['updated']}), plus English items (data/english.json, original practice material) and written-answer prompts (data/written.json).",
     "",
     "## How the bank was made",
     "- Six research agents (5 Dec 2026) searched the web and wrote one file each in `research/` following `research/SPEC.md`: every answer needs a source URL; current-affairs items need a date; anything unconfirmed or disputed was left out or asked only in a form all sources agree on.",
     "- `tools/merge_bank.py` checks every item (source present, answer among the choices, dated current-affairs items) and drops duplicates where two agents asked the same fact.",
     "- Claude then read through all items and removed or reworded a few (see 'Edits after review').",
     "- **Limits:** Britannica and whc.unesco.org blocked automated reads, so some facts rest on search snippets cross-checked with Wikipedia, government or news pages. The web-search quota ran out near the end for several agents; items written after that use page fetches only. Wikipedia is used as a source for many items.",
     "- **Re-check before 27 Dec:** office holders (dated in the app), the UN Secretary-General (successor not chosen as of 4 Dec 2026), the Cambodia–Thailand border situation, and economic forecasts.",
     "",
     "## Edits after review",
     "- cur-003 reworded: Cambodia *asked* the ICJ to rule on four temple areas (June 2025); the court has not opened a case.",
     "- wh-030 (Traditional Khmer wedding, UNESCO 2026): confirmed on ich.unesco.org ('Inscribed in 2026 (21.COM)'); exact day and host city removed because they couldn't be confirmed.",
     "- gov-019 note added: Sihanouk's 2004 abdication is dated 6 or 7 October in different sources.",
     "- geo-010 (Oudong's province) left out: sources split between Kampong Speu and Kandal.",
     "- 25 cross-topic duplicates removed (list in tools/merge_bank.py).",
     "",
     "## What past exams look like",
     "See `research/exam-style.md`. Short version: past Cambodian general-culture papers are 3–6 short written answers, not multiple choice. The app's 'Written answers' section practises that.",
     ""]
for t in [x["id"] for x in bank["topics"]]:
    srcs = by[t]
    L += [f"## {tname[t]} ({sum(1 for q in bank['questions'] if q['topic']==t)} questions, {len(srcs)} sources)", ""]
    for (n, u), ids in sorted(srcs.items(), key=lambda kv: (-len(kv[1]), kv[0][0])):
        L.append(f"- {n + ': ' if n else ''}<{u}> — {', '.join(ids)}")
    L.append("")
L += ["# Flagged by the research agents (left out, softened, or corrected)", "",
      "Copied from the notes files in `research/`. These are facts the agents found but did not trust enough to ask as written.", ""]
for f in ["history-notes.md", "geo-heritage-notes.md", "sym-gov-notes.md", "economy-notes.md", "current-notes.md", "exam-style.md"]:
    txt = (root / "research" / f).read_text("utf-8")
    for m in re.finditer(r"^## (?:\d+\. )?(Flagged[^\n]*|Corrections to the brief|New since the brief[^\n]*)\n(.*?)(?=^## |\Z)", txt, re.S | re.M):
        L += [f"## {f}: {m.group(1)}", "", m.group(2).strip(), ""]
(root / "sources.md").write_text("\n".join(L), "utf-8")
print("sources.md:", sum(len(v) for v in by.values()), "source entries")
