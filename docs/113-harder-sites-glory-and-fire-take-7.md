# 113 — Round 150: harder sites, glory, the stairs, speed, the economy, and fire take 7

Kris's round-150 asks, his round-149 Lab notes, and what was built. The Lab's "Round 150" tab (version 229) holds the proposals to pick.

## Built

| What | How | Where |
|---|---|---|
| **Map stamps** match the bar | The map drew the emoji while the bar showed the painted stamp. The map now draws `stamp_<kind>` in a dark disc, with the emoji only as a fallback. | `27zzp` |
| **Title hold** | 1.0 s (Kris: "only 1.0 seconds"). | `27zzp` (`ZTP149.HOLD`) |
| **Gauges on small screens** | See the rules below this table. | `27zzp` (`ZG150`) |
| **Forge rising** (Kris ✓ B) | A forge rises once its realm's tower and dungeon are done **and** one island has been set foot on (familiar isle, castle isle or island fog). The safety net is the next realm's tower falling. | `27zzp` (`ZR150`) |
| **Forge strength** | The forge-master is at 0.7 / 0.8 / 0.9 / 1 of full strength by realm. The forge's foes are at Cinderheim's level (q4 roster stats) scaled the same way. | `27zzp` |
| **Tome** | Each forge and Muspelheim now has its own place entry: About, Rises and Strength. Round 146's "Rises" line had no entry to land in. The roll item gains a "Through a crowd" line. | `27zzp` |
| **2.5D floor pieces** (✓) | The `ZPERSP.RX` pattern now also matches mosaic, starmap, rune_circle, stage, dais and pool. | `27zzp` |
| **Monster bodies** | See the rules below this table. | `27zzp` (`ZMB`), `10p-roll` |
| **Puzzle pieces, painted** | `ZPZ150` uses each painted piece as soon as it arrives. | `27zzp` |
| **Title in layers** (✓ all parts) | `ZTL150` draws the base plus pieces in `ZTL150_BOX` (painting pixels). A piece joins once all its frames are painted. The still title shows until `tl_base` is in. | `27zzp`, `07zt51` |
| **Feast fire take 7** | See the fixes below this table. | `27zzk`, `27zzp` |

**Gauge rules.**
- With room to the left of the inventory, the gauges scale to fit (down to 0.6).
- On a narrow screen they go to 0.55 and the inventory steps right (margin forced with `!important`).
- Measured: at 860 px the gauges end at 154 and the inventory starts at 165.

**Monster body rules.**
- The walk oval is a quarter bigger: K 0.75 → 0.95, KY 0.42 → 0.52, boss 0.55 → 0.68.
- A roll stops at the core, the middle 45 % of the oval.
- The roll is never trapped: a step that moves out of the core is allowed.

**Puzzle pieces that are swapped in.**
- Trap tiles `pz_trap_<kind>_0/1/2`.
- `pz_plate(_on)`.
- `pz_step(_on)`, with the order dots drawn over it.
- `pz_portcullis`, laid per cell.
- `pz_seal`.

**Feast fire take 7 fixes.**
1. All 14 flame boxes were measured again by hand. The middle four had taken in their glow and were up to 40 px too tall.
2. The foot now sits at the rim minus 3, with SINK 0.12 and FADE 0.3. The height is the larger of 1.08 × h and enough to cover the painted width.
3. The frames are cleaned. Only the largest joined shape is kept, which removes frame 3's loose spark (the "embers") and the cyan/magenta fringe.
4. A second image per flame cross-fades into the next frame (XF 0.22 s × tempo).
5. The coals' glow is back. Round 146's painted frames are cut down to the hearth (feathered), with GLOW 0.55 and a period of 2.6 s, plus four additive warm glows.
6. The orbs no longer have the shadow (the "black square" was its cut-off soft shadow).
7. The hero and Zola now start at 0.70 H, past the gate posts.

**Tests.**
- `test_round150` 14/14.
- `test_round149` 11/11, updated for the new rising rule and the hold.
- `test_round147` 98/98.
- `test_round147d` 10/10.
- `test_round146` 18/18, updated: the forge now also needs an island.
- `audit_rules` 11/11.

## Measured

**Monster speed** (252 roster entries, of which 226 move; speed is the stat × the move factor):

| | Value |
|---|---|
| Average | 55.6 px/s |
| 10th–90th percentile | 24–84 px/s |
| Hero walking (dungeon) | 150 px/s |
| Hero with roll (96 px in 0.26 s every 1.85 s) | 177 px/s |

Proposed remap (estimate): `v' = 186·c·(v/55.6)^0.6`, clamped to 90–320, where `c` is a calibration factor solved so the clamped average still lands on 186 px/s.

