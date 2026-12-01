#!/usr/bin/env python3
"""Round 149 — the paintings asked for this round:
 · every adventure site's OWN cabinet (closed / open) and OWN rune-stone (lit / stilled), in its visual theme and saga (Kris: "the cabinets and
   rune-stones always look the same. let's order unique ones design for each site, per its visual themes and saga") — 53 sites × 4;
 · the four great spirits the dungeon bosses held (Hildr, Ulfrun, Old Grimmar, Eldis), freed, for their talk;
 · (the toilers and the forge rehaul wait for Kris's picks in the Lab).
The game already looks for pz_cab_<site> / pz_rune_<site> (+_on) before the shared ones (27zzg ZS147G.img), so each is used the moment it is in.
Writes src/js/07zt50-art-r149.js and sprites/requests/r149.txt."""
import json, os, re
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ST = (" Hand-painted Norse storybook style, crisp edges, the same slight three-quarter top-down view as the reference, alone and centered in its "
      "cell on a transparent background, its base at the bottom of the cell, no ground, no cast shadow, no text, no pixel art.")
S = []
def sheet(sid, fam, title, items, cols=4, rows=3, refs=('sc_pz147_c',), kind='obj'):
    S.append({'id': sid, 'wave': 149, 'fam': fam, 'kind': kind, 'cols': cols, 'rows': rows, 'size': '1536x1024', 'refs': list(refs), 'title': title,
              'items': [[i, t, p + ST, w, h] for i, t, p, w, h in items]})
TRAP = {'shade': 'violet shade-light', 'bog': 'murky green bog-light', 'spikes': 'cold iron-grey light', 'rubble': 'dusty amber light', 'icicles': 'icy white-blue light',
        'spark': 'crackling electric-blue light', 'spores': 'soft pink and teal spore-light', 'flame': 'orange ember-light'}
# ── the twenty realm sites: (id, name, cabinet, rune-stone, trap) ──
SITES = [
 ('silverwood', 'Silverwood Palace', 'grown from living silver birch, its two doors bark-panelled with carved moths, a little moth-lantern hook on top', 'a pale silver birch stump-stone with a carved moth rune', 'shade'),
 ('sunken_courtyard', 'the Sunken Courtyard', 'a toppled marble court niche turned cupboard by goblins, rough plank doors lashed on with rope, a broken mosaic edge', 'a cracked marble column drum with a dancer rune, roots over it', 'rubble'),
 ('elven_library', 'the Leafbound Library', 'a tall carved bookcase-cabinet of honey-coloured wood, its doors made of living leaves pressed like pages, vines over the crown', 'a reading-stone shaped like an open stone book, one rune on its page', 'spark'),
 ('hyrule_keep', 'the Pale Keep', 'a pale limestone wall-press with an iron-bound oak door pair, a little arrow-slit in the side, grass in the cracks', 'a small pale limestone milestone with a gatehouse rune', 'spikes'),
 ('mushroom_forest', 'the Toadstool Deep', 'a hollow giant toadstool stalk with two curved cap-doors, teal gills inside, faint pink glow', 'a squat mushroom-capped stone with a spiral rune', 'spores'),
 ('frost_cathedral', 'Rimehall', 'an ice-blue reliquary cabinet of frosted pine with a little bell carved over its doors, icicles on its crown', 'a frost-rimed stone with a bell rune', 'icicles'),
 ('lake_ring', 'the Ringmere', 'a reed-thatched storehouse chest-cabinet on stilts, wet dark wood, a fishing net hung on its side', 'a moss-slick lake stone with a ripple rune', 'bog'),
 ('moonglass', 'Moonglass Spire', 'a slim cabinet of dark wood with moon-glass mirror doors in silver frames, a crescent finial', 'a smooth moonstone pillar with a crescent rune', 'shade'),
 ('crystal_grotto', 'Glimmerdeep', 'a cabinet cut into a block of blue crystal-veined rock, crystal shard handles, a soft inner glow', 'a crystal-studded rock with a chime rune', 'icicles'),
 ('root_hollow', 'Root Hollow', 'a cupboard woven from thick gnarled roots, earthen doors, a sap-pot hook, little gnaw marks on its edge', 'a root-gripped earth stone with a knot rune', 'bog'),
 ('observatory', 'the Starlit Observatory', 'a brass-and-walnut astronomer\'s cabinet with star-chart doors and a small lens set in the crown', 'a stone pedestal with a star rune and a tiny brass orrery ring', 'spark'),
 ('bone_pit', 'Bonedeep', 'a cabinet built of great dragon ribs and slate slabs, a bone latch', 'a weathered vertebra stone with a claw rune', 'spikes'),
 ('sky_cloister', 'the Sky Cloister', 'a white monk\'s alms-cupboard with cloud-carved doors and a little wind-bell on its peak', 'a wind-worn white stone with a cloud rune, a prayer ribbon tied round it', 'spark'),
 ('rivendell', 'the Dusk Hall', 'a graceful guest-hall cabinet of pale wood with flowing elven-style arches, a waterfall carving', 'a mossy river stone with a dusk-star rune', 'rubble'),
 ('pillared_hall', 'the Hundred Pillars', 'a cabinet cut into a squat pillar stump, fluted stone, bronze doors', 'a broken fluted column end with a pillar rune', 'rubble'),
 ('dawn_sanctum', 'the Dawn Sanctum', 'a sun-gilded shrine cabinet of red lacquer and bronze, a little brazier dish on its crown', 'a dark basalt stone with a sun-flame rune', 'shade'),
 ('lava_archipelago', 'the Molten Isles', 'a squat basalt strongbox-cabinet with iron straps, cooled lava dripping down its sides', 'a black basalt chunk with a glowing vent rune', 'flame'),
 ('reflecting_hall', 'the Still Hall', 'a black glass cabinet with polished obsidian doors that reflect a little', 'a black glass obelisk-stone with a mirror rune', 'shade'),
 ('boulder_field', 'Tumblestone', 'a giant\'s game-box carved from a boulder, its lid-doors marked with board-game squares', 'a scorched round stone like a giant\'s game piece, a rune on top', 'flame'),
 ('spiral_chasm', 'the Winding Deep', 'a ledge-cut niche cabinet of red-glowing rock with an iron grille door, a small beacon dish on top', 'a ledge stone with a spiral rune, red light from below', 'flame')]
