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
open(os.path.join(R, 'src', 'js', '07zt43-art-r146.js'), 'w', encoding='utf-8').write('// 07zt43-art-r146.js — round 146 (made by tools/world/r146_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[146]=ZSCN.WAVES[146]||"Round 146"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r146.txt'), 'w').write('sc_gauge_obelisk2\n')
