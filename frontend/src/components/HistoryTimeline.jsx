import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';

export default function HistoryTimeline({ spriteId }) {
  const [timeline, setTimeline] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [selectedEntry, setSelectedEntry] = useState(null);

  useEffect(() => {
    if (spriteId) {
      loadTimeline();
    }
  }, [spriteId]);

  const loadTimeline = async () => {
    try {
      const data = await api.getHistoryTimeline(spriteId);
      setTimeline(data.history);
      setCurrentIndex(data.current_index);
    } catch (error) {
      console.error('Failed to load timeline:', error);
    }
  };

  const handleEntryClick = async (entry) => {
    try {
      const historyData = await api.getHistoryEntry(spriteId, entry.history_id);
      setSelectedEntry(historyData);
    } catch (error) {
      console.error('Failed to load history entry:', error);
    }
  };

  if (!timeline.length) {
    return (
      <div className="bg-retro-gray border-4 border-retro-border p-4 rounded-lg text-center">
        <p className="text-retro-cream font-pixel text-xs">No history yet</p>
      </div>
    );
  }

  return (
    <div className="bg-retro-gray border-4 border-retro-border p-4 rounded-lg">
      <h3 className="text-retro-bright font-pixel text-xs mb-4 text-shadow-retro">
        HISTORY TIMELINE
      </h3>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {timeline.map((entry, idx) => (
          <button
            key={entry.history_id}
            onClick={() => handleEntryClick(entry)}
            className={`flex-shrink-0 border-2 p-1 transition-all
              ${idx <= currentIndex
                ? 'border-retro-bright bg-retro-medium'
                : 'border-retro-dark bg-retro-black opacity-50'
              }
              hover:scale-110`}
            title={new Date(entry.timestamp).toLocaleString()}
          >
            <img
              src={`data:image/png;base64,${entry.thumbnail}`}
              alt={`Version ${idx + 1}`}
              className="w-12 h-12 pixel-art-img"
            />
          </button>
        ))}
      </div>

      {selectedEntry && (
        <div className="mt-4 p-3 bg-retro-black border-2 border-retro-dark rounded">
          <div className="text-[0.5rem] font-pixel text-retro-bright mb-2">
            COMPARISON VIEW
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <div className="text-[0.4rem] font-pixel text-retro-cream mb-1">BEFORE</div>
              <img
                src={`data:image/png;base64,${selectedEntry.before_image}`}
                alt="Before"
                className="w-full pixel-art-img border-2 border-retro-dark"
              />
            </div>
            <div>
              <div className="text-[0.4rem] font-pixel text-retro-cream mb-1">DIFF</div>
              <img
                src={`data:image/png;base64,${selectedEntry.diff_image}`}
                alt="Diff"
                className="w-full pixel-art-img border-2 border-retro-dark"
              />
            </div>
            <div>
              <div className="text-[0.4rem] font-pixel text-retro-cream mb-1">AFTER</div>
              <img
                src={`data:image/png;base64,${selectedEntry.after_image}`}
                alt="After"
                className="w-full pixel-art-img border-2 border-retro-dark"
              />
            </div>
          </div>
          <div className="text-[0.4rem] font-retro text-retro-cream mt-2">
            {selectedEntry.changes.length} pixel(s) changed
          </div>
        </div>
      )}
    </div>
  );
}
