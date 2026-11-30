#!/usr/bin/env python3
"""Round 145d — THE INTERIORS, PAINTED (Kris ✓ all 131 proposals in the Interiors study, and his notes on each room: "the seasonal interiors are weird
outside seasonal things. need to remake with seasonal things that would be inside", more of each trade's own furniture in the later stages, and:
"let's remove the pixel rugs, they look weird, and add in painted image rugs for any buildings where this makes sense. for instance for stables, no rugs").
Per building: a sheet of PROSPERITY pieces (the trade's own furniture, filling up as the story goes on), a sheet of five SEASON pieces (things that
belong inside), and — where a rug makes sense — painted rugs (the home's rug changes with the season and lies under the table and chairs).
Writes src/js/07zt42-art-r145-int.js and sprites/requests/r145_int.txt.     python tools/world/r145_int_art.py
"""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OBJ = ("A single painted object for a game room seen from a slight three-quarter top-down view, alone and centred in its cell on a transparent "
       "background, crisp edges, soft shadow under it only. Hand-painted Norse storybook style, warm interior light. No text, no letters, no pixel art. ")
GROW = {
 'tavern': ['a stack of three ale barrels on a wooden rack', 'a long sideboard of hams, cheese wheels, bread loaves and onion strings', 'a big brass-banded ale cask on a carved stand with a tap', 'a crate of wine bottles and a basket of apples', 'a carved high-backed chair with a sheepskin', 'a stew cauldron on a hearth hook with a ladle'],
 'shop': ['a tall shelf FULL of jars, twine, candles and tools', 'a stack of storage crates and grain sacks', 'a glass-fronted case of small goods', 'a wall of hanging baskets and rope coils', 'a barrel of nails and a hanging scale', 'a second shop counter with a ledger and inkpot'],
 'forge': ['a weapon rack full of finished swords and axes', 'a spear and polearm rack', 'a second anvil on a stump with hammers', 'a grindstone wheel on a frame', 'a mail shirt on a wooden stand', 'a coal bin piled high with a shovel'],
 'guild': ['a wall row of members\' painted round shields', 'a straw training dummy with a practice sword', 'a rack of practice weapons', 'a tally board of deeds with pinned notes', 'a cabinet of rare finds behind glass', 'a long table with a carved guild emblem'],
 'quest_board': ['a big notice board crowded with pinned notes', 'a cabinet of pigeonholes full of letters', 'a clerk\'s desk with ledger, quill and a brass bell', 'a pile of thank-you gifts (a basket, a pie, a carved bird)', 'a wall map with pins and strings', 'a reward chest with an iron lock'],
 'stables': ['an empty stall with a low wooden gate and fresh straw (seen from the front, open)', 'a stall with a nameplate and a hay rack (empty, open)', 'a tack wall with saddles and bridles on pegs', 'stacked hay bales', 'oat sacks and a feed bin', 'a reinforced, scorched stone stall for a dragon (empty)'],
 'armory': ['a full plate armor on a wooden stand', 'a rack of round and kite shields', 'a rack of helmets on pegs', 'a mail coat on a mannequin', 'a long armor rack with leather jerkins', 'a polished mirror-shield on a display stand'],
 'clothing': ['a long clothing rack of colorful cloaks and gowns', 'a tall standing mirror in a carved frame', 'a dressed mannequin in an embroidered cloak', 'a wall of colored cloth bolts on shelves', 'a loom with a half-woven cloth', 'a fitting curtain on a wooden frame'],
 'jeweler': ['a LONG glass jewelry display case full of rings and pendants', 'a tall glass cabinet of crowns and necklaces', 'a rack of hanging chains', 'a work bench with a lens lamp and tiny tools', 'a lockbox and a velvet tray of gems', 'a carved display stand with a crown on velvet'],
 'apothecary': ['a tall shelf FULL of glowing colored potion bottles', 'a bubbling brewing cauldron on a fire', 'a second, larger copper cauldron with a stirring paddle', 'a copper-and-glass distilling apparatus', 'a cabinet of small labeled drawers', 'bundles of herbs drying on a wooden rack'],
 'merchant': ['a counter of baked goods: breads, pies and pastries under cloths', 'a stack of crates stamped with four different realm marks', 'spice sacks and a brass scale', 'a counter of exotic goods: carved masks, glass lamps, a parrot cage', 'a rolled-carpet stand', 'a chest of gold coins'],
 'workshop': ['a second workbench with clamps and a half-built clockwork device', 'a drafting table with drawings and a lamp on an arm', 'a lathe', 'a tool wall full of labeled tools', 'shelves of inventions and gears', 'a model of a bridge on a stand'],
 'glimmerhall': ['a painted wooden bench with carved spirit motifs (to replace a pixel bench)', 'a glowing crystal brazier on a stone base (to replace a pixel furnace)', 'a pedestal with a spirit\'s glowing token', 'a ring-stone glowing with soft light', 'a crystal cluster lamp', 'a tall banner of a freed spirit on a stand'],
 'library': ['a tall carved bookshelf FULL of books', 'a second bookshelf with scrolls in pigeonholes', 'a library ladder against a shelf', 'a map table with a globe', 'a reading nook chair with cushions and a lamp', 'a glass case of old rune stones'],
}
SEAS = {   # five indoor pieces per building: the thaw, summer, autumn, winter, the blossom
 'tavern': ['a crock of early greens and a chalked "first ale" cask', 'jugs of berry cider and a bowl of strawberries with wildflowers in a mug', 'hop bines and dried corn sheaves hanging from a beam, with an apple barrel', 'pine boughs on a beam with a steaming spiced-wine cauldron and candles', 'blossom sprigs in bottles and a basket of painted eggs'],
 'shop': ['a seed-packet rack and a barrel of seed potatoes', 'straw hats on pegs and jars of honey', 'pickling crocks and stacked candles with a basket of apples', 'a line of wool mittens and scarves with a small potted fir', 'a ribbon spool rack and moss-lined baskets'],
 'forge': ['ploughshares and garden hoes leaning, being mended', 'sickles and scythes on a rack with a water barrel', 'a pile of horseshoes and a cider jug by the anvil', 'ice skates and sled runners on a bench, a fur cloak on a peg', 'wrought-iron flower holders with blossom'],
 'guild': ['rain cloaks on pegs and muddy boots on a mat', 'waterskins, sun hats and a crate of summer rations', 'a harvest contest board and a basket of apples', 'snowshoes on the wall, furs and a mulled-cider pot', 'blossom garlands on shields and a ribboned dummy'],
 'quest_board': ['a bucket of sand and rain notes', 'a jug of water and a hand fan on the desk', 'sacks of reward grain and a lantern', 'a small iron stove with mittens on it', 'blossom sprigs pinned among notes'],
 'stables': ['a newborn foal\'s soft straw corner with rain blankets drying', 'fly nets on pegs and water buckets', 'hay bales to the beams with carrots and apples in a crate', 'thick mount blankets on pegs and a guarded brazier', 'flower crowns for the mounts on the tack wall'],
 'armory': ['oil pots and rust cloths with soaking leather straps', 'light linen padding on hooks and a water pail', 'hunting leathers and padded gambesons on a rack', 'fur-lined cloaks and hoods with a brazier', 'blossom-painted shields with ribbon tassels'],
 'clothing': ['rain capes and spring-green bolts of cloth', 'straw hats and a fan display with light gowns', 'russet wool shawls, gloves and a yarn basket', 'fur-trimmed cloaks and a line of mittens', 'flower crowns and blossom-embroidered gowns'],
 'jeweler': ['amber and river pearls in a dish', 'sun-catching crystal pendants on a stand', 'harvest brooches with wheat motifs on velvet', 'silver snowflake brooches on a fur-lined tray', 'blossom pins and rose-quartz pieces'],
 'apothecary': ['nettles and wild garlic on drying racks with rain-water jars', 'lavender and chamomile bundles and sun-steeped tinctures', 'mushrooms, rosehips and elderberry syrup jars with a pumpkin', 'pine resin, clove and cinnamon jars with a steaming brew', 'blossom-water bottles and drying petals'],
 'merchant': ['newly arrived open crates with straw', 'silks, fans and a crate of citrus fruit', 'spice sacks, dried fruits, nuts and wine', 'furs and amber from the north on a counter', 'flower seeds and painted pottery with blossom tea'],
 'workshop': ['a half-built kite and new timber', 'a fan contraption and wind chimes', 'mill gears and harvest tools on a bench', 'a sled being built and toys for winter', 'flower-shaped lanterns for the feast'],
 'glimmerhall': ['a basin of melt-water crystals with green shoots', 'warm golden glow-orbs like fireflies', 'amber leaves of light on a stand', 'frosted crystals with snowflake light', 'a blossom of light on a pedestal'],
 'library': ['a vase of first flowers on a reading table', 'light linen and a fan with books of voyages', 'harvest sagas on a stand, candles and apples', 'a warm stove and blankets on a chair', 'blossom on the reading table with feast songs'],
 'house': ['muddy boots, a rain cloak and seeds in a bowl', 'a jug of wildflowers and a light blanket', 'apples, candles and a wool throw', 'a fir sprig, thick quilts and hot stones', 'blossom crowns and petals'],
 'house_hall': ['oiling cloths beside a trophy', 'a jug of wildflowers by the relics', 'a harvest wreath and a bowl of apples', 'pine boughs and a row of candles', 'blossom garlands on the tables'],
}
RUGS = {   # where a rug makes sense (not the stables, not the forge)
 'tavern': ['a large worn red-and-brown woven rug', 'a richer patterned tavern rug with a knotwork border'],
 'shop': ['a plain woven rug', 'a richer rug with a striped border'],
 'guild': ['a long blue rug with a guild emblem', 'a grand red rug with gold knotwork'],
 'quest_board': ['a small worn rug', 'a neat rug with a compass motif'],
 'armory': ['a plain dark rug', 'a rug with crossed-sword motifs'],
 'clothing': ['a colorful woven rug', 'a fine embroidered rug'],
 'jeweler': ['a deep velvet-red rug', 'a gold-trimmed fine rug'],
 'apothecary': ['a green herb-patterned rug', 'a rich rug with potion-bottle motifs'],
 'merchant': ['a patterned rug from far away', 'a grand exotic rug with tassels'],
 'workshop': ['a worn practical rug', 'a rug with gear motifs'],
 'glimmerhall': ['a round rug of starry blue', 'a round rug with glowing spirit patterns'],
 'library': ['a scholarly deep-blue rug', 'a grand rune-bordered rug'],
 'house': ['a rug for the thaw: soft green and grey', 'a rug for summer: light, flowered', 'a rug for autumn: russet and gold', 'a rug for winter: thick red wool with a white pattern', 'a rug for the blossom: pale pink and white'],
 'house_hall': ['a long hall runner rug, deep blue with knotwork', 'a grand round rug with a World Tree pattern', 'a rug of wolf and bear pelts stitched together'],
}
S = []
for b in GROW:
    S.append({'id': 'sc_int_%s_grow' % b, 'wave': 145, 'fam': 'interior', 'kind': 'obj', 'cols': 3, 'rows': 2, 'size': '1536x1024', 'refs': ['sc_if_hearth'] if False else [],
              'title': 'The %s, growing more prosperous — six pieces of its own furniture, each alone in its cell.' % b.replace('_', ' '),
              'items': [['ig_%s_%d' % (b, i + 1), 'Prosperity — %s %d' % (b, i + 1), OBJ + 'The object: ' + d + '.', 240, 220] for i, d in enumerate(GROW[b])]})
