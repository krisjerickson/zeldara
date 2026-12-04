"""Round 155 — the more-frames pilot, second half: a service's short video (or sprite sheet) → game frames.
 · Gemini videos (sprites/frames_pilot/out/<id>_<move>_gemini.mp4): the flat green is keyed out (soft edge, green spill taken off), N frames are
   taken evenly from the smoothest-looping stretch (the two frames most alike, at least 1 s apart, start and end the loop), each frame is
   trimmed to the character and every frame is placed on one shared box, the feet on one line, at the game's size.
 · Ludo sheets (<id>_<move>_ludo.webp + .json): cut by the grid it reports.
Writes sprites/frames_pilot/strips/<id>_<move>_<service>.webp (frames left to right) and a contact sheet for the Lab.
    python3 tools/sprites/frames_from_video.py [N=12]"""
import os, sys, json, glob, numpy as np, cv2
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); D = os.path.join(R, 'sprites', 'frames_pilot'); OUT = os.path.join(D, 'strips'); os.makedirs(OUT, exist_ok=True)
NARG = sys.argv[1] if len(sys.argv) > 1 else 'auto'      # 'auto': one frame every 2 of the video (12 a second), 8–24
KEYS = {'green': (0, 177, 64), 'magenta': (230, 0, 190), 'blue': (0, 70, 230)}
try: KEYOF = json.load(open(os.path.join(D, 'in', 'keys.json')))
except Exception: KEYOF = {}
def key(rgb, kname=None):
    f = rgb.astype(np.float32)
    bgc0 = np.median(np.concatenate([f[:8].reshape(-1, 3), f[-8:].reshape(-1, 3)]), axis=0)      # the screen colour as the video drew it decides how to key
    if bgc0[1] > bgc0[0] + 60 and bgc0[1] > bgc0[2] + 60:
        r, g, b = f[..., 0], f[..., 1], f[..., 2]; gness = g - np.maximum(r, b)      # how much greener than its other channels
        a = np.clip(1 - (gness - 25) / 60, 0, 1); spill = np.clip(gness, 0, None) * (a < 1); f[..., 1] -= spill * 0.8
    else:
        bgc = np.median(np.concatenate([f[:8].reshape(-1, 3), f[-8:].reshape(-1, 3)]), axis=0)      # the screen colour as the video really drew it
        dist = np.linalg.norm(f - bgc, axis=2); a = np.clip((dist - 40) / 70, 0, 1)
    return np.dstack([np.clip(f, 0, 255), a * 255]).astype(np.uint8)
def place(frames, H=128):
    A = np.zeros(frames[0].shape[:2], bool)
    for f in frames: A |= f[..., 3] > 40
    ys, xs = np.nonzero(A); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    k = H / (y1 - y0); out = []
    for f in frames: out.append(Image.fromarray(f[y0:y1, x0:x1]).resize((max(1, round((x1 - x0) * k)), H), Image.LANCZOS))
    return out
for p in sorted(glob.glob(os.path.join(D, 'out', '*_gemini.mp4'))):
    cap = cv2.VideoCapture(p); F = []
    while True:
        ok, fr = cap.read()
        if not ok: break
        F.append(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB))
    if len(F) < 24: print('too short', p); continue
    small = [cv2.resize(f, (64, 36)).astype(np.float32) for f in F]; fps = 24; best = (1e9, 0, len(F) - 1)
    for i in range(0, len(F) - fps):
        for j in range(i + fps, len(F)):
            d = np.abs(small[i] - small[j]).mean()
            if d < best[0]: best = (d, i, j)
    _, i0, i1 = best; N = int(NARG) if NARG != 'auto' else int(min(24, max(8, round((i1 - i0) / 2)))); idx = np.linspace(i0, i1, N, endpoint=False).round().astype(int)
    cid = os.path.basename(p).split('_idle')[0].split('_walk')[0]; strip = place([key(F[i]) for i in idx]); W = sum(s.width for s in strip); S = Image.new('RGBA', (max(s.width for s in strip) * N, 128))
    cw = max(s.width for s in strip)
    for n, s in enumerate(strip): S.alpha_composite(s, (n * cw + (cw - s.width) // 2, 0))
    S.save(os.path.join(OUT, os.path.basename(p).replace('.mp4', '.webp'))); json.dump({'n': N, 'cw': cw, 'h': 128}, open(os.path.join(OUT, os.path.basename(p).replace('.mp4', '.json')), 'w')); print('gemini', os.path.basename(p), 'loop', i0, '→', i1, 'of', len(F), 'diff %.1f' % best[0], N, 'frames')
for p in sorted(glob.glob(os.path.join(D, 'out', '*_ludo.webp'))):
    j = json.load(open(p.replace('.webp', '.json'))); im = np.asarray(Image.open(p).convert('RGBA')); cols, rows, n = j.get('num_cols') or 4, j.get('num_rows') or 4, j.get('num_frames') or 16
    h, w = im.shape[0] // rows, im.shape[1] // cols; frames = [im[(i // cols) * h:(i // cols + 1) * h, (i % cols) * w:(i % cols + 1) * w] for i in range(n)]
    strip = place(frames); cw = max(s.width for s in strip); S = Image.new('RGBA', (cw * len(strip), 128))
    for k, s in enumerate(strip): S.alpha_composite(s, (k * cw + (cw - s.width) // 2, 0))
    S.save(os.path.join(OUT, os.path.basename(p))); print('ludo', os.path.basename(p), n, 'frames')
