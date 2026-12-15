// scenes.js — every picture is drawn procedurally on canvas, no images.
// drawScene(ctx, levelId, right) paints one panel. When `right` is true the
// panel shows the changed version of each difference; the left panel always
// shows the base version. Both panels share the same layout, so the hunt is
// about the details, never the composition.

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function circle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
}

function fillCircle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  circle(ctx, x, y, r);
  ctx.fill();
}

function line(ctx, x1, y1, x2, y2, colour, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width || 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function star(ctx, x, y, r, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (i * Math.PI) / points - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

// ---------------------------------------------------------------- level 0
// The Rainy Bookshop Cafe: warm evening, rain on the window, a cat by the rug.

function drawBookshop(ctx, right) {
  // Wall and floor
  ctx.fillStyle = '#f2dfc0';
  ctx.fillRect(0, 0, 560, 400);
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(0, 330, 560, 70);
  ctx.fillStyle = '#a06a3e';
  for (let x = 0; x < 560; x += 56) ctx.fillRect(x, 330, 3, 70);

  // Rainy window, top left
  ctx.fillStyle = '#2c3e63';
  ctx.fillRect(36, 28, 150, 128);
  ctx.fillStyle = '#31456e';
  ctx.fillRect(44, 36, 134, 112);
  fillCircle(ctx, 76, 66, 16, '#f6e27a'); // moon
  fillCircle(ctx, 66, 60, 14, '#31456e');
  ctx.strokeStyle = 'rgba(200,220,255,0.7)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const rx = 56 + i * 14;
    line(ctx, rx, 96 + (i % 3) * 8, rx - 5, 116 + (i % 3) * 8, 'rgba(200,220,255,0.7)', 2);
  }
  ctx.strokeStyle = '#6b4a26';
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 28, 150, 128);
  line(ctx, 111, 28, 111, 156, '#6b4a26', 5);
  line(ctx, 36, 92, 186, 92, '#6b4a26', 5);

  // Framed picture of a teapot
  ctx.fillStyle = '#7a4a21';
  ctx.fillRect(216, 40, 74, 56);
  ctx.fillStyle = '#ffe9b8';
  ctx.fillRect(222, 46, 62, 44);
  ctx.fillStyle = '#c65b4e';
  ctx.beginPath();
  ctx.ellipse(253, 70, 14, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(250, 56, 6, 8);

  // Wall clock — the hands differ between panels
  fillCircle(ctx, 472, 62, 26, '#fff8e6');
  ctx.strokeStyle = '#5a3a1a';
  ctx.lineWidth = 4;
  circle(ctx, 472, 62, 26);
  ctx.stroke();
  ctx.strokeStyle = '#2b2118';
  ctx.lineWidth = 3;
  if (!right) {
    line(ctx, 472, 62, 472, 44, '#2b2118', 3); // 12
    line(ctx, 472, 62, 490, 62, '#2b2118', 3); // 3
  } else {
    line(ctx, 472, 62, 472, 80, '#2b2118', 3); // 6
    line(ctx, 472, 62, 466, 78, '#2b2118', 3); // ~7
  }
  fillCircle(ctx, 472, 62, 3, '#2b2118');

  // Bookshelf, right side
  ctx.fillStyle = '#6b4a26';
  ctx.fillRect(396, 120, 140, 150);
  const shelfColours = ['#b8443a', '#3a6ea5', '#4d8a4d', '#d9a441', '#7a5aa5', '#c65b4e'];
  for (let row = 0; row < 3; row++) {
    const sy = 132 + row * 46;
    ctx.fillStyle = '#e8d3a8';
    ctx.fillRect(404, sy, 124, 34);
    for (let b = 0; b < 6; b++) {
      const bx = 406 + b * 21;
      // The missing book: right panel skips the third book on the middle row.
      if (right && row === 1 && b === 2) continue;
      ctx.fillStyle = shelfColours[(row * 6 + b) % shelfColours.length];
      ctx.fillRect(bx, sy + 2, 18, 32);
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.fillRect(bx + 3, sy + 6, 12, 3);
    }
    ctx.fillStyle = '#6b4a26';
    ctx.fillRect(404, sy + 34, 124, 6);
  }

  // Rug
  ctx.fillStyle = '#b8443a';
  rr(ctx, 180, 330, 220, 52, 10);
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  rr(ctx, 196, 340, 188, 32, 8);
  ctx.fill();

  // Table with teapot and mugs
  ctx.fillStyle = '#7a4a21';
  ctx.fillRect(140, 246, 280, 14);
  ctx.fillRect(160, 260, 12, 70);
  ctx.fillRect(388, 260, 12, 70);
  // Teapot
  ctx.fillStyle = '#3a6ea5';
  ctx.beginPath();
  ctx.ellipse(280, 232, 26, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(274, 206, 12, 10);
  line(ctx, 254, 228, 240, 216, '#3a6ea5', 6);
  // Mug — red on the left panel, teal on the right
  ctx.fillStyle = right ? '#2e8b8b' : '#c0392b';
  rr(ctx, 182, 232, 28, 26, 5);
  ctx.fill();
  ctx.strokeStyle = right ? '#2e8b8b' : '#c0392b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(212, 245, 8, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  // Second mug, same on both sides
  ctx.fillStyle = '#d9a441';
  rr(ctx, 330, 234, 26, 24, 5);
  ctx.fill();

  // Potted plant, bottom left — the right panel grows one more leaf
  ctx.fillStyle = '#b8443a';
  ctx.beginPath();
  ctx.moveTo(66, 300);
  ctx.lineTo(102, 300);
  ctx.lineTo(96, 330);
  ctx.lineTo(72, 330);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4d8a4d';
  const leaves = right ? 4 : 3;
  for (let i = 0; i < leaves; i++) {
    const lx = 70 + i * 11;
    ctx.beginPath();
    ctx.ellipse(lx, 282 - (i % 2) * 8, 7, 18, (i - 1.5) * 0.35, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sleeping cat on the rug — its tail curls differently
  ctx.fillStyle = '#e8a34c';
  ctx.beginPath();
  ctx.ellipse(300, 352, 34, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  fillCircle(ctx, 268, 344, 13, '#e8a34c');
  ctx.fillStyle = '#e8a34c';
  ctx.beginPath();
  ctx.moveTo(258, 334);
  ctx.lineTo(262, 322);
  ctx.lineTo(268, 332);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(272, 332);
  ctx.lineTo(278, 322);
  ctx.lineTo(280, 334);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#c47f2e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  if (!right) {
    ctx.moveTo(330, 352);
    ctx.quadraticCurveTo(352, 348, 348, 326); // tail curled up
  } else {
    ctx.moveTo(330, 352);
    ctx.quadraticCurveTo(350, 360, 344, 372); // tail resting down
  }
  ctx.stroke();
  ctx.fillStyle = '#2b2118';
  fillCircle(ctx, 264, 344, 1.6, '#2b2118');
}

// ---------------------------------------------------------------- level 1
// The Sunny Garden Tea Party: morning sun, tea under the apple tree.

function drawGarden(ctx, right) {
  // Sky and sun — the right panel's sun has fewer rays
  const sky = ctx.createLinearGradient(0, 0, 0, 400);
  sky.addColorStop(0, '#aee3ff');
  sky.addColorStop(0.7, '#dff5d8');
  sky.addColorStop(1, '#cfe8b0');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 560, 400);
  fillCircle(ctx, 88, 66, 26, '#ffd94d');
  ctx.strokeStyle = '#f2b705';
  ctx.lineWidth = 4;
  const rays = right ? 4 : 8;
  for (let i = 0; i < rays; i++) {
    const a = (i * Math.PI * 2) / 8;
    line(ctx, 88 + Math.cos(a) * 32, 66 + Math.sin(a) * 32, 88 + Math.cos(a) * 44, 66 + Math.sin(a) * 44, '#f2b705', 4);
  }
  // Clouds
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(240, 60, 44, 16, 0, 0, Math.PI * 2);
  ctx.ellipse(272, 52, 30, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(430, 44, 36, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  // Grass
  ctx.fillStyle = '#7cc46a';
  ctx.fillRect(0, 300, 560, 100);
  ctx.fillStyle = '#68b356';
  for (let x = 10; x < 560; x += 34) {
    ctx.beginPath();
    ctx.moveTo(x, 330);
    ctx.lineTo(x + 5, 312);
    ctx.lineTo(x + 10, 330);
    ctx.closePath();
    ctx.fill();
  }

  // Apple tree, right — each canopy puff filled on its own so the overlaps stay solid
  ctx.fillStyle = '#7a4a21';
  ctx.fillRect(452, 150, 22, 150);
  ctx.fillStyle = '#4d8a4d';
  fillCircle(ctx, 430, 130, 52, '#4d8a4d');
  fillCircle(ctx, 500, 120, 48, '#4d8a4d');
  fillCircle(ctx, 466, 82, 50, '#4d8a4d');
  // Apples — the right panel is missing the one at (470, 92)
  const apples = [[440, 108], [470, 92], [498, 112], [452, 140]];
  apples.forEach(([ax, ay]) => {
    if (right && ax === 470 && ay === 92) return;
    fillCircle(ctx, ax, ay, 7, '#d94f3d');
    line(ctx, ax, ay - 7, ax + 3, ay - 12, '#3a6b2e', 2);
  });
  // Bird on the branch — only on the right panel
  if (right) {
    ctx.fillStyle = '#3a6ea5';
    ctx.beginPath();
    ctx.ellipse(428, 118, 12, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    fillCircle(ctx, 417, 112, 5, '#3a6ea5');
    ctx.fillStyle = '#f2b705';
    ctx.beginPath();
    ctx.moveTo(412, 112);
    ctx.lineTo(406, 114);
    ctx.lineTo(412, 116);
    ctx.closePath();
    ctx.fill();
  }

  // Butterfly — only on the right panel
  if (right) {
    ctx.fillStyle = '#b45fd0';
    ctx.beginPath();
    ctx.ellipse(292, 92, 9, 12, -0.5, 0, Math.PI * 2);
    ctx.ellipse(308, 92, 9, 12, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffd94d';
    fillCircle(ctx, 294, 92, 3, '#ffd94d');
    fillCircle(ctx, 306, 92, 3, '#ffd94d');
  }

  // Garden table with teapot and cups
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(200, 250, 220, 14);
  ctx.fillRect(220, 264, 12, 40);
  ctx.fillRect(388, 264, 12, 40);
  ctx.fillStyle = '#3a6ea5';
  ctx.beginPath();
  ctx.ellipse(300, 238, 24, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(294, 214, 12, 10);
  // Teacups — the right panel has one extra
  ctx.fillStyle = '#e8e4da';
  rr(ctx, 232, 236, 22, 14, 4);
  ctx.fill();
  rr(ctx, 330, 238, 22, 14, 4);
  ctx.fill();
  if (right) {
    ctx.fillStyle = '#e8e4da';
    rr(ctx, 356, 254, 22, 14, 4);
    ctx.fill();
    ctx.fillStyle = '#b8443a';
    ctx.fillRect(360, 246, 14, 4);
  }

  // Flower bed — one tulip changes colour
  const flowers = [[60, 330, '#e86a9a'], [128, 330, '#e86a9a'], [200, 336, '#f2b705'], [520, 336, '#e86a9a']];
  flowers.forEach(([fx, fy, colour]) => {
    line(ctx, fx, fy, fx, fy - 22, '#3a6b2e', 3);
    ctx.fillStyle = fx === 128 && right ? '#f2b705' : colour;
    ctx.beginPath();
    ctx.ellipse(fx, fy - 28, 8, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Watering can — upright on the left, tipped on the right
  ctx.save();
  ctx.translate(96, 268);
  if (right) ctx.rotate(1.15);
  ctx.fillStyle = '#5a8a9a';
  rr(ctx, -18, -12, 36, 24, 6);
  ctx.fill();
  line(ctx, 18, -4, 34, -14, '#5a8a9a', 5);
  ctx.fillStyle = '#3a6b2e';
  ctx.fillRect(-14, -20, 10, 8);
  ctx.restore();
  if (right) {
    ctx.fillStyle = '#7cc4e8';
    fillCircle(ctx, 128, 292, 3, '#7cc4e8');
    fillCircle(ctx, 136, 300, 3, '#7cc4e8');
  }
}

// ---------------------------------------------------------------- level 2
// The Midnight Library: candlelight, tall shelves, a cat who knows the secret.

function drawLibrary(ctx, right) {
  // Deep blue night wall and floor
  ctx.fillStyle = '#1d2a4a';
  ctx.fillRect(0, 0, 560, 400);
  ctx.fillStyle = '#2a3a5e';
  ctx.fillRect(0, 330, 560, 70);
  ctx.fillStyle = '#22304e';
  for (let x = 0; x < 560; x += 70) ctx.fillRect(x, 330, 3, 70);

  // Window with stars — one star changes shape
  ctx.fillStyle = '#0e1830';
  ctx.fillRect(250, 28, 110, 110);
  ctx.fillStyle = '#ffd94d';
  fillCircle(ctx, 272, 48, 2, '#ffd94d');
  fillCircle(ctx, 330, 60, 2, '#ffd94d');
  fillCircle(ctx, 288, 96, 2, '#ffd94d');
  fillCircle(ctx, 340, 110, 2, '#ffd94d');
  if (!right) star(ctx, 300, 52, 9, 5, '#ffd94d');
  else {
    ctx.save();
    ctx.translate(300, 52);
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-7, -7, 14, 14);
    ctx.restore();
  }
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 5;
  ctx.strokeRect(250, 28, 110, 110);
  line(ctx, 305, 28, 305, 138, '#c9a86a', 4);
  line(ctx, 250, 83, 360, 83, '#c9a86a', 4);

  // Tall shelves left and right
  function shelf(x0) {
    ctx.fillStyle = '#4a3220';
    ctx.fillRect(x0, 30, 120, 250);
    const cols = ['#7a3a2e', '#2e5a7a', '#4d6b2e', '#8a6a2e', '#5a3a6a'];
    for (let row = 0; row < 4; row++) {
      const sy = 44 + row * 58;
      ctx.fillStyle = '#2c1e12';
      ctx.fillRect(x0 + 8, sy, 104, 44);
      for (let b = 0; b < 5; b++) {
        const bx = x0 + 10 + b * 21;
        // One spine changes colour on the right panel.
        let colour = cols[(row * 5 + b) % cols.length];
        if (right && x0 === 120 && row === 1 && b === 3) colour = '#2e8b4d';
        ctx.fillStyle = colour;
        ctx.fillRect(bx, sy + 3, 17, 38);
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.fillRect(bx + 3, sy + 8, 11, 3);
      }
      ctx.fillStyle = '#4a3220';
      ctx.fillRect(x0 + 8, sy + 44, 104, 5);
    }
  }
  shelf(24);
  shelf(416);

  // Telescope by the window — it points a different way on the right
  ctx.save();
  ctx.translate(488, 92);
  ctx.rotate(right ? 0.55 : -0.55);
  ctx.fillStyle = '#c9a86a';
  ctx.fillRect(-6, -34, 12, 52);
  ctx.fillStyle = '#8a6a2e';
  ctx.fillRect(-9, -42, 18, 10);
  ctx.restore();
  line(ctx, 488, 110, 482, 150, '#6b5a3a', 5);
  line(ctx, 488, 110, 494, 150, '#6b5a3a', 5);

  // Desk
  ctx.fillStyle = '#5a3a1a';
  ctx.fillRect(150, 280, 260, 14);
  ctx.fillRect(168, 294, 12, 40);
  ctx.fillRect(380, 294, 12, 40);

  // Candles — the right panel loses one flame
  function candle(cx) {
    ctx.fillStyle = '#f2ead8';
    ctx.fillRect(cx - 5, 258, 10, 24);
    ctx.fillStyle = '#c9a86a';
    ctx.fillRect(cx - 7, 280, 14, 4);
  }
  candle(120);
  candle(150);
  ctx.fillStyle = '#ffb347';
  ctx.beginPath();
  ctx.ellipse(120, 248, 5, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  if (!right) {
    ctx.beginPath();
    ctx.ellipse(150, 248, 5, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Open book — the right panel's page shows a moon instead of lines
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(232, 280);
  ctx.lineTo(206, 272);
  ctx.lineTo(206, 292);
  ctx.lineTo(232, 296);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(232, 280);
  ctx.lineTo(258, 272);
  ctx.lineTo(258, 292);
  ctx.lineTo(232, 296);
  ctx.closePath();
  ctx.fill();
  if (!right) {
    ctx.strokeStyle = '#6b5a3a';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) line(ctx, 212, 278 + i * 5, 228, 276 + i * 5, '#6b5a3a', 1.5);
    for (let i = 0; i < 3; i++) line(ctx, 236, 276 + i * 5, 252, 278 + i * 5, '#6b5a3a', 1.5);
  } else {
    fillCircle(ctx, 246, 284, 5, '#c9a86a');
    fillCircle(ctx, 244, 282, 4, '#e8dcc0');
  }

  // Globe — the landmass sits on the other side on the right panel
  fillCircle(ctx, 448, 300, 26, '#3a6ea5');
  ctx.fillStyle = '#4d8a4d';
  ctx.beginPath();
  if (!right) ctx.ellipse(440, 296, 10, 14, 0.4, 0, Math.PI * 2);
  else ctx.ellipse(458, 304, 10, 14, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(448, 300, 26, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  line(ctx, 448, 326, 448, 334, '#c9a86a', 4);

  // Sleeping cat on the desk — the right panel loses an ear tuft
  ctx.fillStyle = '#3a3a44';
  ctx.beginPath();
  ctx.ellipse(348, 326, 26, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  fillCircle(ctx, 328, 320, 10, '#3a3a44');
  ctx.beginPath();
  ctx.moveTo(320, 314);
  ctx.lineTo(323, 304);
  ctx.lineTo(328, 312);
  ctx.closePath();
  ctx.fill();
  if (!right) {
    ctx.beginPath();
    ctx.moveTo(332, 312);
    ctx.lineTo(337, 302);
    ctx.lineTo(340, 313);
    ctx.closePath();
    ctx.fill();
  }

  // Rug — the right panel loses a stripe
  ctx.fillStyle = '#5a2e4a';
  rr(ctx, 200, 348, 160, 40, 8);
  ctx.fill();
  ctx.fillStyle = '#c9a86a';
  ctx.fillRect(216, 356, 128, 4);
  ctx.fillRect(216, 376, 128, 4);
  if (!right) ctx.fillRect(216, 366, 128, 4);
}

export function drawScene(ctx, levelId, right) {
  ctx.save();
  if (levelId === 0) drawBookshop(ctx, right);
  else if (levelId === 1) drawGarden(ctx, right);
  else drawLibrary(ctx, right);
  ctx.restore();
}
