const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const titleScreen = document.getElementById("titleScreen");
const completeScreen = document.getElementById("completeScreen");
const startBtn = document.getElementById("startBtn");
const lvl1Btn = document.getElementById("lvl1Btn");
const lvl2Btn = document.getElementById("lvl2Btn");
const replayBtn = document.getElementById("replayBtn");
const titleBtn = document.getElementById("titleBtn");
const levelEl = document.getElementById("level");
const phaseEl = document.getElementById("phase");
const progressEl = document.getElementById("progress");
const tideEl = document.getElementById("tide");
const scoreEl = document.getElementById("score");
const precisionEl = document.getElementById("precision");
const unlockedCountEl = document.getElementById("unlockedCount");
const phaseGridEl = document.getElementById("phaseGrid");
const completeEyebrowEl = document.getElementById("completeEyebrow");
const completeTitleEl = document.getElementById("completeTitle");
const finalScoreEl = document.getElementById("finalScore");
const bestPhaseScoreEl = document.getElementById("bestPhaseScore");
const finalPrecisionEl = document.getElementById("finalPrecision");

const STORAGE_KEY = "glyphMicrometerProgress";

const GLYPHS = ["Δ", "Ω", "Σ", "Φ", "Ψ", "Λ", "Θ", "Ξ"];

const PHASES = [
  {
    goal: 3,
    platforms: [
      { x: 70, y: 410, w: 660, h: 36 },
      { x: 260, y: 310, w: 280, h: 20 },
    ],
    obstacles: [],
  },
  {
    goal: 3,
    platforms: [
      { x: 70, y: 410, w: 240, h: 36 },
      { x: 310, y: 410, w: 180, h: 10, bridge: true },
      { x: 490, y: 410, w: 240, h: 36 },
      { x: 130, y: 315, w: 200, h: 20 },
      { x: 470, y: 315, w: 200, h: 20 },
    ],
    obstacles: [{ x: 388, y: 366, w: 24, h: 44 }],
  },
  {
    goal: 4,
    platforms: [
      { x: 70, y: 410, w: 660, h: 36 },
      { x: 120, y: 320, w: 170, h: 20 },
      { x: 310, y: 245, w: 180, h: 20, vx: 90, minX: 220, maxX: 400 },
      { x: 510, y: 320, w: 170, h: 20 },
    ],
    obstacles: [
      { x: 280, y: 366, w: 24, h: 44 },
      { x: 496, y: 366, w: 24, h: 44, type: "bumper" },
    ],
  },
  {
    goal: 4,
    platforms: [
      { x: 70, y: 410, w: 660, h: 36 },
      { x: 130, y: 315, w: 160, h: 20 },
      { x: 290, y: 315, w: 180, h: 10, bridge: true },
      { x: 470, y: 295, w: 190, h: 20 },
      { x: 290, y: 205, w: 210, h: 20, vx: 110, minX: 180, maxX: 410 },
    ],
    obstacles: [
      { x: 350, y: 362, w: 28, h: 48, type: "bumper" },
      { x: 205, y: 275, w: 24, h: 40 },
      { x: 550, y: 255, w: 24, h: 40 },
    ],
  },
  {
    goal: 5,
    platforms: [
      { x: 70, y: 410, w: 250, h: 36 },
      { x: 320, y: 410, w: 160, h: 10, bridge: true },
      { x: 480, y: 410, w: 250, h: 36 },
      { x: 210, y: 315, w: 150, h: 20, vx: 80, minX: 130, maxX: 280 },
      { x: 440, y: 315, w: 150, h: 20, vx: -80, minX: 370, maxX: 520 },
      { x: 310, y: 215, w: 180, h: 20 },
    ],
    obstacles: [
      { x: 200, y: 366, w: 24, h: 44, type: "bumper" },
      { x: 576, y: 366, w: 24, h: 44, type: "bumper" },
      { x: 388, y: 175, w: 24, h: 40, type: "hazard" },
    ],
  },
  {
    goal: 5,
    platforms: [
      { x: 70, y: 410, w: 660, h: 36 },
      { x: 110, y: 325, w: 120, h: 20 },
      { x: 230, y: 325, w: 90, h: 10, bridge: true },
      { x: 320, y: 260, w: 130, h: 20, vx: 120, minX: 250, maxX: 430 },
      { x: 470, y: 195, w: 130, h: 20 },
      { x: 590, y: 310, w: 130, h: 20 },
    ],
    obstacles: [
      { x: 230, y: 364, w: 26, h: 46, type: "hazard" },
      { x: 410, y: 364, w: 26, h: 46, type: "bumper" },
      { x: 525, y: 155, w: 22, h: 40 },
    ],
  },
  {
    goal: 6,
    platforms: [
      { x: 70, y: 410, w: 190, h: 36 },
      { x: 260, y: 410, w: 90, h: 10, bridge: true },
      { x: 350, y: 410, w: 100, h: 36 },
      { x: 450, y: 410, w: 90, h: 10, bridge: true },
      { x: 540, y: 410, w: 190, h: 36 },
      { x: 150, y: 300, w: 140, h: 20, vx: 95, minX: 100, maxX: 240 },
      { x: 330, y: 225, w: 140, h: 20 },
      { x: 510, y: 300, w: 140, h: 20, vx: -95, minX: 440, maxX: 570 },
    ],
    obstacles: [
      { x: 389, y: 185, w: 22, h: 40, type: "hazard" },
      { x: 389, y: 366, w: 22, h: 44, type: "bumper" },
    ],
  },
  {
    goal: 6,
    platforms: [
      { x: 70, y: 410, w: 180, h: 36 },
      { x: 550, y: 410, w: 180, h: 36 },
      { x: 170, y: 320, w: 110, h: 20, vx: 100, minX: 110, maxX: 240 },
      { x: 520, y: 320, w: 110, h: 20, vx: -100, minX: 450, maxX: 580 },
      { x: 340, y: 255, w: 120, h: 10, bridge: true },
      { x: 190, y: 175, w: 120, h: 20 },
      { x: 490, y: 175, w: 120, h: 20 },
    ],
    obstacles: [
      { x: 389, y: 215, w: 22, h: 40, type: "bumper" },
      { x: 240, y: 135, w: 22, h: 40, type: "hazard" },
      { x: 538, y: 135, w: 22, h: 40, type: "hazard" },
    ],
  },
];