for b, L in SEAS.items():
    S.append({'id': 'sc_int_%s_seas' % b, 'wave': 145, 'fam': 'interior', 'kind': 'obj', 'cols': 3, 'rows': 2, 'size': '1536x1024', 'refs': [],
              'title': 'The %s through the seasons — five INDOOR seasonal pieces, each alone in its cell (the sixth cell empty).' % b.replace('_', ' '),
              'items': [['is_%s_%s' % (b, s), 'Season — %s — %s' % (b, s), OBJ + 'An INDOOR seasonal arrangement (nothing that belongs outdoors): ' + d + '.', 240, 200] for s, d in zip(['sp', 'su', 'au', 'wi', 'bl'], L)]})
for b, L in RUGS.items():
    n = len(L); cols = 3 if n > 2 else 2
    S.append({'id': 'sc_int_%s_rugs' % b, 'wave': 145, 'fam': 'interior', 'kind': 'obj', 'cols': cols, 'rows': 2 if n > 3 else 1, 'size': '1536x1024', 'refs': [],
              'title': 'Painted rugs for the %s, seen from above, flat on the floor.' % b.replace('_', ' '),
              'items': [['rg_%s_%d' % (b, i + 1), 'Rug — %s %d' % (b, i + 1), "A painted rug for a game room seen from directly above at a slight angle, lying flat, alone and centred on a "
                         "transparent background, wider than tall (about 3:2), crisp edges. Hand-painted Norse storybook style. No text, no pixel art. The rug: " + d + ".", 300, 200] for i, d in enumerate(L)]})

