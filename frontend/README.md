# Pixel Art Sprite Editor - Frontend

React frontend for the Pixel Art Sprite Editor with retro gaming aesthetic.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Features

- Pixel-perfect canvas rendering
- Multiple drawing tools (pencil, eraser, fill, eyedropper)
- Color palette system with presets
- Visual history timeline
- Undo/redo with keyboard shortcuts
- Retro CRT effects and animations
- Export to PNG

## Tech Stack

- React 18
- Vite (build tool)
- Tailwind CSS (styling)
- HTML5 Canvas API (rendering)

## Configuration

The frontend proxies API requests to the backend. Make sure the backend is running on `http://localhost:8000` or update `vite.config.js` accordingly.
