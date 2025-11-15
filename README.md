# 🎮 Pixel Art Sprite Editor

A full-stack web application for creating, editing, and visualizing pixel art sprites with a retro gaming aesthetic. Built with React and FastAPI, this editor features a complete history system, multiple drawing tools, and customizable color palettes.

![Retro Gaming Aesthetic](https://img.shields.io/badge/Style-Retro%20Gaming-brightgreen)
![React](https://img.shields.io/badge/Frontend-React-blue)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-green)
![Python](https://img.shields.io/badge/Python-3.8+-yellow)

## ✨ Features

### 🎨 Drawing Tools
- **Pencil**: Draw individual pixels
- **Eraser**: Remove pixels (set to white)
- **Fill Bucket**: Flood fill areas with color
- **Eyedropper**: Sample colors from the canvas

### 🎨 Color Management
- Multiple preset palettes (Game Boy, PICO-8, NES, CGA, C64, and more)
- Custom color picker
- Visual color palette grid
- Quick color selection

### 📐 Canvas Features
- Multiple canvas sizes: 16x16, 32x32, 64x64
- Toggleable pixel grid overlay
- Pixel-perfect rendering
- Real-time pixel coordinate display
- Smooth animations on pixel changes

### 📜 History System
- Full undo/redo functionality
- Visual history timeline with thumbnails
- Before/after comparison view
- Diff visualization highlighting changes
- Keyboard shortcuts (Ctrl+Z, Ctrl+Y)

### 🎯 Retro Aesthetic
- Game Boy-inspired color scheme
- Pixel fonts and retro typography
- CRT scanline effects
- 8-bit button animations
- Pixel-pop animations on changes
- Retro loading states

### 💾 Export
- Export sprites as PNG
- Configurable upscaling (1x to 10x)
- Base64 and data URL formats

## 🚀 Getting Started

### Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run the FastAPI server:
```bash
python -m app.main
```

The backend will start at `http://localhost:8000`

You can view the API documentation at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will start at `http://localhost:3000`

## 📚 API Documentation

### Health Check
```http
GET /health
```
Returns API health status and version.

### Sprite Management

#### Create New Sprite
```http
POST /sprite/create
Content-Type: application/json

{
  "size": 32,
  "fill_color": "#FFFFFF"
}
```

#### Set Pixel Data
```http
POST /sprite/{sprite_id}/set-pixels
Content-Type: application/json

{
  "pixel_data": [
    ["#FF0000", "#00FF00", ...],
    ["#0000FF", "#FFFF00", ...]
  ],
  "scaling_algorithm": "nearest-neighbor"
}
```

#### Update Pixels (Batch)
```http
PUT /sprite/{sprite_id}/pixels
Content-Type: application/json

{
  "changes": [
    { "x": 9, "y": 6, "color": "#FF0000" },
    { "x": 10, "y": 6, "color": "#FF0000" }
  ]
}
```

#### Render Sprite
```http
GET /sprite/{sprite_id}/render?format=base64&scale=1
```

Query parameters:
- `format`: "base64" | "png" | "data-url"
- `scale`: 1-10 (integer)

#### Undo/Redo
```http
POST /sprite/{sprite_id}/undo
POST /sprite/{sprite_id}/redo
```

#### Get History
```http
GET /sprite/{sprite_id}/history
GET /sprite/{sprite_id}/history/{history_id}
```

### Color Palettes

#### Get Preset Palettes
```http
GET /palette/presets/all
```

#### Create Custom Palette
```http
POST /palette/create
Content-Type: application/json

{
  "name": "My Palette",
  "colors": ["#000000", "#FFFFFF", "#FF0000"]
}
```

#### Get Palette
```http
GET /palette/{palette_id}
```

## ⌨️ Keyboard Shortcuts

- `Ctrl+Z` / `Cmd+Z` - Undo
- `Ctrl+Y` / `Cmd+Y` - Redo
- `G` - Toggle grid

## 🎨 Preset Color Palettes

The editor includes several classic gaming palettes:

- **Game Boy** - Classic green monochrome
- **Game Boy Pocket** - Grayscale
- **PICO-8** - Fantasy console 16-color palette
- **NES** - Nintendo Entertainment System
- **CGA** - IBM Color Graphics Adapter
- **Commodore 64** - Classic home computer
- **Apple II** - Vintage Apple palette
- **Autumn** - Warm browns and golds
- **Ice Cream** - Pastel colors

## 🏗️ Architecture

### Backend (FastAPI)
```
backend/
├── app/
│   ├── main.py              # FastAPI application
│   ├── models.py            # Pydantic models
│   ├── routes/
│   │   ├── sprite_routes.py # Sprite endpoints
│   │   └── palette_routes.py # Palette endpoints
│   ├── services/
│   │   ├── sprite_service.py  # Sprite business logic
│   │   └── palette_service.py # Palette business logic
│   └── utils/
│       └── image_processing.py # Image rendering & scaling
└── requirements.txt
```

### Frontend (React)
```
frontend/
├── src/
│   ├── components/
│   │   ├── PixelCanvas.jsx    # Main canvas component
│   │   ├── Toolbar.jsx        # Drawing tools
│   │   ├── ColorPalette.jsx   # Color selection
│   │   ├── Controls.jsx       # Size, undo/redo, export
│   │   ├── HistoryTimeline.jsx # History viewer
│   │   └── Header.jsx         # App header
│   ├── hooks/
│   │   └── useSprite.js       # Sprite state management
│   ├── utils/
│   │   └── api.js             # API client
│   ├── styles/
│   │   └── index.css          # Tailwind + custom styles
│   └── App.jsx                # Main application
├── package.json
└── vite.config.js
```

## 🎯 Design Philosophy

### NO AI SLOP!
This project deliberately avoids:
- Generic gradients and glassmorphism
- Boring corporate design
- Generic scale/opacity hover effects
- Typical modern web aesthetics

Instead, it embraces:
- Authentic retro gaming aesthetic
- Pixel-perfect rendering
- CRT-inspired effects
- 8-bit style interactions
- Limited color palettes
- Classic gaming typography

## 🔮 Future Enhancements

### Planned Features
- [ ] Animation frame support
- [ ] Onion skinning for animations
- [ ] Layer system
- [ ] Sprite sheet export
- [ ] Mirror/flip tools
- [ ] Shape tools (line, rectangle, circle)
- [ ] Dithering patterns
- [ ] Import existing images
- [ ] Collaborative editing
- [ ] AI-assisted sprite generation via API

### Scaling Algorithms (Partially Implemented)
- [x] Nearest-neighbor (implemented)
- [ ] Scale2x (implemented, needs testing)
- [ ] Scale3x (implemented, needs testing)
- [ ] EPX/Scale2x variants

## 🤝 Contributing

This is a demonstration project showcasing retro-styled pixel art editing with full-stack capabilities. Feel free to fork and extend!

## 📝 License

MIT License - feel free to use this project however you'd like!

## 🎮 Credits

Inspired by classic gaming consoles and pixel art tools:
- Game Boy / Game Boy Pocket
- NES / SNES
- PICO-8 Fantasy Console
- Commodore 64
- Aseprite and other pixel art editors

---

**Built with ❤️ for pixel art enthusiasts and retro gaming fans**
