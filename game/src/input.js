// input.js — mouse and keyboard handling for the hunt.
// The crosshair lives in canvas coordinates; arrow keys move it, Enter or
// Space marks the spot under it, H asks for a hint, R restarts the level,
// and 1 / 2 / 3 pick a level from the menu. Clicking a panel marks there.

export function createInput(canvas, callbacks) {
  const state = {
    crosshair: { x: 300, y: 200, visible: false, panel: 0 },
    keysDown: new Set(),
  };

  function canvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    };
  }

  function moveCrosshair(dx, dy) {
    state.crosshair.visible = true;
    state.crosshair.x = Math.max(8, Math.min(canvas.width - 8, state.crosshair.x + dx));
    state.crosshair.y = Math.max(8, Math.min(canvas.height - 8, state.crosshair.y + dy));
    callbacks.onCrosshairMove(state.crosshair);
  }

  canvas.addEventListener('mousemove', (event) => {
    const point = canvasPoint(event);
    state.crosshair.x = point.x;
    state.crosshair.y = point.y;
    state.crosshair.visible = true;
    callbacks.onCrosshairMove(state.crosshair);
  });

  canvas.addEventListener('mouseleave', () => {
    state.crosshair.visible = false;
    callbacks.onCrosshairMove(state.crosshair);
  });

  canvas.addEventListener('click', (event) => {
    const point = canvasPoint(event);
    state.crosshair.x = point.x;
    state.crosshair.y = point.y;
    state.crosshair.visible = true;
    callbacks.onMark(point.x, point.y);
  });

  window.addEventListener('keydown', (event) => {
    if (event.repeat && !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    const step = event.shiftKey ? 28 : 12;
    switch (event.key) {
      case 'ArrowLeft':
        moveCrosshair(-step, 0);
        event.preventDefault();
        break;
      case 'ArrowRight':
        moveCrosshair(step, 0);
        event.preventDefault();
        break;
      case 'ArrowUp':
        moveCrosshair(0, -step);
        event.preventDefault();
        break;
      case 'ArrowDown':
        moveCrosshair(0, step);
        event.preventDefault();
        break;
      case 'Enter':
      case ' ':
        if (state.crosshair.visible) callbacks.onMark(state.crosshair.x, state.crosshair.y);
        event.preventDefault();
        break;
      case 'h':
      case 'H':
        callbacks.onHint();
        break;
      case 'r':
      case 'R':
        callbacks.onRestart();
        break;
      case '1':
      case '2':
      case '3':
        callbacks.onLevelKey(Number(event.key) - 1);
        break;
      case 'Escape':
        callbacks.onEscape();
        break;
      default:
        break;
    }
  });

  return state;
}