| | Value |
|---|---|
| Average | 186 px/s |
| 10th–90th percentile | 117–249 px/s |
| Hearthside (×0.62) | 120 px/s |
| Wayfarer (×0.85) | 159 px/s |
| Shieldbearer (×1) | 186 px/s |
| Ragnarök (×1.1) | 204 px/s |

**Site floors.**

| Kind | Walkable tiles | Grid | Monsters |
|---|---|---|---|
| Tower | ~1,550 | 48 × 42 | 7 |
| Dungeon | ~2,700 | 74 × 56 | 10 |

**Economy** (`tools/economy/eco150.py` → `tests/out/eco150.json`, from round 149's model). Realms are listed as Gildenmark / Wetlands / Highlands / Ashlands.

| | Gildenmark | Wetlands | Highlands | Ashlands |
|---|---|---|---|---|
| Story XP reach of the cap | 198 % | 97 % | 104 % | 171 % |
| Explorer XP reach of the cap | 369 % | 192 % | 249 % | 325 % |
| Gold, as multiples of the realm's kit | 15.2× | 13.6× | 21.6× | 19.4× |
| Proposed XP factor | ×0.58 | ×1.19 | ×1.10 | ×0.67 |
| Gold option A | ×0.20 | ×0.22 | ×0.14 | ×0.15 |
| Gold option B | ×0.30 | ×0.33 | ×0.21 | ×0.23 |

- The proposed XP factors bring the story path to 115 % of the cap.
- Option A brings gold to 3 kits.
- Option B brings gold to 4.5 kits, plus new gold sinks.

## Proposals in the Lab (picks `r150-*`)

- **Fire:** all seven takes side by side, each with its own pick and note (`fire_t1`…`fire_t7`). Takes 1 and 2 were recorded again with their old settings.
- **Site screen** (Tab, talk-style, with the site painting and four difficulties, the game's own checked) (`site_screen`, `site_replay`, `site_lock`):
  - Replay rewards: the first clear pays in full, the second pays half the gold and XP, the third and fourth give glory only.
  - Harder difficulties open in order.
- **Glory** (`glory_a/b/c`, `glory_load`, `glory_room`):
  - Mark set A: bronze star → laurel star → rune-shield star → dragon-and-volcano trophy. Sets B (runes) and C (beasts) are alternatives.
  - A tally on the load-game screen.
  - A Glory room in the library, with a tapestry of 53 roundels each ringed by its marks.
- **Harder sites** (`hard_*`), with a per-difficulty table:
  - alphas holding the keys;
  - puzzles that span floors;
  - two puzzle kinds joined on one floor;
  - state gates;
  - timed steps under fire;
  - no helping marks at Ragnarök;
  - wardens on a wrong step.
- **Layouts** (`lay_build`, `lay_deep`, `lay_size`), with SVG schematics:
  - E, H, L and courtyard keeps, and ring tower floors;
  - great halls, slopes and terraces, cliffs and bridges, mines;
  - about 1.5× the floor.
- **The stairs** (`stair_crowd`, `stair_warden`, `stair_horn`), with counts by difficulty:
  - A — chasers crowd the stairs with their bodies;
  - B — wardens at the stairs;
  - C — a horn calls monsters to the stairs.
- **Speed** (`spd_spread`, `spd_sprint`, `spd_notice`, `spd_wildkeep`):
  - the spread above;
  - a sprint of 1.2–1.6 s at +25 %, then winded for 1.2 s (half speed, +30 % damage taken);
  - notice range of 6/8/10/12 tiles (+2 in sites), plus sound, give-up at 6/10/14/20 s, and calls to monsters within 5 tiles;
  - or keep the world as it is and apply this to sites only.
- **Economy** (`eco_xp`, `eco_falloff`, `eco_gold_a/b/c`, `eco_sinks`). The new sinks are reforge, potions by realm, spirit training, and the Hearth.

## Paintings asked for (`sprites/requests/r150.txt`; 46 sheets, 347 pictures)

| Group | Sheets | Pictures |
|---|---|---|
| Puzzle pieces | 3 | 30 |
| Title layers | 12 | 147 |
| Toil A | 4 | 32 |
| Toil B | 10 | 40 |
| Retreats | 15 | 120 |
| Great stairs | 2 | 14 |

- **Title layers:** the base, hare, fox, owl, sails, floes, eight falls, aurora plus its reflection, birds, fish and deer.
- **Toil B:** the children spirits hold lanterns instead of toiling.
- **Retreats:** the 15 non-last forms.

Command: `.\tools\sprites\paint.ps1 -List r150`.

## Open

- After the paintings arrive:
  - wire the toil loops into `ZF149`;
  - wire the retreats and great stairs with the arenas (picked in round 149, to be built);
  - place the floes.
- Build the picked round-149 items:
  - the forge rehaul;
  - the fairy trials;
  - the boss windows and patterns;
  - the arenas;
  - flat world, shadows and the remaining 2.5D flat pieces.
- Build whatever Kris picks in round 150.