const LEVELS = [
  PHASES,
  [
    {
      goal: 4,
      platforms: [
        { x: 70, y: 410, w: 220, h: 36 },
        { x: 290, y: 410, w: 220, h: 10, bridge: true },
        { x: 510, y: 410, w: 220, h: 36 },
        { x: 280, y: 300, w: 240, h: 20, vx: 110, minX: 170, maxX: 390 },
      ],
      obstacles: [
        { x: 388, y: 366, w: 24, h: 44, type: "hazard" },
        { type: "rotator", cx: 400, cy: 255, length: 90, angle: 0, omega: 1.8 },
      ],
    },
    {
      goal: 4,
      platforms: [
        { x: 70, y: 410, w: 660, h: 36 },
        { x: 130, y: 315, w: 150, h: 20, vx: 100, minX: 90, maxX: 210 },
        { x: 520, y: 315, w: 150, h: 20, vx: -100, minX: 440, maxX: 560 },
        { x: 320, y: 220, w: 160, h: 10, bridge: true },
      ],
      obstacles: [
        { x: 260, y: 364, w: 26, h: 46, type: "bumper" },
        { x: 514, y: 364, w: 26, h: 46, type: "bumper" },
        { x: 388, y: 180, w: 24, h: 40, type: "hazard" },
        { type: "rotator", cx: 400, cy: 310, length: 110, angle: 0.5, omega: -2.1 },
      ],
    },
    {
      goal: 5,
      platforms: [
        { x: 70, y: 410, w: 200, h: 36 },
        { x: 310, y: 410, w: 180, h: 10, bridge: true },
        { x: 530, y: 410, w: 200, h: 36 },
        { x: 140, y: 300, w: 140, h: 20 },
        { x: 520, y: 300, w: 140, h: 20 },
        { x: 320, y: 205, w: 160, h: 20, vx: 130, minX: 210, maxX: 430 },
      ],
      obstacles: [
        { x: 198, y: 260, w: 24, h: 40, type: "hazard" },
        { x: 578, y: 260, w: 24, h: 40, type: "hazard" },
        { x: 388, y: 366, w: 24, h: 44, type: "bumper" },
      ],
    },
    {
      goal: 5,
      platforms: [
        { x: 70, y: 410, w: 660, h: 36 },
        { x: 110, y: 325, w: 120, h: 20, vx: 95, minX: 80, maxX: 190 },
        { x: 320, y: 260, w: 160, h: 10, bridge: true },
        { x: 530, y: 200, w: 130, h: 20, vx: -115, minX: 450, maxX: 600 },
      ],
      obstacles: [
        { x: 240, y: 364, w: 24, h: 46, type: "hazard" },
        { x: 400, y: 364, w: 24, h: 46, type: "bumper" },
        { x: 560, y: 364, w: 24, h: 46, type: "hazard" },
        { x: 388, y: 220, w: 24, h: 40, type: "bumper" },
      ],
    },
    {
      goal: 5,
      platforms: [
        { x: 70, y: 410, w: 180, h: 36 },
        { x: 250, y: 410, w: 100, h: 10, bridge: true },
        { x: 350, y: 410, w: 100, h: 36 },
        { x: 450, y: 410, w: 100, h: 10, bridge: true },
        { x: 550, y: 410, w: 180, h: 36 },
        { x: 200, y: 300, w: 140, h: 20, vx: 125, minX: 120, maxX: 280 },
        { x: 460, y: 300, w: 140, h: 20, vx: -125, minX: 380, maxX: 540 },
        { x: 330, y: 195, w: 140, h: 20 },
      ],
      obstacles: [
        { x: 388, y: 366, w: 24, h: 44, type: "hazard" },
        { x: 388, y: 155, w: 24, h: 40, type: "bumper" },
        { type: "rotator", cx: 270, cy: 240, length: 95, angle: 0, omega: 2.4 },
        { type: "rotator", cx: 530, cy: 240, length: 95, angle: 1.2, omega: -2.4 },
      ],
    },
    {
      goal: 6,
      platforms: [
        { x: 70, y: 410, w: 660, h: 36 },
        { x: 120, y: 320, w: 120, h: 20 },
        { x: 240, y: 320, w: 90, h: 10, bridge: true },
        { x: 330, y: 255, w: 140, h: 20, vx: 140, minX: 230, maxX: 430 },
        { x: 470, y: 185, w: 120, h: 20 },
        { x: 590, y: 305, w: 120, h: 20 },
      ],
      obstacles: [
        { x: 220, y: 364, w: 24, h: 46, type: "hazard" },
        { x: 390, y: 364, w: 24, h: 46, type: "hazard" },
        { x: 560, y: 364, w: 24, h: 46, type: "bumper" },
        { x: 518, y: 145, w: 24, h: 40, type: "hazard" },
      ],
    },
    {
      goal: 6,
      platforms: [
        { x: 70, y: 410, w: 170, h: 36 },
        { x: 560, y: 410, w: 170, h: 36 },
        { x: 180, y: 320, w: 120, h: 20, vx: 130, minX: 100, maxX: 260 },
        { x: 500, y: 320, w: 120, h: 20, vx: -130, minX: 420, maxX: 580 },
        { x: 330, y: 240, w: 140, h: 10, bridge: true },
        { x: 180, y: 165, w: 120, h: 20 },
        { x: 500, y: 165, w: 120, h: 20 },
      ],
      obstacles: [
        { x: 388, y: 200, w: 24, h: 40, type: "hazard" },
        { x: 228, y: 125, w: 24, h: 40, type: "bumper" },
        { x: 548, y: 125, w: 24, h: 40, type: "bumper" },
      ],
    },
    {
      goal: 7,
      platforms: [
        { x: 70, y: 410, w: 160, h: 36 },
        { x: 230, y: 410, w: 100, h: 10, bridge: true },
        { x: 330, y: 410, w: 140, h: 36 },
        { x: 470, y: 410, w: 100, h: 10, bridge: true },
        { x: 570, y: 410, w: 160, h: 36 },
        { x: 160, y: 310, w: 120, h: 20, vx: 145, minX: 90, maxX: 250 },
        { x: 520, y: 310, w: 120, h: 20, vx: -145, minX: 430, maxX: 590 },
        { x: 340, y: 225, w: 120, h: 10, bridge: true },
        { x: 330, y: 145, w: 140, h: 20, vx: 120, minX: 220, maxX: 440 },
      ],
      obstacles: [
        { x: 388, y: 366, w: 24, h: 44, type: "bumper" },
        { x: 388, y: 185, w: 24, h: 40, type: "hazard" },
        { type: "rotator", cx: 240, cy: 240, length: 105, angle: 0, omega: 2.6 },
        { type: "rotator", cx: 560, cy: 240, length: 105, angle: 1.5, omega: -2.6 },
      ],
    },
  ],
];

