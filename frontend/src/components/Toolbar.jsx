import React from 'react';

const tools = [
  { id: 'pencil', name: 'Pencil', icon: '✏️' },
  { id: 'eraser', name: 'Eraser', icon: '🧽' },
  { id: 'fill', name: 'Fill', icon: '🪣' },
  { id: 'eyedropper', name: 'Eyedropper', icon: '💉' },
];

export default function Toolbar({ currentTool, onToolChange }) {
  return (
    <div className="bg-retro-gray border-4 border-retro-border p-4 rounded-lg">
      <h3 className="text-retro-bright font-pixel text-xs mb-4 text-shadow-retro">
        TOOLS
      </h3>
      <div className="space-y-2">
        {tools.map(tool => (
          <button
            key={tool.id}
            onClick={() => onToolChange(tool.id)}
            className={`w-full px-3 py-2 border-2 font-pixel text-xs transition-all
              ${currentTool === tool.id
                ? 'bg-retro-light border-retro-bright text-retro-black shadow-[2px_2px_0px_0px_rgba(155,188,15,1)]'
                : 'bg-retro-medium border-retro-dark text-retro-cream hover:bg-retro-light shadow-[2px_2px_0px_0px_rgba(48,98,48,1)]'
              }
              active:translate-y-0.5`}
          >
            <span className="mr-2">{tool.icon}</span>
            {tool.name}
          </button>
        ))}
      </div>
    </div>
  );
}
