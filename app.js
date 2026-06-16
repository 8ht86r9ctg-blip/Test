/* ===== Schweden-Quest – App-Logik ===== */

const STORAGE_KEY = "schwedenQuestSave_v1";

const RANKS = [
  "Camping-Neuling", "Stellplatz-Sucher", "Schären-Entdecker",
  "Elch-Flüsterer", "Lappland-Profi", "Schweden-Meister",
];

const defaultState = () => ({
  tasks: {},        // taskId -> true
  phrases: {},      // phraseId -> revealed/learned
  badges: {},       // badgeId -> true
  plan: {},         // highlightId -> true (auf Reiseliste)
  xp: 0,
  bestQuiz: 0,
});

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return Object.assign(defaultState(), JSON.parse(raw));
  } catch (e) { /* ignore */ }
  return defaultState();
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

/* ---------- XP & Level ---------- */
function xpForLevel(level) { return level * 100; }

function getLevel() {
  let lvl = 1, xp = state.xp;
  while (xp >= xpForLevel(lvl)) { xp -= xpForLevel(lvl); lvl++; }
  return { level: lvl, into: xp, need: xpForLevel(lvl) };
}

function addXp(amount) {
  const before = getLevel().level;
  state.xp += amount;
  const after = getLevel().level;
  if (after > before) {
    showToast(`🎉 Level ${after} erreicht – ${RANKS[Math.min(after - 1, RANKS.length - 1)]}!`);
  }
  if (after >= 5) awardBadge("level5", true);
  renderPlayer();
  saveState();
}

function renderPlayer() {
  const { level, into, need } = getLevel();
  document.getElementById("levelBadge").textContent = "Lvl " + level;
  document.getElementById("rankName").textContent = RANKS[Math.min(level - 1, RANKS.length - 1)];
  document.getElementById("xpText").textContent = `${into} / ${need} XP`;
  document.getElementById("xpFill").style.width = (into / need * 100) + "%";
}

/* ---------- Toast ---------- */
let toastTimer;
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
}

/* ---------- Tabs ---------- */
document.getElementById("tabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById(btn.dataset.tab).classList.add("active");
});

/* ---------- Quests ---------- */
function renderQuests() {
  const container = document.getElementById("questCategories");
  container.innerHTML = "";
  let total = 0, done = 0;

  QUEST_DATA.forEach(cat => {
    const catDone = cat.tasks.filter(t => state.tasks[t.id]).length;
    total += cat.tasks.length;
    done += catDone;
    const complete = catDone === cat.tasks.length;

    const el = document.createElement("div");
    el.className = "cat";
    el.innerHTML = `
      <div class="cat-head">
        <div class="cat-title">${cat.icon} ${cat.title}</div>
        <div class="cat-count ${complete ? "complete" : ""}">${catDone}/${cat.tasks.length}${complete ? " ✓" : ""}</div>
      </div>
      <div class="cat-tasks"></div>`;
    const tasksEl = el.querySelector(".cat-tasks");

    cat.tasks.forEach(task => {
      const isDone = !!state.tasks[task.id];
      const row = document.createElement("label");
      row.className = "task" + (isDone ? " done" : "");
      row.innerHTML = `
        <span class="checkbox">${isDone ? "✓" : ""}</span>
        <span class="task-text">${task.text}${task.note ? `<small>${task.note}</small>` : ""}</span>
        <span class="xp-tag">+${task.xp} XP</span>`;
      row.addEventListener("click", () => toggleTask(task, cat));
      tasksEl.appendChild(row);
    });

    container.appendChild(el);
  });

  document.getElementById("questDone").textContent = done;
  document.getElementById("questTotal").textContent = total;
  document.getElementById("questBar").style.width = (total ? done / total * 100 : 0) + "%";

  // Alle Missionen fertig?
  if (done === total && total > 0) awardBadge("complete", true);
}

function toggleTask(task, cat) {
  const wasDone = !!state.tasks[task.id];
  if (wasDone) {
    delete state.tasks[task.id];
    addXp(-task.xp);
  } else {
    state.tasks[task.id] = true;
    addXp(task.xp);
    showToast(`✅ ${task.text}  (+${task.xp} XP)`);
  }
  // Kategorie-Abzeichen prüfen
  const catComplete = cat.tasks.every(t => state.tasks[t.id]);
  if (catComplete) awardBadge(cat.badge, true);
  else if (state.badges[cat.badge]) { delete state.badges[cat.badge]; }

  saveState();
  renderQuests();
  renderBadges();
}

