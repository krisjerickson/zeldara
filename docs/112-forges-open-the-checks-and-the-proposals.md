# 112 — The forges open, three checks, and the proposals for the forges, the toilers and the fairy trials

Round 149. Kris's notes this round:
- remove the mini-volcanoes' key requirements;
- recheck the economy and playability, including level scaling;
- propose a rehaul of the mini-volcanoes and Muspelheim;
- spread single toilers and propose how they should look;
- revisit the fairy trials.

Further notes arrived during the round:
- 2.5D rugs;
- unique cabinets and rune-stones per site;
- risen forges on the map, with no logo over them;
- six saves per player;
- Old Grimmar's drawn face;
- the sky ports;
- three inventory gauges;
- when the forges rise;
- the bosses' retreats;
- the title film's frames;
- the title picture alone at the start and before loading;
- the gear-slot filter.

## Paintings that came in

- **The title film:** `r147c`, 12 frames.
- **The crypt of echoes:** `r147g`, 6 pieces. The sheet had been renamed `sc_crypt145_pieces`.
- **The title now plays the twelve frames.** Each frame is held about a third of a second and cross-faded into the next.
  - Each frame was painted separately from the same picture, so details shift a little between frames.
  - If that reads as shimmer, the Lab offers a steadier way: one still painting with painted loops of only the moving things.

## Built

| What | How | File |
|---|---|---|
| **No key per forge** | `_forgeNeeds` now returns nothing, so each forge opens as soon as it has risen. Each master still gives its forge's key, and the gate of Muspelheim still wants all four. The texts now say "one of the four that open the gate". | `27zzm` (`ZF149.nokey`) |
| **Risen forges on the map** | A forge rises at sea, past the explored edge, so the map showed only its glow ring in the dark. Now every risen forge (and Muspelheim once it wakes) gets the painted `mk_volcano` marker and its name, explored or not, drawn over everything else. | `27zzm` |
| **The map's compass logo** | 17 % → 12 % of the map's size, at 80 % opacity. It moves to the first corner where no site, forge or the hero lies under it. | `22b-brand-ui.js` |
| **Single toilers** | `ZGANG.place` is replaced. Each floor of a forge and each Muspelheim hall now has 7 single bound spirits instead of 2 gang loops. Each is one of the forty as themselves, with the `ZSPM` 'bound' pick swing, spaced at least 9 tiles apart and kept away from the stairs. | `27zzm` (`ZF149.solo`) |
| **Rugs in 2.5D** | Every rug, runner and carpet drawn by `ZScn.rect` is warped into a trapezoid: the back edge 86 %, the rows 94 %. | `27zzm` (`ZPERSP`) |
| **Six saves per player** | `ZSave.SLOTS` 3 → 6. The slot list scrolls (`.zp-slots`, up to 58 vh), and the "Remove player" text counts the real number of saves. | `04d-profiles.js` |
| **Painted talk faces** | See "Old Grimmar" below. | `27zzn-portraits149.js` |
| **Three inventory gauges** | `ZVIT.spell` now always returns true for the inventory gauges. This replaces round 140c's "don't show mana until you have a spell". | `27zzm` |
| **Gear-slot filter** | Clicking a gear slot shows only items for that exact slot (`ZINV.only`). The ranged slot shows bows and crossbows; every armour and accessory slot shows its own kind. Picking a tab or sub-tab yourself clears the filter. | `27zzm` |
| **The title picture alone** | The picture plays alone for 1.3 s, then the logo and buttons fade in over 0.7 s. The buttons answer only once they are there. After you pick a game, they fade out and the picture stands alone for 1 s before the loading screen. Arriving from the home page skips the first wait. | `27zzo-title149.js` |
| **Sky ports** | Kris kept them as they are: a flying mount each, and the Sky Eagle for all four. The reward card and the Tome now say so. | `15-scene-sky.js`, `27zzm` |
| **XP for the new format** | See "The economy and levels" below. | `27zzm` (`ZXP149`) |
| **The feast fire, take 5** | See below. | `27zzk-fire147.js` |

### The feast fire, take 5

