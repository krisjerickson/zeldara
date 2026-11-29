#!/usr/bin/env python3
"""Round 146 — the dark obelisk gauge, tighter (Kris: "this is the best, but the design needs to be tighter and narrower. also the numbers need to
be easier to see, currently they overlap with features of the bars"). Three takes. Writes src/js/07zt43-art-r146.js and sprites/requests/r146.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
B = ("A painted frame for a game's health or mana gauge, standing UPRIGHT, in the style of the reference dark obelisk gauge but TIGHTER and NARROWER: "
     "about one part wide to seven parts tall, slim edges with little ornament. At the TOP a plain, smooth, EMPTY plaque, wide and flat, with NO carving, "
     "gems or lines on its face (two numbers will be written there and must be easy to read). Below it a long narrow EMPTY slot, its inside FULLY "
     "TRANSPARENT, straight parallel sides. At the BOTTOM a round socket, its middle FULLY TRANSPARENT. Dark slate stone, thin teal-glowing lines along the "
     "edges only. Alone and centered, seen straight on, transparent background. Hand-painted Norse storybook style, crisp edges. No text, no letters, no pixel art. %s")
V = [('a', 'The slim obelisk', 'A pointed top above the plaque.'), ('b', 'The flat-topped obelisk', 'A flat top, the plaque filling the full width.'), ('c', 'The obelisk with a capstone', 'A small rune-gem capstone above the plaque, the plaque itself plain.')]
S = [{'id': 'sc_gauge_obelisk2', 'wave': 146, 'fam': 'icons', 'kind': 'obj', 'cols': 3, 'rows': 1, 'size': '1536x1024', 'refs': ['sc_gauge_runic'],
      'title': 'Three takes on the dark obelisk gauge, tighter and narrower, each in its own column, on a transparent background.',
      'items': [['gauge_obelisk2_%s' % k, 'Gauge — %s' % n, B % d, 140, 980] for k, n, d in V]}]
NUM = ("A small round game badge with a painted number, glowing rune-blue (#3fe6f2) numeral carved in a dark slate disc with a thin teal rim, crisp, "
       "readable at 20 pixels, centered on a transparent background. Hand-painted Norse storybook style. No other text. The number: %s.")
S.append({'id': 'sc_notif_nums', 'wave': 146, 'fam': 'icons', 'kind': 'obj', 'cols': 4, 'rows': 3, 'size': '1536x1024', 'refs': ['sc_gauge_runic'],
          'title': 'Eleven small round notification badges with rune-blue numbers 1 to 10 and 10+, each alone in its cell (the twelfth cell empty).',
          'items': [['ui_num_%s' % (n if n != '10+' else 'more'), 'Notification badge %s' % n, NUM % n, 120, 120] for n in ['1','2','3','4','5','6','7','8','9','10','10+']]})
S.append({'id': 'sc_guild_chair', 'wave': 146, 'fam': 'interior', 'kind': 'obj', 'cols': 2, 'rows': 1, 'size': '1536x1024', 'refs': [],
          'title': 'Two chairs for the guild hall, each alone in its cell on a transparent background.',
          'items': [['if_guild_chair', 'Guild chair', 'A sturdy carved wooden chair with a high back and a guild emblem, seen from a slight three-quarter top-down view, facing the viewer, empty, alone and centered on a transparent background. Hand-painted Norse storybook style. No text, no pixel art.', 120, 160],
                    ['if_guild_bench', 'Guild bench', 'A long wooden bench with carved ends, seen from a slight three-quarter top-down view, empty, alone and centered on a transparent background. Hand-painted Norse storybook style. No text, no pixel art.', 220, 120]]})

# the heroes sitting (Kris: "should make a sitting sprite for the heros for times like these")
SIT = ("The young hero from the reference, SITTING on an unseen chair (the chair is not drawn), %s, hands resting on the knees, relaxed; full body, "
       "alone and centered on a transparent background, the same proportions and outfit as the reference. Hand-painted storybook style, crisp edges, no pixel art, no text.")
for h, ref in (('m', 'hero_m.model'), ('f', 'hero_f.model')):
    S.append({'id': 'sc_sit_%s' % h, 'wave': 146, 'fam': 'chars', 'kind': 'obj', 'cols': 3, 'rows': 1, 'size': '1536x1024', 'refs': [ref],
              'title': 'The hero sitting — three views, each alone in its cell.',
              'items': [['sit_%s_%s' % (h, f), 'Hero %s sitting — %s' % (h.upper(), n), SIT % d, 200, 260] for f, n, d in (('f', 'front', 'facing the viewer'), ('s', 'side', 'seen from the side, facing right'), ('b', 'back', 'seen from behind'))]})
# the beaten bosses fleeing IN THE ARENA (Kris: "this should be in the game visuals … sprites to show them crawling defeated to the back of the arena")
CH = [('swamp_witch', 'boss_swamp_witch.core.s', 'stumbling, bent over, her staff dragging, wisps of failing green mist flickering around her'),
      ('storm_mage', 'boss_storm_mage.core.s', 'staggering, robes torn, weak broken sparks flickering at his hands as a blink fails'),
      ('rock_dragon', 'boss_rock_dragon.core.q', 'crawling low on its belly, one wing broken and dragging, claws scraping'),
      ('iron_sentinel', 'boss_iron_sentinel.core.s', 'limping, one leg dragging, loose plates, sparks and steam bursting from its joints'),
      ('lava_titan', 'boss_lava_titan.core.s', 'hunched and crawling on all fours, its lava cooling dark in cracks, dripping'),
      ('shadow_lord', 'boss_shadow_lord.core.s', 'staggering, his shadow cloak frayed and flickering, half-fading as he goes')]
for k, ref, d in CH:
    S.append({'id': 'sc_flee_%s' % k, 'wave': 146, 'fam': 'chars', 'kind': 'obj', 'cols': 4, 'rows': 2, 'size': '1536x1024', 'refs': [ref],
              'title': 'The beaten boss fleeing across its arena — an 8-frame walk cycle seen from the side facing RIGHT (top row) and seen from behind going away (bottom row).',
              'items': [['flee_%s_%s%d' % (k, v, i + 1), 'Fleeing — %s — %s %d' % (k, v, i + 1), "The boss from the reference, BEATEN and fleeing: %s. Frame %d of a 4-frame movement cycle, %s. Same character exactly as the reference, alone and centered on a transparent background, no ground, no shadow, crisp edges, hand-painted storybook style, no text." % (d, i + 1, 'seen from the side facing right' if v == 'r' else 'seen from behind, moving away'), 300, 260] for v in ('r', 'b') for i in range(4)]})

open(os.path.join(R, 'src', 'js', '07zt43-art-r146.js'), 'w', encoding='utf-8').write('// 07zt43-art-r146.js — round 146 (made by tools/world/r146_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[146]=ZSCN.WAVES[146]||"Round 146"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r146b.txt'), 'w').write('sc_notif_nums\nsc_guild_chair\n')
open(os.path.join(R, 'sprites', 'requests', 'r146c.txt'), 'w').write('\n'.join(x['id'] for x in S if x['id'].startswith(('sc_sit_', 'sc_flee_'))) + '\n')
