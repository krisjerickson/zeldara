#!/usr/bin/env python3
"""Round 176 (Kris: "checking if we got the geese to have gemini videos versus sprites? if not, lets update to these, as they look kinda choppy right now.
also, each goose should act independently, and not always be flapping its wings, sometimes it should be gliding"): the title's geese and cranes from
their Gemini clips (made in round 162, title_<bird>_flap_gemini.mp4) instead of the two painted frames (wings up / down).
 · the key colour is taken out (as title162_from_video), every frame cropped to one box so the body never moves;
 · one clean wingbeat is kept (wings up → down → up), found where the wings are highest (the top of the bird) — the goose 33 frames, the crane
   every second frame of 72;
 · the glide pose is the frame with the wings stretched level (the lowest outline on the down-stroke), with its two neighbours for a slow sway.
Writes assets/title/t176/<bird>.webp (one row of frames) and <bird>.json {n, fw, fh, glide:[a,b,c], up}.
    python3 tools/title/title176_birds.py [folder with the clips]"""
import os, sys, json, numpy as np, cv2
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); OUT = os.path.join(R, 'assets', 'title', 't176'); os.makedirs(OUT, exist_ok=True)
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, 'sprites', 'frames_pilot', 'out', 'title')
KEYS = {'blue': (0, 70, 230), 'magenta': (230, 0, 190)}
BIRDS = {'goose': ('blue', 1), 'crane': ('magenta', 2)}      # key colour, keep every n-th frame of the wingbeat
FH = 150      # stored frame height (the title draws them 30–60 px tall)
def keyout(rgb, kn):
    f = rgb.astype(np.float32); edge = np.concatenate([f[:6].reshape(-1, 3), f[-6:].reshape(-1, 3), f[:, :6].reshape(-1, 3), f[:, -6:].reshape(-1, 3)]); bg = np.median(edge, axis=0)
    d = np.linalg.norm(f - bg, axis=2); a = np.clip((d - 38) / 62, 0, 1); k = np.array(KEYS[kn], np.float32); kd = k / (np.linalg.norm(k) + 1e-6)
    spill = np.clip(((f - f.mean(-1, keepdims=True)) * kd).sum(-1), 0, None)[..., None] * kd * (1 - a[..., None]) * 0.9; f = np.clip(f - spill, 0, 255)
    return np.dstack([f, a * 255]).astype(np.uint8)
def cycle(tops):
    """the last full wingbeat: from one wings-up (a top within 6 px of the highest) to the next, at least 20 frames apart"""
    lo = min(tops); ups = [i for i, t in enumerate(tops) if t <= lo + 6]
    peaks = []
    for i in ups:
        if not peaks or i - peaks[-1][-1] > 1: peaks.append([i])
        else: peaks[-1].append(i)
    mids = [p[len(p) // 2] for p in peaks]
    pairs = [(a, b) for a, b in zip(mids, mids[1:]) if b - a >= 20]
    return pairs[-1] if pairs else (0, len(tops) - 1)
for who, (kn, step) in BIRDS.items():
    p = os.path.join(SRC, 'title_%s_flap_gemini.mp4' % who)
    if not os.path.isfile(p): print('missing', p); continue
    cap = cv2.VideoCapture(p); F = []
    while True:
        ok, fr = cap.read()
        if not ok: break
        F.append(keyout(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB), kn))
    A = np.stack([f[..., 3] > 60 for f in F]); U = A.any(0); ys, xs = np.nonzero(U)
    x0, x1, y0, y1 = max(0, xs.min() - 6), xs.max() + 7, max(0, ys.min() - 6), ys.max() + 7
    tops = [int(np.nonzero(a)[0].min()) for a in A]; bots = [int(np.nonzero(a)[0].max()) for a in A]
    a, b = cycle(tops); idx = list(range(a, b, step))
    GL = {"goose": 8, "crane": 12}      # wings level and swept back, picked by eye from the strips (the flattest outline is the tucked dive, one later)
    g = GL[who]; glide = [g - 1, g, g + 1]
    k = FH / float(y1 - y0); fw = int(round((x1 - x0) * k))
    strip = Image.new('RGBA', (fw * len(idx), FH), (0, 0, 0, 0))
    for j, i in enumerate(idx):
        strip.paste(Image.fromarray(F[i][y0:y1, x0:x1]).resize((fw, FH), Image.LANCZOS), (j * fw, 0))
    strip.save(os.path.join(OUT, who + '.webp'), quality=88, method=6)
    json.dump({'n': len(idx), 'fw': fw, 'fh': FH, 'glide': glide, 'up': 0, 'src': [a, b, step]}, open(os.path.join(OUT, who + '.json'), 'w'))
    print(who, 'frames', len(idx), 'cycle', a, b, 'glide', glide, 'size', fw, FH, os.path.getsize(os.path.join(OUT, who + '.webp')) // 1024, 'KB')