Kris's notes on take 4:
- **"Falling embers throughout the scene":** every particle emitter is removed once the painted fire is up.
- **"A pixelated fire effect":** round 145's drawn flames are no longer made when the painted loops are in.
- **"They move way too fast … make them flicker and change the pace":**
  - each flame now holds a frame for 0.35–1.0 s, about 3× longer than before;
  - it jumps to a random other frame instead of cycling;
  - its tempo drifts between 0.55× and 1.45× every 3–8 s.
- **"The orbs … look bad now":** the five low flames laid along the central trench sat right over the orbs. They are off (`ZFIRE147.TONGUES=false`).

### Old Grimmar's face: why it was missed

**The cause.** The talk box's face for a spirit came from `ZSPIRIT._drawSpirit(free, spirit)`. Three callers never passed the spirit:
- the four great spirits the dungeon bosses held (Hildr, Ulfrun, Old Grimmar, Eldis), who never had a painting;
- the freed spirits talking on the Runestone Green;
- the bound spirit's plea.

The lookup then fell back to "the bindstone within 4 tiles", and away from a bindstone it drew the round-52 figure.

**Why the audit missed it.** The rules audit only looks at the places it tours, and none of these talks happen there.

**The fix:**
- The Green's spirit shows as themselves.
- The four great spirits have their portraits asked for (`sp_great_1…4`). Until they are in, a painted spirit stands in.
- Any other spirit with no picture of its own gets a painted spirit (`an_spirit_free_1` / `an_spirit_toil_1`), never the drawing.
- Faces that are asked for but missing are counted in `ZPORT149.miss`.
- **Audit check 11** opens all eight kinds of spirit talk every round and fails on any drawn face.

## Check 1 — the economy and the levels

**How it was measured.** `tools/economy/eco149.py` reads the live game: every site's floors before (round 146) and now, every foe's XP and purse, the world's monsters, the bosses, the Binders, the caps and the XP curve. It writes `tests/out/eco149.json`.

**These are model estimates, not recorded play.**
- "Story" means the world once, the realm's tower and dungeon, its bosses and its Binders.
- "Everything" adds the side sites, the castles and the mage towers.

| Realm | XP to the cap | Story, before | Story, now (without the fix) | Story, now (with the fix) | Everything, now | Gold, now | Kit |
|---|---|---|---|---|---|---|---|
| Gildenmark | 3,000 | 213 % | 173 % | 198 % | 11,061 | 9,100 | 600 |
| Fernheim | 13,500 | 116 % | **82 %** | 97 % | 25,863 | 23,048 | 1,700 |
| Cragland | 27,400 | 101 % | **87 %** | 104 % | 68,212 | 56,160 | 2,600 |
| Cinderheim | 46,800 | 186 % | 152 % | 171 % | 152,036 | 96,910 | 5,000 |

**What it found.** The remade sites are 30–45 % shorter. A story player reached about one level under the cap in Fernheim and Cragland.

**The fix.** Each floor's new things now pay XP once, as a share of what the current level needs:
- the stair puzzle: 8 %;
- the hidden room: 4 %;
- stilling the trap: 2 %.

This scales with the level by itself, and anything past the cap goes to Valour.

**Gold** stays far above every realm's kit. Doc 101's late-gold surplus remains; the gold sinks are still to build.

**Playability.** With the hero at or near the cap, round 145's fight model still applies. Foes inside sites still grow 5 % a floor, so with fewer floors the last floors are a little easier.

## Check 2 — when the forges rise

**Today's rule:** a realm's forge rises when both its boss tower and its boss dungeon are done.

**The gap.** The tower alone opens the next realm.
- A player who beats the four towers and no dungeon sees no forge at all. This was measured in `test_round149`.
- Muspelheim waits on all eight bosses anyway, so nothing breaks — the forges simply never appear.

**Proposed** (in the Lab; nothing changed yet):
- **A (recommended):** rise with the realm's tower.
- **B:** keep today's rule, but a forge you skipped rises anyway once the next realm's builder is freed.
- **C:** rise with either boss.

## Check 3 — every boss with more than one phase

**Already done.** All eight bosses whose fight moves to a new arena have their retreat painted and wired, including the Goblin King and the Dark Warlock this round. Tested 10/10 (`test_round147d`).

**One arena, nothing to flee to today:**
- the four forge-masters (3 phases each);
- Surtharn (6 phases);
- Solmyrk (3 phases).

