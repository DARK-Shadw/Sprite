from fastapi import APIRouter, HTTPException
from typing import List
from app.models import PaletteCreate, Palette
from app.services.palette_service import palette_service

router = APIRouter(prefix="/palette", tags=["palette"])


@router.post("/create", response_model=Palette)
def create_palette(request: PaletteCreate):
    """Create a new color palette."""
    palette = palette_service.create_palette(request.name, request.colors)
    return Palette(**palette)


@router.get("/{palette_id}", response_model=Palette)
def get_palette(palette_id: str):
    """Get a specific color palette by ID."""
    palette = palette_service.get_palette(palette_id)

    if not palette:
        raise HTTPException(status_code=404, detail="Palette not found")

    return Palette(**palette)


@router.get("/presets/all", response_model=dict)
def get_presets():
    """Get all preset color palettes."""
    presets = palette_service.get_presets()
    return {"palettes": presets}
