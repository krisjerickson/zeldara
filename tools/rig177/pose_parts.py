#!/usr/bin/env python3
"""Round 177c (Kris on the 50 fits: "fits are good"): the real test of the rig idea — the 12 painted PARTS (rg5_<m>_side_*, round 175h)
posed by each of the 50 fitted skeletons (fit.txt), side by side with the Gemini frame it was fitted to. If the posed parts look like the
frame, a rig could make in-betweens and new moves from the frames; if not, the frames themselves are the way.
The joints become angles (each limb from straight down, the torso's lean, the head's tilt); the rig faces left, the frames right, so x is mirrored.
    python3 tools/rig177/pose_parts.py <folder with rg5_*.png> <out folder>"""
import os, sys, math, json
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); RIG = os.path.join(HERE, '..', 'rig176', 'rig_parts.py')
SRC, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
code = open(RIG, encoding='utf-8').read(); code = code[:code.index('MOVES = [')]
sys.argv = ['rig_parts', SRC, OUT, 'm', 'side']; G = {'__name__': 'rig_parts'}; exec(compile(code, RIG, 'exec'), G)
pose, wire, base = G['pose'], G['wire'], G['base']
F = {}
for ln in open(os.path.join(HERE, 'fit.txt')):
    p = ln.split(); F[int(p[0])] = [tuple(map(float, q.split(','))) for q in p[1:]]
L = json.load(open(os.path.join(HERE, 'pick.json')))
def ang(a, b):      # the bone a→b, from straight down, + = its lower end toward the rig's facing side (mirrored: the frame's right)
    return math.degrees(math.atan2(b[0] - a[0], b[1] - a[1]))
def angles(J):
    hd, nk, pl, sh, eF, hF, eB, hB, kF, fF, kB, fB = J
    tl = math.degrees(math.atan2(-(nk[0] - pl[0]), -(nk[1] - pl[1])))
    hdt = math.degrees(math.atan2(-(hd[0] - nk[0]), -(hd[1] - nk[1]))) - tl
    aun, aln, auf, alf = ang(sh, eF), ang(eF, hF), ang(sh, eB), ang(eB, hB)
    atn, asn, atf, asf = ang(pl, kF), ang(kF, fF), ang(pl, kB), ang(kB, fB)
    return base(torso=tl, head=max(-25, min(25, hdt)), ua_n=aun - tl, el_n=aln - aun, ua_f=auf - tl, el_f=alf - auf, th_n=atn, kn_n=asn - atn, th_f=atf, kn_f=asf - atf)
cells = []
for n, (m, i) in enumerate(L):
    fr = Image.open(os.path.join(HERE, 'frames', '%02d_%s_%d.webp' % (n + 1, m, i))).convert('RGBA'); k = 300 / 160
    fr = fr.resize((round(fr.width * k), 300), Image.LANCZOS)
    cv, B = pose(angles(F[n])); cv = cv.transpose(Image.FLIP_LEFT_RIGHT)      # face right, as the frame
    bb = cv.getbbox() or (0, 0, cv.width, cv.height); cv = cv.crop(bb)
    if cv.height > 300: cv = cv.resize((round(cv.width * 300 / cv.height), 300), Image.LANCZOS)
    w = fr.width + cv.width + 40; c = Image.new('RGBA', (w, 340), (32, 38, 50, 255)); c.alpha_composite(fr, (10, 330 - fr.height)); c.alpha_composite(cv, (fr.width + 30, 330 - cv.height))
    ImageDraw.Draw(c).text((8, 6), '%d  %s · frame %d   (left: Gemini frame · right: the painted parts posed by its bones)' % (n + 1, m[:-2].replace('_', ' '), i), fill=(255, 226, 140, 255))
    cells.append(c)
for b in range(5):
    C = cells[b * 10:b * 10 + 10]; w = max(c.width for c in C) * 2 + 10
    img = Image.new('RGB', (w, 350 * 5), (20, 22, 30))
    for j, c in enumerate(C): img.paste(c, ((j % 2) * (w // 2 + 5), (j // 2) * 350), c)
    img = img.resize((img.width * 2 // 3, img.height * 2 // 3), Image.LANCZOS); img.save(os.path.join(OUT, 'posed%d.jpg' % (b + 1)), quality=82)
print('wrote', OUT)
