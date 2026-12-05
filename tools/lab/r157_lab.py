# tools/lab/r157_lab.py — round 157: writes lab/src/js/79n9-za-lab-r157.js (the tab "Round 157: the lighting plan"). Run from the repo root.
import json, os
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..'))
B = json.load(open(os.path.join(H, 'r157_blobs.json'))); AUD = json.load(open(os.path.join(H, 'r157_audit.json')))
ASK = ('You asked for a holistic plan for lighting now that the game runs on Phaser 4: every place that needs a light source, what improves the '
       'gameplay, what adds epicness and drama, what needs new paintings (and what can be done by code instead of a picture that mimics light), '
       'lag throughout, three proposals (light, medium, comprehensive) with rounds, a set of quick fixes to do regardless, the earlier Phaser 4 '
       'follow-ups kept, anything you might not be considering, and nothing too dark — moonlight and aurora at night, underground lit well enough, '
       'buildings at night. Your answers: <b>build the quick fixes now</b>; the weakest machine is <b>a laptop with built-in graphics</b>; '
       '<b>no frame-rate check yet</b> (the benchmark below is for that). The full write-up is doc 120.')
TODAY = [['Day and night (outdoors)', 'A dark veil over the view, cut open round you and the lamps', '12-minute days, about 3 minutes of full night; the veil 50–68 % dark in 29 zone designs; your circle 200 px'],
         ['Adventure sites', 'A darkness picture cut round you and the lights — and on Phaser 4 also the dimmed room with your light', 'Up to 60 % dark, your circle ≥ 230 px; <b>the room was dimmed twice</b>'],
         ['Painted rooms', 'Light painted into the picture', '213 room paintings'],
         ['Village buildings', 'Lit windows and lanterns painted in — the same by day and night', '125 paintings'],
         ['Painted scenery', 'Painted light, a few glows', '5,256 pieces; 607 are light sources by name (runes 174, fire 166, lava 102, glows 94, crystals 59, candles 12)'],
         ['Islands, sky, interiors, the 5 volcano games, the Glory room', 'No Phaser lights yet', '—']]
QF = [['Moonlight', 'Night is moonlight, not black: each realm\'s night veil at most 46 % (was 50–68 %), its colour halfway to moon-blue; your circle 260 px (was 200); on Phaser 4 the realm\'s colours turn cool and moonlit at night.'],
      ['Aurora', 'At night the northern lights drift across the upper half of the view and lift the dark a little: strongest in Cragland, then Asgard, Fernheim, Gildenmark; faint in Cinderheim, whose sky gives an ember glow instead.'],
      ['Buildings at night', 'Every painted building\'s lit windows and lanterns — found from its own painting, no new pictures — glow through the night, with a warm pool of light before every door.'],
      ['Underground', 'The room lighter (and its corners no longer black); the old darkness lighter where Phaser 4 already dims (it was darkening twice); your light at least 320 px (was 230); and round 156\'s whole light plan on (your ✓): every light source a real light with its flames, walls with height, shadows, wall torches and wisps where it\'s dark.'],
      ['Auto-exposure underground', 'Every painted floor is different (a clover cave is dark, a lava hall bright), and a floor darkens far from its entrance, so every few seconds the game glances at its own picture and eases the room\'s light toward the same comfortable brightness, like an eye adapting — never too dark, never washed out.'],
      ['☀ Display', 'A new tab in the pause panel: Brightness 70–150 %, and Lighting Auto / High / Low (Low: no real lights or glow, for a slow laptop). Kept in your browser.'],
      ['Benchmark', 'Open the game with <code>?bench=1</code> on your laptop and your PC: it runs the village by day, by night and a site for 10 s each and shows the frame rate with a Copy button — paste the result to me.']]
