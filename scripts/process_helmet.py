#!/usr/bin/env python3
"""Generate helmet PNG from image.png — background cutout, strap removed."""

from __future__ import annotations

from collections import deque
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "image.png"
OUT_WEB = ROOT / "public/images/helmet.png"

# つば直下で切り、顎紐以下を除去（原寸 1254px 基準）
STRAP_CROP_Y = 558


def is_backdrop(r: int, g: int, b: int) -> bool:
    mn = min(r, g, b)
    mx = max(r, g, b)
    return mx > 235 and (mx - mn) <= 18


def remove_border_backdrop(im: Image.Image) -> None:
    px = im.load()
    w, h = im.size
    visited: set[tuple[int, int]] = set()
    q: deque[tuple[int, int]] = deque()

    for x in range(w):
        for y in (0, h - 1):
            if px[x, y][3] > 0 and is_backdrop(*px[x, y][:3]):
                visited.add((x, y))
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if px[x, y][3] > 0 and is_backdrop(*px[x, y][:3]) and (x, y) not in visited:
                visited.add((x, y))
                q.append((x, y))

    while q:
        x, y = q.popleft()
        px[x, y] = (0, 0, 0, 0)
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if (
                0 <= nx < w
                and 0 <= ny < h
                and (nx, ny) not in visited
                and px[nx, ny][3] > 0
                and is_backdrop(*px[nx, ny][:3])
            ):
                visited.add((nx, ny))
                q.append((nx, ny))


def fill_enclosed_backdrop(im: Image.Image) -> None:
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a > 0 and is_backdrop(r, g, b):
                px[x, y] = (255, 255, 255, 255)


def crop_to_content(im: Image.Image) -> Image.Image:
    bbox = im.getbbox()
    if bbox:
        return im.crop(bbox)
    return im


def crop_off_strap(im: Image.Image) -> Image.Image:
    w, h = im.size
    scale = h / 1254
    crop_y = int(STRAP_CROP_Y * scale)
    crop_y = max(1, min(crop_y, h))
    return im.crop((0, 0, w, crop_y))


def process(source: Image.Image) -> Image.Image:
    dome = crop_off_strap(source.convert("RGBA"))
    remove_border_backdrop(dome)
    fill_enclosed_backdrop(dome)
    return crop_to_content(dome)


def main() -> None:
    source = Image.open(SOURCE)
    web = process(source)
    OUT_WEB.parent.mkdir(parents=True, exist_ok=True)
    web.save(OUT_WEB, optimize=True)
    print(f"Saved {OUT_WEB} ({web.size[0]}x{web.size[1]})")


if __name__ == "__main__":
    main()
