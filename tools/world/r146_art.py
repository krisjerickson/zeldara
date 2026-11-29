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

# ── r146d ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
# Zola sitting again: the first take came back as the boy (the reference was not followed), so the prompt now says who she is.
ZOLA = ("Zola, the young GIRL hero from the reference: long auburn hair in two thick braids, a braided headband with a small blue gem on her forehead, "
        "a blue tunic with white fur trim and a white fur-lined short cape, a brown belt, white fur-topped brown boots. She is a girl, NOT the boy. ")
S.append({'id': 'sc_sit_f_v2', 'wave': 146, 'fam': 'chars', 'kind': 'obj', 'cols': 3, 'rows': 1, 'size': '1536x1024', 'refs': ['hero_f.model'],
          'title': 'Zola (the girl hero) sitting — three views, each alone in its cell.',
          'items': [['sit_f_%s_v2' % f, 'Zola sitting — %s' % n, ZOLA + SIT % d, 200, 260] for f, n, d in (('f', 'front', 'facing the viewer'), ('s', 'side', 'seen from the side, facing right'), ('b', 'back', 'seen from behind'))]})
# the Glimmerhall's own pieces (Kris: "replace the pixel benches and furnace with painted ones")
S.append({'id': 'sc_glimmer_pieces', 'wave': 146, 'fam': 'interior', 'kind': 'obj', 'cols': 2, 'rows': 1, 'size': '1536x1024', 'refs': [],
          'title': "Two pieces for the Glimmerhall, the glass-blower's hall of spirit light, each alone in its cell on a transparent background.",
          'items': [['if_glassfurnace', "Glass-blower's furnace", "A glass-blower's furnace of pale blue-gray stone with a round glowing mouth of cool BLUE-WHITE fire, a crucible of molten glowing glass, blowpipes leaning on its side, soft crystal light, seen from a slight three-quarter top-down view, facing the viewer, alone and centered on a transparent background. Hand-painted Norse storybook style, crisp edges, no pixel art, no text.", 300, 260],
                    ['if_fusebench', 'Fusing bench', "A long workbench of pale wood with silver fittings where glass lattices are fused: half-made crystal lattices, small glowing soulglass shards in trays, tongs and a lens on a stand, soft blue glow, seen from a slight three-quarter top-down view, alone and centered on a transparent background. Hand-painted Norse storybook style, crisp edges, no pixel art, no text.", 380, 200]]})
# outside the site walls — the two concepts Kris marked "?" (doc 104): layered depth (2) and the walls are the world (4)
OUT = ("A top-down game view of one floor of a stone dungeon seen from above at a slight angle, the floor in the middle and dark stone walls around it, "
       "in the game's hand-painted Norse storybook style. What is OUTSIDE the walls: %s. No characters, no text, no UI.")
S.append({'id': 'sc_site_outside_2', 'wave': 146, 'fam': 'backdrops', 'kind': 'room', 'cols': 1, 'rows': 1, 'size': '1536x1024', 'refs': [],
          'title': 'Concept — outside the walls: layered depth', 'items': [['cx_out_layers', 'Outside the walls — layered depth', OUT % "layers of depth falling away: below the outer walls, ledges and broken stairs a little lower, then darker rock shelves further down, then faint glowing roots and mist far below, each layer darker and bluer, so the floor feels like a shelf high in a deep cave", 1536, 1024]]})
S.append({'id': 'sc_site_outside_4', 'wave': 146, 'fam': 'backdrops', 'kind': 'room', 'cols': 1, 'rows': 1, 'size': '1536x1024', 'refs': [],
          'title': 'Concept — outside the walls: the walls are the world', 'items': [['cx_out_world', 'Outside the walls — the walls are the world', OUT % "no empty space at all: the walls are thick and become the world itself — solid rock filled with roots, carved pillars, sleeping statues half sunk in the stone, old doors that lead nowhere, veins of glowing crystal, all the way to the picture's edges", 1536, 1024]]})
# the World Tree isle and the boat (doc 104)
WT = "in the game's hand-painted Norse storybook style, crisp edges, no text, no UI"
S.append({'id': 'sc_wt_isle', 'wave': 146, 'fam': 'r146', 'kind': 'obj', 'cols': 2, 'rows': 1, 'size': '1536x1024', 'refs': ['sc_title2_c'],
          'title': 'The World Tree isle in Mirror Lake — the world-map piece and its glow, each alone on a transparent background.',
          'items': [['wt_isle', 'The World Tree isle', "A small round island of mossy rock and roots rising from a lake, seen from a slight three-quarter top-down view like the game world, with the great World Tree on it (as in the reference: huge silver-gold trunk, a vast crown of glowing leaves, roots spilling into the water), a ring of shallow water and lily pads at its foot, a tiny wooden landing stage, alone and centered on a transparent background, " + WT + ".", 700, 900],
                    ['wt_glow', 'The World Tree isle — the night glow', "Soft round glow of golden-green light and drifting leaf-sparks, the glow of the World Tree seen from above, centered on a transparent background, no tree, only light, " + WT + ".", 600, 600]]})
