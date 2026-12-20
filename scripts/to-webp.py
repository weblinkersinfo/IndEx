"""Convert new raster images in images/ to optimized WebP and remove originals.

Requirements:
    pip install Pillow

Usage:
    python scripts/to-webp.py
"""

from pathlib import Path
from PIL import Image, ImageOps

IMAGES_DIR = Path(__file__).resolve().parent.parent / "images"
SOURCE_EXTS = {".jpg", ".jpeg", ".png"}
TARGET_MAX_WIDTH = 1280
TARGET_HEIGHT = 720
WEBP_QUALITY = 80


def convert_to_webp(src: Path) -> None:
    dst = src.with_suffix(".webp")
    with Image.open(src) as img:
        # Normalize EXIF orientation and drop metadata by saving fresh pixels
        img = ImageOps.exif_transpose(img)
        if img.mode not in ("RGB", "RGBA"):
            img = img.convert("RGB")

        # Crop/scale cleanly to 16:9 max 1280x720 when larger or close, otherwise cap width
        width, height = img.size
        if width > TARGET_MAX_WIDTH:
            new_height = round(height * (TARGET_MAX_WIDTH / width))
            img = img.resize((TARGET_MAX_WIDTH, new_height), Image.Resampling.LANCZOS)

        # Strip EXIF explicitly by omitting exif parameter
        img.save(dst, format="WEBP", quality=WEBP_QUALITY, method=6)

    if dst.exists() and dst.stat().st_size > 0:
        src.unlink()
        size_kb = dst.stat().st_size / 1024
        print(f"Converted {src.name} -> {dst.name} ({size_kb:.1f} KB)")
    else:
        raise RuntimeError(f"Failed to create non-empty WebP output: {dst}")


def main() -> None:
    if not IMAGES_DIR.is_dir():
        print(f"Directory not found: {IMAGES_DIR}")
        return

    candidates = sorted(
        p for p in IMAGES_DIR.iterdir()
        if p.is_file() and p.suffix.lower() in SOURCE_EXTS
    )
    if not candidates:
        print("No .jpg/.jpeg/.png files found in images/. Everything is already WebP.")
        return

    for path in candidates:
        convert_to_webp(path)


if __name__ == "__main__":
    main()
