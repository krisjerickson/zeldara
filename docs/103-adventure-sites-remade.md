# 103 — The adventure sites, remade: the study

Round 145g. Measured from the game's own floors (tests/site_survey.py, all 20 tower/dungeon sites, 105 floors). Times are estimates: walking at the hero's speed (180 px/s), plus about 9 s of fighting per room.

| Site | Realm | Boss | Floors | Open | Shortest (min) | Full clear (min) |
|---|---|---|---|---|---|---|
| Silverwood Palace | 1 | yes | 5 | 50 % | 3.7 | 7.0 |
| Sunken Courtyard | 1 | yes | 5 | 64 % | 3.2 | 7.8 |
| The Leafbound Library | 1 |  | 4 | 70 % | 2.6 | 6.4 |
| The Pale Keep | 1 |  | 5 | 62 % | 3.4 | 7.6 |
| The Toadstool Deep | 1 |  | 4 | 23 % | 2.8 | 5.8 |
| Rimehall | 2 | yes | 6 | 54 % | 3.7 | 8.6 |
| The Ringmere | 2 | yes | 6 | 18 % | 4.5 | 8.0 |
| Moonglass Spire | 2 |  | 5 | 37 % | 3.4 | 6.3 |
| Glimmerdeep | 2 |  | 4 | 58 % | 3.9 | 9.1 |
| Root Hollow | 2 |  | 3 | 57 % | 2.1 | 6.7 |
| Starlit Observatory | 3 | yes | 7 | 35 % | 4.4 | 8.8 |
| Bonedeep | 3 | yes | 4 | 80 % | 3.0 | 11.2 |
| Sky Cloister | 3 |  | 6 | 44 % | 4.1 | 8.0 |
| The Dusk Hall | 3 |  | 7 | 48 % | 4.6 | 9.6 |
| The Hundred Pillars | 3 |  | 4 | 32 % | 3.5 | 6.6 |
| Dawn Sanctum | 4 | yes | 8 | 28 % | 4.7 | 9.4 |
| The Molten Isles | 4 | yes | 6 | 21 % | 4.1 | 8.4 |
| The Still Hall | 4 |  | 6 | 64 % | 4.3 | 9.3 |
| Tumblestone | 4 |  | 4 | 68 % | 3.0 | 10.1 |
| The Winding Deep | 4 |  | 6 | 25 % | 4.5 | 9.0 |

**Open** is the walkable share of each floor's grid (the rest is walls, rock and the void outside). Today it ranges from 18 % (the Lake Ring) to 80 % (the Bone Pit). The target for every floor: 65–80 %.

## Layouts: open by default

- **Open cavern** (dungeons): One great cave per floor, 70–80 % walkable: rock islands, stalagmite clusters, an underground lake or lava lake you walk around (or cross by a bridge you lower), chasms that split it into zones joined by bridges.
- **The great hall** (towers, castles, mage towers): Wide halls and galleries, 65–75 % walkable: pillars, fountains, statues and furniture as the obstacles; walls only round the outside and a few partitions; balconies over lower floors.
- **The courtyard ring** (keeps, cloisters): A ring of open courtyards round a central feature (a tree, a well, the boss arena), gates between them that open with levers.
- **Terraces** (crag sites, spiral chasm, vale): Broad terraces at different heights joined by ramps and stairs, cliffs between them as the walls — the drop is the obstacle.

## Five ways to show what lies outside the walls

1. **Sky and far land** — Beyond the walls, the realm itself far below and around: a painted panorama of the site's realm (the Gildenmark's meadows, Fernheim's marsh…) seen from the site's height, drifting slowly with the camera (parallax). Towers look out over the land; dungeons see nothing but this is replaced by option 3.
2. **Layered depth** — Three painted layers outside the walls moving at different speeds — near rubble or branches, middle cliffs or roofs, far mist — so the floor feels like one part of a bigger place.
3. **The abyss with a glow** — For dungeons: outside the walls the dark falls away into a chasm lit from far below in the site's color (green fungus light, blue water light, red lava light), with slow drifting motes.
4. **The walls are the world** — No outside at all: the walls are thick painted rock, roots or masonry filling to the screen's edge, with small details (roots, cracks, banners, windows with light) — the floor is carved out of a solid world.
5. **A painted map edge** — Outside the walls, the floor fades to a hand-drawn parchment map of the site in the Tome's style — what you have explored inked in, the rest blank. It doubles as the floor map.

## Floor and wall contrast

Walls get a darker cap and a light rim along their base; floors are lifted half a step brighter and less busy; a soft shadow falls from every wall onto the floor. The check: the floor-to-wall brightness difference at least 30 % on every site (measured from the paintings).

## Length: four sizes

- **Short** (10–15 min): 3 floors, few side rooms, 1–2 secrets
- **Medium** (15–25 min): 4 floors, a lever puzzle and a secret room
- **Long** (25–40 min): 5 floors, a puzzle per floor, a trap gauntlet, 2–3 secret rooms
- **Extra long** (40–60 min): the four realm-boss sites only: 5–6 floors, phase arenas with the chase, every mechanic of the site

