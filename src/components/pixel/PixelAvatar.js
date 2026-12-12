import React, { useEffect, useRef } from "react";

// Shows a photo as pixel art: draws a center-cropped square of the image onto a
// small canvas, which the browser scales up without smoothing.
export default function PixelAvatar({ src, alt, resolution = 32, className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const side = Math.min(image.width, image.height);
      const sx = (image.width - side) / 2;
      const sy = (image.height - side) / 2;
      const context = canvas.getContext("2d");
      context.imageSmoothingEnabled = true;
      context.drawImage(image, sx, sy, side, side, 0, 0, resolution, resolution);
    };
    image.src = src;
  }, [src, resolution]);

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
