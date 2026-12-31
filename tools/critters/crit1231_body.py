"""Dec 31 (Kris, Lab chk_fly: "the movement needs to center around the body of the flyer, with the wings moving around that centered body,
with that body able to move around in space … work on fixing for the butterfly and crow"). The Dec 28 steadying (crit1228_steady.py) held
each frame's centre of mass still — but a flapping bird's mass moves with its wings, so to hold that still the BODY had to bob up and down
against them (the crow's body travelled 17 px each wingbeat). This holds the body itself still instead: in every frame it finds the body's
line (the few columns down the middle, head to tail, where the wings mirror about) and its middle, smooths that over a few frames, and moves
the frame so the body's middle sits on one spot; the frames grow a margin so no wingtip is cut. The pivot (ax, ay) is the body's middle, so
the game turns the flyer about its body.   python3 tools/critters/crit1231_body.py   (works on every flyer strip in assets/critters)"""
import os, json, numpy as np
from PIL import Image
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'critters')
def split(im, fw, fh, n): cols = im.shape[1] // fw; return [im[(i // cols) * fh:(i // cols + 1) * fh, (i % cols) * fw:(i % cols + 1) * fw] for i in range(n)]
def body(a):
    m = a[..., 3] > 60; fh, fw = m.shape
    if m.sum() < 20: return None
    prof = m.sum(axis=0).astype(np.float32); xs = np.nonzero(prof)[0]; best = None
    for x0 in range(xs.min() + 2, xs.max() - 1):
        w = min(x0 - xs.min(), xs.max() - x0)
        if w < 3: continue
        L = prof[x0 - w:x0][::-1]; R = prof[x0 + 1:x0 + 1 + w]; d = np.abs(L - R).sum() / max(1, (L + R).sum())
        if best is None or d < best[0]: best = (d, x0)
    cx = best[1] if best else float(np.average(np.arange(fw), weights=prof))
    band = m[:, max(0, int(cx) - 2):int(cx) + 3].any(axis=1); ys = np.nonzero(band)[0]
    if not len(ys): return None
    runs, s = [], ys[0]
    for i in range(1, len(ys)):
        if ys[i] != ys[i - 1] + 1: runs.append((s, ys[i - 1])); s = ys[i]
    runs.append((s, ys[-1])); r = max(runs, key=lambda t: t[1] - t[0])
    return [cx + 0.5, (r[0] + r[1]) / 2 + 0.5]
def steady(path, M, loop):
    im = np.array(Image.open(path).convert('RGBA')); fw, fh, n = M['fw'], M['fh'], M['n']; F = split(im, fw, fh, n)
    B = np.array([body(f) or [np.nan, np.nan] for f in F], np.float32); S = []
    for i in range(n):
        idx = [(i + k) % n if loop else min(n - 1, max(0, i + k)) for k in range(-2, 3)]; S.append(np.nanmedian(B[idx], axis=0))
    S = np.array(S); tx, ty = np.nanmedian(S[:, 0]), np.nanmedian(S[:, 1]); dx = np.clip(tx - S[:, 0], -fw * .25, fw * .25); dy = np.clip(ty - S[:, 1], -fh * .25, fh * .25)
    dx = np.nan_to_num(dx).round().astype(int); dy = np.nan_to_num(dy).round().astype(int); px, py = int(np.abs(dx).max()), int(np.abs(dy).max())
    W, H = fw + 2 * px, fh + 2 * py; cols = max(1, 4096 // W); rows = -(-n // cols); out = np.zeros((rows * H, cols * W, 4), np.uint8)
    for i, f in enumerate(F):
        x, y = (i % cols) * W + px + dx[i], (i // cols) * H + py + dy[i]; out[y:y + fh, x:x + fw] = f
    Image.fromarray(out).save(path, 'WEBP', quality=88, alpha_quality=100, method=4)
    M['fw'], M['fh'] = W, H; M['ax'], M['ay'] = round(float((tx + px) / W), 4), round(float((ty + py) / H), 4); M['body'] = 1; M.pop('bc', None)
    return float(np.nanmax(S[:, 1]) - np.nanmin(S[:, 1])), px, py
j = json.load(open(os.path.join(P, 'crit.json')))
for who in ('butterfly', 'crow', 'dragonfly', 'gull'):
    V = j[who]
    if V.get('body'): print(who, 'already held by the body'); continue
    r = steady(os.path.join(P, 'crit_%s.webp' % who), V, True); print('%-9s loop  body travelled %.1f px, margin %d,%d' % ((who,) + r))
    for mv, M in (V.get('moves') or {}).items():
        r = steady(os.path.join(P, 'crit_%s_%s.webp' % (who, mv)), M, False); print('          %-6s body travelled %.1f px, margin %d,%d' % ((mv,) + r))
json.dump(j, open(os.path.join(P, 'crit.json'), 'w'), separators=(',', ':'))
