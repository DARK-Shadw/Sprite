import React from 'react';

const sizes = [16, 32, 64];

export default function Controls({
  currentSize,
  onSizeChange,
  showGrid,
  onToggleGrid,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onExport
}) {
  return (
    <div className="bg-retro-gray border-4 border-retro-border p-4 rounded-lg">
      <h3 className="text-retro-bright font-pixel text-xs mb-4 text-shadow-retro">
        CONTROLS
      </h3>

      {/* Size Selector */}
      <div className="mb-4">
        <div className="text-[0.5rem] font-pixel text-retro-cream mb-2">SIZE</div>
        <div className="flex gap-2">
          {sizes.map(size => (
            <button
              key={size}
              onClick={() => onSizeChange(size)}
              className={`flex-1 px-2 py-2 border-2 font-pixel text-xs transition-all
                ${currentSize === size
                  ? 'bg-retro-light border-retro-bright text-retro-black shadow-[2px_2px_0px_0px_rgba(155,188,15,1)]'
                  : 'bg-retro-medium border-retro-dark text-retro-cream hover:bg-retro-light shadow-[2px_2px_0px_0px_rgba(48,98,48,1)]'
                }
                active:translate-y-0.5`}
            >
              {size}x{size}
            </button>
          ))}
        </div>
      </div>

      {/* Undo/Redo */}
      <div className="mb-4">
        <div className="text-[0.5rem] font-pixel text-retro-cream mb-2">HISTORY</div>
        <div className="flex gap-2">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className={`flex-1 px-3 py-2 border-2 font-pixel text-xs
              ${canUndo
                ? 'bg-retro-medium border-retro-dark text-retro-cream hover:bg-retro-light active:translate-y-0.5'
                : 'bg-retro-black border-retro-dark text-gray-600 cursor-not-allowed'
              }
              shadow-[2px_2px_0px_0px_rgba(48,98,48,1)]`}
          >
            ← UNDO
          </button>
          <button
            onClick={onRedo}
            disabled={!canRedo}
            className={`flex-1 px-3 py-2 border-2 font-pixel text-xs
              ${canRedo
                ? 'bg-retro-medium border-retro-dark text-retro-cream hover:bg-retro-light active:translate-y-0.5'
                : 'bg-retro-black border-retro-dark text-gray-600 cursor-not-allowed'
              }
              shadow-[2px_2px_0px_0px_rgba(48,98,48,1)]`}
          >
            REDO →
          </button>
        </div>
      </div>

      {/* Grid Toggle */}
      <div className="mb-4">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showGrid}
            onChange={(e) => onToggleGrid(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-[0.5rem] font-pixel text-retro-cream">
            SHOW GRID
          </span>
        </label>
      </div>

      {/* Export Button */}
      <button
        onClick={onExport}
        className="w-full px-4 py-2 bg-retro-medium border-2 border-retro-light text-retro-cream font-pixel text-xs hover:bg-retro-light hover:border-retro-bright active:translate-y-1 transition-all shadow-[2px_2px_0px_0px_rgba(48,98,48,1)]"
      >
        💾 EXPORT PNG
      </button>

      {/* Keyboard Shortcuts */}
      <div className="mt-4 p-2 bg-retro-black border-2 border-retro-dark rounded">
        <div className="text-[0.45rem] font-pixel text-retro-bright mb-2">SHORTCUTS</div>
        <div className="text-[0.4rem] font-retro text-retro-cream space-y-1">
          <div>Z - UNDO</div>
          <div>Y - REDO</div>
          <div>G - TOGGLE GRID</div>
        </div>
      </div>
    </div>
  );
}
