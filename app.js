const SVG_PIECES = {
  P: `<svg viewBox="0 0 45 45" class="piece-svg"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#fff" stroke="#111" stroke-width="1.6"/></svg>`,
  R: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none"/></g></svg>`,
  N: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/></g></svg>`,
  B: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/></g></svg>`,
  Q: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"><circle cx="6" cy="12" r="2.2"/><circle cx="14" cy="9" r="2.2"/><circle cx="22.5" cy="8" r="2.2"/><circle cx="31" cy="9" r="2.2"/><circle cx="39" cy="12" r="2.2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/></g></svg>`,
  K: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/></g></svg>`,
  p: `<svg viewBox="0 0 45 45" class="piece-svg"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#1e293b" stroke="#000" stroke-width="1.6"/></svg>`,
  r: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="#1e293b" stroke="#000" stroke-width="1.6" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z"/><path d="M14 29.5v-13h17v13H14z"/><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z"/><path d="M12 35.5h21M13 31.5h19M14 29.5h17M14 16.5h17M11 14h23" fill="none" stroke="#cbd5e1" stroke-width="1"/></g></svg>`,
  n: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="#1e293b" stroke="#000" stroke-width="1.6" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><circle cx="14.5" cy="15.5" r="1.2" fill="#fff" stroke="none"/></g></svg>`,
  b: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="#1e293b" stroke="#000" stroke-width="1.6" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/><path d="M17.5 26h10M15 30h15M22.5 15.5v5M20 18h5" stroke="#cbd5e1" stroke-width="1.2"/></g></svg>`,
  q: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="#1e293b" stroke="#000" stroke-width="1.6" stroke-linejoin="round"><circle cx="6" cy="12" r="2.2"/><circle cx="14" cy="9" r="2.2"/><circle cx="22.5" cy="8" r="2.2"/><circle cx="31" cy="9" r="2.2"/><circle cx="39" cy="12" r="2.2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path d="M11 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none" stroke="#cbd5e1" stroke-width="1.1"/></g></svg>`,
  k: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="#1e293b" stroke="#000" stroke-width="1.6" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/><path d="M11.5 30c5.5-3 15.5-3 21 0M11.5 33.5c5.5-3 15.5-3 21 0M11.5 37c5.5-3 15.5-3 21 0" fill="none" stroke="#cbd5e1" stroke-width="1.1"/></g></svg>`
};

let game = new Chess();
let currentOp = OPENINGS_DB[0];
let currentVar = currentOp.variations[0];
let moveIdx = 0, isRandom = true, selectedSq = null, hintStep = 0;
let sideFilter = "all", flipped = false, soundOn = true, lastMove = null;
let stats = JSON.parse(localStorage.getItem("ol_stats") || '{"mastered":[],"attempts":0,"correct":0,"streak":1}');

function playTone(type) {
  if (!soundOn) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    const freq = type === "good" ? 520 : type === "bad" ? 180 : type === "win" ? 680 : 340;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
    osc.start(); osc.stop(ctx.currentTime + 0.14);
  } catch (e) {}
}

function updateStatsUI() {
  const acc = stats.attempts ? Math.round((stats.correct / stats.attempts) * 100) : 100;
  document.getElementById("streakCount").textContent = stats.streak;
  document.getElementById("masteredCount").textContent = stats.mastered.length;
  document.getElementById("railCompleted").textContent = stats.mastered.length;
  document.getElementById("accuracyDisplay").textContent = acc + "% Accuracy";
  document.getElementById("railAccuracy").textContent = acc + "%";
  document.getElementById("railSide").textContent = currentOp.side === "w" ? "White" : "Black";
  localStorage.setItem("ol_stats", JSON.stringify(stats));
}

function renderSidebar() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  const list = document.getElementById("openingList");
  list.innerHTML = "";
  OPENINGS_DB.filter(op => (sideFilter === "all" || op.side === sideFilter) &&
    (op.name.toLowerCase().includes(q) || op.eco.toLowerCase().includes(q) || op.variations.some(v => v.name.toLowerCase().includes(q)))
  ).forEach(op => {
    const card = document.createElement("div");
    card.className = "opening-card" + (op.id === currentOp.id ? " active-opening" : "");
    const mainBtn = document.createElement("div");
    mainBtn.className = "opening-main-btn";
    mainBtn.innerHTML = `<div><div class="op-name">${op.name}</div><div class="op-sub">${op.eco} • ${op.side === "w" ? "White" : "Black"} • ${op.variations.length} lines</div></div><span class="play-icon">▶</span>`;
    mainBtn.onclick = () => { startRandom(op); closeDrawer(); };

    const accBtn = document.createElement("button");
    accBtn.className = "accordion-btn";
    accBtn.innerHTML = `<span>View All Variations</span><span>▼</span>`;
    const drawer = document.createElement("div");
    drawer.className = "variation-drawer" + (op.id === currentOp.id ? " open" : "");
    accBtn.onclick = () => drawer.classList.toggle("open");

    op.variations.forEach(v => {
      const vBtn = document.createElement("button");
      const done = stats.mastered.includes(op.id + ":" + v.name);
      vBtn.className = "var-item" + (v === currentVar ? " active" : "");
      vBtn.innerHTML = `<span>${v.name}</span><span>${done ? "✓" : ""}</span>`;
      vBtn.onclick = () => { startSpecific(op, v); closeDrawer(); };
      drawer.appendChild(vBtn);
    });
    card.append(mainBtn, accBtn, drawer);
    list.appendChild(card);
  });
}

function startRandom(op) {
  currentOp = op; isRandom = true;
  loadLine(op.variations[Math.floor(Math.random() * op.variations.length)]);
}

function startSpecific(op, v) {
  currentOp = op; isRandom = false; loadLine(v);
}

function loadLine(v) {
  currentVar = v; game = new Chess(); moveIdx = 0; selectedSq = null; hintStep = 0; lastMove = null;
  flipped = currentOp.side === "b";
  document.getElementById("ecoBadge").textContent = currentOp.eco;
  document.getElementById("modePill").textContent = isRandom ? "Random Line Drill" : "Specific Variation";
  document.getElementById("openingTitle").textContent = currentOp.name;
  document.getElementById("variationSubtitle").textContent = v.name;
  document.getElementById("guideTitle").textContent = `${currentOp.name} — Strategy & Key Ideas`;
Use code with caution.
document.getElementById("guideBody").innerHTML = currentOp.guide.map(p => <p>${p}</p>).join("");
document.title = ${currentOp.name} (${v.name}) — OpeningLab Free Trainer;
updateProgress(); updateStatsUI(); renderSidebar(); renderBoard(); updatePGN();
if (currentOp.side === "b") {
setCoach("Opponent playing White's opening move...", false);
setTimeout(playOpponent, 360);
} else {
setCoach(Your turn as White! ${v.note}, false);
}
}
function updateProgress() {
const total = currentVar.moves.length;
document.getElementById("moveCounter").textContent = Move ${moveIdx} / ${total};
document.getElementById("progressFill").style.width = ${(moveIdx / total) * 100}%;
}
function renderBoard() {
const board = document.getElementById("board");
board.innerHTML = "";
const files = flipped ? ["h","g","f","e","d","c","b","a"] : ["a","b","c","d","e","f","g","h"];
const ranks = flipped ? [1,2,3,4,5,6,7,8] :;
const expObj = moveIdx < currentVar.moves.length ? (new Chess(game.fen())).move(currentVar.moves[moveIdx]) : null;
ranks.forEach((r, ri) => {
files.forEach((f, fi) => {
const sqName = f + r;
const sq = document.createElement("div");
sq.className = "sq " + ((r + f.charCodeAt(0)) % 2 !== 0 ? "light" : "dark");
sq.dataset.sq = sqName;
if (selectedSq === sqName) sq.classList.add("selected");
if (lastMove && (lastMove.from === sqName || lastMove.to === sqName)) sq.classList.add("last-move");
if (hintStep >= 1 && expObj && expObj.from === sqName) sq.classList.add("hint-from");
if (hintStep >= 2 && expObj && expObj.to === sqName) sq.classList.add("hint-to");
if (fi === 0) sq.innerHTML += <span class="coord-rank">${r}</span>;
if (ri === 7) sq.innerHTML += <span class="coord-file">${f}</span>;
const p = game.get(sqName);
if (p) sq.innerHTML += SVG_PIECES[p.color === "w" ? p.type.toUpperCase() : p.type];
sq.onclick = () => onSquareTap(sqName);
board.appendChild(sq);
});
});
}
function onSquareTap(sq) {
if (moveIdx >= currentVar.moves.length || game.turn() !== currentOp.side) return;
if (!selectedSq) {
const p = game.get(sq);
if (p && p.color === currentOp.side) { selectedSq = sq; renderBoard(); }
return;
}
if (selectedSq === sq) { selectedSq = null; renderBoard(); return; }
const expected = currentVar.moves[moveIdx];
const attempt = game.move({ from: selectedSq, to: sq, promotion: "q" });
if (!attempt) {
const p = game.get(sq);
selectedSq = (p && p.color === currentOp.side) ? sq : null;
renderBoard(); return;
}
stats.attempts++;
if (attempt.san === expected) {
stats.correct++; selectedSq = null; hintStep = 0; lastMove = attempt; moveIdx++;
playTone("good"); renderBoard(); flash(sq, "flash-good"); updateProgress(); updatePGN();
if (moveIdx >= currentVar.moves.length) {
const key = currentOp.id + ":" + currentVar.name;
if (!stats.mastered.includes(key)) stats.mastered.push(key);
playTone("win"); renderSidebar();
setCoach(🎉 Line Mastered! Tap "Next Random Variation" to drill another line., false);
} else {
setCoach("Correct book move! Opponent responding...", false);
setTimeout(playOpponent, 360);
}
} else {
game.undo(); selectedSq = null; playTone("bad"); renderBoard(); flash(sq, "flash-bad");
setCoach(Out of book! Expected ${expected}. Try again or tap Hint., true);
}
updateStatsUI();
}
function playOpponent() {
if (moveIdx >= currentVar.moves.length) return;
lastMove = game.move(currentVar.moves[moveIdx]);
moveIdx++; playTone("move"); renderBoard(); updateProgress(); updatePGN();
if (moveIdx >= currentVar.moves.length) {
const key = currentOp.id + ":" + currentVar.name;
if (!stats.mastered.includes(key)) stats.mastered.push(key);
renderSidebar(); updateStatsUI();
setCoach(🎉 Line Mastered! Tap "Next Random Variation" to keep going., false);
} else {
setCoach(Your turn! ${currentVar.note}, false);
}
}
function flash(sq, cls) {
const el = document.querySelector(.sq[data-sq="${sq}"]);
if (el) { el.classList.add(cls); setTimeout(() => el.classList.remove(cls), 420); }
}
function setCoach(txt, err) {
const c = document.getElementById("feedbackCard");
document.getElementById("feedbackText").textContent = txt;
c.className = "feedback-card" + (err ? " error" : "");
}
function updatePGN() { document.getElementById("pgnMoves").textContent = game.pgn() || "Game start"; }
function closeDrawer() { document.getElementById("sidebar").classList.remove("open"); document.getElementById("sidebarOverlay").classList.remove("open"); }
document.getElementById("hintBtn").onclick = () => { hintStep = Math.min(hintStep + 1, 2); renderBoard(); };
document.getElementById("flipBtn").onclick = () => { flipped = !flipped; renderBoard(); };
document.getElementById("resetBtn").onclick = () => loadLine(currentVar);
document.getElementById("nextRandomBtn").onclick = () => startRandom(currentOp);
document.getElementById("soundBtn").onclick = (e) => { soundOn = !soundOn; e.target.textContent = soundOn ? "🔊 Sound" : "🔇 Muted"; };
document.getElementById("searchInput").oninput = renderSidebar;
document.getElementById("mobileMenuBtn").onclick = () => { document.getElementById("sidebar").classList.add("open"); document.getElementById("sidebarOverlay").classList.add("open"); };
document.getElementById("closeSidebarBtn").onclick = closeDrawer;
document.getElementById("sidebarOverlay").onclick = closeDrawer;
document.querySelectorAll(".tab-btn").forEach(b => b.onclick = () => {
document.querySelectorAll(".tab-btn").forEach(x => x.classList.remove("active"));
b.classList.add("active"); sideFilter = b.dataset.side; renderSidebar();
});
window.openModal = (type) => {
document.getElementById("modalTitle").textContent = type === "about" ? "About OpeningLab" : "Privacy Policy";
document.getElementById("modalContent").innerHTML = type === "about"
? "OpeningLab is a 100% free interactive chess opening trainer built to help players master chess theory without paywalls."
: "OpeningLab saves your training streak and progress locally in your browser via localStorage. Third-party ad partners (such as Google AdSense) may use cookies to serve relevant ads.";
document.getElementById("infoModal").classList.add("open");
};
window.closeModal = () => document.getElementById("infoModal").classList.remove("open");
startRandom(OPENINGS_DB[0]);
