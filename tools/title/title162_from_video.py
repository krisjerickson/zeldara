#!/usr/bin/env python3
"""Round 162 — the title's Gemini clips → the title's frames.
For each clip in sprites/frames_pilot/out/title/<clip>_gemini.mp4 (made by tools/title/title_gemini.ps1):
 · the key colour is taken out (soft edge, the colour's spill taken off the fur);
 · 12 frames a second are kept;
 · each frame is held to the first one (the start picture): the same place (a shift found by overlap, for the animals) — so the creature
   never slides or swims;
 · it is scaled and placed onto the SAME cell as the painted strips (assets/title/t155: the animal's cw × ch, its feet on `foot`, centred on `fx`),
   so the title draws the video frames exactly where the paintings were;
 · the last 4 frames are faded into the first, so every clip ends back in the resting pose (the clips are asked to, this makes sure).
Writes assets/title/t155/<animal>_v<move>.webp and adds {"vids": {move: frames}} to beasts.json (the bird: bird1v.webp, "bird1v").
    python3 tools/title/title162_from_video.py [folder with the clips]"""
import os, sys, json, glob, numpy as np, cv2
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); T = os.path.join(R, 'assets', 'title', 't155')
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, 'sprites', 'frames_pilot', 'out', 'title')
CL = {c['id']: c for c in json.load(open(os.path.join(R, 'sprites', 'frames_pilot', 'in', 'title', 'title.json')))}
KEYS = {'green': (0, 177, 64), 'magenta': (230, 0, 190), 'blue': (0, 70, 230)}
M = json.load(open(os.path.join(T, 'beasts.json')))
FPS = 12; FADE = 4
def keyout(rgb, kn):
    f = rgb.astype(np.float32); edge = np.concatenate([f[:6].reshape(-1, 3), f[-6:].reshape(-1, 3), f[:, :6].reshape(-1, 3), f[:, -6:].reshape(-1, 3)])
    bg = np.median(edge, axis=0)      # the key colour as the video really drew it
    d = np.linalg.norm(f - bg, axis=2); a = np.clip((d - 38) / 62, 0, 1)
    k = np.array(KEYS[kn], np.float32); kd = k / (np.linalg.norm(k) + 1e-6)
    spill = np.clip(((f - f.mean(-1, keepdims=True)) * kd).sum(-1), 0, None)[..., None] * kd * (1 - a[..., None]) * 0.9      # take the key's tint off soft edges
    f = np.clip(f - spill, 0, 255)
    return np.dstack([f, a * 255]).astype(np.uint8)
def body(fr): m = fr[..., 3] > 90; return m
def shift(ref, fr, lim=24):
    ra = cv2.resize(body(ref).astype(np.float32), None, fx=0.5, fy=0.5); fa = cv2.resize(body(fr).astype(np.float32), None, fx=0.5, fy=0.5); best = (-1, 0, 0)
    for dy in range(-lim // 2, lim // 2 + 1):
        for dx in range(-lim // 2, lim // 2 + 1):
            m = np.roll(np.roll(fa, dy, 0), dx, 1); iou = (m * ra).sum() / max(1.0, ((m + ra) > 0).sum())
            if iou > best[0]: best = (iou, dx * 2, dy * 2)
    return best[1], best[2]
def rest_cell(k):
    if k == 'bird': J = M['bird1']; return Image.open(os.path.join(T, 'bird1.webp')).convert('RGBA').crop((0, 0, J['cw'], J['ch'])), J
    J = M[k]; strip = '%s_g.webp' % k if J.get('g') else '%s_d.webp' % k; return Image.open(os.path.join(T, strip)).convert('RGBA').crop((0, 0, J['cw'], J['ch'])), J
done = 0
for p in sorted(glob.glob(os.path.join(SRC, '*_gemini.mp4'))):
    cid = os.path.basename(p)[:-len('_gemini.mp4')]; c = CL.get(cid)
    if not c: print('not in title.json:', cid); continue
    cap = cv2.VideoCapture(p); vfps = cap.get(cv2.CAP_PROP_FPS) or 24; F = []
    while True:
        ok, fr = cap.read()
        if not ok: break
        F.append(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB))
    if len(F) < 12: print('too short', cid); continue
    idx = np.arange(0, len(F), vfps / FPS).round().astype(int); idx = idx[idx < len(F)]
    K = [keyout(F[i], c['key']) for i in idx]
    if c['track']:
        K2 = [K[0]]
        for fr in K[1:]: dx, dy = shift(K[0], fr); K2.append(np.roll(np.roll(fr, dy, 0), dx, 1))
        K = K2
    # scale and place onto the painted cell: the body's area matched to the resting painting, its feet and centre on the painting's
    ref, J = rest_cell(c['who']); ra = np.asarray(ref); rm = ra[..., 3] > 90; ry, rx = np.nonzero(rm)
    m0 = body(K[0]); ys, xs = np.nonzero(m0); s = float(np.sqrt(rm.sum() / max(1, m0.sum())))
    fy, fx = ys.max(), xs[ys > ys.max() - 12].mean(); tfy, tfx = ry.max(), rx[ry > ry.max() - 12].mean()
    cw, ch = J['cw'], J['ch']; frames = []
    for fr in K:
        im = Image.fromarray(fr).resize((max(1, round(fr.shape[1] * s)), max(1, round(fr.shape[0] * s))), Image.LANCZOS)
        cv = Image.new('RGBA', (cw, ch)); ox, oy = int(round(tfx - fx * s)), int(round(tfy - fy * s))
        cv.paste(im, (ox, oy), im); frames.append(np.asarray(cv).astype(np.float32))
    n = len(frames)
    for j in range(FADE):      # the last frames fade into the first, so the clip ends in the resting pose
        t = (j + 1) / (FADE + 1); i = n - FADE + j; frames[i] = frames[i] * (1 - t) + frames[0] * t
    strip = Image.new('RGBA', (cw * n, ch))
    for i, fr in enumerate(frames): strip.paste(Image.fromarray(np.clip(fr, 0, 255).astype(np.uint8)), (i * cw, 0))
    if c['who'] == 'bird':
        strip.save(os.path.join(T, 'bird1v.webp'), quality=88); M['bird1v'] = {'cw': cw, 'ch': ch, 'n': n}
    else:
        strip.save(os.path.join(T, '%s_v%s.webp' % (c['who'], c['move'])), quality=88); M[c['who']].setdefault('vids', {})[c['move']] = n
    done += 1; print(cid, n, 'frames', 'scale %.3f' % s)
json.dump(M, open(os.path.join(T, 'beasts.json'), 'w'))
print(done, 'clips cut')
