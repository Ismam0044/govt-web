"""Turn a real pencil drawing (scan or phone photo) into the site's background art.

The site draws the art as a CSS mask in its own green (globals.css .sketch-bg / .sketch-horizon),
so all this file needs is the graphite itself as transparency: dark pencil = opaque, paper = clear.
The pencil's natural shading, pressure and grain are kept (that is what makes it look hand-drawn).

Usage (from the portal folder):
    python tools/art/from_scan.py <drawing.jpg> background      -> apps/web/public/art/background.png
    python tools/art/from_scan.py <drawing.jpg> horizon         -> apps/web/public/art/horizon.png
    python tools/art/from_scan.py <drawing.jpg> scene           -> tools/art/scenes/<name>.png (any shape, for trace.py)
    options: --paper 0.15 (pen-and-pencil line work)   --crop 0.02,0.08,0.02,0.04 (trim sheet edges)
Then set the slot in packages/content/src/art.ts:
    background: { src: "/art/background.png", credit: "<artist's name>", licence: "<licence>" }
and run `npm run check:art` in apps/web (size, transparency and credit are checked).

Steps: even out the lighting of a phone photo (divide by a heavy blur of itself), find the paper
level, map paper -> transparent and the darkest graphite -> opaque with a soft curve, drop specks,
resize to the slot, save greyscale+alpha PNG (small files, no colour needed for a mask).
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "apps" / "web" / "public" / "art"
SLOTS = {"background": (2400, 1600, 300_000), "horizon": (3200, 300, 200_000), "scene": (0, 0, 0)}
SCENES = Path(__file__).resolve().parent / "scenes"
SCENE_LONG_SIDE = 1400  # "scene": keep the drawing's own proportions, for trace.py (side columns)


def convert(src: Path, slot: str, paper_pct: float = 0.60, crop: tuple[float, ...] = (0, 0, 0, 0), name: str = "") -> Path:
    width, height, budget = SLOTS[slot]
    img = ImageOps.exif_transpose(Image.open(src)).convert("L")
    # Optional trim (fractions of the sheet: left, top, right, bottom): sheet edges, notes, stamps.
    if any(crop):
        w, h = img.size
        img = img.crop((round(w * crop[0]), round(h * crop[1]), round(w * (1 - crop[2])), round(h * (1 - crop[3]))))

    # 1. Flatten uneven light (shadows from a phone, yellowed paper): divide by the blurred page.
    page = img.filter(ImageFilter.GaussianBlur(radius=max(img.size) // 40))
    ratio = np.asarray(img, dtype=np.float32) / np.maximum(np.asarray(page, dtype=np.float32), 1.0)
    flat = Image.fromarray(np.clip(ratio * 235.0, 0, 255).astype(np.uint8))

    # 2. Paper level = a high percentile; darkest graphite = a low one.
    hist = flat.histogram()
    total = sum(hist)

    def pct(p: float) -> int:
        acc = 0
        for value, count in enumerate(hist):
            acc += count
            if acc >= total * p:
                return value
        return 255

    # Soft pencil shades much of the sheet; pen line work leaves most of it bare paper, so its paper
    # level must sit lower: use --paper 0.15 for pen-and-pencil (else the paper tone shows as a wash).
    paper, dark = pct(paper_pct), pct(0.005)
    span = max(paper - dark, 1)

    # 3. Ink amount 0..255 with a gentle curve: light strokes stay faint, like real pencil.
    def ink(v: int) -> int:
        t = (paper - v) / span
        t = 0.0 if t <= 0.04 else min(1.0, t)
        return round(255 * t**0.85)

    alpha = flat.point(ink).filter(ImageFilter.MedianFilter(3))  # drop dust and paper grain specks

    if slot == "scene":  # no slot to fit: scale the long side only, write a scene for trace.py
        k = SCENE_LONG_SIDE / max(alpha.size)
        alpha = alpha.resize((round(alpha.width * k), round(alpha.height * k)), Image.LANCZOS)
        alpha = alpha.point(lambda v: 0 if v < 32 else (v // 32) * 32 + 16)
        SCENES.mkdir(parents=True, exist_ok=True)
        dest = SCENES / f"{name or src.stem}.png"
        Image.merge("LA", (Image.new("L", alpha.size, 0), alpha)).save(dest, optimize=True)
        print(f"{dest} {alpha.size}")
        return dest

    # 4. Fit the slot (cover, centred), keep the art's own proportions.
    alpha = ImageOps.fit(alpha, (width, height), Image.LANCZOS)

    def save(scale: float) -> None:
        size = (round(width * scale), round(height * scale))
        a = alpha if scale == 1 else alpha.resize(size, Image.LANCZOS)
        # 8 ink levels, applied after any resize (resizing would smooth them back into many):
        # steps of ~1% opacity at the site's 7-12% strength, invisible, and a far smaller PNG.
        # The faintest 1/8 (paper grain, under ~1.5% on the page) is dropped.
        a = a.point(lambda v: 0 if v < 32 else (v // 32) * 32 + 16)
        Image.merge("LA", (Image.new("L", a.size, 0), a)).save(dest, optimize=True)

    OUT.mkdir(parents=True, exist_ok=True)
    dest = OUT / f"{slot}.png"
    save(1)
    # Over budget: shrink step by step (keeps the look, loses only invisible detail).
    scale = 0.9
    while dest.stat().st_size > budget and scale > 0.55:
        save(scale)
        scale -= 0.05
    print(f"{dest} {dest.stat().st_size // 1024} KB (budget {budget // 1024} KB)")
    return dest


if __name__ == "__main__":
    import argparse

    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("drawing", type=Path)
    ap.add_argument("slot", choices=SLOTS)
    ap.add_argument("--paper", type=float, default=0.60, help="paper percentile (0.60 pencil, 0.15 pen)")
    ap.add_argument("--crop", default="0,0,0,0", help="trim fractions left,top,right,bottom")
    ap.add_argument("--name", default="", help="scene slot: output name (default: the drawing's file name)")
    a = ap.parse_args()
    convert(a.drawing, a.slot, a.paper, tuple(float(x) for x in a.crop.split(",")), a.name)