const DIAL = {
  cx: canvas.width - 68,
  cy: canvas.height - 68,
  r: 42,
};

const GRAVITY = 1250;
const JUMP_VELOCITY = -560;
const MOVE_ACCEL = 1900;
const MAX_SPEED = 300;
const FRICTION = 0.86;

const state = {
  running: false,
  levelIndex: 0,
  phaseIndex: 0,
  score: 0,
  attempts: 0,
  hits: 0,
  tideTime: 0,
  tideY: canvas.height,
  tideCurrent: 0,
  dialValue: 0, // -1 (left) to +1 (right)
  draggingDial: false,
  keys: new Set(),
  player: {
    x: canvas.width / 2,
    y: 380,
    vx: 0,
    vy: 0,
    radius: 16,
    onGround: false,
    pulse: 0,
  },
  target: null,
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.levels)) return parsed;
    }
  } catch (_) {}
  return {
    levels: LEVELS.map((lvl) => ({
      unlockedPhase: 1,
      bestScores: Array(lvl.length).fill(0),
    })),
  };
}

function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (_) {}
}

const progress = loadProgress();

function currentLevelProgress() {
  return progress.levels[state.levelIndex];
}

function renderPhaseGrid() {
  const lp = currentLevelProgress();
  const lvlPhases = LEVELS[state.levelIndex];
  unlockedCountEl.textContent = lp.unlockedPhase;
  phaseGridEl.innerHTML = "";
  lvlPhases.forEach((_, idx) => {
    const btn = document.createElement("button");
    const unlocked = idx < lp.unlockedPhase;
    btn.className = "phase-btn";
    btn.disabled = !unlocked;
    const best = lp.bestScores[idx] || 0;
    btn.innerHTML = `<span>P${idx + 1}</span><small>${unlocked ? (best > 0 ? best : "OPEN") : "LOCKED"}</small>`;
    if (unlocked) {
      btn.addEventListener("click", () => startPhase(idx));
    }
    phaseGridEl.appendChild(btn);
  });
}