## Puzzles, secrets and traps

- **Secret walls:** A crack, a draft (dust drifting), a different brick — Tab on it to open a hidden room (artifacts, rare chests).
- **Levers and gates:** Gates that open with a lever somewhere else on the floor; sometimes two levers at once (your familiar holds one).
- **Pressure plates:** Stand on it, or push a block onto it, to hold a door open.
- **Hidden chests:** Chests are rarer and hidden: behind secret walls, at the end of a trap run, under a puzzle, or seen across a chasm before you find the way round.
- **Stairs behind a puzzle:** On some floors the stairs down are found only by solving the floor's puzzle (always signposted: a sealed stair you can see).
- **Booby traps, thematic:** Spike floors in the Bone Pit, falling icicles in the Frost Cathedral, flame jets in the Ember Spire, spore clouds in the Mushroom Hollow — each with a way to switch it off (a lever, a rune, freezing the mechanism, a fairy's light).
- **Site keys:** Each site has one object of its own that works its puzzles (the spire's silver bell, the lake's sluice wheel, the observatory's star lens).

## Stairs

Stairs taken by walking onto them (no key), with the floor fading as you go down; each site gets its own painted stairs (root stairs, ice stairs, bone stairs, obsidian stairs, rope ladders, lifts, spiral stone) — a new paint wave once the layouts are picked.

## A saga for every site

First drafts, written to the site's look and boss — to be fitted to the names and stories each site already has, and widened to the mage towers next.

**Silverwood Palace.** A palace of pale silver wood grown, not built, by the first elves of the Gildenmark. When the goblin king seized it, the trees stopped singing. Climb the living branches, wake the silver birches floor by floor, and the spire sings again at the top.

**Sunken Courtyard.** A summer court that slid into the earth in one night. Its fountains still run underground; its lanterns still burn. The dark warlock keeps the court's last feast frozen in place — free the dancers and the courtyard rises a little with every floor.

**The Leafbound Library.** Books whose pages are leaves, shelved in a tree that is also a library. Whoever reads aloud here is heard by the forest. Find the three lost verses to open the reading room where the twin's saga waits.

**The Pale Keep.** A border keep that kept the peace by keeping its gates open. The goblins shut them. Every gate you open lets the meadow back in — grass through the flagstones, birds in the halls.

**The Toadstool Deep.** Underground, the fairies grew a forest of glowing mushrooms to light their roads. The spores now make the wanderers dream. Follow the singing caps to the fairy queen's sleeping chamber.

**Rimehall.** A cathedral of ice raised over Fernheim's marsh springs to keep them pure. The swamp witch froze the choir mid-song. Thaw the bells one by one; each rung bell melts a floor.

**The Ringmere.** A ring of drowned halls around an underground lake, the old storehouses of Fernheim's fisher-folk. The storm mage drained the lake to find what they hid. Raise the water again, floor by floor, by turning the old sluices.

**Moonglass Spire.** Glassmakers caught moonlight in glass here. The glass remembers every face that looked into it. Find the mirror that shows the way, not your face.

**Glimmerdeep.** A grotto where the crystals hum when water drips on them — the marsh's own instrument. Tune them and hidden ways open in the song.

**Root Hollow.** Where the World Tree's smallest root drinks from Fernheim. Something has been gnawing it. Follow the gnaw marks down.

**Starlit Observatory.** Dwarven astronomers charted every star from this crag-top tower. The iron sentinel was their clockwork guard and now counts only enemies. Re-align the star lenses to stop its count.

**Bonedeep.** The oldest dragon of Cragland chose this pit to die in, and its bones became a maze. The rock dragon guards its ancestor's rest. Pass the bone gates by bringing back what each one lost.

**Sky Cloister.** Monks who lived above the clouds and rang wind-bells to warn of storms. The bells are silent; the storms come unannounced. Ring them in the right order.

**The Dusk Hall.** A vale of waterfalls between two crags where travelers were always welcome. The bridges have been pulled up. Lower them to bring the travelers home.

**The Hundred Pillars.** A dwarf king's hall of a thousand pillars, each carved with one of his deeds. One pillar is a lie. Find it.

**Dawn Sanctum.** A tower of obsidian built round a living flame the first smiths of Cinderheim swore to keep. The shadow lord would smother it. Carry the flame up, brazier to brazier.

**The Molten Isles.** The lava titan sleeps under Cinderheim's forges, its heartbeat their bellows. Waking it was the binders' doing. Cool its veins, floor by floor, before it breaks the surface.

**The Still Hall.** A hall of black glass where your reflection walks a moment behind you — and sometimes a different way. Follow the one that is not yours.

**Tumblestone.** A giant's game of stones left in the middle of a fight. Finish the game to open the way.

**The Winding Deep.** A chasm that winds down to Cinderheim's first fire. Each turn of the spiral is older than the last; the deepest is older than the gods.
