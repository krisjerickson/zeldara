#!/usr/bin/env python3
"""Round 158 — paintings asked (Kris on the Sunken Courtyard's chained dancer: "i also don't like the live woman being shackled, it should be a
spirit, and it should be moving a bit. we may need sprite images for this").
 · The dancer as a villager's spirit (the story: the Binders' captives are the villagers' spirits): 8 frames of small movement, chained to the
   stone post, and 4 frames of her freed, rising as the chain breaks. Writes src/js/07zt58-art-r158.js and sprites/requests/r158.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
WHO = ('the spirit of a village dancer: a gentle grown woman in a flowing dress with her hair pinned up, made of pale rune-blue glowing light, a little '
       'see-through, her lower body fading into a soft wisp instead of feet — like the game\'s other spirits')
HOLD = (' STRICT: every cell the SAME spirit at EXACTLY the same size and place, with the same short stone post at her right, like frames of one'
        ' animation with a locked camera. Seen from the game\'s slight three-quarter top-down view, hand-painted Norse storybook style matching the'
        ' attached pictures, alone on a transparent background, no ground, no text, no pixel art.')
B = ['kneeling, head bowed, an iron shackle on her wrist chained to the post', 'kneeling, rocking a little forward, shoulders shaking', 'kneeling, lifting her head to look up, sad',
     'kneeling, looking up, her free hand reaching toward the chain', 'kneeling, tugging softly at the chain', 'kneeling, letting the chain fall, head lowering',
     'kneeling, head bowed, her glow dimming a little', 'kneeling, head bowed, a slow breath, her wisp curling']
F = ['the chain snapping, links flying, her head lifting', 'rising up from her knees, the broken shackle falling from her wrist', 'floating upright, arms opening, glowing brighter',
     'floating free, smiling, petals of light round her']
items = [['pz158_dancer_%d' % (i + 1), 'Dancer spirit — bound %d' % (i + 1), WHO + ', ' + d + '.' + HOLD, 96, 96] for i, d in enumerate(B)] + \
        [['pz158_dancer_free_%d' % (i + 1), 'Dancer spirit — freed %d' % (i + 1), WHO + ', ' + d + ' (the post stays, its chain broken).' + HOLD, 96, 96] for i, d in enumerate(F)]
S = [{'id': 'sc_pz158_dancer', 'wave': 158, 'fam': 'spirit158', 'kind': 'obj', 'cols': 4, 'rows': 3, 'size': '1536x1024', 'refs': ['sc_pz147_a', 'sc_spirit_opts_a'],
      'title': 'The Sunken Courtyard\'s chained dancer as a spirit: 8 frames bound (small movements), 4 frames freed.', 'items': items}]
open(os.path.join(R, 'src', 'js', '07zt58-art-r158.js'), 'w', encoding='utf-8').write('// 07zt58-art-r158.js — round 158 (made by tools/world/r158_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[158]=ZSCN.WAVES[158]||"Round 158"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r158.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
