#!/usr/bin/env python3
"""Dec 30 (Kris: "did we not yet fix the wrong position of the cloak for zoldor? … it in front of him instead of behind him when he's faced
away from the screen" · "make sure we put in new animation requests for this").

Every back-facing clip of Zoldor starts from his painted back frame, which shows the cloak as a short capelet over his shoulders — so
Gemini keeps it there. Once the new back picture (hm_back_cloak, list r1230) is painted and taken in, this makes wave H2: the same 15 back
moves, each started from the new picture, laid exactly where and as tall as the old start picture's Zoldor, with the old words plus the cloak.

    python3 tools/anim/anim_back1230.py          the H2 request folders (needs hm_back_cloak in assets/scenery/index.json)
    .\\tools\\anim\\anim_run.ps1 -Wave H2           then send them (15 clips, about $4 - an estimate, not financial advice)
"""
import os, sys, json
import numpy as np
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); A = os.path.join(R, 'sprites', 'anim'); PLAN = os.path.join(A, 'plan.json')
MOVES = ['idle_b', 'walk_b', 'run_b', 'block_b', 'roll_b', 'melee_sword_b', 'melee_axe_b', 'ranged_bow_b', 'ranged_xbow_b',
         'magic_hand_b', 'magic_staff_b', 'magic_wand_b', 'magic_lodestar_b', 'shieldbash_b', 'godsbane_b']
CLOAK = (' His green hooded cloak hangs DOWN HIS BACK behind him the whole time — the hood on his shoulders, the cloak falling over his back to '
         'the backs of his knees and swinging behind him as he moves; it never comes round in front of him and never sits as a short cape on his shoulders.')
KEY = np.array([230, 0, 190])

def hero_box(im):
    a = np.asarray(im.convert('RGB')).astype(int); d = np.linalg.norm(a - KEY, axis=2); m = d > 90
    ys, xs = np.nonzero(m); return (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1) if len(xs) else None

def main():
    SC = json.load(open(os.path.join(R, 'assets', 'scenery', 'index.json')))['items']
    if 'hm_back_cloak' not in SC: print('hm_back_cloak is not painted and taken in yet: run  .\\tools\\sprites\\paint.ps1 -List r1230  and the intake first.'); return 1
    it = SC['hm_back_cloak']; pg = Image.open(os.path.join(R, 'assets', 'scenery', it[0] + '.webp')).convert('RGBA')
    pic = pg.crop((it[1], it[2], it[1] + it[3], it[2] + it[4])); pic = pic.crop(pic.getbbox())
    P = json.load(open(PLAN)); have = {q['id'] for q in P['requests']}; old = {q['id']: q for q in P['requests']}; n = 0
    for mv in MOVES:
        src = os.path.join(A, 'requests', 'H', 'hero_m', mv); st = os.path.join(src, 'start.jpg')
        if not os.path.isfile(st): print('  (no old start picture for', mv, '- skipped)'); continue
        base = Image.open(st).convert('RGB'); b = hero_box(base)
        if not b: print('  (no hero found in', st, ')'); continue
        h = b[3] - b[1]; k = h / pic.height; w2 = max(1, round(pic.width * k)); p2 = pic.resize((w2, h), Image.LANCZOS)
        out = Image.new('RGB', base.size, tuple(KEY)); cx = (b[0] + b[2]) // 2; out.paste(p2, (cx - w2 // 2, b[1]), p2)
        dst = os.path.join(A, 'requests', 'H2', 'hero_m', mv); os.makedirs(dst, exist_ok=True); out.save(os.path.join(dst, 'start.jpg'), quality=95)
        words = open(os.path.join(src, 'PROMPT.txt')).read().strip(); open(os.path.join(dst, 'PROMPT.txt'), 'w').write(words + CLOAK)
        qid = 'H2/hero_m/' + mv; o = old.get('H/hero_m/' + mv, {})
        if qid not in have: P['requests'].append({'wave': 'H2', 'char': 'hero_m', 'move': mv[:-2], 'face': 'b', 'now': o.get('now', 2), 'loop': o.get('loop', mv.split('_')[0] in ('idle', 'walk', 'run', 'block')), 'id': qid, 'key': 'magenta'})
        n += 1
    json.dump(P, open(PLAN, 'w'), indent=1); print('H2: %d back moves ready. Send them with  .\\tools\\anim\\anim_run.ps1 -Wave H2' % n); return 0

if __name__ == '__main__': sys.exit(main())
