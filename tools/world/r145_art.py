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
        "soft shadow. Painted in the game's hand-painted Norse storybook style — deep color, soft painterly shading, warm lantern light. "
        "No pixel art. No text, no letters, no numbers.")
REALM = {1: 'Gildenmark', 2: 'Fernheim', 3: 'Cragland', 4: 'Cinderheim'}
S = []
for n in range(0, len(T), 10):
    part = T[n:n + 10]
    S.append({'id': 'sc_trwall_%d' % (n // 10 + 1), 'wave': 145, 'fam': 'trophies', 'kind': 'obj', 'cols': 5, 'rows': 2, 'size': '1536x1024', 'refs': ['sc_e134_hearth'],
              'title': 'Alpha trophies as wall mounts, sheet %d of %d — each fixed to a small dark-oak shield-board with iron studs, in the order given.' % (n // 10 + 1, (len(T) + 9) // 10),
              'items': [['tr_wall_' + t[0][3:], t[1] + ' (wall mount)', "a hunter's wall trophy: the %s of a %s (%s — %s) fixed to a small dark-oak "
                         "shield-board with iron studs and a leather hanging strap; the %s is the board's center and clearly that creature's, in its colours. "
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
        "in the game's Norse storybook style: deep color, soft painterly light, atmosphere and depth, the place clearly the subject in the middle of the "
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
    S.append({'id': 'sc_fh_fire_%d' % k, 'wave': 145, 'fam': 'panels', 'kind': 'room', 'cols': 1, 'rows': 1, 'size': '1536x1024', 'refs': ['sc_room_feast_lit'],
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
                         "by a stone, fish just under the water). Hand-painted Norse storybook style — deep color, glowing rune-blue magic, soft painterly light. No people, no text, "
                         "no letters, no logo, no pixel art." % d, 1536, 1024]]})
FLOW = {k: "Animate this painting as a seamless 8-second loop (the last frame matches the first): the water ripples gently and the aurora's reflection shimmers in it; "
        "the aurora ribbons drift and fold slowly across the sky; a few clouds move slowly left to right; a fox peeks out of the reeds and ducks back; an owl blinks "
        "and turns its head; a fish jumps once and the rings spread; in the Cinderheim part a few ember sparks rise and the lava glow pulses slowly; in the Cragland "
        "part a little snow drifts down; in Fernheim fireflies drift over the reeds; in the Gildenmark the meadow grass sways. The camera does not move. Nothing else changes. Hand-painted storybook look kept exactly." for k, n, d in TITLE}
open(os.path.join(R, 'sprites', 'requests', 'r145_title_flow.txt'), 'w', encoding='utf-8').write(
    '\n\n'.join('title_full_%s (%s):\n%s' % (k, n, FLOW[k]) for k, n, d in TITLE) + '\n')

# THE TITLE, TAKE 2 (Kris: "mirror lake does not have a village in the middle of it. the grasslands does, that's where the village lives, so keep it
# there, perhaps expand it a little bit, but mirror lake should have the world tree in it like the previous image made that i liked and is the
# current title screen. Also, the grasslands is too yellow, it should be more green, like the current grasslands … remake … with 3 options").
QUAD2 = ("The lake is divided, softly and naturally, into FOUR PARTS, one realm round each part of its shore, matching the world map: BACK RIGHT, the "
         "Gildenmark — LUSH GREEN grassland (deep fresh green meadows and rolling green hills, NOT yellow, NOT wheat, NOT golden fields), birch and oak groves, "
         "wildflowers, and THE VILLAGE OF MIRROWBY on its green shore: a cosy cluster of thatched roofs, warm lit windows, a small stone tower and a "
         "windmill, a little larger than a hamlet, with a pier into the lake; FRONT RIGHT, Fernheim — lush wetlands, ferns, reed beds, willows, lily pads and "
         "mist; FRONT LEFT, Cragland — grey-blue crags and snowy cliffs, pines, an edge of ice on the water; BACK LEFT, Cinderheim — dark volcanic rock, a "
         "glowing ember mountain, lava light reflected red-orange on the water. In the MIDDLE OF THE LAKE, on a small island of its own, stands THE WORLD "
         "TREE exactly as in the first reference picture — huge, ancient, glowing softly, its roots spreading into the water, its reflection in the still "
         "lake. There is NO village and no houses in the middle of the lake — only the World Tree on its island")
TITLE2 = [('a', 'The World Tree from the high shore', "Mirror Lake at night from a high shore, the whole lake laid out wide before us. " + QUAD2 + ". Over "
           "everything a sky of slow green and violet aurora reflected in the water, a few runestones glowing blue at the near shore"),
          ('b', 'The World Tree from the water\'s edge', "Mirror Lake at the blue hour from low at the water's edge, reeds and runestones in the foreground, the "
           "World Tree on its island rising tall in the middle distance. " + QUAD2 + ". Aurora rising over the far mountains"),
          ('c', 'The world round the World Tree, from the sky', "a sweeping bird's-eye view from high above Mirror Lake at twilight, the lake a great round "
           "mirror in the middle of the world with the World Tree on its island at the very center, the four realms spreading out from its shores to the "
           "four corners of the picture. " + QUAD2 + ". Thin clouds drifting below us, the aurora's light falling across the land")]
for k, n, d in TITLE2:
    S.append({'id': 'sc_title2_%s' % k, 'wave': 145, 'fam': 'backdrops', 'kind': 'room', 'cols': 1, 'rows': 1, 'size': '1536x1024', 'refs': ['sc_title_bg_1', 'sc_title_full_a'],
              'title': 'Title screen, take 2 — option %s: %s.' % (k.upper(), n),
              'items': [['title2_%s' % k, 'Title, take 2 — %s' % n, "%s. The FIRST reference picture shows how the World Tree must look; the SECOND shows the painting style and the four realms to "
                         "keep (but fix it: the village moves from the middle of the lake to the green Gildenmark shore, and the Gildenmark is green, not yellow). A FULL-SCREEN landscape "
                         "filling the whole picture edge to edge (no circle, no border) — a wide 16:9 scene, the LEFT HALF a little calmer and darker so a logo can sit there. Living details "
                         "to animate later: rippling water, aurora ribbons, a few clouds, little animals half-hidden (a fox in the reeds, an owl on a branch, a hare by a stone, fish under the "
                         "water). Hand-painted Norse storybook style — deep color, glowing rune-blue magic, soft painterly light. No people, no text, no letters, no logo, no pixel art." % d, 1536, 1024]]})
FLOW2 = {k: "Animate this painting as a seamless 8-second loop (the last frame matches the first): the water ripples gently and the aurora's reflection shimmers in "
         "it; the aurora ribbons drift and fold slowly; the World Tree's glow breathes softly and a few glowing leaves drift down onto the water; a few clouds move "
         "slowly; a fox peeks out of the reeds and ducks back; an owl blinks and turns its head; a fish jumps once and the rings spread; ember sparks rise in "
         "Cinderheim; a little snow drifts down over Cragland; fireflies drift over Fernheim's reeds; the green meadow grass of the Gildenmark sways and the "
         "village windows flicker warmly. The camera does not move. Nothing else changes. Hand-painted storybook look kept exactly." for k, n, d in TITLE2}
open(os.path.join(R, 'sprites', 'requests', 'r145_title2_flow.txt'), 'w', encoding='utf-8').write(
    '\n\n'.join('title2_%s (%s):\n%s' % (k, n, FLOW2[k]) for k, n, d in TITLE2) + '\n')
open(os.path.join(R, 'sprites', 'requests', 'r145_title2.txt'), 'w', encoding='utf-8').write('\n'.join('sc_title2_' + k for k, n, d in TITLE2) + '\n')

# HEALTH AND MANA, PAINTED, STANDING UP (Kris: "for the health and mana bars, we need to create painted image versions, similar to the previous ones
# that were on the top of the screen. but take my pick and iterate on size and style, 5 different types, as well as a runic version with 5 different
# types"). His pick was the World Tree roots frame (bar_roots, round 140); these are tall, narrow gauges beside the inventory: a plaque on top for
# the numbers, a long empty slot the color rises in, a round socket at the foot for the heart or the drop. One frame serves both gauges.
GAUGE = ("A painted frame for a game's health or mana gauge, standing UPRIGHT: tall and narrow, about one part wide to six parts tall. At the TOP a small "
         "blank plaque (a plain flat plate, nothing written on it) where two numbers will be shown. Below it a long, narrow, EMPTY slot running down most of "
         "the frame's height — the inside of the slot FULLY TRANSPARENT (no fill, no color, no glass shine inside it), with straight parallel sides so a "
         "colored level can rise inside it like a thermometer. At the BOTTOM a round empty socket, a little wider than the slot, its middle FULLY "
         "TRANSPARENT, where a heart or a drop will sit. The frame: %s. Alone and centered, seen straight on, nothing else in its cell, on a transparent "
         "background. Hand-painted in the game's Norse storybook style, crisp edges, soft painterly light. No pixel art. No text, no letters, no numbers, "
         "no runes that read as letters.")
ROOTS = [('gauge_roots_slim', 'Roots, slim', "one slender World Tree root, smooth grey-brown bark wrapped tightly round the slot, a few fine rootlets, a small "
          "mossy knot round the socket — the lightest and narrowest of the set"),
         ('gauge_roots_braid', 'Roots, braided', "two roots braided round each other all the way up, crossing at the plaque and again at the socket, knots and "
          "small burls, warm brown bark"),
         ('gauge_roots_trunk', 'Roots, sturdy', "a thick, sturdy piece of root, deep carved bark, the plaque a flat cut of pale heartwood with growth rings, "
          "moss and a curl of ivy at the foot — the broadest of the set"),
         ('gauge_roots_leaf', 'Roots in leaf', "a living root with small green leaves and a few white blossoms twining up its sides, a faint teal glow of "
          "sap in the cracks of the bark, a leafy wreath round the socket"),
         ('gauge_roots_old', 'Roots, ancient', "an ancient gnarled root, silver-grey with age, bound by two thin bands of dark iron, small blue-glowing "
          "runestones set into the knots, roots spreading at the foot like a little tree's base")]
RUNIC = [('gauge_rune_pillar', 'Runestone pillar', "a grey carved runestone pillar, knotwork bands at top and bottom, a rounded top, chisel marks, "
          "lichen in the cracks — the plain one of the set"),
         ('gauge_rune_obelisk', 'Dark obelisk', "a tall dark slate obelisk with a pointed top, thin teal-glowing carved lines running up both edges "
          "beside the slot, a ring of glowing marks round the socket"),
         ('gauge_rune_gilded', 'Gilded runestone', "pale carved stone with gold inlay: a gold-edged plaque, thin gold lines down both sides of the slot, a "
          "gold ring round the socket, small gold studs"),
         ('gauge_rune_knot', 'Knotwork stone', "a reddish carved stone covered in interlaced Norse knotwork and a coiled serpent winding up one side, the "
          "serpent's head resting on the plaque, its tail round the socket"),
         ('gauge_rune_crystal', 'Crystal and stone', "blue-grey stone set with small pale crystals along both sides of the slot, the plaque a slab of "
          "polished stone, the socket ringed with crystals catching a soft teal glow")]
for sid, fam_name, L in (('sc_gauge_roots', 'World Tree roots', ROOTS), ('sc_gauge_runic', 'runic', RUNIC)):
    S.append({'id': sid, 'wave': 145, 'fam': 'icons', 'kind': 'obj', 'cols': 5, 'rows': 1, 'size': '1536x1024', 'refs': ['sc_bar_frames'],
              'title': 'Five tall, narrow painted gauges for health and mana — %s, each in its own column: a blank plaque on top, a long fully '
                       'transparent slot, a round transparent socket at the foot, on a transparent background.' % fam_name,
              'items': [[i, 'Gauge — ' + n, GAUGE % d, 160, 900] for i, n, d in L]})

# a picture asked for again (a cut loading screen, the calmer hearth, Zola on the lift) keeps its old id in the older sheet, so the new one is
# "<id>_v2" — the game shows the _v2 painting in place of the old one as soon as it is in (27zi-r145c.js). Two sheets may not share an id.
import glob, re
OTHER = ''.join(open(f, encoding='utf-8').read() for f in glob.glob(os.path.join(R, 'src', 'js', '07zt*.js')) if '07zt40' not in f)
for sh in S:
    for it in sh['items']:
        if re.search(r'\["' + re.escape(it[0]) + r'"', OTHER):
            it[0] = it[0] + '_v2'
for sh in S:
    for it in sh['items']:
        if isinstance(it[2], str):
            it[2] = it[2].replace('colour', 'color')
js = ('// 07zt40-art-r145.js — round 145: the Alpha trophies as wall mounts, the home\'s inner door and its five rugs (made by tools/world/r145_art.py — edit there).\n'
      '//   .\\tools\\sprites\\paint.ps1 -List r145\n'
      '(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[145]=ZSCN.WAVES[145]||"Round 145"; ZSCN.SHEETS=ZSCN.SHEETS.concat(' +
      json.dumps(S, ensure_ascii=False) + '); })();\n')
open(os.path.join(R, 'src', 'js', '07zt40-art-r145.js'), 'w', encoding='utf-8').write(js)
open(os.path.join(R, 'sprites', 'requests', 'r145.txt'), 'w', encoding='utf-8').write('\n'.join(s['id'] for s in S) + '\n')
print(len(S), 'sheets,', sum(len(s['items']) for s in S), 'pictures')