document.getElementById("resetBtn").addEventListener("click", () => {
  if (confirm("Wirklich den gesamten Fortschritt zurücksetzen?")) {
    state = defaultState();
    saveState();
    renderAll();
    showToast("↺ Fortschritt zurückgesetzt");
  }
});

/* ---------- Badges ---------- */
function awardBadge(id, silent) {
  if (state.badges[id]) return;
  state.badges[id] = true;
  saveState();
  const b = BADGE_DATA.find(x => x.id === id);
  if (b && !silent) showToast(`🏅 Abzeichen freigeschaltet: ${b.name}`);
  if (b && silent) showToast(`🏅 Abzeichen: ${b.name}!`);
  renderBadges();
}

function renderBadges() {
  const grid = document.getElementById("badgeGrid");
  grid.innerHTML = "";
  BADGE_DATA.forEach(b => {
    const earned = !!state.badges[b.id];
    const el = document.createElement("div");
    el.className = "badge" + (earned ? " earned" : "");
    el.innerHTML = `
      <div class="badge-icon">${earned ? b.icon : "🔒"}</div>
      <div class="badge-name">${b.name}</div>
      <div class="badge-desc">${b.desc}</div>`;
    grid.appendChild(el);
  });
}

/* ---------- Phrases ---------- */
function renderPhrases() {
  const grid = document.getElementById("phraseGrid");
  grid.innerHTML = "";
  PHRASE_DATA.forEach(p => {
    const learned = !!state.phrases[p.id];
    const card = document.createElement("div");
    card.className = "phrase-card" + (learned ? " learned revealed" : "");
    card.innerHTML = `
      <div class="phrase-de">${p.de}</div>
      <div class="phrase-sv">${p.sv}</div>
      <div class="phrase-pron">${p.pron}</div>`;
    card.addEventListener("click", () => {
      card.classList.add("revealed");
      if (!state.phrases[p.id]) {
        state.phrases[p.id] = true;
        card.classList.add("learned");
        addXp(3);
        saveState();
        if (PHRASE_DATA.every(x => state.phrases[x.id])) {
          awardBadge("linguist", true);
        }
      }
    });
    grid.appendChild(card);
  });
}

/* ---------- Quiz ---------- */
let quizIdx = 0, quizScore = 0, quizOrder = [];

function startQuiz() {
  quizIdx = 0; quizScore = 0;
  quizOrder = QUIZ_DATA.map((_, i) => i).sort(() => Math.random() - 0.5);
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const area = document.getElementById("quizArea");
  if (quizIdx >= quizOrder.length) return renderQuizResult();

  const q = QUIZ_DATA[quizOrder[quizIdx]];
  area.innerHTML = `
    <div class="quiz-meta">Frage ${quizIdx + 1} von ${quizOrder.length} · Punkte: ${quizScore}</div>
    <div class="quiz-q">${q.q}</div>
    <div class="quiz-options"></div>
    <div class="quiz-feedback" id="qFeedback"></div>`;
  const opts = area.querySelector(".quiz-options");

  q.options.forEach((opt, i) => {
    const b = document.createElement("button");
    b.className = "quiz-opt";
    b.textContent = opt;
    b.addEventListener("click", () => answerQuiz(i, q, opts));
    opts.appendChild(b);
  });
}

function answerQuiz(choice, q, optsEl) {
  const buttons = [...optsEl.querySelectorAll(".quiz-opt")];
  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === q.correct) b.classList.add("correct");
    if (i === choice && choice !== q.correct) b.classList.add("wrong");
  });

  const fb = document.getElementById("qFeedback");
  fb.classList.add("show");
  if (choice === q.correct) {
    quizScore++;
    addXp(10);
    fb.innerHTML = `✅ <strong>Richtig!</strong> ${q.explain}`;
  } else {
    fb.innerHTML = `❌ <strong>Leider falsch.</strong> ${q.explain}`;
  }

  const next = document.createElement("button");
  next.className = "quiz-next";
  next.textContent = quizIdx + 1 < quizOrder.length ? "Nächste Frage →" : "Ergebnis anzeigen 🏁";
  next.addEventListener("click", () => { quizIdx++; renderQuizQuestion(); });
  fb.appendChild(document.createElement("br"));
  fb.appendChild(next);
}

