#!/usr/bin/env python3
"""
Regenerate the distressed-ink erosion mask (images/erode-mask.png)
and re-inline it into css/style.css.

The mask is dual-channel (luminance + alpha) so every browser engine
applies the exact same erosion.

Usage:
  python3 tools/regenerate-erode.py                     # current look
  python3 tools/regenerate-erode.py --pits-percent 8    # sparser pits
  python3 tools/regenerate-erode.py --chips-depth 0.7   # deeper chips
"""
import argparse
import base64
import re

import numpy as np
from PIL import Image

HERE = __file__.rsplit("/", 1)[0] if "/" in __file__ else "."
ROOT = HERE + "/.."

parser = argparse.ArgumentParser(description="Re-bake the heading erosion mask")
parser.add_argument("--seed", type=int, default=19, help="noise seed (change for a different pattern)")
parser.add_argument("--pits-percent", type=int, default=12, help="%% of surface covered by fine pits (default 12)")
parser.add_argument("--pit-depth", type=float, default=0.18, help="max pit fade (default 0.18)")
parser.add_argument("--chips-percent", type=int, default=6, help="%% of surface covered by chips (default 6)")
parser.add_argument("--chip-depth", type=float, default=0.5, help="max chip fade (default 0.5)")
parser.add_argument("--holes-percent", type=int, default=2, help="%% full pinholes (default 2)")
parser.add_argument("--tile", type=str, default="600x120", help="mask size, ~5:1 wide to match heading lines")
args = parser.parse_args()

TW, TH = (int(v) for v in args.tile.split("x"))
rng = np.random.default_rng(args.seed)


def octave(period):
    """Random grid with ~`period`-px features, bilinear-upscaled to the tile.
    Grid is anisotropic (wide) so features stay round on the wide tile."""
    gy = max(2, int(round(TH / period)))
    gx = max(2, int(round(TW / period)))
    g = (rng.random((gy, gx)) * 255).astype(np.uint8)
    img = Image.fromarray(g)
    big = img.resize((TW, TH), Image.BILINEAR)
    return np.asarray(big, dtype=np.float32) / 255.0


def band(x, lo, hi):
    """Ramp 0->1 between percentile lo and hi (guaranteed coverage)."""
    p_lo = np.percentile(x, lo)
    p_hi = np.percentile(x, hi)
    return np.clip((x - p_lo) / max(p_hi - p_lo, 1e-6), 0, 1) ** 1.5


fine = band(octave(5), 100 - args.pits_percent, 100) * args.pit_depth
chips = band(octave(9), 100 - args.chips_percent, 100) * args.chip_depth
holes = band(octave(11), 100 - args.holes_percent, 100) * 0.9

depth = np.maximum(np.maximum(fine, chips), holes)
v = ((1 - depth) * 255).astype(np.uint8)
la = np.dstack([v, v]).astype(np.uint8)
Image.fromarray(la).save(ROOT + "/images/erode-mask.png", optimize=True)

b64 = base64.b64encode(open(ROOT + "/images/erode-mask.png", "rb").read()).decode()
uri = 'url("data:image/png;base64,' + b64 + '")'
css = open(ROOT + "/css/style.css").read()
css, n = re.subn(r'url\("data:image/png;base64,[^"]+"\)', uri, css)
open(ROOT + "/css/style.css", "w").write(css)

print("mask %dx%d saved and inlined into %d places" % (TW, TH, n))
print("mean ink opacity: %.1f%%" % (100 * (1 - depth.mean())))
print("remember to bump the ?v= number on the stylesheet links in index/faq/bars.html")
