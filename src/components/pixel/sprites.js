// Pixel-art sprites for PixelSprite. Each sprite has `rows` (one character per cell)
// and a `palette` that maps characters to Tailwind fill classes. "." is transparent.

const NODE_ROWS = [
  "..###..",
  ".#ooo#.",
  "#ohooo#",
  "#ooooo#",
  "#ooooo#",
  ".#ooo#.",
  "..###..",
];

export const NODE = {
  rows: NODE_ROWS,
  palette: { "#": "fill-ink", o: "fill-white", h: "fill-white" },
};

export const NODE_ACTIVE = {
  rows: NODE_ROWS,
  palette: { "#": "fill-ink", o: "fill-accent", h: "fill-accent-soft" },
};

export const CHIP = {
  rows: [
    "...#.#.#.#...",
    ".###########.",
    ".#ooooooooo#.",
    "##o+++++++o##",
    ".#o+ooooo+o#.",
    "##o+oaaao+o##",
    ".#o+oaaao+o#.",
    "##o+oaaao+o##",
    ".#o+ooooo+o#.",
    "##o+++++++o##",
    ".#ooooooooo#.",
    ".###########.",
    "...#.#.#.#...",
  ],
  palette: { "#": "fill-ink", o: "fill-white", "+": "fill-ink/30", a: "fill-accent" },
};
