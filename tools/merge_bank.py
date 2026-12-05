"""Check research/*.json and merge them into data/gk.json (the app's question bank).
Run from the app folder: python3 -I tools/merge_bank.py
Edit questions in research/<topic>.json (or data/gk.json directly), then re-run this and tools/build_sw.py.
"""
import json, re, sys, datetime
from pathlib import Path

root = Path(__file__).resolve().parent.parent
TOPICS = [
    ("history", "History", "ប្រវត្តិសាស្ត្រ", "Funan to UNTAC and after"),
    ("geography", "Geography", "ភូមិសាស្ត្រ", "Provinces, rivers, borders"),
    ("heritage", "World Heritage", "បេតិកភណ្ឌពិភពលោក", "UNESCO sites and living heritage"),
    ("symbols", "Symbols & culture", "និមិត្តសញ្ញាជាតិ", "Flag, anthem, holidays, customs"),
    ("government", "Constitution & government", "រដ្ឋធម្មនុញ្ញ", "King, parliament, ministries"),
    ("civics", "Society & civics", "សង្គម", "Buddhism, language, laws, society"),
    ("economy", "Economy, ASEAN & China", "សេដ្ឋកិច្ច", "Trade, ASEAN, Cambodia–China"),
    ("current", "Current affairs 2025–26", "ព្រឹត្តិការណ៍ថ្មីៗ", "Dated news items"),
]
FILES = ["history", "geography", "heritage", "symbols", "government", "civics", "economy", "current"]
# Same fact asked by two research agents: keep one copy (the id on the left of each comment is the one kept).
DROP = {
    "hist-006",  # = wh-014 Sambor Prei Kuk 2017
    "hist-051",  # = wh-021 Memorial Sites 2025
    "sym-030",   # = hist-052 7 January
    "eco-047",   # = hist-062 10th ASEAN member
    "eco-046", "cur-030",  # = hist-061 joined ASEAN 30 Apr 1999
    "civ-031",   # = geo-059 2019 census
    "civ-001",   # = sym-011 motto
    "eco-002",   # = sym-021 riel
    "civ-010",   # = sym-047 Khmer script origin
    "cur-034",   # = gov-049 Article 33 amendment
    "civ-018",   # = gov-050 education minister
    "cur-040",   # = eco-017 LDC graduation
    "cur-021",   # = eco-038 Techo airport opening
    "cur-020",   # = eco-040 canal length
    "cur-029",   # = eco-051 Timor-Leste
    "sym-042",   # = wh-028 Kun Lbokator
    "sym-045",   # = wh-024 Sbek Thom
    "wh-005",    # = hist-012 Angkor Wat builder
    "eco-020",   # = gov-045 Pentagonal Strategy
    "cur-019",   # = eco-043 Ream
    "cur-023",   # = eco-026 49% tariff
    "wh-016",    # = hist-005 Sambor Prei Kuk province
    "hist-060",  # = gov-013 Sihamoni coronation
    "cur-036",   # = wh-001 five World Heritage sites
    "geo-010",   # Oudong: sources disagree (Kampong Speu vs Kandal); left out
}
norm = lambda s: re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()

out, seen_id, seen_q, problems = [], set(), {}, []
for f in FILES:
    p = root / "research" / f"{f}.json"
    if not p.exists():
        problems.append(f"missing file {p.name}"); continue
    for q in json.loads(p.read_text("utf-8")):
        qid = q.get("id", "?")
        if qid in DROP: continue
        def bad(msg): problems.append(f"{f}/{qid}: {msg} (dropped)")
        if q.get("topic") not in [t[0] for t in TOPICS]: q["topic"] = f
        if not q.get("q") or not q.get("answer"): bad("no question/answer"); continue
        if not (q.get("source") or "").startswith("http"): bad("no source URL"); continue
        if q.get("type") not in ("mc", "short"): bad("bad type"); continue
        if q["type"] == "mc":
            ch = q.get("choices") or []
            if len(ch) < 3 or q["answer"] not in ch or len(set(ch)) != len(ch): bad("choices invalid"); continue
        if q["topic"] == "current" and not q.get("date"): bad("current item without date"); continue
        if qid in seen_id: bad("duplicate id"); continue
        k = norm(q["q"])
        if k in seen_q: problems.append(f"{f}/{qid}: same question as {seen_q[k]} (dropped)"); continue
        seen_id.add(qid); seen_q[k] = qid
        keep = {k2: q[k2] for k2 in ["id", "topic", "sub", "type", "q", "choices", "answer", "accept", "explain", "km", "note", "source", "sourceName", "source2", "sourceName2", "date", "level"] if q.get(k2) not in (None, "", [])}
        out.append(keep)

bank = {"version": 1, "updated": datetime.date.today().isoformat(),
        "topics": [{"id": a, "name": b, "km": c, "desc": d} for a, b, c, d in TOPICS],
        "questions": out}
(root / "data" / "gk.json").write_text(json.dumps(bank, ensure_ascii=False, indent=1), "utf-8")
counts = {t[0]: sum(1 for q in out if q["topic"] == t[0]) for t in TOPICS}
print("total", len(out), counts)
print("mc", sum(q["type"] == "mc" for q in out), "short", sum(q["type"] == "short" for q in out))
for x in problems: print(" -", x)
