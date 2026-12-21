#!/usr/bin/env python3
"""Round 176c (Kris on the round-175 bone rig: "we need to break down as the individual component parts, like in the new proposal, as different
part of the character are moving then they shouldn't right now"): the hero rigged from the 12 painted PARTS of each view (rg5_<m|f>_<view>_*,
round 175h) instead of one painting cut by guesswork — so only the part that should move moves.
Each part: its outline's long axis (principal axes of the painted pixels) gives its length and slant; the end higher in the picture is its joint
(the sleeve's or boot-top's opening), the other end its child's joint. Every limb is turned upright and scaled to the figure's proportions
(chibi: the head about a third of the height), then hung on the bone model:
   root → hips → torso → neck → head;  torso → shoulder → upper arm → elbow → lower arm (→ hand: sword or shield);  hips → thigh → knee → shin.
Moves, from angles alone (no new painting): idle (breathing), walk (legs swing, knees bend on the back swing, arms swing against the legs, a bob),
attack (wind-up, strike, follow-through, with the sword in the near hand), roll (tucked, one full turn), cheer.
Writes the frames and an mp4 of each move (the rig, and beside it the wire figure: bones teal, joints gold).
    python3 tools/rig176/rig_parts.py <folder with rg5_*.png> <out folder> [m|f] [side]"""
import os, sys, math, json, subprocess, numpy as np
from PIL import Image, ImageDraw
SRC, OUT = sys.argv[1], sys.argv[2]; WHO = sys.argv[3] if len(sys.argv) > 3 else 'm'; VIEW = sys.argv[4] if len(sys.argv) > 4 else 'side'
os.makedirs(OUT, exist_ok=True)
# the figure's proportions (px at the output size; the figure is about 300 tall)
LEN = {'head': 118, 'torso': 92, 'uarm': 46, 'larm': 50, 'thigh': 48, 'shin': 56, 'sword': 104, 'shield': 82}
OVL = 0.14      # how far into a part its joint sits (so a turn never shows a gap)
def load(k):
    im = Image.open(os.path.join(SRC, 'rg5_%s_%s_%s.png' % (WHO, VIEW, k))).convert('RGBA'); a = np.asarray(im)[..., 3] > 60
    ys, xs = np.nonzero(a); pts = np.stack([xs, ys], 1).astype(float); c = pts.mean(0); u, s, vt = np.linalg.svd(pts - c, full_matrices=False); ax = vt[0]
    pr = (pts - c) @ ax; e1, e2 = c + ax * pr.min(), c + ax * pr.max(); top, bot = (e1, e2) if e1[1] < e2[1] else (e2, e1)
    return {'im': im, 'c': c, 'top': top, 'bot': bot, 'len': float(np.linalg.norm(bot - top)), 'box': (xs.min(), ys.min(), xs.max(), ys.max())}
def upright(P, target, pivot_end='top'):
    """the part turned so its axis points straight down (top joint above), scaled so its axis is `target` long; returns the image and the
    two joints (pivot and child) in its own pixels"""
    top, bot = P['top'], P['bot']; d = bot - top; ang = math.degrees(math.atan2(d[0], d[1]))      # angle from straight down
    k = target / max(1.0, P['len']); im = P['im'].resize((max(1, round(P['im'].width * k)), max(1, round(P['im'].height * k))), Image.LANCZOS)
    cx, cy = im.width / 2, im.height / 2; im2 = im.rotate(-ang, resample=Image.BICUBIC, expand=True); cx2, cy2 = im2.width / 2, im2.height / 2
    def tr(p):
        x, y = p[0] * k - cx, p[1] * k - cy; r = math.radians(ang); return (x * math.cos(r) - y * math.sin(r) + cx2, x * math.sin(r) + y * math.cos(r) + cy2)
    t, b = tr(top), tr(bot); L = b[1] - t[1]
    return {'im': im2, 'j0': (t[0], t[1] + L * OVL), 'j1': (b[0], b[1] - L * OVL)}
parts = {k: load(k) for k in ['head', 'torso', 'uarm_n', 'larm_n', 'uarm_f', 'larm_f', 'thigh_n', 'shin_n', 'thigh_f', 'shin_f', 'sword', 'shield']}
U = {}
for k in ['uarm_n', 'larm_n', 'uarm_f', 'larm_f', 'thigh_n', 'shin_n', 'thigh_f', 'shin_f']: U[k] = upright(parts[k], LEN[k.split('_')[0]])
# the head and the torso keep their painted slant (they are drawn upright already); scaled by height
def keep(P, h):
    x0, y0, x1, y1 = P['box']; k = h / max(1, (y1 - y0)); im = P['im'].resize((max(1, round(P['im'].width * k)), max(1, round(P['im'].height * k))), Image.LANCZOS)
    return {'im': im, 'k': k, 'box': (x0 * k, y0 * k, x1 * k, y1 * k)}
