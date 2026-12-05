# Type A Trainer (offline)

Offline iPad/iPhone web app for the MoEYS CSC Type A exam on **27 Dec 2026**: general knowledge (វប្បធម៌ទូទៅ) and English.
Open it once online, add it to the Home Screen, and it runs with no network. Progress is stored on the device (IndexedDB); back it up with Menu → Back up to Files.

## What's in it
- **364 general-knowledge questions** in 8 topics (history, geography, World Heritage, symbols & culture, constitution & government, society & civics, economy/ASEAN/China, current affairs 2025–26). Multiple choice and short answer. Every item has a source; current-affairs items have a date.
- **Topic quizzes** with instant feedback, explanation, Khmer term and source link.
- **Flashcards** with spaced repetition (SM-2, intervals capped at 10 days for the short run-up).
- **Timed mocks**: 30 q / 20 min, 60 q / 45 min, 100 q / 90 min (same length as the real paper), English grammar + vocab 40 q / 30 min.
- **Missed list**: every wrong answer; an item leaves after two right answers in a row.
- **Written answers**: 13 timed short-essay prompts in the define → causes → effects → solutions shape that past Cambodian general-culture papers use, with an outline to tick and sourced facts.
- **English paper**: 60 grammar and 45 vocabulary items (about IELTS 6 / B2), 5 timed reading passages (12 min, IELTS-style true/false/not given).
- **Browse & search** the whole bank like notes.

## Files
- `data/gk.json`: the question bank (built from `research/*.json` by `tools/merge_bank.py`)
- `data/english.json`, `data/written.json`: English items and written prompts (original material)
- `sources.md`: every source by topic, plus what was flagged or left out
- `research/`: raw research files, agent notes, `exam-style.md` (what past papers look like)

## Editing
1. Edit `research/<topic>.json` (or add items following `research/SPEC.md`).
2. `python3 -I tools/merge_bank.py` (checks and merges into `data/gk.json`)
3. `python3 -I tools/build_sources.py` (refreshes `sources.md`)
4. `python3 -I tools/build_sw.py` (new cache version so devices pick up the change)

To run locally: `python3 -m http.server 8732` in this folder, then open http://localhost:8732.
