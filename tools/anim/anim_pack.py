#!/usr/bin/env python3
"""Dec 27 — the Gemini moves INTO THE GAME (Kris ✓ the heroes' 63 moves, Dec 21: "these are pretty great!").
Copies the cut strips (sprites/anim/strips/<char>/<move>_<facing>.webp + .json) the game should play into assets/anim/<char>/, re-encoded
(as cut, or re-encoded with --q 80), and writes assets/anim/index.json: per character and move the frame count, frame size, the body height the strip was cut
to, loop or one-shot, and where the feet are (ax, ay: the first frame's feet, as a fraction of the frame) so the game anchors it like the
painted frame it replaces. src/js/27zzzzZZc-gem1227.js plays them (?gem=0 turns it off).
    python3 tools/anim/anim_pack.py                  the two heroes (the default)
    python3 tools/anim/anim_pack.py --chars hero_m,hero_f,boss_goblin_king"""
import os, sys, json, glob, argparse, shutil
import numpy as np
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ST = os.path.join(R, 'sprites', 'anim', 'strips'); OUT = os.path.join(R, 'assets', 'anim'); MAXW = 4096

def feet(fr):
    a = np.asarray(fr)[..., 3] > 60; rows = np.nonzero(a.any(axis=1))[0]
    if not len(rows): return 0.5, 1.0
    y1 = rows.max(); band = a[max(0, y1 - max(4, (y1 - rows.min()) // 8)):y1 + 1]; cols = np.nonzero(band.any(axis=0))[0]
    return round(float((cols.min() + cols.max() + 1) / 2 / fr.width), 4), round(float((y1 + 1) / fr.height), 4)

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--chars', default='hero_m,hero_f'); ap.add_argument('--q', type=int, default=90); a = ap.parse_args()
    ip = os.path.join(OUT, 'index.json'); idx = json.load(open(ip)) if os.path.exists(ip) else {}
    tot = 0
    for ch in a.chars.split(','):
        os.makedirs(os.path.join(OUT, ch), exist_ok=True); E = idx.setdefault(ch, {})
        for j in sorted(glob.glob(os.path.join(ST, ch, '*.json'))):
            mv = os.path.basename(j)[:-5]; m = json.load(open(j)); im = Image.open(j[:-5] + '.webp').convert('RGBA')
            ax, ay = feet(im.crop((0, 0, m['cw'], m['h'])))
            dst = os.path.join(OUT, ch, mv + '.webp'); cols = m.get('cols') or max(1, min(m['n'], MAXW // m['cw']))
            if m.get('cols'): shutil.copyfile(j[:-5] + '.webp', dst); E[mv] = {'n': m['n'], 'w': m['cw'], 'h': m['h'], 'cols': cols, 'body': m['body'], 'loop': bool(m['loop']), 'ax': feet(im.crop((0, 0, m['cw'], m['h'])))[0], 'ay': feet(im.crop((0, 0, m['cw'], m['h'])))[1]}; tot += os.path.getsize(dst); continue      # cut in rows already (Dec 27)
            if cols < m['n']:      # wider than 4096 px (a phone's largest picture): the frames in rows, left to right, top to bottom
                rows = -(-m['n'] // cols); g = Image.new('RGBA', (cols * m['cw'], rows * m['h']))
                for i in range(m['n']): g.paste(im.crop((i * m['cw'], 0, (i + 1) * m['cw'], m['h'])), ((i % cols) * m['cw'], (i // cols) * m['h']))
                if not (os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(j[:-5] + '.webp')): g.save(dst, 'WEBP', quality=min(a.q, 88), method=4)
            elif a.q >= 90: shutil.copyfile(j[:-5] + '.webp', dst)      # as cut (quality 90): instant
            elif not (os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(j[:-5] + '.webp')): im.save(dst, 'WEBP', quality=a.q, method=4)
            tot += os.path.getsize(dst)
            E[mv] = {'n': m['n'], 'w': m['cw'], 'h': m['h'], 'cols': cols, 'body': m['body'], 'loop': bool(m['loop']), 'ax': ax, 'ay': ay}
        print(ch, len(E), 'moves')
    for ch in idx:      # Dec 27: a one-shot's moving part (act: first and last frame that differ from the first), which the game plays over the move's time
        for mv, e in idx[ch].items():
            if e.get('loop') or 'act' in e: continue
            im = np.asarray(Image.open(os.path.join(OUT, ch, mv + '.webp')).convert('RGBA')).astype(np.float32); c = e.get('cols') or e['n']
            F = [im[(i // c) * e['h']:(i // c + 1) * e['h'], (i % c) * e['w']:(i % c + 1) * e['w']] for i in range(e['n'])]; d = [np.abs(f - F[0]).mean() for f in F]; th = max(1.0, max(d) * 0.12)
            m = [i for i, v in enumerate(d) if v > th]; e['act'] = [max(0, m[0] - 1), min(e['n'] - 1, m[-1] + 1)] if m else [0, e['n'] - 1]
    json.dump(idx, open(ip, 'w'), separators=(',', ':')); print('written', ip, '%.1f MB this run' % (tot / 1048576))
