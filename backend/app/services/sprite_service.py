from typing import Dict, Optional, List
from uuid import uuid4
from app.models import Sprite, PixelChange
from app.utils.image_processing import (
    create_image_from_pixels,
    apply_scaling_algorithm,
    image_to_base64,
    image_to_data_url,
    create_diff_image,
    create_thumbnail
)


class SpriteService:
    def __init__(self):
        self.sprites: Dict[str, Sprite] = {}

    def create_sprite(self, size: int, fill_color: str) -> Sprite:
        """Create a new sprite."""
        sprite_id = str(uuid4())
        sprite = Sprite(sprite_id, size, fill_color)
        self.sprites[sprite_id] = sprite
        return sprite

    def get_sprite(self, sprite_id: str) -> Optional[Sprite]:
        """Get a sprite by ID."""
        return self.sprites.get(sprite_id)

    def set_pixels(self, sprite_id: str, pixel_data: List[List[str]], scaling_algorithm: str = "nearest-neighbor") -> tuple:
        """Set the entire pixel data for a sprite."""
        sprite = self.get_sprite(sprite_id)
        if not sprite:
            return None, None

        before_data = [row[:] for row in sprite.pixel_data]
        sprite.pixel_data = [row[:] for row in pixel_data]

        # Create change list for history
        changes = []
        for y in range(len(pixel_data)):
            for x in range(len(pixel_data[0])):
                if before_data[y][x] != pixel_data[y][x]:
                    changes.append(PixelChange(x=x, y=y, color=pixel_data[y][x]))

        history_id = sprite.add_history(changes, before_data, sprite.pixel_data)
        return sprite, history_id

    def update_pixels(self, sprite_id: str, changes: List[PixelChange]) -> tuple:
        """Update specific pixels in a sprite."""
        sprite = self.get_sprite(sprite_id)
        if not sprite:
            return None, None, None, None

        before_data = [row[:] for row in sprite.pixel_data]

        # Apply changes
        for change in changes:
            if 0 <= change.x < sprite.size and 0 <= change.y < sprite.size:
                sprite.pixel_data[change.y][change.x] = change.color

        after_data = [row[:] for row in sprite.pixel_data]

        # Create before and after images
        before_img = create_image_from_pixels(before_data)
        after_img = create_image_from_pixels(after_data)
        before_b64 = image_to_base64(before_img)
        after_b64 = image_to_base64(after_img)

        history_id = sprite.add_history(changes, before_data, after_data)

        return sprite, history_id, before_b64, after_b64

    def render_sprite(self, sprite_id: str, format: str = "base64", scale: int = 1) -> Optional[str]:
        """Render a sprite as an image."""
        sprite = self.get_sprite(sprite_id)
        if not sprite:
            return None

        img = create_image_from_pixels(sprite.pixel_data, scale)

        if format == "data-url":
            return image_to_data_url(img)
        else:
            return image_to_base64(img)

    def get_history_entry(self, sprite_id: str, history_id: str) -> Optional[dict]:
        """Get a specific history entry."""
        sprite = self.get_sprite(sprite_id)
        if not sprite:
            return None

        for entry in sprite.history:
            if entry["history_id"] == history_id:
                before_img = create_image_from_pixels(entry["before_data"])
                after_img = create_image_from_pixels(entry["after_data"])
                diff_img = create_diff_image(entry["before_data"], entry["after_data"])

                return {
                    "history_id": entry["history_id"],
                    "timestamp": entry["timestamp"],
                    "changes": entry["changes"],
                    "before_image": image_to_base64(before_img),
                    "after_image": image_to_base64(after_img),
                    "diff_image": image_to_base64(diff_img)
                }

        return None

    def undo(self, sprite_id: str) -> Optional[Sprite]:
        """Undo the last change."""
        sprite = self.get_sprite(sprite_id)
        if not sprite:
            return None

        sprite.undo()
        return sprite

    def redo(self, sprite_id: str) -> Optional[Sprite]:
        """Redo the last undone change."""
        sprite = self.get_sprite(sprite_id)
        if not sprite:
            return None

        sprite.redo()
        return sprite

    def get_history_timeline(self, sprite_id: str) -> Optional[dict]:
        """Get the full history timeline with thumbnails."""
        sprite = self.get_sprite(sprite_id)
        if not sprite:
            return None

        timeline = []
        for entry in sprite.history:
            thumbnail = create_thumbnail(entry["after_data"])
            timeline.append({
                "history_id": entry["history_id"],
                "timestamp": entry["timestamp"],
                "thumbnail": thumbnail
            })

        return {
            "sprite_id": sprite_id,
            "history": timeline,
            "current_index": sprite.history_index
        }


# Global instance
sprite_service = SpriteService()
