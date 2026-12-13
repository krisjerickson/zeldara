#!/usr/bin/env python3
"""Round 175d — OUR OWN RIG, NEXT STEP: arms and legs on a bone model (Kris: "what about the wire figure improvements and bone model that we
developed? i don't see that currently" — the cut-out rig of rounds 155–157, ✓ round 157, dropped from the lists after round 160).
Round 156's rig cut the standing painting into three bands (head, body, legs) and moved them smoothly (×8 float affines, shown ×4). This
cuts the side-view painting into SIX parts on a bone model:
    root (between the feet) → hips → spine → neck → head
                               hips → front leg, back leg          spine → front arm (front shoulder), back arm (back shoulder)
The torso's own width is read at the hips; whatever reaches beyond it in the chest band is an arm, the leg band splits at the hips' middle.
Each part turns about its joint and rides its parent (feathered edges, so no seams show at small turns). Moves, all from one painted frame:
idle (breath, weight, head), walk (legs ±24°, arms against them, the bob), attack (wind-up, strike, follow-through, a step), cast (both
arms up), hurt (thrown back) and cheer (an arm punched up). Left: the game today (its painted frames for that move); middle: the bone rig;
right: the same with the WIRE FIGURE drawn over it (the bones and joints), so the model can be judged.
    python3 tools/rig175/rig_bones.py <out.mp4> [hero_m,hero_f]"""
import os, sys, json, math, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); OUT = sys.argv[1]
WHO = (sys.argv[2] if len(sys.argv) > 2 else 'hero_m,hero_f').split(',')
AT = json.load(open(os.path.join(R, 'assets', 'atlas', 'index.json')))['frames']; pages = {}
SS, SHOW = 8, 4

def frame(k):
    pg, x, y, w, h, sw, sh, ox, oy = AT[k][:9]
    if pg not in pages: pages[pg] = Image.open(os.path.join(R, 'assets', 'atlas', pg + '.webp')).convert('RGBA')
    L, T = min(0, ox), min(0, oy); c = Image.new('RGBA', (max(sw, ox + w) - L, max(sh, oy + h) - T)); c.alpha_composite(pages[pg].crop((x, y, x + w, y + h)), (ox - L, oy - T)); return c
def frames(who, mv, fc='s'):
    ks = sorted([k for k in AT if k.startswith('%s/%s/%s/' % (who, mv, fc))], key=lambda k: int(k.rsplit('/', 1)[1]))
    return [frame(k) for k in ks]

def ramp(v, a, b):      # 0 below a, 1 above b, smooth between
    return np.clip((v - a) / max(1e-6, b - a), 0, 1)

