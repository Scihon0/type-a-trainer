# Question bank spec (for research agents)

Context: a Cambodian graduate is sitting the MoEYS selection exam for the Chinese Government (CSC) Type A scholarship on **27 Dec 2026**. One paper is "general knowledge / general culture" (វប្បធម៌ទូទៅ). No syllabus or past papers; MoEYS said "anything", examples given: Preah Vihear temple, the national flower. Today is **5 Dec 2026**.

## Rules
1. **Factual only.** Every item needs a source URL you actually opened or saw in search results that states the fact. Prefer: official Cambodian government sites (*.gov.kh), UNESCO (whc.unesco.org), Britannica, Wikipedia (fine as a source but cross-check numbers and dates with a second source where you can), reputable news (Khmer Times, Phnom Penh Post, Reuters, AP, Xinhua, CamboJA, VOD, Kiripost, Cambodianess), World Bank / ADB / IMF.
2. **If you can't confirm it, leave it out.** If sources disagree (e.g. dates, heights, numbers), either use the wording both agree on, or drop it and list it under "Flagged" in your notes file. Never guess.
3. Current-affairs items (anything 2024–2026, office holders, latest statistics) must have a `date` field (YYYY-MM-DD of the event or of the source article) so the user knows how fresh it is. Office holders: check they are still in post as of Dec 2026.
4. Questions and answers in **English**. Add a Khmer term in `km` where it helps (e.g. ប្រាសាទព្រះវិហារ, រំដួល). Only add Khmer you are sure of (from a source); otherwise omit `km`.
5. Mix: about **80% multiple choice** (4 options, one correct, plausible distractors of the same kind: other years, other provinces, other kings), **20% short answer** (one word / name / number / year that can be typed; give `accept` variants).
6. No trick questions, no "all of the above", no negatively worded questions. One fact per question. Avoid questions whose answer is likely to change before 27 Dec 2026 unless marked current affairs.
7. `explain`: 1–2 short sentences adding context (helps the learner remember). Plain English.
8. Unique, stable ids: `<prefix>-001`, `<prefix>-002`, … using the prefix given in your task.

## Output: a JSON array, UTF-8, valid JSON (check with `python3 -c "import json;json.load(open(PATH))"`)
```json
[
  {
    "id": "hist-001",
    "topic": "history",
    "sub": "Angkor era",
    "type": "mc",
    "q": "Which king began the construction of Angkor Wat?",
    "choices": ["Jayavarman II", "Suryavarman II", "Jayavarman VII", "Yasovarman I"],
    "answer": "Suryavarman II",
    "explain": "Built in the first half of the 12th century as a Vishnu temple and his state temple.",
    "km": "អង្គរវត្ត",
    "source": "https://whc.unesco.org/en/list/668/",
    "sourceName": "UNESCO World Heritage Centre",
    "date": null,
    "level": 1
  },
  {
    "id": "hist-002",
    "topic": "history",
    "sub": "Independence",
    "type": "short",
    "q": "In what year did Cambodia gain full independence from France?",
    "answer": "1953",
    "accept": ["1953"],
    "explain": "Independence Day is 9 November 1953; King Norodom Sihanouk led the 'Royal Crusade for Independence'.",
    "source": "https://www.britannica.com/place/Cambodia/...",
    "sourceName": "Britannica",
    "date": null,
    "level": 1
  }
]
```
- `answer` for mc must be exactly one of `choices` (put the correct one in any position; the app shuffles).
- `level`: 1 = basic, every Cambodian graduate should know; 2 = medium; 3 = detailed.
- `source2` / `sourceName2` optional for a second source.
- `note` optional: a caveat the learner should see (e.g. "Some sources give 1,810 m").

## Notes file (markdown) next to your JSON
- What sources you used (one line each with URL).
- **Flagged**: facts you found but left out because they were unclear or disputed, with why.
- Anything about the exam style you learned.
