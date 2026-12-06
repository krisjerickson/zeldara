#!/usr/bin/env python3
"""Round 166 — paintings asked.
 · The Hall of Deeds (Kris: "remake the altar to be wider so we can have up to 4 different trophies sitting on it … for each 5 you have of that
   trophy, make a bigger and more elaborate version"): the wide altar, and for each difficulty five trophies (1, 5, 10, 15, 20 sites).
 · The ? button (Kris: "a painted image for this question mark to make it more thematic"): a rune-stone ?, and lit.
 · The harbour (Kris, r165 harb: "i want some painted images to create the docks … the world tree boat … keep some animal head for the front,
   probably a dragon, but then the 5 arrayed gems can be lower down at the chest of the dragon"; hsite: "a new painted image for a longer dock"):
   pier pieces, the long island dock, and the World-Tree longship again.
 · Roads (Kris: "wondering if we can do painted images for the roads"): six road pieces with soft painted edges, to try on the village roads.
Writes src/js/07zt64-art-r166.js and sprites/requests/r166.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
S = []
def sheet(sid, fam, title, items, cols, rows, refs, kind='obj', extra=None):
    d = {'id': sid, 'wave': 166, 'fam': fam, 'kind': kind, 'cols': cols, 'rows': rows, 'size': '1536x1024', 'refs': list(refs), 'title': title, 'items': [list(x) for x in items]}
    if extra: d.update(extra)
    S.append(d)
ST = (' Hand-painted Norse storybook style matching the attached pictures (teal rune-light on upper-left edges, a thin magenta-violet rim on the lower-right),'
      ' seen from the game\'s slight three-quarter top-down view, alone on a transparent background, no text, no pixel art.')
# the Hall of Deeds
sheet('sc_gl166_altar', 'glory166', 'The Hall of Deeds\' wide altar, with four places for trophies.',
      [('gl_altar4', 'The wide altar of deeds', 'A long low altar of carved grey stone, wide enough for four trophies standing in a row, its top a flat slab with four shallow round settings evenly spaced, gold knotwork inlaid along its front, a red runner hanging over its middle, soft rune-light in the carving.' + ST, 560, 200)], 1, 1, ('sc_glory151_a',))
DIFF = [(1, 'Hearthside', 'a warm bronze star cup', 'bronze and amber, a star on its front'),
        (2, 'Wayfarer', 'a silver cup with a bright star', 'silver and pale gold, a radiant star'),
        (3, 'Shieldbearer', 'a steel-blue cup with a shield', 'steel and deep blue enamel, a round shield emblem'),
        (4, 'Ragnarök', 'a gold dragon cup', 'gold and dark red enamel, a coiled dragon')]
TIERS = ['a small simple trophy cup', 'a taller trophy cup with handles and a carved base', 'a large ornate trophy on a stepped plinth, gems set in it',
         'a grand trophy with wings or horns rising from it, gems and rune-light, on a tall carved plinth', 'a magnificent trophy, the grandest of all, crowned, wreathed in light, on a great carved plinth with banners']
for d, dn, cup, look in DIFF:
    sheet('sc_gl166_cups_%d' % d, 'glory166', 'The ' + dn + ' trophies: five, each grander than the last (1, 5, 10, 15 and 20 sites cleared).',
          [('gl_cup_%d_%d' % (d, t), dn + ' trophy %d of 5' % t, 'A trophy for clearing adventure sites at the ' + dn + ' difficulty: ' + TIERS[t - 1] + ', ' + look + '. The same design family as the other four in this set, each one bigger and richer than the one before.' + ST, 200 + t * 20, 220 + t * 40) for t in range(1, 6)], 3, 2, ('sc_glory151_a',))
# the ? button
sheet('sc_ui166_help', 'ui166', 'The help button: a rune-stone with a ?.',
      [('ui_help_q', 'The ? rune-stone', 'A small round slate rune-stone button with a carved question mark in the middle, the mark inlaid with gold, a teal rune-light edge, knotwork round the rim.' + ST, 160, 160),
       ('ui_help_q_lit', 'The ? rune-stone, glowing', 'The same rune-stone button glowing: the question mark lit gold and the rim bright teal, as when there is something new to read.' + ST, 160, 160)], 2, 1, ('sc_bt162_buttons',))
# the harbour
sheet('sc_hb166_pier', 'harbour166', 'The village pier in pieces, to build the long pier and its jetties.',
      [('hb3_pier_mid', 'Pier boards, straight', 'A straight section of a sturdy timber pier two boards wide seen from above, tarred posts at its sides going down into the water, rope between the posts, weathered planks.' + ST, 220, 120),
       ('hb3_pier_end', 'The pier\'s end with the notch', 'The end of the timber pier: a wider square platform with a carved stone set in its middle holding a small empty notch (where a staff can be set), two tall posts with lanterns at its corners.' + ST, 260, 220),
       ('hb3_jetty', 'A finger jetty', 'A narrow jetty of planks one board wide reaching off the pier, a mooring post with coiled rope at its end.' + ST, 220, 90),
       ('hb3_steps', 'Quay steps', 'Stone steps going down from the quay into the water, worn and wet, a ring for mooring set in the top step.' + ST, 220, 160),
       ('hb3_quay', 'The stone quay', 'A section of a stone quay wall with a flat top paved in big stones, iron mooring rings and a bollard.' + ST, 260, 160)], 3, 2, ('sc_dk162_islands', 'sc_sl162_slipway'))
sheet('sc_hb166_isledock', 'harbour166', 'The harbour islands\' long dock.',
      [('dk3_long', 'A long island dock', 'A long timber dock reaching out from a sandy island shore into the sea, four sections long, posts on each side, a lantern post at its end, a small longboat tied alongside near its end.' + ST, 520, 260),
       ('dk3_long_empty', 'The long dock, no boat', 'The same long timber dock with nothing tied to it.' + ST, 520, 260)], 2, 1, ('sc_dk162_islands',))
sheet('sc_wl166_worldtree', 'harbour166', 'The World-Tree longship, again: a dragon at the prow, the five gems on its chest.',
      [('bo3_worldtree', 'The World-Tree longship', 'The twins\' great longship of the World Tree: a long clinker-built hull of pale wood carved with roots, a white sail with the World Tree, a dragon\'s head and neck rising at the prow, and the five elemental gems set in a row lower down on the dragon\'s chest (teal, green, amber, red and white), glowing softly; moored, side view from slightly above.' + ST, 520, 360)], 1, 1, ('sc_wl162_longship', 'sc_bo162_ships'))
# roads
sheet('sc_rd166_roads', 'roads166', 'Village road pieces with soft painted edges.',
      [('rd3_straight', 'Road, straight', 'A short straight piece of a cobbled village road seen from above, its edges soft and broken into the grass with a few loose stones, so pieces can join end to end.' + ST, 256, 128),
       ('rd3_end', 'Road, end', 'The rounded end of the same cobbled road fading into the grass.' + ST, 160, 128),
       ('rd3_corner', 'Road, corner', 'A gentle corner of the same cobbled road, turning a quarter.' + ST, 256, 256),
       ('rd3_tee', 'Road, T', 'A T-junction of the same cobbled road.' + ST, 256, 256),
       ('rd3_cross', 'Road, crossing', 'A crossroads of the same cobbled road, with a small worn stone in the middle.' + ST, 256, 256),
       ('rd3_wide', 'Square paving', 'A patch of the same cobbles laid as a square, wider, its edges soft into the grass.' + ST, 320, 256)], 3, 2, ('sc_vt164_cobble',))
open(os.path.join(R, 'src', 'js', '07zt64-art-r166.js'), 'w', encoding='utf-8').write('// 07zt64-art-r166.js — round 166 (made by tools/world/r166_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[166]=ZSCN.WAVES[166]||"Round 166"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r166.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
