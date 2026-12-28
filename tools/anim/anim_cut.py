#!/usr/bin/env python3
"""Round 175 — the animated heroes and bosses: each Gemini clip (sprites/anim/requests/<wave>/<char>/<move>_<facing>/clip.mp4) → frames for the game.
The key color is taken out (soft edge, spill removed — the round-155 cutter's way), then
  · a looping move (idle, walk, run, move, float, block …): the smoothest loop — the two frames most alike at least 1 s apart — 8 to 16 frames;
  · a one-shot move (a blow, a cast, a roll, hurt, death …): from the first frame that moves to the last, 10 to 16 frames;
every frame trimmed to the character and placed on one shared box, the feet on one line; the hero 160 px tall in every move (scaled from the clip's first frame — round 177), effects may make the strip taller.
Writes sprites/anim/strips/<char>/<move>_<facing>.webp (frames left to right) + .json {n, cw, h, loop}, and a contact sheet per wave
sprites/anim/strips/_<wave>.webp for the Lab. A strip newer than its clip is kept.
    python3 tools/anim/anim_cut.py [--wave H] [--char hero_m]"""
import os, sys, json, glob
import numpy as np
from PIL import Image
try: import cv2
except ImportError: print('(Not cut here: this Python has no OpenCV. That is fine - Claude cuts them. To cut them yourself: pip install opencv-python)'); sys.exit(0)
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); A = os.path.join(R, 'sprites', 'anim'); OUT = os.path.join(A, 'strips')
arg = lambda k: sys.argv[sys.argv.index('--' + k) + 1] if '--' + k in sys.argv and sys.argv.index('--' + k) + 1 < len(sys.argv) else None
WAVE, CHAR, BODY = arg('wave'), arg('char'), int(arg('body') or 0); H = 160      # Dec 27: the heroes 160 px tall, the bosses 320 (they stand 2-4x the hero, 25% closer in the arena); --body N for all
P = {q['id']: q for q in json.load(open(os.path.join(A, 'plan.json')))['requests']}

def key(rgb):
    f = rgb.astype(np.float32); bg = np.median(np.concatenate([f[:8].reshape(-1, 3), f[-8:].reshape(-1, 3)]), axis=0)
    if bg[1] > bg[0] + 60 and bg[1] > bg[2] + 60:
        g = f[..., 1] - np.maximum(f[..., 0], f[..., 2]); a = np.clip(1 - (g - 25) / 60, 0, 1); f[..., 1] -= np.clip(g, 0, None) * (a < 1) * 0.8
    else:
        a = np.clip((np.linalg.norm(f - bg, axis=2) - 40) / 70, 0, 1)
    return np.dstack([np.clip(f, 0, 255), a * 255]).astype(np.uint8)

def place(frames, ref=None):
    # Round 177: the scale comes from the clip's first frame (the hero standing, as in start.jpg), so the hero is the same size in every move;
    # a spell's light or a swing's arc may reach past him (the strip is then taller than H, the feet still on the bottom line).
    M = np.zeros(frames[0].shape[:2], bool)
    for f in frames: M |= f[..., 3] > 40
    ys, xs = np.nonzero(M)
    if not len(xs): return []
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    rh = 0
    if ref is not None:
        ry = np.nonzero((ref[..., 3] > 40).any(axis=1))[0]
        if len(ry): rh = ry.max() + 1 - ry.min()
    k = H / rh if rh > 40 else H / (y1 - y0)
    return [Image.fromarray(f[y0:y1, x0:x1]).resize((max(1, round((x1 - x0) * k)), max(1, round((y1 - y0) * k))), Image.LANCZOS) for f in frames]