function currentPhase() {
  return LEVELS[state.levelIndex][state.phaseIndex];
}

function spawnTarget() {
  const platforms = currentPhase().platforms;
  const plat = platforms[Math.floor(Math.random() * platforms.length)];
  const margin = 30;
  state.target = {
    x: plat.x + margin + Math.random() * Math.max(20, plat.w - margin * 2),
    y: plat.y - 26,
    radius: 20,
    glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
  };
}

function updateHud() {
  levelEl.textContent = state.levelIndex + 1;
  phaseEl.textContent = `${state.phaseIndex + 1} / ${LEVELS[state.levelIndex].length}`;
  progressEl.textContent = `${state.hits} / ${currentPhase().goal}`;
  scoreEl.textContent = state.score;
  const pct = state.attempts === 0 ? 100 : Math.round((state.hits / state.attempts) * 100);
  precisionEl.textContent = `${pct}%`;
}

function startPhase(index = 0) {
  state.phaseIndex = index;
  state.running = true;
  state.score = 0;
  state.attempts = 0;
  state.hits = 0;
  state.dialValue = 0;
  const startPlat = currentPhase().platforms[0];
  state.player.x = startPlat.x + startPlat.w / 2;
  state.player.y = startPlat.y - state.player.radius - 4;
  state.player.vx = 0;
  state.player.vy = 0;
  state.player.onGround = false;
  state.player.pulse = 0;
  spawnTarget();
  updateHud();
  titleScreen.classList.add("hidden");
  completeScreen.classList.add("hidden");
}

