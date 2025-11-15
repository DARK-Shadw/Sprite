import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';

const quickColors = [
  '#000000', '#FFFFFF', '#FF0000', '#00FF00', '#0000FF',
  '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500', '#800080',
  '#008000', '#FFC0CB', '#A52A2A', '#808080', '#C0C0C0', '#FFD700'
];

export default function ColorPalette({ currentColor, onColorChange }) {
  const [presetPalettes, setPresetPalettes] = useState([]);
  const [selectedPalette, setSelectedPalette] = useState(null);
  const [customColor, setCustomColor] = useState('#000000');

  useEffect(() => {
    loadPresets();
  }, []);

  const loadPresets = async () => {
    try {
      const data = await api.getPresetPalettes();
      setPresetPalettes(data.palettes);
      if (data.palettes.length > 0) {
        setSelectedPalette(data.palettes[0]);
      }
    } catch (error) {
      console.error('Failed to load presets:', error);
    }
  };

  const displayColors = selectedPalette ? selectedPalette.colors : quickColors;

  return (
    <div className="bg-retro-gray border-4 border-retro-border p-4 rounded-lg">
      <h3 className="text-retro-bright font-pixel text-xs mb-4 text-shadow-retro">
        PALETTE
      </h3>

      {/* Current Color Display */}
      <div className="mb-4 p-2 bg-retro-black border-2 border-retro-dark rounded">
        <div className="text-[0.5rem] font-pixel text-retro-cream mb-2">CURRENT</div>
        <div
          className="w-full h-12 border-2 border-retro-light rounded"
          style={{ backgroundColor: currentColor }}
        />
        <div className="text-[0.5rem] font-retro text-retro-bright mt-1 text-center">
          {currentColor}
        </div>
      </div>

      {/* Preset Selector */}
      {presetPalettes.length > 0 && (
        <div className="mb-4">
          <select
            value={selectedPalette?.palette_id || ''}
            onChange={(e) => {
              const palette = presetPalettes.find(p => p.palette_id === e.target.value);
              setSelectedPalette(palette);
            }}
            className="w-full px-2 py-1 bg-retro-black border-2 border-retro-dark text-retro-cream font-pixel text-[0.5rem] rounded"
          >
            {presetPalettes.map(palette => (
              <option key={palette.palette_id} value={palette.palette_id}>
                {palette.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Color Grid */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {displayColors.map((color, idx) => (
          <button
            key={idx}
            onClick={() => onColorChange(color)}
            className={`w-10 h-10 border-2 rounded transition-all hover:scale-110
              ${currentColor === color
                ? 'border-retro-bright shadow-[0_0_10px_rgba(155,188,15,0.5)]'
                : 'border-retro-dark hover:border-retro-medium'
              }`}
            style={{ backgroundColor: color }}
            title={color}
          />
        ))}
      </div>

      {/* Custom Color Picker */}
      <div className="p-2 bg-retro-black border-2 border-retro-dark rounded">
        <div className="text-[0.5rem] font-pixel text-retro-cream mb-2">CUSTOM</div>
        <div className="flex gap-2">
          <input
            type="color"
            value={customColor}
            onChange={(e) => setCustomColor(e.target.value)}
            className="flex-1 h-8 border-2 border-retro-dark rounded cursor-pointer"
          />
          <button
            onClick={() => onColorChange(customColor)}
            className="px-2 py-1 bg-retro-medium border-2 border-retro-light text-retro-cream font-pixel text-[0.5rem] hover:bg-retro-light active:translate-y-0.5"
          >
            SET
          </button>
        </div>
      </div>
    </div>
  );
}
