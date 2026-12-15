// main.js — the game state machine: menu, playing, level clear, whole-game win.
// Owns the timer, the score, hints, stars, and the wiring between the canvas,
// the input handlers and the overlays.

import { LEVELS, levelById } from './differences.js';
import { createInput } from './input.js';
import { CANVAS_WIDTH, CANVAS_HEIGHT, drawGame, panelAt, updateHud, showToast, formatTime } from './render.js';
import {
  ensureAudio, setMuted, isMuted,
  playFindChime, playWrongBuzz, playClick, playHintSound, playWinArpeggio, playLevelClear,
} from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

const game = {
  screen: 'menu', // menu | playing | level-clear | win
  levelId: 0,
  level: LEVELS[0],
  found: new Map(), // diff id -> { diff, at }
  hint: null, // { diff, until }
  hintsLeft: 3,
  score: 0,
  totalScore: 0,
  stars: [0, 0, 0],
  elapsedSeconds: 0,
  penaltySeconds: 0,
  startedAt: 0,
  shakePanel: -1,
  shakeUntil: 0,
  crosshair: { x: 300, y: 200, visible: false },
  levelStartScore: 0,
};

function starsFor(elapsed, par) {
  if (elapsed <= par) return 3;
  if (elapsed <= par * 1.6) return 2;
  return 1;
}

function starRow(count) {
  return '\u2605'.repeat(count) + '\u2606'.repeat(3 - count);
}

function startLevel(levelId) {
  game.levelId = levelId;
  game.level = levelById(levelId);
  game.found = new Map();
  game.hint = null;
  game.hintsLeft = 3;
  game.elapsedSeconds = 0;
  game.penaltySeconds = 0;
  game.startedAt = performance.now();
  game.shakePanel = -1;
  game.screen = 'playing';
  game.levelStartScore = game.score;
  hideOverlays();
  updateHud(game);
  showToast(`${game.level.name} — find ${game.level.diffs.length} differences!`);
}

function startGame() {
  game.score = 0;
  game.totalScore = 0;
  game.stars = [0, 0, 0];
  startLevel(0);
}

function hideOverlays() {
  for (const id of ['menu', 'level-clear', 'win']) {
    const el = document.getElementById(`overlay-${id}`);
    if (el) el.classList.add('hidden');
  }
}

function showOverlay(id) {
  hideOverlays();
  const el = document.getElementById(`overlay-${id}`);
  if (el) el.classList.remove('hidden');
}

function backToMenu() {
  game.screen = 'menu';
  game.found = new Map();
  game.hint = null;
  game.elapsedSeconds = 0;
  game.score = 0;
  showOverlay('menu');
  updateHud(game);
}

