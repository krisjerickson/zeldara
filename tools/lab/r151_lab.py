# tools/lab/r151_lab.py — round 151: writes lab/src/js/79n9-u-lab-r151.js (the tabs "Round 151" and "Economy, deeper"). Run from the repo root.
import json, os
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..'))
B = {'pz': '1f8be00736dc53cc86d41b09bf99ef2c', 'toila': 'a573d3ad9188abc6f3cbe981f507d1f3', 'toilb': '8a412f72a84dc2cdebcbeb4fc2fbbd46', 'gs': 'b102a30205992612d398de462a60d4e2', 'flee': '2a869b036cadb5f3883bc41f45987cc5', 'title': '2d6554a05ce95a38fe94c169afb5dced'}
ECO = json.load(open(os.path.join(R, 'tests', 'out', 'eco151.json')))['realms']
IN = [
 {'k': 'r151-in_pz', 't': 'The puzzle pieces — in the game now', 'b': 'pz', 'kind': 'img', 'd': 'Every trap\'s tile in three states (quiet, about to fire, firing), the plates, the steps, the portcullis and the stair seal. The game uses them already; the firing tiles keep the quiet tile\'s size, so the flames and spores reach past the frame.'},
 {'k': 'r151-in_title', 't': 'The title in layers — a first look (5 s, recorded from the game)', 'b': 'title', 'kind': 'video', 'd': 'The new base with the animals, the falls, the lava, the sails and the aurora laid over it. Two things to judge: the base repaint left a faint ghost where the fox was and turned the windmill into a round tower (the turning sails sit on it); and the birds and fish came back mixed up on their shared sheet, so they are left out and asked for again on their own sheets. The aurora\'s reflection now stays off the World Tree. Not switched on in the game until you ✓ (the still painting shows meanwhile).'},
 {'k': 'r151-in_toila', 't': 'Toil loops A — eight tasks × 4 frames', 'b': 'toila', 'kind': 'img', 'd': 'Shared by all forges: pick, haul, cart, bellows, anvil, bucket, winch, slag. They go in with the forge rehaul.'},
 {'k': 'r151-in_toilb', 't': 'Toil B — the forty, each at their trade', 'b': 'toilb', 'kind': 'img', 'd': 'Each spirit as themselves at the task of their old trade; the children hold lanterns for the workers.'},
 {'k': 'r151-in_flee', 't': 'The retreats — every form that is not the last (a sample: side view and going away)', 'b': 'flee', 'kind': 'img', 'd': 'The four forge-masters (2 forms each), Surtharn (5) and Solmyrk (2). They go in with the boss arenas.'},
 {'k': 'r151-in_gs', 't': 'The great boss stairs (the new 14 among the earlier ones)', 'b': 'gs', 'kind': 'img', 'd': 'One for each realm boss, each forge, Surtharn and Solmyrk. They go in with the arenas: the way from a site\'s last floor to its boss.'}]
BUILT = [
 ['xp', 'XP by realm, and less from foes far below you', 'Every XP a realm gives × 0.58 / 1.19 / 1.10 / 0.67 (Gildenmark / Wetlands / Highlands / Ashlands), by where you earn it — the model puts the story path at 115 % of each cap. In sites, forges and Muspelheim, a foe 3+ levels below you gives 25 % less per level beyond 2 (never under 10 %). (The open world already had its own steeper rule from long ago — half XP from one level below — and keeps it.)', None],
 ['spd', 'The monsters\' speed — inside sites, forges and Muspelheim only (your ✓ on keeping the world as it is)', 'Each keeps its place in the order; Ragnarök averages 186 px/s (a little over you with your roll, 177), the others scaled down from there, as you asked. Bosses are unchanged (their own plan).', [['', 'Hearthside', 'Wayfarer', 'Shieldbearer', 'Ragnarök'], [['average speed (px/s)', '105', '144', '169', '186'], ['you walk / with roll', '150 / 177', '150 / 177', '150 / 177', '150 / 177']]]],
 ['sprint', 'The sprint, then winded', 'Monsters cruise at 75 % of their top speed; within 6 tiles and in sight they sprint 1.2–1.6 s at 125 %, then stand winded 1.2 s (a 💨 over them, half speed, +30 % damage taken), and 4 s before the next. The slow brutes and the chargers do not sprint.', None],
 ['notice', 'They notice and chase better', 'They see you from 8 / 10 / 12 / 14 tiles (by difficulty), hear a fight within 8 tiles, call those within 5 tiles when they spot you, and keep after you 6 / 10 / 14 / 20 s after they last saw you.', None],
 ['stairs', 'The stairs: the crowd, the wardens and the horn', 'Wardens stand at the stairs from the start (0 / 2 / 3 / 3) and only leave their post when you come close. The first time you come in sight of the stairs, one sounds a horn and calls 0 / 2 / 4 / 4 more — shouting "Guard the door!" the first three times in each site. While you are near the stairs, the monsters after you run to crowd them (up to 0 / 3 / 5 / all). The stairs open when one warden (Wayfarer) or none (Shieldbearer, Ragnarök) still stands, and the crowd is broken. (The walk-on stairs of the new sites did not check the crowd before; they do now.)', None],
 ['glory', 'Glory: the tally on the load screen', 'Each adventure site you clear remembers the difficulty you cleared it at, and every saved game on the load screen shows its count of each mark (stars as stand-ins until the marks are painted). Clearing a site again at another difficulty comes with the site screen.', None],
 ['tome', 'The Tome', 'Each monster\'s entry says how fast it moves inside and whether it sprints.', None]]
