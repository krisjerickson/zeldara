#!/usr/bin/env python3
"""Round 178d — the world's fast little flyers from their Gemini clips (Kris: "the butterflies need a gemini animation, the choppiness
between sprite images is annoying"). The clips come from tools/critters/crit178_prep.py + .\\tools\\title\\title_gemini.ps1 -Only crit_…
(sprites/frames_pilot/out/title/crit_<who>_gemini.mp4). Each becomes one smooth loop:
 · the key colour is taken out (whatever flat colour the start picture used — the border's median — with its spill removed);
 · the loop: the two frames most alike between 0.5 s and 3 s apart, every frame between them kept (24 a second), at most 48;
 · Gemini's pink motion arcs (the magenta key's colour) are taken off the creatures that have no magenta of their own;
 · every frame cropped to ONE box (the union over the loop), so the body never jumps; scaled so the creature in the first frame
   (the painted pose, wings open) is REF px across its longest side — the game scales it to the painted figure's size.
Writes assets/critters/crit_<who>.webp (frames left to right) and crit.json {who: {n, fw, fh, fps, ax, ay, ref, open}}
(ax, ay: the body's middle in the cell, 0–1; open: the frame with the wings spread widest, held while a gull or crow glides).
    python3 tools/critters/crit178_cut.py [folder with the clips]"""
import os, sys, json, numpy as np
from PIL import Image
try: import cv2
except ImportError: print('(Not cut here: this Python has no OpenCV - pip install opencv-python)'); sys.exit(0)
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); OUT = os.path.join(R, 'assets', 'critters'); os.makedirs(OUT, exist_ok=True)
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, 'sprites', 'frames_pilot', 'out', 'title')
REF = {'butterfly': 56, 'dragonfly': 56, 'crow': 72, 'gull': 80, 'bats': 140}
MAXN = 48
NOPINK = ('butterfly', 'dragonfly', 'crow', 'gull')      # no magenta in these: Gemini's pink motion arcs (the key's colour) go

def keyout(rgb, bg):
    f = rgb.astype(np.float32); d = np.linalg.norm(f - bg, axis=2); a = np.clip((d - 38) / 62, 0, 1)
    k = bg - bg.mean(); kn = np.linalg.norm(k)
    if kn > 20:      # take the key colour's tint out of the soft edge
        kd = k / kn; spill = np.clip(((f - f.mean(-1, keepdims=True)) * kd).sum(-1), 0, None)[..., None] * kd * (1 - a[..., None]) * 0.9; f = np.clip(f - spill, 0, 255)
    a[a < 0.12] = 0
    return np.dstack([f, a * 255]).astype(np.uint8)

def specks(fr):
    m = (fr[..., 3] > 40).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(m, 8)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] < 30: fr[..., 3][lab == i] = 0
    return fr

def nopink(fr):
    f = fr[..., :3].astype(np.int16); m = (f[..., 0] > f[..., 1] + 50) & (f[..., 2] > f[..., 1] + 50); fr[..., 3][m] = 0
    return fr

def cut(clip, who):
    cap = cv2.VideoCapture(clip); fps0 = cap.get(cv2.CAP_PROP_FPS) or 24; F = []
    while True:
        ok, fr = cap.read()
        if not ok: break
        F.append(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB))
    if len(F) < 24: return None, 'too short'
    e = np.concatenate([F[0][:6].reshape(-1, 3), F[0][-6:].reshape(-1, 3), F[0][:, :6].reshape(-1, 3), F[0][:, -6:].reshape(-1, 3)]).astype(np.float32); bg = np.median(e, axis=0)
    sm = [cv2.resize(f, (96, 54), interpolation=cv2.INTER_AREA).astype(np.float32) for f in F]
    lo, hi = int(round(fps0 * 0.5)), int(round(fps0 * 3)); best = (1e9, 0, len(F) - 1)
    for i in range(0, max(1, len(F) - lo)):
        for j in range(i + lo, min(len(F), i + hi + 1)):
            d = np.abs(sm[i] - sm[j]).mean() + 0.002 * (j - i)      # a shorter loop wins a near tie
            if d < best[0]: best = (d, i, j)
    _, i0, i1 = best; L = i1 - i0; N = min(MAXN, L); idx = np.linspace(i0, i1, N, endpoint=False).round().astype(int); fps = fps0 * N / L
    cl = (lambda k: specks(nopink(k))) if who in NOPINK else specks; K = [cl(keyout(F[i], bg)) for i in idx]; first = cl(keyout(F[0], bg))
    M = np.zeros(K[0].shape[:2], bool)
    for k in K: M |= k[..., 3] > 40
    ys, xs = np.nonzero(M)
    if not len(xs): return None, 'nothing left after keying'
    x0, x1, y0, y1 = max(0, xs.min() - 2), xs.max() + 3, max(0, ys.min() - 2), ys.max() + 3
    fy, fx = np.nonzero(first[..., 3] > 40)
    if not len(fx): fy, fx = ys, xs
    side = max(fx.max() - fx.min(), fy.max() - fy.min()) + 1
    return (K, (x0, x1, y0, y1), side, ((fx.min() + fx.max()) / 2, (fy.min() + fy.max()) / 2), fps, (i0, i1, len(F))), None

J = {}
for who in REF:
    clip = os.path.join(SRC, 'crit_%s_gemini.mp4' % who)
    if not os.path.isfile(clip): print('  · no clip yet:', who); continue
    r, err = cut(clip, who)
    if r is None: print('  ✗ %s: %s' % (who, err)); continue
    K, (x0, x1, y0, y1), side, (cx, cy), fps, (i0, i1, of) = r; s = REF[who] / side
    fw, fh = max(1, round((x1 - x0) * s)), max(1, round((y1 - y0) * s)); strip = Image.new('RGBA', (fw * len(K), fh)); spread = []
    for n, k in enumerate(K):
        im = Image.fromarray(k[y0:y1, x0:x1]).resize((fw, fh), Image.LANCZOS); strip.alpha_composite(im, (n * fw, 0))
        a = np.asarray(im)[..., 3] > 60; xx = np.nonzero(a.any(axis=0))[0]; yy = np.nonzero(a.any(axis=1))[0]
        spread.append((xx.max() - xx.min()) * (yy.max() - yy.min()) if len(xx) and len(yy) else 0)
    strip.save(os.path.join(OUT, 'crit_%s.webp' % who), quality=88, method=6)
    J[who] = {'n': len(K), 'fw': fw, 'fh': fh, 'fps': round(fps, 2), 'ax': round((cx - x0) / (x1 - x0), 3), 'ay': round((cy - y0) / (y1 - y0), 3),
              'ref': REF[who], 'open': int(np.argmax(spread)), 'from': int(i0), 'to': int(i1), 'of': of}
    print('  ✓ %s — %d frames at %.1f fps (%.2f s loop), %dx%d, %d KB' % (who, len(K), fps, (i1 - i0) / fps * len(K) / (i1 - i0) if i1 > i0 else 0, fw, fh,
          os.path.getsize(os.path.join(OUT, 'crit_%s.webp' % who)) // 1024))
if J:
    old = {}
    p = os.path.join(OUT, 'crit.json')
    if os.path.isfile(p):
        try: old = json.load(open(p))
        except Exception: old = {}
    old.update(J); json.dump(old, open(p, 'w'), indent=1); print('crit.json:', ', '.join(sorted(old)))
