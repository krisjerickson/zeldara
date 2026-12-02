#!/usr/bin/env python3
"""Round 150 — the paintings asked for this round.
 · THE PUZZLE PIECES, PAINTED (Kris: "we need to make painted images for all of our new puzzle things, like these lightning runes"): every
   trap's floor tile in three states (quiet, about to fire, firing) for the eight traps; the pressure plate (up / pressed), the step tile
   (dark / lit), the portcullis and the stair's seal. 27zzp (ZPZ150) uses each the moment it is in.
 · THE TITLE IN LAYERS (Kris ✓ tl_base, tl_animals, tl_mill, tl_floes, tl_falls, tl_aurora, tl_new): one still base without the animals and
   the windmill's sails, and only the living things painted as small loops placed exactly where they belong (doc 112, round 149b).
 · THE TOILERS (Kris ✓ toil_a and toil_b): A — eight shared 4-frame work loops; B — each of the forty at the task of their old trade.
 · THE RETREATS (Kris ✓ arena_flee / flee_more): every form of the forge-masters, Surtharn and Solmyrk that is not the last flees to its next
   arena, like the eight realm bosses — 15 forms.
 · THE GREAT BOSS STAIRS (Kris ✓ arena_stair): 14, one per boss.
Writes src/js/07zt51-art-r150.js and sprites/requests/r150.txt."""
import json, os, re
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ST = (" Hand-painted Norse storybook style, crisp edges, the same slight three-quarter top-down view as the reference, alone and centered in its "
      "cell on a transparent background, no text, no pixel art.")
FLAT = (" Seen from straight above like a floor tile, filling its square cell edge to edge, flat on the ground, hand-painted Norse storybook "
        "style matching the reference floor pieces, crisp edges, no cast shadow, no text, no pixel art.")
S = []
def sheet(sid, fam, title, items, cols=4, rows=3, refs=('sc_pz147_c',), kind='obj', **kw):
    d = {'id': sid, 'wave': 150, 'fam': fam, 'kind': kind, 'cols': cols, 'rows': rows, 'size': '1536x1024', 'refs': list(refs), 'title': title,
         'items': [list(x) for x in items]}
    d.update(kw); S.append(d)

# ── 1 · the puzzle pieces ──
TRAP = [('shade', 'the warlock\'s shade pool: a round stain of violet-black shade on the flagstones',
         'faintly rippling, almost still', 'swelling, its edge creeping outward, violet light rising in it', 'a burst of violet shade-fire and grasping shadow tendrils rising from it'),
        ('bog', 'a patch of sucking bog-mud between cracked flagstones',
         'dull and still, a few bubbles', 'bubbling hard, green bog-light glowing up through it', 'heaving with gurgling green mud and spattering bog-water, sickly green light'),
        ('spikes', 'an iron spike plate set into the floor, a grid of small holes',
         'flush with the floor, the holes dark', 'the spike tips just showing, a cold grey glint, a faint rattle-line', 'sharp iron spikes fully thrust up from every hole'),
        ('rubble', 'a cracked patch of floor under a loose stone ceiling',
         'only cracks and a little dust', 'a darkening circle of falling dust and a shadow of stones above', 'chunks of falling rubble and stone striking the floor in a burst of dust'),
        ('icicles', 'a frosted patch of floor under hanging icicles',
         'rimed with frost, a little ice dust', 'a darkening circle and falling ice glitter, a shadow of icicles above', 'icicles shattering on the floor in a burst of ice shards and frost'),
        ('spark', 'a ring of lightning runes carved in the floor, a circle of angular rune marks',
         'its runes dim and blue-grey', 'its runes glowing bright electric blue, small sparks along the ring', 'a crackling bolt of white-blue lightning arcing across the ring, every rune blazing'),
        ('spores', 'a patch of floor with small glowing mushroom caps around a vent',
         'the caps closed, a faint pink and teal glow', 'the caps puffing small curls of glowing spores', 'a thick cloud of pink and teal dream spores bursting up from the caps'),
        ('flame', 'an iron fire-vent grate in the floor',
         'dark, a dull ember glow deep inside', 'glowing orange through the bars, heat shimmer, a few sparks', 'a roaring jet of orange flame bursting up out of the grate')]
items = []
for k, what, q0, q1, q2 in TRAP:
    for n, (st, word) in enumerate([(q0, 'QUIET'), (q1, 'ABOUT TO FIRE'), (q2, 'FIRING')]):
        items.append(('pz_trap_%s_%d' % (k, n), 'Trap tile — %s — %s' % (k, word.lower()),
                      'One floor tile of a booby trap in an adventure site: %s — %s: %s.%s' % (what, word, st, FLAT), 64, 64))
