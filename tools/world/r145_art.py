"""Round 145 — paintings for the two-room home (Kris: "I also want you home to have 2 rooms and get updated with the alpha trophies that you
gather … broad tables … this room should also progress with the seasons of the story, with more elaborate rugs").
  · tr_wall_<monster> — the 80 Alpha trophies as WALL MOUNTS (a dark oak shield-board with the trophy fixed to it), 10 to a sheet;
    until painted each hangs as the painted trophy board with the foe's own painted figure on it (27zg).
  · if_inner_door — the timber doorway between the cottage and the hall (until painted, the painted curtain).
  · hm_rug_1..5 — the home's rug, plain to grand, one for each stage of the story (until painted, the tower rugs stand in).
Writes src/js/07zt40-art-r145.js and sprites/requests/r145.txt.     python tools/world/r145_art.py
Then: .\\tools\\sprites\\paint.ps1 -List r145"""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
T = json.load(open(os.path.join(R, 'tools', 'world', 'r145_trophies.json'), encoding='utf-8'))
CELL = ("Each item alone in its own cell of the grid, well apart, on a transparent background, seen straight on as it hangs on a wall, with a "
        "soft shadow. Painted in the game's hand-painted Norse storybook style — deep colour, soft painterly shading, warm lantern light. "
        "No pixel art. No text, no letters, no numbers.")