def cut(clip, q):
    cap = cv2.VideoCapture(clip); F = []
    while True:
        ok, fr = cap.read()
        if not ok: break
        F.append(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB))
    if len(F) < 24: return None, 'too short'
    sm = [cv2.resize(f, (64, 36)).astype(np.float32) for f in F]; fps = 24
    if q.get('loop'):
        best = (1e9, 0, len(F) - 1)
        L0 = min(len(F) - 2, int(fps * 1.5))      # Dec 27 (Kris: cut "considering the full arc of their animation"): a loop at least 1.5 s long
        for i in range(0, len(F) - L0):
            for j in range(i + L0, len(F)):
                d = np.abs(sm[i] - sm[j]).mean()
                if d < best[0]: best = (d, i, j)
        _, i0, i1 = best; N = int(min(16, max(8, round((i1 - i0) / 3)))); idx = np.linspace(i0, i1, N, endpoint=False).round().astype(int)
    else:
        i0, i1 = 0, len(F) - 1      # Dec 27: a one-shot move whole, first frame to last — the full arc, never a trimmed middle
        N = 20; idx = np.linspace(i0, i1, N).round().astype(int)
    if q.get('reverse'): idx = idx[::-1]      # Dec 27 (wave A): asked as a dissolve, played as the boss gathering out of the light
    S = place([key(F[i]) for i in idx], key(F[0]))
    if not S: return None, 'nothing left after keying'
    cw = max(s.width for s in S); sh = max(s.height for s in S); body = H
    if cw > 4096 or sh > 4096:      # a move wider than a phone's largest picture even alone: a little smaller
        k = 4096 / max(cw, sh); S = [s.resize((max(1, int(s.width * k)), max(1, int(s.height * k))), Image.LANCZOS) for s in S]; cw = max(s.width for s in S); sh = max(s.height for s in S); body = int(H * k)
    cols = max(1, min(len(S), 4096 // cw)); rows = -(-len(S) // cols)      # Dec 27: the frames in rows, left to right, top to bottom — never wider than 4096 px
    strip = Image.new('RGBA', (cw * cols, sh * rows))
    for n, s in enumerate(S): strip.alpha_composite(s, ((n % cols) * cw + (cw - s.width) // 2, (n // cols) * sh + sh - s.height))
    return strip, {'n': len(S), 'cw': cw, 'h': sh, 'cols': cols, 'body': body, 'loop': bool(q.get('loop')), 'from': int(idx[0]), 'to': int(idx[-1]), 'of': len(F)}

done = {}
for clip in sorted(glob.glob(os.path.join(A, 'requests', '*', '*', '*', 'clip.mp4'))):
    rel = os.path.relpath(os.path.dirname(clip), os.path.join(A, 'requests')).replace('\\', '/'); w, c, mf = rel.split('/')
    if (WAVE and w != WAVE) or (CHAR and c != CHAR): continue
    q = P.get(rel, {'loop': mf.split('_')[0] in ('idle', 'walk', 'run', 'move', 'float', 'block')})
    od = os.path.join(OUT, c); os.makedirs(od, exist_ok=True); dst = os.path.join(od, mf + '.webp')
    oj = json.load(open(dst[:-5] + '.json')) if os.path.isfile(dst[:-5] + '.json') else {}
    if os.path.isfile(dst) and oj.get('cols') and os.path.getmtime(dst) >= os.path.getmtime(clip): done.setdefault(w, []).append(dst); continue      # cut the Dec 27 way already
    H = BODY or (160 if c.startswith('hero_') else 320)
    s, info = cut(clip, q)
    if s is None: print('  ✗ %s: %s' % (rel, info)); continue
    s.save(dst, quality=90); json.dump(info, open(dst[:-5] + '.json', 'w')); done.setdefault(w, []).append(dst)
    print('  ✓ %s — %d frames (%s)' % (rel, info['n'], 'loop' if info['loop'] else 'one-shot'))
for w, L in done.items():      # a contact sheet per wave: each move's frames on a row, at half size
    rows = [Image.open(p) for p in L[:120]]; rows = [r.resize((max(1, r.width // 2), r.height // 2)) for r in rows]
    if not rows: continue
    sheet = Image.new('RGBA', (min(4000, max(r.width for r in rows)), sum(r.height + 4 for r in rows)), (20, 24, 34, 255)); y = 0
    for r in rows: sheet.alpha_composite(r.crop((0, 0, min(r.width, sheet.width), r.height)), (0, y)); y += r.height + 4
    sheet.save(os.path.join(OUT, '_' + w + '.webp'), quality=85); print('contact sheet: sprites/anim/strips/_%s.webp (%d moves)' % (w, len(L)))
