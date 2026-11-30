# 110 — Every boss flees, the feast fire painted, twenty trees a realm, and what is left

Round 147d–f.

## The bosses' retreat (147d)

Kris: "make sure we've gotten all of the bosses that have their retreat images and have that animation added where they retreat to the back and their next phase".

Eight bosses move to a new arena between phases:
- The Goblin King and the Dark Warlock: 2 phases.
- The Swamp Witch and the Storm Mage: 3.
- The Rock Dragon and the Iron Sentinel: 4.
- The Lava Titan and the Shadow Lord: 5.

The forge-masters, Muspelheim's guardians, Surtharn and Solmyrk fight in one arena, so they have no retreat.

- **The six painted in round 146:** all six flee to the back of their arena and the fight goes on in the next one. This is now tested for each of them (`tests/test_round147d.py`, 7/7).
- **The Gildenmark's two had no retreat frames:**
  - Their two sheets are asked for as `r147d`, the same kind as round 146's.
  - Both are on the retreat list (`ZCHASE.B`), so they flee as soon as their frames are in.
  - Until then they move to the next arena as before.

## The gauges (147e)

- **Kris ✓ S1:** the slimmest re-cut of his rune obelisk is now the gauge.
- **The heart, star and mana symbols are 50 % larger,** as he asked.
- **The gold experience gauge ✓** stays.

## The feast hall fire, painted (147e)

Kris on take 3: "this is still bad. the flames need to have very minor movement, and show themselves moving in rich outline". He chose a painted flame loop.

- **What is asked for:** two 6-frame loops (`sc_mv147_feast`, made by `tools/world/r147e_fire.py`):
  - the braziers' flame, to lie over all fourteen braziers of the lit hall;
  - a low tongue of flame from the embers, to sit along the central trench.
- **How they should look:** a crisp dark-red outline, a bright core, and the tips only shifting a little.
- **Where they go:** the fourteen flame boxes are measured from the painting (`tools/world/feast_fires.json`).
- **When the loops are in:** they are wired over the hall and put in the Lab for review.

## Twenty trees a realm, five of every common piece (147f)

Kris: "we need different season pictures as well as different actual varieties. trees should not look all the same. we need about 20 different tree variations for each realm. other common things need at least 5 variations. and then each of these need their seasonal variants".

**Wave A (asked for now, `r147f`, 23 sheets, 117 pictures):**

| Realm | Has | New kinds | Total |
|---|---|---|---|
| Gildenmark | 8 | silver birch, beech, linden, elm, maple, rowan, apple, hazel, young oak, ancient hollow oak, hawthorn, twin oak | 20 |
| Fernheim | 8 | alder, swamp birch, young weeping willow, black poplar, goat willow, mossy swamp oak, cypress with knees, moss-hung cypress, tupelo, marsh ash, pale snag, sprouting stump | 20 |
| Cragland | 10 | silver fir, larch, spruce, wind-bent pine, hemlock, juniper, mountain rowan, dwarf birch, stone pine, pine in a split boulder | 20 |
| Cinderheim | 9 | ember-leaf tree, charred oak, obsidian-bark tree, cinder pine, ash-birch, half-scorched twin, glowing-vein snag, fire-thorn, smoking snag, basalt tree, lava-root tree | 20 |

- **Every common piece reaches 5** (itself and 4 varieties):
  - rocks: mossy rocks, boulders, snowy rocks, teal crystals, basalt, lava rock, pebbles;
  - plants: tall grass, mushrooms, reeds, ferns, flowers, flowering bushes, heather, cattails, emberflowers, lily pads;
  - the rest: fallen logs, burnt stumps, barrels, crates.
- **They are painted as varieties of the realm's own pieces** (`<id>_xN`). The world, the village and the sites pick one by place with no other change.
- **A fix that came with this:** variety numbers above 9 are now read correctly (`ZScn.vary`).

**Wave B (asked for once wave A is in):** the seasonal paintings of every variety:
- thaw, spring, autumn and winter;
- for the realms that have seasons (Cinderheim's ash has none);
- about 500 pictures, each made from its variety's own painting.

Until then the seasons tint them.

## What is left

**Paintings asked for and not yet painted (your commands):**
- `r145_crypt` — the 6 pieces of the crypt of echoes room (all ✓ in the Lab; the room waits on them).
- `r147b` — the fifteen sites' stairs and puzzle pieces (72).
- `r147c` — the title's 12 frames.
- `r147d` — the Goblin King's and the Dark Warlock's retreat.
- `r147e` — the feast fire loops.
- `r147f` — the varieties (117).
- **Not needed any more:** `r145_chase`, the 15 chase-scene shots. The bosses now flee inside their own arena.

**To build, all decided (✓):**
1. **The fixed hunting grounds** (doc 105 §1, ✓): every foe has its place, and each ground takes the elements of its camps.
2. **Planned chests** (doc 105 §3, ✓): never a unique item in a chest. A spreadsheet of every chest is checked against the playthrough model first.
3. **The realm armor sets from the side adventures** (doc 106, ✓): 12 pieces with their icons and the set bonuses. The hero wearing them comes later.
4. **The World Tree isle** (doc 104, ✓; its paintings are in): it rises after the 40 spirits are freed; Dunn's longboat, the isle, and the open sea.
5. **The crypt of echoes as a room**, once its 6 pieces are painted.
6. **The feast fire loops over the hall,** the title film's review video, and the varieties' seasons (wave B), each as its paintings arrive.
7. **Outside the walls:**
   - the painted layered-depth layers (concept 2) for the sites that use them;
   - the familiar-held levers (uncommon, with a hint);
   - the bonus guardians painted in their site's elements.
8. **A small fix:** the old stone base still shows under the new grand entrances.

**On Kris's side:**
- The Flow videos: the prompt review is in the Lab's "Flow: every prompt" tab, and none are marked yet.
- The Suno songs.

**Checked:** every Lab note from Nov 28 to Nov 30. The open ones are all in the lists above. The notes before Nov 28 belong to rounds 129–145, and those rounds' docs (90–109) record what was done with each.
