#!/usr/bin/env python3
"""Round 151b (Kris on the layered title: "the waterfalls from the digital effect was good. lets try that again instead of more painted image
waterfalls. let's also try to make the water ripple digitally … the aurora looks bad. let's see if we can make this move digitally"). Masks cut
from the title base (tl_base) for the live effects drawn in the browser (27zzr ZT151): the lake's water (ripples), the aurora in the sky (sway
and shimmer) and in the lake, and each fall (streaks running down). Writes assets/title/t151/{water,sky,falls}.png + index.json (each mask
cropped to its box; alpha = the mask)."""
import json, os, sys
import numpy as np, cv2
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
base = np.asarray(Image.open(os.path.join(R, 'assets', 'scenery', 'rooms', 'tl_base.webp')).convert('RGB')).astype(np.float32)
H, W, _ = base.shape; YY, XX = np.mgrid[0:H, 0:W].astype(np.float32)
hsv = cv2.cvtColor(base.astype(np.uint8), cv2.COLOR_RGB2HSV).astype(np.float32); Hh, S, V = hsv[..., 0], hsv[..., 1] / 255, hsv[..., 2] / 255
feather = lambda m, r: cv2.GaussianBlur(m.astype(np.float32), (0, 0), r)
OUT = os.path.join(R, 'assets', 'title', 't151'); os.makedirs(OUT, exist_ok=True)
def save(name, m, box):
    x0, y0, x1, y1 = box; a = (np.clip(m[y0:y1, x0:x1], 0, 1) * 255).astype(np.uint8)
    Image.fromarray(a, 'L').save(os.path.join(OUT, name)); return {'f': name, 'x': x0, 'y': y0, 'w': x1 - x0, 'h': y1 - y0}
# the lake: water hues (blue / teal) and the aurora's reflection inside the lake's outline, not the World Tree's isle nor the shores
lake_poly = np.array([[150, 250], [420, 185], [760, 170], [1060, 180], [1300, 300], [1290, 430], [1140, 480], [1100, 580], [1000, 700], [880, 860], [560, 880], [380, 800], [280, 660], [220, 470], [170, 360]], np.int32)
inlake = np.zeros((H, W), np.uint8); cv2.fillPoly(inlake, [lake_poly], 1)
Vb = cv2.GaussianBlur(V, (0, 0), 3); tex = np.sqrt(np.maximum(cv2.GaussianBlur(V * V, (0, 0), 3) - Vb * Vb, 0))      # local texture: rocks are busy, water is smooth
blue = (Hh > 88) & (Hh < 128) & (S > 0.8) & (V > 0.08) & (V < 0.8) & (tex < 0.09)
near = cv2.dilate(blue.astype(np.uint8), np.ones((15, 15), np.uint8)) > 0
refl = (((Hh > 35) & (Hh < 100)) | ((Hh > 125) & (Hh < 165))) & (S > 0.55) & (V < 0.85) & (YY < 480) & near & (tex < 0.11)
w0 = ((blue | refl) & (inlake > 0)).astype(np.uint8)
w0 = cv2.morphologyEx(w0, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); w0 = cv2.morphologyEx(w0, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
n, lab, st, _ = cv2.connectedComponentsWithStats(w0); keep = np.zeros_like(w0)
for i in range(1, n):
    if st[i, cv2.CC_STAT_AREA] > 4000: keep[lab == i] = 1
isle = ((XX - 770) / 200) ** 2 + ((YY - 360) / 160) ** 2 < 1
water = feather((keep > 0) & ~isle, 1.5)
I = {'w': W, 'h': H}
I['water'] = save('water.png', water, (150, 165, 1310, 880))
# the aurora's (and the lava's) reflection in the upper lake: the light's own colours, smooth, inside the lake
rf = (((Hh > 35) & (Hh < 100)) | ((Hh > 125) & (Hh < 170))) & (S > 0.5) & (V > 0.25) & (V < 0.95) & (YY > 200) & (YY < 470) & (inlake > 0) & ~isle & (tex < 0.13)
rf = cv2.morphologyEx(rf.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
n2, lab2, st2, _ = cv2.connectedComponentsWithStats(rf); rk = np.zeros_like(rf)
for i in range(1, n2):
    if st2[i, cv2.CC_STAT_AREA] > 150: rk[lab2 == i] = 1
I['refl'] = save('refl.png', feather(rk > 0, 2.0), (150, 190, 1310, 480))
# the aurora in the sky
au = (S > 0.35) & (V > 0.4) & (((Hh > 35) & (Hh < 100)) | ((Hh > 120) & (Hh < 160))) & (YY < 140) & (XX > 440) & (XX < 1300)
I['sky'] = save('sky.png', feather(au, 2.5), (440, 0, 1300, 150))
# the falls (boxes as in round 146, checked on the new base): water bright and bluish, lava hot
FALLS = [(258, 198, 322, 290, 'lava'), (98, 528, 152, 640, 'w'), (172, 512, 204, 572, 'w'), (80, 335, 128, 400, 'w'), (866, 152, 904, 204, 'w'),
         (1192, 102, 1224, 152, 'w'), (1406, 92, 1444, 142, 'w'), (1062, 206, 1094, 248, 'w'), (1296, 312, 1334, 384, 'w'), (1404, 556, 1448, 644, 'w')]
I['falls'] = []
for i, (x0, y0, x1, y1, k) in enumerate(FALLS):
    sub = base[y0:y1, x0:x1]; m = np.zeros((H, W), np.float32)
    m[y0:y1, x0:x1] = ((sub[..., 0] > 170) & (sub[..., 1] > 60)) if k == 'lava' else ((sub.mean(2) > 105) & (sub[..., 2] >= sub[..., 0]))
    d = save('fall_%d.png' % i, feather(m, 1.0), (x0, y0, x1, y1)); d['k'] = k; I['falls'].append(d)
json.dump(I, open(os.path.join(OUT, 'index.json'), 'w'))
print('water px', int((water > 0.5).sum()), 'sky px', int((au).sum()), 'falls', len(I['falls']))
