#!/usr/bin/env python3
"""Round 151 — the paintings asked for this round (Kris on round 150).
 · THE GLORY MARKS, painted (Kris: ✓ set A and set C; set B "yes, but need to be painted"; the site screen "we need painted images for the
   trophy or star for these"): all three sets, so he can choose from paintings — A: bronze star, laurel star, rune-shield star, the dragon
   trophy over the volcano (+ a lit version of each, for the moment you earn it); B: four rune-stones that wake; C: the four beasts.
 · THE SITE SCREEN'S BACKDROP (Kris: "it would be nice to get some painted scenery behind it"): one wide painted landscape per realm and Asgard.
 · THE GLORY ROOM (Kris: "yes"): the library's second room, its great tapestry wall, and the pedestal with the trophy.
 · The title's birds and fish again, each on its own sheet (round 150's shared sheet came back with the cells mixed).
Writes src/js/07zt52-art-r151.js and sprites/requests/r151.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ST = (" Hand-painted Norse storybook style, crisp edges, alone and centered in its cell on a transparent background, no text, no pixel art.")
S = []
def sheet(sid, fam, title, items, cols=4, rows=2, refs=(), kind='obj'):
    S.append({'id': sid, 'wave': 151, 'fam': fam, 'kind': kind, 'cols': cols, 'rows': rows, 'size': '1536x1024', 'refs': list(refs), 'title': title, 'items': [list(x) for x in items]})
MARK = " A small game badge (a medal-like icon), seen straight on, bold dark outline, rich colour, readable at 24 px and beautiful at 128 px." + ST
A = [('glory_a1', 'Glory A — Hearthside', 'a simple five-pointed BRONZE star with a soft bevel'),
     ('glory_a2', 'Glory A — Wayfarer', 'a SILVER five-pointed star inside a green laurel wreath'),
     ('glory_a3', 'Glory A — Shieldbearer', 'a GOLD five-pointed star on a round blue shield ringed with small glowing runes and a gold rim'),
     ('glory_a4', 'Glory A — Ragnarök', 'the EPIC one: a gold trophy cup with a green dragon coiled round it, before a small erupting volcano with flames and smoke — the grandest of the four')]
items = [(i, t, 'Glory mark: %s.%s' % (d, MARK), 128, 128) for i, t, d in A] + \
        [(i + '_lit', t + ' (lit)', 'The same glory mark (%s) at the moment you earn it: glowing, a burst of golden light and sparkles round it.%s' % (d, MARK), 128, 128) for i, t, d in A]
sheet('sc_glory151_a', 'ui151', 'Glory marks, set A (top: the four; bottom: the same, lit at the moment you earn them) — each alone in its cell.', items)
B = [('glory_b1', 'Glory B — Hearthside', 'a small grey standing rune-stone, its rune glowing a dim ember brown'), ('glory_b2', 'Glory B — Wayfarer', 'the rune-stone, its rune glowing cool silver-white'),
     ('glory_b3', 'Glory B — Shieldbearer', 'the rune-stone, its rune blazing gold'), ('glory_b4', 'Glory B — Ragnarök', 'the rune-stone cracked through, its rune and cracks burning with orange fire, embers rising')]
C = [('glory_c1', 'Glory C — Hearthside', 'a little white hare'), ('glory_c2', 'Glory C — Wayfarer', 'a grey wolf, head raised'),
     ('glory_c3', 'Glory C — Shieldbearer', 'a great brown bear standing tall'), ('glory_c4', 'Glory C — Ragnarök', 'a dragon spreading its wings over an erupting volcano')]
sheet('sc_glory151_bc', 'ui151', 'Glory marks, set B (top: rune-stones that wake) and set C (bottom: the realm\'s beasts) — each alone in its cell.',
      [(i, t, 'Glory mark: %s.%s' % (d, MARK), 128, 128) for i, t, d in B] + [(i, t, 'Glory mark: %s, as a round medallion with a thin gold rim.%s' % (d, MARK), 128, 128) for i, t, d in C])
LAND = [('gs_back_1', 'the Gildenmark: golden wheat meadows, birch woods, a winding river, warm afternoon light'), ('gs_back_2', 'the Wetlands: misty marsh, willows, lily pads, stilt houses, soft green-blue light'),
        ('gs_back_3', 'the Highlands: snowy peaks, pine forests, frozen waterfalls, crisp blue light'), ('gs_back_4', 'the Ashlands: black rock, lava rivers, ash sky, red-orange glow'),
        ('gs_back_5', 'Asgard: a golden citadel on clouds, rainbow bridge, bright sky')]
for i, d in LAND:
    sheet('sc_' + i, 'backdrops', 'Backdrop for the adventure-site screen — ' + d.split(':')[0], [(i, 'Site screen backdrop — ' + d.split(':')[0], 'A wide, calm painted landscape of %s, in the game\'s hand-painted Norse storybook style, soft and a little darker at the edges so a picture and text can sit over it, no buildings in the middle, no text, no UI, no characters.' % d, 1536, 1024)],
          cols=1, rows=1, refs=('sc_title2_c',), kind='room')
sheet('sc_glory_room', 'backdrops', 'The Glory room — the library\'s second room', [('room_glory', 'The Glory room', 'The inside of a Norse timber saga-hall\'s second room, seen from the same slight three-quarter top-down view as the game\'s interiors: a long quiet hall, carved pillars, warm lanterns, a woven rug runner down the middle; the whole far wall is a GREAT BLANK TAPESTRY in a carved wooden frame (left plain woven wine-red cloth, nothing on it — the game draws on it); a stone pedestal before it; a door back to the library on the near side. No text, no characters.', 1536, 1024)],
      cols=1, rows=1, refs=('sc_int_library_grow',), kind='room')
sheet('sc_glory_props', 'ui151', 'Glory room pieces — each alone in its cell.', [
    ('gl_pedestal', 'The trophy pedestal', 'A carved stone pedestal with a gold trim, knee-to-waist high, its top empty, seen from the game\'s slight three-quarter top-down view.' + ST, 96, 128),
    ('gl_trophy', 'The dragon trophy (on the pedestal)', 'A gold trophy cup with a green dragon coiled round it, larger and finer than the badge, for a pedestal, seen from the game\'s slight three-quarter top-down view.' + ST, 96, 128),
    ('gl_roundel', 'A tapestry roundel frame', 'A round woven frame for a picture on a tapestry: a ring of gold thread with small knots, the middle empty (transparent), seen straight on.' + ST, 128, 128),
    ('gl_roundel_dim', 'A tapestry roundel, not yet woven', 'A faint round outline of loose threads on a tapestry, unfinished, the middle empty (transparent), seen straight on.' + ST, 128, 128)], cols=2, rows=2)
sheet('sc_tl151_birds', 'title', 'The title\'s birds, 6 frames — each alone in its cell.', [('tl_birds2_%d' % (i + 1), 'Birds %d' % (i + 1), 'A small flock of five dark birds flying to the right in a loose V, tiny, frame %d of 6 of their wingbeat (the same five birds in the same places in every frame, only the wings move).%s' % (i + 1, ST), 120, 50) for i in range(6)], cols=3, rows=2, refs=('sc_title2_c',))
sheet('sc_tl151_fish', 'title', 'The title\'s fish, 6 frames — each alone in its cell.', [('tl_fish2_%d' % (i + 1), 'Fish %d' % (i + 1), 'One small silver fish leaping out of lake water and back in: frame %d of 6 (1 the ripple, 2–5 the fish rising and arcing over, 6 the splash ring), always the same fish, small.%s' % (i + 1, ST), 48, 48) for i in range(6)], cols=3, rows=2, refs=('sc_title2_c',))

# ── the new puzzles' pieces and the big set pieces (Kris, round 151: "things that need to be activated in a certain sequence or arrangement,
# like different rope winches needed to get a single bridge to go down, or a series of bridges across multiple barriers … a sequence of mirrors to
# bring light across a long hall … rotating runes in a grid (like a chess board) … with hints … (like a big tapestry somewhere else in the floor).
# ok to request large painted images") ──
TOP = " Seen from the game's slight three-quarter top-down view, matching the reference puzzle pieces." + ST
FL2 = " Seen from straight above like a floor tile, filling its square cell edge to edge, matching the reference floor pieces, crisp edges, no text, no pixel art."
sheet('sc_pz151_bridge', 'dungeon', 'The winch bridge: the great drawbridge (raised, lowered) and its rope winches (slack, wound) — each alone in its cell.', [
    ('pz_dbridge_up', 'Drawbridge — raised', 'A long heavy timber drawbridge standing RAISED upright against a stone gate-arch at the edge of a chasm, iron bands, two thick ropes running from its tip up into the arch.' + TOP, 192, 160),
    ('pz_dbridge_down', 'Drawbridge — lowered', 'The same timber drawbridge LOWERED flat across a chasm (only the bridge drawn, the gap under it transparent), long and narrow, iron bands, ropes slack.' + TOP, 96, 256),
    ('pz_rwinch', 'Rope winch — slack', 'A sturdy wooden rope winch on a stone base, a big spoked wheel, its rope SLACK and loose, a rune plate on the base unlit.' + TOP, 64, 72),
    ('pz_rwinch_on', 'Rope winch — wound', 'The same rope winch with its rope WOUND tight round the drum, the wheel locked by a pawl, its rune plate glowing gold.' + TOP, 64, 72),
    ('pz_plank', 'Walkway — plank bridge', 'A short rope-and-plank walkway section spanning a gap, seen from above, planks running across, rope rails on both sides.' + FL2, 64, 64),
    ('pz_plank_raised', 'Walkway — pulled up', 'The same rope-and-plank walkway pulled up and hanging slack against its far post (the gap open), seen from above.' + FL2, 64, 64)], cols=3, rows=2, refs=('sc_pz147_c',))
sheet('sc_pz151_light', 'dungeon', 'The mirror hall: the light source, the mirror stand in four turns, the light door — each alone in its cell.', [
    ('pz_lsrc', 'Light source', 'A tall carved stone sun-font holding a blazing white-gold crystal that throws a beam of light, on a round dais.' + TOP, 64, 96),
    ('pz_mirror_0', 'Mirror — turned NE', 'A bronze-framed standing mirror on a turning stone base, its face turned toward the upper RIGHT (north-east), a rune ring round the base.' + TOP, 56, 80),
    ('pz_mirror_1', 'Mirror — turned SE', 'The same standing mirror turned toward the lower RIGHT (south-east).' + TOP, 56, 80),
    ('pz_mirror_2', 'Mirror — turned SW', 'The same standing mirror turned toward the lower LEFT (south-west).' + TOP, 56, 80),
    ('pz_mirror_3', 'Mirror — turned NW', 'The same standing mirror turned toward the upper LEFT (north-west).' + TOP, 56, 80),
    ('pz_mirror_lit', 'Mirror — catching the light', 'The same standing mirror blazing with caught light, its face white-gold, light spilling from it.' + TOP, 56, 80),
    ('pz_ldoor', 'Light door — sealed', 'A round stone door set in a wall with a sun-shaped crystal lens at its heart, DARK and sealed.' + TOP, 96, 112),
    ('pz_ldoor_on', 'Light door — open', 'The same round stone door, its sun lens blazing, the door rolled aside to show the way on.' + TOP, 96, 112)], cols=4, rows=2, refs=('sc_pz147_c',))
sheet('sc_pz151_grid', 'dungeon', 'The rune grid: six rune tiles (dark and aligned) — square floor tiles seen from above, each alone in its cell.', [
    ('pz_grune_%d' % (i + 1), 'Grid rune %d' % (i + 1), 'A square carved stone floor tile with one large Norse rune (%s) cut into it, the rune pointing clearly UP (it will be turned in quarter turns), dark and quiet.%s' % (r, FL2), 64, 64) for i, r in enumerate(['an arrow-like Tiwaz', 'a branching Algiz', 'a diamond Ingwaz', 'a hooked Fehu', 'a lightning Sowilo', 'an eye-like Dagaz'])] +
    [('pz_grune_lit', 'Grid rune — aligned', 'A square floor tile glow: a soft square frame of gold light with a little sparkle, meant to be laid over a rune tile that is turned the right way (transparent in the middle).' + FL2, 64, 64),
     ('pz_grune_turn', 'Grid rune — turning plate', 'A round iron turning-plate with an arrow, set into a floor tile, used to turn the rune on it (transparent outside the plate).' + FL2, 64, 64)], cols=4, rows=2, refs=('sc_pz147_c',))
sheet('sc_pz151_hint', 'dungeon', 'The hint tapestry for the rune grid and other floor clues — each alone in its cell.', [
    ('pz_hint_tapestry', 'Hint tapestry (blank)', 'A LARGE woven wall tapestry hanging from a carved pole, wine-red with a gold border, its middle a plain woven field left EMPTY (the game weaves the rune pattern onto it), slight folds, seen straight on.' + ST, 192, 224),
    ('pz_hint_tablet', 'Clue tablet', 'A standing stone tablet with lines of carved runes and a small picture, a clue for a puzzle on another floor.' + TOP, 64, 88)], cols=2, rows=1, refs=('sc_pz147_c',))
sheet('sc_deep151', 'dungeon', 'Big set pieces for the deep: roots coming down, the sky through the roof, the pit\'s edge — each alone in its cell.', [
    ('dp_roots_1', 'Roots coming down — 1', 'A great curtain of ancient tree roots hanging down from a cave roof, thick twisted roots and fine hair-roots, a few glowing motes, wide and tall, the roof itself not drawn.' + TOP, 320, 360),
    ('dp_roots_2', 'Roots coming down — 2', 'Another curtain of hanging roots, thinner and more tangled, with a few small glowing mushrooms on them.' + TOP, 256, 320),
    ('dp_skyshaft', 'Open sky in the hall', 'A broad shaft of soft daylight falling from an opening in a hall\'s roof onto the floor: a pale gold column of light with dust motes and a few falling leaves, transparent around it, no floor drawn.' + ST, 320, 420),
    ('dp_pit_edge', 'The pit\'s edge', 'A wide ragged rock edge of a deep pit seen from above, the rim of rock and moss along the top of the cell, falling away to darkness below (the dark part transparent).' + ST, 384, 160)], cols=2, rows=2, refs=('sc_pz147_c',))
open(os.path.join(R, 'src', 'js', '07zt52-art-r151.js'), 'w', encoding='utf-8').write('// 07zt52-art-r151.js — round 151 (made by tools/world/r151_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[151]=ZSCN.WAVES[151]||"Round 151"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r151.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