function nearestUnfound(localX, localY) {
  let best = null;
  let bestDist = Infinity;
  for (const diff of game.level.diffs) {
    if (game.found.has(diff.id)) continue;
    const dx = localX - diff.x;
    const dy = localY - diff.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const reach = diff.r + 16;
    if (dist <= reach && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }
  return best;
}

function markAt(canvasX, canvasY) {
  if (game.screen !== 'playing') return;
  ensureAudio();
  const spot = panelAt(canvasX, canvasY);
  if (!spot) return;
  const diff = nearestUnfound(spot.x, spot.y);
  if (diff) {
    game.found.set(diff.id, { diff, at: performance.now() });
    const quickBonus = Math.max(0, 40 - Math.floor(game.elapsedSeconds / 3));
    game.score += 100 + quickBonus;
    playFindChime();
    showToast(`Found it! ${diff.clue}`);
    if (game.found.size === game.level.diffs.length) {
      finishLevel();
    }
    updateHud(game);
  } else {
    game.penaltySeconds += 5;
    game.score = Math.max(0, game.score - 25);
    game.shakePanel = spot.panel;
    game.shakeUntil = performance.now() + 320;
    playWrongBuzz();
    showToast('Not quite — that spot matches. +5s penalty.');
    updateHud(game);
  }
}

function finishLevel() {
  const elapsed = game.elapsedSeconds;
  const stars = starsFor(elapsed, game.level.parSeconds);
  game.stars[game.levelId] = stars;
  const timeBonus = Math.max(0, Math.round((game.level.parSeconds - elapsed) * 5));
  const hintBonus = game.hintsLeft * 25;
  game.score += timeBonus + hintBonus;
  updateHud(game);
  if (game.levelId >= LEVELS.length - 1) {
    game.totalScore = game.score;
    game.screen = 'win';
    playWinArpeggio();
    document.getElementById('win-stars').textContent = starRow(stars);
    document.getElementById('win-score').textContent = `Total score ${game.totalScore}`;
    document.getElementById('win-time').textContent = `Last scene cleared in ${formatTime(elapsed)}`;
    document.getElementById('win-detail').textContent =
      `All three scenes cleared — ${game.stars.reduce((a, b) => a + b, 0)} of 9 stars.`;
    showOverlay('win');
  } else {
    game.screen = 'level-clear';
    playLevelClear();
    document.getElementById('clear-stars').textContent = starRow(stars);
    document.getElementById('clear-title').textContent = `${game.level.name} cleared!`;
    document.getElementById('clear-detail').textContent =
      `Time ${formatTime(elapsed)}  ·  time bonus +${timeBonus}  ·  hint bonus +${hintBonus}  ·  score ${game.score}`;
    const nextBtn = document.getElementById('btn-next');
    nextBtn.textContent = `Next scene: ${LEVELS[game.levelId + 1].name} \u203A`;
    showOverlay('level-clear');
  }
}

function useHint() {
  if (game.screen !== 'playing') return;
  if (game.hintsLeft <= 0) {
    showToast('No hints left in this scene.');
    return;
  }
  const remaining = game.level.diffs.filter((d) => !game.found.has(d.id));
  if (remaining.length === 0) return;
  const diff = remaining[Math.floor(Math.random() * remaining.length)];
  game.hintsLeft -= 1;
  game.hint = { diff, until: performance.now() + 2600 };
  playHintSound();
  updateHud(game);
  showToast('Hint: look where the gold ring pulses\u2026');
}

function restartLevel() {
  if (game.screen === 'playing' || game.screen === 'level-clear') {
    game.score = game.levelStartScore;
    startLevel(game.levelId);
  }
}

function tick() {
  if (game.screen === 'playing') {
    game.elapsedSeconds = (performance.now() - game.startedAt) / 1000 + game.penaltySeconds;
  }
  drawGame(ctx, game, performance.now());
  updateHud(game);
  requestAnimationFrame(tick);
}

// ---- input wiring ---------------------------------------------------------

createInput(canvas, {
  onMark: (x, y) => markAt(x, y),
  onCrosshairMove: (crosshair) => {
    game.crosshair = crosshair;
  },
  onHint: () => useHint(),
  onRestart: () => restartLevel(),
  onLevelKey: (levelId) => {
    if (game.screen === 'menu') {
      playClick();
      startGame();
      startLevel(levelId);
      game.score = 0;
    }
  },
  onEscape: () => {
    if (game.screen === 'playing' || game.screen === 'level-clear') backToMenu();
  },
});

// ---- buttons and menu -----------------------------------------------------

function bindButton(id, fn) {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', () => {
    ensureAudio();
    playClick();
    fn();
  });
}

bindButton('btn-hint', () => useHint());
bindButton('btn-restart', () => restartLevel());
bindButton('btn-menu', () => backToMenu());
bindButton('btn-next', () => startLevel(game.levelId + 1));
bindButton('btn-play-again', () => startGame());
bindButton('btn-menu-win', () => backToMenu());
bindButton('btn-sound', () => {
  setMuted(!isMuted());
  document.getElementById('btn-sound').textContent = isMuted() ? 'Sound: off' : 'Sound: on';
});

document.querySelectorAll('[data-level]').forEach((btn) => {
  btn.addEventListener('click', () => {
    ensureAudio();
    playClick();
    const levelId = Number(btn.getAttribute('data-level'));
    game.score = 0;
    game.totalScore = 0;
    game.stars = [0, 0, 0];
    startLevel(levelId);
  });
});

bindButton('btn-play', () => startGame());

// Menu preview: draw the first scene behind the menu so the page never looks blank.
game.level = LEVELS[0];
game.screen = 'menu';
updateHud(game);
tick();
