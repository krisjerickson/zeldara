# 107 — Every camp and site leans to an element

Round 146. Kris: "make sure that different monster camps and adventure sites are somewhat thematic in terms of elements, having a bias towards enemies of 1 or a few different elements … not so much that it's easy with cold weapons versus fire enemies … not solely monsters of that element … The elements should also match the boss for the adventure site. Also use these elements to help build out the saga and story for each adventure site and how the remake of the level looks."

## How it works (built)

**Every place has two elements:**
- **Main:** the boss's element at a realm boss site; at a bonus site, the vault's guardian now takes the site's two elements.
- **Second:** from the site's saga, or from what a camp is (a fisher's fire is water and fire).

**Foes still come from the same realm rosters** (80 % the place's own kind, 15 % the realm's other kinds, 5 % visitors from other realms). Only the odds change:
- about **40 %** of a place's foes are of its main element;
- about **18 %** are of its second element;
- the other **~42 %** are anything else.

**The odds are fitted to each roster:**
- A roster already full of the main element is thinned toward that share. Fernheim's towers are mostly water, so Moonglass would otherwise be 94 % water and shadow.
- A roster with few of them is raised. Fernheim has few storm foes, so Rimehall would otherwise be 13 % storm.
- The weights are kept between ¼ and 8, so a place with almost none of its element still mostly has other foes.

**What this means in play:**
- A weapon of the right element helps in about three fights in five.
- A wrong one still works against the rest.
- The matchup arrows (▲/▼) and the familiar's word tell you before you swing.
- Weapon element damage now counts only against foes weak to it (doc 105 §4). Together these make the choice of weapon matter without making any place a walkover.

**Measured:** `tests/test_round146.py` draws 3,000 foes for every site and camp and writes the shares to `tests/out/elem146.json`.

## The twenty sites: elements, saga and the look of the remake

The sagas of doc 103 are rewritten here so each fits its element and its real boss. In two realms the first drafts named the wrong boss (Silverwood/Sunken Courtyard and Rimehall/Ringmere were swapped); this fixes it.

### Gildenmark (grass realm)

**Silverwood Palace** (tower, boss: the Dark Warlock) — **shadow**, then grass.
- **Saga:** a palace of pale silver wood grown by the first elves. The warlock poured shadow into its sap, and now the trees sing in a minor key and their shadows move on their own. Wake the silver birches floor by floor; each one you wake pushes the shade one floor higher, until the warlock has nowhere left to stand.
- **Look:** silver trunks for walls with violet shade pooling between them. Leaves go from black at the bottom to silver at the top. Lanterns of moth-light.

**Sunken Courtyard** (dungeon, boss: the Goblin King) — **earth**, then grass.
- **Saga:** a summer court that slid into the earth in one night. The goblin king dug down to it and made its feast hall his throne room. Its fountains still run underground and roots break through the mosaics. Free the dancers he set to work in the mud, and the courtyard rises a little with every floor.
- **Look:** cracked marble under packed earth, goblin scaffolding and spoil heaps, roots and moss through the tiles, and the old fountains as calm spots.

**The Leafbound Library** (tower) — **grass**, then storm.
- **Saga:** books whose pages are leaves, shelved in a tree that is also a library. Whoever reads aloud here is heard by the forest, and a summer storm once answered. Find the three lost verses to open the reading room.
- **Look:** living shelves, drifting leaf-pages, and the high floors under a glass canopy with rain and far lightning.

**The Pale Keep** (tower) — **earth**, then shadow.
- **Saga:** a border keep that kept the peace by keeping its gates open. The goblins walled them up with rubble. Every gate you open lets the meadow back in.
- **Look:** pale stone. Rubble walls and goblin tunnels in the lower floors; grass through the flagstones higher up.

**The Toadstool Deep** (dungeon) — **grass**, then shadow.
- **Saga:** the fairies grew a forest of glowing mushrooms to light their roads. The spores now make wanderers dream dark dreams. Follow the singing caps to the fairy queen's sleeping chamber.
- **Look:** giant caps in teal and pink, dream-shadows drifting between them, and spore fog over the abyss outside the walls.

### Fernheim (water realm)

**Rimehall** (tower, boss: the Storm Mage) — **storm**, then water.
- **Saga:** a cathedral of ice raised over Fernheim's marsh springs to keep them pure. The storm mage made its bell tower his lightning rod, and the thunder cracked the choir's ice mid-song. Ring the bells one by one to draw the storm down into the stone.
- **Look:** blue ice, with cracks that flash white when the thunder rolls. Storm clouds sit outside the high windows and meltwater channels run across the floors.

**The Ringmere** (dungeon, boss: the Swamp Witch) — **water**, then grass.
- **Saga:** a ring of drowned halls around an underground lake, the old storehouses of the fisher-folk. The swamp witch flooded them and grew her mire in the stores. Turn the old sluices floor by floor and drain her marsh back into the lake.
- **Look:** waist-deep halls, reeds and lily mats inside the walls, and dry stone appearing as you turn each sluice.

