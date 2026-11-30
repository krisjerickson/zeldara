# 109 — Every site in the new format, and the archive of the old ones

Round 147b. Kris: "the first round of new adventure sites looks good, and the image requests are in. let's make them! and go on to design the next realms sites. make sure all the sites are getting completed so they all get the updated format. Also, have a way of archiving the old sites in case we ever want to go back".

## The r147 paintings: in

All 39 pictures are in the game:
- each Gildenmark site's own stairs;
- the puzzle pieces and the key objects;
- the eight grand entrances;
- the four realm banners.

## The fifteen other realm sites, remade

They are built like the Gildenmark's (doc 108), from doc 107's sagas and elements. Two new layout families:
- **Terraces:** broad terraces stepping down, cliffs between them, ramps at alternating ends, waterfalls cutting through.
- **The spiral:** ledges ringing a central abyss, with a gap in each ring wall that turns as you go in, and chambers cut into the outer rock.

| Site | Floors | Layout | Stair puzzle | Site key (floor 1) | Hidden room | Trap |
|---|---|---|---|---|---|---|
| Rimehall ★ | 3 | Great hall: the ice nave, chapels, a frozen font | Ring 3 bells | The bell-hammer (needed) | Cabinet key | Icicles |
| The Ringmere ★ | 3 | Cavern round an underground lake with islands | Turn 2 sluices | — | Block onto a plate | Bog |
| Moonglass Spire | 1 | Great hall: glass galleries, mirror rooms | Pick the 1 true mirror of 4 | — | (the mirror) | Shade |
| Glimmerdeep | 1 | Cavern of crystal columns and pools | Tune 3 crystals in order | — | (the crystals) | Icicles |
| Root Hollow | 1 | Cavern cut by a root as wide as a hall | Seal 3 gnaw marks | The sap-pot (needed) | (the roots) | Bog |
| The Starlit Observatory ★ | 4 | Great hall: the star rotunda | Align 3 star lenses | — | Cabinet key | Lightning runes |
| Bonedeep ★ | 4 | Cavern under the dragon's ribs | Bring back 2 lost bones | — | Block onto a plate | Spikes |
| Sky Cloister | 2 | Courtyard ring: the cloud cloister, one portcullis | Ring 3 wind-bells in order | — | Cabinet key | Lightning runes |
| The Dusk Hall | 2 | Terraces with two waterfalls, guest-halls in the cliffs | Lower 2 bridges | — | Cabinet key | Rubble |
| The Hundred Pillars | 2 | Great hall full of pillar rows | Find the 1 lying pillar of 4 | — | Cabinet key | Rubble |
| The Dawn Sanctum ★ | 4 | Great hall: the flame stair | Light 3 braziers | The living flame (needed) | Cabinet key | Shade |
| The Molten Isles ★ | 4 | Cavern of basalt islands in lava | Close 2 vents | — | Block onto a plate | Fire vents |
| The Still Hall | 2 | Great hall of black glass | Step on 3 mirror tiles in order | — | Cabinet key | Shade |
| Tumblestone | 2 | Cavern of the giant's stones, his board | Push 2 stones onto 2 marks | — | Cabinet key | Fire vents |
| The Winding Deep | 2 | The spiral | Light 3 ledge beacons | — | Cabinet key | Fire vents |

- **Outside the walls:**
  - Rock: the Ringmere and Glimmerdeep (ore), Root Hollow (roots), Bonedeep, the Hundred Pillars and Tumblestone.
  - The red-glowing abyss: the Winding Deep.
  - The lava sea: the Molten Isles.
  - The towers keep the sky and the land below.
- **Measured:** 65–79 % walkable on every floor, except the spiral at 56–58 %, because its chasm is not walked on.

**New puzzle kinds:**
- **Pick one of four:** the wrong ones show your face or a true shadow.
- **Tune in order:** the marks on each piece show the order.
- **Two stones onto two marks.**

## The 32 other sites: their own layouts, the new format on top

The 16 mage towers, 12 castle isles, the three familiar isles' adventures and the Ember Cave keep the layouts Kris picked for them (round 45). They get the same format on top:

| Kind | Stair puzzle | Trap |
|---|---|---|
| Mage towers | Break 2 rune-wards | Lightning runes in the mage's color |
| Castle isles | Pull 2 levers | By realm: spikes, bog, icicles, fire |
| Corsair Isle | Ring 2 tide-bells | Spikes |
| Bog Isle | Bind 2 bog-roots | Bog |
| The Ember Cave and the Ember Crypt | Light 2 braziers / grave-lamps | Icicles |
| Frost Isle | Tune 3 ice crystals | Fire |

- **Every floor also has:**
  - a hidden room with its trick: a chamber or pocket in the rock, or the end of a blind passage of the maze, behind a cracked wall;
  - a trap with its rune-stone, and a hidden chest past it.
- **Their shortcuts through cracked walls stay** and open with the same cabinet key.
- **Two layouts had been set aside in round 46** as twins of others: Thornwood's castle and the Rime Spire. Thornwood is now a courtyard ring and the Rime Spire a great hall.
- **Measured:** a stair puzzle on every floor but the last of all 32 sites (83 floors). Traps are on 76 floors and hidden rooms on 73. The rest are open lattice and island floors with no room left for one.
- **Where a floor has no room or rock for a hidden room,** a small walled vault stands on the open floor instead.

One of the kept layouts (the Lightning Rod) always put its stair inside the hidden room. It still does, and the cabinet key opens it.

## The archive

- **Every layout that was replaced is kept** (`ZS147.ARCH`): the old generator and its old "set aside" flag.
- **In the game:** Site Lab (Developer Sandbox) → **Layouts: Remade (round 147) / Archived (before)**. The setting is remembered.
- **What archived means:** the old layout, the old floor counts (`ZS147.oldFloors`), no puzzles, and a side site ends in the elite's den again.
- **In code:**
  - `ZS147.archive(true)` / `ZS147.archive(false)` switches every site;
  - `ZS147.archive('silverwood', true)` switches one site.
- **Tested:** archiving brings back Silverwood's old 5 floors and its old layout with no puzzles; switching back restores the remade site.

## Code

- **New:**
  - `src/js/27zzi-sites147b.js`: the two new families, the fifteen sites, the recipes for all 47, the archive and the Site Lab switch.
  - `07zt45-art-r147b.js`: 72 paintings asked for, made by `tools/world/r147b_art.py`.
- **Grown:**
  - `27zzf`: the definer that archives, wall spots for layouts without rooms, pick / tune / two-plate puzzles, hidden rooms from blind passages, traps on the far side when the way to the stair is short, a check that counts a cracked wall as openable.
  - `27zzg`: the new pieces drawn until painted, their labels, painted pieces with their marks, the trap kinds (icicles, bog, fire).
- **Test:** `tests/test_round147.py`, 98 checks, covering all 20 realm sites, the 32 others and the archive.

## The title as a painted series (round 147c)

Kris, on the round-146 frame loop: "this is bad, it needs to be multiple images compiled into a video, not just weird moving things".

**The new approach:**
- **Twelve full paintings of the title he picked** (`title3_f01`–`f12`, sheets `sc_title3_f01`–`f12`, made by `tools/title/r147c_title_frames.py`).
- **Each is the same picture,** with only the living things a twelfth of a loop further on:
  - every waterfall (the lava fall too) and the lava rivers;
  - the windmill's sails, 7.5° a frame;
  - the aurora in the sky and in the lake;
  - the ice floes bobbing;
  - the hare, the fox and the owl;
  - a small fish leaping in frames 4–7;
  - small leaves, and motes round the World Tree.
- **The game plays them like a film** (`27zzj-title147.js`, ZT147): each frame is held about a third of a second and cross-faded into the next.
- **The round-146 loop shows until all twelve are in.**
- **When they arrive,** a video of them goes into the Lab for review.

## Next

- The layered-depth layers for the sites that use them.
- The familiar-held levers.
- The 12 armor pieces for the side adventures (doc 106).