H = keep(parts['head'], LEN['head']); T = keep(parts['torso'], LEN['torso'])
# sword and shield: the sword by its grip (a quarter of the way from the hilt end), the shield by its middle
SW = upright(parts['sword'], LEN['sword']); SH = keep(parts['shield'], LEN['shield'])
tb = T['box']; tw, th = tb[2] - tb[0], tb[3] - tb[1]
J = {'neck': (tb[0] + tw * 0.42, tb[1] + th * 0.12), 'sh_n': (tb[0] + tw * 0.5, tb[1] + th * 0.28), 'sh_f': (tb[0] + tw * 0.58, tb[1] + th * 0.26),
     'hip_n': (tb[0] + tw * 0.44, tb[1] + th * 0.86), 'hip_f': (tb[0] + tw * 0.58, tb[1] + th * 0.84)}
hb = H['box']; HNECK = (hb[0] + (hb[2] - hb[0]) * 0.52, hb[3] - (hb[3] - hb[1]) * 0.06)
W, HH = 360, 360
def paste_rot(cv, im, pivot_in_im, at, ang):
    """lay `im` so its point `pivot_in_im` sits at `at`, turned by ang degrees (positive = the part's lower end swings forward, i.e. left)"""
    big = Image.new('RGBA', (im.width * 2 + 4, im.height * 2 + 4), (0, 0, 0, 0)); ox, oy = big.width // 2 - pivot_in_im[0], big.height // 2 - pivot_in_im[1]
    big.alpha_composite(im, (int(round(ox)), int(round(oy)))); r = big.rotate(-ang, resample=Image.BICUBIC, center=(big.width / 2, big.height / 2))
    cv.alpha_composite(r, (int(round(at[0] - big.width / 2)), int(round(at[1] - big.height / 2))))
def child(at, j0, j1, ang):
    dx, dy = j1[0] - j0[0], j1[1] - j0[1]; r = math.radians(ang); return (at[0] + dx * math.cos(r) - dy * math.sin(r), at[1] + dx * math.sin(r) + dy * math.cos(r))
def pose(p):
    """p: angles in degrees (limb from straight down; + swings its lower end toward the facing side, left) and the root's place"""
    cv = Image.new('RGBA', (W, HH), (0, 0, 0, 0)); bones = []
    rx, ry = W / 2 + p.get('dx', 0), HH * 0.56 + p.get('dy', 0); tl = p.get('torso', 0)
    hipmid = ((J['hip_n'][0] + J['hip_f'][0]) / 2, (J['hip_n'][1] + J['hip_f'][1]) / 2)
    def tp(q): r = math.radians(tl); x, y = q[0] - hipmid[0], q[1] - hipmid[1]; return (rx + x * math.cos(r) - y * math.sin(r), ry + x * math.sin(r) + y * math.cos(r))
    def limb(u, l, at, a1, a2, front, hand=None):
        U1, L1 = U[u], U[l]; knee = child(at, U1['j0'], U1['j1'], a1); seq = [(U1, at, a1), (L1, knee, a1 + a2)]
        end = child(knee, L1['j0'], L1['j1'], a1 + a2); return seq, (at, knee, end)
    # far side first (behind), then torso, head, near side
    lf, LF = limb('thigh_f', 'shin_f', tp(J['hip_f']), p['th_f'], p['kn_f'], False)
    af, AF = limb('uarm_f', 'larm_f', tp(J['sh_f']), p['ua_f'] + tl, p['el_f'], False)
    ln, LN = limb('thigh_n', 'shin_n', tp(J['hip_n']), p['th_n'], p['kn_n'], True)
    an, AN = limb('uarm_n', 'larm_n', tp(J['sh_n']), p['ua_n'] + tl, p['el_n'], True)
    for P_, at, a in af: paste_rot(cv, P_['im'], P_['j0'], at, a)
    shc = AF[2]; paste_rot(cv, SH['im'], (SH['im'].width / 2, SH['im'].height / 2), (shc[0] + 4, shc[1] + 2), p.get('sh', 0) + tl)      # the shield on the far arm's hand
    for P_, at, a in lf: paste_rot(cv, P_['im'], P_['j0'], at, a)
    paste_rot(cv, T['im'], hipmid, (rx, ry), tl)
    for P_, at, a in ln: paste_rot(cv, P_['im'], P_['j0'], at, a)
    nk = tp(J['neck']); paste_rot(cv, H['im'], HNECK, (nk[0], nk[1] + 3), tl + p.get('head', 0))
    hand = AN[2]; g = SW['j0']; grip = (g[0], g[1] + (SW['j1'][1] - g[1]) * 0.18); paste_rot(cv, SW['im'], grip, hand, p['ua_n'] + tl + p['el_n'] + p.get('sw', 0) - 90)      # the sword held out from the fist
    for P_, at, a in an: paste_rot(cv, P_['im'], P_['j0'], at, a)
    bones = [((rx, ry), nk), LF, AF, LN, AN]
    return cv, bones