sheet('sc_pz150_traps_1', 'dungeon', 'The traps\' floor tiles, each in three states (quiet, about to fire, firing) — part 1 — each a square floor tile seen from above.', items[:12])
sheet('sc_pz150_traps_2', 'dungeon', 'The traps\' floor tiles, each in three states (quiet, about to fire, firing) — part 2 — each a square floor tile seen from above.', items[12:])
PIECES = [('pz_plate', 'Pressure plate — up', 'A square stone pressure plate set in the floor, RAISED a finger\'s width above the flagstones, a carved rune circle on it, a thin dark gap all round.' + FLAT, 64, 64),
          ('pz_plate_on', 'Pressure plate — pressed', 'The same square stone pressure plate PRESSED DOWN flush with the floor, its carved rune circle glowing warm gold.' + FLAT, 64, 64),
          ('pz_step', 'Step tile — dark', 'A round stepping tile of smooth stone set in the floor, a carved ring on it, DARK and quiet (the singing-step puzzle).' + FLAT, 64, 64),
          ('pz_step_on', 'Step tile — lit', 'The same round stepping tile, LIT: its carved ring glowing soft gold-white, a gentle shimmer above it.' + FLAT, 64, 64),
          ('pz_portcullis', 'Portcullis — down', 'One section of a heavy iron portcullis, DOWN: a grid of dark iron bars with pointed feet, rivets, a little rust, standing upright in a stone doorway (no wall drawn), seen from the game\'s slight three-quarter top-down view.' + ST, 64, 96),
          ('pz_seal', 'Stair seal', 'A glowing rune seal laid over a stairway opening, seen from straight above: a circle of golden runes and eight short rays, a soft dark centre, as if the stair were sealed by light.' + FLAT, 128, 128)]
sheet('sc_pz150_pieces', 'dungeon', 'The puzzle pieces: pressure plate (up, pressed), step tile (dark, lit), portcullis, stair seal — each alone in its cell.', PIECES, cols=3, rows=2)

# ── 2 · the title in layers (positions in the 1536 × 1024 title painting; the code lays each piece exactly there) ──
TL = {'hare': (210, 815, 70, 70), 'fox': (1150, 830, 80, 62), 'owl': (1428, 768, 68, 74), 'mill': (1245, 122, 100, 100),
      'floes': (230, 560, 300, 210), 'aurora': (480, 0, 860, 110), 'aurora_r': (360, 250, 900, 210),
      'fall_1': (862, 160, 44, 64), 'fall_2': (1192, 120, 30, 56), 'fall_3': (1406, 88, 30, 52), 'fall_4': (1286, 320, 48, 76),
      'fall_5': (1404, 566, 40, 78), 'fall_6': (104, 500, 92, 130), 'fall_7': (52, 322, 44, 70), 'lava': (270, 196, 70, 110)}
TLW = " Match the attached title painting exactly — the same painter's hand, colours, light and line — as if cut from it."
sheet('sc_tl150_base', 'backdrops', 'The title painting once more, without the hare, the fox, the owl and the windmill\'s sails.', [
      ('tl_base', 'The title — the still base', 'The attached painting of Mirror Lake and the World Tree, repainted the same in every detail, composition and colour, '
       'EXCEPT: the white hare on the snowy rocks at the lower left, the fox in the grass at the lower right and the owl on the branch at the far right are gone '
       '(the ground, snow and branch where they were simply continue), and the windmill above the village has its tower and cap but NO SAILS. Nothing else changes.', 1536, 1024)],
      cols=1, rows=1, refs=('sc_title2_c',), kind='room')
AN = [('hare', 'the small white snow hare sitting on the snowy rocks (lower left of the painting)', 'sits and twitches its ears and nose', 'hops a few steps and back'),
      ('fox', 'the small orange fox in the grass (lower right)', 'sits with its tail swishing', 'trots a few steps along the path'),
      ('owl', 'the small brown owl on its branch (far right)', 'blinks and turns its head', 'spreads its wings, flies up and comes back down to the branch')]