items = []
for d, n, cab, rune, trap in SITES:
    items += [('pz_cab_%s' % d, 'Cabinet — %s' % n, 'The hidden-room key cabinet of %s, standing against a wall, CLOSED: %s.' % (n, cab), 56, 84),
              ('pz_cab_%s_on' % d, 'Cabinet open — %s' % n, 'The same cabinet of %s, both doors OPEN, empty inside: %s.' % (n, cab), 56, 84),
              ('pz_rune_%s' % d, 'Rune-stone — %s' % n, 'The trap\'s rune-stone of %s, knee-high, its rune GLOWING with %s: %s.' % (n, TRAP[trap], rune), 48, 64),
              ('pz_rune_%s_on' % d, 'Rune-stone stilled — %s' % n, 'The same rune-stone of %s, its rune DARK and quiet now, the light gone: %s.' % (n, rune), 48, 64)]
# ── the sixteen mage towers: each in its master's look (07zm) ──
src = open(os.path.join(R, 'src', 'js', '07zm-mage-towers.js'), encoding='utf-8').read()
MT = re.findall(r"\['([a-z_]+)',(\d),'((?:[^'\\]|\\.)*)','[a-z_]+','[a-z_]+','[a-z_]+','((?:[^'\\]|\\.)*)','((?:[^'\\]|\\.)*)',\[.*?\],\s*'[^']*',\s*\[.*?\],'((?:[^'\\]|\\.)*)'\]", src, re.S)
TR = {1: 'spark', 2: 'spark', 3: 'spark', 4: 'spark'}
for key, q, name, master, title, look in MT:
    name = name.replace("\\'", "'"); look = look.replace("\\'", "'"); d = 'mage_' + key
    items += [('pz_cab_%s' % d, 'Cabinet — %s' % name, 'The key cabinet of %s, a mage\'s tower (%s, %s: %s), CLOSED: a tall arcane cabinet in that mage\'s colours and craft, runes of their magic on the doors.' % (name, master.replace("\\'", "'"), title, look), 56, 84),
              ('pz_cab_%s_on' % d, 'Cabinet open — %s' % name, 'The same arcane cabinet of %s, both doors OPEN, empty shelves, a faint glow of its magic inside.' % name, 56, 84),
              ('pz_rune_%s' % d, 'Rune-stone — %s' % name, 'The trap\'s rune-stone of %s, a mage\'s ward-stone in the master\'s colours, its rune GLOWING with crackling light of the tower\'s magic.' % name, 48, 64),
              ('pz_rune_%s_on' % d, 'Rune-stone stilled — %s' % name, 'The same ward-stone of %s, its rune DARK and quiet now.' % name, 48, 64)]
