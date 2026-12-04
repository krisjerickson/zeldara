#!/usr/bin/env python3
"""Round 153 copy (title153_frames.py) — Kris (round 153): "this is the digital waterfall movement that is great! i also like the world tree things coming off the top as well as the movement of the aurora in the sky and the water" (round 146's film). Only those move here: the falls and the lava rivers, the aurora in the sky and its reflection on the lake, the motes rising from the World Tree. The windmill, the floes, the animals, the crystals, the leaves and the drawn fish are left still (the painted fish leaps in the game). Then Kris: "just need to add some more movement in the water around the world tree (but not the gems in the water) … the glowing runs are also great, we could do more of those": the water round the isle ripples (the crystals held still), light runs out along the World Tree's roots, and the rune-stones' runes pulse. The windmill's sails are cut out as their own layer (mill_sails.png over mill_bg.png) so the game turns them smoothly. The original is title_frames.py.
Round 146 — the moving title, made as frames (Kris: "the flow video for the title screen is going poorly. Can we work on developing ~10-20
frames for the different movement we are looking for instead?" … "make sure that the fish is not too big, the leaves falling are scaled down to
the size appropriate for the tree size, that all the waterfalls are flowing and moving, including in cinderheim, and that all the animals move
slightly, including the rabbit. Also have the windmill in the village rotate and have auroras moving both in the sky and reflecting in the lake.
Also make the ice chunks in bottom left bob slightly in the water").

From the title painting (sprites/incoming/sc_title2_c.png, 1536 × 1024) this makes N frames of one seamless loop. Every motion is periodic in N,
so frame N follows frame N−1 without a jump:
  · waterfalls (seven of water and ice, one of lava in Cinderheim): bright streaks running down inside each fall;
  · the lava rivers: a slow glow travelling down them;
  · the windmill: its sails cut out, the wall behind them filled in, the sails turned a quarter turn per loop (four sails: seamless);
  · the aurora: its curtains swaying and shimmering in the sky, and the same in its reflection on the lake (rippled);
  · the ice floes (bottom left): each bobs a pixel or so, out of step with the others;
  · the animals (the hare, the fox, the owl): a slight breath and bob;
  · the crystals in the lake: bob and pulse;
  · a small fish leaps once per loop (about 10 px long) with a ring of ripples;
  · leaves drift from the willows (2–3 px, the size of a leaf on those trees) and glowing motes from the World Tree.
Writes: <out>/f00.webp … and a preview MP4.     python3 tools/title/title_frames.py <src.png> <out_dir> [N]
"""
import sys, os, math
import numpy as np, cv2
from PIL import Image

SRC = sys.argv[1]; OUT = sys.argv[2]; N = int(sys.argv[3]) if len(sys.argv) > 3 else 20
os.makedirs(OUT, exist_ok=True)
base = np.asarray(Image.open(SRC).convert('RGB')).astype(np.float32)
H, W, _ = base.shape
rng = np.random.default_rng(146)
YY, XX = np.mgrid[0:H, 0:W].astype(np.float32)
hsv = cv2.cvtColor(base.astype(np.uint8), cv2.COLOR_RGB2HSV).astype(np.float32)
Hh, S, V = hsv[..., 0], hsv[..., 1] / 255, hsv[..., 2] / 255

def feather(m, r):
    return cv2.GaussianBlur(m.astype(np.float32), (0, 0), r) if r > 0 else m.astype(np.float32)

# ── regions (in the painting's pixels) ──
FALLS = [(258, 198, 322, 278, 'lava'), (98, 528, 152, 640, 'w'), (172, 512, 204, 572, 'w'), (80, 335, 128, 400, 'w'), (866, 152, 904, 204, 'w'),
         (1192, 102, 1224, 152, 'w'), (1406, 92, 1444, 142, 'w'), (1062, 206, 1094, 248, 'w'), (1296, 312, 1334, 384, 'w'), (1404, 556, 1448, 644, 'w')]
MILL = (1290, 160, 54)                       # hub x, y, radius
ANIMALS = [(213, 806, 270, 874, 'hare'), (1148, 820, 1236, 884, 'fox'), (1440, 760, 1494, 822, 'owl')]
LAKE = (150, 170, 1300, 760)                 # x0, y0, x1, y1 — where the reflection may be
SKY_Y = 135

