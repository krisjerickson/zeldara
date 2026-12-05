"""Round 155 — the title's animals at one size and one place (Kris on take 3b: "the animals are still not moving").
The intake trims each painted frame and scales it to its own height, which loses the painter's sizes. This cuts the frames straight from the
painted sheets (sprites/incoming/sc_tl153_<animal>.png: a 4 × 4 grid — rows 1–2 the first movement a1…a8, rows 3–4 the second b1…b8), where
the animal was asked to stay the same size in the same place. A small shift (at most 12 px, no scaling) lines each frame's lower body up with
the resting frame, taking out the painter's drift. Every frame is cropped to one shared box, so the feet sit on the same line.
Writes assets/title/t155/<animal>_<a|b>.webp (8 frames in a row) and beasts.json (cell size, foot line, the resting frame).
Round 156: a third movement, when its sheet is in (sc_tl156_<animal>.png, a 4 × 2 grid c1…c8): scaled so its first frame's body is the
resting frame's height, its feet put on the same line under the same centre, then lined up like the others → <animal>_c.webp, and
beasts.json marks the animal "c": true (the game then plays it instead of its "glance").
    python3 tools/title/title155_beasts.py <folder with sc_tl153_*.png> assets/title/t155"""
import sys, os, json, numpy as np, cv2
from PIL import Image
SRC, OUT = sys.argv[1], sys.argv[2]
REST = {'hare': 'b1', 'fox': 'a8', 'owl': 'a1'}      # the frame each animal holds between movements
def settle(fr):
    # the painter's cyan/magenta outline fringe goes (the 3 px rim, where it is cyan or magenta), and the animal is dimmed a little and cooled
    # to sit in the night painting (×0.86, blue +4 %)
    a = fr[..., 3].astype(np.uint8); inner = cv2.erode((a > 40).astype(np.uint8), np.ones((7, 7), np.uint8)); rim = (a > 0) & (inner == 0)
    r, g, b = fr[..., 0].astype(int), fr[..., 1].astype(int), fr[..., 2].astype(int)
    fringe = rim & (((b > r + 25) & (g > r + 10)) | ((r > g + 40) & (b > g + 40)))
    out = fr.copy(); out[..., 3] = np.where(fringe, 0, a)
    out[..., :3] = np.clip(fr[..., :3] * np.array([0.84, 0.86, 0.9]), 0, 255).astype(np.uint8); return out
def cells(k):
    im = np.asarray(Image.open(os.path.join(SRC, 'sc_tl153_%s.png' % k)).convert('RGBA')); H, W = im.shape[:2]; ch, cw = H // 4, W // 4; F = {}
    for r in range(4):
        for c in range(4):
            i = r * 4 + c; F[('a' if i < 8 else 'b') + str(i % 8 + 1)] = settle(im[r * ch:(r + 1) * ch, c * cw:(c + 1) * cw])
    return F
def shift(ref, fr, lim=12):
    ra = (ref[..., 3] > 60).astype(np.float32); fa = (fr[..., 3] > 60).astype(np.float32); h = ra.shape[0]; y0 = int(h * 0.55)
    best = (-1, 0, 0)
    for dy in range(-lim, lim + 1, 2):
        for dx in range(-lim, lim + 1, 2):
            m = np.roll(np.roll(fa, dy, 0), dx, 1)[y0:]; r = ra[y0:]
            iou = (m * r).sum() / max(1.0, ((m + r) > 0).sum())
            if iou > best[0]: best = (iou, dx, dy)
    return best[1], best[2]
