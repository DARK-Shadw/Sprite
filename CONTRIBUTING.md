# Contributing to Pixel Art Sprite Editor

Thank you for your interest in contributing! This guide will help you get started.

## Development Setup

### Prerequisites
- Python 3.8+
- Node.js 16+
- Git

### Initial Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd Sprite
```

2. Set up the backend:
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

3. Set up the frontend:
```bash
cd frontend
npm install
```

## Running in Development Mode

### Backend
```bash
cd backend
source venv/bin/activate
python -m app.main
```

Or with auto-reload:
```bash
uvicorn app.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm run dev
```

## Testing

### Backend API Tests
```bash
cd backend
python test_api.py
```

This will run a comprehensive test suite covering:
- Health check
- Sprite creation
- Pixel updates
- Rendering
- Undo/redo
- History timeline
- Color palettes

### Manual Testing
- API Docs: http://localhost:8000/docs
- Frontend: http://localhost:3000

## Code Structure

### Backend Architecture
```
backend/app/
├── main.py              # FastAPI application entry point
├── models.py            # Pydantic models and data structures
├── routes/              # API endpoints
│   ├── sprite_routes.py
│   └── palette_routes.py
├── services/            # Business logic
│   ├── sprite_service.py
│   └── palette_service.py
└── utils/               # Utilities
    └── image_processing.py
```

### Frontend Architecture
```
frontend/src/
├── App.jsx              # Main application component
├── components/          # React components
│   ├── PixelCanvas.jsx  # Canvas rendering & drawing
│   ├── Toolbar.jsx      # Tool selection
│   ├── ColorPalette.jsx # Color management
│   ├── Controls.jsx     # UI controls
│   ├── HistoryTimeline.jsx
│   └── Header.jsx
├── hooks/               # Custom React hooks
│   └── useSprite.js
└── utils/               # Utilities
    └── api.js           # API client
```

## Adding Features

### Adding a New Drawing Tool

1. **Update the frontend Toolbar:**
```javascript
// frontend/src/components/Toolbar.jsx
const tools = [
  // ... existing tools
  { id: 'newtool', name: 'New Tool', icon: '🔧' },
];
```

2. **Implement tool logic in PixelCanvas:**
```javascript
// frontend/src/components/PixelCanvas.jsx
const handlePixelInteraction = (coords) => {
  if (tool === 'newtool') {
    // Implement your tool logic here
  }
};
```

### Adding a New Color Palette

**Backend:**
```python
# backend/app/services/palette_service.py
PRESET_PALETTES = [
    # ... existing palettes
    {
        "name": "New Palette",
        "colors": ["#color1", "#color2", ...]
    }
]
```

The palette will automatically appear in the frontend.

### Adding a New API Endpoint

1. **Define the endpoint in routes:**
```python
# backend/app/routes/sprite_routes.py
@router.get("/sprite/{sprite_id}/new-feature")
def new_feature(sprite_id: str):
    # Implementation
    return {"result": "success"}
```

2. **Add to frontend API client:**
```javascript
// frontend/src/utils/api.js
export const api = {
  // ... existing methods
  async newFeature(spriteId) {
    const res = await fetch(`${API_BASE}/sprite/${spriteId}/new-feature`);
    return res.json();
  }
};
```

### Adding a New Scaling Algorithm

**Backend:**
```python
# backend/app/utils/image_processing.py
def new_scaling_algorithm(img: Image.Image) -> Image.Image:
    """Your new scaling algorithm"""
    # Implementation
    return scaled_img

def apply_scaling_algorithm(img: Image.Image, algorithm: str) -> Image.Image:
    if algorithm == "new-algo":
        return new_scaling_algorithm(img)
    # ... existing algorithms
```

## Coding Standards

### Python (Backend)
- Follow PEP 8 style guide
- Use type hints
- Document functions with docstrings
- Keep functions focused and small

Example:
```python
def create_sprite(size: int, fill_color: str) -> Sprite:
    """
    Create a new sprite with specified size and fill color.

    Args:
        size: Canvas size (16, 32, or 64)
        fill_color: Hex color code (e.g., "#FFFFFF")

    Returns:
        New Sprite instance
    """
    sprite_id = str(uuid4())
    return Sprite(sprite_id, size, fill_color)