# ── the twelve castle isles and the five familiar isles ──
CAST = [('castle_q1_b', 'Thornwood Isle', 'a bramble-wrapped oak press with thorn-iron hinges', 'spikes'), ('castle_q1_c', 'Sunflower Isle', 'a sunny painted chateau armoire with sunflower panels', 'spikes'),
        ('castle_q1_d', 'Millwind Isle', 'a flour-dusted miller\'s cupboard with a little sail-wheel carving', 'spikes'), ('castle_q2_b', 'Lotus Isle', 'a lacquered teal cabinet with lotus-flower doors', 'bog'),
        ('castle_q2_c', 'Abbey Isle', 'a drowned abbey\'s vestry cupboard, waterlogged dark oak, a small iron cross-rune', 'bog'), ('castle_q2_d', 'Tangle Isle', 'a mangrove-root cabinet grown round a sea chest', 'bog'),
        ('castle_q3_b', 'Anvil Isle', 'a dwarven iron-banded strong cabinet with rivets and a hammer crest', 'icicles'), ('castle_q3_c', 'Glacier Isle', 'a frost queen\'s ice-crystal armoire', 'icicles'),
        ('castle_q3_d', 'Eyrie Isle', 'a cliff-eyrie cupboard of weathered wood with roc feathers carved on it', 'icicles'), ('castle_q4_b', 'Obsidian Isle', 'a jailer\'s black obsidian locker with chains', 'flame'),
        ('castle_q4_c', 'Cinder Isle', 'a fire-priest\'s ember-red sanctum cabinet with a flame crest', 'flame'), ('castle_q4_d', 'Bonefall Isle', 'a bone-king\'s cabinet of yellowed bones and charred wood', 'flame'),
        ('isle_1', 'Corsair Isle', 'a smugglers\' sea-cave locker of tarred ship planks with a brass bell', 'spikes'), ('isle_2', 'Bog Isle', 'a warren cupboard of peat and bog-root', 'bog'),
        ('ember_cave', 'the Ember Cave', 'a soot-black miner\'s cupboard by a glowing brazier', 'icicles'), ('isle_3', 'the Ember Crypt', 'a crypt reliquary cupboard with grave-lamp niches', 'icicles'),
        ('isle_4', 'Frost Isle', 'a frozen-flood cabinet locked in clear ice, crystals at its feet', 'flame')]
for d, n, cab, trap in CAST:
    items += [('pz_cab_%s' % d, 'Cabinet — %s' % n, 'The key cabinet of %s, CLOSED: %s.' % (n, cab), 56, 84),
              ('pz_cab_%s_on' % d, 'Cabinet open — %s' % n, 'The same cabinet of %s, both doors OPEN, empty inside: %s.' % (n, cab), 56, 84),
              ('pz_rune_%s' % d, 'Rune-stone — %s' % n, 'The trap\'s rune-stone of %s, knee-high, in the same craft as its cabinet (%s), its rune GLOWING with %s.' % (n, cab, TRAP[trap]), 48, 64),
              ('pz_rune_%s_on' % d, 'Rune-stone stilled — %s' % n, 'The same rune-stone of %s, its rune DARK and quiet now.' % n, 48, 64)]
for k in range(0, len(items), 12):
    sheet('sc_cabrune149_%02d' % (k // 12 + 1), 'dungeon', 'Each adventure site\'s own key cabinet (closed, open) and trap rune-stone (lit, stilled), in that site\'s look (part %d) — each alone in its cell on a transparent background.' % (k // 12 + 1), items[k:k + 12])
# ── the four great spirits the dungeon bosses held (their talk) ──
GS = [('sp_great_1', 'Hildr of the Long Barrow', 'the first queen of the Gildenmark: a tall regal woman spirit with a circlet of gold wheat, long braids and a barrow-queen\'s cloak'),
      ('sp_great_2', 'Ulfrun the Tide-Singer', 'a ship-wife who sang the boats home: a strong woman spirit with sea-spray hair, a shell necklace and a horn, mouth open in song'),
      ('sp_great_3', 'Old Grimmar', 'the stone-cutter who carved the first waystone: a broad old man spirit with a great beard, a chisel and mallet, rune-dust on his apron'),
      ('sp_great_4', 'Eldis Emberheart', 'the last fire-keeper of Cinderheim: a calm woman spirit holding a small bowl of gentle flame, ember-red trims')]
sheet('sc_great149', 'spirit40_1', 'The four great spirits, freed — each alone in its cell on a transparent background, translucent pale-blue light like the reference spirits but grander, each a unique person.',
      [(i, n, 'The great spirit %s, freed and at peace — %s; a translucent figure of glowing pale-blue light with a rune-shaped heart of light, a little larger and more noble than an ordinary spirit.' % (n, d), 72, 104) for i, n, d in GS], cols=4, rows=1, refs=('sc_spirit40_1',))
open(os.path.join(R, 'src', 'js', '07zt50-art-r149.js'), 'w', encoding='utf-8').write('// 07zt50-art-r149.js — round 149 (made by tools/world/r149_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[149]=ZSCN.WAVES[149]||"Round 149"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S) + '); })();\n')
open(os.path.join(R, 'sprites', 'requests', 'r149.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures;', len(MT), 'mage towers')