function startGame() {
  startPhase(currentLevelProgress().unlockedPhase - 1);
}

function completeChallenge() {
  state.running = false;
  const pct = state.attempts === 0 ? 100 : Math.round((state.hits / state.attempts) * 100);
  const lp = currentLevelProgress();
  const lvlPhases = LEVELS[state.levelIndex];

  if (state.score > (lp.bestScores[state.phaseIndex] || 0)) {
    lp.bestScores[state.phaseIndex] = state.score;
  }
  if (state.phaseIndex + 1 >= lp.unlockedPhase && state.phaseIndex + 1 < lvlPhases.length) {
    lp.unlockedPhase = state.phaseIndex + 2;
  }
  saveProgress(progress);
  renderPhaseGrid();

  finalScoreEl.textContent = state.score;
  bestPhaseScoreEl.textContent = lp.bestScores[state.phaseIndex] || state.score;
  finalPrecisionEl.textContent = `${pct}%`;

  const isLast = state.phaseIndex >= lvlPhases.length - 1;
  completeEyebrowEl.textContent = isLast
    ? `LEVEL ${state.levelIndex + 1} // ALL 8 PHASES COMPLETE`
    : `LVL ${state.levelIndex + 1} PHASE 0${state.phaseIndex + 1} // COMPLETE`;
  completeTitleEl.textContent = isLast ? `LEVEL ${state.levelIndex + 1} COMPLETE` : "PHASE CALIBRATED";
  replayBtn.textContent = isLast ? "PLAY AGAIN" : "NEXT PHASE";
  completeScreen.classList.remove("hidden");
}
  finalPrecisionEl.textContent = `${pct}%`;

  const isLast = state.phaseIndex >= PHASES.length - 1;
  completeEyebrowEl.textContent = isLast
    ? "ALL 8 PHASES // COMPLETE"
    : `PHASE 0${state.phaseIndex + 1} // COMPLETE`;
  completeTitleEl.textContent = isLast ? "BEGINNER COURSE COMPLETE" : "PHASE CALIBRATED";
  replayBtn.textContent = isLast ? "PLAY AGAIN" : "NEXT PHASE";
  completeScreen.classList.remove("hidden");
}

