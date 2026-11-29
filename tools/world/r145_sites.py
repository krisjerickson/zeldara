#!/usr/bin/env python3
"""Round 145g — THE ADVENTURE SITES, REMADE: the study (Kris: open floors like the overworld, keep each site's variety, contrast between floor and
walls, five new ways to show what lies outside the walls, fewer floors, short/long playthrough times, which sites matter, puzzles, secret doors,
levers, traps, stairs, and a saga for every site). Reads tests/out/site_survey.json (the game's own floors, measured) and writes
docs/103-adventure-sites-remade.md and lab/src/js/79n9-k-lab-sites145.js.      python tools/world/r145_sites.py"""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SV = json.load(open(os.path.join(R, 'tests', 'out', 'site_survey.json')))
T, SPD, FIGHT = 32, 180, 9      # tile px, hero px/s, seconds per room's fight (estimate, from the playthrough model)
SAGA = {
 's1_tower': ('The Silverwood Spire', 'A palace of pale silver wood grown, not built, by the first elves of the Gildenmark. When the goblin king seized it, the trees stopped singing. Climb the living branches, wake the silver birches floor by floor, and the spire sings again at the top.'),
 's1_dungeon': ('The Sunken Courtyard', 'A summer court that slid into the earth in one night. Its fountains still run underground; its lanterns still burn. The dark warlock keeps the court\'s last feast frozen in place — free the dancers and the courtyard rises a little with every floor.'),
 's1_b_elven_library': ('The Leafbound Library', 'Books whose pages are leaves, shelved in a tree that is also a library. Whoever reads aloud here is heard by the forest. Find the three lost verses to open the reading room where the twin\'s saga waits.'),
 's1_b_hyrule_keep': ('The Meadow Keep', 'A border keep that kept the peace by keeping its gates open. The goblins shut them. Every gate you open lets the meadow back in — grass through the flagstones, birds in the halls.'),
 's1_b_mushroom_forest': ('The Mushroom Hollow', 'Underground, the fairies grew a forest of glowing mushrooms to light their roads. The spores now make the wanderers dream. Follow the singing caps to the fairy queen\'s sleeping chamber.'),
 's2_tower': ('The Frost Cathedral', 'A cathedral of ice raised over Fernheim\'s marsh springs to keep them pure. The swamp witch froze the choir mid-song. Thaw the bells one by one; each rung bell melts a floor.'),
 's2_dungeon': ('The Lake Ring', 'A ring of drowned halls around an underground lake, the old storehouses of Fernheim\'s fisher-folk. The storm mage drained the lake to find what they hid. Raise the water again, floor by floor, by turning the old sluices.'),
 's2_b_moonglass': ('The Moonglass Halls', 'Glassmakers caught moonlight in glass here. The glass remembers every face that looked into it. Find the mirror that shows the way, not your face.'),
 's2_b_crystal_grotto': ('The Crystal Grotto', 'A grotto where the crystals hum when water drips on them — the marsh\'s own instrument. Tune them and hidden ways open in the song.'),
 's2_b_root_hollow': ('The Root Hollow', 'Where the World Tree\'s smallest root drinks from Fernheim. Something has been gnawing it. Follow the gnaw marks down.'),
 's3_tower': ('The Star Observatory', 'Dwarven astronomers charted every star from this crag-top tower. The iron sentinel was their clockwork guard and now counts only enemies. Re-align the star lenses to stop its count.'),
 's3_dungeon': ('The Bone Pit', 'The oldest dragon of Cragland chose this pit to die in, and its bones became a maze. The rock dragon guards its ancestor\'s rest. Pass the bone gates by bringing back what each one lost.'),
 's3_b_sky_cloister': ('The Sky Cloister', 'Monks who lived above the clouds and rang wind-bells to warn of storms. The bells are silent; the storms come unannounced. Ring them in the right order.'),
 's3_b_rivendell': ('The Hidden Vale', 'A vale of waterfalls between two crags where travelers were always welcome. The bridges have been pulled up. Lower them to bring the travelers home.'),
 's3_b_pillared_hall': ('The Pillared Hall', 'A dwarf king\'s hall of a thousand pillars, each carved with one of his deeds. One pillar is a lie. Find it.'),
 's4_tower': ('The Ember Spire', 'A tower of obsidian built round a living flame the first smiths of Cinderheim swore to keep. The shadow lord would smother it. Carry the flame up, brazier to brazier.'),
 's4_dungeon': ('The Ember Deep', 'The lava titan sleeps under Cinderheim\'s forges, its heartbeat their bellows. Waking it was the binders\' doing. Cool its veins, floor by floor, before it breaks the surface.'),
 's4_b_reflecting_hall': ('The Reflecting Hall', 'A hall of black glass where your reflection walks a moment behind you — and sometimes a different way. Follow the one that is not yours.'),
 's4_b_boulder_field': ('The Boulder Field', 'A giant\'s game of stones left in the middle of a fight. Finish the game to open the way.'),
 's4_b_spiral_chasm': ('The Spiral Chasm', 'A chasm that winds down to Cinderheim\'s first fire. Each turn of the spiral is older than the last; the deepest is older than the gods.'),
}
rows = []
for s in SV:
    F = [f for f in s['floors'] if 'err' not in f]
    short = sum(max(0, f['short']) for f in F) * T / SPD
    sweep = sum(f['reach'] for f in F) / 6 * T / SPD      # the long walk: sweeping every open tile, seeing 3 tiles either side
    rooms = sum((f['rooms'] if isinstance(f['rooms'], (int, float)) else 6) for f in F)
    rows.append({'id': s['id'], 'name': s['name'], 'sec': s['sec'], 'boss': s['boss'], 'floors': len(F),
                 'open': round(100 * sum(f['open'] for f in F) / max(1, len(F))), 'short_min': round((short + 3 * FIGHT * len(F)) / 60, 1),
                 'long_min': round((sweep + rooms * FIGHT) / 60, 1)})
