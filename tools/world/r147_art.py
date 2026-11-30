#!/usr/bin/env python3
"""Round 147 — the paintings for the remade Gildenmark sites (doc 108): each site's own stairs, its puzzle pieces and key object, the shared
pieces (cabinet, rune-stone, winch, blocks), the realm sites' grand entrances (D) and the realms' great banners (A).
Writes src/js/07zt44-art-r147.js and sprites/requests/r147.txt."""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ST = (" Hand-painted Norse storybook style, crisp edges, the same slight three-quarter top-down view as the reference, alone and centered in its "
      "cell on a transparent background, its base at the bottom of the cell, no ground, no cast shadow, no text, no pixel art.")
S = []
def sheet(sid, fam, title, items, cols=3, rows=2, refs=('sc_dng_3',), kind='obj'):
    S.append({'id': sid, 'wave': 147, 'fam': fam, 'kind': kind, 'cols': cols, 'rows': rows, 'size': '1536x1024', 'refs': list(refs), 'title': title,
              'items': [[i, t, p + ST, w, h] for i, t, p, w, h in items]})
# ── each site's own stairs (doc 103 ✓): "up" is the way you came, "down" the way on (up a tower, down a dungeon) ──
STAIRS = [('silverwood', 'Silverwood Palace', 'living silver birch roots grown into steps, pale silver bark, small violet-shaded leaves along the edges', 'climbing up into the silver canopy'),
          ('sunken_courtyard', 'the Sunken Courtyard', 'old marble steps half buried in packed earth, roots across them, a broken mosaic border', 'leading down into the earth'),
          ('elven_library', 'the Leafbound Library', 'a curving wooden stair wound with green vines, a rail of carved book spines', 'climbing up to the next gallery'),
          ('hyrule_keep', 'the Pale Keep', 'pale limestone steps with grass growing through the cracks, an iron handrail', 'climbing up the keep'),
          ('mushroom_forest', 'the Toadstool Deep', 'giant shelf mushrooms in teal and pink forming steps, glowing faintly', 'leading down into the glowing deep')]
it = []
for d, n, look, on in STAIRS:
    it.append(('st_%s_up' % d, 'Stairs back — %s' % n, 'A short flight of stairs for %s, the way back: %s.' % (n, look), 96, 84))
    it.append(('st_%s_down' % d, 'Stairs on — %s' % n, 'A short flight of stairs for %s, %s: %s, a soft glow from beyond.' % (n, on, look), 96, 84))
sheet('sc_st147_a', 'dungeon', 'Each remade site\'s own stairs (part 1) — each pair alone in its cell on a transparent background.', it[:6], refs=('sc_dng_2',))
sheet('sc_st147_b', 'dungeon', 'Each remade site\'s own stairs (part 2) — each alone in its cell on a transparent background.', it[6:], cols=2, rows=2, refs=('sc_dng_2',))
# ── the puzzle pieces ──
PZ = [('pz_wake_silverwood', 'A sleeping silver birch', 'A slender young birch tree, its bark dull grey, its leaves black-violet and drooping, a pool of violet shade at its roots', 64, 120),
      ('pz_wake_silverwood_on', 'A woken silver birch', 'The same slender young birch tree woken: bright silver-white bark with dark marks, silver-green leaves glowing softly, tiny silver moths around it', 64, 120),
      ('pz_wake_sunken_courtyard', 'A shackled court dancer', 'A short stone post with an iron shackle and chain; a slim court dancer in a faded rose dress chained to it, kneeling with head bowed, a little mud on the hem', 64, 88),
      ('pz_wake_sunken_courtyard_on', 'The dancer freed', 'The same short stone post, its iron shackle broken open on the ground, a few rose petals scattered, no one there', 64, 88),
      ('pz_verse_elven_library', 'A lectern with a lost verse', 'A carved wooden lectern with one large glowing green leaf lying on it as a page, faint golden runes on the leaf', 56, 80),
      ('pz_verse_elven_library_on', 'The empty lectern', 'The same carved wooden lectern, empty, a few small fallen leaves', 56, 80)]
sheet('sc_pz147_a', 'dungeon', 'Puzzle pieces for the remade Gildenmark sites (part 1) — each alone in its cell on a transparent background.', PZ)
PZ2 = [('pz_winch', 'A gatehouse winch', 'A heavy wooden winch wheel with four spokes on a stone base, an iron chain wound up from it, the wheel locked', 64, 80),
       ('pz_winch_on', 'The winch turned', 'The same heavy wooden winch wheel turned, the iron chain wound tight around it, a wedge holding it', 64, 80),
       ('pz_sitekey_silverwood', 'The moth-lantern', 'A small silver lantern with glowing silver moths fluttering inside it, standing on a low carved stone pedestal', 48, 72),
       ('pz_sitekey_sunken_courtyard', 'The goblin\'s iron bar', 'A crude iron pry bar leaning against a small goblin crate bound with rope', 56, 64),
       ('pz_sitekey_mushroom_forest', 'A fairy\'s light', 'A tiny glowing fairy light in a little glass bell jar, standing on a toadstool stump with teal gills', 48, 64),
       ('pz_rune', 'A rune-stone', 'A knee-high standing stone with one carved rune glowing pale blue in it, moss at its foot', 48, 64)]