function stopGame() {
  state.running = false;
  renderPhaseGrid();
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
    if (state.hits >= currentPhase().goal) {
      updateHud();
      completeChallenge();
      return;
    }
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
lvl1Btn.addEventListener("click", () => {
  state.levelIndex = 0;
  lvl1Btn.classList.add("active");
  lvl2Btn.classList.remove("active");
  renderPhaseGrid();
});
lvl2Btn.addEventListener("click", () => {
  state.levelIndex = 1;
  lvl2Btn.classList.add("active");
  lvl1Btn.classList.remove("active");
  renderPhaseGrid();
});
replayBtn.addEventListener("click", () => {
  const next = state.phaseIndex >= LEVELS[state.levelIndex].length - 1 ? 0 : state.phaseIndex + 1;
  startPhase(next);
});
titleBtn.addEventListener("click", () => {
  completeScreen.classList.add("hidden");
  stopGame();
});

renderPhaseGrid();

function updateDialFromPointer(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const mx = (clientX - rect.left) * scaleX;
  const my = (clientY - rect.top) * scaleY;
  const ang = Math.atan2(my - DIAL.cy, mx - DIAL.cx);
  // Map top-hemisphere angle (-PI..0) or full angle to -1..1
  const norm = Math.max(-1, Math.min(1, Math.cos(ang)));
  state.dialValue = norm;
}

canvas.addEventListener("mousedown", (e) => {
  if (!state.running) return;
  const rect = canvas.getBoundingClientRect();
  const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
  const my = (e.clientY - rect.top) * (canvas.height / rect.height);
  if (Math.hypot(mx - DIAL.cx, my - DIAL.cy) <= DIAL.r + 12) {
    state.draggingDial = true;
    updateDialFromPointer(e.clientX, e.clientY);
  }
});

window.addEventListener("mousemove", (e) => {
  if (state.draggingDial) {
    updateDialFromPointer(e.clientX, e.clientY);
  }
});

window.addEventListener("mouseup", () => {
  state.draggingDial = false;
});

let lastTime = performance.now();

function update(dt) {
  if (!state.running) return;

  const p = state.player;

  // Update changing tide (oscillates between y=465 and y=335)
  state.tideTime += dt;
  const tideWave = Math.sin(state.tideTime * 0.55);
  const tideSlope = Math.cos(state.tideTime * 0.55);
  state.tideY = 400 - tideWave * 65;
  state.tideCurrent = tideSlope * 95;

  if (tideWave > 0.45) {
    tideEl.textContent = "HIGH";
  } else if (tideWave < -0.45) {
    tideEl.textContent = "LOW";
  } else {
    tideEl.textContent = tideSlope > 0 ? "RISING" : "EBBING";
  }

  // Update moving platforms (slowed when submerged in tide)
  for (const plat of currentPhase().platforms) {
    plat.dx = 0;
    if (plat.vx) {
      const submerged = plat.y + plat.h > state.tideY;
      const speedFactor = submerged ? 0.45 : 1;
      const nextX = plat.x + plat.vx * speedFactor * dt;
      if (nextX <= plat.minX) {
        plat.dx = plat.minX - plat.x;
        plat.x = plat.minX;
        plat.vx = Math.abs(plat.vx);
      } else if (nextX >= plat.maxX) {
        plat.dx = plat.maxX - plat.x;
        plat.x = plat.maxX;
        plat.vx = -Math.abs(plat.vx);
      } else {
        plat.dx = nextX - plat.x;
        plat.x = nextX;
      }
    }
  }

  // Dial rotation with Q / E
  if (state.keys.has("q")) state.dialValue = Math.max(-1, state.dialValue - 1.8 * dt);
  if (state.keys.has("e")) state.dialValue = Math.min(1, state.dialValue + 1.8 * dt);

  // Smooth horizontal acceleration & friction (keyboard + dial guide)
  let moveDir = 0;
  if (state.keys.has("a") || state.keys.has("arrowleft")) moveDir -= 1;
  if (state.keys.has("d") || state.keys.has("arrowright")) moveDir += 1;
  if (moveDir === 0 && Math.abs(state.dialValue) > 0.08) {
    moveDir = state.dialValue;
  }

  if (moveDir !== 0) {
    p.vx += moveDir * MOVE_ACCEL * dt;
    p.vx = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, p.vx));
  } else {
    p.vx *= Math.pow(FRICTION, dt * 60);
    if (Math.abs(p.vx) < 2) p.vx = 0;
  }

  // Jump when grounded
  if ((state.keys.has("w") || state.keys.has("arrowup")) && p.onGround) {
    p.vy = JUMP_VELOCITY;
    p.onGround = false;
  }

  // Gravity & tide buoyancy/current when submerged
  const inTide = p.y + p.radius > state.tideY;
  if (inTide) {
    p.vy += GRAVITY * 0.45 * dt;
    p.vx += state.tideCurrent * dt;
    p.vx *= Math.pow(0.92, dt * 60);
  } else {
    p.vy += GRAVITY * dt;
  }

  const prevBottom = p.y + p.radius;
  p.x += p.vx * dt;
  p.y += p.vy * dt;

  // Horizontal bounds
  if (p.x - p.radius < 0) {
    p.x = p.radius;
    p.vx = 0;
  } else if (p.x + p.radius > canvas.width) {
    p.x = canvas.width - p.radius;
    p.vx = 0;
  }

  // Platform collision detection (landing on top)
  p.onGround = false;
  if (p.vy >= 0) {
    for (const plat of currentPhase().platforms) {
      const withinX = p.x + p.radius * 0.6 > plat.x && p.x - p.radius * 0.6 < plat.x + plat.w;
      const crossedTop = prevBottom <= plat.y + 4 && p.y + p.radius >= plat.y;
      if (withinX && crossedTop) {
        p.y = plat.y - p.radius;
        p.vy = 0;
        p.onGround = true;
        if (plat.dx) p.x += plat.dx;
        break;
      }
    }
  }

  // Obstacle collision detection (AABB vs circle & rotating beams)
  for (const obs of currentPhase().obstacles) {
    if (obs.type === "rotator") {
      obs.angle += obs.omega * dt;
      const half = obs.length / 2;
      const cos = Math.cos(obs.angle);
      const sin = Math.sin(obs.angle);
      const x1 = obs.cx - cos * half;
      const y1 = obs.cy - sin * half;
      const x2 = obs.cx + cos * half;
      const y2 = obs.cy + sin * half;

      const abx = x2 - x1;
      const aby = y2 - y1;
      const t = Math.max(0, Math.min(1, ((p.x - x1) * abx + (p.y - y1) * aby) / (abx * abx + aby * aby)));
      const cx = x1 + t * abx;
      const cy = y1 + t * aby;
      const dx = p.x - cx;
      const dy = p.y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < p.radius + 5 && dist > 0) {
        const nx = dx / dist;
        const ny = dy / dist;
        p.x += nx * (p.radius + 5 - dist);
        p.y += ny * (p.radius + 5 - dist);
        p.vx = nx * 320;
        p.vy = Math.min(-220, ny * 320);
      }
      continue;
    }

    const closestX = Math.max(obs.x, Math.min(p.x, obs.x + obs.w));
    const closestY = Math.max(obs.y, Math.min(p.y, obs.y + obs.h));
    const dx = p.x - closestX;
    const dy = p.y - closestY;
    const dist = Math.hypot(dx, dy);
    if (dist < p.radius && dist > 0) {
      if (obs.type === "hazard") {
        const startPlat = currentPhase().platforms[0];
        p.x = startPlat.x + startPlat.w / 2;
        p.y = startPlat.y - p.radius - 4;
        p.vx = 0;
        p.vy = 0;
        break;
      }
      const overlap = p.radius - dist;
      const nx = dx / dist;
      const ny = dy / dist;
      p.x += nx * overlap;
      p.y += ny * overlap;
      if (obs.type === "bumper") {
        p.vx = nx * 360;
        p.vy = Math.min(-240, ny * 360);
      } else if (Math.abs(nx) > Math.abs(ny)) {
        p.vx = -p.vx * 0.4;
      } else if (ny < 0) {
        p.vy = 0;
        p.onGround = true;
      } else {
        p.vy = 0;
      }
    }
  }

  // Floor safety bound
  if (p.y + p.radius > canvas.height) {
    p.y = canvas.height - p.radius;
    p.vy = 0;
    p.onGround = true;
  }

  if (p.pulse > 0) {
    p.pulse = Math.max(0, p.pulse - dt * 3);
  }
}

