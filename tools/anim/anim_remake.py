#!/usr/bin/env python3
"""Dec 27 — ask again for every move whose spell or swing ran off Gemini's picture (Kris: "when bosses, as well as hero's, have magic that
goes outside of the square, can we try to re-cut these so you get the entire animation?"). tools/anim/anim_edges.py found them (the
character or its effect touching the video's edge in more than 5 % of frames); no cut can bring back what Gemini left outside its picture,
so these are asked again with the character smaller in the start picture (62 %, centered, the rest the same flat key color) and words that
keep every effect inside it. The old clip and start picture are kept (clip_v1.mp4 / start_v1.jpg, or _v2 …).
    python3 tools/anim/anim_remake.py --wave G [--min 0.05] [--dry]      then: .\\tools\\anim\\anim_run.ps1 -Wave G -Char <character>"""
import os, sys, json, shutil, collections
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); A = os.path.join(R, 'sprites', 'anim')
arg = lambda k, d=None: sys.argv[sys.argv.index('--' + k) + 1] if '--' + k in sys.argv else d
W, MIN, DRY, K = arg('wave'), float(arg('min', 0.05)), '--dry' in sys.argv, 0.62
ADD = (' The whole character and every part of the move — the spell, its glow and sparks, the swing, the weapon — stay well inside the picture'
       ' from the first frame to the last, with plain background all around; nothing leaves the frame or touches its edges.')
E = json.load(open(os.path.join(A, 'edges_%s.json' % W))); byc = collections.Counter(); todo = []
for rel, v in E.items():
    if max(v['edge'].values()) <= MIN: continue
    d = os.path.join(A, 'requests', rel)
    if not os.path.isfile(os.path.join(d, 'clip.mp4')): continue
    todo.append(rel); byc[rel.split('/')[1]] += 1
    if DRY: continue
    n = 1
    while os.path.exists(os.path.join(d, 'clip_v%d.mp4' % n)): n += 1
    shutil.move(os.path.join(d, 'clip.mp4'), os.path.join(d, 'clip_v%d.mp4' % n)); shutil.copyfile(os.path.join(d, 'start.jpg'), os.path.join(d, 'start_v%d.jpg' % n))
    pr = open(os.path.join(d, 'PROMPT.txt')).read(); shutil.copyfile(os.path.join(d, 'PROMPT.txt'), os.path.join(d, 'PROMPT_v%d.txt' % n))
    im = Image.open(os.path.join(d, 'start_v%d.jpg' % n)).convert('RGB'); w, h = im.size
    bg = sorted(im.crop((0, 0, w, 6)).getdata())[w * 3]      # the key color (the top rows' median)
    sm = im.resize((round(w * K), round(h * K)), Image.LANCZOS); out = Image.new('RGB', (w, h), bg); out.paste(sm, ((w - sm.width) // 2, (h - sm.height) // 2 + round(h * 0.04)))
    out.save(os.path.join(d, 'start.jpg'), quality=95)
    if ADD.strip() not in pr: open(os.path.join(d, 'PROMPT.txt'), 'w').write(pr.rstrip() + ADD)
print(W, len(todo), 'moves to ask again' + (' (dry run)' if DRY else '') + '; by character:', dict(byc))
print('about $%.2f at 4 s and $0.07 a second (an estimate, not financial advice)' % (len(todo) * 0.28))
