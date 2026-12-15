// differences.js — what changes between the two panels, per level.
// Every difference lives in panel-local coordinates (panel is 560 x 400).
// x, y is the centre of the changed spot, r is the click tolerance radius,
// clue is the short label shown when the difference is found.

export const PANEL_WIDTH = 560;
export const PANEL_HEIGHT = 400;

export const LEVELS = [
  {
    id: 0,
    name: 'The Rainy Bookshop Cafe',
    subtitle: 'Evening rain, warm lamps, a cat asleep by the fire',
    difficulty: 'Gentle',
    parSeconds: 75,
    diffs: [
      { id: 'clock', x: 472, y: 62, r: 30, clue: 'The wall clock shows a different time' },
      { id: 'mug', x: 196, y: 252, r: 26, clue: 'The mug changed colour' },
      { id: 'cat-tail', x: 342, y: 348, r: 30, clue: 'The cat\u2019s tail is curled the other way' },
      { id: 'book', x: 457, y: 197, r: 24, clue: 'A book is missing from the shelf' },
      { id: 'plant', x: 84, y: 296, r: 30, clue: 'The plant grew an extra leaf' },
    ],
  },
  {
    id: 1,
    name: 'The Sunny Garden Tea Party',
    subtitle: 'Morning sun, a tea table under the old apple tree',
    difficulty: 'Tricky',
    parSeconds: 120,
    diffs: [
      { id: 'sun', x: 88, y: 66, r: 34, clue: 'The sun lost some of its rays' },
      { id: 'butterfly', x: 300, y: 96, r: 26, clue: 'A butterfly appeared over the flowers' },
      { id: 'teacup', x: 367, y: 261, r: 26, clue: 'There is an extra teacup on the table' },
      { id: 'flower', x: 128, y: 304, r: 24, clue: 'A tulip changed colour' },
      { id: 'bird', x: 428, y: 118, r: 26, clue: 'A bird is perched on the branch' },
      { id: 'apple', x: 470, y: 92, r: 24, clue: 'An apple is missing from the tree' },
      { id: 'can', x: 96, y: 268, r: 28, clue: 'The watering can is tipped over' },
    ],
  },
  {
    id: 2,
    name: 'The Midnight Library',
    subtitle: 'Candlelight, tall shelves, and a cat who knows the secret',
    difficulty: 'Sneaky',
    parSeconds: 150,
    diffs: [
      { id: 'candle', x: 150, y: 248, r: 24, clue: 'One candle flame went out' },
      { id: 'star', x: 300, y: 52, r: 24, clue: 'A star changed shape in the window' },
      { id: 'globe', x: 448, y: 300, r: 30, clue: 'The globe turned to another sea' },
      { id: 'rug', x: 280, y: 366, r: 26, clue: 'A stripe vanished from the rug' },
      { id: 'telescope', x: 488, y: 92, r: 28, clue: 'The telescope points a different way' },
      { id: 'spine', x: 201, y: 124, r: 22, clue: 'A book spine changed colour' },
      { id: 'cat-ear', x: 336, y: 308, r: 24, clue: 'The sleeping cat lost an ear tuft' },
      { id: 'page', x: 232, y: 284, r: 26, clue: 'The open book shows a different page' },
    ],
  },
];

export function levelById(id) {
  return LEVELS[id] || LEVELS[0];
}
