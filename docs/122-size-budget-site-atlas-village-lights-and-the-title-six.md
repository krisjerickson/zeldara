# 122 — Round 159: the download size, every site's layout, the village's lights, and the title's six movements

Kris's Lab notes on rounds 157–158, the new paintings (the light sources, the wall fronts, the title animals, the dancer), and three asks made during the round:
- the size of the finished game;
- every site's layout;
- keep pushing the Phaser 4 work.

Lab: the "Rounds 157–159" tab (top), and the "Adventure sites" tab (top: the atlas).

## 1. The download size (Kris: "make an estimate on the total file size for the game, if we were to complete everything including the flow requests, and also not include any redundant files … as a download on steam. and make sure that we are thinking about this as we continue to design the game")

Measured by `tools/size/size_budget.py` (new; run it every round). Figures marked ~ are estimates.

### What the game ships today, with nothing redundant

| Part | Size |
|---|---|
| Music (.ogg, 43 tracks, 179 min at ~110 kbps) | 139.9 MB |
| Sound effects and voices (.ogg, 420) | 7.7 MB |
| Scenery pages (188) | 124.5 MB |
| Painted rooms (213) | 82.8 MB |
| Characters (atlas) | 126.4 MB |
| Story paintings (34) | 68.6 MB |
| Title | 11.0 MB |
| Ground textures, UI, world data | 3.5 MB |
| Game code (built, with Phaser 4) | 8.5 MB |
| **Total today** | **≈ 573 MB** |

### Redundant — left out of a Steam build

| What | Size | Why |
|---|---|---|
| `.mp3` copy of every sound | 171.6 MB | Only the web version needs a fallback; a desktop build plays `.ogg` everywhere |
| Review-only scenery pages (logo takes, the light-source and wall candidates) | 16.2 MB | Only the picked ones ship |
| Test cut-scene videos (`sb_*`) | 25.8 MB | Replaced by the Flow cut |
| Exact duplicate files | 0 MB | Checked by hash |

### Still to come (estimates)

| What | Size | How it was worked out |
|---|---|---|
| ~ Flow cut-scenes | 311 MB | 368 shots × ~4.3 s + 22 panel clips × 8 s ≈ 29 min, at 720p in AV1/VP9 ~1.5 Mbps |
| ~ The frames plan (heroes, bosses, fairies, familiars, mounts) | 30 MB | +140 MB of raw pixels at the atlas's ~10:1 compression, plus room |
| ~ Paintings still to come (rooms, light sources, sites, crypt, shades …) | 40 MB | ~20 sheets a round for a few more rounds at ~0.4 MB of packed pictures a sheet |
| ~ More music and sound | 22 MB | +15 % |
| ~ Desktop runtime (Electron, one platform) | 105 MB | Chromium plus Node; Steam compresses it to about half for the download |
| ~ Music re-encoded to Opus 96 kbps | −18 MB | No audible loss at this rate |

### The answer

**About 1.06 GB installed. Close to 1.0 GB to download from Steam.**
- WebP, Ogg and video are already compressed, so Steam's own compression barely shrinks them.
- Only the runtime shrinks, by about 50 MB.
- Budget set: **1.5 GB**. We are within it.

**The big lever is the cut-scenes** (all at 29 min of video):

