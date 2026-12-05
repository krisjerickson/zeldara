#!/usr/bin/env python3
"""Round 159 — paintings asked.
 · The village's lights, from how late-medieval and early-Renaissance northern towns were lit (Kris: "we probably need more streetlamp and torch
   sprite images. Do an analysis of how late medieval and early renaissance city lighting would be done, especially in scandinavia"): the
   householder's lantern on an iron arm by the door, the inn's lantern on its sign, the watchman's lantern on a pole, the gate's cresset, the
   pier lantern, the temple lamp, the well lantern, a lantern on a rope across a lane — and torches: wall torch, torch post, cresset basket,
   torch spike, pitch-torch bundle, twin gate torches, a small beacon fire, a ship's stern lantern. (2 sheets × 8, lit, on transparent.)
 · The lighthouse and the river lights (Kris ✓ d_beam: "lets build a light house and maybe some smaller light posts along the river"):
   the lighthouse lit (two takes) and by day, and five small river light posts.
 · The shades (Kris ✓ p_shades: "we can order these shades sprites"): a shade — a creature of living shadow — 4 frames creeping, 4 frames
   shrinking back from light.
 · The title's birds again (round 157's sheet never brought the wings fully down): ONE bird, 12 frames of one wingbeat, the down-stroke clear.
   The game copies it into a flock, each bird out of step.
Writes src/js/07zt59-art-r159.js and sprites/requests/r159.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
S = []
def sheet(sid, fam, title, items, cols, rows, refs, kind='obj'):
    S.append({'id': sid, 'wave': 159, 'fam': fam, 'kind': kind, 'cols': cols, 'rows': rows, 'size': '1536x1024', 'refs': list(refs), 'title': title, 'items': [list(x) for x in items]})
LIT = (' Lit at night: a small warm flame behind horn or glass panes (dim and amber, like an oil or tallow light, not bright white), its glow soft and'
       ' painted round it, the object itself crisp; seen from the game\'s slight three-quarter top-down view, hand-painted Norse storybook style matching'
       ' the attached village pictures, alone and centred on a transparent background, no ground, no shadow, no text, no pixel art.')
LAMPS = ['householder\'s lantern hanging from a black iron arm fixed to a timber post (as if by a house door)', 'inn lantern hanging under a wooden sign board on an iron arm',
         'night watchman\'s lantern hung on top of a tall wooden pole with a hook', 'iron cresset basket of burning pitch-pine on a stone gate pillar',
         'pier lantern on a thick weathered wooden post with a mooring ring', 'temple door lamp: a bronze oil lamp in a small carved wooden niche on a post',
         'lantern hanging from the wooden frame over a village well', 'two small lanterns hanging from a rope stretched between two short poles']
TORCH = ['wall torch in an iron ring bracket (on a short piece of timber wall)', 'tall standing torch post with a flaming pitch torch', 'cresset: an iron fire basket on a tall iron pole',
         'pitch torch stuck in an iron ground spike', 'bundle of three pitch torches in a stone holder', 'pair of torches on a carved wooden gatepost',
         'small beacon fire in a ring of stones on a low cairn', 'ship\'s stern lantern on a short carved post (for the harbour)']
sheet('sc_vl159_lamps', 'light159', 'The village at night — householders\' and town lanterns (8, lit).', [('vl9_lamp_%d' % (i + 1), n.capitalize()[:40], 'A ' + n + '.' + LIT, 96, 128) for i, n in enumerate(LAMPS)], 4, 2, ('sc_lt157_lamps', 'sc_vill_core_1'))
sheet('sc_vl159_torches', 'light159', 'The village at night — torches and fires (8, lit).', [('vl9_torch_%d' % (i + 1), n.capitalize()[:40], 'A ' + n + '.' + LIT, 96, 128) for i, n in enumerate(TORCH)], 4, 2, ('sc_lt157_sconces', 'sc_vill_core_1'))
LH = (' Seen from the game\'s slight three-quarter top-down view, hand-painted Norse storybook style matching the attached village buildings, alone on a transparent background, no text, no pixel art.')
lh = [('lh9_tower_a', 'Lighthouse (lit) — A', 'A tall round stone lighthouse on a rocky base by the water, its lantern room at the top with a great fire behind glass, a warm beam glow, a small keeper\'s door.' + LH, 160, 288),
      ('lh9_tower_b', 'Lighthouse (lit) — B', 'A tall square timber-and-stone lighthouse with a wooden gallery and a big iron fire basket on top burning bright, a ladder up its side.' + LH, 160, 288),
      ('lh9_tower_day', 'Lighthouse (by day)', 'The same round stone lighthouse as take A by day, its lantern unlit, gulls on the gallery.' + LH, 160, 288)] + \
     [('lh9_post_%d' % (i + 1), 'River light post %d' % (i + 1), 'A small %s by a river bank, lit, a little warm glow.%s' % (d, LH), 64, 112) for i, d in enumerate(
         ['wooden post with a hanging lantern', 'stone marker with a small lantern on top', 'short iron pole with a glass lantern', 'post with a lantern and a ferry bell', 'reed-wrapped pole with a lantern'])]
sheet('sc_lh159_lighthouse', 'light159', 'The lighthouse (2 lit takes and by day) and five river light posts.', lh, 4, 2, ('sc_vill_special_1', 'sc_lt157_lanterns'))
SH = (' STRICT: every cell the SAME creature at EXACTLY the same size and place, like frames of one animation with a locked camera. Seen from the game\'s'
      ' slight three-quarter top-down view, hand-painted dark storybook style matching the attached monsters, alone on a transparent background, no ground, no text, no pixel art.')
WHO = 'a shade: a creature of living shadow, a hunched smoky shape with long thin arms and two pale violet eyes, its edges fraying into dark wisps'
sh = [('sh9_shade_%d' % (i + 1), 'Shade — creeping %d' % (i + 1), WHO + ', creeping forward, frame %d of 4: %s.' % (i + 1, d) + SH, 96, 96) for i, d in enumerate(['arms reaching', 'body low', 'arms pulling', 'wisps trailing'])] + \
     [('sh9_shade_flee_%d' % (i + 1), 'Shade — shrinking from light %d' % (i + 1), WHO + ', shrinking back from a light, frame %d of 4: %s.' % (i + 1, d) + SH, 96, 96) for i, d in enumerate(['flinching, arms up over its eyes', 'shrinking smaller', 'smaller still, thinning', 'almost gone, a curl of smoke'])]
sheet('sc_sh159_shades', 'site159', 'The shades (for the light puzzles): 4 frames creeping, 4 frames shrinking back from light.', sh, 4, 2, ('sc_pz158_dancer',))
BIRD = (' STRICT: every cell ONE small dark bird (a crow-like songbird), side view flying to the right, at EXACTLY the same size and place in its cell,'
        ' like frames of one animation; only the wings move. Hand-painted storybook style matching the attached title painting, alone on a transparent background, no text, no pixel art.')
POS = ['wings straight UP above the back', 'wings up and slightly forward', 'wings starting down, level with the shoulders', 'wings level, stretched out flat',
       'wings sweeping DOWN below the body', 'wings fully DOWN, tips far below the belly', 'wings fully down, starting to fold', 'wings coming up, half folded',
       'wings rising, bent at the wrist', 'wings level again, rising', 'wings nearly up', 'wings up, about to come down']
sheet('sc_tl159_bird', 'title', 'The title\'s bird, one wingbeat in 12 frames (the down-stroke clear): the game makes the flock.', [('tl6_bird_%d' % (i + 1), 'Bird %d' % (i + 1), 'Frame %d of 12 of one wingbeat: %s.%s' % (i + 1, p, BIRD), 64, 48) for i, p in enumerate(POS)], 4, 3, ('sc_title2_c', 'sc_tl157_birds'))
open(os.path.join(R, 'src', 'js', '07zt59-art-r159.js'), 'w', encoding='utf-8').write('// 07zt59-art-r159.js — round 159 (made by tools/world/r159_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[159]=ZSCN.WAVES[159]||"Round 159"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r159.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
