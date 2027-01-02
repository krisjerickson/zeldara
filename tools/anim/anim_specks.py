#!/usr/bin/env python3
"""Jan 1 (Kris: "hana the stablemaster has weird ruddy red specs coming off on her … I think it's the auto-cutting of the animations. We need to
do a full review of our animations to ensure things like this are not happening, and make sure its part of your animation cutting and prep
routines to fix things like this"). anim_haze clears the faint key haze; what it left are small SOLID bits — Gemini's motion debris (a hat's
ribbon flicking off, a leaf, a scrap of the key colour the cut kept) — standing apart from the figure, appearing for a frame or two and drifting.

For every strip in assets/anim (all characters), every frame:
  · the figure = the biggest opaque piece, grown by 5 px (so a hand, a tool or hair that touches it stays);
  · a piece that does not touch the figure and is small (under 2.5 % of the figure, at most 900 px) is debris and is cleared;
  · only the calm moves are cleaned (standing, talking, walking, running, resting, eating, rolling, blocking, the bed): spells, skills, swings,
    shots and work clips keep their sparks, smoke, sawdust and swooshes, which are meant.
Writes the strips in place (webp, lossless alpha), and prints per character how many pieces were cleared; --dry only counts; --json writes
the counts to sprites/anim/specks.json for the Lab. Run after anim_pack.py, with anim_haze.py (anim_run.ps1 and the night's prep do both).
    python3 tools/anim/anim_specks.py [--chars a,b] [--dry] [--json]"""
import os, sys, json, glob
import numpy as np
from PIL import Image
from scipy import ndimage
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); A = os.path.join(R, 'assets', 'anim')
arg = lambda k: sys.argv[sys.argv.index('--' + k) + 1] if '--' + k in sys.argv else None
DRY, JS = '--dry' in sys.argv, '--json' in sys.argv
IDX = json.load(open(os.path.join(A, 'index.json')))
chars = arg('chars').split(',') if arg('chars') else sorted(IDX)
SK = ('magic', 'godsbane', 'cast', 'lodestar', 'berserker', 'blink', 'meteor', 'phantom', 'secondwind', 'smokebomb', 'timeslow', 'war_stomp', 'whirlwind', 'sprint', 'petal')
CALM = ('idle', 'talk', 'move', 'walk', 'run', 'rest', 'eat', 'cheer', 'drink', 'pickup', 'roll', 'block', 'sleep', 'bed')
FX = lambda ch, mv: mv.startswith(SK) or not mv.startswith(CALM)      # work clips (sparks, sawdust), swings and shots keep their motion
grow = np.ones((11, 11), bool)
out = {}; total = 0
for ch in chars:
    for mv, E in IDX.get(ch, {}).items():
        p = os.path.join(A, ch, mv + '.webp')
        if not os.path.isfile(p) or FX(ch, mv): continue
        im = np.array(Image.open(p).convert('RGBA')); w, h, n = E['w'], E['h'], E['n']; cols = E.get('cols') or n
        cut = 0; px = 0
        for i in range(n):
            y0, x0 = (i // cols) * h, (i % cols) * w; f = im[y0:y0 + h, x0:x0 + w]; a = f[..., 3] > 40
            if not a.any(): continue
            lab, k = ndimage.label(a)
            if k < 2: continue
            sz = ndimage.sum(a, lab, range(1, k + 1)); big = int(np.argmax(sz)) + 1; body = ndimage.binary_dilation(lab == big, grow)
            lim = 25 if FX(ch, mv) else min(900, max(40, sz[big - 1] * 0.025))
            for j in range(1, k + 1):
                if j == big or sz[j - 1] >= lim: continue
                m = lab == j
                if (m & body).any(): continue
                ys, xs = np.nonzero(m); sub = f[ys, xs]; sub[:, 3] = 0; sub[:, :3] = 0; f[ys, xs] = sub; cut += 1; px += int(sz[j - 1])
            # the faint fringe those pieces left (alpha 1–40, away from the figure)
            fr = (f[..., 3] > 0) & (f[..., 3] <= 40) & ~body
            if fr.any() and not FX(ch, mv): f[fr] = 0
        if cut:
            out.setdefault(ch, {})[mv] = {'pieces': cut, 'px': px}; total += cut
            if not DRY: Image.fromarray(im).save(p, 'WEBP', lossless=False, quality=90, alpha_quality=100, method=4)
for ch, M in sorted(out.items()): print('%-16s %s' % (ch, ', '.join('%s %d' % (m, v['pieces']) for m, v in sorted(M.items()))))
print('%d loose pieces %s in %d characters' % (total, 'found' if DRY else 'cleared', len(out)))
if JS: json.dump({'total': total, 'chars': out}, open(os.path.join(R, 'sprites', 'anim', 'specks.json'), 'w'), indent=1)
