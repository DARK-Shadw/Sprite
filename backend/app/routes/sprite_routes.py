from fastapi import APIRouter, HTTPException, Query
from typing import Literal
from app.models import (
    SpriteCreate,
    SpriteResponse,
    SetPixelsRequest,
    SetPixelsResponse,
    UpdatePixelsRequest,
    UpdatePixelsResponse,
    RenderResponse,
    HistoryEntry,
    UndoRedoResponse,
    HistoryTimelineResponse
)
from app.services.sprite_service import sprite_service

router = APIRouter(prefix="/sprite", tags=["sprite"])


@router.post("/create", response_model=SpriteResponse)
def create_sprite(request: SpriteCreate):
    """Create a new sprite with specified size and fill color."""
    sprite = sprite_service.create_sprite(request.size, request.fill_color)
    return SpriteResponse(
        sprite_id=sprite.sprite_id,
        size=sprite.size,
        pixel_data=sprite.pixel_data,
        created_at=sprite.created_at
    )


@router.post("/{sprite_id}/set-pixels", response_model=SetPixelsResponse)
def set_pixels(sprite_id: str, request: SetPixelsRequest):
    """Set the entire pixel data for a sprite."""
    sprite, history_id = sprite_service.set_pixels(
        sprite_id,
        request.pixel_data,
        request.scaling_algorithm
    )

    if not sprite:
        raise HTTPException(status_code=404, detail="Sprite not found")

    return SetPixelsResponse(
        sprite_id=sprite_id,
        updated=True,
        history_id=history_id
    )


@router.get("/{sprite_id}/render", response_model=RenderResponse)
def render_sprite(
    sprite_id: str,
    format: Literal["base64", "png", "data-url"] = Query(default="base64"),
    scale: int = Query(default=1, ge=1, le=10)
):
    """Render a sprite as an image."""
    sprite = sprite_service.get_sprite(sprite_id)
    if not sprite:
        raise HTTPException(status_code=404, detail="Sprite not found")

    image_data = sprite_service.render_sprite(sprite_id, format, scale)

    return RenderResponse(
        sprite_id=sprite_id,
        image_data=image_data,
        size=sprite.size,
        format=format
    )


@router.put("/{sprite_id}/pixels", response_model=UpdatePixelsResponse)
def update_pixels(sprite_id: str, request: UpdatePixelsRequest):
    """Update specific pixels in a sprite."""
    sprite, history_id, before_img, after_img = sprite_service.update_pixels(
        sprite_id,
        request.changes
    )

    if not sprite:
        raise HTTPException(status_code=404, detail="Sprite not found")

    return UpdatePixelsResponse(
        sprite_id=sprite_id,
        pixels_changed=len(request.changes),
        history_id=history_id,
        before_image=before_img,
        after_image=after_img
    )


@router.get("/{sprite_id}/history/{history_id}", response_model=HistoryEntry)
def get_history_entry(sprite_id: str, history_id: str):
    """Get a specific history entry with before/after/diff images."""
    entry = sprite_service.get_history_entry(sprite_id, history_id)

    if not entry:
        raise HTTPException(status_code=404, detail="History entry not found")

    return HistoryEntry(**entry)


@router.post("/{sprite_id}/undo", response_model=UndoRedoResponse)
def undo(sprite_id: str):
    """Undo the last change."""
    sprite = sprite_service.undo(sprite_id)

    if not sprite:
        raise HTTPException(status_code=404, detail="Sprite not found")

    current_history_id = ""
    if sprite.history_index >= 0:
        current_history_id = sprite.history[sprite.history_index]["history_id"]

    return UndoRedoResponse(
        sprite_id=sprite_id,
        current_history_id=current_history_id,
        pixel_data=sprite.pixel_data,
        can_undo=sprite.can_undo(),
        can_redo=sprite.can_redo()
    )


@router.post("/{sprite_id}/redo", response_model=UndoRedoResponse)
def redo(sprite_id: str):
    """Redo the last undone change."""
    sprite = sprite_service.redo(sprite_id)

    if not sprite:
        raise HTTPException(status_code=404, detail="Sprite not found")

    current_history_id = ""
    if sprite.history_index >= 0:
        current_history_id = sprite.history[sprite.history_index]["history_id"]

    return UndoRedoResponse(
        sprite_id=sprite_id,
        current_history_id=current_history_id,
        pixel_data=sprite.pixel_data,
        can_undo=sprite.can_undo(),
        can_redo=sprite.can_redo()
    )


@router.get("/{sprite_id}/history", response_model=HistoryTimelineResponse)
def get_history_timeline(sprite_id: str):
    """Get the full history timeline with thumbnails."""
    timeline = sprite_service.get_history_timeline(sprite_id)

    if not timeline:
        raise HTTPException(status_code=404, detail="Sprite not found")

    return HistoryTimelineResponse(**timeline)
