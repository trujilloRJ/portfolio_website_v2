// Pixel-art sprites for PixelSprite. Each sprite has `rows` (one character per cell)
// and a `palette` that maps characters to Tailwind fill classes. "." is transparent.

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