def cut(im):
    """the six parts (each a full-size RGBA at ×SS) and the joints, from one side-view painting"""
    PAD = 24; base = Image.new('RGBA', (im.width + 2 * PAD, im.height + 2 * PAD)); base.alpha_composite(im, (PAD, PAD))
    big = np.asarray(base.resize((base.width * SS, base.height * SS), Image.LANCZOS)).astype(np.float32); A = big[..., 3] / 255
    ys = np.nonzero(A.max(1) > 0.12)[0]; top, bot = ys.min(), ys.max(); H = bot - top
    neck, chest, hips = top + 0.41 * H, top + 0.50 * H, top + 0.70 * H
    row = A[int(hips - 0.06 * H):int(hips)].max(0); xs = np.nonzero(row > 0.5)[0]; c0, c1 = xs.min(), xs.max(); mid = (c0 + c1) / 2
    yy = np.arange(A.shape[0])[:, None].astype(np.float32); xx = np.arange(A.shape[1])[None, :].astype(np.float32); f = 2.2 * SS
    head = 1 - ramp(yy, neck - f, neck + f)
    legs = ramp(yy, hips - f, hips + f)
    band = (1 - head) * (1 - legs)
    wd = c1 - c0; aF0, aB0 = mid + 0.24 * wd, mid - 0.24 * wd; hand = hips + 0.07 * H      # the hands hang to just below the belt
    reach = ramp(yy, chest - 2 * f, chest) * (1 - ramp(yy, hand - f, hand + f)) * (1 - head)
    armF = reach * ramp(xx, aF0 - f * 0.6, aF0 + f * 0.6)
    armB = reach * (1 - ramp(xx, aB0 - f * 0.6, aB0 + f * 0.6))
    legs = np.clip(legs - armF - armB, 0, 1)
    torso = np.clip(band - armF - armB, 0, 1)
    legF = legs * ramp(xx, mid - f * 0.5, mid + f * 0.5); legB = legs - legF
    def part(m):
        b = big.copy(); b[..., 3] *= m; return Image.fromarray(b.clip(0, 255).astype(np.uint8))
    J = {'root': (mid, bot), 'hips': (mid, hips), 'neck': (mid, neck), 'top': (mid, top), 'shF': (aF0 + 0.02 * H, chest - 0.01 * H), 'shB': (aB0 - 0.02 * H, chest - 0.01 * H),
         'hipF': (mid + (c1 - mid) * 0.45, hips), 'hipB': (mid - (mid - c0) * 0.45, hips), 'armL': hand - chest, 'legL': bot - hips}
    return {'head': part(head), 'torso': part(torso), 'armF': part(armF), 'armB': part(armB), 'legF': part(legF), 'legB': part(legB)}, J, base.size

def M(a=1, b=0, c=0, d=0, e=1, f=0): return np.array([[a, b, c], [d, e, f], [0, 0, 1]], dtype=np.float64)
def rot(th, cx, cy): ca, sa = math.cos(th), math.sin(th); return M(1, 0, cx, 0, 1, cy) @ M(ca, -sa, 0, sa, ca, 0) @ M(1, 0, -cx, 0, 1, -cy)
def tr(dx, dy): return M(1, 0, dx, 0, 1, dy)
def sc(sx, sy, cx, cy): return M(1, 0, cx, 0, 1, cy) @ M(sx, 0, 0, 0, sy, 0) @ M(1, 0, -cx, 0, 1, -cy)
def place(im, W):      # forward matrix W (part → world): PIL wants the inverse
    I = np.linalg.inv(W); return im.transform(im.size, Image.AFFINE, (I[0, 0], I[0, 1], I[0, 2], I[1, 0], I[1, 1], I[1, 2]), Image.BICUBIC)
def P(W, p): v = W @ np.array([p[0], p[1], 1.0]); return (v[0], v[1])

