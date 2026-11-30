#!/usr/bin/env python3
"""Round 147e — the feast hall's fire as a painted loop (Kris on take 3: "this is still bad. the flames need to have very minor movement, and
show themselves moving in rich outline"; asked: painted flame loop). Two six-frame loops painted like the moving cauldrons and torches: the
braziers' flame (laid over all fourteen braziers of the lit hall) and a low tongue of flame from the embers (along the central fire trench).
The flame boxes were measured from the painting (tools/world/feast_fires.json). Writes src/js/07zt48-art-r147e.js and sprites/requests/r147e.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = 'crisp rich dark-red outline round the whole flame, a bright yellow-white core, orange body'
F = ['the flame upright and still, its three tongues at rest, ' + OUT, 'the flame leaning a little to the left, its tallest tongue a touch taller, ' + OUT,
     'the flame upright again, the left tongue a little shorter, a small spark just above it, ' + OUT, 'the flame leaning a little to the right, its tallest tongue slightly shorter, ' + OUT,
     'the flame upright, its tongues slightly parted, ' + OUT, 'the flame leaning a hair to the left, settling back toward the first frame, ' + OUT]
T = ['three low tongues of flame rising from glowing embers, at rest, ' + OUT, 'the middle tongue a little taller, the others still, ' + OUT, 'the left tongue rising a little, the middle settling, ' + OUT,
     'the right tongue rising a little, a spark lifting, ' + OUT, 'all three tongues slightly lower, the embers glowing brighter, ' + OUT, 'settling back toward the first frame, ' + OUT]
S = [{'id': 'sc_mv147_feast', 'wave': 147, 'fam': 'anim', 'kind': 'obj', 'cols': 6, 'rows': 2, 'size': '1536x1024', 'anim': 1, 'refs': ['sc_room_feast_lit'],
      'title': 'Animation frames — each ROW is ONE subject shown SIX times, read left to right, as a 6-frame living loop that barely moves. Copy the fire EXACTLY from the reference feast hall: the same colors and the same size and shape in every frame, only the flame tips shifting very slightly; each frame alone and centred in its cell on a transparent background, no bowl, no stone, no ground',
      'seq': [['mv_feast_flame', 'The feast hall brazier flame', 'the flame burning in the golden braziers of the reference (the fire itself only, no bowl)', 'base', 40, 56, F],
              ['mv_feast_tongue', 'The feast hall hearth flames', 'a low tuft of flame from the embers of the long central fire trench of the reference (the flames and a few embers only, no stone)', 'base', 60, 50, T]]}]
open(os.path.join(R, 'src', 'js', '07zt48-art-r147e.js'), 'w', encoding='utf-8').write('// 07zt48-art-r147e.js — round 147e: the feast hall fire as painted loops (made by tools/world/r147e_fire.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S) + '); if(ZSCN.expand)ZSCN.expand(); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r147e.txt'), 'w').write('sc_mv147_feast\n')
print('ok')
