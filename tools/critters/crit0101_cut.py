#!/usr/bin/env python3
"""Jan 1 (Kris, Lab gull31 "pick" and df31 "dragonfly wings size now changes, not ready yet"): the gull's five new clips (seen from above,
crit_gull3_*) and the dragonfly's five remade ones (wings kept flat, crit_dragonfly3_*) cut for the Lab, not yet for the game.
Each whole clip (they start and end in the same pose, so any can follow any) becomes one strip at 24 pictures a second:
  · the key taken out and Gemini's pink motion ghosts cleared (crit178_cut's keyout / nopink / specks);
  · one crop box for the whole clip, scaled so the first frame is REF px across (the game scales to the painted figure);
  · then held by the body (crit1231_body's steady: the body's middle sits on one spot, the wings move round it).
Writes sprites/crit0101/crit_<who>_<move>.webp + meta.json.      python3 tools/critters/crit0101_cut.py [folder with the clips]"""
import os, sys, json, numpy as np
from PIL import Image
import cv2
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(HERE, '..', '..'))
src = open(os.path.join(HERE, 'crit178_cut.py')).read(); ns = {'__file__': os.path.join(HERE, 'crit178_cut.py')}
exec(src[:src.index('\nJ = {}')].replace("SRC = sys.argv[1]", "SRC = None and sys.argv[1]"), ns)      # the helpers only
bsrc = open(os.path.join(HERE, 'crit1231_body.py')).read(); bns = {'__file__': os.path.join(HERE, 'crit1231_body.py')}
exec(bsrc[:bsrc.index('\nj = json.load')], bns)

def white_body(a):
    """the gull's body: its biggest white blob (the wings are grey with dark tips, so a lean that breaks their mirror cannot move it)"""
    f = a[..., :3].astype(np.int16); v = f.max(-1); sat = v - f.min(-1); m = ((a[..., 3] > 120) & (v > 200) & (sat < 40)).astype(np.uint8)
    n, lab, st, cen = cv2.connectedComponentsWithStats(m, 8)
    if n < 2: return None
    i = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA])); return [float(cen[i][0]) + 0.5, float(cen[i][1]) + 0.5]
BODY0 = bns['body']
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, 'sprites', 'frames_pilot', 'out', 'title')
OUT = os.path.join(R, 'sprites', 'crit0101'); os.makedirs(OUT, exist_ok=True)
REF = {'gull': 80, 'dragonfly': 56}
MOVES = {'gull': ['flap', 'glide', 'soar', 'bankl', 'bankr'], 'dragonfly': ['hover', 'slow', 'pause', 'flick', 'glide']}
meta = {}
for who, mvs in MOVES.items():
    for mv in mvs:
        clip = os.path.join(SRC, 'crit_%s3_%s_gemini.mp4' % (who, mv))
        if not os.path.isfile(clip): print('  · no clip yet:', who, mv); continue
        cap = cv2.VideoCapture(clip); fps0 = cap.get(cv2.CAP_PROP_FPS) or 24; F = []
        while True:
            ok, fr = cap.read()
            if not ok: break
            F.append(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB))
        e = np.concatenate([F[0][:6].reshape(-1, 3), F[0][-6:].reshape(-1, 3), F[0][:, :6].reshape(-1, 3), F[0][:, -6:].reshape(-1, 3)]).astype(np.float32); bg = np.median(e, axis=0)
        N = int(round(len(F) * 24 / fps0)); idx = np.linspace(0, len(F), N, endpoint=False).round().astype(int)
        cl = lambda k: ns['specks'](ns['nopink'](k)); K = [cl(ns['keyout'](F[i], bg)) for i in idx]
        M = np.zeros(K[0].shape[:2], bool)
        for k in K: M |= k[..., 3] > 40
        ys, xs = np.nonzero(M); x0, x1, y0, y1 = max(0, xs.min() - 2), xs.max() + 3, max(0, ys.min() - 2), ys.max() + 3
        fy, fx = np.nonzero(K[0][..., 3] > 40); side = max(fx.max() - fx.min(), fy.max() - fy.min()) + 1; s = REF[who] / side
        fw, fh = max(1, round((x1 - x0) * s)), max(1, round((y1 - y0) * s)); cols = max(1, 4096 // fw); rows = -(-len(K) // cols)
        strip = Image.new('RGBA', (cols * fw, rows * fh))
        for n, k in enumerate(K): strip.alpha_composite(Image.fromarray(k[y0:y1, x0:x1]).resize((fw, fh), Image.LANCZOS), ((n % cols) * fw, (n // cols) * fh))
        p = os.path.join(OUT, 'crit_%s_%s.webp' % (who, mv)); strip.save(p, 'WEBP', quality=88, alpha_quality=100, method=4)
        m = {'n': len(K), 'fw': fw, 'fh': fh, 'fps': 24.0}
        bns['body'] = white_body if who == 'gull' else BODY0      # Jan 1 (Kris, gull0101: "the last 2 gulls pop in a few frame to one side"): the mirror test lost the body in a lean
        r = bns['steady'](p, m, True); meta.setdefault(who, {})[mv] = m
        print('  ✓ %s %-5s %d frames %dx%d, body travelled %.1f px' % (who, mv, m['n'], m['fw'], m['fh'], r[0]))
json.dump(meta, open(os.path.join(OUT, 'meta.json'), 'w'), indent=1)
