#!/usr/bin/env python3
"""Round 154 — paintings asked (Kris on title take 3: "we now have none of the fox, hare, or owl moving. can we request an image with them removed
and then add in loops with them moving?").
 · title3_base: the picked title painting itself with only the hare, the fox and the owl painted out. The game lays only the three small patches
   where they sat over its own painting (feathered), so the rest of the picture may differ a little without harm. Their loops (two small
   movements, 8 frames each) were asked for in round 153 (r153 list).
Writes src/js/07zt54-art-r154.js and sprites/requests/r154.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
S = [{'id': 'sc_title3_base', 'wave': 154, 'fam': 'backdrops', 'kind': 'room', 'cols': 1, 'rows': 1, 'size': '1536x1024', 'refs': ['sc_title2_c'],
      'title': 'The title painting without its three animals',
      'items': [['title3_base', 'Title — no animals', 'EXACTLY the attached title painting — same composition, same colours, same light, every tree, rock, rune-stone and wave in the same place — with ONLY three small changes: the small white hare sitting on the snowy rocks (lower left) is removed and the snowy rock painted in where it sat; the small orange fox sitting in the grass (lower right) is removed and the grass painted in; the small brown owl (far right) is removed but its BRANCH is kept, with the trees behind painted in. Nothing else changes. No text, no pixel art.', 1536, 1024]]}]
# Kris (round 154): "i like the idea of having some sort of town hall instead of the back room of the library for your glory rewards" — its
# outside, two takes, no words on it (the name is Kris's pick; the inside is the Glory room painting already in)
HALL = ('a Norse village GREAT HALL — the grandest building of the village, a little larger than the library beside it: a long hall of dark carved '
        'timber on a fieldstone base, a high turf-and-shingle roof with crossed carved dragon-head gable ends and a gilded ridge, wide carved double '
        'doors under a carved shield framed in a golden laurel, two tall banners by the door each bearing a woven roundel, iron braziers burning on '
        'either side of the steps, warm lamplight in tall narrow windows, a few stone steps up to the door. Seen from the game\'s slight three-quarter '
        'top-down view like the other village buildings, alone and centred on a transparent background, no ground, no text, no pixel art')
S.append({'id': 'sc_hall154', 'wave': 154, 'fam': 'village', 'kind': 'bld', 'cols': 2, 'rows': 1, 'size': '1536x1024', 'refs': ['sc_library', 'sc_vill_core_1'],
          'title': 'The village great hall (the glory rewards) — two takes to pick from',
          'items': [['vb_hall_a', 'The great hall (take A)', HALL + '; the gable end with the doors faces the viewer', 280, 270],
                    ['vb_hall_b', 'The great hall (take B)', HALL + '; the long side faces the viewer, the doors in its middle, a small rune-lit lantern tower on the ridge', 300, 250]]})
open(os.path.join(R, 'src', 'js', '07zt54-art-r154.js'), 'w', encoding='utf-8').write('// 07zt54-art-r154.js — round 154 (made by tools/world/r154_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[154]=ZSCN.WAVES[154]||"Round 154"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r154.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