PLACES = [['Village at night', 'windows, door lanterns, lamp posts, ring braziers, forge, World Tree runes', '<b>high</b> today', 'night quests, lit paths home', 'the green\'s braziers, festivals', 'no'],
          ['Fernheim', 'wisps, glow-moss, lantern lilies, stilt lanterns', 'medium-high (mist)', 'wisps lead to secrets', 'mist lit from within', 'optional props'],
          ['Cragland', 'aurora, moon on snow, ice crystals, runestones', 'low with the aurora', 'aurora-only runes', 'the aurora over the peaks', 'no'],
          ['Cinderheim', 'lava, vents, ember sky', 'low', 'heat glows warn of eruptions', 'eruptions light the sky', 'no'],
          ['Gildenmark, Asgard', 'campfires, fireflies, waystones; starlight, god-light', 'medium / low', '—', 'harvest bonfires; god-light', 'no'],
          ['Waystones, ley lines', 'rune glow, ley pulse', '—', 'wake as you near (hints)', '—', 'no'],
          ['Islands, sky port', 'beacons, lanterns, the lighthouse beam', 'medium', 'the lighthouse guides you', 'the beam sweeping the sea', 'no'],
          ['Interiors', 'hearths, candles, forge fire', 'low (painted lit)', '—', 'firelight flicker', 'Comprehensive: ~12 rooms repainted "unlit"'],
          ['Feast hall, Hall of Deeds', 'braziers, hearth, the orbs', 'medium', '—', 'the orbs; ceremony braziers', 'no'],
          ['Adventure sites', 'braziers, torches, runes, crystals, lava, candles, wall torches, your light', '<b>high</b> today', 'brazier puzzles, rune hints, light-fearing shades, lantern upgrades', 'wall shadows turning as you walk', 'optional wall fronts (6 sheets)'],
          ['Boss arenas', 'arena braziers, the boss\'s own light, telegraphs', 'medium', 'red light swelling before big attacks', 'intros; Solmyrk\'s radiant and black light', 'no'],
          ['Volcano games', 'lava, the rising lava\'s glow', 'low', 'the escape lit by the lava behind you', 'the glow climbing the walls', 'no'],
          ['Weather, seasons', 'lightning, festival lanterns, long winter nights', 'medium (storms)', 'storm-lit ambushes', 'lightning', 'no'],
          ['Characters', 'your light; monsters\' eyes and magic glow', 'monsters lost in the dark', 'eyes give an ambush away', '—', 'no (masks from the art)']]
IDEAS = [['r157-g_brazier', 'Brazier puzzles', 'Light every brazier to open the way (the lit brazier art already exists).'],
         ['r157-g_hints', 'Runes as hints', 'A rune that wakes points to the next lever or secret.'],
         ['r157-g_shades', 'Light-fearing monsters', 'Shades that flee your light or a brazier\'s; wraiths you see only in light.'],
         ['r157-g_lantern', 'Lantern upgrades', 'Your light\'s reach grows with a lantern from the forge (300 → 360 → 420 px); a fairy familiar carries a second light.'],
         ['r157-g_night', 'Night secrets', 'Moon-runes and aurora paths that show only at night.'],
         ['r157-g_tele', 'Telegraphs by light', 'A red glow swells under a big attack before it lands — fights stay readable in the dark.']]
DRAMA = [['r157-d_intro', 'Boss intros', 'The arena\'s braziers die one by one, then the boss\'s eyes open.'],
         ['r157-d_solmyrk', 'Solmyrk\'s light', 'His radiant phase floods the arena with white light, his black phase drains it — his shielded and open windows read at a glance.'],
         ['r157-d_hall', 'The Hall of Deeds ceremony', 'The braziers light in a ring as you walk in.'],
         ['r157-d_aurora', 'The first aurora', 'Rising over Cragland\'s peaks the first night you reach it.'],
         ['r157-d_storm', 'Storms', 'Lightning lights the whole field for a heartbeat (never more than 3 flashes a second).'],
         ['r157-d_beam', 'The lighthouse', 'A cone of light sweeping the night sea.']]
PAINT = [['Lit windows, lanterns at night', 'in the 125 building paintings', '<b>window masks</b> (built)', '—'],
         ['Light sources glowing', 'in 607 pieces', '<b>self-glow</b> (round 156)', '—'],
         ['Walls with height', '—', 'drawn faces from the realm\'s wall stone', 'optional: wall fronts, 6 sheets'],
         ['Flames', 'painted in the bowls', 'teardrop tongues', 'optional: fire, soulfire, frost-fire, 3 sheets'],
         ['Underground light props', 'some', 'wall torches placed by code', 'optional: a pack per realm, 6 sheets'],
         ['Interiors relit', 'painted lit', 'flicker accents', 'Comprehensive: ~12 "unlit" rooms'],
         ['Your lantern', '—', 'a light', 'Comprehensive: both heroes with a lantern, ~4 sheets']]
