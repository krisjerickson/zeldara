#!/usr/bin/env python3
"""Round 167 — paintings asked.
 · The harbour sites' long dock painted facing each way (Kris, r166 hsite: "still need a longer dock and the boat right next to the dock"):
   the r166 dock faces south; turning it for the other coasts stands its posts and lantern on their heads. North and side views.
 · Funding the town (Kris ✓ r165 fund): Hallvard the Town Planner, the Planning Board in the Great Hall, the Town Ledger.
Writes src/js/07zt65-art-r167.js and sprites/requests/r167.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
S = []
def sheet(sid, fam, title, items, cols, rows, refs, kind='obj', extra=None):
    d = {'id': sid, 'wave': 167, 'fam': fam, 'kind': kind, 'cols': cols, 'rows': rows, 'size': '1536x1024', 'refs': list(refs), 'title': title, 'items': [list(x) for x in items]}
    if extra: d.update(extra)
    S.append(d)
ST = (' Hand-painted Norse storybook style matching the attached pictures (teal rune-light on upper-left edges, a thin magenta-violet rim on the lower-right),'
      ' seen from the game\'s slight three-quarter top-down view, alone on a transparent background, no text, no pixel art.')
# the long dock, the other ways
sheet('sc_dk167_docks', 'harbour167', 'The harbour islands\' long dock, facing north and facing sideways (the same dock as dk3_long).',
      [('dk3_long_n', 'The long dock, reaching north', 'The same long timber dock as the attached long dock, but reaching away from the viewer: the sandy shore end at the bottom of the picture, the dock running straight up into the sea, four sections long, posts on each side, a lantern post at its far end, a small longboat with a green World-Tree sail tied alongside near its far end.' + ST, 260, 520),
       ('dk3_long_side', 'The long dock, reaching sideways', 'The same long timber dock seen side-on: the sandy shore end on the left, the dock running straight to the right out over the sea, four sections long, posts along its near and far edges, a lantern post at its right end, a small longboat with a green World-Tree sail tied along its near side near the end.' + ST, 520, 260)], 2, 1, ('sc_hb166_isledock', 'sc_dk162_islands'))
# funding the town
sheet('sc_fd167_fund', 'fund167', 'Funding the town: Hallvard the Town Planner, the Planning Board, the Town Ledger.',
      [('fd_hallvard', 'Hallvard the Town Planner', 'Hallvard, the village\'s town planner: a broad, kindly grey-bearded man in a blue wool tunic and a leather apron with pockets of chalk and measuring cords, a rolled plan under one arm and a carpenter\'s square in his hand, standing facing the viewer, full figure.' + ST, 200, 340),
       ('fd_board', 'The Planning Board', 'A tall wooden planning board on two carved legs, standing in a great hall: pinned sketches of houses, lanterns and gardens on it with string between them, a row of small wax seals along the bottom, a little coin box at its foot.' + ST, 360, 340),
       ('fd_board_done', 'The Planning Board, a slate done', 'The same planning board with every sketch stamped with a green seal and a laurel of fir hung over its top, a slate finished.' + ST, 360, 340),
       ('fd_ledger', 'The Town Ledger', 'A thick leather-bound town ledger lying open, its pages ruled with neat columns and little drawings of houses, a quill and an ink pot beside it, a few coins on the page.' + ST, 260, 200),
       ('fd_seal', 'A project seal', 'A round green wax seal stamped with a small house and a rune, a short ribbon under it.' + ST, 120, 120)], 3, 2, ('sc_glory151_a', 'sc_bt162_buttons'))
open(os.path.join(R, 'src', 'js', '07zt65-art-r167.js'), 'w', encoding='utf-8').write('// 07zt65-art-r167.js — round 167 (made by tools/world/r167_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[167]=ZSCN.WAVES[167]||"Round 167"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r167.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
