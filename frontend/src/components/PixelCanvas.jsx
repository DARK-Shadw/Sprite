import React, { useRef, useEffect, useState } from 'react';

export default function PixelCanvas({
  pixelData,
  onPixelChange,
  currentColor,
  tool = 'pencil',
  showGrid = true,
  pixelSize = 16
}) {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hoveredPixel, setHoveredPixel] = useState(null);
  const [changedPixels, setChangedPixels] = useState(new Set());

  const size = pixelData.length;
  const canvasSize = size * pixelSize;

  useEffect(() => {
    drawCanvas();
  }, [pixelData, showGrid, changedPixels]);

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // Clear canvas
    ctx.clearRect(0, 0, canvasSize, canvasSize);

    // Draw pixels
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        ctx.fillStyle = pixelData[y][x];
        ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);

        // Highlight changed pixels with animation
        const key = `${x},${y}`;
        if (changedPixels.has(key)) {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
          ctx.lineWidth = 2;
          ctx.strokeRect(x * pixelSize + 1, y * pixelSize + 1, pixelSize - 2, pixelSize - 2);
        }
      }
    }

    // Draw grid
    if (showGrid) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1;

      for (let i = 0; i <= size; i++) {
        // Vertical lines
        ctx.beginPath();
        ctx.moveTo(i * pixelSize, 0);
        ctx.lineTo(i * pixelSize, canvasSize);
        ctx.stroke();

        // Horizontal lines
        ctx.beginPath();
        ctx.moveTo(0, i * pixelSize);
        ctx.lineTo(canvasSize, i * pixelSize);
        ctx.stroke();
      }
    }

    // Highlight hovered pixel
    if (hoveredPixel) {
      ctx.strokeStyle = '#9bbc0f';
      ctx.lineWidth = 2;
      ctx.strokeRect(
        hoveredPixel.x * pixelSize + 1,
        hoveredPixel.y * pixelSize + 1,
        pixelSize - 2,
        pixelSize - 2
      );
    }
  };

  const getPixelCoords = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = Math.floor(((e.clientX - rect.left) * scaleX) / pixelSize);
    const y = Math.floor(((e.clientY - rect.top) * scaleY) / pixelSize);

    if (x >= 0 && x < size && y >= 0 && y < size) {
      return { x, y };
    }
    return null;
  };

  const handleMouseDown = (e) => {
    const coords = getPixelCoords(e);
    if (coords) {
      setIsDrawing(true);
      handlePixelInteraction(coords);
    }
  };

  const handleMouseMove = (e) => {
    const coords = getPixelCoords(e);
    setHoveredPixel(coords);

    if (isDrawing && coords) {
      handlePixelInteraction(coords);
    }
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  const handlePixelInteraction = (coords) => {
    const { x, y } = coords;

    if (tool === 'eyedropper') {
      // Eyedropper tool - pick color from canvas
      const color = pixelData[y][x];
      onPixelChange([{ x, y, color }], true); // Pass true to indicate color pick
      return;
    }

    let changes = [];

    if (tool === 'pencil' || tool === 'eraser') {
      const color = tool === 'eraser' ? '#FFFFFF' : currentColor;
      if (pixelData[y][x] !== color) {
        changes.push({ x, y, color });
      }
    } else if (tool === 'fill') {
      // Flood fill algorithm
      const targetColor = pixelData[y][x];
      if (targetColor === currentColor) return;

      const visited = new Set();
      const stack = [{ x, y }];

      while (stack.length > 0) {
        const { x: cx, y: cy } = stack.pop();
        const key = `${cx},${cy}`;

        if (visited.has(key)) continue;
        if (cx < 0 || cx >= size || cy < 0 || cy >= size) continue;
        if (pixelData[cy][cx] !== targetColor) continue;

        visited.add(key);
        changes.push({ x: cx, y: cy, color: currentColor });

        stack.push({ x: cx + 1, y: cy });
        stack.push({ x: cx - 1, y: cy });
        stack.push({ x: cx, y: cy + 1 });
        stack.push({ x: cx, y: cy - 1 });
      }
    }

    if (changes.length > 0) {
      onPixelChange(changes);

      // Animate changed pixels
      const newChanged = new Set();
      changes.forEach(change => newChanged.add(`${change.x},${change.y}`));
      setChangedPixels(newChanged);

      // Clear animation after delay
      setTimeout(() => setChangedPixels(new Set()), 200);
    }
  };

  return (
    <div className="relative inline-block">
      <canvas
        ref={canvasRef}
        width={canvasSize}
        height={canvasSize}
        className="border-4 border-retro-light cursor-crosshair bg-white shadow-lg"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          setIsDrawing(false);
          setHoveredPixel(null);
        }}
      />
      {hoveredPixel && (
        <div className="absolute top-full left-0 mt-2 text-xs font-pixel text-retro-bright">
          ({hoveredPixel.x}, {hoveredPixel.y})
        </div>
      )}
    </div>
  );
}