PLANS = [['r157-plan_a', 'A — Light: "lit where it matters" (3 rounds, no new paint)',
          [['r158', 'Light sources in every site; the feast hall lighter with the orbs; the Hall of Deeds\' braziers; flicker on the interiors\' painted fires'],
           ['r159', 'The village at night with lamp posts, ring braziers and the forge glow; waystones and ley lines at night; island beacons'],
           ['r160', 'Boss telegraph lights; the brightness check across every kind of scene (and the full Phaser 4 sweep)']],
          'Fits the laptop on Medium (estimate). Leaves the night veil and the flat walls.', 0],
         ['r157-plan_b', 'B — Medium: "a world that lives by its light" (6 rounds, ~9 sheets of paint)',
          [['r158–r160', 'All of A'],
           ['r161', 'Sites: walls with height and shadows (on High), wall torches, painted wall fronts'],
           ['r162', 'Night on Phaser 4: the veil replaced by moonlit ambient light and real lights (nearest 12); each realm\'s night — Fernheim\'s wisps, the aurora on Cragland\'s snow, Cinderheim\'s ember sky, Asgard\'s stars'],
           ['r163', 'Gameplay and drama: brazier puzzles, rune hints, shades, lanterns, boss intros, Solmyrk\'s light, the Hall\'s ceremony; painted flames']],
          'Medium by default, High for the shadows. The best value: the look and the play both change.', 1],
         ['r157-plan_c', 'C — Comprehensive: "light as a pillar of the game" (≈ 11 rounds, ~25 sheets)',
          [['r158–r163', 'All of B'],
           ['r164', 'The light map on the graphics card (no processor cost, up to 32 lights)'],
           ['r165', 'Interiors relit: ~12 key rooms repainted "unlit", lit by their fires, window light by day, moonlight by night'],
           ['r166', 'Characters: glowing eyes and magic from the art, rim light in the dark; you carrying a lantern'],
           ['r167', 'Weather and sky: storms, lit fog, god rays, sunrise and sunset; the lighthouse; seasons'],
           ['r168', 'Volcano games, islands and sky relit; cut-scene grades matched; the Steam "hero shot"']],
          'High for gaming PCs; the laptop stays on Medium. The repainted rooms and lantern frames are the biggest paint jobs.', 0]]
LAG = ('Measured in the cloud browser (the game\'s own work per frame — it cannot measure a graphics card): round 156\'s site look 2.0 ms today, 5.7 with the lights, 8.8 with the shadow map (a frame at 60 fps has 16.7 ms). '
       'The dear parts: the shadow map drawn on the processor; full-screen filters (bloom is about 5 passes, each at your screen size × its pixel ratio — a laptop at 1920 × 1080 × 1.25 is 3.2 million pixels a pass); and lit pixels × lights. '
       'Kept light by: the 12 nearest lights only; still lights worked out once; bloom at half size; a render-scale on Low; the frame-rate watch stepping down. '
       'Budgets for your laptop (estimates until the benchmark): Medium ≤ 12 lights, grade + vignette + half-size bloom, no shadow map; High ≤ 16 lights and the half-size shadow map (≤ 2 ms); Low no real lights.')
CONSIDER = ['<b>The old darkness and the new light stack</b> — Phaser 4\'s dimmed room plus the old darkness picture darkened sites twice (fixed underground now); the night veil should give way to ambient light on Phaser 4 (B).',
            '<b>Not everything takes light</b> — particles, glows, text and the HUD aren\'t lit, so in a dark scene they "pop"; each layer needs a decision (world lit, UI never).',
            '<b>Every scene needs its own lights</b> — islands, sky, interiors, the volcano games and the Glory room have none yet.',
            '<b>Painted light comes from the upper left</b> — a real light from another side with strong self-shadow can look wrong; self-shadow kept soft.',
            '<b>Screen resolution multiplies the cost</b> — laptops run at 1.25–2× pixel ratio (1.6–4× the pixels); a render-scale setting matters more than the number of lights.',
            '<b>The number of lights is fixed at start-up</b> (built into the shaders; 16 now).',
            '<b>Steam\'s desktop wrapper</b> — on laptops with two graphics chips Windows may pick the weaker one; the wrapper should ask for the high-performance one.',
            '<b>Photosensitivity</b> — lightning and fast flicker at most 3 flashes a second, and a "calm flicker" option.',
            '<b>Colour-blind players</b> — a light\'s colour alone shouldn\'t carry meaning (a red telegraph also pulses and grows).',
            '<b>Fights in the dark</b> — monsters keep a faint rim; shots stay bright.',
            '<b>Cut-scenes</b> — videos and painted panels have their own light; match the grade at the cut so the game doesn\'t jump in brightness.',
            '<b>Testing</b> — the cloud can\'t measure a graphics card: each lighting round needs your benchmark run on the laptop.',
            '<b>Steam store art</b> — lit scenes sell; pick a "hero shot" scene to light first.',
            '<b>A laptop sleeping</b> (graphics reset) is already handled: the game saves and reloads.']