| Video choice | Cut-scenes | Whole game |
|---|---|---|
| 720p AV1/VP9 ~1.5 Mbps (recommended) | ~310 MB | ~1.06 GB |
| 720p H.264 2.9 Mbps (today's test clips) | ~600 MB | ~1.35 GB |
| 1080p AV1 ~3 Mbps | ~620 MB | ~1.37 GB |
| 1080p H.264 ~6 Mbps | ~1.25 GB | ~2.0 GB (over budget) |

**Runtime choice:**
- **Electron (recommended)** — the same Chromium the game is tested in.
- **NW.js** — about the same size.
- **Tauri** — ~10 MB, but it uses the system web view. That is WebKitGTK on the Steam Deck, where WebGL behaviour differs (risky for Phaser 4).

Not financial or legal advice.

### Rules from now on (so the size is designed, not discovered)

1. **Review candidates live in their own families and never ship until picked.** This round: `light157`, `light159`, `wall157` (in `ZScn.SKIPPG`); the logo takes were already out. After the picks, the picked pieces move into the game's families and the rest are dropped.
2. **One sound format per build.** `.ogg` (Opus 96 kbps for music) on desktop; `.mp3` only for the web build.
3. **Cut-scenes:**
   - 720p AV1/VP9 at ~1.5 Mbps;
   - 1080p only for the few big moments, if picked;
   - every clip capped at its line's time (3–6 s), as the plan already says.
4. **Paint at the size it's shown.** Sheets are cut and packed at the game's size, not the painting's.
5. **Each round** `size_budget.py` runs. The Lab shows the total against the 1.5 GB budget, and anything that adds more than 25 MB is called out before it is made.
6. **Patches stay small.** Steam patches by changed chunks, and our pictures are packed per family, so a new sheet only re-sends its own family's pages. Keep it that way (no single giant atlas).

## 2. Every site's layout (Kris: "i also want to see the new layouts of all of the adventure sites, with clarifications on all the different puzzle and engagement locations and other key features of each site, with some supporting snapshots from the game, following all these additions")

**The tools:**
- `tools/sites159/site_dump.py` — builds all 46 floors of the 20 sites from the game's own generator. It records the walls, the way in, the stairs, chests, secret doors, every puzzle piece, side rooms, calm rooms, trap ground and lights.
- `tools/sites159/site_maps.py` — draws them, with a legend.
- `tools/sites159/site_shots.py` — enters each site in the painted game (Phaser 4, round 159's light) and takes snapshots at the main puzzle piece and a second feature, fog lifted.

All three are in the Lab's "Adventure sites" tab.

**What each site asks of you** (from the game's own puzzle records):

| Site | Floors | The floor's deed (opens the stair) | Key-piece | Side reward | Trap ground |
|---|---|---|---|---|---|
| Silverwood Palace | 3 + boss | Wake 3 silver birches | the moth-lantern | cabinet | shade |
| Sunken Courtyard | 3 + boss | Free 2 dancers (now spirits) | the goblin's iron bar | plate vault | rubble |
| The Leafbound Library | 1 | Find 3 lost verses | — | cabinet | spark |
| The Pale Keep | 1 | Work the 2 gatehouse winches | — | cabinet | spikes |
| The Toadstool Deep | 1 | Step on 3 singing caps, lowest note first | a fairy's light | cabinet | spores |
| Rimehall | 3 + boss | Ring 3 bells | the bell-hammer | cabinet | icicles |
| The Ringmere | 3 + boss | Turn 2 sluices | — | plate vault | bog |
| Moonglass Spire | 1 | Find the 1 true mirror of 4 | — | cabinet | shade |
| Glimmerdeep | 1 | Tune 3 crystals, one mark first | — | cabinet | icicles |
| Root Hollow | 1 | Bind 3 gnaw marks | the sap-pot | cabinet | bog |
| Starlit Observatory | 4 + boss | Re-align 3 star lenses | — | cabinet | spark |
| Bonedeep | 4 + boss | Bring back 2 lost bones | — | plate vault | spikes |
| Sky Cloister | 2 | Ring 3 storm-bells in order | — | cabinet | spark |
| The Dusk Hall | 2 | Lower 2 bridges | — | cabinet | rubble |
| The Hundred Pillars | 2 | Find the 1 lying pillar of 4 | — | cabinet | rubble |
| Dawn Sanctum | 4 + boss | Carry the flame to 3 braziers | the living flame | cabinet | shade |
| The Molten Isles | 4 + boss | Close 2 vents | — | plate vault | flame |
| The Still Hall | 2 | Follow the reflection's 3 steps | — | cabinet | shade |
| Tumblestone | 2 | Push 2 stones onto their marks | — | cabinet | flame |
| The Winding Deep | 2 | Light 3 ledge beacons | — | cabinet | flame |

**Fights on every floor:**
- **The foes** roam the open floor.
- **The Keeper** is the floor's strongest foe (round 153). It carries the key-piece or the cabinet's key and is guarded.
- **A wrong step wakes foes** (1 / 2 / 2).
- **The boss** is on the last floor of the eight big sites.

**Calm rooms** (green rings) are breathers with no fighting. **Trap runes** (R) still the trap ground near them.

**Since rounds 156–159:**
- every brazier, rune, lamp and glow is a real light, hidden in fog until seen;
- the darkness is halfway between round 156 and round 157;
- the dancer is a painted spirit;
- no creatures rise outside the walls.

## 3. The village's lights — how northern towns were lit, and the proposal (Kris: "Do an analysis of how late medieval and early renaissance city lighting would be done, especially in scandinavia, and propose from this deep dive")

### What the record says

**Lighting was the householder's job, not the town's.**
- Stockholm's first known lighting decree is 1697.
- A royal decree of 1749 made every property owner keep a lantern lit from dusk to midnight in the dark season, **except on bright moon nights**.
- Open fires and torches in the streets were **forbidden** (fire, in wooden towns).
- The call before going out at night was "Don't forget the lantern!"
- The lamps were dim oil lights, nicknamed "wolf eyes."
- Source: [Street lighting in Stockholm](https://en.wikipedia.org/wiki/Street_lighting_in_Stockholm).

**Amsterdam's steps** (the northern model) ([JSTOR Daily](https://daily.jstor.org/jan-van-der-heyden-and-the-dawn-of-efficient-street-lights/)):

| Year | Rule |
|---|---|
| 1505 | Anyone out after 9 pm had to carry a lantern |
| 1544 | Lanterns in the busiest streets |
| 1579 | Inns kept a light in the front room until 10 pm |
| 1595 | Every twelfth house hung a candle in a lantern |
| 1597 | Lamplighters appointed; the night watch went round with rattles |

Fuels were rapeseed and linseed oil. Wax was dear, kept for church and hall.

**Elsewhere:**
- Medieval towns hired link-boys (torch bearers) to walk people home.
- Paris put a torch at each crossing (1588), then lanterns (1594).
- Source: [Street light](https://en.wikipedia.org/wiki/Street_light).

### The proposal: Runeheim lit the way a northern town was

| | What | In the game |
|---|---|---|
| 1 | **Light comes from the homes** | Every lived-in house: warm shutters cracked open (built, r157) and a householder's lantern on an iron arm by the door. Lit at dusk, out at midnight game-time, except the inn and the hall. |
| 2 | **The inn and the hall keep their lights** | The inn's lantern under its sign burns all night; the hall's door lamps and the temple's lamp too. These are the bright anchors you steer by. |
| 3 | **Every few houses a lantern on a post** | Along the main ways, one in about every 4 houses — the 1595 rule scaled to a game. No lamp posts in the meadows. |
| 4 | **The night watch** | A watchman walks a round of the lanes with a lantern on a pole (a moving light) and calls the hours. A villager spirit, in keeping. Optional: he greets you and lights your way home for a stretch. |
| 5 | **Fire only where it is safe** | Cressets on the gate pillars, the bonfire and braziers only on the green on feast nights, the forge's glow. No torches along the timber lanes. |
| 6 | **The harbour and the river** | A pier lantern, a ship's stern lantern, the lighthouse at the river mouth (Kris ✓ d_beam) and small light posts along the river banks. |
| 7 | **Moon nights** | On bright-moon nights fewer householders light their lanterns (the 1749 rule); on dark-moon nights all do. A quiet change that makes the moon matter. |
| 8 | **Dim, warm, steady** | Oil and tallow light is low and amber: small soft pools, a slow breath, no fast flicker (as Kris asked this round). |

Paintings asked: `r159` — the householders' and town lanterns (8), torches and fires (8), the lighthouse (2 lit takes + by day) and 5 river light posts. Pick in the Lab; then they are placed by these rules (r160).

## 4. Proposals from the picks

### Brazier slits — light patterns (Kris on g_brazier: "let's make patterns, like having slits that different braziers will enable light through to make patterns. and if you light the wrong braziers, then you need to put them out with some water.")

**The room:**
- A dark hall with a wall of carved stone slits on one side and 4–6 braziers before it.
- Each brazier, lit, throws a shaft of light through its own slits onto the far wall or floor (a real cone light plus the shadow map).
- The shafts together draw a pattern: a rune, a constellation, a key's shape.
- A painted target pattern is shown on a plaque by the door.

**Playing it:**
- Light the right braziers (the living flame or a torch) and the shafts complete the pattern; the hidden door in it opens.
- **A wrong brazier** spoils the pattern with a stray shaft.
- **Water to put it out:**
  - a well or basin in the room fills your bucket (the "water" item: 2 douses a fill);
  - douse a brazier and it hisses out with steam;
  - the steam briefly blurs the shafts (a nice tell).
- **Harder versions:**
  - two patterns on two walls;
  - a timed one (braziers burn down);
  - one where a brazier's slits can be turned (rotate a stone ring).

**Where:** Dawn Sanctum (flame), The Hundred Pillars (shadows), Starlit Observatory (constellations).

**Needs:** a slit wall and a plaque (paint, 1 sheet), a bucket and a basin (paint, 1 sheet). The rest is code.

### Light thieves (Kris on g_shades: "we could have monsters that steal your light temporarily … so that you only see from where the braziers and other light sources are. propose something like this")

**The Lampwight:**
- A small, quick creature of soot and smoke that darts in and snatches your light.
- For 8–12 s you carry no light: the room is lit only by its braziers, sconces and glows.
- Your fairy familiar keeps a faint glow (Kris ✓ g_lantern), so you are never blind.

**Getting it back:**
- Hit the Lampwight (it flees toward the darkest corner, glowing with your light — you can follow it); or
- stand in a lit brazier's pool for 3 s.

**Where it fits:**
- in the sites with braziers and lamps (Dawn Sanctum, the Molten Isles, the Still Hall);
- as the Keeper's guard on one floor;
- in a familiar trial ("Lights-Out Labyrinth").

**Fairness:**
- never during a boss fight;
- at most one at a time;
- a sound and a flicker warn you a second before it strikes;
- Display → Brightness still applies.

**Needs:** a creature sheet (idle, dart, flee glowing) — the shades sheet asked this round can double for it, or a second sheet in r160.

### The shades (Kris ✓ p_shades: "we can order these shades sprites")

Asked: `sc_sh159_shades` (r159) — 4 frames creeping, 4 shrinking back from light. They live in the shade-trap sites and shrink from any light you carry or kindle; the puzzle is lighting the way through them.

### The lighthouse and the river lights (Kris ✓ d_beam: "lets build a light house and maybe some smaller light posts along the river")

The lighthouse stands where the village's river meets the sea. Its beam sweeps at night as a real cone light, cheap on Phaser 4, about 1 ms. Small light posts run along both banks. Paint asked (r159); built in r160.

## 5. Fixes from the Lab notes

| Note | Done |
|---|---|
| braziers ?: "i still see some light leaking through the walls where the walls meet" | **The test:** every light in a sample of rooms, all the light it reaches against the true line of sight on the tile grid. **Result:** the light shapes have no geometric leaks; the leak you see is the Phaser lights themselves (they light walls and floor without knowing about walls) showing through the light map where it is thinnest. **The fix:** that dark is now deeper (light map 0.76, was 0.6), so what creeps round a corner falls to about a third. |
| qf_cragland ?: "let's only have the aurora reflect off water, not at the top of the screen by default at night" | The curtains are gone from the sky. **Now:** the aurora is drawn only into the water you can see (lakes, rivers, sea, reeds, lilies), upside down, rippled, soft at the edges. A low-resolution layer updated 11 times a second (~0.2 ms). |
| qf_dungeon ?: "half way in between … you are also emitting too much light … balance the default light properly" | Auto-exposure aims at 29 (was 52); the dark is deeper; your light r 280 (was 320), intensity 0.75 (was 1.0). **Measured (median):** s1 dungeon 7 → 43.5 → **34.7** at the first step (34 target); the final setting (29) is tested by `test_round159`. |
| qf_village ?: "lights are pulsing way too quick, too much, and not diffuse enough, and should have different cadences and rhythms" | Each light breathes on two slow rhythms of its own (one every 4–12 s, a softer one every 2–5 s), about a fifth as deep as before. Its glow is 1.35× wider and fainter. Dungeon torches the same, a little livelier. |
| title ?: "still need to incorporate in my previous feedback" | **Six movements each**, and between them the animals rest looking away (d1). **The owl** moves mostly its head (d, e, f), every 2–5 s. **The fox** looks round every 2–6 s. **The birds:** the new wingbeat, played faster. **The fog** in the lower right drifts; **the volcano's smoke** rises and flows like the falls. The new birds sheet never quite brings the wings down, so one bird is asked again (`sc_tl159_bird`, the down-stroke clear), and the game will make the flock from it, each bird out of step. |
| dancer ✓ | Her painted frames are in: 8 bound frames played slowly to and fro, and the 4 freed frames when the dancers are freed. |

## 6. The new paintings

| Paintings | What happened |
|---|---|
| 80 light sources (10 sheets) and 48 wall fronts (6 sheets) | Cut, and packed as review families that don't ship (`light157`, `wall157`). Lab: one picture per sheet, numbered. Pick the numbers you want; they go into the game in r160. |
| Wall fronts | Asked as kind `'tile'`, which the intake doesn't know, so they are cut as objects. They tile in a row as painted. |
| The title's d/e/f movements | Cut by `title155_beasts.py`, now scaled by body area (steadier than height). |
| The dancer | `spirit158` family, loaded after the start. |

## 7. Kept for the next rounds (nothing dropped)

| Item | Plan |
|---|---|
| The frames batch (heroes 128 clips ~$36) | r160: batch start pictures, the 4-at-a-time runner with resume and log, the batch cutter, the game's motion loader behind a switch |
| Slime | Cut the new Gemini videos and update the comparison (r160) |
| Fairy familiars give light; Plan B with sun- and moon-position shadows | r160 |
| Picked puzzles, trials, drama | Order, mirror, shadow, relay, lens, moon, shades; rebuild, kindle, moth, prism, eclipse, stealth, duel; intro, Solmyrk, hall ceremony, photosafe storm — r160–r162 |
| The layer decisions (all ✓) | Monsters lit plus a rim in the dark; fire self-lit; text and bars above the dark — r160 |
| Scene lighting | Interiors and the Hall of Deeds (r160), islands and sky (r161), volcano games (r162) |
| The rig | More hero positions, and its lag measured (r160) |
| Phaser 4 follow-ups | Outline ring, retiring `?engine=3`, the sweep of the other scenes, the `test_round151` failure |

## 8. Tests

`test_round159`: the dancer's frames, the title's six movements, the aurora layer only on water, the dungeon's brightness in range, the review families not loaded, the size ledger runs. Results in the Lab.

**The Tome:** no change — nothing new to discover appears in the game this round (the lanterns, lighthouse, shades and Lampwight get Tome entries when they are built).

## Sources

- [Street lighting in Stockholm](https://en.wikipedia.org/wiki/Street_lighting_in_Stockholm)
- [Street light](https://en.wikipedia.org/wiki/Street_light)
- [Jan van der Heyden and the dawn of efficient street lights — JSTOR Daily](https://daily.jstor.org/jan-van-der-heyden-and-the-dawn-of-efficient-street-lights/)