OUT = ['wild_sky', 'parallax_realm', 'abyss_glow', 'living_walls', 'map_vignette']
OUTSIDE = [('Sky and far land', 'Beyond the walls, the realm itself far below and around: a painted panorama of the site\'s realm (the Gildenmark\'s meadows, Fernheim\'s marsh…) seen from the site\'s height, drifting slowly with the camera (parallax). Towers look out over the land; dungeons see nothing but this is replaced by option 3.'),
           ('Layered depth', 'Three painted layers outside the walls moving at different speeds — near rubble or branches, middle cliffs or roofs, far mist — so the floor feels like one part of a bigger place.'),
           ('The abyss with a glow', 'For dungeons: outside the walls the dark falls away into a chasm lit from far below in the site\'s color (green fungus light, blue water light, red lava light), with slow drifting motes.'),
           ('The walls are the world', 'No outside at all: the walls are thick painted rock, roots or masonry filling to the screen\'s edge, with small details (roots, cracks, banners, windows with light) — the floor is carved out of a solid world.'),
           ('A painted map edge', 'Outside the walls, the floor fades to a hand-drawn parchment map of the site in the Tome\'s style — what you have explored inked in, the rest blank. It doubles as the floor map.')]
LAYOUTS = [('Open cavern', 'dungeons', 'One great cave per floor, 70–80 % walkable: rock islands, stalagmite clusters, an underground lake or lava lake you walk around (or cross by a bridge you lower), chasms that split it into zones joined by bridges.'),
           ('The great hall', 'towers, castles, mage towers', 'Wide halls and galleries, 65–75 % walkable: pillars, fountains, statues and furniture as the obstacles; walls only round the outside and a few partitions; balconies over lower floors.'),
           ('The courtyard ring', 'keeps, cloisters', 'A ring of open courtyards round a central feature (a tree, a well, the boss arena), gates between them that open with levers.'),
           ('Terraces', 'crag sites, spiral chasm, vale', 'Broad terraces at different heights joined by ramps and stairs, cliffs between them as the walls — the drop is the obstacle.')]