NOTES = [
 ['eco_gold_a: too dramatic, something in between', 'In-between options are in the new "Economy, deeper" tab, with gold measured against everything it can buy.'],
 ['eco_gold_b: deeper proposal and analysis, its own lab', 'That tab: what each realm pays, what there is to buy, where gold comes from, four options side by side, farming and replays.'],
 ['site_replay: only twice per site, full then half, scaled to level, then glory', 'Your rule is option A in the economy tab, with three companions (no purses in cleared sites, the world thins where you farm, the same for XP).'],
 ['site_screen: the overworld site picture, painted scenery behind, painted marks', 'The screen will show the site\'s big map picture over a painted backdrop of its realm (5 backdrops ordered) and the painted marks (all three sets ordered, so you choose from paintings).'],
 ['glory_b: yes, but painted; glory_a and glory_c ✓', 'All three sets ordered as paintings; A has a "lit" version for the moment you earn one.'],
 ['glory_room: the twin shows you the library and the tapestry the first time, after your first site', 'Planned so: after your first adventure site, Zola (or Zoldor) waits at the library door and walks you in; the Glory room and its pieces are ordered.'],
 ['hard_multi: not too much walking between', 'Clues sit on the floor just above or below, at most one floor away, and always near the stairs you take anyway.'],
 ['hard_quiet: harder only for enemies; Ragnarök as Shieldbearer; wrong step 1 / 2 / 2', 'The table below.'],
 ['lay_build / lay_size: 75 % more area', 'Towers ≈ 2,700 walkable tiles a floor, dungeons ≈ 4,700.'],
 ['lay_deep: several elements in one dungeon; keep the rooms and lakes from before', 'And your new message: centre lakes and open sky in big halls, interior walls, lakes, rivers, pits and ponds with walkways, roots coming down — all kept (next section).'],
 ['spd_spread: Ragnarök at 1.0 (186), others down from there', 'Built so (Hearthside 105, Wayfarer 144, Shieldbearer 169).'],
 ['stair_horn: monsters saying "Guard the door!" the first few times in a site', 'Built: the first three times in each site.']]
PAINT = [['The glory marks', '2 sheets · 16', 'Set A (4 + lit), set B (4 rune-stones), set C (4 beasts)'],
         ['The site screen\'s backdrops', '5 paintings', 'Gildenmark, Wetlands, Highlands, Ashlands, Asgard'],
         ['The Glory room', '1 painting + 1 sheet · 4', 'The room with its blank tapestry wall; pedestal, trophy, roundel (woven and not yet)'],
         ['The winch bridge and walkways', '1 sheet · 6', 'Drawbridge raised and lowered, rope winch slack and wound, plank walkway down and pulled up'],
         ['The mirror hall', '1 sheet · 8', 'Sun-font, mirror in four turns, mirror lit, light door sealed and open'],
         ['The rune grid', '1 sheet · 8', 'Six rune tiles, the aligned glow, the turning plate'],
         ['The hints', '1 sheet · 2', 'The big hint tapestry (the game weaves the pattern on it), a clue tablet'],
         ['Big set pieces for the deep', '1 sheet · 4', 'Two curtains of roots coming down, the open sky falling into a hall, the pit\'s edge'],
         ['The title\'s birds and fish again', '2 sheets · 12', 'Each on its own sheet this time']]
NEXT = ['The site screen (Tab at a site) with the site\'s map picture, its backdrop and the marks; replays at other difficulties; your replay rule once you pick in the economy tab',
        'The site generator remade: building shapes and the deep, 75 % larger, keeping every old element, with the sequence puzzles (the Gildenmark first, shown to you site by site)',
        'The alphas with keys, two kinds of puzzle joined, the state gates, the timed steps, the puzzle wardens',
        'The Glory room, the twin\'s first visit, the tapestry',
        'Round 149\'s picks still waiting: the forge rehaul (with the toil loops), the boss windows and patterns, every phase in its own arena (with the retreats and great stairs), the fairy trials']
EOPT = [['now', 'Today', 'as it is', '', False],
        ['light', '1 · ×0.75 everywhere', 'all gold three-quarters', 'All gold (purses, chests, prizes) at 75 %. Explorers can still buy everything; story players about half to three-quarters of it.', False],
        ['purse', '2 · Cut where it piles up', 'world purses ½, side sites 0.55, castles and mage towers 0.7; realm sites, bosses and chests as they are', 'Cut only the sources you meet over and over (monsters\' purses in the world and the side places), keep the realm sites, the bosses and the chests whole — so exploring the story\'s path still feels rich.', True],
        ['mid', '3 · ×0.6 everywhere', 'all gold 60 %', 'A firmer cut: an explorer can about buy everything once; a story player half of it.', False],
        ['ab', '4 · ×0.5 everywhere (between round 150\'s A and B)', 'all gold half', 'Halve everything: story players buy under half of what there is — choices matter a lot.', False]]
data = dict(B=B, IN=IN, BUILT=BUILT, NOTES=NOTES, PAINT=PAINT, NEXT=NEXT, ECO=ECO, EOPT=EOPT)
out = ('// 79n9-u-lab-r151.js — round 151 (made by tools/lab/r151_lab.py — edit there): the paintings in, what was built, the site design, and the economy, deeper. Picks: r151-<id>, eco151-<id>.\nvar R151='
       + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n' + open(os.path.join(H, 'r151_lab_render.js'), encoding='utf-8').read())
open(os.path.join(R, 'lab', 'src', 'js', '79n9-u-lab-r151.js'), 'w', encoding='utf-8').write(out)
print('ok')
