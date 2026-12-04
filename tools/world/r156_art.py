#!/usr/bin/env python3
"""Round 156 — paintings asked (Kris on title take 4: "we need more movements for the animals, though, and not be on a single strict loop. let's
create minimum 3 movements for them").
 · The title's three animals, a THIRD small movement of 8 frames each, held to the same size and place as round 153's two (the game cuts them
   with tools/title/title155_beasts.py, which now also takes sc_tl156_<animal>; until they are in, the game uses a "glance").
Writes src/js/07zt56-art-r156.js and sprites/requests/r156.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
HOLD = (" STRICT: every cell shows the SAME animal at EXACTLY the same size, in exactly the same place in its cell, its feet (or body) on the same line —"
        " like frames of one animation filmed with a locked camera; only the moving part changes (head, ears, paw, tail, wings). Match the attached title"
        " painting's animal exactly (same look, colours and light) and the attached sheet's frames (same size, same place). Alone on a transparent"
        " background, no ground, no branch, no shadow, no text, no pixel art.")
AN = [('hare', 'the small white snow hare sitting on the snowy rocks (lower left of the painting)', 'scratching: it lifts a hind foot and scratches quickly behind one long ear, then sets the foot down and gives its ears a shake'),
      ('fox', 'the small orange fox sitting in the grass (lower right)', 'yawning: it opens its mouth in a slow wide yawn, eyes half closed, then closes it and settles, its tail giving one slow sweep'),
      ('owl', 'the small brown owl perched on its branch (far right) — draw ONLY the owl, NOT the branch (the branch is in the painting)', 'ruffling: it fluffs all its feathers out so it looks round, gives a little shiver, and smooths them flat again')]
S = []
for k, who, m in AN:
    items = [['tl4_%s_c%d' % (k, i + 1), '%s — %s %d' % (k, m.split(':')[0], i + 1), 'Only %s: frame %d of 8 of %s.%s' % (who, i + 1, m, HOLD), 64, 64] for i in range(8)]
    S.append({'id': 'sc_tl156_%s' % k, 'wave': 156, 'fam': 'title', 'kind': 'obj', 'cols': 4, 'rows': 2, 'size': '1536x1024', 'refs': ['sc_title2_c', 'sc_tl153_%s' % k],
              'title': "The title's %s: a third small movement, 8 frames (same size and place as its round-153 sheet)." % k, 'items': items})
open(os.path.join(R, 'src', 'js', '07zt56-art-r156.js'), 'w', encoding='utf-8').write('// 07zt56-art-r156.js — round 156 (made by tools/world/r156_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[156]=ZSCN.WAVES[156]||"Round 156"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r156.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
