"use strict";
/* Type A Trainer: offline PWA for the MoEYS CSC Type A exam (general knowledge + English).
   Content: data/gk.json, data/english.json. Progress lives in IndexedDB on this device. */

/* ================= helpers ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dayKey = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const fmt = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const LET = ["A", "B", "C", "D", "E", "F"];
const DAY = 86400000;
const EXAM = new Date(2026, 11, 27);
const MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>';
const startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const daysLeft = () => Math.max(0, Math.round((EXAM.getTime() - startOfDay()) / DAY));
const monthYear = d => { if (!d) return ""; const x = new Date(d + (d.length === 7 ? "-01" : "") + "T00:00:00"); return isNaN(x) ? d : x.toLocaleDateString("en-GB", { day: d.length > 7 ? "numeric" : undefined, month: "short", year: "numeric" }); };

function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("on"), 2600); }
function openSheet(html) { $("#sheetIn").innerHTML = html; $("#sheet").classList.add("on"); $("#scrim").classList.add("on"); }
function closeSheet() { $("#sheet").classList.remove("on"); $("#scrim").classList.remove("on"); }

/* ================= IndexedDB (same pattern as HSK Trainer) ================= */
const DB = {
  db: null,
  open() {
    return new Promise((res, rej) => {
      const r = indexedDB.open("type-a-trainer", 1);
      r.onupgradeneeded = () => { r.result.createObjectStore("kv", { keyPath: "k" }); };
      r.onsuccess = () => { DB.db = r.result; res(); };
      r.onerror = () => rej(r.error);
    });
  },
  tx(mode, fn) {
    return new Promise((res, rej) => {
      const t = DB.db.transaction("kv", mode), s = t.objectStore("kv"); let out;
      const r = fn(s); if (r) r.onsuccess = () => { out = r.result; };
      t.oncomplete = () => res(out); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
    });
  },
  all: () => DB.tx("readonly", s => s.getAll()),
  put: v => DB.tx("readwrite", s => s.put(v)),
  clear: () => DB.tx("readwrite", s => s.clear()),
};
/* P = everything we persist. st: per-question stats, srs: flashcard schedule, days: daily counts, mocks: timed results, set: settings */
const P = { st: {}, srs: {}, days: {}, mocks: [], set: { newPerDay: 25, enCards: false }, written: {}, lastBackup: null };
let dirty = new Set(), saveT = null;
function save(...keys) { keys.forEach(k => dirty.add(k)); clearTimeout(saveT); saveT = setTimeout(flush, 250); }
async function flush() { const ks = [...dirty]; dirty.clear(); for (const k of ks) await DB.put({ k, v: P[k] }).catch(() => { }); }
window.addEventListener("pagehide", () => { if (dirty.size) flush(); });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && dirty.size) flush(); });
function today() { const k = dayKey(); return P.days[k] || (P.days[k] = { a: 0, c: 0, r: 0, nw: 0 }); }

/* ================= content ================= */
let GK = null, EN = null, WR = null;
const Q = {};            // id -> question (GK + English, incl. reading questions)
let TOPICS = [];         // GK topics [{id,name,km,desc}]
const EN_TOPICS = [{ id: "en-grammar", name: "Grammar" }, { id: "en-vocab", name: "Vocabulary" }];
async function loadJSON(p) { const r = await fetch(p); if (!r.ok) throw new Error(p + " " + r.status); return r.json(); }
function indexContent() {
  TOPICS = GK.topics;
  GK.questions.forEach(q => { Q[q.id] = q; });
  EN.grammar.forEach(q => { q.topic = "en-grammar"; Q[q.id] = q; });
  EN.vocab.forEach(q => { q.topic = "en-vocab"; Q[q.id] = q; });
  EN.reading.forEach(p => p.questions.forEach((q, i) => { q.id = p.id + "-q" + (i + 1); q.topic = "en-reading"; q.passage = p.id; if (q.type === "tfng") q.choices = ["TRUE", "FALSE", "NOT GIVEN"]; Q[q.id] = q; }));
}
const gkIds = topic => GK.questions.filter(q => !topic || q.topic === topic).map(q => q.id);
const topicName = id => (TOPICS.find(t => t.id === id) || EN_TOPICS.find(t => t.id === id) || { name: id === "en-reading" ? "Reading" : id }).name;

