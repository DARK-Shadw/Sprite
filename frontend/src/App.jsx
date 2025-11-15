import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import PixelCanvas from './components/PixelCanvas';
import Toolbar from './components/Toolbar';
import ColorPalette from './components/ColorPalette';
import Controls from './components/Controls';
import HistoryTimeline from './components/HistoryTimeline';
import { useSprite } from './hooks/useSprite';
import { api } from './utils/api';

export default function App() {
  const [currentSize, setCurrentSize] = useState(32);
  const [currentColor, setCurrentColor] = useState('#000000');
  const [currentTool, setCurrentTool] = useState('pencil');
  const [showGrid, setShowGrid] = useState(true);

  const {
    sprite,
    pixelData,
    loading,
    canUndo,
    canRedo,
    updatePixels,
    undo,
    redo,
    changeSize
  } = useSprite(currentSize);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z' || e.key === 'Z') {
          e.preventDefault();
          if (canUndo) undo();
        } else if (e.key === 'y' || e.key === 'Y') {
          e.preventDefault();
          if (canRedo) redo();
        }
      } else if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setShowGrid(!showGrid);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [canUndo, canRedo, showGrid, undo, redo]);

  const handlePixelChange = (changes, isColorPick = false) => {
    if (isColorPick && changes.length > 0) {
      // Eyedropper tool - set current color
      setCurrentColor(changes[0].color);
    } else {
      updatePixels(changes);
    }
  };

  const handleSizeChange = (newSize) => {
    if (window.confirm('Changing size will create a new sprite. Continue?')) {
      setCurrentSize(newSize);
      changeSize(newSize);
    }
  };

  const handleExport = async () => {
    if (!sprite) return;

    try {
      const data = await api.renderSprite(sprite.sprite_id, 'base64', 8);
      const link = document.createElement('a');
      link.download = `sprite-${currentSize}x${currentSize}.png`;
      link.href = `data:image/png;base64,${data.image_data}`;
      link.click();
    } catch (error) {
      console.error('Failed to export:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-retro-black">
        <div className="text-retro-bright font-pixel text-xl animate-pulse">
          LOADING...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-retro-black">
      <Header />

      <div className="container mx-auto px-4 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            <Toolbar currentTool={currentTool} onToolChange={setCurrentTool} />
            <ColorPalette currentColor={currentColor} onColorChange={setCurrentColor} />
          </div>

          {/* Main Canvas Area */}
          <div className="lg:col-span-6 flex flex-col items-center gap-6">
            <div className="relative crt-effect p-6 bg-retro-gray border-4 border-retro-border rounded-lg">
              <PixelCanvas
                pixelData={pixelData}
                onPixelChange={handlePixelChange}
                currentColor={currentColor}
                tool={currentTool}
                showGrid={showGrid}
                pixelSize={Math.max(8, Math.floor(512 / currentSize))}
              />
            </div>

            {/* History Timeline */}
            {sprite && <HistoryTimeline spriteId={sprite.sprite_id} />}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-3">
            <Controls
              currentSize={currentSize}
              onSizeChange={handleSizeChange}
              showGrid={showGrid}
              onToggleGrid={setShowGrid}
              onUndo={undo}
              onRedo={redo}
              canUndo={canUndo}
              canRedo={canRedo}
              onExport={handleExport}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t-4 border-retro-border py-4 mt-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-retro-cream font-retro text-sm">
            Built with React + FastAPI | Retro Gaming Aesthetic
          </p>
        </div>
      </footer>
    </div>
  );
}