TIMES = [('Short', '10–15 min', '3 floors, few side rooms, 1–2 secrets'), ('Medium', '15–25 min', '4 floors, a lever puzzle and a secret room'), ('Long', '25–40 min', '5 floors, a puzzle per floor, a trap gauntlet, 2–3 secret rooms'), ('Extra long', '40–60 min', 'the four realm-boss sites only: 5–6 floors, phase arenas with the chase, every mechanic of the site')]
MECH = [('Secret walls', 'A crack, a draft (dust drifting), a different brick — Tab on it to open a hidden room (artifacts, rare chests).'),
        ('Levers and gates', 'Gates that open with a lever somewhere else on the floor; sometimes two levers at once (your familiar holds one).'),
        ('Pressure plates', 'Stand on it, or push a block onto it, to hold a door open.'),
        ('Hidden chests', 'Chests are rarer and hidden: behind secret walls, at the end of a trap run, under a puzzle, or seen across a chasm before you find the way round.'),
        ('Stairs behind a puzzle', 'On some floors the stairs down are found only by solving the floor\'s puzzle (always signposted: a sealed stair you can see).'),
        ('Booby traps, thematic', 'Spike floors in the Bone Pit, falling icicles in the Frost Cathedral, flame jets in the Ember Spire, spore clouds in the Mushroom Hollow — each with a way to switch it off (a lever, a rune, freezing the mechanism, a fairy\'s light).'),
        ('Site keys', 'Each site has one object of its own that works its puzzles (the spire\'s silver bell, the lake\'s sluice wheel, the observatory\'s star lens).')]
STAIRS = 'Stairs taken by walking onto them (no key), with the floor fading as you go down; each site gets its own painted stairs (root stairs, ice stairs, bone stairs, obsidian stairs, rope ladders, lifts, spiral stone) — a new paint wave once the layouts are picked.'
NM = {r['id']: r['name'] for r in rows}
D = {'rows': rows, 'outside': OUTSIDE, 'layouts': LAYOUTS, 'times': TIMES, 'mech': MECH, 'saga': [[k, NM.get(k, v[0]), v[1]] for k, v in SAGA.items()], 'stairs': STAIRS}
md = ['# 103 — The adventure sites, remade: the study', '', 'Round 145g. Measured from the game\'s own floors (tests/site_survey.py, all 20 tower/dungeon sites, %d floors). Times are estimates: walking at the hero\'s speed (180 px/s), plus about 9 s of fighting per room.' % sum(r['floors'] for r in rows), '',
      '| Site | Realm | Boss | Floors | Open | Shortest (min) | Full clear (min) |', '|---|---|---|---|---|---|---|']
md += ['| %s | %d | %s | %d | %d %% | %.1f | %.1f |' % (r['name'], r['sec'], 'yes' if r['boss'] else '', r['floors'], r['open'], r['short_min'], r['long_min']) for r in rows]
md += ['', '**Open** is the walkable share of each floor\'s grid (the rest is walls, rock and the void outside). Today it ranges from 18 % (the Lake Ring) to 80 % (the Bone Pit). The target for every floor: 65–80 %.', '', '## Layouts: open by default', '']
md += ['- **%s** (%s): %s' % l for l in LAYOUTS] + ['', '## Five ways to show what lies outside the walls', ''] + ['%d. **%s** — %s' % (i + 1, a, b) for i, (a, b) in enumerate(OUTSIDE)]
md += ['', '## Floor and wall contrast', '', 'Walls get a darker cap and a light rim along their base; floors are lifted half a step brighter and less busy; a soft shadow falls from every wall onto the floor. The check: the floor-to-wall brightness difference at least 30 % on every site (measured from the paintings).', '',
       '## Length: four sizes', ''] + ['- **%s** (%s): %s' % t for t in TIMES]
md += ['', '## Puzzles, secrets and traps', ''] + ['- **%s:** %s' % m for m in MECH] + ['', '## Stairs', '', STAIRS, '', '## A saga for every site', '', 'First drafts, written to the site\'s look and boss — to be fitted to the names and stories each site already has, and widened to the mage towers next.', ''] + ['**%s.** %s' % (NM.get(k, v[0]), v[1]) + '\n' for k, v in SAGA.items()]
open(os.path.join(R, 'docs', '103-adventure-sites-remade.md'), 'w', encoding='utf-8').write('\n'.join(md))
js = '// 79n9-k-lab-sites145.js — round 145g: the adventure sites remade, the study (made by tools/world/r145_sites.py — edit there).\nvar SITES145=' + json.dumps(D, ensure_ascii=False) + ';\n' + open(os.path.join(R, 'tools', 'world', 'r145_sites_tab.js'), encoding='utf-8').read()
open(os.path.join(R, 'lab', 'src', 'js', '79n9-k-lab-sites145.js'), 'w', encoding='utf-8').write(js)
print(len(rows), 'sites')
