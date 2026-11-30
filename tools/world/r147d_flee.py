#!/usr/bin/env python3
"""Round 147d — the two bosses still without their retreat (Kris: "make sure we've gotten all of the bosses that have their retreat images
and have that animation added where they retreat to the back and their next phase"). Of the eight bosses whose fight moves to a new arena,
six were painted fleeing in round 146; the Gildenmark's two (the Goblin King, the Dark Warlock) were not. Same sheets as r146's.
Writes src/js/07zt47-art-r147d.js and sprites/requests/r147d.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
CH = [('goblin_king', 'boss_goblin_king.core.s', 'scrambling away hunched over, his crown knocked crooked, clutching his belly, his cape torn and dragging'),
      ('dark_warlock', 'boss_dark_warlock.core.s', 'staggering, bent double, his staff used as a crutch, his dark robes smoking and torn, the violet glow in his hands guttering')]
S = []
for k, ref, d in CH:
    S.append({'id': 'sc_flee_%s' % k, 'wave': 147, 'fam': 'chars', 'kind': 'obj', 'cols': 4, 'rows': 2, 'size': '1536x1024', 'refs': [ref],
              'title': 'The beaten boss fleeing across its arena — an 8-frame walk cycle seen from the side facing RIGHT (top row) and seen from behind going away (bottom row).',
              'items': [['flee_%s_%s%d' % (k, v, i + 1), 'Fleeing — %s — %s %d' % (k, v, i + 1), "The boss from the reference, BEATEN and fleeing: %s. Frame %d of a 4-frame movement cycle, %s. Same character exactly as the reference, alone and centered on a transparent background, no ground, no shadow, crisp edges, hand-painted storybook style, no text." % (d, i + 1, 'seen from the side facing right' if v == 'r' else 'seen from behind, moving away'), 300, 260] for v in ('r', 'b') for i in range(4)]})
open(os.path.join(R, 'src', 'js', '07zt47-art-r147d.js'), 'w', encoding='utf-8').write('// 07zt47-art-r147d.js — round 147d: the Goblin King and the Dark Warlock fleeing (made by tools/world/r147d_flee.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r147d.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets')
