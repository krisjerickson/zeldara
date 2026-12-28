#!/usr/bin/env python3
"""Dec 28 — the flyers held steady (Kris: "some of the animations of the birds make them oscillate up and down awkwardly. we need to fix
for smoother motion"). Each strip (a creature's loop, crit_<who>.webp, and its moves, crit_<who>_<move>.webp) was cut with one crop
for the whole clip, so where Gemini let the bird bob up and down inside its camera, the bird bobbed in the game too, on top of the
game's own flight path. Here every frame is moved so the creature's BODY (its solid middle: the wings, thin and flapping, are worn
away first) stays on one spot; the game's path alone moves it. The bats (a swarm) are left as they are.
    python3 tools/critters/crit1228_steady.py            (rewrites assets/critters/*.webp and crit.json in place; --dry to measure only)"""
import os, sys, json, numpy as np
from PIL import Image, ImageFilter
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); D = os.path.join(R, 'assets', 'critters')
SKIP = ('bats',); DRY = '--dry' in sys.argv

def body(a):
    """the centre of the creature's solid body in one frame (alpha array 0-255)"""
    m = Image.fromarray(((a > 120) * 255).astype(np.uint8))
    for r in (7, 5, 3, 0):
        e = np.array(m.filter(ImageFilter.MinFilter(r))) if r else np.array(m)
        ys, xs = np.nonzero(e > 0)
        if len(xs) > 12: return xs.mean(), ys.mean()
    ys, xs = np.nonzero(a > 40)
    return (xs.mean(), ys.mean()) if len(xs) else None

