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

// Topic icons for project cards.
export const CAMERA = {
  rows: [
    "..####.....",
    "###########",
    "#ooo###ooo#",
    "#oo#www#oo#",
    "#oo#www#oo#",
    "#ooo###ooo#",
    "###########",
  ],
  palette: { "#": "fill-ink", o: "fill-sky", w: "fill-white" },
};

export const BELL_CURVE = {
  rows: [
    "....###....",
    "...#ooo#...",
    "..#ooooo#..",
    ".#ooooooo#.",
    "#ooooooooo#",
    "###########",
  ],
  palette: { "#": "fill-ink", o: "fill-sage" },
};

export const RADAR_SCOPE = {
  rows: [
    "..#####..",
    ".#ooooo#.",
    "#oooooo##",
    "#ooooo#o#",
    "#ooo#ooo#",
    "#ooooooo#",
    "#ooooooo#",
    ".#ooooo#.",
    "..#####..",
  ],
  palette: { "#": "fill-ink", o: "fill-apricot" },
};