# THE CRYPT OF ECHOES AS A ROOM (Kris, round 144: the crypt as a walk-in level with boss selection; round 145: "i also still don't see the proposal for
# the crypt as a room"). You walk down from the door on the Green into a vaulted crypt; every guardian you have beaten stands as a stone effigy in its own
# alcove (dark until beaten, glowing after); Tab at an effigy to fight its echo in its own arena; the rune well in the middle starts a gauntlet of all
# the echoes you have woken. Three looks for the room, and its pieces.
CR = [('a', 'The long vaulted hall', "a long vaulted underground crypt hall seen from a three-quarter top-down view, stone arches, two rows of tall empty alcoves along both walls (eight a side), a rune-carved well glowing teal in the middle of the floor, stairs coming down from the top of the picture, braziers, roots through the ceiling"),
      ('b', 'The round crypt of four wings', "a round underground crypt seen from a three-quarter top-down view, a domed ceiling, four short wings off the central chamber (one per realm, each tinted: green meadow, misty marsh, icy crag, ember red), each wing lined with empty alcoves, a glowing rune well in the center, stairs down from the top"),
      ('c', 'The crypt under the World Tree\'s roots', "an underground crypt carved among the giant roots of the World Tree, seen from a three-quarter top-down view, the alcoves are hollows between glowing roots, a pool-like rune well in the center reflecting light, stairs of root and stone coming down from the top")]