function drawSandstoneEnvironment() {
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  if (state.levelIndex === 1) {
    grad.addColorStop(0, "#8c583a");
    grad.addColorStop(0.5, "#6b3e26");
    grad.addColorStop(1, "#4a2818");
  } else {
    grad.addColorStop(0, "#d6b48a");
    grad.addColorStop(0.5, "#c59b6d");
    grad.addColorStop(1, "#a67c52");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle sandstone strata lines
  ctx.strokeStyle = state.levelIndex === 1 ? "rgba(255, 190, 140, 0.12)" : "rgba(92, 61, 34, 0.14)";
  ctx.lineWidth = 1;
  for (let y = 24; y < canvas.height; y += 28) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y + (y % 56 === 0 ? 4 : -4));
    ctx.stroke();
  }
}

function drawMarblePlatforms() {
  for (const plat of currentPhase().platforms) {
    const { x: px, y: py, w: pw, h: ph } = plat;

    // Platform drop shadow
    ctx.fillStyle = "rgba(43, 33, 24, 0.35)";
    ctx.fillRect(px + 4, py + 6, pw, ph);

    // Marble base
    const mGrad = ctx.createLinearGradient(px, py, px + pw, py + ph);
    mGrad.addColorStop(0, "#f5f3ef");
    mGrad.addColorStop(0.5, "#e7e2d8");
    mGrad.addColorStop(1, "#d8d0c3");
    ctx.fillStyle = mGrad;
    ctx.fillRect(px, py, pw, ph);

    // Marble vein
    ctx.strokeStyle = "rgba(130, 122, 110, 0.24)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(px + 14, py + ph * 0.45);
    ctx.quadraticCurveTo(px + pw * 0.5, py + ph * 0.85, px + pw - 14, py + ph * 0.35);
    ctx.stroke();

    // Platform border
    ctx.strokeStyle = plat.bridge ? "#b45309" : "#8c7a66";
    ctx.lineWidth = plat.bridge ? 2 : 2.5;
    ctx.strokeRect(px, py, pw, ph);
  }
}

