# Spot the Difference — Three Cosy Scenes

[![Make the best spot the difference game](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![Rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/quintana111/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![Reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/quintana111/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

A complete, original spot-the-difference game for the
[make.fun competition](https://make.fun/c/best-spot-the-difference-game-20261215-0400).
Two near-identical pictures side by side, three hand-drawn scenes, 20 differences
to hunt, hints, stars, and a ticking clock — all drawn procedurally in code,
with synthesised WebAudio sounds and zero network requests.

## The scenes

1. **The Rainy Bookshop Cafe** — 5 differences, gentle. Rain on the window,
   a sleeping cat, warm lamps.
2. **The Sunny Garden Tea Party** — 7 differences, tricky. Tea under the
   apple tree, a butterfly, a tipped watering can.
3. **The Midnight Library** — 8 differences, sneaky. Candlelight, tall shelves,
   a globe, and a cat who knows the secret.

## How to play

- Click a difference on **either** picture to ring it on both. Wrong clicks
  cost 25 points and add 5 seconds.
- Arrow keys move the crosshair, **Enter** / **Space** marks, **H** hints
  (3 per scene, a gold ring pulses one unfound spot), **R** restarts the scene,
  **1–3** pick a scene from the menu.
- Clear a scene fast for 3 stars; finish all three to win.

## Play it

Serve `game/` with any static server and open `index.html`, or run
`node serve.ts` and open http://localhost:8080. No build step, no network.

## Structure

- `game/index.html` — page, HUD and overlays
- `game/styles.css` — warm bookshop styling
- `game/src/scenes.js` — every picture, drawn procedurally on canvas
- `game/src/differences.js` — the difference sets for the three levels
- `game/src/audio.js` — synthesised WebAudio sounds (chime, buzz, arpeggio)
- `game/src/input.js` — mouse + keyboard handling, crosshair cursor
- `game/src/render.js` — panels, markers, hint pulse, HUD
- `game/src/main.js` — state machine: menu, playing, level clear, win

Original art, scenes, names and sounds — made for this entry.
