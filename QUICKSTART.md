# 🚀 Quick Start Guide

Get the Pixel Art Sprite Editor running in 5 minutes!

## Prerequisites

- **Python 3.8+** - [Download Python](https://www.python.org/downloads/)
- **Node.js 16+** - [Download Node.js](https://nodejs.org/)
- **npm or pnpm** (comes with Node.js)

## Option 1: Automated Start (Recommended)

### Linux/Mac:
```bash
./start.sh
```

### Windows:
```cmd
start.bat
```

The script will:
1. Create a Python virtual environment (if needed)
2. Install backend dependencies
3. Start the FastAPI backend on port 8000
4. Install frontend dependencies (if needed)
5. Start the React frontend on port 3000

## Option 2: Manual Start

### Step 1: Start the Backend

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Linux/Mac:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the server
python -m app.main
```

Backend will run at: **http://localhost:8000**

### Step 2: Start the Frontend

Open a new terminal:

```bash
# Navigate to frontend
cd frontend

# Install dependencies (first time only)
npm install
# or
pnpm install

# Start development server
npm run dev
# or
pnpm dev
```

Frontend will run at: **http://localhost:3000**

## Verify Installation

### Test Backend API

Visit http://localhost:8000/health in your browser or:

```bash
curl http://localhost:8000/health
```

Expected response:
```json
{"status": "ok", "version": "1.0.0"}
```

### Test Frontend

Open http://localhost:3000 in your browser. You should see:
- Retro-styled header with "PIXEL ART SPRITE EDITOR"
- A 32x32 pixel canvas in the center
- Drawing tools on the left
- Color palette below the tools
- Controls on the right

## First Steps

1. **Select a tool** - Click "Pencil" in the toolbar (left side)
2. **Pick a color** - Click any color from the palette
3. **Draw** - Click and drag on the canvas to draw pixels
4. **Try other tools**:
   - 🪣 Fill - Click to flood fill an area
   - 🧽 Eraser - Draw with white to erase
   - 💉 Eyedropper - Click a pixel to pick its color
5. **Undo/Redo** - Use the buttons or Ctrl+Z / Ctrl+Y
6. **Change size** - Click 16x16, 32x32, or 64x64
7. **Export** - Click "💾 EXPORT PNG" to save your sprite

## Keyboard Shortcuts

- `Ctrl+Z` or `Cmd+Z` - Undo
- `Ctrl+Y` or `Cmd+Y` - Redo
- `G` - Toggle grid

## Troubleshooting

### Port Already in Use

If port 8000 or 3000 is already in use:

**Backend (port 8000):**
Edit `backend/app/main.py` and change the port:
```python
uvicorn.run(app, host="0.0.0.0", port=8001)  # Changed to 8001
```

**Frontend (port 3000):**
Edit `frontend/vite.config.js` and change the port:
```javascript
server: {
  port: 3001,  // Changed to 3001
  // ...
}
```

### Python Virtual Environment Issues

If you get permission errors on Windows, run:
```cmd
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Module Not Found Errors

Make sure you're in the virtual environment:
```bash
# You should see (venv) in your terminal prompt
(venv) user@computer:~/backend$
```

If not, activate it:
```bash
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate     # Windows
```

### Frontend Won't Start

Clear node_modules and reinstall:
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Next Steps

- Explore the color palettes (Game Boy, PICO-8, NES, etc.)
- Check the history timeline at the bottom of the canvas
- Try the before/after comparison by clicking history thumbnails
- Read the full [README.md](README.md) for API documentation
- Visit http://localhost:8000/docs for interactive API docs

## Production Build

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

The production build will be in `frontend/dist/`.

---

**Need help?** Check the full [README.md](README.md) or open an issue on GitHub.
