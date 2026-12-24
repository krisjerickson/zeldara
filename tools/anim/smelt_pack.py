#!/usr/bin/env python3
"""Dec 24 — the Smeltery's turning wheel (Kris: "this spinning water wheel is bad for the smelter. we need to create a full animation for this").
The two Gemini clips of wave S (sprites/anim/requests/S/smeltery/wheel_f and wheel_lit_f, made from the painted Smeltery) → two strips the
game plays in place of the still picture (27zzzzZU-smeltanim1224.js):

  · the green is keyed out (soft edge, green spill removed — anim_cut.py's way);
  · the smoothest loop: the two frames most alike at least 2 s apart; every 2nd frame kept (12 a second);
  · every frame on one box = the union of all frames (smoke included), scaled so the building is 300 px wide;
  · the json gives the frame size, the count, the fps, and where the building's foot and middle sit in a frame, so the game can lay the strip
    exactly over the still (its width = the still's width, its foot on the still's foot).

    python3 tools/anim/smelt_pack.py [clips folder]      → assets/scenery/anim/smelt.json, smelt_wheel.webp, smelt_wheel_lit.webp + a check picture"""
import os, sys, json
import numpy as np
from PIL import Image
import cv2
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, 'sprites', 'anim', 'requests', 'S', 'smeltery')
OUT = os.path.join(R, 'assets', 'scenery', 'anim'); BW = 300; MAXF = 34

def key(rgb):
    f = rgb.astype(np.float32); g = f[..., 1] - np.maximum(f[..., 0], f[..., 2])
    a = np.clip(1 - (g - 25) / 60, 0, 1); f[..., 1] -= np.clip(g, 0, None) * (a < 1) * 0.8
    a[a < 0.06] = 0
    return np.dstack([np.clip(f, 0, 255), a * 255]).astype(np.uint8)

def frames(clip):
    cap = cv2.VideoCapture(clip); F = []
    while True:
        ok, fr = cap.read()
        if not ok: break
        F.append(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB))
    return F, cap.get(cv2.CAP_PROP_FPS) or 24

def loop(F, fps):
    sm = [cv2.resize(f, (96, 54)).astype(np.float32) for f in F]; best = None; gap = int(fps * 2)
    for i in range(0, len(F) // 3):
        for j in range(i + gap, len(F)):
            d = float(np.mean(np.abs(sm[i] - sm[j])))
            if best is None or d < best[0]: best = (d, i, j)
    return best

def main():
    os.makedirs(OUT, exist_ok=True); meta = {}; check = []
    for mv in ('wheel', 'wheel_lit'):
        clip = os.path.join(SRC, mv + '_f', 'clip.mp4')
        if not os.path.exists(clip): print('missing', clip); continue
        F, fps = frames(clip); d, i, j = loop(F, fps)
        step = 2 if fps >= 20 else 1; idx = list(range(i, j, step))
        while len(idx) > MAXF: step += 1; idx = list(range(i, j, step))
        K = [key(F[k]) for k in idx]
        A = np.max(np.stack([k[..., 3] for k in K]), axis=0); ys, xs = np.where(A > 20)
        y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        a0 = K[0][..., 3]; by, bx = np.where(a0[:, :] > 120)      # the building in the first frame (solid pixels)
        # the building's own width: the solid columns of its lower half (the smoke drifts above it)
        lo = a0[(by.min() + by.max()) // 2:, :] > 120; cols = np.where(lo.any(axis=0))[0]
        bx0, bx1, foot = cols.min(), cols.max() + 1, by.max() + 1
        s = BW / float(bx1 - bx0); cw, ch = int(round((x1 - x0) * s)), int(round((y1 - y0) * s))
        strip = Image.new('RGBA', (cw * len(K), ch), (0, 0, 0, 0))
        for n, k in enumerate(K):
            im = Image.fromarray(k[y0:y1, x0:x1], 'RGBA').resize((cw, ch), Image.LANCZOS); strip.paste(im, (n * cw, 0))
        p = os.path.join(OUT, 'smelt_' + mv + '.webp'); strip.save(p, quality=80, method=6)
        meta[mv] = {'n': len(K), 'cw': cw, 'h': ch, 'fps': round(fps / step, 2), 'loop': True,
                    'bw': BW, 'mx': round(((bx0 + bx1) / 2 - x0) * s, 1), 'foot': round((foot - y0) * s, 1),
                    'from': [int(i), int(j)], 'diff': round(d, 2)}
        check.append(strip.crop((0, 0, cw * min(4, len(K)), ch)))
        print('%-10s frames %d..%d (diff %.2f) → %d frames %dx%d, %.1f fps, %d kB' % (mv, i, j, d, len(K), cw, ch, fps / step, os.path.getsize(p) // 1024))
    json.dump(meta, open(os.path.join(OUT, 'smelt.json'), 'w'), indent=1)
    if check:
        W = max(c.width for c in check); H = sum(c.height for c in check); S = Image.new('RGBA', (W, H), (40, 90, 50, 255)); y = 0
        for c in check: S.alpha_composite(c, (0, y)); y += c.height
        S.convert('RGB').save(os.path.join(R, 'sprites', 'anim', 'strips', '_S_smelt.jpg') if os.path.isdir(os.path.join(R, 'sprites', 'anim', 'strips')) else os.path.join(OUT, '_check.jpg'), quality=88)

if __name__ == '__main__':
    main()