**Moonglass Spire** (tower) — **water**, then shadow.
- **Saga:** glassmakers caught moonlight in glass here, and the glass remembers every face that looked into it. Find the mirror that shows the way, not your face.
- **Look:** pale glass floors over dark water, and reflections that lag behind you.

**Glimmerdeep** (dungeon) — **water**, then earth.
- **Saga:** a grotto where the crystals hum when water drips on them — the marsh's own instrument. Tune them and hidden ways open in the song.
- **Look:** dripping crystal columns and still pools; the walls are the world here (concept 4).

**Root Hollow** (dungeon) — **grass**, then earth.
- **Saga:** where the World Tree's smallest root drinks from Fernheim. Something has been gnawing it. Follow the gnaw marks down.
- **Look:** a root the width of a hall, earthen tunnels, sap-light.

### Cragland (earth realm)

**Starlit Observatory** (tower, boss: the Iron Sentinel) — **storm**, then earth.
- **Saga:** dwarven astronomers charted every star from this crag-top tower and powered its great lens with lightning. The iron sentinel was their clockwork guard and now counts only enemies. Re-align the star lenses to stop its count.
- **Look:** brass, copper coils and arcing lightning; the open sky outside (concept 1).

**Bonedeep** (dungeon, boss: the Rock Dragon) — **earth**, then shadow.
- **Saga:** the oldest dragon of Cragland chose this pit to die in, and its bones became a maze. The rock dragon guards its ancestor's rest. Pass the bone gates by bringing back what each one lost.
- **Look:** a ribcage cavern, stone that is half bone, and shadow at every turn.

**Sky Cloister** (tower) — **storm**, then water.
- **Saga:** monks who lived above the clouds rang wind-bells to warn of storms. The bells are silent; the storms come unannounced. Ring them in the right order.
- **Look:** cloud terraces, rain curtains, and bells swinging in the gusts.

**The Dusk Hall** (tower) — **water**, then grass.
- **Saga:** a vale of waterfalls between two crags where travelers were always welcome. The bridges have been pulled up. Lower them to bring the travelers home.
- **Look:** falls on every side and green ledges; layered depth falling away outside (concept 2).

**The Hundred Pillars** (dungeon) — **earth**, then shadow.
- **Saga:** a dwarf king's hall of pillars, each carved with one of his deeds. One pillar is a lie, and its shadow falls the wrong way. Find it.
- **Look:** an endless colonnade with shadows cast by lamps.

### Cinderheim (fire realm)

**Dawn Sanctum** (tower, boss: the Shadow Lord) — **shadow**, then fire.
- **Saga:** a tower of obsidian built round a living flame the first smiths swore to keep. The shadow lord would smother it. Carry the flame up, brazier to brazier, pushing the dark back floor by floor.
- **Look:** black glass, braziers you light one by one, and darkness thinning as you climb.

**The Molten Isles** (dungeon, boss: the Lava Titan) — **fire**, then earth.
- **Saga:** the lava titan sleeps under Cinderheim's forges, its heartbeat their bellows. Waking it was the binders' doing. Cool its veins, floor by floor, before it breaks the surface.
- **Look:** basalt islands in a lava sea, with veins that dim as you cool them.

**The Still Hall** (tower) — **shadow**, then earth.
- **Saga:** a hall of black glass where your reflection walks a moment behind you, and sometimes a different way. Follow the one that is not yours.
- **Look:** mirror floors and a dark crystal sky.

**Tumblestone** (dungeon) — **earth**, then fire.
- **Saga:** a giant's game of stones, left mid-play in a field of cooling cinders. Finish the game to open the way. This is the home of the block-pushing puzzles.
- **Look:** great carved stones on a scorched board, embers in the cracks.

**The Winding Deep** (dungeon) — **fire**, then storm.
- **Saga:** a chasm that winds down to Cinderheim's first fire, with hot winds howling up it. Each turn of the spiral is older than the last.
- **Look:** a spiral ledge, updrafts carrying sparks, and the abyss glow below (concept 3).

## The sixty camps

**Each camp's two elements come from what it is.** Examples:

| Gildenmark | Fernheim | Cragland | Cinderheim |
|---|---|---|---|
| Goblin Campfire: earth/fire | Fisher's Fire: water/fire | Miner's Fire: earth/fire | Cultist Bonfire: fire/shadow |
| Fairy Ring: grass/shadow | Witch's Cauldron: shadow/water | Star Obelisk: storm/shadow | Bone Hoard: shadow/fire |
| Roc Nest: storm/grass | Heron Nest: water/storm | Eagle Eyrie: storm/earth | Phoenix Roost: fire/storm |

The full table is `ZELT146.CAMPS` in `src/js/27zz-elem146.js`.

**What is the same as before:**
- The camps are in the same places, with the same rewards.
- They are built from the same dice, so saves keep their camps.

## Still to do with this

- **The fixed hunting grounds (doc 105 §1):** each ground takes the elements of the camps inside it.
- **The site remakes:** they use the looks above.
- **The bonus guardian's painting:** it should match its site's elements (a paint wave once the remakes are drawn).
- **The Tome (done):** each site's page has an "Elements" line.
