from pydantic import BaseModel, Field
from typing import List, Optional, Literal
from datetime import datetime
from uuid import uuid4


class SpriteCreate(BaseModel):
    size: Literal[16, 32, 64]
    fill_color: str = "#FFFFFF"


class PixelChange(BaseModel):
    x: int
    y: int
    color: str


class SetPixelsRequest(BaseModel):
    pixel_data: List[List[str]]
    scaling_algorithm: Optional[Literal["nearest-neighbor", "scale2x", "scale3x"]] = "nearest-neighbor"


class UpdatePixelsRequest(BaseModel):
    changes: List[PixelChange]


class SpriteResponse(BaseModel):
    sprite_id: str
    size: int
    pixel_data: List[List[str]]
    created_at: str


class SetPixelsResponse(BaseModel):
    sprite_id: str
    updated: bool
    history_id: str


class RenderResponse(BaseModel):
    sprite_id: str
    image_data: str
    size: int
    format: str


class UpdatePixelsResponse(BaseModel):
    sprite_id: str
    pixels_changed: int
    history_id: str
    before_image: str
    after_image: str


class HistoryEntry(BaseModel):
    history_id: str
    timestamp: str
    changes: List[PixelChange]
    before_image: str
    after_image: str
    diff_image: Optional[str] = None


class UndoRedoResponse(BaseModel):
    sprite_id: str
    current_history_id: str
    pixel_data: List[List[str]]
    can_undo: bool
    can_redo: bool


class PaletteCreate(BaseModel):
    name: str
    colors: List[str]


class Palette(BaseModel):
    palette_id: str
    name: str
    colors: List[str]


class HistoryTimelineEntry(BaseModel):
    history_id: str
    timestamp: str
    thumbnail: str


class HistoryTimelineResponse(BaseModel):
    sprite_id: str
    history: List[HistoryTimelineEntry]
    current_index: int


class Sprite:
    def __init__(self, sprite_id: str, size: int, fill_color: str):
        self.sprite_id = sprite_id
        self.size = size
        self.pixel_data = [[fill_color for _ in range(size)] for _ in range(size)]
        self.created_at = datetime.now().isoformat()
        self.history: List[dict] = []
        self.history_index = -1

    def add_history(self, changes: List[PixelChange], before_data: List[List[str]], after_data: List[List[str]]):
        # Remove any redo history if we're not at the end
        if self.history_index < len(self.history) - 1:
            self.history = self.history[:self.history_index + 1]

        history_entry = {
            "history_id": str(uuid4()),
            "timestamp": datetime.now().isoformat(),
            "changes": changes,
            "before_data": [row[:] for row in before_data],
            "after_data": [row[:] for row in after_data]
        }
        self.history.append(history_entry)
        self.history_index += 1
        return history_entry["history_id"]

    def undo(self):
        if self.history_index >= 0:
            entry = self.history[self.history_index]
            self.pixel_data = [row[:] for row in entry["before_data"]]
            self.history_index -= 1
            return True
        return False

    def redo(self):
        if self.history_index < len(self.history) - 1:
            self.history_index += 1
            entry = self.history[self.history_index]
            self.pixel_data = [row[:] for row in entry["after_data"]]
            return True
        return False

    def can_undo(self) -> bool:
        return self.history_index >= 0

    def can_redo(self) -> bool:
        return self.history_index < len(self.history) - 1
