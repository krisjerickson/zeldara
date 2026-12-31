#!/usr/bin/env python3
"""Dec 31 (Kris: "it still has the weird artifacts, now blue, that move across the screen. looks like the cutting issue was not corrected").
anim_unpink.py removed the solid magenta specks; what it left is a faint haze — scattered key-colored pixels at 2–6 % opacity (alpha 5–20)
across the whole frame width, up to ~75 px each (628 pieces in Zoldor's idle_b alone). Barely there on their own, but the light-blue outline
is drawn from the frame's alpha, so behind something each speck got its own blue ring, drifting as the frames play.

For every move of every character:
  · (not in spells and skills, whose smoke and glow are faint by design) any pixel fainter than alpha 28 that is not part of the figure's own body (its biggest piece, grown by 3 px) is cleared — this is the
    haze, never meant to show (a spell's glow is far brighter);
  · in moves that are not spells or skills, any loose piece away from the body (more than 10 px from it) fainter than alpha 60 on average
    is cleared too.
    python3 tools/anim/anim_haze.py [--chars a,b] [--dry]
"""
import os, sys, json
import numpy as np
from PIL import Image
from scipy import ndimage
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); A = os.path.join(R, 'assets', 'anim')
SKIP = ('magic_', 'godsbane', 'meteor', 'timeslow', 'blink', 'phantom', 'smokebomb', 'secondwind', 'berserker', 'whirlwind', 'war_stomp', 'lodestar')

def clean(path, E, spell, dry):
    im = np.array(Image.open(path).convert('RGBA')); H, W = E['h'], E['w']; n_haze = n_loose = 0
    for k in range(E['n']):
        c, r = k % E['cols'], k // E['cols']; fr = im[r * H:(r + 1) * H, c * W:(c + 1) * W]
        al = fr[..., 3]; solid = al > 60
        lab, n = ndimage.label(solid, structure=np.ones((3, 3)))
        if not n: continue
        sz = ndimage.sum(solid, lab, range(1, n + 1)); body = lab == (int(np.argmax(sz)) + 1)
        near3 = ndimage.binary_dilation(body, iterations=3)
        if spell: continue      # a spell's or skill's smoke and glow are faint by design: left as painted
        # the key's pink fringe on the figure itself ("pink features that move across the hero"): magenta = red and blue well above green;
        # take the excess off both, so the edge goes to the figure's own dark outline color instead of pink
        rgb = fr[..., :3].astype(int); spill = np.minimum(rgb[..., 0], rgb[..., 2]) - rgb[..., 1]; pk = (al > 0) & (spill > 30) & (rgb[..., 0] > 120)
        if pk.any(): fr[..., 0][pk] = np.clip(rgb[..., 0][pk] - spill[pk], 0, 255); fr[..., 2][pk] = np.clip(rgb[..., 2][pk] - spill[pk], 0, 255); n_haze += int(pk.sum())
        haze = (al > 0) & (al < 28) & ~near3; n_haze += int(haze.sum()); fr[haze] = 0
        if True:
            m = fr[..., 3] > 0; lab2, n2 = ndimage.label(m, structure=np.ones((3, 3))); near10 = ndimage.binary_dilation(body, iterations=10)
            for i in range(1, n2 + 1):
                p = lab2 == i
                if (p & near10).any(): continue
                if fr[..., 3][p].mean() < 60: n_loose += int(p.sum()); fr[p] = 0
    if (n_haze or n_loose) and not dry: Image.fromarray(im).save(path, 'WEBP', lossless=True, quality=100, method=4)      # lossless: a lossy save puts new faint specks back
    return n_haze, n_loose

def main():
    I = json.load(open(os.path.join(A, 'index.json'))); dry = '--dry' in sys.argv
    chars = sys.argv[sys.argv.index('--chars') + 1].split(',') if '--chars' in sys.argv else list(I)
    th = tl = 0
    for ch in chars:
        for mv, E in I.get(ch, {}).items():
            p = os.path.join(A, ch, mv + '.webp')
            if not os.path.isfile(p): continue
            spell = mv.startswith(SKIP) or (ch.startswith('tc_') and mv.startswith('work'))
            h, l = clean(p, E, spell, dry); th += h; tl += l
            if h + l > 2000: print('  %s/%s: %d haze px, %d loose px' % (ch, mv, h, l))
    print('%d faint haze pixels and %d loose-piece pixels cleared%s' % (th, tl, ' (dry run)' if dry else ''))
if __name__ == '__main__': sys.exit(main())
