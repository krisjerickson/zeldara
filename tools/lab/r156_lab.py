# tools/lab/r156_lab.py — round 156: writes lab/src/js/79n9-z-lab-r156.js (the tab "Round 156"). Run from the repo root.
import json, os
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..'))
B = json.load(open(os.path.join(H, 'r156_blobs.json'))); M = json.load(open(os.path.join(H, 'r156_meas.json')))
INTRO = ('You asked for a plan for <b>light from the light sources</b> — braziers, glowing runes — <b>moving light</b> (things glowing, flames), '
         '<b>little scenes</b> showing how it would look, and <b>walls with some height</b> so they can throw shadows. Rather than only describe it, '
         'the plan is built as a working prototype on Phaser 4 (<code>src\\js\\27zzw-fx156.js</code>, off in the game until you pick), and the six '
         'scenes below are the game itself recorded with it off (left) and on (right). It also answers your notes on the Godot dungeon: '
         '<b>a light that follows you</b>, and <b>far more light sources</b>.')
KIT = [['Real lights', 'Each source is a Phaser 4 light: it warms or cools the painted floor and pieces around it. Up to 16 on screen (was 10).', 'all'],
       ['Flicker by noise', 'Smooth random noise, never a regular pulse: fire fast and uneven, candles steady, runes a slow breath (4–6 s), crystals a slow pulse.', 'all'],
       ['Self-glow', 'The bright, coloured pixels of each painted piece (the runes cut in an obelisk, a crystal\'s facets, a brazier\'s coals) are copied, blurred into a halo and breathe with the light — so the thing itself seems to shine.', 'runes, crystals, fire'],
       ['Flames', 'Three tongues of flame over the bowl, swaying and stretching by noise, added light over the painting.', 'braziers, torches, hearths'],
       ['Sparks and embers', 'Rising sparks (about 7 a second on fire, 4 on lava), a burst when a rune wakes.', 'fire, lava, runes'],
       ['Runes that wake', 'Walk within about 3 tiles: the rune brightens and widens, a ring pulses out from it and sparks fly; it fades back when you leave.', 'runes, rune-stones, circles, keys'],
       ['Glints', 'A small star catches on a crystal\'s edge every few seconds.', 'crystals'],
       ['Wisps', 'A light that circles (a spirit, a fairy, a will-o\'-wisp): its shadows swing round with it.', 'spirit sites, fairies'],
       ['Wall torches', 'Torches set on the walls (on walls 3 tiles or longer, at most one every 8 tiles, 14 a floor); crystals instead in water and ice sites.', 'every floor'],
       ['Your light', 'A warm light that follows you (300 px), so no part of a floor is too dark to walk.', 'you'],
       ['Your shadow', 'A soft shadow thrown away from the nearest strong light, turning as you pass it.', 'you'],
       ['The light map (shadows)', 'Dark everywhere, then each light cuts its glow through only what it can see — walls throw shadows that turn as you walk, and a wall\'s face is lit only by lights in front of it. Drawn at half the screen\'s size and softened.', 'every floor']]
WALLS = ('Every wall with open floor below it gets a <b>front face</b> (55 % of a tile high), made from the realm\'s own wall stone: courses, lit from '
         'the top, darker at the foot; a soft shadow where it meets the floor, and narrow shadows at its sides. The faces are also what the lights '
         'are blocked by, so this is what makes the shadows possible. Below, four stills of the same spot: '
         '<b>1</b> today · <b>2</b> the faces alone · <b>3</b> faces + the light sources · <b>4</b> all of it with the shadows.')
WALLCOST = ('The cost, measured in the cloud browser as the game\'s own work per frame (the drawing on the graphics card could not be measured there; these are estimates for comparing): '
            + ' · '.join('%s %s ms' % (k, v) for k, v in M['walls_ms'].items()) + ' (a frame at 60 fps has 16.7 ms). The light map is the dearest part: it is drawn on the processor at half the screen\'s size, '
            'lights that do not move are worked out once, and the frame-rate watch would turn it off below 38 fps.')
