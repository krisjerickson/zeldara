"""Round 154 — the title's rune glow and the volcano's mouth (Kris on take 3: "the runes on the rune-stones should also be glowing, as well as the
runes on the world tree. also great if we can add an exploding ember for the volcano").
Writes assets/title/t153/glow/runes.webp (a soft cyan glow made from the runes' own light: the rune-stones and the World Tree's trunk runes),
glow.json (where it sits, and the volcano's mouth found as the brightest lava at the cone's top).
    python3 tools/title/title154_glow.py assets/scenery/rooms/title2_c.webp assets/title/t153/glow"""
import sys, os, json, numpy as np, cv2
from PIL import Image
SRC, OUT = sys.argv[1], sys.argv[2]
rgb = np.asarray(Image.open(SRC).convert('RGB')); H, W = rgb.shape[:2]
hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV_FULL).astype(np.float32); Hh = hsv[..., 0] * 360 / 256 / 2; S = hsv[..., 1] / 255; V = hsv[..., 2] / 255
YY, XX = np.mgrid[0:H, 0:W]
cyan = (Hh > 78) & (Hh < 106) & (S > 0.55) & (V > 0.75)
# the runes, boxed by hand on the painting (x0, y0, x1, y1): the six rune-stones, the two rune-stones on the isle, the World Tree's trunk rune
BOX = {'stone_left': (93, 687, 167, 787), 'stone_bottom': (907, 893, 987, 1024), 'stone_right': (1327, 833, 1413, 940), 'stone_falls': (47, 533, 93, 600),
       'stone_upper_left': (67, 327, 133, 393), 'stone_shore': (467, 800, 547, 893), 'isle_left': (644, 490, 686, 540), 'isle_right': (856, 470, 898, 520),
       'tree_trunk': (745, 425, 795, 500)}
inbox = np.zeros((H, W), bool)
for (a, b, c, d) in BOX.values(): inbox[b:d, a:c] = True
keep = (cyan & inbox).astype(np.uint8)
n = len(BOX) + 1
core = cv2.GaussianBlur(keep.astype(np.float32), (0, 0), 2.0)
halo = cv2.GaussianBlur(keep.astype(np.float32), (0, 0), 9.0)
g = np.clip(core * 1.3 + halo * 2.2, 0, 1)
ys, xs = np.nonzero(g > 0.02); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
col = np.array([150, 245, 255], np.float32)
rgba = np.dstack([np.broadcast_to(col, (y1 - y0, x1 - x0, 3)), g[y0:y1, x0:x1] * 255]).astype(np.uint8)
os.makedirs(OUT, exist_ok=True); Image.fromarray(rgba, 'RGBA').save(os.path.join(OUT, 'runes.webp'), lossless=True)
# the volcano's mouth: the brightest yellow-orange at the top of the cone (upper-left quarter, the highest bright lava)
lava = (Hh > 15) & (Hh < 50) & (S > 0.5) & (V > 0.92) & (XX < 520) & (YY < 200)
ys2, xs2 = np.nonzero(lava); top = ys2.min(); sel = ys2 < top + 18
mouth = [int(xs2[sel].mean()), int(top + 6)]
json.dump({'runes': [int(x0), int(y0)], 'mouth': mouth, 'n_runes': int(n - 1)}, open(os.path.join(OUT, 'glow.json'), 'w'))
print('runes box', x0, y0, x1 - x0, y1 - y0, 'mouth', mouth)