S.append({'id': 'sc_wt_rise', 'wave': 146, 'fam': 'panels', 'kind': 'room', 'panel': True, 'cols': 1, 'rows': 1, 'size': '1536x1024', 'refs': ['sc_title2_c'],
          'title': 'Story frame — the World Tree rises (1 of 3)', 'items': [['pn_wt_rise_1', 'The World Tree rises — 1', "a wide cinematic painting " + WT + ": Mirror Lake at dusk after the great feast, the village on the green shore with lanterns, the still lake beginning to stir in its middle, rings spreading out and a faint golden light under the water", 1536, 1024]]})
S.append({'id': 'sc_wt_rise2', 'wave': 146, 'fam': 'panels', 'kind': 'room', 'panel': True, 'cols': 1, 'rows': 1, 'size': '1536x1024', 'refs': ['sc_title2_c'],
          'title': 'Story frame — the World Tree rises (2 of 3)', 'items': [['pn_wt_rise_2', 'The World Tree rises — 2', "a wide cinematic painting " + WT + ": the same view of Mirror Lake, an island of rock and roots breaking up through the water in its middle, water pouring off it, a young glowing tree unfurling on top, villagers on the shore pointing", 1536, 1024]]})
S.append({'id': 'sc_wt_rise3', 'wave': 146, 'fam': 'panels', 'kind': 'room', 'panel': True, 'cols': 1, 'rows': 1, 'size': '1536x1024', 'refs': ['sc_title2_c'],
          'title': 'Story frame — the World Tree rises (3 of 3)', 'items': [['pn_wt_rise_3', 'The World Tree rises — 3', "a wide cinematic painting " + WT + ": night, the full World Tree standing tall on its island in the middle of Mirror Lake, its crown glowing gold and green, perfectly reflected in the calm water, stars and drifting leaf-lights, the village shore peaceful", 1536, 1024]]})
BOAT = "A small Norse longboat with a single square sail striped blue and white, a carved dragon-head prow, round shields along its sides, seen from a slight three-quarter top-down view like the game world, %s, sailing on no water (no water drawn), alone and centered on a transparent background, " + WT + "."
S.append({'id': 'sc_wt_boat', 'wave': 146, 'fam': 'r146', 'kind': 'obj', 'cols': 4, 'rows': 2, 'size': '1536x1024', 'refs': [],
          'title': 'The longboat in eight directions, each alone in its cell.',
          'items': [['boat_%s' % d, 'Longboat — %s' % n, BOAT % ('its prow pointing ' + n), 300, 300] for d, n in (('s', 'down toward the viewer'), ('sw', 'down and to the left'), ('w', 'to the left'), ('nw', 'up and to the left'), ('n', 'up, away from the viewer'), ('ne', 'up and to the right'), ('e', 'to the right'), ('se', 'down and to the right'))]})
S.append({'id': 'sc_wt_ocean', 'wave': 146, 'fam': 'r146', 'kind': 'obj', 'cols': 3, 'rows': 2, 'size': '1536x1024', 'refs': [],
          'title': 'The open sea beyond the fjord: a sea tile and five islets, each alone in its cell.',
          'items': [['oc_sea', 'Open sea (tile)', "A seamless square tile of calm deep open sea seen from above, soft blue-green waves and light glints, edges that repeat, " + WT + ".", 256, 256],
                    ['oc_lighthouse', 'Lighthouse islet', "A tiny rocky islet with a stone lighthouse and a warm glowing lamp, gulls, seen from a slight three-quarter top-down view, a ring of foam at its edge, alone and centered on a transparent background, " + WT + ".", 300, 360],
                    ['oc_whale', 'The whale', "A great gentle gray-blue whale surfacing, its back and a small spout of water, seen from above at a slight angle, foam around it, alone and centered on a transparent background, " + WT + ".", 360, 240],
                    ['oc_wreck', 'The shipwreck', "An old wrecked longboat on a sandbar, its broken mast leaning, a small iron-bound chest in the sand beside it, seen from a slight three-quarter top-down view, alone and centered on a transparent background, " + WT + ".", 360, 280],
                    ['oc_isle_a', 'Grassy islet', "A tiny grassy islet with two pine trees and a few rocks, a ring of foam at its edge, seen from a slight three-quarter top-down view, alone and centered on a transparent background, " + WT + ".", 300, 300],
                    ['oc_isle_b', 'Seal rocks', "A cluster of flat sea rocks with three sleeping seals on them, foam around, seen from a slight three-quarter top-down view, alone and centered on a transparent background, " + WT + ".", 300, 240]]})

open(os.path.join(R, 'src', 'js', '07zt43-art-r146.js'), 'w', encoding='utf-8').write('// 07zt43-art-r146.js — round 146 (made by tools/world/r146_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[146]=ZSCN.WAVES[146]||"Round 146"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r146b.txt'), 'w').write('sc_notif_nums\nsc_guild_chair\n')
open(os.path.join(R, 'sprites', 'requests', 'r146c.txt'), 'w').write('\n'.join(x['id'] for x in S if x['id'].startswith(('sc_sit_', 'sc_flee_'))) + '\n')
open(os.path.join(R, 'sprites', 'requests', 'r146d.txt'), 'w').write('\n'.join(x['id'] for x in S if x['id'] in ('sc_sit_f_v2', 'sc_glimmer_pieces', 'sc_site_outside_2', 'sc_site_outside_4', 'sc_wt_isle', 'sc_wt_rise', 'sc_wt_rise2', 'sc_wt_rise3', 'sc_wt_boat', 'sc_wt_ocean')) + '\n')
