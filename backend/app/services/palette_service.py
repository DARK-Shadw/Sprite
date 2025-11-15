from typing import Dict, Optional, List
from uuid import uuid4


# Preset color palettes
PRESET_PALETTES = [
    {
        "name": "Game Boy",
        "colors": ["#0f380f", "#306230", "#8bac0f", "#9bbc0f"]
    },
    {
        "name": "Game Boy Pocket",
        "colors": ["#000000", "#545454", "#a9a9a9", "#ffffff"]
    },
    {
        "name": "PICO-8",
        "colors": [
            "#000000", "#1D2B53", "#7E2553", "#008751",
            "#AB5236", "#5F574F", "#C2C3C7", "#FFF1E8",
            "#FF004D", "#FFA300", "#FFEC27", "#00E436",
            "#29ADFF", "#83769C", "#FF77A8", "#FFCCAA"
        ]
    },
    {
        "name": "NES",
        "colors": [
            "#7C7C7C", "#0000FC", "#0000BC", "#4428BC",
            "#940084", "#A80020", "#A81000", "#881400",
            "#503000", "#007800", "#006800", "#005800",
            "#004058", "#000000", "#000000", "#000000"
        ]
    },
    {
        "name": "CGA",
        "colors": [
            "#000000", "#0000AA", "#00AA00", "#00AAAA",
            "#AA0000", "#AA00AA", "#AA5500", "#AAAAAA",
            "#555555", "#5555FF", "#55FF55", "#55FFFF",
            "#FF5555", "#FF55FF", "#FFFF55", "#FFFFFF"
        ]
    },
    {
        "name": "Commodore 64",
        "colors": [
            "#000000", "#FFFFFF", "#880000", "#AAFFEE",
            "#CC44CC", "#00CC55", "#0000AA", "#EEEE77",
            "#DD8855", "#664400", "#FF7777", "#333333",
            "#777777", "#AAFF66", "#0088FF", "#BBBBBB"
        ]
    },
    {
        "name": "Apple II",
        "colors": [
            "#000000", "#901740", "#402CA5", "#D043E5",
            "#006940", "#808080", "#2F95E5", "#BFCCFF",
            "#405400", "#D06A1A", "#808080", "#FFA8FF",
            "#1BD000", "#FFFF00", "#72FF2A", "#FFFFFF"
        ]
    },
    {
        "name": "Autumn",
        "colors": ["#5d2e00", "#8b4500", "#cd8500", "#ffb700", "#ffd700"]
    },
    {
        "name": "Ice Cream",
        "colors": ["#7c3f58", "#eb6b6f", "#f9a875", "#fff6d3", "#a8e6cf"]
    }
]


class PaletteService:
    def __init__(self):
        self.palettes: Dict[str, dict] = {}

        # Initialize with presets
        for preset in PRESET_PALETTES:
            palette_id = str(uuid4())
            self.palettes[palette_id] = {
                "palette_id": palette_id,
                "name": preset["name"],
                "colors": preset["colors"]
            }

    def create_palette(self, name: str, colors: List[str]) -> dict:
        """Create a new color palette."""
        palette_id = str(uuid4())
        palette = {
            "palette_id": palette_id,
            "name": name,
            "colors": colors
        }
        self.palettes[palette_id] = palette
        return palette

    def get_palette(self, palette_id: str) -> Optional[dict]:
        """Get a palette by ID."""
        return self.palettes.get(palette_id)

    def get_presets(self) -> List[dict]:
        """Get all preset palettes."""
        return [
            {
                "name": palette["name"],
                "colors": palette["colors"],
                "palette_id": palette["palette_id"]
            }
            for palette in self.palettes.values()
        ]


# Global instance
palette_service = PaletteService()
