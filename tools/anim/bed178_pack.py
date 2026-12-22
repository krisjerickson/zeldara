#!/usr/bin/env python3
"""Round 178d — the heroes going to bed, asleep and getting up (wave B, tools/anim/anim_bed.py) as the game plays them.
anim_cut.py keeps at most 16 frames a move, which for a 4-second clip is 4 a second (fine for the Lab, choppy in the house). Here each bed
clip is cut again at 12 frames a second with anim_cut's own key-out and sizing (the bed is 160 px tall in every strip, its left and bottom
edges on the cell's left and bottom — so the game can lay the strip over its painted bed), and laid out in rows of 12 frames (a texture
under 4096 px wide).
Zoldor's bed_out clip came back as a different man (Gemini drew a new face and clothes once he was under the blanket), so until a new
clip is made his getting-up is his going-to-bed played backwards (REVERSE). Delete his entry from REVERSE once a good clip is in.
Writes assets/hero/bed/<hero>_<move>.webp + bed.json {hero: {move: {n, cw, h, cols, fps, loop, bedh}}}.
    python3 tools/anim/bed178_pack.py"""
import os, sys, json
import numpy as np
from PIL import Image
try: import cv2
except ImportError: print('(Not cut here: this Python has no OpenCV - pip install opencv-python)'); sys.exit(0)
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); A = os.path.join(R, 'sprites', 'anim'); OUT = os.path.join(R, 'assets', 'hero', 'bed')
os.makedirs(OUT, exist_ok=True)
NS = {'__file__': os.path.join(os.path.dirname(__file__), 'anim_cut.py')}; _argv = sys.argv; sys.argv = [NS['__file__']]
exec(open(NS['__file__'], encoding='utf-8').read().split('\ndone = {}')[0], NS); sys.argv = _argv      # anim_cut's key() and place(), without its run
key, place = NS['key'], NS['place']
FPS, COLS = 12, 12
BED = 'if_bed'      # Dec 22: the home's own bed (anim_bed.py's start pictures)
REVERSE = {}      # Dec 22: the canopy clips are retired; new clips for both heroes (hero: (move, from which move reversed) if one fails again)

def frames(clip):
    cap = cv2.VideoCapture(clip); fps0 = cap.get(cv2.CAP_PROP_FPS) or 24; F = []
    while True:
        ok, fr = cap.read()
        if not ok: break
        F.append(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB))
    return F, fps0

def cut(clip, loop):
    F, fps0 = frames(clip); step = max(1, round(fps0 / FPS)); sm = [cv2.resize(f, (64, 36)).astype(np.float32) for f in F]
    if loop:
        best = (1e9, 0, len(F) - 1); lo = int(fps0)
        for i in range(0, len(F) - lo):
            for j in range(i + lo, len(F)):
                d = np.abs(sm[i] - sm[j]).mean()
                if d < best[0]: best = (d, i, j)
        idx = list(range(best[1], best[2], step))
    else:
        d = [np.abs(sm[i] - sm[0]).mean() for i in range(len(F))]; th = max(1.5, max(d) * 0.08); mv = [i for i, v in enumerate(d) if v > th]
        i0 = max(0, (mv[0] if mv else 0) - 2); idx = list(range(i0, len(F), step))
    S = place([key(F[i]) for i in idx], key(F[0]))
    return S, fps0 / step

def write(hero, move, S, fps, loop):
    cw = max(s.width for s in S); h = max(s.height for s in S); n = len(S); cols = min(COLS, n); rows = (n + cols - 1) // cols
    sheet = Image.new('RGBA', (cw * cols, h * rows))
    for i, s in enumerate(S): sheet.alpha_composite(s, ((i % cols) * cw, (i // cols) * h + h - s.height))      # left-aligned: the bed's left edge on the cell's left
    p = os.path.join(OUT, '%s_%s.webp' % (hero, move)); sheet.save(p, quality=88, method=6)
    print('  ✓ %s %s — %d frames at %.0f fps, cell %dx%d, %d KB' % (hero, move, n, fps, cw, h, os.path.getsize(p) // 1024))
    return {'n': n, 'cw': cw, 'h': h, 'cols': cols, 'fps': round(fps, 2), 'loop': loop, 'bedh': 160}

J = {}
for hero in ('hero_m', 'hero_f'):
    if '--only' in sys.argv and hero != sys.argv[sys.argv.index('--only') + 1]: continue
    J[hero] = {}; cut_s = {}
    for move in ('bed_in', 'sleep', 'bed_out'):
        if REVERSE.get(hero, (None,))[0] == move: continue
        clip = os.path.join(A, 'requests', 'B', hero, move + '_f', 'clip.mp4')
        if not os.path.isfile(clip): print('  · no clip yet:', hero, move); continue
        S, fps = cut(clip, move == 'sleep')
        if not S: print('  ✗ %s %s: nothing left after keying' % (hero, move)); continue
        cut_s[move] = (S, fps); J[hero][move] = write(hero, move, S, fps, move == 'sleep')
    if hero in REVERSE:
        mk, src = REVERSE[hero]
        if src in cut_s: S, fps = cut_s[src]; J[hero][mk] = write(hero, mk, S[::-1], fps, False); J[hero][mk]['reversed'] = src
J['bed'] = BED      # the painted bed the clips were made with (27zzzzZA plays them only over that bed)
json.dump(J, open(os.path.join(OUT, 'bed.json'), 'w'), indent=1); print('bed.json:', {h: sorted(v) for h, v in J.items()})
