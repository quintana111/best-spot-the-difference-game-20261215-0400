// render.js — paints the two panels, the found markers, the hint pulse,
// the crosshair and the shake, and keeps the HUD text up to date.
// Panel geometry: two 560x400 pictures with a gap between them, labels above.

import { drawScene } from './scenes.js';
import { PANEL_WIDTH, PANEL_HEIGHT } from './differences.js';

export const CANVAS_WIDTH = 1180;
export const CANVAS_HEIGHT = 440;
export const PANEL_TOP = 24;
export const PANEL_LEFT_X = 10;
export const PANEL_RIGHT_X = 610;
export const PANEL_GAP = 40;

export function panelAt(canvasX, canvasY) {
  if (canvasY < PANEL_TOP || canvasY > PANEL_TOP + PANEL_HEIGHT) return null;
  if (canvasX >= PANEL_LEFT_X && canvasX < PANEL_LEFT_X + PANEL_WIDTH) {
    return { panel: 0, x: canvasX - PANEL_LEFT_X, y: canvasY - PANEL_TOP };
  }
  if (canvasX >= PANEL_RIGHT_X && canvasX < PANEL_RIGHT_X + PANEL_WIDTH) {
    return { panel: 1, x: canvasX - PANEL_RIGHT_X, y: canvasY - PANEL_TOP };
  }
  return null;
}

export function panelOrigin(panel) {
  return panel === 0
    ? { x: PANEL_LEFT_X, y: PANEL_TOP }
    : { x: PANEL_RIGHT_X, y: PANEL_TOP };
}

function drawPanelLabel(ctx, x, text) {
  ctx.fillStyle = '#f4ead6';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, 12);
}

function drawFoundMarker(ctx, origin, diff, ageMs) {
  const pop = ageMs < 260 ? 1 + (1 - ageMs / 260) * 0.35 : 1;
  const cx = origin.x + diff.x;
  const cy = origin.y + diff.y;
  const r = (diff.r + 10) * pop;
  ctx.save();
  ctx.strokeStyle = '#2fae5f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.stroke();
  // Little tick inside the ring
  ctx.strokeStyle = '#2fae5f';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 8, cy);
  ctx.lineTo(cx - 2, cy + 6);
  ctx.lineTo(cx + 9, cy - 7);
  ctx.stroke();
  ctx.restore();
}

function drawHintPulse(ctx, origin, diff, now) {
  const phase = (now % 900) / 900;
  const r = diff.r + 6 + phase * 16;
  ctx.save();
  ctx.globalAlpha = 0.9 - phase * 0.7;
  ctx.strokeStyle = '#f2b705';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(origin.x + diff.x, origin.y + diff.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawCrosshair(ctx, crosshair) {
  if (!crosshair.visible) return;
  const { x, y } = crosshair;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.95)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 18, y);
  ctx.lineTo(x - 7, y);
  ctx.moveTo(x + 7, y);
  ctx.lineTo(x + 18, y);
  ctx.moveTo(x, y - 18);
  ctx.lineTo(x, y - 7);
  ctx.moveTo(x, y + 7);
  ctx.lineTo(x, y + 18);
  ctx.stroke();
  ctx.fillStyle = '#f2b705';
  ctx.beginPath();
  ctx.arc(x, y, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawGame(ctx, game, now) {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.fillStyle = '#241a12';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  drawPanelLabel(ctx, PANEL_LEFT_X, 'PICTURE A  —  find the differences');
  drawPanelLabel(ctx, PANEL_RIGHT_X, 'PICTURE B  —  spot what changed');

  for (let panel = 0; panel < 2; panel++) {
    const origin = panelOrigin(panel);
    let shakeX = 0;
    if (game.shakePanel === panel && now < game.shakeUntil) {
      shakeX = Math.sin(now / 28) * 6 * (1 - (now - (game.shakeUntil - 320)) / 320);
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(origin.x, PANEL_TOP, PANEL_WIDTH, PANEL_HEIGHT);
    ctx.clip();
    ctx.translate(origin.x + shakeX, PANEL_TOP);
    drawScene(ctx, game.levelId, panel === 1);
    ctx.restore();

    // Frame around the panel
    ctx.save();
    ctx.strokeStyle = game.shakePanel === panel && now < game.shakeUntil ? '#d94f3d' : '#c9a86a';
    ctx.lineWidth = 3;
    ctx.strokeRect(origin.x + shakeX, PANEL_TOP, PANEL_WIDTH, PANEL_HEIGHT);
    ctx.restore();

    // Markers for found differences, on both panels
    for (const found of game.found.values()) {
      drawFoundMarker(ctx, { x: origin.x + shakeX, y: PANEL_TOP }, found.diff, now - found.at);
    }
    // Hint pulse, on both panels
    if (game.hint && now < game.hint.until) {
      drawHintPulse(ctx, { x: origin.x + shakeX, y: PANEL_TOP }, game.hint.diff, now);
    }
  }

  drawCrosshair(ctx, game.crosshair);
}

export function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const rest = s % 60;
  return `${m}:${String(rest).padStart(2, '0')}`;
}

export function updateHud(game) {
  const level = game.level;
  const remaining = level.diffs.length - game.found.size;
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText('hud-level', `${level.name}  ·  ${level.difficulty}`);
  setText('hud-counter', `${remaining} of ${level.diffs.length} left`);
  setText('hud-timer', formatTime(game.elapsedSeconds));
  setText('hud-score', `Score ${game.score}`);
  setText('hud-hints', `Hints ${game.hintsLeft}`);
  const hintBtn = document.getElementById('btn-hint');
  if (hintBtn) hintBtn.disabled = game.hintsLeft <= 0 || remaining === 0;
  const bar = document.getElementById('hud-progress');
  if (bar) bar.style.width = `${(game.found.size / level.diffs.length) * 100}%`;
}

export function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}
