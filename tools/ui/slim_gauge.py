#!/usr/bin/env python3
"""Round 146 — Kris's pick, the rune obelisk gauge, made slimmer with room for the numbers (Kris: "these are all worse than the original … the ask
was to make them thinner but still make sure there is enough space for the numbers"). No new painting: the original is re-cut.
  · the shaft loses columns from the middle of its (empty) slot only, so the pillars, their glowing lines and the gems are untouched;
  · the plaque loses the same columns from its plain middle; the numbers move into the bottom ring, which is big enough for two lines,
    and the heart (or the drop) takes the plaque (27zzd-vitals146.js);
  · the cap and the bottom ring are scaled as a whole to the new width (they stay round).
Writes assets/ui/gauge/rune_obelisk_s<k>.png for three slimness levels.     python3 tools/ui/slim_gauge.py"""
import json, os
import numpy as np
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
d = json.load(open(os.path.join(R, 'assets/scenery/index.json'))); v = d['items']['gauge_rune_obelisk']
src = Image.open(os.path.join(R, 'assets/scenery', v[0] + '.webp')).crop((v[1], v[2], v[1] + v[3], v[2] + v[4])).convert('RGBA')
A = np.asarray(src); H, W = A.shape[:2]; al = A[..., 3]
cx = W // 2
col = al[:, cx] < 40
# the slot: the longest transparent run down the middle
runs, cur = [], None
for y in range(H):
    if col[y]:
        cur = [y, y] if cur is None else [cur[0], y]
    elif cur: runs.append(cur); cur = None
if cur: runs.append(cur)
slot = max(runs, key=lambda r: r[1] - r[0]); sy0, sy1 = slot
mid = (sy0 + sy1) // 2; l = cx; r = cx
while l > 0 and al[mid, l - 1] < 40: l -= 1
while r < W - 1 and al[mid, r + 1] < 40: r += 1
# the plaque: the widest solid band above the slot
wid = [(al[y] > 40).sum() for y in range(sy0)]; mw = max(wid)
band, best = None, None
for y, w in enumerate(wid):
    if w >= 0.8 * mw: band = [y, y] if band is None else [band[0], y]
    elif band: best = band if best is None or band[1] - band[0] > best[1] - best[0] else best; band = None
if band and (best is None or band[1] - band[0] > best[1] - best[0]): best = band
py0, py1 = best
print('size', W, H, 'slot x', l, r, 'y', sy0, sy1, 'plaque y', py0, py1)
out_dir = os.path.join(R, 'assets/ui/gauge'); os.makedirs(out_dir, exist_ok=True)
for k, frac, sx in ((1, 0.7, 1.0), (2, 0.85, 1.0), (3, 0.85, 0.82)):
    cut = int((r - l) * frac); a0 = cx - cut // 2; a1 = a0 + cut; W2 = W - cut
    def drop(rows): return np.concatenate([rows[:, :a0], rows[:, a1:]], axis=1)
    top = Image.fromarray(A[:py0]).resize((W2, max(1, round(py0 * W2 / W))), Image.LANCZOS)
    pl = drop(A[py0:py1 + 1]); ph = pl.shape[0]; m0, m1 = int(ph * 0.4), int(ph * 0.6)
    grow = 0      # the plaque keeps its height: the numbers go in the ring below (27zzd), the heart or drop on the plaque
    plq = pl
    shaft = drop(A[py1 + 1:sy1 + 1])
    bot = Image.fromarray(A[sy1 + 1:]).resize((W2, max(1, round((H - sy1 - 1) * W2 / W))), Image.LANCZOS)
    out = np.concatenate([np.asarray(top), plq, shaft, np.asarray(bot)], axis=0)
    im = Image.fromarray(out)
    if sx != 1.0: im = im.resize((round(im.width * sx), im.height), Image.LANCZOS)      # the slimmest: the whole narrowed a little more
    im.save(os.path.join(out_dir, 'rune_obelisk_s%d.png' % k)); out = np.asarray(im)
    print('s%d' % k, out.shape[1], 'x', out.shape[0], 'ratio 1:%.1f' % (out.shape[0] / out.shape[1]))
