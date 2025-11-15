const API_BASE = '';

export const api = {
  // Health check
  async health() {
    const res = await fetch(`${API_BASE}/health`);
    return res.json();
  },

  // Sprite operations
  async createSprite(size, fillColor = '#FFFFFF') {
    const res = await fetch(`${API_BASE}/sprite/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ size, fill_color: fillColor })
    });
    return res.json();
  },

  async setPixels(spriteId, pixelData, scalingAlgorithm = 'nearest-neighbor') {
    const res = await fetch(`${API_BASE}/sprite/${spriteId}/set-pixels`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pixel_data: pixelData, scaling_algorithm: scalingAlgorithm })
    });
    return res.json();
  },

  async renderSprite(spriteId, format = 'base64', scale = 1) {
    const res = await fetch(`${API_BASE}/sprite/${spriteId}/render?format=${format}&scale=${scale}`);
    return res.json();
  },

  async updatePixels(spriteId, changes) {
    const res = await fetch(`${API_BASE}/sprite/${spriteId}/pixels`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ changes })
    });
    return res.json();
  },

  async getHistoryEntry(spriteId, historyId) {
    const res = await fetch(`${API_BASE}/sprite/${spriteId}/history/${historyId}`);
    return res.json();
  },

  async undo(spriteId) {
    const res = await fetch(`${API_BASE}/sprite/${spriteId}/undo`, {
      method: 'POST'
    });
    return res.json();
  },

  async redo(spriteId) {
    const res = await fetch(`${API_BASE}/sprite/${spriteId}/redo`, {
      method: 'POST'
    });
    return res.json();
  },

  async getHistoryTimeline(spriteId) {
    const res = await fetch(`${API_BASE}/sprite/${spriteId}/history`);
    return res.json();
  },

  // Palette operations
  async createPalette(name, colors) {
    const res = await fetch(`${API_BASE}/palette/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, colors })
    });
    return res.json();
  },

  async getPalette(paletteId) {
    const res = await fetch(`${API_BASE}/palette/${paletteId}`);
    return res.json();
  },

  async getPresetPalettes() {
    const res = await fetch(`${API_BASE}/palette/presets/all`);
    return res.json();
  }
};
