"""Round 155 — the Godot comparison scenes: their art, made from the game's own pictures (Kris: "let's just build a few comparison scenes to
start, not a full build"). Writes tools/godot155/zeldara_godot/art/.
 · hero_<m|f>_<walk|idle>_<f|b|s>.png — the hero's frames from the game's atlas, each frame on its full cell (strips, left to right)
 · feast.webp, feast_n.png (a normal map guessed from the painting's own light and dark: brightness → height → slope), orbs.png
 · village.png / dungeon.png (+ .json: walls, lamps, buildings) — the game's own render of those places (tools/godot155/export, made by the
   game in the browser), with their normal maps
 · title.webp + masks (water, aurora, falls, lava), the animals' strips (t155), the rune glow, the windmill's layers, the fish
    python3 tools/godot155/prep_art.py"""
import os, json, shutil, numpy as np, cv2
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); A = os.path.join(R, 'tools', 'godot155', 'zeldara_godot', 'art'); X = os.path.join(R, 'tools', 'godot155', 'export')
os.makedirs(A, exist_ok=True)
def P(*p): return os.path.join(R, *p)
# ── the hero
AT = json.load(open(P('assets', 'atlas', 'index.json'))); pages = {}
def page(n):
    if n not in pages: pages[n] = Image.open(P('assets', 'atlas', n + '.webp')).convert('RGBA')
    return pages[n]
for who in ('hero_m', 'hero_f'):
    for act, n in (('walk', 6), ('idle', 2)):
        for d in 'fbs':
            fr = [AT['frames'].get('%s/%s/%s/%d' % (who, act, d, i)) for i in range(n)]
            if not all(fr): continue
            cw, ch = fr[0][5], fr[0][6]; strip = Image.new('RGBA', (cw * n, ch))
            for i, f in enumerate(fr):
                pg, x, y, w, h, sw, sh, ox, oy = f[:9]; strip.alpha_composite(page(pg).crop((x, y, x + w, y + h)), (i * cw + ox, oy))
            strip.save(os.path.join(A, '%s_%s_%s.png' % (who, act, d)))
