#!/usr/bin/env python3
"""Round 146 — packs the moving title's frames (title_frames.py) for the game: only what moves is kept. The changed areas over the whole loop
are found, grouped into boxes, and each box is saved as one strip of its N frames side by side (webp). The game draws the still painting and,
over it, the current frame of each box (src/js/27zzc-title146.js).      python3 tools/title/title_pack.py <frames_dir> <src.png> <out_dir>"""
import sys, os, json, glob
import numpy as np, cv2
from PIL import Image
FD, SRC, OUT = sys.argv[1], sys.argv[2], sys.argv[3]; os.makedirs(OUT, exist_ok=True)
fr = sorted(glob.glob(os.path.join(FD, 'f[0-9][0-9].png'))); N = len(fr)
base = np.asarray(Image.open(SRC).convert('RGB')).astype(np.int16)
F = [np.asarray(Image.open(p).convert('RGB')).astype(np.int16) for p in fr]
ch = np.zeros(base.shape[:2], np.uint8)
for a in F: ch |= (np.abs(a - base).sum(2) > 14).astype(np.uint8)
ch = cv2.dilate(ch, np.ones((5, 5), np.uint8), iterations=1)
n, lab, st, _ = cv2.connectedComponentsWithStats(ch, 8)
boxes = []
for i in range(1, n):
    x, y, w, h, a = st[i]
    if a < 30: continue
    boxes.append([int(x), int(y), int(w), int(h)])
# merge boxes that overlap or nearly touch (fewer, larger strips)
def near(a, b, g=0): return not (a[0] > b[0] + b[2] + g or b[0] > a[0] + a[2] + g or a[1] > b[1] + b[3] + g or b[1] > a[1] + a[3] + g)
ch2 = True
while ch2:
    ch2 = False
    for i in range(len(boxes)):
        for j in range(i + 1, len(boxes)):
            if near(boxes[i], boxes[j]):
                a, b = boxes[i], boxes[j]; x0, y0 = min(a[0], b[0]), min(a[1], b[1]); x1, y1 = max(a[0] + a[2], b[0] + b[2]), max(a[1] + a[3], b[1] + b[3])
                boxes[i] = [x0, y0, x1 - x0, y1 - y0]; boxes.pop(j); ch2 = True; break
        if ch2: break
idx = {'w': int(base.shape[1]), 'h': int(base.shape[0]), 'n': N, 'fps': 10, 'boxes': []}
tot = 0
for k, (x, y, w, h) in enumerate(boxes):
    cols = max(1, min(N, 8000 // w)); rows = (N + cols - 1) // cols
    strip = Image.new('RGB', (w * cols, h * rows))
    for f, a in enumerate(F): strip.paste(Image.fromarray(a[y:y + h, x:x + w].astype(np.uint8)), ((f % cols) * w, (f // cols) * h))
    nm = 'b%02d.webp' % k; strip.save(os.path.join(OUT, nm), quality=84, method=5); tot += os.path.getsize(os.path.join(OUT, nm))
    idx['boxes'].append({'f': nm, 'x': x, 'y': y, 'w': w, 'h': h, 'c': cols})
json.dump(idx, open(os.path.join(OUT, 'index.json'), 'w'))
print('%d boxes, %.0f %% of the picture, %.2f MB' % (len(boxes), 100.0 * sum(b[2] * b[3] for b in boxes) / (base.shape[0] * base.shape[1]), tot / 1e6))