/* ================= answer checking ================= */
const norm = s => String(s ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
  .replace(/(\d)[,\s](?=\d{3}\b)/g, "$1").replace(/[^a-z0-9ក-៿]+/g, " ").replace(/\b(the|a|an)\b/g, " ").replace(/\s+/g, " ").trim();
function lev(a, b) {
  const m = a.length, n = b.length; if (Math.abs(m - n) > 2) return 9;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[n];
}
function isRight(q, given) {
  if (given == null || given === "") return false;
  if (q.type !== "short") return given === q.answer;
  const g = norm(given); if (!g) return false;
  const cands = [q.answer, ...(q.accept || [])].map(norm);
  if (cands.includes(g)) return true;
  if (/\d/.test(g)) return false;
  return cands.some(c => c.length >= 5 && !/\d/.test(c) && lev(g, c) <= (c.length >= 9 ? 2 : 1));
}

/* ================= stats ================= */
function record(q, ok, given) {
  const s = P.st[q.id] || (P.st[q.id] = { n: 0, r: 0, w: 0, streak: 0, missed: false });
  s.prev = { r: s.r, w: s.w, streak: s.streak, missed: s.missed };
  s.n++; s.last = Date.now();
  if (ok) { s.r++; s.streak++; if (s.missed && s.streak >= 2) s.missed = false; }
  else { s.w++; s.streak = 0; s.missed = true; s.lastWrong = Date.now(); s.given = given == null ? "" : String(given).slice(0, 120); }
  const d = today(); d.a++; if (ok) d.c++;
  save("st", "days");
}
function overrideRight(q) {
  const s = P.st[q.id]; if (!s || !s.prev) return;
  s.r = s.prev.r + 1; s.w = s.prev.w; s.streak = s.prev.streak + 1; s.missed = s.prev.missed && s.streak < 2;
  today().c++; save("st", "days");
}
const missedIds = () => Object.keys(P.st).filter(id => P.st[id].missed && Q[id]).sort((a, b) => (P.st[b].lastWrong || 0) - (P.st[a].lastWrong || 0));
function topicStats(ids) { let seen = 0, r = 0, n = 0; ids.forEach(id => { const s = P.st[id]; if (s) { seen++; r += s.r; n += s.r + s.w; } }); return { seen, total: ids.length, acc: pct(r, n), n }; }

/* ================= spaced repetition (SM-2, intervals capped for a short run-up) ================= */
const MAX_IVL = 10;
function cardPool() { return GK.questions.map(q => q.id).concat(P.set.enCards ? EN.vocab.map(q => q.id) : []); }
function dueIds(deck) { const now = Date.now(); return cardPool().filter(id => (!deck || Q[id].topic === deck) && P.srs[id] && P.srs[id].due <= now).sort((a, b) => P.srs[a].due - P.srs[b].due); }
function newIds(deck) { return cardPool().filter(id => (!deck || Q[id].topic === deck) && !P.srs[id]); }
const newLeft = () => Math.max(0, P.set.newPerDay - today().nw);
function schedule(id, g) {           // g: 0 again, 1 hard, 2 good, 3 easy
  const isNew = !P.srs[id];
  const c = P.srs[id] || { ivl: 0, ease: 2.5, reps: 0, lapses: 0 };
  if (isNew) today().nw++;
  if (g === 0) { c.lapses++; c.reps = 0; c.ivl = 0; c.ease = Math.max(1.3, c.ease - 0.2); c.due = Date.now() + 60000; }
  else {
    let ivl;
    if (c.reps === 0) ivl = [0, 1, 1, 3][g];
    else if (c.reps === 1 && c.ivl < 2) ivl = [0, 2, 3, 5][g];
    else ivl = g === 1 ? Math.max(c.ivl + 1, c.ivl * 1.2) : g === 2 ? Math.max(c.ivl + 1, c.ivl * c.ease) : Math.max(c.ivl + 2, c.ivl * c.ease * 1.3);
    if (g === 1) c.ease = Math.max(1.3, c.ease - 0.15); if (g === 3) c.ease += 0.15;
    c.ivl = Math.min(MAX_IVL, Math.round(ivl)); c.reps++;
    c.due = startOfDay() + c.ivl * DAY + 3 * 3600000;
  }
  P.srs[id] = c; today().r++;
  save("srs", "days");
  return c;
}
const ivlLabel = (id, g) => { if (g === 0) return "1 min"; const c = P.srs[id] || { ivl: 0, ease: 2.5, reps: 0 }; let ivl; if (c.reps === 0) ivl = [0, 1, 1, 3][g]; else if (c.reps === 1 && c.ivl < 2) ivl = [0, 2, 3, 5][g]; else ivl = g === 1 ? Math.max(c.ivl + 1, c.ivl * 1.2) : g === 2 ? Math.max(c.ivl + 1, c.ivl * c.ease) : Math.max(c.ivl + 2, c.ivl * c.ease * 1.3); ivl = Math.min(MAX_IVL, Math.round(ivl)); return ivl + (ivl === 1 ? " day" : " days"); };

/* ================= routing ================= */
const SCREENS = [["home", "Today"], ["topics", "Topic quizzes"], ["cards", "Flashcards"], ["mock", "Timed mock"], ["written", "Written answers"], ["missed", "Missed questions"], ["english", "English paper"], ["browse", "Browse & search"], ["saved", "Progress & backup"]];
const SESSION = ["quiz", "results", "review", "reading"];
const route = () => { const h = location.hash.slice(1); return SCREENS.some(s => s[0] === h) || SESSION.includes(h) ? h : "home"; };
function go(s) { if (location.hash === "#" + s) render(); else location.hash = s; }
window.addEventListener("hashchange", () => { closeSheet(); render(); window.scrollTo(0, 0); });
let S = { run: null, res: null, cards: null, browse: { q: "", t: "" }, missedT: "" };
let tick = null;
function stopTick() { if (tick) { clearInterval(tick); tick = null; } }

let CACHED = null;
function offlineBadge() { if (CACHED === null) return ""; return CACHED > 0 ? `<span class="badge">Offline ✓</span>` : `<span class="badge warn">Not cached</span>`; }
function topBar(title, meta) {
  return `<header class="top wrap"><div class="top-in col">
    <button class="menu press" data-act="menu" aria-label="Open menu">${MENU}<span>${esc(title)}</span></button>
    <span class="meta">${meta || offlineBadge()}</span></div></header>`;
}
function render() {
  let s = route();
  if (s !== "quiz" && s !== "reading" && s !== "written") stopTick();
  if ((s === "quiz" || s === "reading") && !S.run) s = "home";
  if ((s === "results" || s === "review") && !S.res) s = "home";
  const V = { home: vHome, topics: vTopics, cards: vCards, mock: vMock, written: vWritten, missed: vMissed, english: vEnglish, browse: vBrowse, saved: vSaved, quiz: vQuiz, results: vResults, review: vResults, reading: vReading };
  $("#app").innerHTML = V[s]();
  after[s] && after[s]();
}
const after = {};

/* ================= home ================= */
function planText() {
  const d = new Date(), t = startOfDay();
  if (t < new Date(2026, 11, 14).getTime()) return `<p><b>HSK comes first until 13 Dec.</b> Here: 10 flashcards a day at most, if you have spare minutes.</p><p class="muted small">From 14 Dec: general knowledge first, then English.</p>`;
  if (t <= new Date(2026, 11, 20).getTime()) return `<p><b>General-knowledge week.</b> Daily: due flashcards, one topic quiz (20), one written answer, then clear the missed list.</p><p class="muted small">Do a 30-question mock on 17 and 20 Dec.</p>`;
  if (t <= new Date(2026, 11, 26).getTime()) return `<p><b>English week, keep GK warm.</b> Daily: one reading passage, one grammar/vocab set, due flashcards.</p><p class="muted small">Full GK mock (100 q, 90 min) on 23 Dec; English mock on 24 Dec. Light review on 26 Dec.</p>`;
  if (t === EXAM.getTime()) return `<p><b>Exam day.</b> Good luck! Glance at the missed list only.</p>`;
  return `<p>The exam was on 27 Dec. Your progress is saved here.</p>`;
}
function vHome() {
  const due = dueIds().length, nw = Math.min(newLeft(), newIds().length), miss = missedIds().length, d = today();
  const last = P.mocks.filter(m => m.kind === "gk").slice(-1)[0];
  return topBar("Type A Trainer") + `<main class="wrap col page">
    <div class="hero"><div><h1>General knowledge + English</h1><p class="muted small" style="margin:4px 0 0">MoEYS CSC Type A · exam Sun 27 Dec 2026</p></div>
      <div class="count"><b>${daysLeft()}</b><span>days left</span></div></div>
    <div class="plan">${planText()}</div>
    <div class="h">Start <span>today: ${d.a} answered · ${pct(d.c, d.a)}% right · ${d.r} cards</span></div>
    <div class="tiles">
      <button class="tile primary press" data-go="cards"><b>Flashcards</b><span>${due} due · ${nw} new</span><span class="n">${due + nw}</span></button>
      <button class="tile press" data-go="topics"><b>Topic quiz</b><span>${GK.questions.length} questions</span><span class="n">${TOPICS.length}</span></button>
      <button class="tile press" data-go="mock"><b>Timed mock</b><span>${last ? "last " + last.score + "/" + last.total : "not tried yet"}</span><span class="n">${P.mocks.length}</span></button>
      <button class="tile press" data-go="missed"><b>Missed</b><span>review list</span><span class="n" style="${miss ? "color:var(--bad)" : ""}">${miss}</span></button>
    </div>
    <div class="h">Topics <span>seen · accuracy</span></div>
    <div class="list">${TOPICS.map(t => { const s = topicStats(gkIds(t.id)); return `<button data-act="topic" data-t="${t.id}"><span class="t">${esc(t.name)}<span>${s.seen}/${s.total} seen${s.n ? " · " + s.acc + "% right" : ""}</span></span><span class="r"><span class="mini"><i style="width:${pct(s.seen, s.total)}%"></i></span></span></button>`; }).join("")}</div>
    <div class="h">Written answers <span>past papers were short essays</span></div>
    <div class="list"><button data-go="written"><span class="t">Written-answer practice<span>${WR.prompts.length} prompts · ${Object.values(P.written).filter(w => w.done).length} done · timed, with outline</span></span><span class="r">›</span></button></div>
    <div class="h">English paper</div>
    <div class="list">
      <button data-go="english"><span class="t">Grammar, vocabulary, reading<span>${EN.grammar.length + EN.vocab.length} items · ${EN.reading.length} timed passages</span></span><span class="r">›</span></button>
    </div>
    <p class="muted small" style="margin-top:22px">Every answer has a source; tap it after answering. No official syllabus exists, so this covers what Cambodian general-knowledge exams usually ask. ${P.lastBackup ? "Last backup " + new Date(P.lastBackup).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) + "." : "<b>No backup yet</b>: Menu → Back up to Files."}</p>
  </main>`;
}

/* ================= topic quizzes ================= */
let quizOpts = { n: 20, order: "smart", type: "all" };
function vTopics() {
  return topBar("Topic quizzes") + `<main class="wrap col page">
    <h1>Topic quizzes</h1><p class="lede">Answer, see why, check the source. Questions you get wrong go to the missed list.</p>
    <div class="opt-row"><span>Questions</span><div class="chips">${[10, 20, 40, 0].map(n => `<button class="chip press" data-act="qo" data-k="n" data-v="${n}" aria-pressed="${quizOpts.n === n}">${n || "All"}</button>`).join("")}</div></div>
    <div class="opt-row"><span>Order</span><div class="chips">${[["smart", "Unseen & weak first"], ["random", "Random"]].map(([k, l]) => `<button class="chip press" data-act="qo" data-k="order" data-v="${k}" aria-pressed="${quizOpts.order === k}">${l}</button>`).join("")}</div></div>
    <div class="opt-row"><span>Type</span><div class="chips">${[["all", "Mixed"], ["mc", "Multiple choice"], ["short", "Short answer"]].map(([k, l]) => `<button class="chip press" data-act="qo" data-k="type" data-v="${k}" aria-pressed="${quizOpts.type === k}">${l}</button>`).join("")}</div></div>
    <div class="list" style="margin-top:8px">
      <button data-act="topic" data-t=""><span class="t">All topics mixed<span>${GK.questions.length} questions</span></span><span class="r">Start ›</span></button>
      ${TOPICS.map(t => { const ids = gkIds(t.id), s = topicStats(ids); return `<button data-act="topic" data-t="${t.id}"><span class="t">${esc(t.name)}${t.km ? ` <span class="km" style="display:inline;color:var(--faint)">${esc(t.km)}</span>` : ""}<span>${esc(t.desc || "")} · ${ids.length} q${s.n ? " · " + s.acc + "% right" : ""}</span></span><span class="r">Start ›</span></button>`; }).join("")}
    </div>
  </main>`;
}
function pickSmart(ids, n) {
  const score = id => { const s = P.st[id]; if (!s) return 0 + Math.random(); return 1 + (s.r / (s.r + s.w || 1)) + Math.min(s.n, 5) * 0.1 + Math.random() * 0.3; };
  const sorted = ids.map(id => [score(id), id]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  return shuffle(n ? sorted.slice(0, n) : sorted);
}
function startTopic(t) {
  let ids = gkIds(t || null); if (quizOpts.type !== "all") ids = ids.filter(id => Q[id].type === quizOpts.type);
  if (!ids.length) { toast("No questions of that type here"); return; }
  const n = quizOpts.n;
  ids = quizOpts.order === "smart" ? pickSmart(ids, n) : shuffle(ids).slice(0, n || ids.length);
  startRun("quiz", t ? topicName(t) : "All topics", ids);
}
function startRun(kind, title, ids, opts = {}) {
  const items = ids.map(id => Q[id]);
  S.run = { kind, title, items, i: 0, given: items.map(() => null), checked: items.map(() => false), ok: items.map(() => null),
    order: items.map(q => q.type === "tfng" || !q.choices ? q.choices : shuffle(q.choices)), endAt: opts.mins ? Date.now() + opts.mins * 60000 : null, mins: opts.mins || null, started: Date.now(), mockKind: opts.mockKind || null, passage: opts.passage || null, view: "text" };
  go(kind === "reading" ? "reading" : "quiz");
}

/* ================= quiz + mock runner ================= */
function qTags(q) {
  const parts = [`<span class="tag">${esc(topicName(q.topic))}${q.sub ? " · " + esc(q.sub) : ""}</span>`];
  if (q.date && q.topic === "current") parts.push(`<span class="tag cur">${esc(monthYear(q.date))}</span>`);
  return parts.join("");
}
function srcLine(q) {
  if (!q.source && !q.sourceName) return q.topic && q.topic.startsWith("en-") ? `<div class="src">Original practice item.</div>` : "";
  const one = (u, n) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n || u.replace(/^https?:\/\/(www\.)?/, "").split("/")[0])}</a>` : esc(n);
  return `<div class="src">Source: ${one(q.source, q.sourceName)}${q.source2 ? " · " + one(q.source2, q.sourceName2) : ""}${q.date ? " · " + esc(q.date) : ""}</div>`;
}
function fbBlock(q, ok, given, canOverride) {
  return `<div class="fb"><div class="v ${ok ? "ok" : "no"}">${ok ? "Correct" : "Not quite"}</div>
    ${ok ? "" : `<p>Answer: <b>${esc(q.answer)}</b>${q.type === "short" && given ? ` <span class="muted">(you wrote “${esc(given)}”)</span>` : ""}</p>`}
    ${q.explain ? `<p>${esc(q.explain)}</p>` : ""}${q.km ? `<p class="km" style="font-size:18px">${esc(q.km)}</p>` : ""}
    ${q.note ? `<div class="note">${esc(q.note)}</div>` : ""}${srcLine(q)}
    ${!ok && canOverride ? `<button class="btn ghost sm press" style="margin-top:10px" data-act="override">I was right (typo / same meaning)</button>` : ""}</div>`;
}
function optsHtml(r, i, revealed) {
  const q = r.items[i], g = r.given[i];
  if (q.type === "short") {
    const cls = revealed ? (r.ok[i] ? "right" : "wrong") : "";
    return `<input class="ans ${cls}" id="ans" data-k="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer" value="${esc(g || "")}" ${revealed ? "readonly" : ""}>`;
  }
  return `<div class="opts">${r.order[i].map((c, j) => {
    let cls = "";
    if (revealed) cls = c === q.answer ? "right" : c === g ? "wrong" : "dim"; else if (c === g) cls = "sel";
    return `<button class="opt press ${cls}" data-act="pick" data-v="${esc(c)}" ${revealed ? "disabled" : ""}><span class="L">${LET[j]}</span><span>${esc(c)}</span></button>`;
  }).join("")}</div>`;
}
function vQuiz() {
  const r = S.run, i = r.i, q = r.items[i], mock = r.kind === "mock", revealed = !mock && r.checked[i];
  const answered = r.given.filter(g => g != null && g !== "").length;
  const meta = mock ? `<span class="timer" id="tmr">${fmt((r.endAt - Date.now()) / 1000)}</span>` : `${i + 1} / ${r.items.length}`;
  let bottom;
  if (mock) bottom = `<button class="btn ghost press" data-act="prev" ${i ? "" : "disabled"}>Back</button>${i < r.items.length - 1 ? `<button class="btn press" data-act="next">Next</button>` : `<button class="btn press" data-act="submit">Finish</button>`}`;
  else if (!revealed) bottom = `<button class="btn ghost press" data-act="endquiz">End</button><button class="btn press" data-act="check" ${q.type === "short" || r.given[i] ? "" : "disabled"}>${q.type === "short" ? "Check" : "Check"}</button>`;
  else bottom = `<button class="btn ghost press" data-act="endquiz">End</button><button class="btn press" data-act="next">${i < r.items.length - 1 ? "Next" : "See results"}</button>`;
  return topBar(r.title, meta) + `<main class="wrap col page">
    <div class="prog"><i style="width:${pct(mock ? answered : i + (revealed ? 1 : 0), r.items.length)}%"></i></div>
    ${mock ? `<div class="qhead"><span>Question ${i + 1} of ${r.items.length} · ${answered} answered</span><button class="chip press" data-act="grid">All questions</button></div>` : ""}
    <div>${qTags(q)}</div>
    <div class="q">${esc(q.q)}</div>
    ${optsHtml(r, i, revealed)}
    ${revealed ? fbBlock(q, r.ok[i], r.given[i], q.type === "short") : ""}
    ${mock ? `<p class="muted small" style="margin-top:18px">Mock mode: answers are shown at the end. You can go back and change them.</p>` : ""}
  </main><div class="bottom"><div class="col">${bottom}</div></div>`;
}
after.quiz = () => {
  const r = S.run, inp = $("#ans");
  if (inp && !inp.readOnly) {
    inp.addEventListener("input", () => { r.given[+inp.dataset.k] = inp.value; const b = document.querySelector('[data-act="check"]'); if (b) b.disabled = false; });
    inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); r.kind === "mock" ? act("next") : act("check"); } });
    if (matchMedia("(hover:hover)").matches) inp.focus();
  }
  if (r.kind === "mock") startTimer();
};
function startTimer() {
  stopTick();
  const upd = () => {
    const el = $("#tmr"), left = (S.run.endAt - Date.now()) / 1000;
    if (el) { el.textContent = fmt(left); el.classList.toggle("low", left < 120); }
    if (left <= 0) { stopTick(); toast("Time's up"); submitRun(); }
  };
  upd(); tick = setInterval(upd, 1000);
}
function checkCurrent() {
  const r = S.run, i = r.i, q = r.items[i];
  if (q.type === "short") { const inp = $("#ans"); r.given[i] = inp ? inp.value.trim() : r.given[i]; if (!r.given[i]) { toast("Type an answer first, or tap End"); return; } }
  r.ok[i] = isRight(q, r.given[i]); r.checked[i] = true; record(q, r.ok[i], r.given[i]); render();
}
function submitRun() {
  const r = S.run; stopTick();
  r.items.forEach((q, i) => { if (!r.checked[i]) { r.ok[i] = isRight(q, r.given[i]); r.checked[i] = true; if (r.kind !== "quiz" || r.given[i] != null) record(q, r.ok[i], r.given[i]); } });
  const done = r.items.map((q, i) => i).filter(i => r.kind !== "quiz" || r.given[i] != null);
  const score = done.filter(i => r.ok[i]).length, secs = Math.round((Date.now() - r.started) / 1000);
  const byTopic = {}; done.forEach(i => { const t = r.items[i].topic; byTopic[t] = byTopic[t] || [0, 0]; byTopic[t][1]++; if (r.ok[i]) byTopic[t][0]++; });
  if (r.kind !== "quiz") { P.mocks.push({ at: Date.now(), kind: r.mockKind || r.kind, title: r.title, score, total: done.length, secs, byTopic, passage: r.passage }); save("mocks"); }
  S.res = { title: r.title, kind: r.kind, score, total: done.length, secs, byTopic, rows: done.map(i => ({ q: r.items[i], given: r.given[i], ok: r.ok[i] })), passage: r.passage };
  S.run = null; go("results");
}
function vResults() {
  const R = S.res, wrong = R.rows.filter(x => !x.ok);
  const topics = Object.entries(R.byTopic);
  return topBar("Results") + `<main class="wrap col page">
    <div class="score">${R.score}<span class="muted" style="font-size:28px"> / ${R.total}</span></div>
    <p class="lede">${esc(R.title)} · ${pct(R.score, R.total)}% · ${fmt(R.secs)} min</p>
    ${topics.length > 1 ? `<div class="h">By topic</div><div class="list">${topics.map(([t, [a, b]]) => `<div class="li"><span class="t">${esc(topicName(t))}</span><span class="r">${a}/${b} <span class="mini"><i style="width:${pct(a, b)}%;background:${pct(a, b) >= 70 ? "var(--good)" : "var(--bad)"}"></i></span></span></div>`).join("")}</div>` : ""}
    <div class="row" style="margin:20px 0 4px">${wrong.length ? `<button class="btn press" data-act="redo">Practise the ${wrong.length} wrong</button>` : ""}<button class="btn ghost press" data-go="home">Home</button></div>
    <div class="h">${wrong.length ? "Review: wrong answers" : "All correct"} <span>${R.rows.length - wrong.length} right</span></div>
    ${R.rows.map(x => x.ok ? "" : `<div class="rev"><div class="qq">${esc(x.q.q)}</div>
      <div class="a"><span class="y">${x.given ? "You: " + esc(x.given) : "No answer"}</span> · <span class="c">Answer: ${esc(x.q.answer)}</span></div>
      ${x.q.explain ? `<div class="muted small" style="margin-top:4px">${esc(x.q.explain)}</div>` : ""}${x.q.note ? `<div class="note">${esc(x.q.note)}</div>` : ""}${srcLine(x.q)}</div>`).join("")}
  </main>`;
}

/* ================= mock ================= */
const MOCKS = [
  { k: "gk30", t: "Short GK mock", n: 30, mins: 20, kind: "gk" },
  { k: "gk60", t: "Medium GK mock", n: 60, mins: 45, kind: "gk" },
  { k: "gk100", t: "Full GK mock", n: 100, mins: 90, kind: "gk", d: "Same length as the real paper (1h30)" },
  { k: "en40", t: "English grammar + vocab mock", n: 40, mins: 30, kind: "en" },
];
function buildMock(m) {
  if (m.kind === "en") { const g = shuffle(EN.grammar.map(q => q.id)).slice(0, Math.round(m.n / 2)), v = shuffle(EN.vocab.map(q => q.id)).slice(0, m.n - Math.round(m.n / 2)); return shuffle(g.concat(v)); }
  const per = {}; TOPICS.forEach(t => { per[t.id] = shuffle(gkIds(t.id)); });
  const total = GK.questions.length, out = [];
  TOPICS.forEach(t => { const k = Math.round(m.n * per[t.id].length / total); out.push(...per[t.id].splice(0, k)); });
  const rest = shuffle(Object.values(per).flat()); while (out.length < m.n && rest.length) out.push(rest.pop());
  return shuffle(out.slice(0, m.n));
}
function vMock() {
  const hist = P.mocks.slice().reverse().slice(0, 12);
  return topBar("Timed mock") + `<main class="wrap col page">
    <h1>Timed mock</h1><p class="lede">Mixed topics, timer running, answers at the end. Real exam: 1h30 per paper; the format isn't published, so this practises speed and recall.</p>
    <div class="list">${MOCKS.map(m => `<button data-act="mock" data-k="${m.k}"><span class="t">${m.t}<span>${m.n} questions · ${m.mins} min${m.d ? " · " + m.d : ""}</span></span><span class="r">Start ›</span></button>`).join("")}
      <button data-go="english"><span class="t">Timed reading passage<span>12 min each, IELTS style</span></span><span class="r">›</span></button></div>
    <div class="h">History <span>${P.mocks.length} done</span></div>
    ${hist.length ? `<div class="list">${hist.map(h => `<div class="li"><span class="t">${esc(h.title)}<span>${new Date(h.at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} · ${fmt(h.secs)} min</span></span><span class="r"><b>${h.score}/${h.total}</b> · ${pct(h.score, h.total)}%</span></div>`).join("")}</div>` : `<p class="muted">No mocks yet.</p>`}
  </main>`;
}
function gridSheet() {
  const r = S.run;
  openSheet(`<h2>All questions</h2><p class="muted small" style="margin:0 0 10px">Tap one to jump to it.</p><div class="dots">${r.items.map((q, i) => `<button class="dot ${r.given[i] != null && r.given[i] !== "" ? "done" : ""} ${i === r.i ? "here" : ""}" data-act="jump" data-i="${i}">${i + 1}</button>`).join("")}</div>
    <button class="btn block press" data-act="submit">Finish and mark (${r.given.filter(g => g != null && g !== "").length}/${r.items.length} answered)</button>`);
}

/* ================= flashcards ================= */
let deck = "";
function vCards() {
  const c = S.cards;
  if (!c || !c.queue.length) {
    const due = dueIds(deck).length, nw = Math.min(newLeft(), newIds(deck).length);
    const decks = [{ id: "", name: "All topics" }].concat(TOPICS).concat(P.set.enCards ? [{ id: "en-vocab", name: "English vocabulary" }] : []);
    return topBar("Flashcards") + `<main class="wrap col page">
      <h1>Flashcards</h1><p class="lede">Spaced repetition: think of the answer, flip, then say how well you knew it. Cards you know come back later; cards you miss come back soon.</p>
      ${c && c.done ? `<div class="plan" style="margin-bottom:16px"><b>Session done: ${c.done} cards.</b> <span class="muted">${c.again} needed another look.</span></div>` : ""}
      <button class="btn block press" data-act="cardgo" ${due + nw ? "" : "disabled"}>Study ${due + nw} cards (${due} due, ${nw} new)</button>
      <p class="muted small">New cards per day: ${P.set.newPerDay} (${today().nw} used today) · change in Progress & backup.</p>
      <div class="h">Deck</div>
      <div class="list">${decks.map(t => { const d = dueIds(t.id).length, n = newIds(t.id).length; return `<button data-act="deck" data-t="${t.id}"><span class="t">${esc(t.name)}<span>${d} due · ${n} not started</span></span><span class="r">${deck === t.id ? "✓ selected" : ""}</span></button>`; }).join("")}</div>
    </main>`;
  }
  const q = Q[c.queue[0]], showChoices = q.choices && /which of (these|the following)|which one/i.test(q.q);
  return topBar("Flashcards", `${c.queue.length} left`) + `<main class="wrap col page">
    <div>${qTags(q)}</div>
    <button class="card press" data-act="flip" ${c.shown ? "disabled style=\"opacity:1\"" : ""}>
      <div class="front">${esc(q.q)}</div>
      ${showChoices ? `<div class="hint">Options: ${q.choices.map(esc).join(" · ")}</div>` : ""}
      ${c.shown ? `<div class="back"><div class="a">${esc(q.answer)}</div>${q.km ? `<div class="km" style="font-size:18px;margin-top:4px">${esc(q.km)}</div>` : ""}${q.explain ? `<p style="margin:8px 0 0">${esc(q.explain)}</p>` : ""}${q.note ? `<div class="note">${esc(q.note)}</div>` : ""}${srcLine(q)}</div>` : `<div class="hint">Tap to show the answer</div>`}
    </button>
    ${c.shown ? `<div class="grades">${[["again", "Again", 0], ["", "Hard", 1], ["good", "Good", 2], ["", "Easy", 3]].map(([cl, l, g]) => `<button class="grade ${cl} press" data-act="grade" data-g="${g}">${l}<span>${ivlLabel(q.id, g)}</span></button>`).join("")}</div>` : `<button class="btn block press" data-act="flip">Show answer</button>`}
    <p class="muted small" style="margin-top:16px;text-align:center"><button class="quiet" data-act="cardend" style="color:var(--muted);text-decoration:underline">End session</button></p>
  </main>`;
}
function startCards() {
  const due = dueIds(deck), nw = shuffle(newIds(deck)).slice(0, newLeft());
  const queue = due.concat(nw); if (!queue.length) { toast("Nothing due. Come back later or start a topic quiz."); return; }
  S.cards = { queue, shown: false, done: 0, again: 0 }; render(); window.scrollTo(0, 0);
}
function gradeCard(g) {
  const c = S.cards, id = c.queue.shift(), q = Q[id];
  schedule(id, g); record(q, g > 0, g > 0 ? q.answer : "(flashcard: again)");
  c.done++; if (g === 0) { c.again++; c.queue.splice(Math.min(c.queue.length, 4), 0, id); }
  c.shown = false; render(); window.scrollTo(0, 0);
}

/* ================= missed ================= */
function vMissed() {
  let ids = missedIds(); const all = ids.length;
  if (S.missedT) ids = ids.filter(id => Q[id].topic === S.missedT);
  const tset = [...new Set(missedIds().map(id => Q[id].topic))];
  return topBar("Missed questions") + `<main class="wrap col page">
    <h1>Missed questions</h1><p class="lede">Everything you've got wrong. A question leaves this list after you get it right twice in a row.</p>
    ${all ? `<button class="btn block press" data-act="missgo">Practise ${ids.length} missed</button>
      <div class="chips" style="margin:14px 0 4px"><button class="chip press" data-act="mt" data-t="" aria-pressed="${!S.missedT}">All ${all}</button>${tset.map(t => `<button class="chip press" data-act="mt" data-t="${t}" aria-pressed="${S.missedT === t}">${esc(topicName(t))}</button>`).join("")}</div>
      ${ids.map(id => { const q = Q[id], s = P.st[id]; return `<div class="rev"><div style="display:flex;justify-content:space-between;gap:10px"><div class="qq">${esc(q.q)}</div><button class="quiet" data-act="unmiss" data-id="${id}" aria-label="Remove from list" style="color:var(--faint);font-size:20px;line-height:1">×</button></div>
        <div class="a"><span class="c">${esc(q.answer)}</span>${s.given ? ` · <span class="y">you: ${esc(s.given)}</span>` : ""}</div>${q.explain ? `<div class="muted small" style="margin-top:4px">${esc(q.explain)}</div>` : ""}<div class="src">${esc(topicName(q.topic))} · wrong ${s.w}× · right ${s.r}×</div></div>`; }).join("")}`
      : `<p class="muted">Nothing here yet. Wrong answers from quizzes, mocks and flashcards land here.</p>`}
  </main>`;
}

/* ================= English ================= */
function vEnglish() {
  const subs = k => [...new Set(EN[k].map(q => q.sub))];
  const best = id => { const m = P.mocks.filter(x => x.passage === id); return m.length ? Math.max(...m.map(x => x.score)) + "/" + m[0].total : ""; };
  const gs = topicStats(EN.grammar.map(q => q.id)), vs = topicStats(EN.vocab.map(q => q.id));
  return topBar("English paper") + `<main class="wrap col page">
    <h1>English paper</h1><p class="lede">1h30 on exam day; format not published. Practice at about IELTS 6 (B2): grammar, academic vocabulary, timed reading.</p>
    <div class="h">Reading · timed <span>12 min each</span></div>
    <div class="list">${EN.reading.map(p => `<button data-act="read" data-id="${p.id}"><span class="t">${esc(p.title)}<span>${p.questions.length} questions · ${p.text.join(" ").split(/\s+/).length} words · ${p.minutes} min</span></span><span class="r">${best(p.id) ? "best " + best(p.id) : "Start ›"}</span></button>`).join("")}</div>
    <div class="h">Grammar <span>${gs.seen}/${gs.total} seen${gs.n ? " · " + gs.acc + "%" : ""}</span></div>
    <div class="list"><button data-act="en" data-k="grammar" data-s=""><span class="t">All grammar, mixed<span>${EN.grammar.length} items</span></span><span class="r">Start ›</span></button></div>
    <div class="chips" style="margin-top:10px">${subs("grammar").map(s => `<button class="chip press" data-act="en" data-k="grammar" data-s="${esc(s)}">${esc(s)}</button>`).join("")}</div>
    <div class="h">Vocabulary <span>${vs.seen}/${vs.total} seen${vs.n ? " · " + vs.acc + "%" : ""}</span></div>
    <div class="list"><button data-act="en" data-k="vocab" data-s=""><span class="t">All vocabulary, mixed<span>${EN.vocab.length} items</span></span><span class="r">Start ›</span></button></div>
    <div class="chips" style="margin-top:10px">${subs("vocab").map(s => `<button class="chip press" data-act="en" data-k="vocab" data-s="${esc(s)}">${esc(s)}</button>`).join("")}</div>
    <div class="h">Timed</div>
    <div class="list"><button data-act="mock" data-k="en40"><span class="t">Grammar + vocab mock<span>40 questions · 30 min</span></span><span class="r">Start ›</span></button></div>
    <p class="muted small" style="margin-top:18px">${esc(EN.about)}</p>
  </main>`;
}
function vReading() {
  const r = S.run, p = EN.reading.find(x => x.id === r.passage), done = r.checked.every(Boolean);
  const qs = r.items.map((q, i) => {
    const g = r.given[i];
    const body = q.type === "short"
      ? `<input class="ans ${done ? (r.ok[i] ? "right" : "wrong") : ""}" data-rk="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer" value="${esc(g || "")}" ${done ? "readonly" : ""}>`
      : `<div class="opts">${r.order[i].map((c, j) => { let cls = done ? (c === q.answer ? "right" : c === g ? "wrong" : "dim") : c === g ? "sel" : ""; return `<button class="opt press ${cls}" data-act="rpick" data-k="${i}" data-v="${esc(c)}" ${done ? "disabled" : ""}><span class="L">${LET[j]}</span><span>${esc(c)}</span></button>`; }).join("")}</div>`;
    return `<div class="rq"><div class="qq">${i + 1}. ${q.type === "tfng" ? "True, false or not given? " : ""}${esc(q.q)}</div>${body}${done ? `<div class="fb" style="margin-top:10px"><div class="v ${r.ok[i] ? "ok" : "no"}">${r.ok[i] ? "Correct" : "Answer: " + esc(q.answer)}</div><p class="small">${esc(q.explain || "")}</p></div>` : ""}</div>`;
  }).join("");
  const score = done ? r.ok.filter(Boolean).length : 0;
  return topBar(p.title, done ? `${score}/${r.items.length}` : `<span class="timer" id="tmr">${fmt((r.endAt - Date.now()) / 1000)}</span>`) + `<main class="wrap col page">
    <div class="seg"><button data-act="view" data-v="text" aria-pressed="${r.view === "text"}">Passage</button><button data-act="view" data-v="q" aria-pressed="${r.view === "q"}">Questions (${r.given.filter(g => g != null && g !== "").length}/${r.items.length})</button></div>
    ${r.view === "text" ? `<h1 style="margin-top:6px">${esc(p.title)}</h1><div class="passage">${p.text.map((t, k) => `<p><span class="pn">${k + 1}</span>${esc(t)}</p>`).join("")}</div>
      <button class="btn block press" data-act="view" data-v="q">Go to questions</button>`
      : `${done ? `<div class="plan"><b>${score} / ${r.items.length}</b> in ${fmt(r.secs)} min. Wrong ones were added to the missed list.</div>` : ""}${qs}
      ${done ? `<div class="row" style="margin-top:18px"><button class="btn press" data-go="english">Back to English</button></div>` : `<button class="btn block press" style="margin-top:18px" data-act="rsubmit">Finish and mark</button>`}`}
  </main>`;
}
after.reading = () => {
  const r = S.run; if (!r) return;
  document.querySelectorAll("[data-rk]").forEach(inp => inp.addEventListener("input", () => { r.given[+inp.dataset.rk] = inp.value; }));
  if (!r.checked.every(Boolean)) {
    stopTick();
    const upd = () => { const el = $("#tmr"), left = (r.endAt - Date.now()) / 1000; if (el) { el.textContent = fmt(left); el.classList.toggle("low", left < 120); } if (left <= 0) { stopTick(); toast("Time's up"); markReading(); } };
    upd(); tick = setInterval(upd, 1000);
  }
};
function markReading() {
  const r = S.run; stopTick();
  r.items.forEach((q, i) => { r.ok[i] = isRight(q, r.given[i]); r.checked[i] = true; record(q, r.ok[i], r.given[i]); });
  r.secs = Math.round((Date.now() - r.started) / 1000);
  const p = EN.reading.find(x => x.id === r.passage);
  P.mocks.push({ at: Date.now(), kind: "reading", title: "Reading: " + p.title, score: r.ok.filter(Boolean).length, total: r.items.length, secs: r.secs, passage: r.passage }); save("mocks");
  r.view = "q"; render(); window.scrollTo(0, 0);
}

/* ================= written answers ================= */
function vWritten() {
  const id = S.wr, w = id && WR.prompts.find(x => x.id === id);
  if (!w) return topBar("Written answers") + `<main class="wrap col page">
    <h1>Written answers</h1><p class="lede">${esc(WR.about)}</p>
    <div class="list">${WR.prompts.map(x => { const a = P.written[x.id] || {}; return `<button data-act="wr" data-id="${x.id}"><span class="t">${esc(x.title)}<span>${esc(x.prompt)}</span></span><span class="r">${a.done ? "✓ " + a.ticks + "/" + x.points.length : x.minutes + " min"}</span></button>`; }).join("")}</div>
  </main>`;
  const a = P.written[id] || {}, open = S.wrOpen, ticks = a.tickList || [];
  const running = S.wrEnd && S.wrEnd > Date.now();
  return topBar(w.title, running ? `<span class="timer" id="tmr">${fmt((S.wrEnd - Date.now()) / 1000)}</span>` : "") + `<main class="wrap col page">
    <h1>${esc(w.title)}</h1>
    <p class="q" style="margin:8px 0 10px">${esc(w.prompt)}</p>
    <p class="muted small" style="margin:0 0 12px">Cover: ${w.parts.map(esc).join(" → ")}</p>
    ${running ? "" : `<button class="btn ghost sm press" data-act="wrtimer">Start ${w.minutes}-min timer</button>`}
    <textarea id="wrtext" class="ans" style="height:auto;min-height:38vh;padding:12px 14px;line-height:1.6;margin-top:12px;resize:vertical" placeholder="Write your answer here (saved on this device as you type). Or write on paper and use this as a timer.">${esc(a.draft || "")}</textarea>
    <p class="muted small" id="wrcount">${(a.draft || "").trim().split(/\s+/).filter(Boolean).length} words</p>
    ${open ? `<div class="h">Outline: tick what you covered</div>
      <div class="list">${w.points.map((pt, k) => `<button data-act="wrtick" data-k="${k}"><span class="t" style="font-weight:400">${esc(pt)}</span><span class="r" style="font-size:20px;color:${ticks[k] ? "var(--good)" : "var(--faint)"}">${ticks[k] ? "✓" : "○"}</span></button>`).join("")}</div>
      ${w.facts.length ? `<div class="h">Facts to use (sourced)</div>${w.facts.filter(f => Q[f]).map(f => { const q = Q[f]; return `<div class="item"><div class="qq">${esc(q.q)}</div><div class="aa">${esc(q.answer)}</div>${srcLine(q)}</div>`; }).join("")}` : ""}
      <div class="row" style="margin-top:18px"><button class="btn press" data-act="wrdone">Save: ${ticks.filter(Boolean).length}/${w.points.length} covered</button><button class="btn ghost press" data-act="wrback">All prompts</button></div>`
      : `<button class="btn block press" style="margin-top:12px" data-act="wropen">I'm done: show the outline</button>`}
  </main>`;
}
after.written = () => {
  const ta = $("#wrtext"); if (!ta) return; const id = S.wr;
  ta.addEventListener("input", () => { const a = P.written[id] || (P.written[id] = {}); a.draft = ta.value; $("#wrcount").textContent = ta.value.trim().split(/\s+/).filter(Boolean).length + " words"; save("written"); });
  if (S.wrEnd && S.wrEnd > Date.now()) {
    stopTick();
    const upd = () => { const el = $("#tmr"), left = (S.wrEnd - Date.now()) / 1000; if (el) { el.textContent = fmt(left); el.classList.toggle("low", left < 60); } if (left <= 0) { stopTick(); S.wrEnd = null; toast("Time's up. Finish your sentence, then check the outline."); } };
    upd(); tick = setInterval(upd, 1000);
  }
};

/* ================= browse ================= */
function vBrowse() {
  const b = S.browse, nq = norm(b.q);
  const list = GK.questions.filter(q => (!b.t || q.topic === b.t) && (!nq || norm(q.q + " " + q.answer + " " + (q.explain || "") + " " + (q.km || "")).includes(nq)));
  return topBar("Browse & search") + `<main class="wrap col page">
    <h1>Browse & search</h1><p class="lede">Read the whole bank like notes. Search any word.</p>
    <input class="search" id="bq" type="search" placeholder="Search, e.g. Preah Vihear, 1953, Rumduol" value="${esc(b.q)}">
    <div class="chips" style="margin-bottom:6px"><button class="chip press" data-act="bt" data-t="" aria-pressed="${!b.t}">All</button>${TOPICS.map(t => `<button class="chip press" data-act="bt" data-t="${t.id}" aria-pressed="${b.t === t.id}">${esc(t.name)}</button>`).join("")}</div>
    <p class="muted small">${list.length} questions</p>
    <div id="blist">${browseList(list)}</div>
  </main>`;
}
function browseList(list) {
  return list.slice(0, 400).map(q => `<div class="item"><div class="qq">${esc(q.q)}</div><div class="aa">${esc(q.answer)}${q.km ? ` <span class="km" style="font-weight:400">${esc(q.km)}</span>` : ""}</div>${q.explain ? `<div class="ee">${esc(q.explain)}</div>` : ""}${q.note ? `<div class="note">${esc(q.note)}</div>` : ""}${srcLine(q)}</div>`).join("");
}
after.browse = () => {
  const inp = $("#bq"); let t;
  inp.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { S.browse.q = inp.value; const nq = norm(inp.value), b = S.browse; const list = GK.questions.filter(q => (!b.t || q.topic === b.t) && (!nq || norm(q.q + " " + q.answer + " " + (q.explain || "") + " " + (q.km || "")).includes(nq))); $("#blist").innerHTML = browseList(list); inp.parentElement.querySelector("p.muted.small").textContent = list.length + " questions"; }, 150); });
};

/* ================= progress, backup, setup ================= */
function vSaved() {
  const ids = Object.keys(P.st), tot = ids.reduce((a, id) => a + P.st[id].r + P.st[id].w, 0), right = ids.reduce((a, id) => a + P.st[id].r, 0);
  const days = Object.entries(P.days).sort().slice(-14);
  const installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  return topBar("Progress & backup") + `<main class="wrap col page">
    <h1>Progress & backup</h1><p class="lede">Saved on this device only. Back up to Files now and then, in case Safari clears website data.</p>
    <div class="tiles"><div class="tile"><b>${ids.length}</b><span>questions seen</span></div><div class="tile"><b>${pct(right, tot)}%</b><span>answers right</span></div><div class="tile"><b>${Object.keys(P.srs).length}</b><span>cards started</span></div><div class="tile"><b>${missedIds().length}</b><span>on missed list</span></div></div>
    ${days.length ? `<div class="h">Last 14 days</div><div class="list">${days.reverse().map(([k, d]) => `<div class="li"><span class="t">${new Date(k + "T00:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}</span><span class="r">${d.a} answered · ${pct(d.c, d.a)}% · ${d.r} cards</span></div>`).join("")}</div>` : ""}
    <div class="h">Backup</div>
    <div class="row"><button class="btn press" data-act="backup">Back up to Files</button><label class="btn ghost press" style="cursor:pointer">Restore backup<input type="file" id="importf" accept="application/json,.json" hidden></label></div>
    <p class="muted small">${P.lastBackup ? "Last backup: " + new Date(P.lastBackup).toLocaleString("en-GB") : "No backup yet."}</p>
    <div class="chips"><button class="chip press" data-act="copymissed">Copy missed list (for Claude)</button><button class="chip press" data-act="reset">Reset all progress…</button></div>
    <div class="h">Settings</div>
    <div class="opt-row"><span>New flashcards per day</span><div class="chips">${[10, 25, 40, 60].map(n => `<button class="chip press" data-act="npd" data-v="${n}" aria-pressed="${P.set.newPerDay === n}">${n}</button>`).join("")}</div></div>
    <div class="opt-row"><span>Add English vocab to flashcards</span><div class="chips"><button class="chip press" data-act="encards" aria-pressed="${!!P.set.enCards}">${P.set.enCards ? "On" : "Off"}</button></div></div>
    <div class="opt-row"><span>Appearance</span><div class="chips">${[["auto", "Auto"], ["light", "Light"], ["dark", "Dark"]].map(([k, l]) => `<button class="chip press" aria-pressed="${themeNow() === k}" data-act="theme" data-t="${k}">${l}</button>`).join("")}</div></div>
    <div class="h">Offline status</div>
    <div class="status"><div><span>Offline cache</span><span id="st-cache" class="muted">checking…</span></div><div><span>Storage kept by Safari</span><span id="st-persist" class="muted">checking…</span></div><div><span>On Home Screen</span><span class="${installed ? "ok" : "no"}">${installed ? "yes" : "not yet: Share → Add to Home Screen"}</span></div><div><span>Question bank</span><span class="muted">${GK.questions.length} GK · ${EN.grammar.length + EN.vocab.length + EN.reading.reduce((a, p) => a + p.questions.length, 0)} English · updated ${esc(GK.updated || "")}</span></div><div><span>Version</span><span id="st-ver" class="muted">…</span></div><div><span>Network</span><span>${navigator.onLine ? "online" : "offline"}</span></div></div>
    <div class="chips" style="margin-top:12px"><button class="chip press" data-act="persist">Ask Safari to keep data</button><button class="chip press" data-act="checkupdate">Check for update</button></div>
  </main>`;
}
after.saved = async () => {
  const f = $("#importf"); if (f) f.onchange = () => f.files[0] && doImport(f.files[0]);
  try { const n = await cachedCount(); $("#st-cache").textContent = n ? `ready ✓ ${n} files` : "not cached yet"; $("#st-cache").className = n ? "ok" : "no"; } catch (e) { }
  try { const p = navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted() : false; $("#st-persist").textContent = p ? "yes ✓" : "not yet"; $("#st-persist").className = p ? "ok" : "no"; } catch (e) { }
  try { const ks = await caches.keys(); const k = ks.find(x => x.startsWith("typea-")); $("#st-ver").textContent = k ? k.replace("typea-", "") : "not cached"; } catch (e) { }
};
async function cachedCount() { try { const ks = await caches.keys(); const k = ks.find(x => x.startsWith("typea-")); if (!k) return 0; return (await (await caches.open(k)).keys()).length; } catch (e) { return 0; } }
async function shareFile(file) {
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: file.name }); return true; } catch (e) { if (e && e.name === "AbortError") return false; }
  }
  const url = URL.createObjectURL(file), a = document.createElement("a"); a.href = url; a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000); return true;
}
async function doBackup() {
  await flush();
  const data = { app: "type-a-trainer", version: 1, createdAt: new Date().toISOString(), st: P.st, srs: P.srs, days: P.days, mocks: P.mocks, set: P.set, written: P.written };
  const f = new File([JSON.stringify(data)], `type-a-backup-${dayKey()}.json`, { type: "application/json" });
  if (await shareFile(f)) { P.lastBackup = Date.now(); save("lastBackup"); toast("Backup ready. Choose “Save to Files”."); render(); }
}
async function doImport(file) {
  try {
    const d = JSON.parse(await file.text()); if (d.app !== "type-a-trainer") throw new Error("not a backup");
    ["st", "srs", "days", "mocks", "set", "written"].forEach(k => { if (d[k]) P[k] = d[k]; }); save("st", "srs", "days", "mocks", "set", "written"); await flush();
    toast(`Restored: ${Object.keys(P.st).length} questions, ${Object.keys(P.srs).length} cards`); render();
  } catch (e) { toast("That file isn't a Type A Trainer backup"); }
}
function missedText() {
  const ids = missedIds();
  return [`Type A Trainer · missed list · ${new Date().toLocaleString("en-GB")} · ${ids.length} questions`, ""].concat(ids.map((id, i) => { const q = Q[id], s = P.st[id]; return `${i + 1}. [${topicName(q.topic)}] ${q.q}\n   Answer: ${q.answer} | Mine: ${s.given || "-"} | wrong ${s.w}x`; })).join("\n");
}

/* ================= theme ================= */
function themeNow() { try { return localStorage.getItem("theme") || "auto"; } catch (e) { return "auto"; } }
function setTheme(t) { try { localStorage.setItem("theme", t); } catch (e) { } if (t === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", t); }
function toggleTheme() { const dark = document.documentElement.getAttribute("data-theme") === "dark" || (!document.documentElement.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches); setTheme(dark ? "light" : "dark"); render(); }

/* ================= menu ================= */
function menuSheet() {
  const inRun = S.run && (route() === "quiz" || route() === "reading");
  openSheet(`<h2>Go to</h2>${inRun ? `<p class="muted small" style="margin:0">Leaving ends this ${S.run.kind === "quiz" ? "quiz" : "timed session"} (answers so far are kept for practice quizzes).</p>` : ""}<div class="list" style="margin-top:6px">${SCREENS.map(([k, l]) => `<button data-go="${k}"><span class="t">${l}</span><span class="r">${k === route() ? "here" : ""}</span></button>`).join("")}</div>
    <div class="chips" style="margin-top:16px"><button class="chip press" data-act="backup">⤓ Back up to Files</button><button class="chip press" data-act="themetoggle">◐ Light / Dark</button></div>
    <p class="muted small" style="margin:14px 0 0">Version <span id="menuver">…</span></p>`);
  caches.keys().then(ks => { const k = ks.find(x => x.startsWith("typea-")); const el = $("#menuver"); if (el) el.textContent = k ? k.replace("typea-", "") : "not cached"; }).catch(() => { });
}

/* ================= events ================= */
function act(a, d = {}) {
  const r = S.run;
  switch (a) {
    case "menu": menuSheet(); break;
    case "topic": startTopic(d.t); break;
    case "qo": quizOpts[d.k] = d.k === "n" ? +d.v : d.v; render(); break;
    case "pick": if (!r) break; r.given[r.i] = d.v; if (r.kind === "mock") render(); else { r.ok[r.i] = isRight(r.items[r.i], d.v); r.checked[r.i] = true; record(r.items[r.i], r.ok[r.i], d.v); render(); } break;
    case "check": checkCurrent(); break;
    case "override": overrideRight(r.items[r.i]); r.ok[r.i] = true; render(); toast("Counted as right"); break;
    case "next":
      if (!r) break;
      if (r.kind === "mock") { const inp = $("#ans"); if (inp) r.given[r.i] = inp.value.trim(); if (r.i < r.items.length - 1) { r.i++; render(); window.scrollTo(0, 0); } break; }
      if (r.i < r.items.length - 1) { r.i++; render(); window.scrollTo(0, 0); } else submitRun(); break;
    case "prev": if (r && r.i > 0) { const inp = $("#ans"); if (inp) r.given[r.i] = inp.value.trim(); r.i--; render(); window.scrollTo(0, 0); } break;
    case "grid": { const inp = $("#ans"); if (inp) r.given[r.i] = inp.value.trim(); gridSheet(); } break;
    case "jump": closeSheet(); r.i = +d.i; render(); window.scrollTo(0, 0); break;
    case "submit": {
      closeSheet(); const inp = $("#ans"); if (inp) r.given[r.i] = inp.value.trim();
      const un = r.given.filter(g => g == null || g === "").length;
      if (un && !confirm(`${un} unanswered. Finish anyway?`)) break;
      submitRun(); } break;
    case "endquiz": if (r.checked.some(Boolean)) submitRun(); else { S.run = null; go("topics"); } break;
    case "redo": { const ids = S.res.rows.filter(x => !x.ok).map(x => x.q.id); if (S.res.kind === "reading") { go("missed"); break; } startRun("quiz", "Retry: " + S.res.title, shuffle(ids)); } break;
    case "mock": { const m = MOCKS.find(x => x.k === d.k); startRun("mock", m.t, buildMock(m), { mins: m.mins, mockKind: m.kind }); } break;
    case "deck": deck = d.t; render(); break;
    case "cardgo": startCards(); break;
    case "flip": if (S.cards) { S.cards.shown = true; render(); } break;
    case "grade": gradeCard(+d.g); break;
    case "cardend": S.cards = S.cards ? { queue: [], done: S.cards.done, again: S.cards.again } : null; render(); break;
    case "missgo": { let ids = missedIds(); if (S.missedT) ids = ids.filter(id => Q[id].topic === S.missedT); startRun("quiz", "Missed questions", shuffle(ids)); } break;
    case "mt": S.missedT = d.t; render(); break;
    case "unmiss": if (P.st[d.id]) { P.st[d.id].missed = false; save("st"); render(); } break;
    case "en": { let ids = EN[d.k].filter(q => !d.s || q.sub === d.s).map(q => q.id); startRun("quiz", (d.k === "grammar" ? "Grammar" : "Vocabulary") + (d.s ? ": " + d.s : ""), d.s ? shuffle(ids) : pickSmart(ids, 20)); } break;
    case "read": { const p = EN.reading.find(x => x.id === d.id); startRun("reading", p.title, p.questions.map(q => q.id), { mins: p.minutes, passage: p.id }); } break;
    case "view": r.view = d.v; render(); window.scrollTo(0, 0); break;
    case "rpick": r.given[+d.k] = d.v; { const y = window.scrollY; render(); window.scrollTo(0, y); } break;
    case "rsubmit": { const un = r.given.filter(g => g == null || g === "").length; if (un && !confirm(`${un} unanswered. Finish anyway?`)) break; markReading(); } break;
    case "bt": S.browse.t = d.t; render(); break;
    case "wr": S.wr = d.id; S.wrOpen = false; S.wrEnd = null; render(); window.scrollTo(0, 0); break;
    case "wrtimer": { const w = WR.prompts.find(x => x.id === S.wr); S.wrEnd = Date.now() + w.minutes * 60000; render(); } break;
    case "wropen": S.wrOpen = true; stopTick(); S.wrEnd = null; render(); break;
    case "wrtick": { const a = P.written[S.wr] || (P.written[S.wr] = {}); a.tickList = a.tickList || []; a.tickList[+d.k] = !a.tickList[+d.k]; save("written"); const y = window.scrollY; render(); window.scrollTo(0, y); } break;
    case "wrdone": { const a = P.written[S.wr] || (P.written[S.wr] = {}); a.done = true; a.at = Date.now(); a.ticks = (a.tickList || []).filter(Boolean).length; save("written"); S.wr = null; toast("Saved"); render(); window.scrollTo(0, 0); } break;
    case "wrback": S.wr = null; render(); window.scrollTo(0, 0); break;
    case "backup": closeSheet(); doBackup(); break;
    case "copymissed": { const t = missedText(); navigator.clipboard ? navigator.clipboard.writeText(t).then(() => toast("Copied " + missedIds().length + " missed questions"), () => openSheet(`<h2>Missed list</h2><pre class="sum">${esc(t)}</pre>`)) : openSheet(`<h2>Missed list</h2><pre class="sum">${esc(t)}</pre>`); } break;
    case "reset": if (confirm("Delete all progress on this device? Back up first if unsure.") && confirm("Really delete everything?")) { DB.clear().then(() => location.reload()); } break;
    case "npd": P.set.newPerDay = +d.v; save("set"); render(); break;
    case "encards": P.set.enCards = !P.set.enCards; save("set"); render(); break;
    case "theme": setTheme(d.t); render(); break;
    case "themetoggle": toggleTheme(); break;
    case "persist": navigator.storage && navigator.storage.persist ? navigator.storage.persist().then(p => { toast(p ? "Safari will keep your data" : "Safari said no. Add to Home Screen, then try again."); render(); }) : toast("Not supported here"); break;
    case "checkupdate": navigator.serviceWorker && navigator.serviceWorker.getRegistration().then(reg => { if (!navigator.onLine) { toast("You're offline. Updates need internet."); return; } return reg.update().then(() => toast(reg.installing || reg.waiting ? "Downloading the update…" : "You have the latest version")); }).catch(() => toast("Couldn't check for updates")); break;
  }
}
document.addEventListener("click", e => {
  const el = e.target.closest("[data-act],[data-go]"); if (!el || el.disabled) return;
  if (el.dataset.go) { closeSheet(); if (route() === "quiz" && S.run && S.run.kind === "mock" && el.dataset.go !== "quiz" && !confirm("Leave the mock? It won't be marked.")) return; go(el.dataset.go); return; }
  act(el.dataset.act, el.dataset);
});
$("#scrim").addEventListener("click", closeSheet);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeSheet(); return; }
  if (e.target.tagName === "INPUT") return;
  const s = route();
  if (s === "quiz" && S.run) { const r = S.run; if (/^[1-6]$/.test(e.key) && r.order[r.i] && !(r.kind === "quiz" && r.checked[r.i])) { const c = r.order[r.i][+e.key - 1]; if (c != null) act("pick", { v: c }); } else if (e.key === "Enter" || e.key === "ArrowRight") act(r.kind === "quiz" && !r.checked[r.i] ? "check" : "next"); }
  if (s === "cards" && S.cards && S.cards.queue.length) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); act("flip"); } else if (S.cards.shown && /^[1-4]$/.test(e.key)) act("grade", { g: +e.key - 1 }); }
});

/* ================= boot ================= */
(async function boot() {
  try {
    await DB.open();
    (await DB.all()).forEach(row => { if (row.k in P) P[row.k] = row.v; });
    P.set = Object.assign({ newPerDay: 25, enCards: false }, P.set);
    [GK, EN, WR] = await Promise.all([loadJSON("data/gk.json"), loadJSON("data/english.json"), loadJSON("data/written.json")]);
    indexContent();
    render();
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
  } catch (e) {
    $("#app").innerHTML = `<div class="wrap col" style="padding-top:80px"><h1>Couldn't start</h1><p class="muted">${esc(e.message)}</p><p>If you're offline, open the app once with internet so it can save itself to this device.</p></div>`;
  }
  if ("serviceWorker" in navigator) {
    try {
      const reg = await navigator.serviceWorker.register("sw.js", { updateViaCache: "none" });
      let reloading = false;
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (reloading) return; reloading = true;
        if (S.run) { toast("Update ready. It loads next time you open the app."); return; }
        toast("Updating to the latest version…"); setTimeout(() => location.reload(), 600);
      });
      reg.update().catch(() => { });
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => { }); });
      navigator.serviceWorker.addEventListener("message", ev => { if (ev.data && ev.data.type === "cached") { CACHED = ev.data.count; if (!S.run) render(); } });
      CACHED = await cachedCount(); if (!S.run && !S.cards) render();
    } catch (e) { CACHED = 0; }
  }
})();