WALLNEXT = [['r156-wall_paint', 'Painted wall fronts, one set per realm', 'Ask the painter for wall fronts to replace the drawn ones: a left end, three middles, a right end, an inner corner and an arch, for stone, ice, ember rock, timber, crystal cave and root (6 sheets). The drawn faces stay as the fallback.', 1],
            ['r156-wall_tall', 'Taller walls (a full tile)', 'Twice the height: more depth and longer shadows, but more of the floor behind hidden (the wall would fade when you walk behind it).', 0],
            ['r156-wall_keep', 'Keep the drawn faces as they are', 'No paintings needed; the faces use each realm\'s own wall stone already.', 0]]
FX_PICKS = [['r156-fx_on', 'Switch it on in every site (Phaser 4)', 'Everything above in every dungeon, tower and bonus site, with the frame-rate watch.', 1],
            ['r156-fx_part', 'Switch on only some of it', 'Say which in the note (e.g. lights and your light, no shadows).', 0]]
SCN = [
 {'k': 'r156-s_braziers', 'b': 's_braziers', 'kind': 'video', 't': 'Scene 1 — braziers and a waking rune (Hearthfire mage tower)',
  'd': 'You walk past the braziers: their flames sway and spark, their light falls on the floor and the walls\' faces, and the walls throw shadows that turn as you go. The rune obelisk wakes as you pass it.'},
 {'k': 'r156-s_crystals', 'b': 's_crystals', 'kind': 'video', 't': 'Scene 2 — crystals in the dark (the crystal grotto)',
  'd': 'Cold blue light breathing slowly, their facets glowing, glints catching; crystals on the walls instead of torches (a water site).'},
 {'k': 'r156-s_lava', 'b': 's_lava', 'kind': 'video', 't': 'Scene 3 — lava (Cinderheim)',
  'd': 'Wide warm light rolling slowly over the floor, heat sparks rising.'},
 {'k': 'r156-s_candles', 'b': 's_candles', 'kind': 'video', 't': 'Scene 4 — candles (the Frostbitten Crown)',
  'd': 'Small, warm, steady lights, each with its own little halo.'},
 {'k': 'r156-s_stairs', 'b': 's_stairs', 'kind': 'video', 't': 'Scene 5 — a tower floor with wall torches',
  'd': 'The torches set along the walls, your light following you down the corridor.'},
 {'k': 'r156-s_wisp', 'b': 's_wisp', 'kind': 'video', 't': 'Scene 6 — a wisp circling (any site)',
  'd': 'A light that moves: every shadow swings round with it. For spirits, fairies, a lantern carried by a friend.'}]
IN = SCN + [
 {'k': 'r156-walls', 'b': 'walls', 'kind': 'img', 't': 'Walls with height — the same spot four ways', 'd': WALLS},
 {'k': 'r156-feast', 'b': 'feast', 'kind': 'video', 't': 'The feast hall, lighter, the orbs a light (left: today · right: proposed)',
  'd': 'Your notes: "it\'s a bit dark in the room. let\'s make it lighter, and i like that the orbs in godot are light up and seem to be a light source", and "i like the lighting in the left better" — so today\'s look is kept (not the lit-by-fires one), 10 % brighter, and the orbs shine: their own bright parts glow and breathe, a soft pool of their light lies on the floor round them, and their aura is warmer.'},
 {'k': 'r156-village', 'b': 'village', 'kind': 'video', 't': 'The village at night — way more lights (left: round 155\'s dusk · right: proposed)',
  'd': 'Your note: "need way more light sources now!" — a lantern at every door, the windows lit, lamp posts along the ways from the green to each door and braziers round the green (flames and sparks), every one a flickering glow with its pool of light on the ground (drawn, not Phaser lights — a camera can only show 16 of those, and the dusk\'s own lamps and rune-stones keep theirs). A prototype for a night-time village; not in the game yet.'},
 {'k': 'r156-title', 'b': 'title', 'kind': 'video', 't': 'The title, take 5 — a 60 s loop, nothing on a strict beat',
  'd': 'Your notes: "more movements for the animals … not be on a single strict loop … minimum 3 movements … a more randomized timer" and "let\'s build out to a 60 second loop". One 60 s timetable drawn by lot (the same every time): each animal moves at uneven times (3.5 s or more apart), one of three movements never twice running, each at its own speed, sometimes pausing at the far end; the volcano bursts, the fish leaps and three flocks fly (every other one the other way, at different heights) at uneven times too. Each animal\'s third movement is asked for in this round\'s paintings (the hare scratching behind its ear, the fox yawning, the owl fluffing up); round 157: they came in and are cut, and this video plays them. Still off in the game until you ✓.'},
 {'k': 'r156-rig', 'b': 'rig', 'kind': 'video', 't': 'The cut-out rig without the choppiness (today · round 155 · round 156)',
  'd': 'Your note: "i like the body movements on the right more, but there is some weird choppiness". The cause: the rig moved the small painted figure (about 60 px tall) in whole pixels and then showed it four times bigger, so each rounding became a 4-pixel jump. Now every move is worked out at 8× size with no rounding and shrunk to show, so it glides. Measured ' + M['rig'] + '.'},
 {'k': 'r156-frames', 'b': 'frames', 'kind': 'video', 't': 'More frames — your Gemini Omni Flash run (left: today · right: Gemini, cut into a loop)',
  'd': 'Your 10 videos (5 characters × idle and walk, 4 s each at 720p) keyed and cut by <code>frames_from_video.py</code> into loops of 8–24 frames (half the loop\'s length). The clover slime is green, so the green background took it with it: the tools now give each character a background colour far from its own (all five came out magenta). To redo just the slime on the PC: delete its two videos in <code>sprites\\frames_pilot\\out</code>, then <code>.\\tools\\sprites\\frames_pilot.ps1 -Service gemini -Only clover_slime</code>.'}]
