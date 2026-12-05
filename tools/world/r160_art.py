#!/usr/bin/env python3
"""Round 160 — paintings asked.
 · The title animals' in-between pose (Kris: "the animals need to have an in-between post, where you see both eyes, but they are not looking
   straight ahead. add this to the options for poses, and make that the default"): per animal 8 frames — 1 the resting pose, three-quarter
   view with both eyes visible, head turned a little to one side; 2–8 a tiny idle (a slow blink, an ear or feather twitch) back to 1.
 · The brazier slits (Kris ✓ p_slits): the carved slit wall (four slit patterns), the pattern plaque, the water basin and the bucket.
 · The Lampwight, the light thief (Kris ✓ g_thief): idle, darting, and fleeing aglow with your stolen light (4 × 3).
 · The night watchman (Kris ✓ vl_watch): a villager spirit with a lantern on a pole, walking (8 frames, side) and standing calling the hour (4).
Writes src/js/07zt60-art-r160.js and sprites/requests/r160.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
S = []
def sheet(sid, fam, title, items, cols, rows, refs, kind='obj'):
    S.append({'id': sid, 'wave': 160, 'fam': fam, 'kind': kind, 'cols': cols, 'rows': rows, 'size': '1536x1024', 'refs': list(refs), 'title': title, 'items': [list(x) for x in items]})
HOLD = (" STRICT: every cell shows the SAME animal at EXACTLY the same size, in exactly the same place in its cell, its feet (or body) on the same line —"
        " like frames of one animation filmed with a locked camera; only the moving part changes. Match the attached title painting's animal and the attached"
        " sheets' frames (same size, same place). Alone on a transparent background, no ground, no branch, no shadow, no text, no pixel art.")
POSE = 'sitting in a relaxed three-quarter view: the head turned a little to one side so BOTH eyes are visible, but NOT looking straight at the viewer'
AN = [('hare', 'the small white snow hare (lower left of the painting)', ['the resting pose', 'eyes half closed (slow blink)', 'eyes closed', 'eyes half open', 'the resting pose', 'one ear tilting back a little', 'the ear coming up again', 'the resting pose']),
      ('fox', 'the small orange fox (lower right)', ['the resting pose', 'eyes half closed (slow blink)', 'eyes closed', 'eyes half open', 'the resting pose', 'one ear flicking', 'the tail tip curling', 'the resting pose']),
      ('owl', 'the small brown owl (far right) — draw ONLY the owl, NOT the branch', ['the resting pose', 'eyes half closed (slow blink)', 'eyes closed', 'eyes half open', 'the resting pose', 'the ear tufts lifting', 'the head feathers settling', 'the resting pose'])]
for k, who, fr in AN:
    sheet('sc_tl160_' + k, 'title', "The title's %s: its in-between resting pose (both eyes visible, not looking straight at you) and a tiny idle — 8 frames." % k,
          [('tl7_%s_g%d' % (k, i + 1), '%s — in-between %d' % (k, i + 1), 'Only %s, %s; frame %d of 8: %s.%s' % (who, POSE, i + 1, d, HOLD), 64, 64) for i, d in enumerate(fr)], 4, 2, ('sc_title2_c', 'sc_tl157_' + k))
ST = (' Seen from the game\'s slight three-quarter top-down view, hand-painted Norse storybook style matching the attached dungeon pictures, alone on a transparent background, no text, no pixel art.')
sl = [('sl0_wall_%d' % (i + 1), 'Slit wall — pattern %d' % (i + 1), 'A section of carved dark stone wall, 3 tiles wide, pierced by narrow vertical and slanted light slits forming %s when light shines through; seen straight on.%s' % (p, ST), 192, 128) for i, p in enumerate(['a rune', 'three stars', 'a key', 'a crescent moon'])] + \
     [('sl0_plaque', 'Pattern plaque', 'A small bronze plaque on a stone post showing a pattern of light dots to match.' + ST, 64, 96), ('sl0_basin', 'Water basin', 'A round stone basin full of clear water, a small spout above it.' + ST, 96, 80),
      ('sl0_bucket', 'Bucket', 'A wooden water bucket with an iron band and a rope handle, water inside.' + ST, 48, 48), ('sl0_steam', 'Doused brazier', 'An iron brazier just doused with water: wet black coals, white steam rising.' + ST, 64, 96)]
sheet('sc_sl160_slits', 'site160', 'The brazier slits puzzle: four slit walls, the plaque, the basin, the bucket and a doused brazier.', sl, 4, 2, ('sc_lt157_braziers', 'sc_wf157_stone'))
WHO = 'the Lampwight: a small quick creature of soot and smoke, thin legs, long fingers, two bright amber eyes, wisps trailing'
LW = (' STRICT: every cell the SAME creature at EXACTLY the same size and place, like frames of one animation with a locked camera. Seen from the game\'s'
      ' slight three-quarter top-down view, hand-painted dark storybook style matching the attached monsters, alone on a transparent background, no ground, no text, no pixel art.')
lw = [('lw0_idle_%d' % (i + 1), 'Lampwight — idle %d' % (i + 1), WHO + ', crouched and twitching, frame %d of 4.' % (i + 1) + LW, 80, 80) for i in range(4)] + \
     [('lw0_dart_%d' % (i + 1), 'Lampwight — darting %d' % (i + 1), WHO + ', darting forward low to the ground, reaching to snatch, frame %d of 4.' % (i + 1) + LW, 80, 80) for i in range(4)] + \
     [('lw0_flee_%d' % (i + 1), 'Lampwight — fleeing aglow %d' % (i + 1), WHO + ', running away clutching a stolen ball of warm golden light that lights it from inside, frame %d of 4.' % (i + 1) + LW, 80, 80) for i in range(4)]
sheet('sc_lw160_lampwight', 'site160', 'The Lampwight, the light thief: idle, darting, fleeing aglow (4 × 3).', lw, 4, 3, ('sc_sh159_shades',))
WW = 'a night watchman of the village: a gentle grown man\'s spirit, pale rune-blue and a little see-through like the other village spirits, in a hooded cloak, carrying a long pole with a lit lantern hanging from its top'
WS = (' STRICT: every cell the SAME figure at EXACTLY the same size, its feet on the same line. Seen from the game\'s slight three-quarter top-down view, hand-painted Norse storybook style matching the attached villagers, alone on a transparent background, no ground, no text, no pixel art.')
ww = [('ww0_walk_%d' % (i + 1), 'Watchman — walking %d' % (i + 1), WW + ', walking to the right, frame %d of 8 of a slow walk, the lantern swinging gently.' % (i + 1) + WS, 64, 112) for i in range(8)] + \
     [('ww0_call_%d' % (i + 1), 'Watchman — calling the hour %d' % (i + 1), WW + ', standing and calling the hour, a hand cupped by his mouth, frame %d of 4.' % (i + 1) + WS, 64, 112) for i in range(4)]
sheet('sc_ww160_watchman', 'village160', 'The night watchman (a villager spirit): walking 8 frames, calling the hour 4.', ww, 4, 3, ('sc_pz158_dancer', 'sc_vl159_lamps'))
open(os.path.join(R, 'src', 'js', '07zt60-art-r160.js'), 'w', encoding='utf-8').write('// 07zt60-art-r160.js — round 160 (made by tools/world/r160_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[160]=ZSCN.WAVES[160]||"Round 160"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r160.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