function drawObstacles() {
  for (const obs of currentPhase().obstacles) {
    if (obs.type === "rotator") {
      const half = obs.length / 2;
      const cos = Math.cos(obs.angle);
      const sin = Math.sin(obs.angle);
      ctx.strokeStyle = "#f97316";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(obs.cx - cos * half, obs.cy - sin * half);
      ctx.lineTo(obs.cx + cos * half, obs.cy + sin * half);
      ctx.stroke();

      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.arc(obs.cx, obs.cy, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineCap = "butt";
      continue;
    }
    if (obs.type === "bumper") {
      ctx.fillStyle = "#0284c7";
      ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
      ctx.strokeStyle = "#e0f2fe";
    } else if (obs.type === "hazard") {
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
      ctx.strokeStyle = "#7f1d1d";
    } else {
      ctx.fillStyle = "#5c3d22";
      ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
      ctx.strokeStyle = "#3b2614";
    }
    ctx.lineWidth = 2;
    ctx.strokeRect(obs.x, obs.y, obs.w, obs.h);
  }
}

function drawMicrometerDial() {
  const { cx, cy, r } = DIAL;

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

  // Needle angle reflects dialValue (-1..1)
  const needleAngle = -Math.PI / 2 + state.dialValue * (Math.PI * 0.65);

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

function drawTide() {
  if (state.tideY >= canvas.height) return;
  const grad = ctx.createLinearGradient(0, state.tideY, 0, canvas.height);
  grad.addColorStop(0, "rgba(14, 165, 233, 0.35)");
  grad.addColorStop(1, "rgba(3, 105, 161, 0.6)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, state.tideY, canvas.width, canvas.height - state.tideY);

  ctx.strokeStyle = "rgba(186, 230, 253, 0.65)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, state.tideY);
  ctx.lineTo(canvas.width, state.tideY);
  ctx.stroke();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawSandstoneEnvironment();
  drawMarblePlatforms();
  drawObstacles();
  drawTide();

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

  // Update moving platforms
  for (const plat of currentPhase().platforms) {
    plat.dx = 0;
    if (plat.vx) {
      const nextX = plat.x + plat.vx * dt;
      if (nextX <= plat.minX) {
        plat.dx = plat.minX - plat.x;
        plat.x = plat.minX;
        plat.vx = Math.abs(plat.vx);
      } else if (nextX >= plat.maxX) {
        plat.dx = plat.maxX - plat.x;
        plat.x = plat.maxX;
        plat.vx = -Math.abs(plat.vx);
      } else {
        plat.dx = nextX - plat.x;
        plat.x = nextX;
      }
    }
  }
  const sphereGrad = ctx.createRadialGradient(
    p.x - p.radius * 0.35,
    p.y - p.radius * 0.35,
    2,
    p.x,
    p.y,
    p.radius
  );
  sphereGrad.addColorStop(0, "#e0f2fe");
  sphereGrad.addColorStop(0.6, p.pulse > 0 ? "#22c55e" : "#0284c7");
  sphereGrad.addColorStop(1, "#0c4a6e");

  ctx.fillStyle = sphereGrad;
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.radius + p.pulse * 4, 0, Math.PI * 2);
  ctx.fill();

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