**Proposed:** retreats for these six, alongside the forge rehaul. That would be 6 sheets.

## Proposals (in the Lab, round 149 tab)

### The forges and Muspelheim, in the new format

**Kept:**
- the heat and the quench troughs;
- each forge's trial (the anvil, the tide and bellows, the rails, the toilers);
- the forge-masters and the hearths;
- the Heartglasses;
- Muspelheim's lifts, rafts, fortress, falling bridges and throne;
- the guardians.

**No trap, key or chest rules,** as Kris allowed.

**To pick:**
1. **Lengths:** 3 floors a forge instead of 4; Muspelheim keeps 5 halls.
2. **Layouts:** two forge families — the Caldera and the Deep Workings — each forge with its own stairs, and the volcano's rock outside the walls.
3. **The trial seals the stair.**
4. **A hidden room a floor,** opened by the forge's own trick: an ore-weighted plate, a drained channel, a cart through a cracked wall, or a toiler breaking the wall.
5. **Muspelheim's halls the same way,** each with a spirit cell as its hidden room.
6. **Banner and gold glow** on each forge.

### The toilers' look

- **A — eight toil loops (recommended):** pick, ore basket, cart, bellows, anvil, quench bucket, winch, slag shovel. 8 sheets.
- **B — the forty, each at one task.** 10 sheets.
- **C — keep today's.**

### The fairy trials

**Nine re-proposed:**
- **Primrose:** Hold the Gate — familiar-held levers.
- **Linnet:** the escort, with a trap run added.
- **Sorrel:** The True Stone — pick the true one.
- **Ripple:** Tune the Drowned Bells.
- **Fenna:** The Ferry Rafts.
- **Quartz:** The Mine Carts.
- **Cinder:** Heat and Quench.
- **Soot:** Brokkr's Little Anvil.
- **Pyra:** The Cracked Wall.

**The monarchs:** the middle stage becomes their realm's new mechanic.

**Kept:** the other eleven.

### 2.5D elsewhere

- floor mosaics, star maps and rune circles;
- puzzle plates and step tiles;
- lily pads, puddles and camp mats;
- shadows;
- (the world map, listed so Kris can say no).

### A steadier title film

One still painting, with painted loops of only the moving things laid over it. About 8 sheets.

### Harder bosses (Kris, later in the round: "we've made bosses too easy now, especially when having suitable inventory upgrades")

**Measured first.** The round-145 fight model was rerun on today's game (`VARIANT=1 python3 tests/sim_playthrough.py` → `tests/out/sim149_now.json`). These are model estimates.
- With the realm's good gear, an average Wayfarer player beats every realm boss on 99–100 % of first tries, in 23–33 s.
- An expert does it in 15–20 s.

**Proposed** (the model is `BOSS149=1`, results in `tests/out/sim_b149.json`):
1. **Open windows.**
   - Guarded, a boss takes 25 % damage. Open, it takes full damage.
   - It opens for about a quarter of the fight: after a slam or charge recovery (2.5–3 s), after a summon or channel, when it is dazed by a wall, and for 1.5 s after the player's perfect block.
   - While open it shows gold cracks, the ring reads OPEN, it stops moving and nearby hazards fall still. That leaves time for 4–7 blows.
2. **Per difficulty.**
   - Wayfarer: the windows only.
   - Shieldbearer: windows, plus boss damage ×1.1.
   - Ragnarök: windows, plus ×1.25.
   - Modelled, Wayfarer average players then die on 15–31 % of first tries, and experts take twice as long. Shieldbearer average comes out at 52–97 %, which is too steep, so the recommendation is to start Shieldbearer with the windows only and Ragnarök at ×1.1, then tune after the build. The model does not yet credit that a boss stops attacking while open.
   - Hearthside is unchanged.
3. **A new move per phase,** each ending in its own open window.
4. **The forge-masters at full Cinderheim strength** wherever the forge rose. Open windows count fully only for Cinderheim-tier or Sovereign weapons. (Alternative 4b: 0.6 / 0.75 / 0.9 / 1.)
5. **Surtharn and Solmyrk:**
   - Surtharn: +30 % health, opens after his great-hearth blasts and his chain snaps.
   - Solmyrk: +25 % health, opens after each eclipse and his sun-spears.
   - Godsbane lengthens or opens a window.

