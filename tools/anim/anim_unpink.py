#!/usr/bin/env python3
"""Dec 30 (Kris: "we also still have the pink artifact feature while he is looking away from the screen! … oddly floating across the screen
from left to right … a miscutting issue, not taking out the backdrop fully"). The magenta key leaves small loose specks round some moves.
In every move that is not a spell or a skill (its sparkles are meant to be loose), each frame's loose pieces — not joined to the
character — are removed when they are key-colored (magenta-pink) or tiny (under 30 pixels). The character, the weapon and anything joined
to them are never touched.
    python3 tools/anim/anim_unpink.py [--chars hero_m,hero_f,...] [--dry]"""
import os, sys, json
import numpy as np, cv2
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); A = os.path.join(R, 'assets', 'anim')
SKIP = ('magic_', 'godsbane', 'meteor', 'timeslow', 'blink', 'phantom', 'smokebomb', 'secondwind', 'berserker', 'whirlwind', 'war_stomp', 'lodestar')
arg = lambda k: sys.argv[sys.argv.index('--' + k) + 1] if '--' + k in sys.argv else None

def clean(path, E, dry, hero=True):
    im = np.array(Image.open(path).convert('RGBA')); W, H, n = E['w'], E['h'], E['n']; cols = E.get('cols') or n; gone = 0
    for j in range(n):
        x0, y0 = (j % cols) * W, (j // cols) * H; fr = im[y0:y0 + H, x0:x0 + W]; m = (fr[..., 3] > 20).astype(np.uint8)
        k, lab, st, _ = cv2.connectedComponentsWithStats(m, connectivity=8)
        if k <= 2: continue
        big = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA])); bx, by, bw, bh = st[big, :4]
        for i in range(1, k):
            if i == big: continue
            a = st[i, cv2.CC_STAT_AREA]
            if a >= 400: continue
            px = fr[lab == i]; r, g, b = px[:, 0].mean(), px[:, 1].mean(), px[:, 2].mean()
            pink = r > 120 and b > 100 and g < 110
            if pink or (hero and a < 30):
                fr[lab == i, 3] = 0; gone += 1
    if gone and not dry: Image.fromarray(im).save(path, 'WEBP', quality=90, method=4)
    return gone

if __name__ == '__main__':
    idx = json.load(open(os.path.join(A, 'index.json'))); chars = (arg('chars') or ','.join(idx.keys())).split(','); dry = '--dry' in sys.argv; T = 0
    for ch in chars:
        for mv, E in sorted(idx.get(ch, {}).items()):
            if mv.startswith(SKIP) or (ch.startswith('tc_') and mv.startswith('work')): continue      # a teacher's 'work' is the skill he teaches: its sparkles and smoke are meant
            p = os.path.join(A, ch, mv + '.webp')
            if not os.path.isfile(p): continue
            g = clean(p, E, dry, ch.startswith('hero_')); T += g
            if g: print('  %s/%s: %d loose specks' % (ch, mv, g))
    print('%d specks %s' % (T, 'found' if dry else 'removed'))