# ── a normal map from a painting's light and dark
def normal(src, dst, strength=2.2, blur=2.0):
    im = np.asarray(Image.open(src).convert('RGB')).astype(np.float32) / 255
    h = cv2.GaussianBlur(0.3 * im[..., 0] + 0.59 * im[..., 1] + 0.11 * im[..., 2], (0, 0), blur)
    gx = cv2.Sobel(h, cv2.CV_32F, 1, 0, ksize=3) * strength; gy = cv2.Sobel(h, cv2.CV_32F, 0, 1, ksize=3) * strength
    n = np.dstack([-gx, -gy, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    Image.fromarray(((n * 0.5 + 0.5) * 255).astype(np.uint8)).save(dst)
shutil.copy(P('assets', 'scenery', 'rooms', 'room_feast_hall_lit.webp'), os.path.join(A, 'feast.webp')); normal(os.path.join(A, 'feast.webp'), os.path.join(A, 'feast_n.png'))
SI = json.load(open(P('assets', 'scenery', 'index.json')))['items']
def item(i, dst):
    pg, x, y, w, h = SI[i][:5]; Image.open(P('assets', 'scenery', pg + '.webp')).convert('RGBA').crop((x, y, x + w, y + h)).save(os.path.join(A, dst))
item('fh_orbs', 'orbs.png')
for k in range(1, 7): item('tl_fish2_%d' % k, 'fish_%d.png' % k)
# ── the village and the dungeon, as the game draws them
for n in ('village', 'dungeon'):
    if os.path.exists(os.path.join(X, n + '.png')):
        Image.open(os.path.join(X, n + '.png')).convert('RGB').save(os.path.join(A, n + '.png')); normal(os.path.join(A, n + '.png'), os.path.join(A, n + '_n.png'), 1.6, 1.5)
        shutil.copy(os.path.join(X, n + '.json'), os.path.join(A, n + '.json'))
# ── the title
B = P('assets', 'scenery', 'rooms', 'title2_c.webp'); shutil.copy(B, os.path.join(A, 'title.webp'))
im = np.asarray(Image.open(B).convert('RGB')); hsv = cv2.cvtColor(im, cv2.COLOR_RGB2HSV_FULL).astype(np.float32); Hh = hsv[..., 0] * 360 / 256; S = hsv[..., 1] / 255; V = hsv[..., 2] / 255
H, W = V.shape; YY, XX = np.mgrid[0:H, 0:W]
tex = cv2.GaussianBlur(np.abs(cv2.Laplacian(V, cv2.CV_32F)), (0, 0), 3)
water = ((Hh > 185) & (Hh < 290) & (S > 0.35) & (V > 0.12) & (V < 0.85) & (YY > 150) & (tex < 0.09)).astype(np.uint8)
lake = np.zeros((H, W), np.uint8)      # the lake, traced on the painting (the snowy rocks and the forests are blue too)
cv2.fillPoly(lake, [np.array([(260, 300), (520, 210), (840, 180), (1120, 200), (1320, 300), (1400, 400), (1280, 560), (1120, 660), (1040, 800), (940, 900), (760, 940), (600, 900), (440, 800), (340, 660), (260, 500)], np.int32)], 1)
cv2.ellipse(lake, (770, 450), (215, 115), 0, 0, 360, 0, -1)      # the World Tree's isle
gems = cv2.dilate((((Hh > 150) & (Hh < 205) & (V > 0.6) & (S > 0.3)) | (V > 0.85)).astype(np.uint8), np.ones((13, 13), np.uint8))      # the gems in the lake and their halos hold still (Kris)
water = cv2.morphologyEx(water & lake & (1 - gems), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
aur = (((Hh > 120) & (Hh < 175)) | ((Hh > 265) & (Hh < 330))) & (S > 0.35) & (V > 0.45) & (YY < 120)
BX = {"fall_1": [862, 160, 44, 64], "fall_2": [1192, 120, 30, 56], "fall_3": [1406, 88, 30, 52], "fall_4": [1286, 320, 48, 76], "fall_5": [1404, 566, 40, 78], "fall_6": [104, 500, 92, 130], "fall_7": [52, 322, 44, 70], "lava": [270, 196, 70, 110]}
falls = np.zeros((H, W), np.float32); lava = np.zeros((H, W), np.float32)
for k, (x, y, w, h) in BX.items():
    box = np.zeros((H, W), bool); box[y:y + h, x:x + w] = True
    if k == 'lava': lava[box & (Hh < 60) & (V > 0.55)] = 1
    else: falls[box & (V > 0.55) & (S < 0.6)] = 1
def save(m, n, b=1.5): Image.fromarray((np.clip(cv2.GaussianBlur(m.astype(np.float32), (0, 0), b), 0, 1) * 255).astype(np.uint8)).save(os.path.join(A, n))
save(water, 'title_water.png', 2.0); save(aur, 'title_aurora.png', 3.0); save(falls, 'title_falls.png', 1.0); save(lava, 'title_lava.png', 1.0)
for f in ('hare_a', 'hare_b', 'fox_a', 'fox_b', 'owl_a', 'owl_b', 'birds'): shutil.copy(P('assets', 'title', 't155', f + '.webp'), os.path.join(A, f + '.webp'))
shutil.copy(P('assets', 'title', 't155', 'beasts.json'), os.path.join(A, 'beasts.json'))
shutil.copy(P('assets', 'title', 't153', 'glow', 'runes.webp'), os.path.join(A, 'runes.webp')); shutil.copy(P('assets', 'title', 't153', 'glow', 'glow.json'), os.path.join(A, 'glow.json'))
for f in ('mill_bg.webp', 'mill_sails.webp', 'mill.json'): shutil.copy(P('assets', 'title', 't153', 'mill', f), os.path.join(A, f))
shutil.copy(P('assets', 'scenery', 'rooms', 'title3_base.webp'), os.path.join(A, 'title_noanimals.webp'))
print('art:', len(os.listdir(A)), 'files')