function renderQuizResult() {
  const area = document.getElementById("quizArea");
  const total = quizOrder.length;
  const pct = Math.round(quizScore / total * 100);
  let msg = "Übung macht den Schweden-Meister!";
  if (pct === 100) msg = "Perfekt! Du bist startklar für Schweden! 🇸🇪";
  else if (pct >= 70) msg = "Stark! Du kennst dich gut aus.";
  else if (pct >= 40) msg = "Solide – schau nochmal in die Tipps.";

  if (quizScore > (state.bestQuiz || 0)) { state.bestQuiz = quizScore; saveState(); }
  if (pct >= 80) awardBadge("quiz_ace", true);

  area.innerHTML = `
    <div class="quiz-result">
      <h3>🏁 Quiz beendet!</h3>
      <div class="score">${quizScore} / ${total}</div>
      <p style="margin:10px 0;color:var(--muted)">${msg}</p>
      <p style="font-size:13px;color:var(--muted)">Beste Punktzahl: ${state.bestQuiz}/${total}</p>
      <button class="quiz-next" id="restartQuiz" style="margin-top:18px">🔄 Nochmal spielen</button>
    </div>`;
  document.getElementById("restartQuiz").addEventListener("click", startQuiz);
}

/* ---------- Südschweden-Highlights ---------- */
let routeFilter = "Alle";

function renderHighlights() {
  // Region-Filter-Chips
  const regions = ["Alle", ...new Set(HIGHLIGHTS_DATA.map(h => h.region))];
  const filters = document.getElementById("routeFilters");
  filters.innerHTML = "";
  regions.forEach(r => {
    const chip = document.createElement("button");
    chip.className = "region-chip" + (r === routeFilter ? " active" : "");
    chip.textContent = r;
    chip.addEventListener("click", () => { routeFilter = r; renderHighlights(); });
    filters.appendChild(chip);
  });

  // Highlight-Karten
  const grid = document.getElementById("highlightGrid");
  grid.innerHTML = "";
  const list = HIGHLIGHTS_DATA.filter(h => routeFilter === "Alle" || h.region === routeFilter);
  list.forEach(h => {
    const planned = !!state.plan[h.id];
    const card = document.createElement("div");
    card.className = "highlight" + (planned ? " planned" : "");
    card.innerHTML = `
      <div class="hl-flag">📍</div>
      <div class="hl-top">
        <span class="hl-icon">${h.icon}</span>
        <span class="hl-region">${h.region}</span>
      </div>
      <div class="hl-name">${h.name}</div>
      <div class="hl-desc">${h.desc}</div>`;
    card.addEventListener("click", () => toggleHighlight(h));
    grid.appendChild(card);
  });

  // Fortschritt
  const total = HIGHLIGHTS_DATA.length;
  const done = HIGHLIGHTS_DATA.filter(h => state.plan[h.id]).length;
  document.getElementById("planDone").textContent = done;
  document.getElementById("planTotal").textContent = total;
  document.getElementById("planBar").style.width = (done / total * 100) + "%";
}

function toggleHighlight(h) {
  if (state.plan[h.id]) {
    delete state.plan[h.id];
    addXp(-5);
  } else {
    state.plan[h.id] = true;
    addXp(5);
    showToast(`📍 ${h.name} auf die Reiseliste gesetzt (+5 XP)`);
  }
  const planned = HIGHLIGHTS_DATA.filter(x => state.plan[x.id]).length;
  if (planned >= 6) awardBadge("south_planner", true);
  else if (state.badges.south_planner) delete state.badges.south_planner;
  saveState();
  renderHighlights();
  renderBadges();
}

/* ---------- Facts ---------- */
function renderFacts() {
  const grid = document.getElementById("factsGrid");
  grid.innerHTML = "";
  FACTS_DATA.forEach(f => {
    const el = document.createElement("div");
    el.className = "fact";
    el.innerHTML = `<h3>${f.title}</h3><p>${f.text}</p>`;
    grid.appendChild(el);
  });
}

/* ---------- Init ---------- */
function renderAll() {
  renderPlayer();
  renderQuests();
  renderHighlights();
  renderBadges();
  renderPhrases();
  renderFacts();
}

renderAll();
startQuiz();