# waterfalls: masks of the falling water / lava inside each box
fall_masks = []
for x0, y0, x1, y1, k in FALLS:
    m = np.zeros((H, W), np.float32); sub = base[y0:y1, x0:x1]
    if k == 'lava': mm = (sub[..., 0] > 170) & (sub[..., 1] > 60)
    else: mm = (sub.mean(2) > 105) & (sub[..., 2] >= sub[..., 0])
    m[y0:y1, x0:x1] = mm; fall_masks.append((feather(m, 1.2), k, x0, x1))
phase_col = cv2.GaussianBlur(rng.random((1, W)).astype(np.float32), (0, 0), 2)[0] * 2 * math.pi

# lava rivers: hot pixels in the Cinderheim corner
lava = ((base[..., 0] > 200) & (base[..., 1] > 70) & (base[..., 1] < 190) & (base[..., 2] < 110)) & (XX < 720) & (YY < 330)
lava = feather(lava, 2.0)

# aurora: saturated green / cyan / violet light in the sky, and its reflection in the lake
au_col = ((S > 0.35) & (V > 0.35) & (((Hh > 35) & (Hh < 100)) | ((Hh > 120) & (Hh < 160))))
sky = feather(au_col & (YY < SKY_Y) & (XX > 470) & (XX < 1260) & (V > 0.45), 2.5)
x0, y0, x1, y1 = LAKE
isl = (XX > 560) & (XX < 1010) & (YY > 230) & (YY < 570)
refl = feather(au_col & (YY > y0) & (YY < 470) & (XX > x0) & (XX < x1) & (V < 0.9) & ~isl & (Hh > 110), 2.0)

# the windmill: sails = light, unsaturated pixels near the hub, minus the tower; the wall behind them painted in
hx, hy, hr = MILL
d = np.hypot(XX - hx, YY - hy)
# the sails lie along two lines through the hub (an X): everything within a sail's half-width of those lines, out to the tips
BLADES = (-121, -24)          # degrees, measured on the painting (each line runs both ways from the hub)
tower = (np.abs(XX - hx) < 24) & (YY > hy + 4)
sail = d < 9
for deg in BLADES:
    a = math.radians(deg); ux, uy = math.cos(a), math.sin(a)
    along = (XX - hx) * ux + (YY - hy) * uy; across = np.abs(-(XX - hx) * uy + (YY - hy) * ux)
    sail |= (across < 8.5) & (np.abs(along) < hr)
sail &= ~tower
mill_bg = cv2.inpaint(base.astype(np.uint8), sail.astype(np.uint8) * 255, 6, cv2.INPAINT_TELEA).astype(np.float32)
sail_a = feather(sail, 0.7)

# ice floes: bright pieces in the water, not touching the shore
ice_box = (190, 430, 470, 790)
bx0, by0, bx1, by1 = ice_box
br = ((base.mean(2) > 165) & (base[..., 2] > 170)).astype(np.uint8); br[:by0] = 0; br[by1:] = 0; br[:, :bx0] = 0; br[:, bx1:] = 0
n, lab, st, _ = cv2.connectedComponentsWithStats(br, 8)
floes = []
water = (base.mean(2) < 90)
for i in range(1, n):
    x, y, w, h, a = st[i]
    if a < 120 or a > 5000 or w > 120 or h > 34 or w < 20: continue
    ring = cv2.dilate((lab == i).astype(np.uint8), np.ones((9, 9), np.uint8)) & ~cv2.dilate((lab == i).astype(np.uint8), np.ones((3, 3), np.uint8))
    rs = ring.astype(bool)
    if rs.sum() == 0 or water[rs].mean() < 0.55: continue
    floes.append((x, y, w, h, i))
water_fill = cv2.inpaint(base.astype(np.uint8), cv2.dilate(sum(((lab == f[4]).astype(np.uint8) for f in floes), np.zeros((H, W), np.uint8)), np.ones((5, 5), np.uint8)) * 255, 5, cv2.INPAINT_TELEA).astype(np.float32) if floes else base

# crystals in the lake: small bright cyan blobs
cr = ((base[..., 2] > 215) & (base[..., 1] > 190) & (base[..., 0] < 170)).astype(np.uint8); cr[:430] = 0; cr[790:] = 0; cr[:, :300] = 0; cr[:, 1150:] = 0
n2, lab2, st2, _ = cv2.connectedComponentsWithStats(cr, 8)
crystals = [tuple(st2[i][:4]) for i in range(1, n2) if 25 <= st2[i][4] <= 400 and st2[i][2] < 28 and st2[i][3] < 36 and not (540 < st2[i][0] < 980 and st2[i][1] < 560)]