KEPT = [['117', 'Visual sweep of every scene type on Phaser 4 (islands, sky, volcano, boss arenas, cut-scenes still to check)', 'partly done', 'A r160'],
        ['117', 'Frame rate on your PC', 'waiting', 'the benchmark, now'],
        ['117', 'Water and heat shimmer, fog and mist, weather', 'proposed', 'B r162, C r167'],
        ['117', 'The life layer everywhere', 'on for you and monsters', 'any round'],
        ['117 / 155', 'Motion: Gemini frames (the slime to re-run), Ludo trial, our rig\'s walk', 'Gemini done', 'separate track'],
        ['117 / 156', 'Spine', 'set aside (your note): our own rig', 'the rig track, next round'],
        ['117 / 156', 'Normal maps', 'dropped', 'C r165 only, with unlit rooms'],
        ['118', 'The outline ring behind things on Phaser 4', 'open (the darkness no longer counts)', 'next round'],
        ['118', 'Steam as a desktop wrapper (Electron / Tauri)', 'proposed', 'release track'],
        ['118', 'Retire ?engine=3', 'open', 'r160'],
        ['156', 'The light plan (on, ✓); painted walls (asked, ✓); the feast hall (on, ✓); the village at night (take 2 here); the title (more movements asked)', 'your Round 156 picks', 'done or this round']]
TITLE = ('Your note: "can you run the python tool on your own please? i have the new requests coming in." — done: the three new sheets (the hare scratching, the fox yawning, the owl fluffing up) are cut by '
         '<code>title155_beasts.py</code>, which now also finds which end of each new movement is the resting pose (hare and fox at frame 1, the owl at frame 8) and fits it to the resting frame\'s size and feet. '
         'The title\'s 60 s timetable now plays them as each animal\'s third movement (instead of the glance), and the animals are 15 % smaller (your Round 156 note). Your other title notes — the owl moving only its head, the fox and owl looking away by default, the birds\' wingbeat, six movements each — are asked of the painter this round; the fog and the volcano\'s smoke moving like the falls come next round. Still off in the game until you ✓.')
SPINE = ('Your notes: "spine is installed, but just the trial" and then "i also only want to use spine if you can do this for me, i.e. if you can take over the computer and use the app. if this is not possible, let\'s just use the rigging you said you developed yourself". '
         'I could click through Spine on your PC with screen control, but not well: rigging is hundreds of precise drags read off screenshots, slow and error-prone — and the trial can\'t save or export, so nothing made in it could reach the game anyway. '
         'What I can do without the app (writing Spine\'s files directly) still needs a licence to use their runtime in the game. <b>So: our own rig.</b> Spine is set aside; the two heroes\' Spine files stay in <code>tools\\spine157</code> in case you ever want to open them in the trial.')
FB156 = [['Light plan on (✓ fx_on)', 'On in every site: sources, wall faces, the shadow map, wall torches, your light and shadow.'],
         ['Braziers: "a weird flashlight effect through a pinhole where the walls meet"', 'Fixed: each wall block is grown 1.5 px, so walls touching only at a corner close the gap.'],
         ['Stairs: "when you go on top of the black block, your light goes out"', 'Fixed: a light standing inside a block is no longer shut in by it.'],
         ['Stairs: "the chest didn\'t seem to have any height and light didn\'t move around it"', 'Chests, pillars, statues, crates, barrels, altars and the like now block light at their foot — light moves round them and they throw shadows.'],
         ['Lava: "things like lava should provide a light source"', 'Painted lava in a floor is found (a small copy of the floor picture is kept) and lit where it pools — up to 12 lights a floor.'],
         ['Candles: "things like the crystals should also provide light"', 'Ice and frost crystals now count as crystals (lit) too.'],
         ['Wisp: "wisps are a great way to add light where its needed"', 'Where a stretch of floor is far from every light, a wisp now drifts there (up to 5 a floor, 10 tiles apart, coloured by the site\'s element).'],
         ['Lava, candles: "the hero is stuck on a wall / on lava"', 'My recording put you there; the new recordings stand you on open floor.'],
         ['Walls: "let\'s plan for 4 … more realistic painted images for walls" (✓ painted fronts)', '6 sheets of wall fronts asked this round — more realistic, chiselled blocks with depth — for stone, ice, ember rock, timber, crystal cave, roots.'],
         ['Feast hall ✓', 'On in the game: today\'s look, lighter, the orbs a light.'],
         ['Village: "make the runes glow enough to not need the braziers, or add more street lamps … don\'t like the outside braziers … a very large round of new painted images for light sources"', 'Braziers gone; a lamp post every 3 tiles along the ways; the rune-stones\' light ×1.8 and wider (video below). 10 sheets of light sources (80 pictures) asked to review.'],
         ['Title: birds, owl, fox, fog, smoke, 6 movements, smaller', 'The animals 15 % smaller now. The birds\' painted wingbeat barely moves (measured), so it is repainted; three more movements per animal asked (each starting from a resting pose looking away — the owl moving only its head); the fog and the volcano\'s smoke moving like the falls is next round (made from the painting itself).'],
         ['Rig: "pretty good now! do an analysis of how much lag … then start to build out for additional positions and movements"', 'The analysis is below; the walk, attack, cast, hurt and cheer come next round.'],
         ['Frames: "plan for more … latency analysis as well as cost analysis … the blob got cut off on the edges"', 'Analysis below. The cut-off: the slime reaches past its frame\'s box and the tools cut it there — fixed in every tool; its start picture is remade, so it needs one more Gemini run (command below).'],
         ['Spine: "only if you can use it yourself"', 'Our own rig (below).']]