**Every phase in its own arena, and a great stair to the first:**

| | Count |
|---|---|
| New arenas | 29: 8 first-phase arenas, 12 for the forges, 6 for Surtharn, 3 for Solmyrk |
| Arenas that exist today | 20 |
| Great boss stairs | 14 |
| Retreat sheets for the six that would now move | 6 |

**The build plan:**
1. A design sheet per arena in the Lab.
2. One painted top-down room per arena, plus 6 hazard sheets.
3. The walkable floor cut from each painting's mask. The realm's painted dungeon tiles stand in until a room is painted.

### The feast fire, take 5

All of Kris's take-4 notes are answered:
- the embers are gone;
- the drawn fire is gone;
- the flames are 3× slower, flicker at random and change tempo;
- the low flames over the orbs are off.

A new video is in the Lab's "To review" tab.

## Paintings asked for (`r149`, 19 sheets, 216 pictures)

- **Every site's own cabinet and rune-stone, 212 pictures:** a cabinet (closed and open) and a rune-stone (lit and stilled), in the site's look and saga, for all 53 sites:
  - the 20 realm sites;
  - the 16 mage towers, each in its master's look;
  - the 12 castle isles;
  - the 5 isle adventures.

  The game already looks for `pz_cab_<site>` and `pz_rune_<site>` before the shared pieces, so each is used the moment it is in.
- **The four great spirits:** `sp_great_1…4`.

Tool: `tools/world/r149_art.py` → `07zt50-art-r149.js`, list `r149`.

## Tests

| Suite | Result |
|---|---|
| `test_round149` | 11/11 |
| `test_round147` | 98/98 |
| `test_round147d` | 10/10 |
| `test_round146` | 18/18 |
| Audit (with the new check 11) | 11/11 |

## The Tome

- Each sky port lists its reward.
- (From round 148) fleeing bosses and one-floor sites.

## Round 149b — Kris's notes on 149

Kris: "go back to only the mana gauge once you get the first spell. 12 painted frames is really bad … we might need to order specific frames for moving items, like the animals, bobbing ice, windmills, and overlay these instead of asking for full images … feast hall fires now hover awkwardly above the braziers … image requests are in".

- **The mana gauge waits for the first spell again.** `ZVIT.THREE149=false`. Health and experience always show; mana appears from the first spell.
- **The title is the still painting again.**
  - The 12-frame film is off (`ZT147.on=false`), and so are round 146's moved strips (`ZTS149.still`).
  - The picture-alone hold from 149 stays.
- **Proposal: the title moving in layers.** It is in the Lab (round 149 tab), with a map of where each layer would go.
  - Why the frames failed: every full frame is a new painting of the whole scene, so everything shifts a little each time.
  - The fix is one still base and only the moving things painted as small pieces, each placed exactly.
  - The proposed layers:
    1. A new base painted from the picked title, with the hare, the fox, the owl and the windmill's sails taken out.
    2. Animal loops: the hare (sit and twitch 4 frames, hop 6), the fox (tail swish 4, trot 6), the owl (blink and turn 4, fly 6).
    3. The windmill's sails as one piece, turned slowly in code (a rigid thing turning).
    4. The ice floes as separate pieces, bobbing a pixel or two.
    5. The waterfalls and the lava fall as 6-frame strips with soft edges. These come after 1–4, with one shown first.
    6. The aurora as 4 painted bands, cross-faded, masked to the sky and the lake.
    7. Optional: birds crossing the sky, a leaping fish, a deer.
- **The feast fire, take 6.**
  - Each flame now sits a fifth of its height down into its bowl (`ZFIRE147.SINK=0.2`).
  - Its lowest 28 % fades out (`ZFIRE147.FADE`), so it grows out of the coals instead of standing on the rim.
- **In: `r149`.** All 53 sites' own cabinets and rune-stones (212 pictures) and the four great spirits.
  - The game uses them already: `pz_cab_<site>` and `pz_rune_<site>` are looked up before the shared pieces.
  - Hildr, Ulfrun, Old Grimmar and Eldis now show as themselves when they give their soul gems.
- **Lab version 228.** "Round 149b" leads the round 149 tab.