ease = lambda u: u * u * (3 - 2 * u)
def pose(mv, t, ph, S):
    """angles (radians; positive turns clockwise on screen, so a hanging arm swings FORWARD with a negative angle) and moves (×SS px)"""
    o = dict(dy=0.0, dx=0.0, lean=0.0, head=0.0, aF=0.0, aB=0.0, lF=0.0, lB=0.0, sy=1.0)
    br = math.sin(t * 2 * math.pi / 3.2 + ph)
    o['sy'] = 1 + 0.014 * br; o['head'] = math.radians(1.3 * math.sin(t * 2 * math.pi / 4.1 + ph + 1.2)); o['dx'] = 0.4 * S * math.sin(t * 2 * math.pi / 5.3 + ph)
    o['aF'] = math.radians(2.5 * br); o['aB'] = math.radians(-2.5 * br)
    if mv == 'walk':
        w = 2 * math.pi * t / 0.8; s = math.sin(w)
        o.update(lF=math.radians(-24 * s), lB=math.radians(24 * s), aF=math.radians(18 * s), aB=math.radians(-18 * s), dy=-1.6 * S * abs(math.cos(w)), lean=math.radians(3), sy=1.0, dx=0)
    elif mv == 'attack':
        u = (t % 1.2) / 1.2
        if u < 0.32: k = ease(u / 0.32); a = 95 * k; ln = -5 * k; st = 0
        elif u < 0.42: k = ease((u - 0.32) / 0.10); a = 95 - 175 * k; ln = -5 + 13 * k; st = k
        else: k = ease((u - 0.42) / 0.58); a = -80 * (1 - k); ln = 8 * (1 - k); st = 1 - k
        o.update(aF=math.radians(a), aB=math.radians(-12 * st), lean=math.radians(ln), lF=math.radians(-14 * st), lB=math.radians(10 * st), dx=1.5 * S * st)
    elif mv == 'cast':
        u = (t % 1.5) / 1.5; k = ease(min(1, u / 0.3)) * (1 - ease(max(0, (u - 0.75) / 0.25)))
        o.update(aF=math.radians(-120 * k), aB=math.radians(-150 * k), lean=math.radians(-4 * k), head=math.radians(-6 * k), dy=-1.0 * S * k)
    elif mv == 'hurt':
        u = (t % 1.0) / 1.0; k = math.exp(-((u - 0.12) / 0.12) ** 2) if u < 0.12 else math.exp(-(u - 0.12) * 5)
        o.update(lean=math.radians(-14 * k), head=math.radians(-12 * k), aF=math.radians(35 * k), aB=math.radians(40 * k), dx=-2 * S * k, lF=math.radians(10 * k))
    elif mv == 'cheer':
        u = (t % 0.7) / 0.7; k = 0.75 + 0.25 * math.sin(u * 2 * math.pi)
        o.update(aF=math.radians(-165 * k), aB=math.radians(-20), head=math.radians(-5), dy=-1.2 * S * abs(math.sin(u * math.pi)))
    return o

def rig(parts, J, size, mv, t, ph):
    S = SS; o = pose(mv, t, ph, S); W, H = size[0] * SS, size[1] * SS; out = Image.new('RGBA', (W, H))
    hx, hy = J['hips']
    body = tr(o['dx'], o['dy']) @ rot(o['lean'], hx, hy) @ sc(1, o['sy'], hx, hy)
    legF = tr(o['dx'], o['dy']) @ rot(o['lF'], *J['hipF']); legB = tr(o['dx'], o['dy']) @ rot(o['lB'], *J['hipB'])
    head = body @ rot(o['head'], *J['neck']); armF = body @ rot(o['aF'], *J['shF']); armB = body @ rot(o['aB'], *J['shB'])
    for nm, Wm in (('armB', armB), ('legB', legB), ('torso', body), ('legF', legF), ('head', head), ('armF', armF)): out.alpha_composite(place(parts[nm], Wm))
    bones = [(P(legF, (J['root'][0], J['root'][1])), P(body, J['hips'])), (P(body, J['hips']), P(body, J['neck'])), (P(head, J['neck']), P(head, J['top'])),
             (P(legF, J['hipF']), P(legF, (J['hipF'][0], J['hipF'][1] + J['legL']))), (P(legB, J['hipB']), P(legB, (J['hipB'][0], J['hipB'][1] + J['legL']))),
             (P(armF, J['shF']), P(armF, (J['shF'][0], J['shF'][1] + J['armL']))), (P(armB, J['shB']), P(armB, (J['shB'][0], J['shB'][1] + J['armL']))),
             (P(body, J['shB']), P(body, J['shF']))]
    return out, bones

