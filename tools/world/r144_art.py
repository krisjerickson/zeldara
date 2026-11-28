"""Round 144 — two new paintings (Kris: "when you enter asgard, this gate needs to be open" and "when in asgard, i see the mulspelheim loading
screen between levels instead of asgards"):
  · asgA_gate_open — Asgard's great gate (style A) with its golden doors standing open (the Bifröst lands here).
  · load_asgard — the Citadel of Asgard's own loading-screen painting (until it is painted, Asgard's lake panel pn_asg_lake_a stands in).
Writes src/js/07zt39-art-r144.js and sprites/requests/r144.txt.     python tools/world/r144_art.py
Then: .\\tools\\sprites\\paint.ps1 -List r144"""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
STY = ("Alone and centred on a transparent background, seen from above-front like the game scenery, standing on the ground with a soft shadow. "
       "Painted in the game's hand-painted Norse storybook style — deep colour, soft painterly shading, warm gold light. No pixel art. No text, no letters, no numbers.")
LOAD = ("A wide cinematic establishing painting for a loading screen, seen from the path as the hero arrives (the hero is NOT in the picture), "
        "hand-painted in the game's Norse storybook style: deep colour, soft painterly light, atmosphere and depth, the place clearly the subject in the "
        "middle of the picture with space around it. No people, no text, no letters, no numbers, no frame, no pixel art.")
S = [{'id': 'sc_asg_gate_open', 'wave': 144, 'fam': 'asg_wall', 'kind': 'obj', 'cols': 1, 'rows': 1, 'size': '1024x1024', 'refs': ['sc_asg_wall_opts'],
      'title': "Asgard's great gate (A), its golden doors OPEN.",
      'items': [['asgA_gate_open', 'Great gate A — open', "EXACTLY the reference great gate A — the same arch of white stone, the same two slender towers with gold spire roofs, "
                 "the same gold runes and diamond over the arch, same proportions and colours — but its two tall golden doors SWUNG WIDE OPEN inward, "
                 "each door folded back against the inside of the arch, and through the open archway a warm golden light and a glimpse of a "
                 "gold-inlaid white flagstone street running on into the city. " + STY, 760, 680]]},
     {'id': 'sc_ld_asgard', 'wave': 144, 'fam': 'backdrops', 'kind': 'room', 'cols': 1, 'rows': 1, 'size': '1536x1024',
      'title': 'Loading screen — the Citadel of Asgard.',
      'items': [['load_asgard', 'The Citadel of Asgard', "the Citadel of Asgard: a tall citadel of white stone, cream marble and gold with slender spires, rising from a "
                 "white city on an island in a still mirror lake, a rainbow bridge (the Bifröst) arching down to it, a bright gold-and-dawn sky, gulls, "
                 "banners. Noble, bright and clean — no lava, no fire, no red sky. " + LOAD, 1536, 1024]]}]
js = ('// 07zt39-art-r144.js — round 144: Asgard\'s gate open, and Asgard\'s own loading screen (made by tools/world/r144_art.py — edit there).\n'
      '//   .\\tools\\sprites\\paint.ps1 -List r144\n'
      '(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[144]=ZSCN.WAVES[144]||"Round 144"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' +
      json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'src', 'js', '07zt39-art-r144.js'), 'w', encoding='utf-8').write(js)
open(os.path.join(R, 'sprites', 'requests', 'r144.txt'), 'w', encoding='utf-8').write('\n'.join(s['id'] for s in S) + '\n')
print(len(S), 'sheets')
