# Pixel Art Sprite Editor - Backend

FastAPI backend for the Pixel Art Sprite Editor.

## Setup

1. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the server:
```bash
python -m app.main
```

Or with uvicorn directly:
```bash
uvicorn app.main:app --reload --port 8000
```

## API Documentation

Once running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Features

- Sprite creation and management
- Pixel-level editing with history
- Undo/redo functionality
- Image rendering with multiple scaling algorithms
- Color palette management
- Visual diff generation
- History timeline with thumbnails

## Testing

You can test the API using the interactive Swagger UI or with curl:

```bash
# Health check
curl http://localhost:8000/health

# Create a sprite
curl -X POST http://localhost:8000/sprite/create \
  -H "Content-Type: application/json" \
  -d '{"size": 32, "fill_color": "#FFFFFF"}'

# Get preset palettes
curl http://localhost:8000/palette/presets/all
```