for k, n, d in CR:
    S.append({'id': 'sc_crypt_room_%s' % k, 'wave': 145, 'fam': 'rooms', 'kind': 'room', 'cols': 1, 'rows': 1, 'size': '1536x1024', 'refs': [],
              'title': 'The crypt of echoes as a room — option %s: %s.' % (k.upper(), n),
              'items': [['cr145_room_%s' % k, 'Crypt room — %s' % n, "A whole painted game room, edge to edge: %s. Moody torchlight and teal rune-glow, room to walk on the floor. Hand-painted Norse storybook style. No people, no creatures, no text, no letters, no pixel art." % d, 1536, 1024]]})
S.append({'id': 'sc_crypt145_pieces', 'wave': 145, 'fam': 'interior', 'kind': 'obj', 'cols': 3, 'rows': 2, 'size': '1536x1024', 'refs': [],
          'title': 'The crypt of echoes — its pieces, each alone in its cell on a transparent background.',
          'items': [['cr145_alcove_dark', 'Alcove — not yet woken', OBJ + 'A stone alcove with an empty plinth, dark, cobwebs, a faint unlit rune above it.', 200, 260],
                    ['cr145_alcove_lit', 'Alcove — woken', OBJ + 'The same stone alcove, its rune glowing teal, soft light on the empty plinth, ready for an effigy.', 200, 260],
                    ['cr145_effigy_base', 'Effigy stone', OBJ + 'A grey carved stone effigy pedestal with a rune ring around its base, glowing faintly.', 200, 200],
                    ['cr145_well', 'The rune well', OBJ + 'A round stone well carved with runes, its water glowing teal, light rising from it.', 260, 220],
                    ['cr145_brazier', 'Crypt brazier', OBJ + 'An iron brazier on a stone base with blue-white flame.', 160, 220],
                    ['cr145_stairs', 'The way up', OBJ + 'A short flight of worn stone stairs going up into darkness, seen from above.', 240, 220]]})
js = ('// 07zt42-art-r145-int.js — round 145d: the interiors, painted (made by tools/world/r145_int_art.py — edit there).\n'
      '//   .\\tools\\sprites\\paint.ps1 -List r145_int\n'
      '(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[145]=ZSCN.WAVES[145]||"Round 145"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n')
js = js.replace('centred', 'centered')
open(os.path.join(R, 'src', 'js', '07zt42-art-r145-int.js'), 'w', encoding='utf-8').write(js)
open(os.path.join(R, 'sprites', 'requests', 'r145_int.txt'), 'w', encoding='utf-8').write('\n'.join(s['id'] for s in S if not s['id'].startswith('sc_crypt')) + '\n')
open(os.path.join(R, 'sprites', 'requests', 'r145_crypt.txt'), 'w', encoding='utf-8').write('\n'.join(s['id'] for s in S if s['id'].startswith('sc_crypt')) + '\n')
print(len(S), 'sheets,', sum(len(s['items']) for s in S), 'pictures')
