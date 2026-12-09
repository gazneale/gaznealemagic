#!/usr/bin/env python3
"""
Regenerate the polaroid edge-wear overlays (images/wear-1.png .. wear-4.png).

Each variant uses a different seed so no two polaroid frames wear the same,
and css/style.css mirrors + cycles them across the frames (no CSS change
needed unless you add/remove frames).

Usage:
  python3 tools/regenerate-wear.py                       # current look
  python3 tools/regenerate-wear.py --caps 0.35,0.32,0.4,0.3   # lighter wear
  python3 tools/regenerate-wear.py --seeds 3,11,5,42     # new patterns
"""
import argparse
import os

import numpy as np
from PIL import Image

HERE = __file__.rsplit("/", 1)[0] if "/" in __file__ else "."
ROOT = HERE + "/.."

parser = argparse.ArgumentParser(description="Re-bake the polaroid edge-wear overlays")
parser.add_argument("--seeds", type=str, default="8,19,33,47", help="comma-separated seeds for wear-1..4")
parser.add_argument("--caps", type=str, default="0.52,0.49,0.56,0.45",
                    help="max wear opacity per variant (current subtle look)")
parser.add_argument("--tile", type=str, default="600x400", help="overlay size, ~3:2 to match polaroids")
parser.add_argument("--band", type=float, default=0.955,
                    help="where the wear band starts: 0.9 = wider band, 0.955 = tight to the edge (current)")
args = parser.parse_args()

TW, TH = (int(v) for v in args.tile.split("x"))
seeds = [int(s) for s in args.seeds.split(",")]
caps = [float(c) for c in args.caps.split(",")]


def octave(rng, period):
    gy = max(2, int(round(TH / period)))
    gx = max(2, int(round(TW / period)))
    g = (rng.random((gy, gx)) * 255).astype(np.uint8)
    img = Image.fromarray(g)
    big = img.resize((TW, TH), Image.BICUBIC)
    return np.asarray(big, dtype=np.float32) / 255.0


def smoothstep(x, lo, hi):
    t = np.clip((x - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


yy, xx = np.mgrid[0:TH, 0:TW]
px = np.maximum(xx / (TW - 1), (TW - 1 - xx) / (TW - 1))
py = np.maximum(yy / (TH - 1), (TH - 1 - yy) / (TH - 1))
edge = np.maximum(px, py)
corner = px * py
band = smoothstep(edge, args.band, 1.0)
corner_w = smoothstep(corner, 0.80, 0.98)

for i, seed in enumerate(seeds):
    rng = np.random.default_rng(seed)
    n_fine = octave(rng, 5)
    n_patch = octave(rng, 16)

    scuff = band * (0.35 + 0.65 * corner_w) * smoothstep(n_patch, 0.80, 0.95)
    speck = band * (0.35 + 0.65 * corner_w) * smoothstep(n_fine, 0.68, 0.92) * 0.45
    alpha = np.clip(scuff + speck, 0, 1) * caps[i]

    out = np.zeros((TH, TW, 4), dtype=np.uint8)
    out[..., 0] = 26; out[..., 1] = 22; out[..., 2] = 20
    out[..., 3] = (alpha * 255).astype(np.uint8)
    Image.fromarray(out).save(ROOT + "/images/wear-%d.png" % (i + 1), optimize=True)
    print("wear-%d.png (seed %d, cap %.2f)" % (i + 1, seed, caps[i]))