# leaves (willows on the right) and motes (the World Tree)
LEAF = [(1240 + rng.random() * 260, 470 + rng.random() * 160, rng.random(), rng.choice([(150, 190, 90), (120, 170, 80), (190, 200, 110)])) for _ in range(12)]
MOTE = [(640 + rng.random() * 260, 260 + rng.random() * 110, rng.random()) for _ in range(9)]
def _fish():      # a small fish, 12 × 5 px once shrunk: silver-blue body, darker back, a forked tail (drawn 6× larger, then reduced for soft edges)
    import PIL.ImageDraw as D
    k = 6; im = Image.new('RGBA', (16 * k, 8 * k), (0, 0, 0, 0)); d = D.Draw(im)
    d.ellipse((3 * k, 1.6 * k, 13 * k, 6.4 * k), fill=(176, 210, 232, 255), outline=(36, 58, 84, 255), width=k // 2)
    d.chord((3.2 * k, 1.7 * k, 12.8 * k, 5.2 * k), 180, 360, fill=(92, 130, 170, 255))
    d.polygon([(3.4 * k, 4 * k), (0.4 * k, 1.4 * k), (1.4 * k, 4 * k), (0.4 * k, 6.6 * k)], fill=(140, 180, 214, 255), outline=(36, 58, 84, 255))
    d.ellipse((10.6 * k, 3 * k, 11.6 * k, 4 * k), fill=(20, 24, 30, 255))
    return im.resize((16 * 3 // 4, 8 * 3 // 4), Image.LANCZOS)
FISH_SPR = _fish()
FISH = (560, 640)                            # where the fish leaps (open water left of the island)

def shift_region(img, src, box, dx, dy, sy=1.0, foot=None):
    """move/scale a small region (box) of src by a sub-pixel amount, blending with a soft ellipse."""
    x0, y0, x1, y1 = box; pad = 4; X0, Y0, X1, Y1 = x0 - pad, y0 - pad, x1 + pad, y1 + pad
    patch = src[Y0:Y1, X0:X1]; h, w = patch.shape[:2]; fy = (foot if foot is not None else y1) - Y0
    M = np.float32([[1, 0, dx], [0, sy, dy + fy * (1 - sy)]])
    moved = cv2.warpAffine(patch, M, (w, h), borderMode=cv2.BORDER_REFLECT)
    m = np.zeros((h, w), np.float32); cv2.ellipse(m, (w // 2, h // 2), (w // 2 - 1, h // 2 - 1), 0, 0, 360, 1, -1); m = feather(m, 2)[..., None]
    img[Y0:Y1, X0:X1] = img[Y0:Y1, X0:X1] * (1 - m) + moved * m

# ── round 153 additions ──
TC = (765, 470)                      # the World Tree's trunk foot (painting px)
dist = np.hypot((XX - TC[0]) / 1.25, YY - TC[1])
blue = (Hh > 88) & (Hh < 128) & (S > 0.5) & (V > 0.1) & (V < 0.8)
crys = np.zeros((H, W), np.uint8)
for (x, y, w, h) in crystals: crys[max(0, y - 6):y + h + 6, max(0, x - 6):x + w + 6] = 1
gb = ((base[..., 2] > 200) & (base[..., 1] > 170) & (base[..., 0] < 190)).astype(np.uint8); gb[:430] = 0; gb[820:] = 0
ng, lg, sg, _ = cv2.connectedComponentsWithStats(gb, 8)
for q in range(1, ng):
    x, y, w, h, a = sg[q]
    if 20 <= a <= 2500 and w < 70 and h < 80 and a / float(w * h) > 0.35: crys[max(0, y - 8):y + h + 8, max(0, x - 8):x + w + 8] = 1      # every gem in the lake, big or small, holds still
Vb = cv2.GaussianBlur(V, (0, 0), 3); tex = np.sqrt(np.maximum(cv2.GaussianBlur(V * V, (0, 0), 3) - Vb * Vb, 0))
isle_e = ((XX - 765) / 290) ** 2 + ((YY - 410) / 200) ** 2 < 1      # the isle and the tree's crown: never rippled
isle_ring = blue & (V < 0.55) & (S > 0.7) & (tex < 0.07) & ~isle_e & (dist < 380) & (YY > 300) & (YY < 780) & (crys == 0)
ripple_m = feather(isle_ring, 2.0) * (1 - feather(crys, 3))
roots = (Hh > 80) & (Hh < 105) & (S > 0.35) & (V > 0.55) & (YY > 530) & (YY < 800) & (XX > 520) & (XX < 1020) & (crys == 0)
roots_m = feather(roots, 1.2)
runes0 = ((Hh > 80) & (Hh < 102) & (S > 0.62) & (V > 0.8) & (YY > 700) & (crys == 0)).astype(np.uint8)
nr, lr, sr, _ = cv2.connectedComponentsWithStats(runes0, 8); runes = np.zeros((H, W), bool)
for q in range(1, nr):
    if 30 < sr[q, cv2.CC_STAT_AREA] < 2500: runes |= (lr == q)
runes_m = feather(runes, 1.5)
rlab = cv2.connectedComponentsWithStats(runes.astype(np.uint8), 8)[1]
rphase = (rlab % 7).astype(np.float32) * 0.9
# the windmill's layers now come from title153_mill.py (the hub and blades measured again); this first cut is kept only as a guide
if False:
  os.makedirs(os.path.join(OUT, 'mill'), exist_ok=True)
  x0m, y0m, x1m, y1m = hx - hr - 8, hy - hr - 8, hx + hr + 8, hy + hr + 8
  Image.fromarray(mill_bg[y0m:y1m, x0m:x1m].astype(np.uint8)).save(os.path.join(OUT, 'mill', 'mill_bg.png'))
  sa = np.dstack([base[y0m:y1m, x0m:x1m], sail_a[y0m:y1m, x0m:x1m] * 255]).astype(np.uint8)
  Image.fromarray(sa, 'RGBA').save(os.path.join(OUT, 'mill', 'mill_sails.png'))
  open(os.path.join(OUT, 'mill', 'mill.json'), 'w').write('{"x":%d,"y":%d,"hx":%d,"hy":%d}' % (x0m, y0m, hx, hy))

for f in range(N):
    t = f / N; T = 2 * math.pi * t
    img = base.copy()
    # the aurora: horizontal sway per row, and shimmer
    for msk, amp, k, ripple in ((sky, 4.0, 0.045, 0), (refl, 3.0, 0.11, 1)):
        dx = amp * np.sin(YY * k + T) + (1.6 * np.sin(XX * 0.02 - T + YY * 0.3) if ripple else 0)
        warped = cv2.remap(base, (XX + dx).astype(np.float32), YY, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        shimmer = 1 + 0.16 * np.sin(XX * 0.013 + T * 1) * np.sin(YY * 0.05 - T)
        m = msk[..., None]; img = img * (1 - m) + np.clip(warped * shimmer[..., None], 0, 255) * m
    # the lava rivers: a glow running downhill
    g = 1 + 0.14 * np.sin((XX * 0.35 + YY) * 0.06 - T * 2)
    img = img * (1 - lava[..., None]) + np.clip(img * g[..., None], 0, 255) * lava[..., None]
    # the waterfalls: streaks running down
    for m, k, x0, x1 in fall_masks:
        s = np.sin(2 * math.pi * (YY / (11 if k != 'lava' else 15)) - T * 2 + phase_col[None, :])
        mul = 1 + (0.20 if k != 'lava' else 0.16) * s
        img = img * (1 - m[..., None]) + np.clip(img * mul[..., None], 0, 255) * m[..., None]
    # round 153: the water round the isle ripples (the crystals still)
    dxr = 1.6 * np.sin(YY * 0.13 + T) + 0.9 * np.sin(XX * 0.03 - T + YY * 0.21)
    warped = cv2.remap(base, (XX + dxr).astype(np.float32), (YY + 0.5 * np.sin(XX * 0.05 + T)).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    m = ripple_m[..., None]; img = img * (1 - m) + warped * m
    # round 153: light runs out along the roots, and the rune-stones pulse
    run = 1 + 0.55 * np.clip(np.sin(dist * 0.07 - T * 2), 0, 1) ** 2
    img = img * (1 - roots_m[..., None]) + np.clip(img * run[..., None], 0, 255) * roots_m[..., None]
    pul = 1 + 0.28 * np.sin(T + rphase)
    img = img * (1 - runes_m[..., None]) + np.clip(img * pul[..., None], 0, 255) * runes_m[..., None]
    if False:
        # the windmill: the sails turn a quarter turn per loop
        ang = -90 * t
        R = cv2.getRotationMatrix2D((hx, hy), ang, 1.0)
        sl = cv2.warpAffine(base, R, (W, H), flags=cv2.INTER_LINEAR); sa = cv2.warpAffine(sail_a, R, (W, H))[..., None]
        reg = (d < hr + 6)[..., None]
        img = np.where(reg, mill_bg * (1 - sa) + sl * sa, img)
        # the ice floes bob
        for j, (x, y, w, h, i) in enumerate(floes):
            box = (x - 2, y - 2, x + w + 2, y + h + 2); dy = 1.1 * math.sin(T + j * 1.7)
            shift_region(img, base, box, 0, dy)
        # the animals breathe and bob
        for j, (x0, y0, x1, y1, k) in enumerate(ANIMALS):
            sy = 1 + (0.035 if k == 'hare' else 0.025) * math.sin(T * 2 + j)
            dx = 0.6 * math.sin(T + j * 2) if k != 'hare' else 0
            shift_region(img, base, (x0, y0, x1, y1), dx, -1.2 * max(0, math.sin(T * 2 + j + 1)) if k == 'hare' else 0, sy, foot=y1 - 2)
        # crystals: bob and pulse
        for j, (x, y, w, h) in enumerate(crystals):
            shift_region(img, base, (x - 2, y - 2, x + w + 2, y + h + 2), 0, 1.2 * math.sin(T + j))
            img[y - 2:y + h + 2, x - 2:x + w + 2] = np.clip(img[y - 2:y + h + 2, x - 2:x + w + 2] * (1 + 0.12 * math.sin(T * 2 + j * 0.8)), 0, 255)
    pil = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))
    import PIL.ImageDraw as D
    dr = D.Draw(pil, 'RGBA')
    if False:
        # the fish: one small leap per loop (frames ~30–60 % of it), then rings
        u = (t - 0.3) / 0.3
        if 0 <= u <= 1:
            fx, fy = FISH[0] + 26 * u, FISH[1] - 18 * math.sin(math.pi * u); a = math.degrees(math.atan2(-18 * math.pi * math.cos(math.pi * u), 26))
            fs = FISH_SPR.rotate(-a, resample=Image.BICUBIC, expand=True)
            pil.paste(fs, (int(round(fx - fs.width / 2)), int(round(fy - fs.height / 2))), fs)
            if u < 0.15 or u > 0.85:       # drops as it leaves and meets the water
                for q in range(3): dr.ellipse((fx - 6 + q * 4, fy + 2 - q, fx - 5 + q * 4, fy + 3 - q), fill=(220, 245, 255, 180))
        for tt0, cx in ((0.3, FISH[0]), (0.6, FISH[0] + 26)):
            v = (t - tt0) % 1
            if v < 0.35:
                r = 3 + 30 * v; al = int(150 * (1 - v / 0.35))
                dr.ellipse((cx - r, FISH[1] - r * 0.35, cx + r, FISH[1] + r * 0.35), outline=(200, 235, 255, al), width=1)
        # leaves from the willows: 2–3 px, drifting down and sideways
        for (lx, ly, ph, col) in LEAF:
            v = (t + ph) % 1; x = lx - 22 * v + 4 * math.sin(2 * math.pi * (v * 2 + ph)); y = ly + 46 * v; al = int(230 * math.sin(math.pi * v))
            dr.ellipse((x - 1.4, y - 0.9, x + 1.4, y + 0.9), fill=tuple(int(c) for c in col) + (al,))
    # motes from the World Tree: tiny glowing specks rising
    for (mx, my, ph) in MOTE:
        v = (t + ph) % 1; x = mx + 6 * math.sin(2 * math.pi * (v + ph)); y = my - 30 * v; al = int(200 * math.sin(math.pi * v))
        dr.ellipse((x - 1.6, y - 1.6, x + 1.6, y + 1.6), fill=(170, 255, 250, al))
    pil.save(os.path.join(OUT, 'f%02d.png' % f), compress_level=1)
    pil.resize((768, 512)).save(os.path.join(OUT, 'p%02d.png' % f))
print('floes', [f[:4] for f in floes]); print('frames', N, 'falls', len(fall_masks), 'floes', len(floes), 'crystals', len(crystals), 'sail px', int(sail.sum()))