PUZ = [['r157-p_order', 'Brazier order', 'Light the braziers in the order the wall runes show; each lit brazier lights its part of the room (the lit brazier art exists). Wrong order: they gutter out.'],
       ['r157-p_mirror', 'Mirror beams (the mirror puzzles, rebuilt)', 'A real beam of light — a cone light from a sun-shaft or crystal — bounced by mirrors you turn ([Tab]) until it strikes the seal crystal; the beam lights the floor it crosses.'],
       ['r157-p_shadow', 'Shadow plates', 'A rune plate that opens only in shadow: push a block (the block puzzles) between the brazier and the plate — the shadow map does the rest.'],
       ['r157-p_carry', 'Carry the flame', 'An unlit room; pick up a flame orb (your own light shrinks without it) and carry it to the pedestals; set down, it keeps lighting where it lies.'],
       ['r157-p_relay', 'Crystal relay', 'Crystals stay lit a few seconds after your light touches them — light a chain of them to the door before the first fades.'],
       ['r157-p_lens', 'Coloured lenses', 'Red, blue and gold glass in the beam\'s path: the seal opens only to the right colour.'],
       ['r157-p_moon', 'Sun and moon doors', 'Outdoor sites whose doors open only at night (moon runes) or by day (a sun-dial) — using the day-and-night cycle.'],
       ['r157-p_shades', 'Shades in the dark', 'Corridors held by light-fearing shades; light the braziers to drive them back and open the way.']]
TRI = [['r157-t_rebuild', 'Rebuild three trials with real light', 'Runic Light Alignment (the beam a real light, bouncing), Lights-Out Labyrinth (true darkness: only you, your familiar and the lost wisps give light), Beam Gauntlet (the sweeping beams real cone lights — be caught in one and it hurts).'],
       ['r157-t_kindle', 'New: Kindle the Circle', 'Fire fairies: keep four braziers burning while gusts snuff them — your familiar relights the one you point at.'],
       ['r157-t_moth', 'New: Moths to the Lantern', 'Lead a cloud of glowing moths with your light onto the lanterns, one colour each.'],
       ['r157-t_prism', 'New: The Prism Garden', 'Split one beam with prisms to strike three runes at once (Cragland\'s crystal fairies).'],
       ['r157-t_eclipse', 'New: Eclipse', 'The arena\'s light shrinks toward you; gather sun-shards to push the dark back before it closes.'],
       ['r157-t_stealth', 'New: Lantern Watch', 'Cross a hall swept by the lantern cones of stone watchers without being seen; your familiar draws their gaze.'],
       ['r157-t_duel', 'Shadow Duel by light', 'The shadow copy grows strong in the dark: light the arena\'s braziers to weaken it.']]
RIGLAG = ('<b>How much lag the rig adds</b> (estimates — measured when built, with the benchmark): a rigged character is 3 pictures (legs, body, head) instead of 1, each moved every frame. '
          'The game\'s own work: about 1 µs per picture → 40 rigged characters on screen ≈ 120 pictures ≈ 0.1 ms of the 16.7 ms a frame has. The graphics card: 3 small squares instead of 1 each, drawn together (one batch) — negligible beside the room\'s painting. '
          'Memory: the three parts are cut from the painted frame, so ~3× that frame\'s pixels for each rigged pose (the hero\'s standing frame: ~110 × 110 px → ~150 kB) — tiny. '
          '<b>Next round:</b> the heroes in more positions — split the legs (left, right) and the arms, then walk, attack (wind-up and strike), cast, block, hurt and cheer, each from the painted frames you already have.')
