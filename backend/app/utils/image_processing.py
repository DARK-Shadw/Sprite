from PIL import Image, ImageDraw
import base64
from io import BytesIO
from typing import List, Tuple


def hex_to_rgb(hex_color: str) -> Tuple[int, int, int]:
    """Convert hex color to RGB tuple."""
    hex_color = hex_color.lstrip('#')
    return tuple(int(hex_color[i:i+2], 16) for i in (0, 2, 4))


def create_image_from_pixels(pixel_data: List[List[str]], scale: int = 1) -> Image.Image:
    """Create a PIL Image from pixel data."""
    size = len(pixel_data)
    img = Image.new('RGB', (size, size))

    for y in range(size):
        for x in range(size):
            color = hex_to_rgb(pixel_data[y][x])
            img.putpixel((x, y), color)

    if scale > 1:
        img = img.resize((size * scale, size * scale), Image.NEAREST)

    return img


def scale2x(img: Image.Image) -> Image.Image:
    """
    Scale2x algorithm for pixel art.
    Each pixel becomes a 2x2 block based on its neighbors.
    """
    width, height = img.size
    new_img = Image.new('RGB', (width * 2, height * 2))
    pixels = img.load()
    new_pixels = new_img.load()

    for y in range(height):
        for x in range(width):
            # Get neighbors (with boundary checks)
            c = pixels[x, y]
            n = pixels[x, y-1] if y > 0 else c
            s = pixels[x, y+1] if y < height-1 else c
            w = pixels[x-1, y] if x > 0 else c
            e = pixels[x+1, y] if x < width-1 else c

            # Scale2x algorithm
            x2, y2 = x * 2, y * 2

            if n != s and w != e:
                new_pixels[x2, y2] = w if n == w else c
                new_pixels[x2+1, y2] = e if n == e else c
                new_pixels[x2, y2+1] = w if s == w else c
                new_pixels[x2+1, y2+1] = e if s == e else c
            else:
                new_pixels[x2, y2] = c
                new_pixels[x2+1, y2] = c
                new_pixels[x2, y2+1] = c
                new_pixels[x2+1, y2+1] = c

    return new_img


def scale3x(img: Image.Image) -> Image.Image:
    """
    Scale3x algorithm for pixel art.
    Each pixel becomes a 3x3 block based on its neighbors.
    """
    width, height = img.size
    new_img = Image.new('RGB', (width * 3, height * 3))
    pixels = img.load()
    new_pixels = new_img.load()

    for y in range(height):
        for x in range(width):
            # Get all 8 neighbors (with boundary checks)
            c = pixels[x, y]
            n = pixels[x, y-1] if y > 0 else c
            s = pixels[x, y+1] if y < height-1 else c
            w = pixels[x-1, y] if x > 0 else c
            e = pixels[x+1, y] if x < width-1 else c
            nw = pixels[x-1, y-1] if x > 0 and y > 0 else c
            ne = pixels[x+1, y-1] if x < width-1 and y > 0 else c
            sw = pixels[x-1, y+1] if x > 0 and y < height-1 else c
            se = pixels[x+1, y+1] if x < width-1 and y < height-1 else c

            # Scale3x algorithm
            x3, y3 = x * 3, y * 3

            if n != s and w != e:
                new_pixels[x3, y3] = nw if n == w else c
                new_pixels[x3+1, y3] = n if n == n else c
                new_pixels[x3+2, y3] = ne if n == e else c
                new_pixels[x3, y3+1] = w if w == w else c
                new_pixels[x3+1, y3+1] = c
                new_pixels[x3+2, y3+1] = e if e == e else c
                new_pixels[x3, y3+2] = sw if s == w else c
                new_pixels[x3+1, y3+2] = s if s == s else c
                new_pixels[x3+2, y3+2] = se if s == e else c
            else:
                for dy in range(3):
                    for dx in range(3):
                        new_pixels[x3+dx, y3+dy] = c

    return new_img


def apply_scaling_algorithm(img: Image.Image, algorithm: str) -> Image.Image:
    """Apply the specified scaling algorithm."""
    if algorithm == "scale2x":
        return scale2x(img)
    elif algorithm == "scale3x":
        return scale3x(img)
    else:  # nearest-neighbor
        return img


def image_to_base64(img: Image.Image, format: str = "PNG") -> str:
    """Convert PIL Image to base64 string."""
    buffered = BytesIO()
    img.save(buffered, format=format)
    return base64.b64encode(buffered.getvalue()).decode('utf-8')


def image_to_data_url(img: Image.Image, format: str = "PNG") -> str:
    """Convert PIL Image to data URL."""
    b64 = image_to_base64(img, format)
    return f"data:image/{format.lower()};base64,{b64}"


def create_diff_image(before_data: List[List[str]], after_data: List[List[str]]) -> Image.Image:
    """Create a diff image highlighting changed pixels."""
    size = len(before_data)
    img = Image.new('RGB', (size, size))

    for y in range(size):
        for x in range(size):
            if before_data[y][x] != after_data[y][x]:
                # Highlight changed pixels with a bright color overlay
                color = hex_to_rgb(after_data[y][x])
                # Add a red tint to show changes
                color = (min(255, color[0] + 100), color[1], color[2])
                img.putpixel((x, y), color)
            else:
                color = hex_to_rgb(after_data[y][x])
                img.putpixel((x, y), color)

    return img


def create_thumbnail(pixel_data: List[List[str]], size: int = 32) -> str:
    """Create a thumbnail image and return as base64."""
    img = create_image_from_pixels(pixel_data)
    img = img.resize((size, size), Image.NEAREST)
    return image_to_base64(img)