REALM = {1: 'Gildenmark', 2: 'Fernheim', 3: 'Cragland', 4: 'Cinderheim'}
S = []
for n in range(0, len(T), 10):
    part = T[n:n + 10]
    S.append({'id': 'sc_trwall_%d' % (n // 10 + 1), 'wave': 145, 'fam': 'trophies', 'kind': 'obj', 'cols': 5, 'rows': 2, 'size': '1536x1024', 'refs': ['sc_e134_hearth'],
              'title': 'Alpha trophies as wall mounts, sheet %d of %d — each fixed to a small dark-oak shield-board with iron studs, in the order given.' % (n // 10 + 1, (len(T) + 9) // 10),
              'items': [['tr_wall_' + t[0][3:], t[1] + ' (wall mount)', "a hunter's wall trophy: the %s of a %s (%s — %s) fixed to a small dark-oak "
                         "shield-board with iron studs and a leather hanging strap; the %s is the board's centre and clearly that creature's, in its colours. "
                         % (t[1].replace(t[2], '').strip() or 'trophy', t[2], t[3].rstrip('.'), REALM.get(t[4], ''), t[1].replace(t[2], '').strip() or 'trophy') + CELL, 180, 180]
                        for t in part]})
S.append({'id': 'sc_home_door', 'wave': 145, 'fam': 'interior', 'kind': 'obj', 'cols': 1, 'rows': 1, 'size': '1024x1024', 'refs': ['sc_int_1'],
          'title': 'The doorway from your cottage to your hall.',
          'items': [['if_inner_door', 'Inner doorway', "a timber doorway set in a plastered cottage wall, seen from the room: a carved oak frame with runes on the lintel, "
                     "the door standing open, warm light from the hall beyond, a small iron lamp beside it. " + CELL, 120, 200]]})
RUG = ['a small plain woven rug of undyed wool with a simple border', 'a woven rug in blue and cream with a knot border',
       'a larger woven rug in blue, cream and gold with a rune border and tassels', 'a rich red and gold rug with a World Tree in the middle and tassels',
       'a grand rug of deep blue, gold and spring green, the four realms woven round a World Tree, tassels and a gold fringe']
S.append({'id': 'sc_home_rugs', 'wave': 145, 'fam': 'interior', 'kind': 'flat', 'cols': 3, 'rows': 2, 'size': '1536x1024', 'refs': ['sc_int_1'],
          'title': "Your home's rug, five of them, plain to grand — one for each stage of the story; seen from straight above, lying flat.",
          'items': [['hm_rug_%d' % (i + 1), 'Home rug, stage %d' % (i + 1), r + ', seen from straight above, lying flat on a wooden floor (the floor not shown). ' + CELL.replace('as it hangs on a wall', 'from above'), 320, 220] for i, r in enumerate(RUG)]})

# ── Kris's Lab notes (round 145) ──
# the four loading screens he sent back ("↻ again"): painted afresh, same place, new picture
REDO = [('mage_ember_observatory', 'The Nova Dome', 3, "a mage's domed observatory on a crag, its great brass-and-glass dome open to a dusk full of stars, captured starfire glowing inside, orbiting lights"),
        ('mage_monolith', 'The Monolith', 3, "a mage's tall black monolith carved with glowing blue runes, standing alone on a windswept crag above the clouds, a stone stair winding up to it"),
        ('s3_b_sky_cloister', 'Sky Cloister', 3, 'a cloister of white arches and a small bell tower on a crag-top above a sea of clouds, prayer flags and a stone path leading in'),
        ('s3_tower', 'Starlit Observatory', 3, 'a tall stone observatory tower on a crag with a great brass dome open to the stars, telescopes, a winding path up, a starry dusk sky')]
LOAD = ("A wide cinematic establishing painting for a loading screen, seen from the path as the hero arrives (the hero is NOT in the picture), hand-painted "
        "in the game's Norse storybook style: deep colour, soft painterly light, atmosphere and depth, the place clearly the subject in the middle of the "
        "picture with space around it. No people, no text, no letters, no numbers, no frame, no pixel art.")
for i, n, q, d in REDO:
    S.append({'id': 'sc_ld2_%s' % i, 'wave': 145, 'fam': 'backdrops', 'kind': 'room', 'cols': 1, 'rows': 1, 'size': '1536x1024',
              'title': 'Loading screen, painted again — %s (Cragland).' % n,
              'items': [['load_%s' % i, n, '%s, in Cragland (grey crags and a great scar in the earth, wind-bent pines, a dusky violet sky). %s' % (d, LOAD), 1536, 1024]]})
# the hearth, six frames again: almost the same picture six times ("the light and dark effects need to be extremely minimal … the flames … just mildly flicker")
FL = ['the flames small and steady', 'the flames leaning a hair to the left', 'the flames a touch taller', 'the flames leaning a hair to the right',
      'the flames a touch lower', 'the flames as in the first frame with one small curl of flame']
for k, f in enumerate(FL, 1):
    S.append({'id': 'sc_hearth2_f%d' % k, 'wave': 145, 'fam': 'engage', 'kind': 'room', 'cols': 1, 'rows': 1, 'size': '1536x1024', 'refs': ['sc_hearth_f1'],
              'title': 'Rest by the hearth, again — frame %d of 6: ONLY a mild flicker.' % k,
              'items': [['hearth_f%d' % k, 'Rest by the hearth, frame %d' % k, "EXACTLY the reference picture (the first hearth frame) — every object, every colour, the same light over the whole room, "
                         "the same brightness — and the ONLY difference: %s. The room's light must NOT change between frames; no glow, no darker or brighter parts; "
                         "the fire changes only a little. Frame %d of a six-frame loop of a gently flickering hearth. Hand-painted Norse storybook style. No text, no pixel art." % (f, k), 1536, 1024]]})
# Mira's lift: Zola on foot painted again (Kris: "this is showing zoldor, not zola"), and the empty cage in six frames so every mount can ride it
# (Kris: "we also need to be able to ride with all of our mounts") — the game draws the hero, on foot or on any mount, standing in the cage
RIDE = [('1', 'the cage waiting at the bottom with its gate open'), ('2', 'the gate swung shut, the chains tightening'), ('3', 'the cage lifting off the ground, chains taut'),
        ('4', 'the cage high on its chains, swaying a little'), ('5', 'the cage arriving at the top landing, the gate opening'), ('6', 'the cage at the top, the gate wide open')]
S.append({'id': 'sc_lift_ride_f2', 'wave': 145, 'fam': 'anim', 'kind': 'obj', 'cols': 3, 'rows': 2, 'size': '1536x1024', 'refs': ['sc_wl_lift_cage', 'hero_f.model'],
          'title': "Mira's lift — ZOLA riding it, six frames (left to right, top to bottom). Zola is the young WOMAN in the hero reference, NOT Zoldor.",
          'items': [['lift_f_%s' % n, 'Lift ride %s — Zola' % n, "Mira's lift cage exactly as in the reference carrying ZOLA — the young woman of the hero reference (long braided "
                     "auburn hair, her own clothes; NOT the young man): %s, Zola standing in it. Frame %s of six; the cage the same size and in the same place in every frame. %s" % (d, n, CELL), 384, 384] for n, d in RIDE]})
S.append({'id': 'sc_lift_ride_empty', 'wave': 145, 'fam': 'anim', 'kind': 'obj', 'cols': 3, 'rows': 2, 'size': '1536x1024', 'refs': ['sc_wl_lift_cage'],
          'title': "Mira's lift — the cage alone (no rider), six frames; the game stands the hero, on foot or on any mount, inside it.",
          'items': [['lift_empty_%s' % n, 'Lift, empty — %s' % n, "Mira's lift cage exactly as in the reference, EMPTY — no one in it, its floor clear and wide enough for a rider on a horse: %s. "
                     "Frame %s of six; the cage the same size and in the same place in every frame. %s" % (d, n, CELL), 384, 384] for n, d in RIDE]})
# the feast hall's fire, C (Kris: "let's try both of these and then compare"): the lit hall four times, only the flames different
for k, f in enumerate(['the flames low and steady', 'the flames leaning a little left, the trench fire rising', 'the flames tall, sparks over the trench', 'the flames leaning a little right'], 1):
    S.append({'id': 'sc_fh_fire_%d' % k, 'wave': 145, 'fam': 'panels', 'kind': 'room', 'cols': 1, 'rows': 1, 'size': '1536x1024', 'refs': ['sc_room_feast_hall'],
              'title': "Asgard's feast hall, lit — fire frame %d of 4 (only the flames move)." % k,
              'items': [['room_feast_hall_lit_f%d' % k, 'Feast hall, fire frame %d' % k, "EXACTLY the reference picture of the lit feast hall — the same framing, every pillar, table, banner and "
                         "brazier in the same place, the same light — and ONLY the flames of every brazier and of the fire trench different: %s. Frame %d of a four-frame "
                         "loop. Hand-painted Norse storybook style. No people, no text, no pixel art." % (f, k), 1536, 1024]]})
# THE TITLE, full screen (Kris: "take out the digital aurora and make the image move … about 20 frames that show water moving, the aurora moving, ideally
# some little animals that pop out, and the sky moving … remake as an entire screen image, not just the circular image … multiple to choose from")
# round 145 (Kris: "let's try and see if we can make the 4 different quadrants of the world show up in different sections of the lake. let's try and make
# it overall more elaborate and impressive"): every option now shows the four realms around Mirror Lake, each in its own part of the lake and its shore —
# the world's own layout: Gildenmark north-east (back right), Fernheim south-east (front right), Cragland south-west (front left), Cinderheim north-west
# (back left) — the water of each part tinted by its realm, and the village of Mirrowby where they meet.
QUAD = ("The lake is divided, softly and naturally, into FOUR PARTS, one realm in each, matching the world map: BACK RIGHT, the Gildenmark — rolling golden meadows, "
        "wheat and wildflowers, birch groves, a sunlit shore, warm gold light on the water; FRONT RIGHT, Fernheim — lush green wetlands, ferns, reed beds, willow "
        "and mossy stones, lily pads and mist, green-tinted water; FRONT LEFT, Cragland — grey-blue crags and snowy cliffs, pines, a frozen edge of ice on the water, "
        "cold blue light; BACK LEFT, Cinderheim — dark volcanic rock, a glowing ember mountain, lava light reflected red-orange on the water, ash and sparks. The four "
        "blend gently into one another at their borders, and where all four meet in the middle sits the little village of Mirrowby on its island, warm lights in the windows")
TITLE = [('a', 'The four realms round Mirror Lake', "Mirror Lake at night from a high shore, the whole lake laid out wide before us. " + QUAD + ". Over everything "
          "a sky of slow green and violet aurora reflected in all four parts of the water, a few runestones glowing blue at the near shore"),
         ('b', 'The village between the four', "Mirror Lake at dusk from the hill above the village: Mirrowby's lit windows, thatched roofs and the long pier in the near "
          "middle, and beyond it the lake opening out into its four parts. " + QUAD + ". Aurora rising over the far mountains"),
         ('c', 'The runestone circle at the heart', "a ring of tall runestones glowing blue on a grassy point at the very heart of Mirror Lake, a young World Tree in the "
          "middle of the ring, and all around it the lake running out to its four shores. " + QUAD + ". Aurora above, a waterfall into the lake on the Cragland side"),
         ('d', 'The four seasons of the lake', "Mirror Lake seen wide at the blue hour, each part of the lake in its own weather and season: spring blossom and gold over the "
          "Gildenmark, summer green and fireflies over Fernheim, snow falling softly over Cragland, ember sparks and a red glow over Cinderheim. " + QUAD + ". A longship "
          "moored at a small stone quay in the near middle, lanterns lit, mist on the water"),
         ('e', 'The world from the sky', "a sweeping bird's-eye view from high above Mirror Lake at twilight, the lake a great round mirror in the middle of the world, the "
          "four realms spreading out from its shores to the four corners of the picture, roads and rivers running out from the village. " + QUAD + ". Thin clouds drifting "
          "below us, the aurora's light falling across the land")]
for k, n, d in TITLE:
    S.append({'id': 'sc_title_full_%s' % k, 'wave': 145, 'fam': 'backdrops', 'kind': 'room', 'cols': 1, 'rows': 1, 'size': '1536x1024', 'refs': ['sc_title_bg_1'],
              'title': 'Title screen, full screen — option %s: %s.' % (k.upper(), n),
              'items': [['title_full_%s' % k, 'Title, full screen — %s' % n, "%s. A FULL-SCREEN landscape filling the whole picture edge to edge (no circle, no border, no vignette shape) — a wide "
                         "16:9 scene, with the LEFT HALF kept calm and a little darker so a logo can sit there, and the RIGHT side open sky and water for two buttons. Living details "
                         "to animate later: water that can ripple, aurora ribbons, a few clouds, and little animals half-hidden (a fox in the reeds, an owl on a branch, a hare "
                         "by a stone, fish just under the water). Hand-painted Norse storybook style — deep colour, glowing rune-blue magic, soft painterly light. No people, no text, "
                         "no letters, no logo, no pixel art." % d, 1536, 1024]]})
FLOW = {k: "Animate this painting as a seamless 8-second loop (the last frame matches the first): the water ripples gently and the aurora's reflection shimmers in it; "
        "the aurora ribbons drift and fold slowly across the sky; a few clouds move slowly left to right; a fox peeks out of the reeds and ducks back; an owl blinks "
        "and turns its head; a fish jumps once and the rings spread; in the Cinderheim part a few ember sparks rise and the lava glow pulses slowly; in the Cragland "
        "part a little snow drifts down; in Fernheim fireflies drift over the reeds; in the Gildenmark the meadow grass sways. The camera does not move. Nothing else changes. Hand-painted storybook look kept exactly." for k, n, d in TITLE}
open(os.path.join(R, 'sprites', 'requests', 'r145_title_flow.txt'), 'w', encoding='utf-8').write(
    '\n\n'.join('title_full_%s (%s):\n%s' % (k, n, FLOW[k]) for k, n, d in TITLE) + '\n')

js = ('// 07zt40-art-r145.js — round 145: the Alpha trophies as wall mounts, the home\'s inner door and its five rugs (made by tools/world/r145_art.py — edit there).\n'
      '//   .\\tools\\sprites\\paint.ps1 -List r145\n'
      '(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[145]=ZSCN.WAVES[145]||"Round 145"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' +
      json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'src', 'js', '07zt40-art-r145.js'), 'w', encoding='utf-8').write(js)
open(os.path.join(R, 'sprites', 'requests', 'r145.txt'), 'w', encoding='utf-8').write('\n'.join(s['id'] for s in S) + '\n')
print(len(S), 'sheets,', sum(len(s['items']) for s in S), 'pictures')