os.makedirs(OUT, exist_ok=True); meta = {}
for k in ('hare', 'fox', 'owl'):
    F = cells(k); ref = F[REST[k]]; S = {}
    for f, fr in F.items():
        dx, dy = (0, 0) if f == REST[k] else shift(ref, fr)
        S[f] = np.roll(np.roll(fr, dy, 0), dx, 1); print(k, f, 'shift', dx, dy)
    A = np.zeros(ref.shape[:2], bool)
    for fr in S.values(): A |= fr[..., 3] > 20
    ys, xs = np.nonzero(A); x0, x1, y0, y1 = max(0, xs.min() - 4), min(ref.shape[1], xs.max() + 5), max(0, ys.min() - 4), min(ref.shape[0], ys.max() + 3)
    # round 156: the third movement, scaled and placed onto the resting frame's cell
    cp = os.path.join(SRC, 'sc_tl156_%s.png' % k); hasc = os.path.exists(cp)
    if hasc:
        ci = np.asarray(Image.open(cp).convert('RGBA')); h2, w2 = ci.shape[:2]; c_h, c_w = h2 // 2, w2 // 4
        C = [settle(ci[r * c_h:(r + 1) * c_h, c * c_w:(c + 1) * c_w]) for r in range(2) for c in range(4)]
        def body(fr):
            yy, xx = np.nonzero(fr[..., 3] > 60); return yy.min(), yy.max(), xx[yy > yy.max() - 12].mean()
        r0, r1, rfx = body(ref)
        # which end of the movement is the resting pose, and which way it faces: the end frame (first or last, as painted or mirrored)
        # whose shape, scaled to the resting frame's height and stood on its feet, overlaps the resting frame best
        def fit(fr):
            q0, q1, qfx = body(fr); sc = (r1 - r0) / max(1, q1 - q0)
            im2 = Image.fromarray(np.ascontiguousarray(fr)); im2 = im2.resize((max(1, int(fr.shape[1] * sc)), max(1, int(fr.shape[0] * sc))), Image.LANCZOS)
            cv = Image.new('RGBA', (ref.shape[1], ref.shape[0])); cv.paste(im2, (int(round(rfx - qfx * sc)), int(round(r1 - q1 * sc))), im2)
            m = np.asarray(cv)[..., 3] > 60; r = ref[..., 3] > 60; return (m & r).sum() / max(1, (m | r).sum()), sc
        best = None
        for end in (0, 7):
            for flip in (False, True):
                fr = C[end][:, ::-1] if flip else C[end]; iou, sc_ = fit(fr)
                if best is None or iou > best[0]: best = (iou, end, flip, sc_)
        _, cend, cflip, sc = best; print(k, 'third movement: rests at c%d%s, overlap %.2f, scale %.2f' % (cend + 1, ' (mirrored)' if cflip else '', best[0], sc))
        if cflip: C = [fr[:, ::-1].copy() for fr in C]
        _, _, qfx = body(C[cend]); q0, q1 = body(C[cend])[:2]
        for i, fr in enumerate(C):
            im2 = Image.fromarray(np.ascontiguousarray(fr)); im2 = im2.resize((max(1, int(fr.shape[1] * sc)), max(1, int(fr.shape[0] * sc))), Image.LANCZOS)
            cv = Image.new('RGBA', (ref.shape[1], ref.shape[0])); cv.paste(im2, (int(round(rfx - qfx * sc)), int(round(r1 - q1 * sc))), im2)
            a2 = np.asarray(cv).copy(); dx, dy = shift(ref, a2); S['c' + str(i + 1)] = np.roll(np.roll(a2, dy, 0), dx, 1); print(k, 'c%d' % (i + 1), 'scale %.2f shift' % sc, dx, dy)
    # round 159: three more movements (sc_tl157_<animal>.png: 8 × 3, rows d, e, f). Each starts (frame 1) from a new resting pose looking away
    # from the viewer (Kris: "should also not look straight at you as the default"). Each row is scaled to the resting frame's body height and
    # stood on its feet; mirrored if the mirror image overlaps the resting frame better. d1 becomes the pose held between movements.
    dp = os.path.join(SRC, 'sc_tl157_%s.png' % k); hasd = os.path.exists(dp)
    if hasd:
        di = np.asarray(Image.open(dp).convert('RGBA')); h3, w3 = di.shape[:2]; d_h, d_w = h3 // 3, w3 // 8
        def body2(fr):
            yy, xx = np.nonzero(fr[..., 3] > 60); return yy.min(), yy.max(), xx[yy > yy.max() - 12].mean()
        r0, r1, rfx = body2(ref)
        def place(fr, sc):
            q0, q1, qfx = body2(fr); im2 = Image.fromarray(np.ascontiguousarray(fr)); im2 = im2.resize((max(1, int(fr.shape[1] * sc)), max(1, int(fr.shape[0] * sc))), Image.LANCZOS)
            cv = Image.new('RGBA', (ref.shape[1], ref.shape[0])); cv.paste(im2, (int(round(rfx - qfx * sc)), int(round(r1 - q1 * sc))), im2); return np.asarray(cv).copy()
        for ri, m in enumerate('def'):
            R = [settle(di[ri * d_h:(ri + 1) * d_h, c * d_w:(c + 1) * d_w]) for c in range(8)]
            # scale by the body's area (sqrt of the painted pixels), steadier than its height when an ear or a tail pokes up
            sc = float(np.sqrt((ref[..., 3] > 60).sum() / max(1, np.median([(fr[..., 3] > 60).sum() for fr in R]))))
            best = None
            for flip in (False, True):
                fr = R[0][:, ::-1] if flip else R[0]; a2 = place(fr, sc); mm = a2[..., 3] > 60; rr = ref[..., 3] > 60; iou = (mm & rr).sum() / max(1, (mm | rr).sum())
                if best is None or iou > best[0]: best = (iou, flip)
            if best[1]: R = [fr[:, ::-1].copy() for fr in R]
            # one shift for the whole row (from frame 1), so the movement itself is kept as painted
            a0 = place(R[0], sc); dx, dy = shift(ref, a0)
            for i, fr in enumerate(R): S[m + str(i + 1)] = np.roll(np.roll(place(fr, sc), dy, 0), dx, 1)
            print(k, m, 'scale %.2f%s overlap %.2f shift' % (sc, ' (mirrored)' if best[1] else '', best[0]), dx, dy)
    # round 160 (Kris: "the animals need to have an in-between pose, where you see both eyes, but they are not looking straight ahead … make that
    # the default"): sc_tl160_<animal>.png, 4 × 2 — g1 the in-between resting pose, g2…g8 a tiny idle (a slow blink, an ear or feather twitch).
    gp = os.path.join(SRC, 'sc_tl160_%s.png' % k); hasg = os.path.exists(gp) and hasd
    if hasg:
        gi = np.asarray(Image.open(gp).convert('RGBA')); h4, w4 = gi.shape[:2]; g_h, g_w = h4 // 2, w4 // 4
        R = [settle(gi[(c // 4) * g_h:(c // 4 + 1) * g_h, (c % 4) * g_w:(c % 4 + 1) * g_w]) for c in range(8)]
        sc = float(np.sqrt((ref[..., 3] > 60).sum() / max(1, np.median([(fr[..., 3] > 60).sum() for fr in R]))))
        a0 = place(R[0], sc); dx, dy = shift(ref, a0)
        for i, fr in enumerate(R): S['g' + str(i + 1)] = np.roll(np.roll(place(fr, sc), dy, 0), dx, 1)
        print(k, 'g scale %.2f shift' % sc, dx, dy)
    # the bounds again, now over every movement, so nothing is clipped
    A = np.zeros(ref.shape[:2], bool)
    for fr in S.values(): A |= fr[..., 3] > 20
    ys, xs = np.nonzero(A); x0, x1, y0, y1 = max(0, xs.min() - 4), min(ref.shape[1], xs.max() + 5), max(0, ys.min() - 4), min(ref.shape[0], ys.max() + 3)
    rs = S[REST[k]][..., 3] > 60; ry, rx = np.nonzero(rs)
    CW, CH = x1 - x0, y1 - y0
    for m in ('abc' if hasc else 'ab') + ('def' if hasd else '') + ('g' if hasg else ''):
        strip = Image.new('RGBA', (CW * 8, CH))
        for i in range(1, 9): strip.paste(Image.fromarray(np.ascontiguousarray(S[m + str(i)][y0:y1, x0:x1])), ((i - 1) * CW, 0))
        strip.save(os.path.join(OUT, '%s_%s.webp' % (k, m)), quality=90)
    # the resting frame's own body: its height and the centre of its feet (the game sizes and places the animal by these)
    foot = int(ry.max() - y0); top = int(ry.min() - y0); fx = float(rx[ry > ry.max() - 12].mean() - x0)
    meta[k] = {'cw': int(CW), 'ch': int(CH), 'foot': foot, 'top': top, 'fx': round(fx, 1), 'rest': REST[k], 'c': hasc}
    if hasc: meta[k]['cs'] = cend + 1      # the third movement starts (rests) at this frame
    if hasd: meta[k]['def'] = True; meta[k]['rest2'] = 'd1'
    if hasg: meta[k]['g'] = True; meta[k]['rest2'] = 'g1'      # round 160: the in-between pose rests      # round 159: three more movements; d1 (looking away) is held between them
# the birds: one 12-frame flight loop on a 4 × 3 sheet, the flock in the same place in every cell
bp = os.path.join(SRC, 'sc_tl157_birds.png')      # round 159: the wingbeat redone (wings clearly up and down)
if not os.path.exists(bp): bp = os.path.join(SRC, 'sc_tl153_birds.png')
im = np.asarray(Image.open(bp).convert('RGBA')); H, W = im.shape[:2]; ch, cw = H // 3, W // 4
B = [im[r * ch:(r + 1) * ch, c * cw:(c + 1) * cw] for r in range(3) for c in range(4)]
A = np.zeros((ch, cw), bool)
for fr in B: A |= fr[..., 3] > 20
ys, xs = np.nonzero(A); x0, x1, y0, y1 = max(0, xs.min() - 3), min(cw, xs.max() + 4), max(0, ys.min() - 3), min(ch, ys.max() + 4)
strip = Image.new('RGBA', ((x1 - x0) * 12, y1 - y0))
for i, fr in enumerate(B): strip.paste(Image.fromarray(np.ascontiguousarray(fr[y0:y1, x0:x1])), (i * (x1 - x0), 0))
strip.save(os.path.join(OUT, 'birds.webp'), quality=90); meta['birds'] = {'cw': int(x1 - x0), 'ch': int(y1 - y0), 'n': 12}
# round 160: ONE bird, its wingbeat in 12 frames with the down-stroke clear (sc_tl159_bird, 4 × 3); the game makes the flock from it, each bird
# out of step (Kris: "the birds go too fast across the screen, and don't flap their wings enough"). The painter's soft haze (alpha < 48) goes.
bp1 = os.path.join(SRC, 'sc_tl159_bird.png')
if os.path.exists(bp1):
    im = np.asarray(Image.open(bp1).convert('RGBA')).copy(); im[..., 3] = np.where(im[..., 3] < 48, 0, im[..., 3]); H, W = im.shape[:2]; ch, cw = H // 3, W // 4
    def big(fr):      # only the bird itself: the largest piece (a wing-tip from the next row's cell goes)
        m = (fr[..., 3] > 20).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(m, np.ones((5, 5), np.uint8)))
        if n <= 2: return fr
        k = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA])); out = fr.copy(); out[..., 3] = np.where(lab == k, fr[..., 3], 0); return out
    B = [big(settle(im[r * ch:(r + 1) * ch, c * cw:(c + 1) * cw])) for r in range(3) for c in range(4)]
    A = np.zeros((ch, cw), bool)
    for fr in B: A |= fr[..., 3] > 20
    ys, xs = np.nonzero(A); x0, x1, y0, y1 = max(0, xs.min() - 3), min(cw, xs.max() + 4), max(0, ys.min() - 3), min(ch, ys.max() + 4)
    strip = Image.new('RGBA', ((x1 - x0) * 12, y1 - y0))
    for i, fr in enumerate(B): strip.paste(Image.fromarray(np.ascontiguousarray(fr[y0:y1, x0:x1])), (i * (x1 - x0), 0))
    strip.save(os.path.join(OUT, 'bird1.webp'), quality=90); meta['bird1'] = {'cw': int(x1 - x0), 'ch': int(y1 - y0), 'n': 12}
json.dump(meta, open(os.path.join(OUT, 'beasts.json'), 'w'))
print(meta)
