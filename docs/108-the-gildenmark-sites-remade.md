# 108 — The adventure sites remade, wave 1: the lengths, the Gildenmark's five sites, and telling the realm's sites apart

Round 147. Kris's picks in the Lab:
- **Lengths:** "screen all of this by 1: side sites are 1-2, unique rewards 2-3, realm sites 3-4. this can go up by 1 for the 3rd and 4th realms".
- **Outside the walls:** layered depth and "the walls are the world" — "these are both great".
- **Telling the realm's sites apart:** all five ways, A to E.

## The lengths (built, every site)

| | Gildenmark | Fernheim | Cragland | Cinderheim |
|---|---|---|---|---|
| ★ Realm sites (the tower and dungeon each realm needs) | 3 floors · ~15 min | 3 · ~19 min | 4 · ~30 min | 4 · ~35 min |
| ◆ Unique reward (mage towers, castle isles, familiar isles) | 2 · ~8 min | 2 · ~10 min | 3 · ~18 min | 3 · ~21 min |
| ○ Side adventures (the twelve bonus sites) | 1 · ~4 min | 1 · ~5 min | 2 · ~12 min | 2 · ~14 min |

- The times are estimates: per floor about 4 / 5 / 6 / 7 minutes by realm, and a quarter more on realm sites.
- **Bonus sites count as side adventures,** since their reward is a relic (and the realm's armor, doc 106). Mage towers, castle isles and the familiar isles give spells, skills and familiars, so they are the unique-reward sites.
- **Applied everywhere a site is entered,** including saved worlds. The door's ⏱ estimate uses these numbers.
- **Side sites end in their own last floor.** On a remade side site, the elite waits in its arena by the vault on that floor. Before, a side site's last floor was swapped for a separate "elite's den" room; with one floor, that room would have been the whole site.

## The side adventures no longer seal the boss sites (a change, flagged in the Lab)

Until now, a realm's tower and dungeon stayed sealed until its three bonus sites were cleared. Doc 106 (✓) calls them "needed to finish? no", and C and E name them side adventures, so the seal is gone. "Next on your path" now goes straight to the realm's tower and then its dungeon.

The Lab has a ✓/✗ for this (`sites147-sidegate`). ✗ brings the seal back.

## The Gildenmark's five sites, remade

The layouts are 67–78 % walkable (measured; target 65–80 %). Every floor has:
- **A puzzle that seals its stair.** The seal is a ring of runes you can see. On the last floor, the same puzzle opens the hidden room instead.
- **A hidden room behind a cracked wall,** with a trick to open it: a key in a cabinet close by, or a block pushed onto a pressure plate.
- **A trap along the way across the floor,** with a rune-stone at its near end that stills it, and a hidden chest just past its far end.
- **Puzzle rooms kept free of the floor's foes** (they still follow you in).
- **Calm spots:** the grove, the fountains, the keep's heart.

| Site | Layout | Main puzzle | Site key (floor 1) | Hidden room's trick | Trap | Outside the walls |
|---|---|---|---|---|---|---|
| Silverwood Palace ★ (3 floors) | The great hall: two colonnades of birches, a grove, rooms in its sides | Wake 3 silver birches | The moth-lantern (needed) | Cabinet key | The warlock's shade pools | Meadows on the ground floor; the sky and far land above |
| Sunken Courtyard ★ (3) | The open cavern: broken courtyard walls, fallen columns, two fountains, goblin dig-chambers | Free 2 shackled dancers | The goblin's iron bar (needed) | A spoil cart pushed onto a plate | Falling rubble | The walls are the world: earth, roots, buried things |
| The Leafbound Library (1) | The great hall: stack-rooms, shelf islands with lanes, the reading circle | Find 3 lost verses | — | (the verses open it) | Lightning runes | A sea of treetops (the painted layers come next) |
| The Pale Keep (1) | The courtyard ring: 8 courtyards round the keep's heart, a gatehouse in each corner | Turn 2 gatehouse winches; 2 arches are portcullises with their winch on the far side | — | (the winches open it) | Goblin spike floors | The meadow |
| The Toadstool Deep (1) | The open cavern: rings of giant caps, chasm bays into the abyss | Step on 3 singing caps in order | A fairy's light | (the caps open it) | Dream-spore clouds | The abyss with a teal and pink glow |

**Pushing blocks (new):**
- Walk into a block for a moment and it slides one tile, if the tile behind it is free.
- Tab beside a moved block puts it back where it started.
- Once the block is on its plate, it stays.

**Stairs (built for every site floor):**
- You take stairs by walking onto them, and the floor fades as you go.
- You must step off the stairs you arrived by first.
- Tab still works.
- The prompt reads "[walk on] Descend to Floor 2/3".

**Contrast (every remade floor):**
- Wall tops are pushed at least 30 % in brightness from the floor; before, it was 18 %.
- Every wall face gets a light rim at its foot.

## Telling the realm's sites apart (A–E, built)

- **A — the beacon:**
  - The eight realm sites fly their realm's great banner.
  - Each sends up a soft column of light in the realm's color. It is faint by day, strong at night, and goes out once the site is cleared.
- **B — map markers:**
  - The realm sites have a large gold marker with a crown.
  - Side adventures have a small silver rune diamond, mage towers a violet disc, harbors an anchor.
  - The map's legend lists them.
- **C — words at the door:**
  - The site label says, for example, "[Tab] Enter Silverwood Palace — the realm's tower: needed to go on · ⏱ ≈ 15 min" or "… — a side adventure".
  - The loading card says the same under the name.
- **D — grander entrances:**
  - Eight are asked for (`en_grand_<design>`) and used as soon as they are in.
  - Until then, each realm site has a gold glow at its foot.
- **E — the journal:**
  - "Next on your path" only points at the realm's sites.
  - "Side adventures" is its own group in the journal ("N of M found"), and a list in the map's side panel with 📍. Each entry shows its relic and its time.
- **The Tome:** each site's page says what it is, its floors and minutes, and, for the remade sites, its secrets.

## Code

- `src/js/27zzf-sites147.js` (ZS147): the lengths, the three layout families, the five sites, the puzzle placer and its reachability check.
- `27zzg-sitepz147.js` (ZS147G): the pieces in play, walk-on stairs, traps, blocks and spawn zoning.
- `27zzh-marks147.js` (ZMARK147): A–E and the Tome.
- **Edits to existing files:**
  - `07zy-site-paint.js`: the puzzle cells are kept free of furniture, the contrast, each site's own stairs once painted.
  - `12-scene-dungeon.js`: a remade side site keeps its last floor.
  - `21-ui.js`: map markers and legend.
- **Test:** `tests/test_round147.py` (35 checks).
- **Paintings:** `tools/world/r147_art.py` makes 39 pictures in 8 sheets, listed in `sprites/requests/r147.txt`.

## Next

- **Fernheim's five sites:**
  - Rimehall: ring the bells.
  - The Ringmere: turn the sluices.
  - Moonglass: the mirror that shows the way.
  - Glimmerdeep: tune the crystals.
  - Root Hollow: follow the gnaw marks.
- **Then Cragland,** with the terraces, **and Cinderheim.**
- **The layered-depth layers** (near, middle, far) for the sites that use them, as a paint wave.
- **The familiar-held levers** (uncommon, hinted), from Fernheim on.
- **The 12 armor pieces** for the side adventures (doc 106).