for k, who, idle, act in AN:
    x, y, w, h = TL[k]
    its = [('tl_%s_i%d' % (k, i + 1), '%s — idle %d' % (k, i + 1), 'Only %s, as in the attached painting, the same size, pose and light, alone on a transparent background: frame %d of 4 of a loop where it %s.%s' % (who, i + 1, idle, TLW), w, h) for i in range(4)]
    its += [('tl_%s_a%d' % (k, i + 1), '%s — moving %d' % (k, i + 1), 'Only %s, as in the attached painting, the same size and light, alone on a transparent background: frame %d of 6 of a movement where it %s.%s' % (who, i + 1, act, TLW), w * (2 if k == 'owl' else 1), h) for i in range(6)]
    sheet('sc_tl150_%s' % k, 'title', 'The title\'s %s, its own little loops (4 idle frames, 6 moving frames), each alone in its cell.' % k, its, cols=5, rows=2, refs=('sc_title2_c',))
sheet('sc_tl150_mill', 'title', 'The windmill\'s sails, alone, to turn about the hub.', [('tl_mill_sails', 'Windmill sails', 'Only the four sails of the windmill above the village in the attached painting, seen face-on, centered on their hub, alone on a transparent background, no tower.' + TLW, 100, 100)], cols=1, rows=1, refs=('sc_title2_c',))
sheet('sc_tl150_floes', 'title', 'The ice floes of the lake\'s left shore as five separate pieces, each alone in its cell.', [('tl_floe_%d' % (i + 1), 'Ice floe %d' % (i + 1), 'Only one of the flat ice floes floating in the lake near the snowy left shore of the attached painting (floe %d of the five largest, from the top), its own shape, with a thin dark water line round it, alone on a transparent background.%s' % (i + 1, TLW), 80, 48) for i in range(5)], cols=3, rows=2, refs=('sc_title2_c',))
FALLS = [('fall_1', 'the waterfall in the middle of the far shore'), ('fall_2', 'the small high waterfall upper right'), ('fall_3', 'the far waterfall at the upper right edge'),
         ('fall_4', 'the waterfall below the village on the right'), ('fall_5', 'the waterfall on the lower right shore'), ('fall_6', 'the big frozen-blue waterfall on the snowy left shore'),
         ('fall_7', 'the small waterfall high on the left shore'), ('lava', 'the lava fall pouring from the volcano at the upper left')]
fi = []
for k, where in FALLS:
    x, y, w, h = TL[k]
    fi += [('tl_%s_%d' % (k, i + 1), '%s — %d' % (k, i + 1), 'Only %s of the attached painting, as a strip at its exact size: frame %d of 6 of its %s streaks moving downward, the edges soft so it melts into the painting, transparent around it.%s' % (where, i + 1, 'glowing molten' if k == 'lava' else 'white water', TLW), w, h) for i in range(6)]
for n in range(3):
    sheet('sc_tl150_falls_%d' % (n + 1), 'title', 'The title\'s falls as small painted strips, 6 frames each (part %d of 3).' % (n + 1), fi[n * 16:(n + 1) * 16], cols=4, rows=4, refs=('sc_title2_c',))
sheet('sc_tl150_aurora', 'title', 'The aurora in the sky (top row) and its reflection in the lake (bottom row), 4 frames each, to be faded one into the next.',
      [('tl_aurora_%d' % (i + 1), 'Aurora %d' % (i + 1), 'Only the green and violet aurora band in the sky at the top of the attached painting, its own wide strip, frame %d of 4 of it slowly rippling, the stars and sky behind it left out (transparent), soft edges.%s' % (i + 1, TLW), 860, 110) for i in range(4)] +
      [('tl_aurora_r%d' % (i + 1), 'Aurora reflection %d' % (i + 1), 'Only the aurora\'s reflection in the lake of the attached painting, frame %d of 4, the water itself left out (transparent), soft edges.%s' % (i + 1, TLW), 900, 210) for i in range(4)],
      cols=4, rows=2, refs=('sc_title2_c',))
sheet('sc_tl150_life_1', 'title', 'A little more life: a flock of birds crossing the sky (top), a fish leaping in the lake (bottom), 6 frames each.',
      [('tl_birds_%d' % (i + 1), 'Birds %d' % (i + 1), 'A small flock of five dark birds flying in a loose V, tiny against the sky of the attached painting, frame %d of 6 of their wingbeat, alone on a transparent background.%s' % (i + 1, TLW), 120, 50) for i in range(6)] +
      [('tl_fish_%d' % (i + 1), 'Fish %d' % (i + 1), 'A small silver fish leaping out of the lake water and back in, with a ring of splash, frame %d of 6, small as it would be in the attached painting, alone on a transparent background.%s' % (i + 1, TLW), 48, 48) for i in range(6)],
      cols=6, rows=2, refs=('sc_title2_c',))
