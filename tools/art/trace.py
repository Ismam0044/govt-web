"""Trace the client's hand drawings into small SVG line-art pieces, each placed on purpose.

Input: the cleaned scenes in tools/art/scenes/ (made by from_scan.py: transparent PNG, ink = alpha).
Output: apps/web/public/art/*.svg, used as CSS masks and painted in the site's green
(globals.css; slots and credits in packages/content/src/art.ts).

    python tools/art/trace.py            (needs vtracer: pip install --target E:/dev-cache/pylibs vtracer)

Pieces (boxes are fractions of the scene: left, top, right, bottom):
    village  houses, trees, banana and coconut palms, sunrise  (river-village)  title band, empty slots
    village-footer   the same without the sun                    (river-village)  footer left
    cart     bullock cart with driver                            (bullock-cart)   footer right, 404 / empty results
    birds    birds in flight                                     (bullock-cart)   above one home heading

Tracing keeps the artist's own strokes (no redrawing): the ink is thresholded, traced to smooth
curves and tiny specks are dropped.
"""

import io
import re
import sys
from pathlib import Path

sys.path.insert(0, "E:/dev-cache/pylibs")
import vtracer  # noqa: E402
from PIL import Image, ImageFilter  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
SCENES = Path(__file__).resolve().parent / "scenes"
OUT = ROOT / "apps" / "web" / "public" / "art"

Box = tuple[float, float, float, float]
# name: (scene, crop box, boxes to erase first (background behind the subject), stroke thickening px)
PIECES: dict[str, tuple[str, Box, list[Box], int]] = {
    "village": ("river-village", (0.025, 0.0, 1.0, 0.585), [], 0),
    # The same village without the rising sun, for the footer's left end (client request).
    "village-footer": ("river-village", (0.025, 0.0, 1.0, 0.585), [(0.72, 0.335, 0.862, 0.432)], 0),
    "cart": ("bullock-cart", (0.205, 0.24, 0.915, 0.91), [(0.0, 0.0, 0.392, 0.474), (0.39, 0.42, 0.41, 0.45), (0.2, 0.45, 0.25, 0.49), (0.2, 0.6, 0.235, 0.7)], 3),
    "birds": ("bullock-cart", (0.43, 0.02, 0.96, 0.25), [], 3),
}


def ink(scene: str, box: Box, erase: list[Box], thicken: int) -> Image.Image:
    a = Image.open(SCENES / f"{scene}.png").getchannel("A")
    w, h = a.size
    for e in erase:
        a.paste(0, (round(w * e[0]), round(h * e[1]), round(w * e[2]), round(h * e[3])))
    if thicken:  # thin pen lines: match the pencil drawing's weight
        a = a.filter(ImageFilter.MaxFilter(thicken | 1))  # odd kernel size
    return a.crop((round(w * box[0]), round(h * box[1]), round(w * box[2]), round(h * box[3])))


def trim(a: Image.Image, pad: int = 6) -> Image.Image:
    l, t, r, b = a.point(lambda v: 255 if v >= 90 else 0).getbbox()
    return a.crop((max(l - pad, 0), max(t - pad, 0), min(r + pad, a.width), min(b + pad, a.height)))


def trace(alpha: Image.Image, name: str) -> Path:
    # Black strokes on white for the tracer; mid-grey pencil (>= 90 of 255 ink) counts as a stroke.
    bw = alpha.point(lambda v: 0 if v >= 90 else 255).convert("RGB")
    buf = io.BytesIO()
    bw.save(buf, "PNG")
    config = vtracer.Config(
        clustering="bw", mode="spline", binary_threshold=128, filter_speckle=24,  # drops stray specks
        corner_threshold=60, length_threshold=4.0, splice_threshold=45, path_precision=1, optimize=2,
    )
    svg = vtracer.convert_bytes(buf.getvalue(), config, "png")
    w, h = alpha.size
    # Scalable: keep the intrinsic size (for the aspect ratio) and add a viewBox; decoration only.
    svg = re.sub(r"<\?xml[^>]*>\s*", "", svg)
    svg = re.sub(r"<!--.*?-->\s*", "", svg, flags=re.S)
    svg = re.sub(r"<svg[^>]*>", f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" aria-hidden="true">', svg, count=1)
    svg = re.sub(r'fill="#[0-9A-Fa-f]{6}"', 'fill="#000"', svg)
    dest = OUT / f"{name}.svg"
    OUT.mkdir(parents=True, exist_ok=True)
    dest.write_text(svg, encoding="utf-8")
    print(f"{dest.name}: {w}x{h}, {dest.stat().st_size // 1024} KB")
    return dest


if __name__ == "__main__":
    only = set(sys.argv[1:])  # optional: trace just these pieces
    for name, spec in PIECES.items():
        if only and name not in only:
            continue
        trace(trim(ink(*spec)), name)
