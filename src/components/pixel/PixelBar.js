import React from "react";
import PixelSprite from "./PixelSprite";

const PALETTE = { "#": "fill-accent", "-": "fill-ink/10" };

// A progress bar made of square blocks with one-cell gaps. `value` is 0..1.
export default function PixelBar({ value, blocks = 20, title, className = "h-2" }) {
  const filled = Math.round(Math.min(Math.max(value, 0), 1) * blocks);
  const row = Array.from({ length: blocks }, (_, i) => (i < filled ? "#" : "-")).join(".");
  return <PixelSprite rows={[row]} palette={PALETTE} title={title} className={className} />;
}