FRAMES = ('<b>Cost</b> (Gemini Omni 1.2 Flash at 720p is $0.07 a second of video — from a third-party write-up of Google\'s price; Google\'s own pricing page doesn\'t list it yet, so check before a big run; not financial advice): '
          'your pilot was 10 clips × 4 s = 40 s ≈ <b>$2.80</b>. The game has 542 painted characters with 4,266 animation clips; one 4-second video per clip = 17,064 s ≈ <b>$1,190</b>, and with retakes (×1.5) ≈ <b>$1,800</b>. '
          'Only the important ones first — the heroes, companions and bosses (~60 characters × ~8 clips = 480 clips) ≈ <b>$135</b>; then monsters\' idle and walk (~300 × 4) ≈ <b>$340</b>.<br>'
          '<b>Time to make</b>: not published by Google; your run will tell — please note how long one clip took. At an estimated 1–2 minutes a clip, 480 clips ≈ 8–16 hours run in the background (4 at a time ≈ 2–4 hours).<br>'
          '<b>Lag and memory in the game</b>: your clips came out as 24 frames (idle) and 12–17 (walk) at 128 px tall. Today a clip has 2 frames on average; 8,289 frames in all, averaging ~190 × 190 px — about 1.2 GB as raw pictures if all were loaded at once (they load as needed). '
          'At 12 frames a clip that would be ~7 GB — far too much for a laptop — so the plan: <b>8 frames for idles and walks, 12–16 only for the heroes and bosses</b>, drawn at the size they show (128 px, not larger), and each realm\'s characters loaded only in that realm. Then ~2.5× today\'s picture memory, about the same lag (a frame is still one picture).')
COMMANDS = [['Gemini: redo the clover slime (its start picture is fixed — it was cut at the sides)', 'Delete <code>sprites\\frames_pilot\\out\\clover_slime_idle_gemini.mp4</code> and <code>clover_slime_walk_gemini.mp4</code>, then <code>.\\tools\\sprites\\frames_pilot.ps1 -Service gemini -Only clover_slime</code> (it asks for your key). Note how long each clip took.'],
            ['The light benchmark', 'Open the game with <code>?bench=1</code> on the end of its address — on the laptop and on your PC — wait ~45 s, press Copy, paste it to me.'],
            ['Paintings', '<code>.\\tools\\sprites\\paint.ps1 -List r157</code> — 20 sheets: 10 of light sources to review, 6 of wall fronts, the hare / fox / owl\'s three more movements, and the birds\' wingbeat. (Round 156\'s third movements are in and cut — thank you.)']]
R158 = [['Your laptop\'s benchmark', 'Intel Iris Xe, a 1536 × 791 window (the game draws at that size, not doubled for the 2× screen: 1.2 million pixels a frame). 95 % of frames came in under 17.8 ms by day, 18.8 at night and 20.5 in a site — so most frames hold about 60 fps; the averages (53, 45, 50) are pulled down by occasional long frames (hitches), not by a steady load. The benchmark began measuring only 3 s after each switch, while the village was still building its pictures — and at night every window\'s glow was made at once. Now: the window glows are made one a frame and 16× cheaper; the benchmark waits 8 s and also reports the hitches (frames over 34 ms) and the slowest 1 %. <b>Please run <code>?bench=1</code> once more</b> after you push.'],
        ['"You are also a little overlight and washed out"', 'You are now drawn in your own painted colours — your light lights the room round you, not you; your light is a little softer (1.0, was 1.3); and each room\'s auto-exposure aims a little lower (52, was 58).'],
        ['"a weird worm that pops up outside of the walls … remove all of the things that pop-up outside of where you can walk"', 'Gone: no creature rises or crosses in the empty space round any site any more (worms, moles, beetles, gargoyles, serpents, tentacles, bats, eels). Only shooting stars and the storm\'s lightning remain there.'],
        ['"objects that seem to provide light seem to become visible before you\'ve cleared the fog of war"', 'A light source\'s glow, halo, flames, sparks — and a wall torch\'s own picture, a wisp\'s glow — now stay hidden until you have seen that spot; its light still lights the room, as you said.'],
        ['"i also don\'t like the live woman being shackled, it should be a spirit, and it should be moving a bit"', 'The Sunken Courtyard\'s chained dancer is now drawn as a spirit — recoloured to pale rune-blue, see-through, glowing, gently swaying and bobbing (picture below). Her proper spirit frames are asked for: 8 small movements chained, 4 of her freed (<code>.\\tools\\sprites\\paint.ps1 -List r158</code>).']]
