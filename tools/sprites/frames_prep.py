"""Round 155 — the more-frames pilot (Kris ✓ "look_frames", only with services that have an API: Gemini Omni Flash and Ludo).
Makes each pilot character's resting painted frame into the start picture the services want:
  sprites/frames_pilot/in/<id>_green.png   1280×720, the character centred on flat chroma green (for Gemini's image-to-video; keyed out later)
  sprites/frames_pilot/in/<id>_clear.png   512×512, transparent (for Ludo's sprite animator)
    python3 tools/sprites/frames_prep.py"""
import os, json
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); OUT = os.path.join(R, 'sprites', 'frames_pilot', 'in'); os.makedirs(OUT, exist_ok=True)
AT = json.load(open(os.path.join(R, 'assets', 'atlas', 'index.json')))
PILOT = [('hero_m', 'idle/f/0'), ('hero_f', 'idle/f/0'), ('cinder_hounds', 'idle/q/0'), ('clover_slime', 'idle/q/0'), ('cliff_harpy', 'idle/q/0')]
pages = {}; keys = {}
for cid, fr in PILOT:
    f = AT['frames'][cid + '/' + fr]; pg, x, y, w, h, sw, sh, ox, oy = f[:9]
    if pg not in pages: pages[pg] = Image.open(os.path.join(R, 'assets', 'atlas', pg + '.webp')).convert('RGBA')
    L, T = min(0, ox), min(0, oy); cell = Image.new('RGBA', (max(sw, ox + w) - L, max(sh, oy + h) - T)); cell.alpha_composite(pages[pg].crop((x, y, x + w, y + h)), (ox - L, oy - T))      # round 157: keep what reaches past the frame's box (the slime was cut at its sides)
    bb = cell.getbbox(); cell = cell.crop(bb)
    k = 520 / max(cell.size); big = cell.resize((round(cell.width * k), round(cell.height * k)), Image.LANCZOS)
    # round 156: the key colour farthest from the character's own colours (the clover slime is green — on green it was keyed away)
    import numpy as np
    px = np.asarray(cell.convert('RGBA')).reshape(-1, 4); px = px[px[:, 3] > 128][:, :3].astype(float)
    KEYS = {'green': (0, 177, 64), 'magenta': (230, 0, 190), 'blue': (0, 70, 230)}
    kname = max(KEYS, key=lambda k: np.percentile(np.linalg.norm(px - np.array(KEYS[k]), axis=1), 2)); KC = KEYS[kname]; keys[cid] = kname
    g = Image.new('RGBA', (1280, 720), KC + (255,)); g.alpha_composite(big, ((1280 - big.width) // 2, 720 - 70 - big.height)); g.convert('RGB').save(os.path.join(OUT, cid + '_key.png'))
    k2 = 400 / max(cell.size); sm = cell.resize((round(cell.width * k2), round(cell.height * k2)), Image.LANCZOS)
    c = Image.new('RGBA', (512, 512)); c.alpha_composite(sm, ((512 - sm.width) // 2, 512 - 40 - sm.height)); c.save(os.path.join(OUT, cid + '_clear.png'))
    print(cid, cell.size)
json.dump([p[0] for p in PILOT], open(os.path.join(OUT, 'pilot.json'), 'w')); json.dump(keys, open(os.path.join(OUT, 'keys.json'), 'w')); print(keys)