```

### JavaScript/React (Frontend)
- Use functional components with hooks
- Keep components small and focused
- Use meaningful variable names
- Add comments for complex logic

Example:
```javascript
export default function PixelCanvas({ pixelData, onPixelChange }) {
  const [isDrawing, setIsDrawing] = useState(false);

  // Handle mouse down event to start drawing
  const handleMouseDown = (e) => {
    setIsDrawing(true);
    // ...
  };

  return <canvas ref={canvasRef} />;
}
```

## Retro Aesthetic Guidelines

When adding UI elements, maintain the retro gaming aesthetic:

### DO:
- ✅ Use pixel fonts (Press Start 2P, VT323)
- ✅ Use the Game Boy color palette
- ✅ Add pixel-perfect borders
- ✅ Use 8-bit style animations
- ✅ Keep it simple and nostalgic

### DON'T:
- ❌ Add gradients or glassmorphism
- ❌ Use modern smooth animations
- ❌ Add shadows (except retro box shadows)
- ❌ Use rounded corners (except consistent pixel-style)
- ❌ Generic hover effects (no simple opacity changes)

### Color Palette
Use the retro theme from `tailwind.config.js`:
```javascript
colors: {
  'retro-dark': '#0f380f',
  'retro-medium': '#306230',
  'retro-light': '#8bac0f',
  'retro-bright': '#9bbc0f',
}
```

## Git Workflow

1. Create a feature branch:
```bash
git checkout -b feature/my-new-feature
```

2. Make your changes and commit:
```bash
git add .
git commit -m "Add new feature: description"
```

3. Push to your branch:
```bash
git push origin feature/my-new-feature
```

4. Create a pull request

### Commit Message Format
```
Add new feature: brief description

- Detailed point 1
- Detailed point 2
- Impact or reasoning
```

## Common Tasks

### Adding a Preset Palette
Edit `backend/app/services/palette_service.py`:
```python
PRESET_PALETTES.append({
    "name": "Palette Name",
    "colors": ["#color1", "#color2", ...]
})
```

### Changing Canvas Sizes
Edit both backend and frontend:
```python
# backend/app/models.py
size: Literal[16, 32, 64, 128]  # Add 128
```
```javascript
// frontend/src/components/Controls.jsx
const sizes = [16, 32, 64, 128];  // Add 128
```

### Adding Keyboard Shortcuts
```javascript
// frontend/src/App.jsx
useEffect(() => {
  const handleKeyPress = (e) => {
    if (e.key === 'n') {
      // New shortcut
    }
  };
  window.addEventListener('keydown', handleKeyPress);
  return () => window.removeEventListener('keydown', handleKeyPress);
}, []);
```

## Performance Considerations

### Backend
- History stored as diffs, not full copies
- Images rendered on-demand
- Use appropriate image formats

### Frontend
- Canvas rendering instead of DOM elements for pixels
- Debounce rapid pixel updates
- Use React.memo for heavy components
- Lazy load history thumbnails

## Future Ideas

Want to contribute but not sure what to build? Here are some ideas:

### Features
- [ ] Layer system
- [ ] Animation frames with onion skinning
- [ ] Import PNG/JPG
- [ ] Sprite sheet export
- [ ] Mirror/flip tools
- [ ] Shape tools (line, rectangle, circle)
- [ ] Dithering patterns
- [ ] Custom brush sizes
- [ ] Collaborative editing

### Improvements
- [ ] Persistent storage (database)
- [ ] User accounts and galleries
- [ ] Mobile/touch support
- [ ] WebSocket for real-time updates
- [ ] AI-assisted sprite generation
- [ ] Export as CSS, SVG, or GIF
- [ ] Sprite library/templates

## Questions?

Feel free to open an issue for:
- Bug reports
- Feature requests
- Documentation improvements
- General questions

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
