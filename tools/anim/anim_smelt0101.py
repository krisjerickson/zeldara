#!/usr/bin/env python3
"""Jan 1 — the new Smeltery's water wheel turning (Kris, Lab sm0101: "are we going to have moving wheel animation for when the smelter is
running?"). Wave S2: the r0101 pictures (the day picture and the lit one, with the mountain, waterfall, flume and wheel) are the start
pictures; in the clip the wheel turns, the water pours along the flume onto it and runs off, the waterfall falls, and (lit) the chimney smokes
and the furnace glows — everything else locked. anim_cut.py cuts each into a strip that the game plays in place of the picture while the
Smeltery is working.

    python3 tools/anim/anim_smelt0101.py        the two folders (sprites/anim/requests/S2/smeltery)
    .\\tools\\anim\\anim_run.ps1 -Wave S2         two clips, 8 s of video, about $0.56 (an estimate, not financial advice)"""
import os, json
import anim_smelt as S
R = S.R; SRC = os.path.join(R, 'sprites', 'incoming')
WORDS = {
 'wheel': ('The big wooden water wheel beside this smeltery turns steadily and smoothly on its axle, one slow full turn after another; clear '
           'turquoise water runs along the wooden flume from the high pool, pours onto the top of the wheel and splashes down into the pool under '
           'it; the waterfall on the little mountain falls and foams into its pool, and the streams ripple gently as they flow. Everything else '
           'stays still: the walls, roof, chimney, rocks, trees and grass do not move.'),
 'wheel_lit': ('At night the big wooden water wheel beside this working smeltery turns steadily and smoothly on its axle, one slow full turn '
               'after another; the water runs along the flume, pours onto the top of the wheel and splashes into the pool under it; the '
               'waterfall falls and foams; thin grey smoke rises and drifts from the chimney, and the furnace mouth glows and flickers warm '
               'orange. Everything else stays still: the walls, roof, rocks, trees and grass do not move.')}

def main():
    plan = json.load(open(S.PLAN)); reqs = [q for q in plan['requests'] if q.get('wave') != 'S2']; n = 0
    for move, src in (('wheel', 'sc_smelt0101.png'), ('wheel_lit', 'sc_smelt0101_lit.png')):
        p = os.path.join(SRC, src)
        if not os.path.exists(p): print('missing', p); continue
        d = os.path.join(S.REQ, 'S2', 'smeltery', move + '_f'); os.makedirs(d, exist_ok=True)
        S.start(p, os.path.join(d, 'start.jpg'))
        open(os.path.join(d, 'PROMPT.txt'), 'w', encoding='utf-8').write(WORDS[move] + ' ' + S.STYLE + '\n')
        reqs.append({'wave': 'S2', 'char': 'smeltery', 'move': move, 'face': 'f', 'now': 0, 'loop': True, 'id': 'S2/smeltery/' + move + '_f', 'key': 'green'}); n += 1
    plan['requests'] = reqs; json.dump(plan, open(S.PLAN, 'w'), indent=1)
    print('wave S2: %d folders in sprites/anim/requests/S2/smeltery - next: .\\tools\\anim\\anim_run.ps1 -Wave S2' % n)

if __name__ == '__main__':
    main()
