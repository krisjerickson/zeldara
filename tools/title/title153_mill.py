"""Round 153 — the title's windmill as two layers (Kris: "make the windmill … movement realistic").
The hub and the four blades measured again on the painting (the first cut had the hub 10 px off and one blade line wrong, so the turning
sails tore). Each blade is its own band from the hub to its tip (the four lie 89–91° apart, so a flat turn is true); the lower-right blade
crosses in front of the tower and is cut with it. The wall and trees behind are filled in (Navier–Stokes inpaint, small radius).
    python3 tools/title/title153_mill.py assets/scenery/rooms/title2_c.webp assets/title/t153/mill"""
import sys, os, math, numpy as np, cv2
from PIL import Image
SRC, OUT = sys.argv[1], sys.argv[2]
base = np.asarray(Image.open(SRC).convert('RGB'))
H, W = base.shape[:2]
YY, XX = np.mgrid[0:H, 0:W]
HX, HY = 1300, 164                                   # the hub
TIPS = [(1275, 132), (1332, 139), (1271, 187), (1327, 196)]   # blade tips: up-left, up-right, down-left, down-right
TOWER = lambda x, y: (x >= 1286) & (x <= 1318) & (y >= 171)      # the tower's body below its cap
HALF = 7.0                                           # half the blade's width with its outline
sail = np.hypot(XX - HX, YY - HY) < 7.5
for tx, ty in TIPS:
    L = math.hypot(tx - HX, ty - HY) + 4; ux, uy = (tx - HX) / (L - 4), (ty - HY) / (L - 4)
    along = (XX - HX) * ux + (YY - HY) * uy; across = np.abs(-(XX - HX) * uy + (YY - HY) * ux)
    sail |= (across < HALF) & (along > -2) & (along < L)
R = 52
x0, y0, x1, y1 = HX - R, HY - R, HX + R, HY + R
# the ground behind each blade: mirrored in from just outside the blade on its two sides (keeps the trees' and the wall's grain, no smear)
bg = base.astype(np.float32).copy()
E = HALF + 1.5
for tx, ty in TIPS:
    L = math.hypot(tx - HX, ty - HY) + 4; ux, uy = (tx - HX) / (L - 4), (ty - HY) / (L - 4); nx, ny = -uy, ux
    along = (XX - HX) * ux + (YY - HY) * uy; acr = -(XX - HX) * uy + (YY - HY) * ux
    band = (np.abs(acr) < E) & (along > 4) & (along < L + 1)
    ys, xs = np.nonzero(band); c = acr[ys, xs]
    m = np.where(c >= 0, 2 * E - c + 1, -2 * E - c - 1)                # mirror across the nearer edge
    m2 = np.where(c >= 0, -2 * E + c - 1, 2 * E + c + 1)               # … or across the far one
    sx = np.clip(np.round(xs + (m - c) * nx), 0, W - 1).astype(int); sy = np.clip(np.round(ys + (m - c) * ny), 0, H - 1).astype(int)
    sx2 = np.clip(np.round(xs + (m2 - c) * nx), 0, W - 1).astype(int); sy2 = np.clip(np.round(ys + (m2 - c) * ny), 0, H - 1).astype(int)
    same = TOWER(xs, ys) == TOWER(sx, sy)                              # the tower's wall fills from the wall, the trees from the trees
    sx = np.where(same, sx, sx2); sy = np.where(same, sy, sy2)
    bg[ys, xs] = base[sy, sx]
# the hub: from the ring just outside it
hub = np.hypot(XX - HX, YY - HY) < 9
ys, xs = np.nonzero(hub); dx, dy = xs - HX, ys - HY; r = np.maximum(np.hypot(dx, dy), 0.5)
sx = np.clip(np.round(HX + dx / r * (18 - r)), 0, W - 1).astype(int); sy = np.clip(np.round(HY + dy / r * (18 - r)), 0, H - 1).astype(int)
bg[ys, xs] = base[sy, sx]
soft = cv2.GaussianBlur(bg, (0, 0), 0.8); m = cv2.GaussianBlur(cv2.dilate(sail.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), 1.0)[..., None]
bg = np.clip(bg * (1 - m * 0.6) + soft * m * 0.6, 0, 255).astype(np.uint8)
a = cv2.GaussianBlur(sail.astype(np.float32), (0, 0), 0.6)
os.makedirs(OUT, exist_ok=True)
Image.fromarray(bg[y0:y1, x0:x1]).save(os.path.join(OUT, 'mill_bg.webp'), lossless=True)
sa = np.dstack([base[y0:y1, x0:x1], np.clip(a[y0:y1, x0:x1] * 255, 0, 255)]).astype(np.uint8)
Image.fromarray(sa, 'RGBA').save(os.path.join(OUT, 'mill_sails.webp'), lossless=True)
open(os.path.join(OUT, 'mill.json'), 'w').write('{"x":%d,"y":%d,"hx":%d,"hy":%d}' % (x0, y0, HX, HY))
print('mill', x0, y0, x1 - x0, 'hub', HX, HY)
