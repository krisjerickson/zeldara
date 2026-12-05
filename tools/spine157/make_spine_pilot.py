"""Round 157 — a Spine pilot to open in the Spine trial (Kris: "spine is installed, but just the trial. let's start with that").
For each hero (hero_m, hero_f): the standing painting cut into legs, body and head (feathered where they meet, as our own rig does), enlarged
4× so it is easy to work on, and a skeleton in Spine's JSON format: bones root → hips → body → neck → head, one slot each, and an "idle"
animation (6.4 s loop) with the same moves as our smooth rig — breathing (the body stretches 1.6 % about the hips every 3.2 s, the head riding
on it a beat later), a small head tilt (±1.4°) and a weight shift. In the trial: Spine → Import Data → the .json (images come from ./images/).
The trial can't save or export, so this is for trying the editor (meshes on the cloak and braids, more animations), not for the game yet.
    python3 tools/spine157/make_spine_pilot.py <out folder>"""
import os, sys, json, math, numpy as np
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); OUT = sys.argv[1]
AT = json.load(open(os.path.join(R, 'assets', 'atlas', 'index.json'))); pages = {}
def frame(k):
    pg, x, y, w, h, sw, sh, ox, oy = AT['frames'][k][:9]
    if pg not in pages: pages[pg] = Image.open(os.path.join(R, 'assets', 'atlas', pg + '.webp')).convert('RGBA')
    L, T = min(0, ox), min(0, oy); c = Image.new('RGBA', (max(sw, ox + w) - L, max(sh, oy + h) - T)); c.alpha_composite(pages[pg].crop((x, y, x + w, y + h)), (ox - L, oy - T)); return c      # round 157: keep what reaches past the frame's box
K = 4
def build(who, ph):
    im = frame(who + '/idle/f/0'); big = im.resize((im.width * K, im.height * K), Image.LANCZOS); a = np.asarray(big).astype(np.float32)
    ys = np.nonzero(a[..., 3].max(1) > 30)[0]; top, bot = ys.min(), ys.max(); Hh = bot - top
    neck = top + Hh * 0.40; hips = top + Hh * 0.72; F = 3.0 * K; yy = np.arange(a.shape[0]) + 0.5
    def band(y0, y1, first=False, last=False):
        lo = np.ones_like(yy) if first else np.clip((yy - (y0 - F)) / (2 * F), 0, 1); hi = np.ones_like(yy) if last else np.clip(((y1 + F) - yy) / (2 * F), 0, 1)
        b = a.copy(); b[..., 3] *= np.minimum(lo, hi)[:, None]; return Image.fromarray(b.clip(0, 255).astype(np.uint8))
    parts = {'head': band(0, neck, first=True), 'body': band(neck, hips), 'legs': band(hips, a.shape[0], last=True)}
    os.makedirs(os.path.join(OUT, who, 'images'), exist_ok=True); W, H = big.size
    # Spine: y up, the root at the feet's centre
    fx = W / 2; foot = bot
    def sp(x, y): return (x - fx, foot - y)      # image px → skeleton coordinates
    hx, hy = sp(fx, hips); nx, ny = sp(fx, neck)
    att = {}
    for n, p in parts.items():
        bb = p.getbbox(); c = p.crop(bb); c.save(os.path.join(OUT, who, 'images', n + '.png'))
        cx, cy = sp((bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2); att[n] = (cx, cy, c.width, c.height)
    bones = [{'name': 'root'}, {'name': 'hips', 'parent': 'root', 'x': round(hx, 2), 'y': round(hy, 2)}, {'name': 'body', 'parent': 'hips'},
             {'name': 'neck', 'parent': 'body', 'x': round(nx - hx, 2), 'y': round(ny - hy, 2)}, {'name': 'head', 'parent': 'neck'}]
    world = {'hips': (hx, hy), 'body': (hx, hy), 'neck': (nx, ny), 'head': (nx, ny)}
    slots = [{'name': 'legs', 'bone': 'hips', 'attachment': 'legs'}, {'name': 'body', 'bone': 'body', 'attachment': 'body'}, {'name': 'head', 'bone': 'head', 'attachment': 'head'}]
    bone_of = {'legs': 'hips', 'body': 'body', 'head': 'head'}
    skin = {'name': 'default', 'attachments': {n: {n: {'x': round(att[n][0] - world[bone_of[n]][0], 2), 'y': round(att[n][1] - world[bone_of[n]][1], 2), 'width': att[n][2], 'height': att[n][3]}} for n in parts}}
    L = 6.4; N = 32; T = [round(i * L / N, 3) for i in range(N + 1)]
    br = lambda t, d=0: math.sin(t * 2 * math.pi / 3.2 + ph - d)
    anim = {'bones': {
        'body': {'scale': [{'time': t, 'x': 1, 'y': round(1 + 0.016 * br(t), 5)} for t in T],
                 'translate': [{'time': t, 'x': round(math.sin(t * 2 * math.pi / 6.4 + ph) * 0.5 * K, 3), 'y': 0} for t in T]},
        'head': {'rotate': [{'time': t, 'value': round(math.sin(t * 2 * math.pi / 6.4 + ph + 1.2) * 1.4, 3)} for t in T],
                 'translate': [{'time': t, 'x': round(math.sin(t * 2 * math.pi / 6.4 + ph) * 0.15 * K, 3), 'y': round((hips - neck) * 0.016 * br(t, 0.5), 3)} for t in T]}}}
    for b in anim['bones'].values():
        for tl in b.values(): tl[0].pop('time')      # Spine leaves out time 0
    J = {'skeleton': {'hash': who, 'spine': '4.2.00', 'x': -W / 2, 'y': 0, 'width': W, 'height': H, 'images': './images/', 'audio': ''},
         'bones': bones, 'slots': slots, 'skins': [skin], 'animations': {'idle': anim}}
    json.dump(J, open(os.path.join(OUT, who, who + '.json'), 'w'), indent=1); print(who, W, H, 'neck', round(ny), 'hips', round(hy))
for who, ph in (('hero_m', 0.0), ('hero_f', 1.7)): build(who, ph)
