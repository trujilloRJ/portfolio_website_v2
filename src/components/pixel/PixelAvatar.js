import React, { useEffect, useRef } from "react";

// Shows a photo as pixel art: draws a square crop of the image onto a small canvas,
// which the browser scales up without smoothing. `focus` is the crop center as
// fractions of the image size; `zoom` > 1 crops tighter than the image's short side.
export default function PixelAvatar({
  src,
  alt,
  resolution = 32,
  focus = [0.5, 0.5],
  zoom = 1,
  className = "",
}) {
  const canvasRef = useRef(null);
  const [focusX, focusY] = focus;

  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const side = Math.min(image.width, image.height) / zoom;
      const clamp = (value, max) => Math.min(Math.max(value, 0), max);
      const sx = clamp(focusX * image.width - side / 2, image.width - side);
      const sy = clamp(focusY * image.height - side / 2, image.height - side);
      const context = canvas.getContext("2d");
      context.imageSmoothingEnabled = true;
      context.drawImage(image, sx, sy, side, side, 0, 0, resolution, resolution);
    };
    image.src = src;
  }, [src, resolution, focusX, focusY, zoom]);

  return (
    <canvas
      ref={canvasRef}
      width={resolution}
      height={resolution}
      role="img"
      aria-label={alt}
      className={`[image-rendering:pixelated] ${className}`}
    />
  );
}
