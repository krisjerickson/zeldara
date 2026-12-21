#!/usr/bin/env python3
"""Round 176c: the five leaping-fish clips (title_fish_<jump>_gemini.mp4, from tools/title/title_gemini.ps1) → the title's strips.
 · magenta is taken out (as title162_from_video);
 · 15 frames a second are kept, from the start until the water has settled (the picture stops changing for half a second);
 · every frame is cropped to ONE box (the union over the clip), so the splash pool never moves and the fish keeps its real path;
 · scaled so the pool is as wide as the painted one on the title (POOL px), the first 3 frames faded in and the last 6 faded out into the lake.
Writes assets/title/t176/fish_<jump>.webp and fish.json {jump: {n, fw, fh, fps, ax, ay}} (ax, ay: the pool's middle and bottom in the cell).
    python3 tools/title/title176_fish_cut.py [folder with the clips]"""
import os, sys, json, glob, numpy as np, cv2
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); OUT = os.path.join(R, 'assets', 'title', 't176'); os.makedirs(OUT, exist_ok=True)
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, 'sprites', 'frames_pilot', 'out', 'title')
KEY = (230, 0, 190); FPS = 15; POOL = 60; FIN = 3; FOUT = 6
def keyout(rgb):
    f = rgb.astype(np.float32); edge = np.concatenate([f[:6].reshape(-1, 3), f[:, :6].reshape(-1, 3), f[:, -6:].reshape(-1, 3)]); bg = np.median(edge, axis=0)
    d = np.linalg.norm(f - bg, axis=2); a = np.clip((d - 38) / 62, 0, 1); k = np.array(KEY, np.float32); kd = k / (np.linalg.norm(k) + 1e-6)
    spill = np.clip(((f - f.mean(-1, keepdims=True)) * kd).sum(-1), 0, None)[..., None] * kd * (1 - a[..., None]) * 0.9; f = np.clip(f - spill, 0, 255)
    a[a < 0.12] = 0
    return np.dstack([f, a * 255]).astype(np.uint8)
def specks(fr):      # bits the key-out left (under 40 px) go
    m = (fr[..., 3] > 40).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(m, 8)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] < 40: fr[..., 3][lab == i] = 0
    return fr
J = {}
for p in sorted(glob.glob(os.path.join(SRC, 'title_fish_*_gemini.mp4'))):
    mv = os.path.basename(p)[len('title_fish_'):-len('_gemini.mp4')]
    cap = cv2.VideoCapture(p); src_fps = cap.get(cv2.CAP_PROP_FPS) or 24; F = []; i = 0
    while True:
        ok, fr = cap.read()
        if not ok: break
        if int(i * FPS / src_fps) == len(F): F.append(specks(keyout(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB))))
        i += 1
    if len(F) < 8: print('too short', p); continue
    A = [f[..., 3].astype(np.float32) / 255 for f in F]; ch = [float(np.abs(A[j] - A[j - 1]).mean()) for j in range(1, len(A))]
    end = len(F)
    for j in range(len(ch) - 8, 8, -1):      # the water has settled: the last stretch where little changes
        if max(ch[j:j + 8]) > 0.0015: end = min(len(F), j + 10); break
    F = F[:end]; U = np.any([f[..., 3] > 40 for f in F], axis=0); ys, xs = np.nonzero(U)
    x0, x1, y0, y1 = max(0, xs.min() - 4), xs.max() + 5, max(0, ys.min() - 4), ys.max() + 5
    last = F[-1][..., 3] > 40; ly, lx = np.nonzero(last)
    pw = (lx.max() - lx.min()) if len(lx) else (x1 - x0) * 0.5; k = POOL / float(max(20, pw))
    fw, fh = max(8, round((x1 - x0) * k)), max(8, round((y1 - y0) * k))
    ax = ((lx.min() + lx.max()) / 2 - x0) * k if len(lx) else fw / 2; ay = (ly.max() - y0) * k if len(ly) else fh
    strip = Image.new('RGBA', (fw * len(F), fh), (0, 0, 0, 0))
    for j, f in enumerate(F):
        c = f[y0:y1, x0:x1].copy(); m = min(1.0, (j + 1) / (FIN + 1), (len(F) - j) / (FOUT + 1)); c[..., 3] = (c[..., 3] * m).astype(np.uint8)
        strip.paste(Image.fromarray(c).resize((fw, fh), Image.LANCZOS), (j * fw, 0))
    strip.save(os.path.join(OUT, 'fish_%s.webp' % mv), quality=88, method=6)
    J[mv] = {'n': len(F), 'fw': fw, 'fh': fh, 'fps': FPS, 'ax': round(ax, 1), 'ay': round(ay, 1)}
    print(mv, J[mv], os.path.getsize(os.path.join(OUT, 'fish_%s.webp' % mv)) // 1024, 'KB')
if J: json.dump(J, open(os.path.join(OUT, 'fish.json'), 'w')); print('fish.json:', ', '.join(J))
else: print('no fish clips in', SRC)
