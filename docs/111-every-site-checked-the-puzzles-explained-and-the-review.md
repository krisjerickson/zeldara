# 111 — Every site checked, the puzzles explained, and the new paintings in the Lab

Round 148.

Kris: "great, all new requests are in. make sure to have places in the lab for me to view all of these as well. Checking that all adventure sites are in and complete? if so, let's also update with picture in the lab. I would also like little descriptions and visuals for all the puzzles, include any pop-ups for explanations, if any, in the lab. I also am wondering if we redid single level adventure sites? if so, make sure to show these, too."

## The paintings that came in

- **Done:** `r147b` (stairs and pieces), `r147d` (the Goblin King's and the Dark Warlock's retreat), `r147e` (the feast fire loops) and `r147f` (the 117 varieties).
- **Not painted:**
  - `r147c`: the title's 12 frames.
  - `r145_crypt`: the crypt of echoes room.
- **Why the crypt pieces were never painted:** their sheet was named `sc_crypt_pieces`, a name an older sheet (round 141) already had, so the painter only ever saw the old one.
  - The fix: renamed to `sc_crypt145_pieces` (`07zt42`, `tools/world/r145_int_art.py`).
  - Asked for again as `r147g`.

## Wired in

- **The feast hall fire** (`27zzk-fire147.js`, ZFIRE147):
  - The braziers: six painted frames of flame stand over each of the fourteen braziers, measured from the painting (`tools/world/feast_fires.json`).
  - The central trench: six frames of a low tongue of flame, five along it.
  - The flames step about 5 frames a second, each at its own point in the loop.
  - The round-146 whole-picture glimmer is off while they are in. Switch: `ZFIRE147.on`.
- **All eight bosses flee:** the Gildenmark's two now have their frames, so they flee like the other six. Tested for all eight (`tests/test_round147d.py`, 10/10).
- **The varieties:** in the world, the village and the sites, picked by place (`ZScn.vary`).

## Checked: every adventure site is complete

The check was run on every floor of every site in the game.

- **The 20 realm sites, 52 floors:** every floor has all of these:
  - its stair puzzle;
  - its hidden room and the trick that opens it;
  - its trap and rune-stone;
  - the hidden chest past the trap;
  - an open way to the stair once the puzzle is done.
- **The 33 other sites, 83 floors:** the 16 mage towers, the 12 castle isles, the four familiar isles and the Ember Cave.
  - Every floor can be finished.
  - A puzzle seals every stair but the last.
  - **Gaps found:** 7 floors had no trap and 10 had no hidden room. These were the open lattice and island floors (the Nova Dome, the Astral Spire, Bonefall, Tangle Isle, Lotus Isle, Bog Isle and the Ember Cave).
  - **Closed this round** (`27zzf`):
    - **Hidden rooms:** a smaller vault with a one-cell margin. Where there is no room on the floor at all, the vault is built out from an island's edge over the chasm or the water, its cracked wall facing the floor.
    - **Traps:** a shorter trap toward the floor's far side, and then on the way to random far cells, until one fits.
  - **Now:** traps on 83 of 83 floors, hidden rooms on 83 of 83, hidden chests on 77. The other 6 have no spot off the trapped way.
  - The 20 realm sites are unchanged, because the new code only runs where a floor had none.
- **Tests:**
  - 147: 98/98.
  - 147d: 10/10.
  - 146: 18/18.
  - Audit: 10/10.
  - The world bake is the same world.

## The one-floor sites: yes, remade

The six side adventures of Gildenmark and Fernheim are one floor each, following Kris's lengths (side sites 1–2 floors):
- the Leafbound Library, the Pale Keep and the Toadstool Deep (round 147);
- Moonglass Spire, Glimmerdeep and Root Hollow (round 147b).

On one floor there is no stair to seal. Solving the puzzle opens the floor's hidden room, and its pop-up says so: "… — and somewhere a hidden door gives". The Tome now says the same for these sites.

## The Lab (version 226)

- **Adventure sites tab, new top:**
  1. **The check:** a table of the 20 realm sites (realm, kind, floors, puzzle, site key, hidden-room trick, trap, ✓). The 33 others follow floor by floor, in a fold-out.
  2. **The one-floor sites:** two shots each from the game, with their real pop-ups:
     - the puzzle, with the sealed-way pop-up;
     - the cracked wall, with its pop-up.

     Under the shots, the site's painted pieces and every pop-up it can show.
  3. **Every other realm site in the game:** floor 1 with the hero at the puzzle and the sealed-stair pop-up, its painted pieces (its own stairs up and down, the piece before and done, its key, the hidden-room trick, the rune-stone), and its pop-ups.
  4. **The puzzles explained:**
     - each of the seven kinds: use each piece, find and take, turn each one, step in order, use in order, pick the true one of four, push the stones;
     - the hidden room;
     - the trap and rune-stone, with all eight trap messages;
     - the stairs and portcullises.

     Each comes with how it works, where it is, an example's pictures and its exact pop-ups.
- **"To review: fire, all eight bosses fleeing, varieties"** (rev147):
  - the feast fire video;
  - the flee video and all 64 frames;
  - the 23 variety sheets, each beside the piece it varies;
  - what is still to be painted.
- **"Waiting for your picks"** leads with these seven items, plus the Flow prompts.
- **Retired:** the round-146/147 items Kris has ✓.
- **The drop-down:** rev146 and the gauges tab move there.
- **Made by** `tools/lab/r148_lab.py` (data in `tools/lab/r148_*.json`).

## The Tome

New file: `27zzl-tome148.js`.
- **A fleeing boss's entry:** "Between phases: Beaten, it flees through the door at the back of its arena; you follow on your own to where its next form waits."
- **A one-floor site's "Its secrets":** says its puzzle opens the hidden room.

## Next

- **Kris's paintings:**
  - `r147c`: the title film.
  - `r147g`: the crypt pieces.
- **Wave B of the varieties** (their seasons), once the sheets are ✓.
- **Still to build (doc 110):**
  - the fixed hunting grounds;
  - planned chests;
  - armor icons;
  - the World Tree isle;
  - the crypt room;
  - the layered-depth layers;
  - familiar levers;
  - bonus guardians in their elements;
  - the grand-entrance base fix.