SEQ = [('idle', 3.0, 'idle', 2), ('walk', 3.0, 'walk', 10), ('attack', 2.4, 'melee_sword', 8), ('cast', 1.5, 'magic_staff', 6), ('hurt', 1.5, 'hurt', 2), ('cheer', 1.4, 'cheer', 4)]
FPS = 30; tmp = os.path.join('/tmp', 'rig175'); os.makedirs(tmp, exist_ok=True)
try: fnt = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 26); fs = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20)
except Exception: fnt = fs = None
RIG = {w: cut(frame(w + '/idle/s/0')) for w in WHO}
TODAY = {w: {m[2]: frames(w, m[2]) for m in SEQ} for w in WHO}
if OUT.endswith('.png'):      # a still of every move (a check, before the video)
    sh = Image.new('RGBA', (6 * 300, 2 * 330 * len(WHO)), (26, 30, 40, 255)); dd = ImageDraw.Draw(sh)
    for j, who in enumerate(WHO):
        parts, J, size = RIG[who]
        for i, (mv, secs, tmv, tfps) in enumerate(SEQ):
            tt = {'attack': 0.45, 'walk': 0.2, 'cast': 0.6, 'hurt': 0.15, 'cheer': 0.18}.get(mv, 0.5); im, bones = rig(parts, J, size, mv, tt, 0)
            sm = im.resize((im.width * 2 // SS, im.height * 2 // SS), Image.LANCZOS); sh.alpha_composite(sm, (i * 300 + 150 - sm.width // 2, j * 660 + 10))
            k = 2 / SS; ox, oy = i * 300 + 150 - sm.width // 2, j * 660 + 340; g = sm.copy(); a = np.asarray(g).copy(); a[..., 3] = (a[..., 3] * 0.35).astype(np.uint8); sh.alpha_composite(Image.fromarray(a), (ox, oy))
            for p, q in bones: dd.line([(ox + p[0] * k, oy + p[1] * k), (ox + q[0] * k, oy + q[1] * k)], fill=(90, 235, 225), width=3)
            dd.text((i * 300 + 10, j * 660 + 4), mv, fill=(255, 230, 160), font=fs)
    sh.save(OUT); print('still', OUT); sys.exit(0)
n = 0; rowh = 1080 // len(WHO)
for mv, secs, tmv, tfps in SEQ:
    for i in range(int(secs * FPS)):
        t = i / FPS; can = Image.new('RGB', (1920, 1080), (26, 30, 40)); d = ImageDraw.Draw(can)
        for j, who in enumerate(WHO):
            parts, J, size = RIG[who]; im, bones = rig(parts, J, size, mv, t, 1.7 * j)
            sm = im.resize((im.width * SHOW // SS, im.height * SHOW // SS), Image.LANCZOS)
            L = TODAY[who][tmv] or TODAY[who]['idle']; td = L[int(t * tfps) % len(L)]; td = td.resize((td.width * SHOW, td.height * SHOW), Image.LANCZOS)
            y0 = j * rowh; base = y0 + rowh - 30
            can.paste(td, (320 - td.width // 2, base - td.height), td)
            can.paste(sm, (960 - sm.width // 2, base - sm.height + 24 * SHOW), sm)
            gh = sm.copy(); a = np.asarray(gh).copy(); a[..., 3] = (a[..., 3] * 0.38).astype(np.uint8); gh = Image.fromarray(a)
            ox, oy = 1600 - sm.width // 2, base - sm.height + 24 * SHOW; can.paste(gh, (ox, oy), gh); k = SHOW / SS
            for p, q in bones:
                d.line([(ox + p[0] * k, oy + p[1] * k), (ox + q[0] * k, oy + q[1] * k)], fill=(90, 235, 225), width=5)
            for p, q in bones:
                for e in (p, q): d.ellipse([ox + e[0] * k - 6, oy + e[1] * k - 6, ox + e[0] * k + 6, oy + e[1] * k + 6], fill=(255, 214, 90), outline=(20, 20, 20))
        for k2, (s, col) in enumerate((('Today: its painted frames', (255, 230, 160)), ('The bone rig (one painting, six parts)', (160, 240, 170)), ('…and its wire figure (the bones)', (140, 230, 240)))):
            d.text((60 + k2 * 640, 16), s, fill=col, font=fnt)
        d.text((60, 1040), 'move: ' + mv, fill=(220, 225, 235), font=fs)
        can.save(os.path.join(tmp, 'f%04d.png' % n)); n += 1
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', os.path.join(tmp, 'f%04d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '21', OUT], check=True)
print('bone rig →', OUT, n, 'frames')
