#!/usr/bin/env python3
"""Dec 27 — the flyers' chained moves (Kris, Dec 22: "one gemini loop per creature always in the same orientation looks weird — 5 animations
per creature that can each flow into the others, played in a random order"; Dec 27: "proceed"). Gemini made four moves per creature
(sprites/frames_pilot/out/title/crit_<who>_<move>_gemini.mp4), each starting from the same painted pose as the creature's loop, so any move
can follow any other. Each clip is cut whole (start to end, at most 48 frames, played at its own speed), keyed and cropped like
tools/critters/crit178_cut.py, at the SAME scale as the creature's loop (its first frame is the same pose, REF px across). Writes
assets/critters/crit_<who>_<move>.webp and adds crit.json[who].moves = {move: {n, fw, fh, fps, ax, ay}}. 27zzzzZZe-flyers1227.js chains them.
    python3 tools/critters/crit1227_moves.py"""
import os, sys, json, glob, numpy as np
from PIL import Image
try: import cv2
except ImportError: print('(Not cut here: this Python has no OpenCV - pip install opencv-python)'); sys.exit(0)
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); OUT = os.path.join(R, 'assets', 'critters')
SRC = os.path.join(R, 'sprites', 'frames_pilot', 'out', 'title')
REF = {'butterfly': 56, 'dragonfly': 56, 'crow': 72, 'gull': 80, 'bats': 140}
NOPINK = ('butterfly', 'dragonfly', 'crow', 'gull'); MAXN = 48

def keyout(rgb, bg):
    f = rgb.astype(np.float32); d = np.linalg.norm(f - bg, axis=2); a = np.clip((d - 38) / 62, 0, 1)
    k = bg - bg.mean(); kn = np.linalg.norm(k)
    if kn > 20:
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
    if len(F) < 12: return None
    e = np.concatenate([F[0][:6].reshape(-1, 3), F[0][-6:].reshape(-1, 3), F[0][:, :6].reshape(-1, 3), F[0][:, -6:].reshape(-1, 3)]).astype(np.float32); bg = np.median(e, axis=0)
    N = min(MAXN, len(F)); idx = np.linspace(0, len(F) - 1, N).round().astype(int); fps = fps0 * N / len(F)
    cl = (lambda k: specks(nopink(k))) if who in NOPINK else specks; K = [cl(keyout(F[i], bg)) for i in idx]; first = K[0]
    M = np.zeros(K[0].shape[:2], bool)
    for k in K: M |= k[..., 3] > 40
    ys, xs = np.nonzero(M)
    if not len(xs): return None
    x0, x1, y0, y1 = max(0, xs.min() - 2), xs.max() + 3, max(0, ys.min() - 2), ys.max() + 3
    fy, fx = np.nonzero(first[..., 3] > 40)
    if not len(fx): fy, fx = ys, xs
    side = max(fx.max() - fx.min(), fy.max() - fy.min()) + 1; s = REF[who] / side
    fw, fh = max(1, round((x1 - x0) * s)), max(1, round((y1 - y0) * s)); cols = max(1, min(len(K), 4096 // fw)); rows = -(-len(K) // cols)      # at most 4096 px wide (a phone's largest picture): frames in rows
    strip = Image.new('RGBA', (fw * cols, fh * rows))
    for n, k in enumerate(K): strip.alpha_composite(Image.fromarray(k[y0:y1, x0:x1]).resize((fw, fh), Image.LANCZOS), ((n % cols) * fw, (n // cols) * fh))
    cx, cy = (fx.min() + fx.max()) / 2, (fy.min() + fy.max()) / 2
    return strip, {'n': len(K), 'fw': fw, 'fh': fh, 'fps': round(fps, 2), 'ax': round((cx - x0) / (x1 - x0), 3), 'ay': round((cy - y0) / (y1 - y0), 3)}

if __name__ == '__main__':
    p = os.path.join(OUT, 'crit.json'); J = json.load(open(p))
    only = sys.argv[1].split(',') if len(sys.argv) > 1 else None
    for who in REF:
        if only and who not in only: continue
        for clip in sorted(glob.glob(os.path.join(SRC, 'crit_%s_*_gemini.mp4' % who))):
            mv = os.path.basename(clip)[len('crit_%s_' % who):-len('_gemini.mp4')]
            r = cut(clip, who)
            if not r: print('  x', who, mv); continue
            strip, info = r; dst = os.path.join(OUT, 'crit_%s_%s.webp' % (who, mv)); strip.save(dst, quality=86, method=4)
            J.setdefault(who, {}).setdefault('moves', {})[mv] = info
            print('  ok %s %s: %d frames at %.1f fps, %dx%d, %d KB' % (who, mv, info['n'], info['fps'], info['fw'], info['fh'], os.path.getsize(dst) // 1024))
        json.dump(J, open(p, 'w'), indent=1)
    print('crit.json moves:', {w: sorted(J[w].get('moves', {})) for w in J})
