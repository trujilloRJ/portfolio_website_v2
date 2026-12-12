import React from "react";

// Renders pixel art from a character grid. Each character in `rows` is one cell;
// `palette` maps a character to a Tailwind fill class. Characters missing from
// the palette are transparent.
export default function PixelSprite({ rows, palette, title, className = "" }) {
  const width = Math.max(...rows.map((row) => row.length));
  const height = rows.length;

  const cells = [];
  rows.forEach((row, y) => {
    [...row].forEach((char, x) => {
      const fill = palette[char];
      if (fill) {
        cells.push(
          <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} className={fill} />
        );
      }
    });
  });

  const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true };

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
      className={className}
      {...a11y}
    >
      {cells}
    </svg>
  );
}
