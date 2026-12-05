#!/usr/bin/env python3
"""Round 157 — paintings asked.
 · Light sources, a large round to review (Kris on the village at night: "We should also do a very large round of new painted images for light
   sources to review"): 10 sheets × 8 — street lamps, wall torches and sconces, dungeon braziers, rune lamps and glowing rune-stones, lanterns,
   crystals by element, glowing plants and fungi, lava cracks and vents, candles and candelabras, magic lights (orbs, wisp lamps). Each lit, its
   glow soft and painted round it, alone on transparent.
 · Wall fronts per realm (Kris ✓ "wall_paint" and on the walls: "let's plan for 4 … we might need to get more realistic painted images for walls"):
   6 sheets × 8 — left end, three middles, right end, inner corner, an arch and a pillar — stone, ice, ember rock, timber, crystal cave, roots.
 · The title (Kris: "give each animal 6 different movement types … the owl need to move its head only, and more often … should also not look
   straight at you as the default … the fox needs to not be looking at you as the default, make it look around more often … birds need to flap
   their wings"): three more movements per animal (d, e, f — 8 frames each, the first frame a new resting pose looking aside), and the birds'
   wingbeat redone with the wings clearly up and down.
Writes src/js/07zt57-art-r157.js and sprites/requests/r157.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
S = []
def sheet(sid, fam, title, items, cols, rows, refs, kind='obj'):
    S.append({'id': sid, 'wave': 157, 'fam': fam, 'kind': kind, 'cols': cols, 'rows': rows, 'size': '1536x1024', 'refs': list(refs), 'title': title, 'items': [list(x) for x in items]})
LIT = (' Lit and glowing, its light painted as a soft warm (or its own colour) glow round the flame or crystal, the object itself crisp; seen from the game\'s'
       ' slight three-quarter top-down view, hand-painted Norse storybook style matching the attached scenery, alone and centred on a transparent background,'
       ' no ground, no shadow, no text, no pixel art.')
L = {
 'lamps': ('Street lamps and lamp posts for the village at night', ['tall iron lamp post with a square glass lantern', 'carved wooden lamp post with a hanging lantern', 'twin-armed iron lamp post', 'short stone bollard lamp', 'rune-carved stone post with a glowing teal rune lantern', 'leaning old lamp post wrapped in ivy', 'harbour lamp post with a ship\'s lantern', 'tall festival pole hung with three paper lanterns']),
 'sconces': ('Wall torches and sconces for dungeon walls', ['iron wall sconce with a burning torch', 'stone bracket with a fire bowl', 'dragon-head bronze sconce breathing a small flame', 'rune-lit wall lamp glowing teal', 'frost sconce with a pale blue flame', 'ember-rock sconce with a red-orange flame', 'wooden bracket with a hanging oil lantern', 'crystal sconce holding a glowing violet crystal']),
 'braziers': ('Braziers for halls and dungeons (indoor)', ['tall iron tripod brazier', 'low stone fire bowl', 'bronze brazier with dragon feet', 'rune-ringed brazier with teal soulfire', 'frost brazier with pale blue flame', 'obsidian brazier with red ember fire', 'hanging chain brazier', 'great hall brazier on a carved pedestal']),
 'runelamps': ('Rune lamps and glowing rune-stones', ['standing rune-stone with glowing teal runes', 'small rune lamp on a stone post', 'floor rune circle glowing gold', 'rune pillar with a glowing band', 'broken rune-stone still glowing faintly', 'rune-carved menhir glowing violet', 'waystone with a glowing eye rune', 'rune lantern hanging from an iron hook']),
 'lanterns': ('Lanterns (hanging and standing)', ['paper lantern, warm', 'iron cage lantern', 'glass ship\'s lantern', 'pumpkin-coloured festival lantern', 'stone garden lantern', 'lantern on a short staff stuck in the ground', 'string of three small lanterns', 'moth-winged fairy lantern glowing green']),
 'crystals': ('Glowing crystals by element', ['teal crystal cluster', 'pale blue ice crystal cluster', 'violet amethyst cluster', 'golden sun crystal', 'red ember crystal', 'green moss crystal', 'crystal vein in a rock face', 'single tall crystal spire']),
 'plants': ('Glowing plants and fungi', ['cluster of glowing blue mushrooms', 'glow-moss patch on a rock', 'lantern lilies on a pad', 'glowing fern', 'bioluminescent reeds', 'glowing toadstool ring', 'firefly bush', 'glowing vine on a stone']),
 'lava': ('Lava cracks, vents and fire pits', ['lava crack in dark rock', 'small lava pool', 'steam vent glowing orange', 'fire pit ringed with stones', 'cooling lava rock with a red glowing core', 'lava fall into a basin', 'ember-strewn ash patch', 'magma geyser mouth']),
 'candles': ('Candles and candelabras', ['three-branch iron candelabra', 'tall church-style candle stand', 'cluster of melting candles on a stone', 'skull candle holder', 'hanging ring chandelier', 'wall candle bracket', 'lantern of candles in a niche', 'floor candelabra with seven candles']),
 'magic': ('Magic lights', ['floating glowing orb', 'wisp in a glass lamp', 'rune orb on a pedestal', 'floating ring of little lights', 'glowing seed pod', 'star-fragment in an iron cradle', 'moonstone on a plinth glowing pale', 'aurora-coloured crystal lamp'])}
for k, (title, names) in L.items():
    sheet('sc_lt157_' + k, 'scenery', 'Light sources to review — ' + title + ' (8 takes).', [('lt7_%s_%d' % (k, i + 1), n.capitalize(), 'A ' + n + '.' + LIT, 96, 128) for i, n in enumerate(names)], 4, 2, ('sc_vill_core_1', 'sc_int_library_grow'))
WALL = (' A front face of a dungeon wall, seen straight on from the game\'s slight three-quarter top-down view: realistic, solid, with depth — chiselled'
        ' blocks with bevelled edges and mortar, top edge catching the light from above, the foot darker; seamless left and right so pieces tile in a row;'
        ' hand-painted, more realistic than storybook, matching the attached site art; alone on a transparent background, no text, no pixel art.')
REALM = [('stone', 'grey castle stone'), ('ice', 'blue-white ice blocks with frost'), ('ember', 'dark ember rock with red cracks'), ('timber', 'dark timber planks and beams over a stone base'), ('crystal', 'cave rock with violet crystal veins'), ('roots', 'earth wall woven with old roots')]
PIECES = ['left end', 'middle', 'middle (variant)', 'middle (cracked)', 'right end', 'inner corner', 'arched doorway', 'pillar']
for k, look in REALM:
    sheet('sc_wf157_' + k, 'site', 'Wall fronts — ' + look + ': 8 pieces that tile in a row.', [('wf7_%s_%d' % (k, i + 1), '%s — %s' % (k, p), 'Wall front, %s: %s.%s' % (p, look, WALL), 128, 96) for i, p in enumerate(PIECES)], 4, 2, ('sc_ent_dungeon', 'sc_int_wall'), kind='tile')
HOLD = (" STRICT: every cell shows the SAME animal at EXACTLY the same size, in exactly the same place in its cell, its feet (or body) on the same line —"
        " like frames of one animation filmed with a locked camera; only the moving part changes. Match the attached title painting's animal and the attached"
        " sheets' frames (same size, same place). Alone on a transparent background, no ground, no branch, no shadow, no text, no pixel art.")
AN = [('hare', 'the small white snow hare (lower left of the painting)', [('nose', 'its nose twitching and whiskers quivering, head still'), ('look', 'turning its head slowly to look left, then right, then back'), ('ears', 'one ear flicking round toward a sound, then the other')], 'sitting with its head turned to the side, looking away from the viewer'),
      ('fox', 'the small orange fox (lower right)', [('lookl', 'turning its head to look left into the distance and back'), ('lookr', 'turning its head to look right and up at the sky, then back'), ('sniff', 'lowering its nose to sniff the grass, ears forward')], 'sitting with its head turned to the side, looking away from the viewer — NOT at the viewer'),
      ('owl', 'the small brown owl on its branch (far right) — draw ONLY the owl, NOT the branch', [('turn', 'turning ONLY its head slowly far to one side and back — the body stays perfectly still'), ('tilt', 'tilting ONLY its head side to side, curious — the body stays still'), ('blink', 'a slow blink and a small head bob — the body stays still')], 'sitting with its head turned to the side in profile, looking away from the viewer — NOT at the viewer')]
for k, who, moves, rest in AN:
    items = []
    for m, (mk, desc) in zip('def', moves):
        items += [('tl5_%s_%s%d' % (k, m, i + 1), '%s — %s %d' % (k, mk, i + 1), 'Only %s: frame %d of 8 of %s. Frame 1 is its resting pose: %s.%s' % (who, i + 1, desc, rest, HOLD), 64, 64) for i in range(8)]
    sheet('sc_tl157_' + k, 'title', "The title's %s: three more small movements (8 frames each, rows of 8: d, e, f); each starts from a resting pose looking away." % k, items, 8, 3, ('sc_title2_c', 'sc_tl153_' + k, 'sc_tl156_' + k))
sheet('sc_tl157_birds', 'title', "The title's birds, the wingbeat redone: 12 frames with the wings clearly moving — fully up (1–3), sweeping down (4–6), fully down (7–9), rising (10–12).",
      [('tl5_birds_%d' % (i + 1), 'Birds %d' % (i + 1), 'A small flock of five dark birds flying to the right in a loose V, frame %d of 12 of ONE full wingbeat: the wings clearly %s on every bird (big, obvious wing movement).%s' % (i + 1, ['raised high', 'raised high', 'starting down', 'halfway down', 'sweeping down', 'nearly down', 'fully down', 'fully down', 'starting up', 'halfway up', 'rising', 'nearly up'][i], HOLD.replace('animal', 'flock')), 120, 50) for i in range(12)], 4, 3, ('sc_title2_c', 'sc_tl153_birds'))
open(os.path.join(R, 'src', 'js', '07zt57-art-r157.js'), 'w', encoding='utf-8').write('// 07zt57-art-r157.js — round 157 (made by tools/world/r157_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[157]=ZSCN.WAVES[157]||"Round 157"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r157.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