SPINE = ('Your note: "propose if i should get the basic plan for this tool". The facts (from Esoteric Software\'s purchase page, today): <b>Spine Essential $69</b> '
         '(discounted from $99), <b>Professional $379</b> (from $449); you can upgrade Essential → Professional later for the difference. A licence also covers '
         'shipping the Spine runtimes in your game (there is a Phaser runtime). Essential has bones, keys and skins but <b>no meshes, weights or IK</b> — those '
         'are what bend a painted cloak or bounce a braid; Essential can only rotate, move and scale whole parts, which is what our own rig now does smoothly. '
         'Companies over $500,000 a year need Enterprise. Not financial advice.')
SPINE_ROWS = [['r156-spine_wait', 'Wait: keep our own rig for now', 'It already does what Essential can do (whole parts turning and breathing), now smooth. Buy only when we want bending (meshes), which is Professional.', 1],
              ['r156-spine_ess', 'Get Spine Essential ($69)', 'A proper editor to key animations by hand (walks, attacks) on cut-out parts; upgrade later for the difference.', 0],
              ['r156-spine_pro', 'Get Spine Professional ($379)', 'Meshes and weights: cloaks, hair and tails that bend, squash and stretch.', 0]]
NORMALS = ('Your note: "i don\'t see a difference, both are too dark". Normal maps guessed from a painting add little — the painting already has its light '
           'painted in. Dropped; the light work goes into the sources and shadows above instead.')
PAINT = ('3 sheets, 24 pictures: the hare, fox and owl\'s third movement (8 frames each, the same size and place as their round-153 sheets). '
         'When they are in, <code>python tools\\title\\title155_beasts.py sprites\\incoming assets\\title\\t155</code> cuts them and the title plays them.')
out = ('// 79n9-z-lab-r156.js — round 156 (made by tools/lab/r156_lab.py — edit there). Picks: r156-<id>.\nvar R156=' + json.dumps(dict(B=B, IN=IN, INTRO=INTRO, KIT=KIT, WALLS=WALLS, WALLCOST=WALLCOST, WALLNEXT=WALLNEXT, FX_PICKS=FX_PICKS, SPINE=SPINE, SPINE_ROWS=SPINE_ROWS, NORMALS=NORMALS, PAINT=PAINT), ensure_ascii=False, separators=(',', ':')) + ';\n'
       + open(os.path.join(H, 'r156_lab_render.js'), encoding='utf-8').read())
open(os.path.join(R, 'lab', 'src', 'js', '79n9-z-lab-r156.js'), 'w', encoding='utf-8').write(out); print('ok')