sheet('sc_pz147_b', 'dungeon', 'Puzzle pieces and key objects (part 2) — each alone in its cell on a transparent background.', PZ2)
PZ3 = [('pz_rune_on', 'The rune-stone, stilled', 'The same knee-high standing stone, its carved rune dark and quiet, moss at its foot', 48, 64),
       ('pz_cab', 'A cabinet', 'A tall narrow wooden cabinet with two carved doors, closed, iron hinges, standing against a wall', 56, 84),
       ('pz_cab_on', 'The cabinet, open', 'The same tall narrow wooden cabinet with both doors open, empty shelves inside', 56, 84),
       ('pz_block_sunken_courtyard', 'A goblin spoil cart', 'A heavy square goblin spoil cart heaped with earth and broken stone, small wooden wheels, seen square-on', 64, 64),
       ('pz_block', 'A stone block', 'A heavy square block of carved stone with a worn rune on its side, seen square-on', 64, 64)]
sheet('sc_pz147_c', 'dungeon', 'Puzzle pieces (part 3) — each alone in its cell on a transparent background.', PZ3)
# ── D: the realm sites' grand entrances (eight) ──
EN = [('silverwood', 'Silverwood Palace', 'a palace of pale silver birch trunks grown together into towers, moth-light lanterns at the gate, violet shade under the arches'),
      ('sunken_courtyard', 'the Sunken Courtyard', 'a great marble archway half sunk in a grassy mound, steps going down into the earth, roots and goblin scaffolding around it'),
      ('frost_cathedral', 'Rimehall', 'a cathedral of blue ice with a tall bell tower, cracks flashing white, a storm cloud over its spire'),
      ('lake_ring', 'the Ringmere', 'a round stone gatehouse at the edge of dark water, old sluice gates and reeds, a ring of drowned pillars'),
      ('observatory', 'the Starlit Observatory', 'a dwarven tower of brass and stone on a crag, a great lens dome at the top, copper coils crackling with lightning'),
      ('bone_pit', 'Bonedeep', 'the vast skull of an ancient dragon half buried in rock as the gateway, its jaws the door, shadow inside'),
      ('dawn_sanctum', 'the Dawn Sanctum', 'a tower of black obsidian round a living flame, braziers burning up its sides, the flame visible at the top'),
      ('lava_archipelago', 'the Molten Isles', 'a basalt gate between two lava falls, glowing veins in the rock, a bridge over the molten moat')]
ENI = [('en_grand_%s' % d, 'Grand entrance — %s' % n, 'The grand entrance to %s, one of the realm\'s own adventure sites — bigger and grander than an ordinary site: %s; gilded trim and the realm\'s great banner flying from it.' % (n, look), 200, 300) for d, n, look in EN]
sheet('sc_engrand_a', 'entrance', 'Grand entrances for the realm\'s own adventure sites (part 1) — each alone in its cell on a transparent background.', ENI[:4], cols=2, rows=2, refs=('sc_ent_tower',), kind='bld')
sheet('sc_engrand_b', 'entrance', 'Grand entrances for the realm\'s own adventure sites (part 2) — each alone in its cell on a transparent background.', ENI[4:], cols=2, rows=2, refs=('sc_ent_tower',), kind='bld')
# ── A: the realms' great banners ──
BAN = [('wb_banner_1', 'The Gildenmark\'s great banner', 'a green swallowtail banner with a golden crown of wheat ears'),
       ('wb_banner_2', 'Fernheim\'s great banner', 'a deep-blue swallowtail banner with a silver fern over wavy water lines'),
       ('wb_banner_3', 'Cragland\'s great banner', 'an ochre swallowtail banner with a dark mountain and a crossed hammer'),
       ('wb_banner_4', 'Cinderheim\'s great banner', 'a red-orange swallowtail banner with a golden flame')]
sheet('sc_banner147', 'entrance', 'The four realms\' great banners on tall poles — each alone in its cell on a transparent background.', [(i, t, 'A tall wooden pole with a gilded finial flying %s, the cloth lifting in the wind.' % d, 50, 120) for i, t, d in BAN], cols=4, rows=1, refs=('sc_ent_tower',))
open(os.path.join(R, 'src', 'js', '07zt44-art-r147.js'), 'w', encoding='utf-8').write('// 07zt44-art-r147.js — round 147 (made by tools/world/r147_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[147]=ZSCN.WAVES[147]||"Round 147"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r147.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
