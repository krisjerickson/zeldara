#!/usr/bin/env python3
"""Dec 28 — put only the named moves into the game (assets/anim), without re-encoding every other strip as anim_pack.py does.
Optionally clears the loose specks a clip can leave round a move (chips and dust the key left as single dots: Zoldor's axe swings).
    python3 tools/anim/anim_patch.py --moves hero_m/melee_axe_b,hero_f/melee_axe_f [--despeck 40]
--despeck N: in the strip, every separate speck smaller than N pixels is removed (the character and its weapon and magic are far larger)."""
import os, sys, json, argparse, shutil
import numpy as np
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ST = os.path.join(R, 'sprites', 'anim', 'strips'); OUT = os.path.join(R, 'assets', 'anim')
sys.path.insert(0, os.path.dirname(__file__))
from anim_pack import feet

def despeck(path, n):
    import cv2
    im = Image.open(path).convert('RGBA'); a = np.array(im); m = (a[..., 3] > 40).astype(np.uint8)
    k, lab, st, _ = cv2.connectedComponentsWithStats(m, connectivity=8); gone = 0
    for i in range(1, k):
        if st[i, cv2.CC_STAT_AREA] < n: a[lab == i, 3] = 0; gone += 1
    Image.fromarray(a).save(path, 'WEBP', quality=90, method=4); return gone

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--moves', required=True); ap.add_argument('--despeck', type=int, default=0); a = ap.parse_args()
    ip = os.path.join(OUT, 'index.json'); idx = json.load(open(ip))
    for cm in a.moves.split(','):
        ch, mv = cm.split('/'); src = os.path.join(ST, ch, mv + '.webp'); m = json.load(open(src[:-5] + '.json'))
        g = despeck(src, a.despeck) if a.despeck else 0
        im = Image.open(src).convert('RGBA'); cols = m.get('cols') or m['n']; f0 = im.crop((0, 0, m['cw'], m['h'])); ax, ay = feet(f0)
        os.makedirs(os.path.join(OUT, ch), exist_ok=True); dst = os.path.join(OUT, ch, mv + '.webp'); shutil.copyfile(src, dst)
        e = {'n': m['n'], 'w': m['cw'], 'h': m['h'], 'cols': cols, 'body': m['body'], 'loop': bool(m['loop']), 'ax': ax, 'ay': ay}
        if not e['loop']:
            A = np.asarray(im).astype(np.float32); F = [A[(i // cols) * e['h']:(i // cols + 1) * e['h'], (i % cols) * e['w']:(i % cols + 1) * e['w']] for i in range(e['n'])]
            d = [np.abs(f - F[0]).mean() for f in F]; th = max(1.0, max(d) * 0.12); mm = [i for i, v in enumerate(d) if v > th]
            e['act'] = [max(0, mm[0] - 1), min(e['n'] - 1, mm[-1] + 1)] if mm else [0, e['n'] - 1]
        idx.setdefault(ch, {})[mv] = e; print(cm, e, ('%d specks cleared' % g) if a.despeck else '')
    json.dump(idx, open(ip, 'w'), separators=(',', ':')); print('written', ip)