sheet('sc_tl150_life_2', 'title', 'A little more life: a deer stepping out at the forest edge, 6 frames.',
      [('tl_deer_%d' % (i + 1), 'Deer %d' % (i + 1), 'A small red deer stepping out of the pine forest edge, lowering its head to graze, then lifting it, frame %d of 6, small as it would be in the attached painting, alone on a transparent background.%s' % (i + 1, TLW), 64, 64) for i in range(6)],
      cols=3, rows=2, refs=('sc_title2_c',))

# ── 3 · the toilers ──
SPB = " A translucent bound spirit: a person of pale-blue glowing light like the reference spirits, faint chains of dark iron at the ankles, weary, the hot orange light of the forge on one side."
TASKS = [('pick', 'swinging a pick at a glowing ore vein in the rock'), ('haul', 'hauling a basket of glowing ore on its back, bent under it'),
         ('cart', 'pushing a small iron ore cart along a rail'), ('bellows', 'pumping a great leather forge bellows with both arms'),
         ('anvil', 'hammering at a small anvil, sparks flying'), ('bucket', 'carrying a heavy bucket of quench water'),
         ('winch', 'turning a chained winch wheel'), ('slag', 'shovelling slag into a cart')]
for n in range(4):
    its = []
    for k, d in TASKS[n * 2:n * 2 + 2]:
        its += [('toil_%s_%d' % (k, i + 1), 'Toil — %s %d' % (k, i + 1), 'A bound spirit at work in a fire giant\'s forge, %s, frame %d of a 4-frame loop.%s%s' % (d, i + 1, SPB, ST), 64, 88) for i in range(4)]
    sheet('sc_toil150_a_%d' % (n + 1), 'spirit40_1', 'Toil loops — %s and %s (4 frames each), shared by all forges.' % (TASKS[n * 2][0], TASKS[n * 2 + 1][0]), its, cols=4, rows=2, refs=('sc_spirit40_1',))
s = open(os.path.join(R, 'src', 'js', '07zt-scenery.js'), encoding='utf-8').read()
i = s.index('var ZSPIRIT40=') + len('var ZSPIRIT40='); SP = json.loads(s[i:s.index(';', i)])
TRADE = {'weaver': 'bellows', 'shipwright': 'winch', 'net-mender': 'haul', 'fisher': 'haul', 'beekeeper': 'bucket', 'carver': 'anvil', 'cooper': 'cart',
         'tanner': 'slag', 'dyer': 'bucket', 'herder': 'cart', 'miller': 'winch', 'stonemason': 'pick', 'midwife': 'bucket', 'potter': 'slag',
         'shepherd': 'haul', 'smith': 'anvil', 'forester': 'pick', 'brewer': 'bellows', 'skald': 'winch', 'baker': 'slag'}
TD = dict(TASKS)
for n in range(10):
    its = []
    for sid, name, trade, *_rest in SP[n * 4:n * 4 + 4]:
        age = _rest[2] if len(_rest) > 2 else 'grown'
        task = 'holding up a small lantern for the workers, tired' if age == 'child' else TD[TRADE.get(trade.split(' ', 1)[1], 'pick')]
        its.append(('sp_toil_%s' % sid, '%s, toiling' % name, 'The bound spirit %s (%s) exactly as in the reference — same face, hair, clothes and build — at work in a fire giant\'s forge: %s.%s%s' % (name, trade, task, SPB, ST), 64, 88))
    sheet('sc_toil150_b_%d' % (n + 1), 'spirit40_%d' % (n + 1), 'The forty spirits, each at the forge task of their old trade (part %d of 10) — each alone in its cell.' % (n + 1), its, cols=4, rows=1, refs=('sc_spirit40_%d' % (n + 1),))

# ── 4 · the retreats: every form that is not the last ──
FL = [('fm_glodr', 'fm_glodr_%d.core.q', [1, 2], 'coils dragging, its bellows-chest wheezing, iron plates hanging loose'),
      ('fm_eisa', 'fm_eisa_%d.core.s', [1, 2], 'hunched and stumbling, steaming, her quench-water dripping away'),
      ('fm_gjallr', 'fm_gjallr_%d.core.s', [1, 2], 'lumbering away half bent, slag cracking off its back'),
      ('fm_eimyrja', 'fm_eimyrja_%d.core.s', [1, 2], 'limping, her chains trailing slack behind her'),
      ('surtharn', 'surt_%d.core.s', [1, 2, 3, 4, 5], 'staggering, molten cracks cooling dark, smoke pouring from him'),
      ('solmyrk', 'grim_%d.core.s', [1, 2], 'drifting low and away, wings drooping, its golden mask cracked and dim')]
