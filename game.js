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

function drawSandstoneEnvironment() {
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, "#d6b48a");
  grad.addColorStop(0.5, "#c59b6d");
  grad.addColorStop(1, "#a67c52");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle sandstone strata lines
  ctx.strokeStyle = "rgba(92, 61, 34, 0.14)";
  ctx.lineWidth = 1;
  for (let y = 24; y < canvas.height; y += 28) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y + (y % 56 === 0 ? 4 : -4));
    ctx.stroke();
  }
}

function drawMarblePlatform() {
  const px = 70;
  const py = 55;
  const pw = canvas.width - 140;
  const ph = canvas.height - 110;

  // Platform drop shadow
  ctx.fillStyle = "rgba(43, 33, 24, 0.35)";
  ctx.fillRect(px + 6, py + 8, pw, ph);

  // Marble base
  const mGrad = ctx.createLinearGradient(px, py, px + pw, py + ph);
  mGrad.addColorStop(0, "#f5f3ef");
  mGrad.addColorStop(0.5, "#e7e2d8");
  mGrad.addColorStop(1, "#d8d0c3");
  ctx.fillStyle = mGrad;
  ctx.fillRect(px, py, pw, ph);

  // Marble veins
  ctx.strokeStyle = "rgba(130, 122, 110, 0.22)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(px + 30, py + 40);
  ctx.bezierCurveTo(px + 180, py + 90, px + 260, py + 20, px + 440, py + 120);
  ctx.moveTo(px + 120, py + ph - 40);
  ctx.bezierCurveTo(px + 280, py + ph - 110, px + 420, py + ph - 30, px + pw - 40, py + ph - 90);
  ctx.stroke();

  // Platform border
  ctx.strokeStyle = "#8c7a66";
  ctx.lineWidth = 3;
  ctx.strokeRect(px, py, pw, ph);
}

function drawMicrometerDial() {
  const cx = canvas.width - 68;
  const cy = canvas.height - 68;
  const r = 42;

  // Dial housing
  ctx.fillStyle = "#1e293b";
  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f8fafc";
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  // Tick marks
  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * (r - 8), cy + Math.sin(ang) * (r - 8));
    ctx.lineTo(cx + Math.cos(ang) * (r - 2), cy + Math.sin(ang) * (r - 2));
    ctx.stroke();
  }

  // Needle angle reflects distance to target
  let ratio = 0;
  if (state.target) {
    const dist = Math.hypot(state.player.x - state.target.x, state.player.y - state.target.y);
    ratio = Math.max(0, Math.min(1, 1 - dist / 450));
  }
  const needleAngle = -Math.PI * 0.75 + ratio * Math.PI * 1.5;

  ctx.strokeStyle = "#dc2626";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(needleAngle) * (r - 10), cy + Math.sin(needleAngle) * (r - 10));
  ctx.stroke();

  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#475569";
  ctx.font = "bold 9px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.fillText("µm", cx, cy + 20);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawSandstoneEnvironment();
  drawMarblePlatform();

  if (state.target) {
    const t = state.target;
    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(t.x, t.y, t.radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#92400e";
    ctx.font = "bold 22px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(t.glyph, t.x, t.y + 1);
  }

  const p = state.player;
  ctx.strokeStyle = p.pulse > 0 ? "#16a34a" : "#0284c7";
  ctx.lineWidth = 2.5;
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

  drawMicrometerDial();
}

function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
