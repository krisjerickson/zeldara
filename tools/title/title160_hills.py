#!/usr/bin/env python3
"""Round 160 (Kris: "in the top right, there is a hill that looks like it has a moving aurora effect, that needs to be removed"): the title's
moving sky (round 146's frames, box 0) also bends the mountains under it. This cuts the painting's own mountains and hills — everything below
the skyline, down to the band where the falls begin — as one still picture laid over the moving frames, so only the sky moves.
The skyline is found column by column: from the top, the first pixel that is no longer sky (sky: dark blue, violet or aurora green-teal).
    python3 tools/title/title160_hills.py <title painting .webp> assets/title/t160"""
import sys, os, json, numpy as np, cv2
from PIL import Image
SRC, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
im = np.asarray(Image.open(SRC).convert('RGB')).astype(np.int32); H, W = im.shape[:2]
X0, X1, Y1 = 880, 1266, 260       # the top right, where the moving sky bends the mountains (box 0 ends at x 1266)
mx = im.max(-1); line = np.full(W, Y1)
for x in range(X0, X1):      # the skyline: the mountains' black outline, the first near-black pixel from the top
    col = mx[15:Y1, x]; line[x] = 15 + int(np.argmax(col < 50)) if (col < 50).any() else Y1
seg = line[X0:X1].astype(np.float32); seg = np.array([np.median(seg[max(0, i - 7):i + 8]) for i in range(len(seg))]); line[X0:X1] = (seg - 2).astype(int)
BAND = 62      # the mountains and the hill tops; the falls below keep moving
FALLS = [(1185, 95, 1245, 180)]      # the top-right waterfall stays alive
a = np.zeros((H, W), np.float32)
for x in range(X0, X1):
    y0 = int(line[x]); a[y0:min(H, y0 + BAND), x] = 1
for fx0, fy0, fx1, fy1 in FALLS: a[fy0:fy1, fx0:fx1] = 0
a = cv2.GaussianBlur(a, (0, 0), 1.6)      # soft edges both sides
ys, xs = np.nonzero(a > 0.01); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
rgba = np.dstack([im[y0:y1, x0:x1].astype(np.uint8), (a[y0:y1, x0:x1] * 255).astype(np.uint8)])
Image.fromarray(rgba).save(os.path.join(OUT, 'hills.webp'), quality=92)
json.dump({'x': int(x0), 'y': int(y0), 'w': int(x1 - x0), 'h': int(y1 - y0)}, open(os.path.join(OUT, 'hills.json'), 'w'))
print('hills', x0, y0, x1 - x0, y1 - y0, 'skyline', int(line[X0:X1].min()), int(line[X0:X1].max()))