SCENES = [['r158-sc_int', 'Interiors (tavern, shops, homes, library, forges — 213 painted rooms)', 'r159',
            'Keep each painting\'s own light as the base (the room\'s ambient near white, so nothing darkens). Its painted hearths, candles and forges found by their glow and given real, flickering light; daylight through the windows by day; at night the room dimmer and bluer at the windows, the fires stronger. Up to 8 lights a room, no shadow map. No new paint (plan C repaints ~12 key rooms "unlit").'],
          ['r158-sc_glory', 'The Hall of Deeds (the Glory room)', 'r159',
            'The braziers light one by one in a ring as you walk in; each roundel of the tapestry you have earned glows softly; a cone of light falls on the pedestal and the dragon cup. Pairs with the "Hall of Deeds ceremony" drama pick.'],
          ['r158-sc_island', 'The islands (harbour expeditions)', 'r160',
            'A light per island theme (tropical noon, misty marsh, cold dawn, ember dusk); torches and campfires in the camps; the lighthouse\'s cone sweeping the water; sparkle on the sea. Lit monsters with a rim in shadow.'],
          ['r158-sc_sky', 'The sky port siege', 'r160',
            'A night sky: stars and a moon; lanterns on the airships; every shot and spell carries a small moving light; explosions flash; the formation\'s eyes glow. The many small lights are cheap point-light glows, not real lights.'],
          ['r158-sc_volcano', 'The five volcano games', 'r161',
            'Maze: lava lighting the platforms from below. Bullet hell: every fireball a moving light. Puzzle: the lava channels glow as they open. Escape: the rising lava\'s glow climbing the walls behind you, brighter as it nears. Boss rush: the arena\'s braziers and the boss\'s own light, red before big attacks.']]
LAYERS = [['r158-l_world', 'World pictures — floors, walls, props, buildings', 'Lit (decided).', 'Lit by every light'],
          ['r158-l_hero', 'You', 'Unlit since round 158 (your own light was washing you out); the room\'s darkness overlay still dims you away from light.', 'Keep unlit'],
          ['r158-l_mon', 'Monsters and villagers', 'A — lit like the world (natural, but they can vanish in the dark) · B — unlit (always readable, they "pop") · C — lit, plus a soft rim when they stand in the dark.', 'C: lit with a rim in the dark — readable and still part of the scene'],
          ['r158-l_part', 'Particles (sparks, embers, dust, snow, leaves)', 'Fire and magic particles give their own light; dust, snow, leaves and rain are dimmed with the darkness round them.', 'Fire/magic self-lit; the rest dimmed'],
          ['r158-l_glow', 'Glows and halos (runes, crystals, lamps)', 'Self-lit by nature; hidden in the fog until seen (round 158); a little softer by day.', 'Self-lit, softer by day'],
          ['r158-l_shot', 'Shots and spells', 'Self-lit, and each carries a small moving light — you always see what is coming, and it lights the walls as it flies.', 'Self-lit + a small light'],
          ['r158-l_loot', 'Chests, pick-ups, drops', 'Lit, plus a small sparkle in the dark so they can be found.', 'Lit + sparkle'],
          ['r158-l_text', 'Floating words and numbers (damage, +gold, cheers)', 'Never lit, always drawn above the darkness.', 'Never lit'],
          ['r158-l_label', 'Name labels, [Tab] prompts, health bars over monsters', 'Never lit, above the darkness.', 'Never lit'],
          ['r158-l_hud', 'The HUD, menus, little map', 'Never lit (they sit outside the game\'s picture).', 'Never lit'],
          ['r158-l_weather', 'Weather (rain, snow, mist)', 'Dimmed with the night and the darkness; lit from within near lamps.', 'Dimmed'],
          ['r158-l_shadow', 'Soft shadows under characters and pieces', 'Kept everywhere; in the shadow map\'s dark they fade (a shadow in darkness reads as a hole).', 'Fade in the dark']]