def steady(path, info):
    im = Image.open(path).convert('RGBA'); fw, fh, n = info['fw'], info['fh'], info['n']; cols = max(1, im.width // fw)
    F = [im.crop(((i % cols) * fw, (i // cols) * fh, (i % cols) * fw + fw, (i // cols) * fh + fh)) for i in range(n)]
    C = [body(np.array(f)[..., 3]) for f in F]
    ok = [c for c in C if c];
    if not ok: return None
    tx, ty = float(np.median([c[0] for c in ok])), float(np.median([c[1] for c in ok]))
    off = [(round(tx - c[0]), round(ty - c[1])) if c else (0, 0) for c in C]
    span = max(abs(o[1]) for o in off), max(abs(o[0]) for o in off)
    if DRY: return {'dy': span[0], 'dx': span[1]}
    px, py = max(abs(o[0]) for o in off), max(abs(o[1]) for o in off); nw, nh = fw + 2 * px, fh + 2 * py
    cols2 = max(1, min(n, 4096 // nw)); rows2 = -(-n // cols2); out = Image.new('RGBA', (nw * cols2, nh * rows2))
    for i, f in enumerate(F): out.alpha_composite(f, ((i % cols2) * nw + px + off[i][0], (i // cols2) * nh + py + off[i][1]))
    out.save(path, quality=86, method=4)
    info.update({'fw': nw, 'fh': nh, 'ax': round((tx + px) / nw, 3), 'ay': round((ty + py) / nh, 3), 'steady': 1})
    return {'dy': span[0], 'dx': span[1]}

if __name__ == '__main__':
    p = os.path.join(D, 'crit.json'); J = json.load(open(p))
    for who, E in J.items():
        if who in SKIP: continue
        L = [('', E)] + [(mv, M) for mv, M in (E.get('moves') or {}).items()]
        for mv, info in L:
            if info.get('steady'): print('  =', who, mv or 'loop', '(already)'); continue
            f = os.path.join(D, 'crit_%s%s.webp' % (who, '_' + mv if mv else ''))
            if not os.path.exists(f): continue
            r = steady(f, info); print('  %s %s: the body moved up to %s px up/down, %s px across%s' % (who, mv or 'loop', r and r['dy'], r and r['dx'], '' if DRY else ' — held'))
    if not DRY: json.dump(J, open(p, 'w'), indent=1)

# ── Dec 28, second pass (Kris: "there's part of the animation for the dragonfly that it gets much larger"): a move was scaled by its first
#    frame's width, and a banked or darting first pose is narrower, so the whole move came out bigger. Each move is now sized so the
#    creature's median painted area matches its loop's.   python3 tools/critters/crit1228_steady.py --size
def area(path, info):
    im = Image.open(path).convert('RGBA'); fw, fh, n = info['fw'], info['fh'], info['n']; cols = max(1, im.width // fw); A = []
    for i in range(n):
        a = np.array(im.crop(((i % cols) * fw, (i // cols) * fh, (i % cols) * fw + fw, (i // cols) * fh + fh)))[..., 3]; A.append(int((a > 120).sum()))
    return float(np.median(A)) if A else 0.0
if __name__ == '__main__' and '--size' in sys.argv:
    p = os.path.join(D, 'crit.json'); J = json.load(open(p))
    for who, E in J.items():
        if who in SKIP: continue
        base = area(os.path.join(D, 'crit_%s.webp' % who), E)
        for mv, info in (E.get('moves') or {}).items():
            f = os.path.join(D, 'crit_%s_%s.webp' % (who, mv)); a = area(f, info); k = (base / a) ** 0.5 if a else 1
            if info.get('sized') or abs(k - 1) < 0.08: print('  = %s %s x%.2f' % (who, mv, k)); continue
            im = Image.open(f).convert('RGBA'); nw, nh = max(1, round(info['fw'] * k)), max(1, round(info['fh'] * k)); cols = max(1, im.width // info['fw']); n = info['n']
            cols2 = max(1, min(n, 4096 // nw)); rows2 = -(-n // cols2); out = Image.new('RGBA', (nw * cols2, nh * rows2))
            for i in range(n):
                fr = im.crop(((i % cols) * info['fw'], (i // cols) * info['fh'], (i % cols) * info['fw'] + info['fw'], (i // cols) * info['fh'] + info['fh'])).resize((nw, nh), Image.LANCZOS)
                out.alpha_composite(fr, ((i % cols2) * nw, (i // cols2) * nh))
            if not DRY: out.save(f, quality=86, method=4); info.update({'fw': nw, 'fh': nh, 'sized': round(k, 3)})
            print('  %s %s: x%.2f%s' % (who, mv, k, '' if DRY else ' — resized'))
    if not DRY: json.dump(J, open(p, 'w'), indent=1)

# ── third pass: a frame that grows (the dragonfly's dart came toward the camera: 2.3× its size) is brought back to the strip's own size
#    python3 tools/critters/crit1228_steady.py --frames
if __name__ == '__main__' and '--frames' in sys.argv:
    p = os.path.join(D, 'crit.json'); J = json.load(open(p))
    for who, E in J.items():
        if who in SKIP: continue
        for mv, info in [('', E)] + list((E.get('moves') or {}).items()):
            f = os.path.join(D, 'crit_%s%s.webp' % (who, '_' + mv if mv else '')); im = Image.open(f).convert('RGBA'); fw, fh, n = info['fw'], info['fh'], info['n']; cols = max(1, im.width // fw)
            F = [im.crop(((i % cols) * fw, (i // cols) * fh, (i % cols) * fw + fw, (i // cols) * fh + fh)) for i in range(n)]
            A = [int((np.array(x)[..., 3] > 120).sum()) for x in F]; m = float(np.median(A)); ch = 0
            for i, x in enumerate(F):
                if not m or A[i] <= m * 1.15: continue
                k = (m / A[i]) ** 0.5; c = body(np.array(x)[..., 3]) or (fw / 2, fh / 2); s = x.resize((max(1, round(fw * k)), max(1, round(fh * k))), Image.LANCZOS)
                y = Image.new('RGBA', (fw, fh)); y.alpha_composite(s, (round(c[0] - c[0] * k), round(c[1] - c[1] * k))); F[i] = y; ch += 1
            if not ch: continue
            for i, x in enumerate(F): im.paste(x, ((i % cols) * fw, (i // cols) * fh))
            if not DRY: im.save(f, quality=86, method=4)
            print('  %s %s: %d frames brought back to size' % (who, mv or 'loop', ch))
