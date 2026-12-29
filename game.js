const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const titleScreen = document.getElementById("titleScreen");
const startBtn = document.getElementById("startBtn");
const scoreEl = document.getElementById("score");
const precisionEl = document.getElementById("precision");

const GLYPHS = ["Δ", "Ω", "Σ", "Φ", "Ψ", "Λ", "Θ", "Ξ"];

const state = {
  running: false,
  score: 0,
  attempts: 0,
  hits: 0,
  keys: new Set(),
  player: {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 18,
    speed: 260,
    pulse: 0,
  },
  target: null,
};

function spawnTarget() {
  const margin = 60;
  state.target = {
    x: margin + Math.random() * (canvas.width - margin * 2),
    y: margin + Math.random() * (canvas.height - margin * 2),
    radius: 22,
    glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
  };
}

function updateHud() {
  scoreEl.textContent = state.score;
  const pct = state.attempts === 0 ? 100 : Math.round((state.hits / state.attempts) * 100);
  precisionEl.textContent = `${pct}%`;
}

function startGame() {
  state.running = true;
  state.score = 0;
  state.attempts = 0;
  state.hits = 0;
  state.player.x = canvas.width / 2;
  state.player.y = canvas.height / 2;
  state.player.pulse = 0;
  spawnTarget();
  updateHud();
  titleScreen.classList.add("hidden");
}

function stopGame() {
  state.running = false;
  titleScreen.classList.remove("hidden");
}

function measureGlyph() {
  if (!state.running || !state.target) return;
  state.player.pulse = 1;
  state.attempts += 1;

  const dx = state.player.x - state.target.x;
  const dy = state.player.y - state.target.y;
  const dist = Math.hypot(dx, dy);

  if (dist <= state.player.radius + state.target.radius) {
    state.hits += 1;
    const bonus = Math.max(10, Math.round(100 - dist * 2));
    state.score += bonus;
    spawnTarget();
  }
  updateHud();
}

window.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) {
    e.preventDefault();
  }
  if (key === "escape" && state.running) {
    stopGame();
    return;
  }
  if (key === " " && !e.repeat && state.running) {
    measureGlyph();
  }
  state.keys.add(key);
});

window.addEventListener("keyup", (e) => {
  state.keys.delete(e.key.toLowerCase());
});

startBtn.addEventListener("click", startGame);

let lastTime = performance.now();

function update(dt) {
  if (!state.running) return;

  let vx = 0;
  let vy = 0;
  if (state.keys.has("w") || state.keys.has("arrowup")) vy -= 1;
  if (state.keys.has("s") || state.keys.has("arrowdown")) vy += 1;
  if (state.keys.has("a") || state.keys.has("arrowleft")) vx -= 1;
  if (state.keys.has("d") || state.keys.has("arrowright")) vx += 1;

  if (vx !== 0 || vy !== 0) {
    const len = Math.hypot(vx, vy);
    state.player.x += (vx / len) * state.player.speed * dt;
    state.player.y += (vy / len) * state.player.speed * dt;
  }

  const r = state.player.radius;
  state.player.x = Math.max(r, Math.min(canvas.width - r, state.player.x));
  state.player.y = Math.max(r, Math.min(canvas.height - r, state.player.y));

  if (state.player.pulse > 0) {
    state.player.pulse = Math.max(0, state.player.pulse - dt * 3);
  }
}

function drawGrid() {
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = 1;
  for (let x = 0; x <= canvas.width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y <= canvas.height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawGrid();

  if (state.target) {
    const t = state.target;
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(t.x, t.y, t.radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#fbbf24";
    ctx.font = "bold 22px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(t.glyph, t.x, t.y + 1);
  }

  const p = state.player;
  ctx.strokeStyle = p.pulse > 0 ? "#4ade80" : "#38bdf8";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.radius + p.pulse * 8, 0, Math.PI * 2);
  ctx.stroke();

  // Crosshair ticks
  ctx.beginPath();
  ctx.moveTo(p.x - p.radius - 6, p.y);
  ctx.lineTo(p.x - p.radius + 4, p.y);
  ctx.moveTo(p.x + p.radius - 4, p.y);
  ctx.lineTo(p.x + p.radius + 6, p.y);
  ctx.moveTo(p.x, p.y - p.radius - 6);
  ctx.lineTo(p.x, p.y - p.radius + 4);
  ctx.moveTo(p.x, p.y + p.radius - 4);
  ctx.lineTo(p.x, p.y + p.radius + 6);
  ctx.stroke();
}

function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