FPLAN = ('Your pick: "let\'s plan for this option: starting with the heroes, companions and bosses". Counted from the game\'s own character atlas (one 4-second video per clip at $0.07 a second, a third-party price — check before running; not financial advice):'
         '<table style="width:100%;border-collapse:collapse;font-size:12px;margin:6px 0"><tr style="color:#9aa0b4;text-align:left"><th>Who</th><th>Characters</th><th>Clips</th><th>Cost</th><th>Frames kept</th></tr>'
         '<tr><td>You and your twin — every clip (walks, runs, every weapon, spells, roll, hurt, cheer…, each facing)</td><td>2</td><td>128</td><td>$36</td><td>12 a loop</td></tr>'
         '<tr><td>Bosses and their phase forms — idle, moving and their signature attack</td><td>44</td><td>234</td><td>$66</td><td>8, shown at their size (≤ 200 px)</td></tr>'
         '<tr><td>Companions: the 20 fairies and 4 familiars — float, cast, talk / ko, ranged</td><td>24</td><td>76</td><td>$21</td><td>8</td></tr>'
         '<tr><td>Companions: you on your 11 mounts (both heroes)</td><td>22</td><td>66</td><td>$18</td><td>8</td></tr>'
         '<tr style="border-top:1px solid #2a2f3a"><td><b>Total</b></td><td>92</td><td><b>504</b></td><td><b>~$141</b> (+10 % retakes ≈ $155)</td><td></td></tr></table>'
         'A second attack for each boss later would add 44 clips (~$12). The pilot needed 1 retake in 10 (the slime), hence the 10 %.<br>'
         '<b>Memory and lag</b>: these pictures grow from ~60 MB to ~200 MB as raw pixels in all (estimate) — but only what is on screen is loaded: you and your twin ~40 MB each, one boss ~8 MB in its fight, a fairy or mount ~3 MB. A frame is still one picture to draw, so the drawing cost doesn\'t change.<br>'
         '<b>Time</b>: not published by Google; at an estimated 1–2 minutes a clip, 504 clips is 8–17 hours one at a time, 2–4 hours four at a time, run in the background on your PC with your key.<br>'
         '<b>The rounds</b>: <b>r159</b> — I build the batch: every start picture (each clip\'s own painted frame on its own key colour), a runner for your PC that sends them 4 at a time, skips what is done, retries failures and logs the time and cost of each; the cutter for all of them; and the game reading the new frames (switchable, falling back to today\'s). Then you run the heroes (128 clips, ~$36). '
         '<b>r160</b> — the heroes in the Lab side by side and in the game; fixes; then the bosses (~$66). <b>r161</b> — the fairies, familiars and mounts (~$39); all in.')
IN = [{'k': 'r157-qf_village', 'b': 'village', 'kind': 'video', 't': 'Quick fixes: the village at night (left: before · right: now)', 'd': 'Moonlight instead of black, the windows and lanterns of every building glowing, warm pools before the doors.'},
      {'k': 'r157-qf_cragland', 'b': 'cragland', 'kind': 'video', 't': 'Quick fixes: Cragland at night — the aurora (left: before · right: now)', 'd': 'The northern lights drifting over the upper half of the view, lifting the dark.'},
      {'k': 'r157-qf_dungeon', 'b': 'dungeon', 'kind': 'video', 't': 'Quick fixes: a site, away from the entrance (left: before · right: now)', 'd': 'No longer dimmed twice; your light wider; the floor\'s braziers, runes and glows real lights with their flames.'},
      {'k': 'r157-braziers', 'b': 'braziers', 'kind': 'video', 't': 'The light plan, on: braziers and walls, the pinholes closed (left: today · right: now)', 'd': 'Round 156\'s first scene again with your fixes: no more light leaking through where two walls meet at a corner.'},
      {'k': 'r157-village', 'b': 'village156', 'kind': 'video', 't': 'The village at night, take 2 — no braziers, more lamp posts, the rune-stones brighter (left: round 155\'s dusk · right: take 2)', 'd': 'Your note: "make the runes glow enough to not need the braziers, or add more street lamps". Still a prototype (off in the game).'},
      {'k': 'r157-frames', 'b': 'frames', 'kind': 'video', 't': 'More frames: the slime no longer cut at the sides (left: today\'s frames, now whole)', 'd': 'The Gemini slime on the right still comes from the cut start picture — one more run fixes it (the commands below).'},
      {'k': 'r158-dancer', 'b': 'dancer', 'kind': 'img', 't': 'Round 158: the chained dancer as a spirit (until her painted frames come) — and you, no longer washed out', 'd': 'She sways and bobs a little; her glow breathes. The stone post is recoloured with her for now — her painted frames will have it plain.'},
      {'k': 'r157-title', 'b': 'title', 'kind': 'video', 't': 'The title, take 5 — with the painted third movements (60 s)', 'd': TITLE}]
out = ('// 79n9-za-lab-r157.js — round 157 (made by tools/lab/r157_lab.py — edit there). Picks: r157-<id>.\nvar R157=' + json.dumps(dict(B=B, AUD=AUD, ASK=ASK, TODAY=TODAY, QF=QF, PLACES=PLACES, IDEAS=IDEAS, DRAMA=DRAMA, PAINT=PAINT, PLANS=PLANS, LAG=LAG, CONSIDER=CONSIDER, KEPT=KEPT, IN=IN, SPINE=SPINE, R158=R158, SCENES=SCENES, LAYERS=LAYERS, FPLAN=FPLAN, FB156=FB156, PUZ=PUZ, TRI=TRI, RIGLAG=RIGLAG, FRAMES=FRAMES, COMMANDS=COMMANDS), ensure_ascii=False, separators=(',', ':')) + ';\n'
       + open(os.path.join(H, 'r157_lab_render.js'), encoding='utf-8').read())
open(os.path.join(R, 'lab', 'src', 'js', '79n9-za-lab-r157.js'), 'w', encoding='utf-8').write(out); print('ok')