def wire(cv, bones):
    w = Image.new('RGBA', cv.size, (0, 0, 0, 0)); w.alpha_composite(Image.eval(cv, lambda v: v).point(lambda v: v)); d = ImageDraw.Draw(w)
    ov = Image.new('RGBA', cv.size, (14, 22, 34, 150)); w = Image.alpha_composite(cv, ov); d = ImageDraw.Draw(w)
    for B in bones:
        for a, b in zip(B, B[1:]): d.line([a, b], fill=(111, 227, 245, 255), width=4)
        for q in B: d.ellipse([q[0] - 5, q[1] - 5, q[0] + 5, q[1] + 5], fill=(255, 210, 90, 255))
    return w
def base(**k):
    p = {'th_n': 0, 'kn_n': 0, 'th_f': 0, 'kn_f': 0, 'ua_n': 0, 'el_n': 0, 'ua_f': 0, 'el_f': 0, 'torso': 0, 'dy': 0}; p.update(k); return p
def idle(t): b = math.sin(t * 2 * math.pi / 2.0); return base(dy=b * 1.5, ua_n=4 + b * 2, el_n=18, ua_f=-4 - b * 2, el_f=14, th_n=3, th_f=-3, head=b * 1.2)
def walk(t):
    ph = t * 2 * math.pi / 0.9; s = math.sin(ph)
    return base(th_n=26 * s, kn_n=-max(0, -math.sin(ph + 0.6)) * 42, th_f=-26 * s, kn_f=-max(0, math.sin(ph + 0.6)) * 42,
                ua_n=-22 * s, el_n=22, ua_f=22 * s, el_f=18, dy=-abs(math.cos(ph)) * 4 + 2, torso=4, head=math.sin(ph * 2) * 1.5)
def attack(t):
    u = (t % 1.1) / 1.1
    if u < 0.35: e = u / 0.35; a, el, tor, sw = -40 - 110 * e, 30 + 40 * e, -6 * e, 0      # wind-up: the arm back and up
    elif u < 0.5: e = (u - 0.35) / 0.15; a, el, tor, sw = -150 + 230 * e, 70 - 60 * e, -6 + 16 * e, 0      # strike
    else: e = (u - 0.5) / 0.5; a, el, tor, sw = 80 - 120 * e, 10 + 20 * e, 10 - 10 * e, 0      # follow-through, back to guard
    step = 6 if 0.35 < u < 0.7 else 0
    return base(ua_n=a, el_n=el, torso=tor, sw=sw, th_n=12 if step else 4, th_f=-14 if step else -4, kn_f=-10, ua_f=25, el_f=40, dx=-step)
def roll(t):
    u = (t % 1.0) / 1.0; tuck = math.sin(min(1, u * 1.2) * math.pi)
    return base(torso=-360 * u, th_n=70 * tuck, kn_n=-110 * tuck, th_f=60 * tuck, kn_f=-100 * tuck, ua_n=50 * tuck, el_n=70 * tuck, ua_f=40 * tuck, el_f=60 * tuck, dx=-60 * u + 30, dy=-18 * tuck + 10)
def cheer(t): u = math.sin(t * 2 * math.pi / 1.2); return base(ua_n=-160 + u * 10, el_n=10, ua_f=150 - u * 10, el_f=-10, dy=-abs(u) * 8, th_n=4, th_f=-4, head=-4)
MOVES = [('idle', idle, 2.0), ('walk', walk, 2.7), ('attack', attack, 2.2), ('roll', roll, 2.0), ('cheer', cheer, 2.4)]
FPS = 24; fr = os.path.join(OUT, 'fr_%s_%s' % (WHO, VIEW)); os.makedirs(fr, exist_ok=True); n = 0; meta = {}
bg = Image.new('RGBA', (W * 2, HH), (40, 52, 66, 255)); ImageDraw.Draw(bg).rectangle([0, HH * 0.86, W * 2, HH], fill=(58, 72, 60, 255))
for name, f, dur in MOVES:
    meta[name] = n
    for i in range(int(dur * FPS)):
        cv, B = pose(f(i / FPS)); o = bg.copy(); o.alpha_composite(cv, (0, 0)); o.alpha_composite(wire(cv, B), (W, 0))
        ImageDraw.Draw(o).text((10, 8), '%s · %s · %s' % ('Zoldor' if WHO == 'm' else 'Zola', VIEW, name), fill=(255, 226, 140, 255))
        o.convert('RGB').save(os.path.join(fr, '%04d.png' % n)); n += 1
mp4 = os.path.join(OUT, 'rig176_%s_%s.mp4' % (WHO, VIEW))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', os.path.join(fr, '%04d.png'), '-vf', 'scale=1440:-2:flags=lanczos', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', mp4])
json.dump(meta, open(os.path.join(OUT, 'rig176_%s_%s.json' % (WHO, VIEW)), 'w')); print(mp4, n, 'frames')