for k, ref, forms, d in FL:
    for f in forms:
        S.append({'id': 'sc_flee_%s_%d' % (k, f), 'wave': 150, 'fam': 'chars', 'kind': 'obj', 'cols': 4, 'rows': 2, 'size': '1536x1024', 'refs': [ref % f],
                  'title': 'The beaten boss (form %d) fleeing to its next arena — 4 frames seen from the side facing RIGHT (top row), 4 seen from behind going away (bottom row).' % f,
                  'items': [['flee_%s_%d_%s%d' % (k, f, v, i + 1), 'Fleeing — %s form %d — %s %d' % (k, f, v, i + 1),
                             "The boss from the reference, BEATEN and fleeing: %s. Frame %d of a 4-frame movement cycle, %s. Same character exactly as the reference, alone and centered on a transparent background, no ground, no shadow, crisp edges, hand-painted storybook style, no text." % (d, i + 1, 'seen from the side facing right' if v == 's' else 'seen from behind, going away'), 160, 160]
                            for v in ('s', 'b') for i in range(4)]})

# ── 5 · the great boss stairs ──
GS = [('goblin_king', 'a wide crude stair of stolen flagstones going DOWN into a torch-lit goblin throne-warren, junk crowns and bones heaped at its sides, a ragged goblin banner over it'),
      ('dark_warlock', 'a broad spiral stair of black stone going UP under moonlight, violet rune-lights along its balusters, drifting shade'),
      ('swamp_witch', 'a great stair of mossy sunken stones and roots going DOWN into a misty bog-hall, hanging witch-light lanterns'),
      ('storm_mage', 'a tall stair of pale stone going UP into storm clouds, copper lightning rods, crackling blue rune banisters'),
      ('rock_dragon', 'a broad stair cut into raw mountain rock going DOWN into a cavern, claw-scarred, a dragon-skull arch over it'),
      ('iron_sentinel', 'a grand stair of iron and stone with gearwork balustrades, riveted plates and steam vents, a sentinel arch'),
      ('lava_titan', 'a basalt stair going DOWN into a glowing lava hall, molten channels running either side'),
      ('shadow_lord', 'a great stair of black marble going DOWN into darkness, shadow banners, purple-flame braziers, a crowned arch'),
      ('ember_forge', 'a forge stair of iron grating going DOWN into the Ember Forge\'s glowing hearth hall, ember light from below'),
      ('cinder_forge', 'a forge stair of cinder-block and chains going DOWN beside a lava channel, bellows pipes along its wall'),
      ('clinker_forge', 'a forge stair beside an ore-cart rail going DOWN into the Clinker Forge\'s workings, slag heaps at its sides'),
      ('ash_forge', 'a forge stair of grey ash-stone going DOWN, broken chains on its walls, a faint spirit light below'),
      ('surtharn', 'a colossal obsidian stair going DOWN into a fire giant\'s throne cavern, lava falls either side, a crown-shaped arch'),
      ('solmyrk', 'a great golden stair going UP to a sun-dais of a sky citadel, gilded sun-rays, white marble and gold')]
gi = [('gs_%s' % k, 'Great stair — %s' % k.replace('_', ' '), 'The great stair to a boss\'s arena, bigger and grander than an ordinary stair: %s, about three tiles wide, seen from the game\'s slight three-quarter top-down view.%s' % (d, ST), 192, 192) for k, d in GS]
sheet('sc_gstair150_1', 'dungeon', 'The great boss stairs (part 1) — each alone in its cell.', gi[:8], cols=4, rows=2, refs=('sc_pz147_c',))
sheet('sc_gstair150_2', 'dungeon', 'The great boss stairs (part 2) — each alone in its cell.', gi[8:], cols=4, rows=2, refs=('sc_pz147_c',))

open(os.path.join(R, 'src', 'js', '07zt51-art-r150.js'), 'w', encoding='utf-8').write(
    '// 07zt51-art-r150.js — round 150 (made by tools/world/r150_art.py).\n(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[150]=ZSCN.WAVES[150]||"Round 150"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' + json.dumps(S, ensure_ascii=False) + '); })();\n'
    'var ZTL150_BOX=' + json.dumps(TL) + ';\n')
open(os.path.join(R, 'sprites', 'requests', 'r150.txt'), 'w').write('\n'.join(x['id'] for x in S) + '\n')
print(len(S), 'sheets,', sum(len(x['items']) for x in S), 'pictures')
