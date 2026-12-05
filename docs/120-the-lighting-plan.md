# 120 — Round 157: the lighting plan (Phaser 4), the quick fixes, the title's third movements

> "we need to do a deep dive and create a holistic proposal of how to rebuild things around the lighting and shading that phaser 4 has added to the game … all the places in the game which we need to think about providing a light source, what will allow for improved gameplay, what will add the the epicness and drama of the game, and what will require new painted images or other things … take into consider things like lag … 3 proposals for light, medium and comprehensive … a lighting quick-fixes proposal, that should be done regardless … don't loose any of the previous proposals … bring up any aspects i might not be considering … don't get any parts of the game too dark … moonlight and aurora lights … underground … buildings during nighttime."

**Kris's answers (round 157):**
- **Quick fixes:** build them now; the bigger choices go to the Lab.
- **Weakest machine:** a laptop with built-in graphics.
- **Frame rate:** not yet checked with `?fps=1` (the benchmark below is for that).

Also this round: the title animals' third movements came in and were cut (below).

Lab tab "Round 157". Estimates are marked *estimate*; the cloud browser draws in software, so it cannot measure a graphics card.

---

## 1. How the game is lit today (measured from the code and assets)

| Part | How it is lit now | Numbers |
|---|---|---|
| **Day and night** (world) | A dark veil (a render texture) over the whole view, cut open round you, round lamps and glows | Day 720 s, night 26 % of it (~187 s) plus 29 s ramps each way; 29 zone designs, veil 50–68 % dark (`nightA`), colour near-black blue; your circle 200 px; at most 90 cuts |
| **Sites** (dungeons, towers, crypts…) | A darkness picture (a quarter-size canvas) cut round you and the floor's lights; on Phaser 4 also the "torch" look: the room dimmed to ambient `0x4c566a` (~33 %) and your light | Darkness up to 60 %; your circle ≥ 230 px. **The two stack: the room is dimmed twice** |
| **Painted rooms** (interiors) | Light painted into the picture | 213 room paintings |
| **Village buildings** | Lit windows and lanterns painted in, the same by day and night | 125 paintings (25 buildings × seasons) |
| **Painted scenery** | Painted light; a few glows on top | 5,256 pieces; **607 are light sources by name** — runes 174, fire 166, lava 102, glows 94, crystals 59, candles 12 |
| **Feast hall** | Painted (the lit-by-fires look is off) | Round 156's lighter hall with the orbs as a light: a prototype |
| **Other scenes** | Nothing yet | Island, Sky, Building, the 5 volcano mini-games, Glory room |

**What Phaser 4 adds** (checked in its 4.2.1 source):
- **Lights:**
  - point lights, and cone spotlights (a direction and a cone);
  - an ambient colour per scene;
  - self-shadow from the painting's own light and dark.
  - Each lit pixel loops only over the active lights, up to `maxLights` (now 16).
- **Filters** (each a full-screen pass): ColorMatrix (our grades), GradientMap (recolour by brightness — a night palette), Bloom, Blur, Glow, Shadow (drop shadows), Vignette, Displacement (heat, water), ImageLight (lighting from an image), Bokeh, Barrel, Pixelate.
- **Objects:** PointLight (cheap additive glows), Noise (fog), Gradient, SpriteGPULayer (thousands of still sprites cheaply), Stencil and Layer.

## 2. The darkness audit (before and after the quick fixes)

Brightness of the screen (0–255, as the eye weighs colour), Phaser 4, 1280 × 720:
- **median** — half the screen is darker than this;
- **p10** — the darkest tenth;
- **dark %** — the share of the screen below 25, which reads as black.

| Place | Before: median · p10 · dark % | After: median · p10 · dark % |
|---|---|---|
| Village by day | 106.6 · 47.2 · 2.8 % | **107.3 · 48.5 · 2.7 %** |
| Village at night | 51.8 · 28.8 · 7.5 % | **58.6 · 35.7 · 3.7 %** |
| Cragland at night | 33.3 · 19.6 · 24.8 % | **47.6 · 27.8 · 7.6 %** |
| Cinderheim at night | 29.0 · 17.6 · 35.2 % | **39.3 · 25.9 · 8.3 %** |
| s1 dungeon, 15 tiles in | 7.0 · 3.0 · 81.8 % | **43.5 · 23.8 · 12.4 %** |
| s4 dungeon (lava), 15 tiles in | 25.4 · 19.1 · 44.9 % | **64.6 · 43.2 · 2.9 %** |
| Crystal grotto, 15 tiles in | 13.1 · 9.6 · 73.0 % | **52.0 · 39.0 · 0.9 %** |

"After" is the final build of the round: the quick fixes plus round 156's light plan on, after 7 s of eye adaptation. Fog of war is revealed in the sites (it is not lighting). Cinderheim stays a little under the target at 39 — its ash ground is painted dark — and the ember wash is the knob to raise.

**Before**, the s1 dungeon read 7 median with 82 % of the screen black — Kris's "too dark away from the entrance".

**Targets proposed for every place you play** (at brightness 100 %):
- median ≥ 45;
- dark % ≤ 35;
- in a fight, the ground within 250 px of you never below 60.

`test_round157` checks the village at night and a deep site against these every round.

## 3. Principles for every proposal

1. **The painting stays the base.** Its painted light is the art. Real lights add warmth and colour and move; they do not replace the painting, except where we repaint a room as "unlit" on purpose (Comprehensive).
2. **Five layers**, in this order:
   1. ambient (by place and time of day);
   2. the sources (every brazier, rune, crystal, window);
   3. your light;
   4. accents (flames, sparks, glints, halos);
   5. the grade.
3. **Never darker than the floor targets above.** Darkness is mood, not difficulty. Where a place should feel dark, light the path and the enemies, not the whole room.
4. **Derive, don't repaint, when the painting already holds it.** Windows, lanterns, runes, crystals and lava are found from their own bright, coloured pixels (self-glow, window masks). Wall faces are drawn from the realm's wall stone.
5. **Budget for a laptop with built-in graphics** (*estimates*, to be confirmed by the benchmark):

   | Setting | Lights on screen | Full-screen passes | Light map | Particles |
   |---|---|---|---|---|
   | Medium (Auto's default) | ≤ 12 | grade + vignette + bloom (half size) | none | ≤ 300 |
   | High | ≤ 16 | + blur | half size, still lights cached, ≤ 2 ms | ≤ 600 |
   | Low | 0 Phaser lights | none | none (the old veils) | ≤ 150 |

## 4. Every place, and what light it needs

| Place | Sources to light | Too-dark risk | Gameplay | Drama | New paint? |
|---|---|---|---|---|---|
| Title | runes, lava, aurora, village windows | low | — | the runes and volcano, the aurora | no |
| Village by day | — (sunlight is the painting) | none | — | festival lanterns | no |
| Village at night | windows, door lanterns, lamp posts, ring braziers, forge glow, the World Tree's runes, the Hall's braziers | **high today** (veil 60 %) | night quests and the sneaking theme; lit paths home | the green's braziers, festivals | no (windows found from the paintings) |
| Gildenmark | campfires, fireflies, waystones | medium at night | — | harvest bonfires | no |
| Fernheim (wetlands) | will-o'-wisps, glow-moss, lantern lilies, lanterns on stilts | medium-high at night (mist) | wisps lead to secrets | mist lit from within | optional glow props |
| Cragland | aurora, moon on snow, ice crystals, runestones | low at night if the aurora is on | aurora-only runes (night secrets) | the aurora over the peaks | no |
| Cinderheim | lava, vents, ember sky | low (the lava lights it) | heat glows warn of eruptions | eruptions light the sky | no |
| Asgard | starlight, golden light, the bridge | low | — | god-light | optional |
| Waystones, ley lines, landmarks | rune glow, ley-line pulse | — | wake as you near (hints) | — | no |
| Island castles, Sky port | beacons, lanterns, lighthouse beam | medium | the lighthouse guides you | the beam sweeping the sea | no |
| Interiors (tavern, shops, homes, library, forges) | hearths, candles, forge fire | low (painted lit) | — | firelight flicker | **Comprehensive only:** "unlit" versions of ~12 key rooms |
| Feast hall, Hall of Deeds | braziers, hearth, the orbs, the tapestry | medium (the lit look was dark) | — | the orbs; the ceremony braziers | no |
| Adventure sites | braziers, torches, runes, crystals, lava, candles, wall torches, your light | **high** (dimmed twice; far from the entrance) | brazier puzzles; runes as hints; light-fearing shades; lantern upgrades | wall shadows turning as you walk | optional painted wall fronts (6 sheets) |
| Boss arenas | arena braziers, the boss's own light, telegraphs | medium (attacks hard to read in the dark) | red light swelling before a big attack | intros (lights dying, the eyes); **Solmyrk's radiant and black pulses as real light** | no |
| Volcano mini-games (5) | lava, the rising lava's glow | low | the escape lit by the lava behind you | the glow climbing the walls | no |
| Cut-scenes | baked in the videos and panels | — | — | grades matched at the cut to the game | no |
| Weather, seasons | lightning flashes, festival lanterns, longer winter nights | medium (storms) | storm-lit ambushes | lightning | no |
| Characters | your light; monsters' eyes; magical monsters' glow | monsters lost in the dark | eyes give away an ambush | — | no (glow masks found from the art) |

## 5. Gameplay ideas (each a Lab pick)

- **Brazier puzzles:** light every brazier to open the way. The lit `pz_brazier_on` art already exists.
- **Runes as hints:** a rune that wakes points to the next lever or secret.
- **Light-fearing monsters:** shades that flee your light or a brazier's; wraiths you see only in light.
- **Lantern upgrades:** your light's reach grows with a lantern from the forge (300 → 360 → 420 px), and a fairy familiar carries a second light.
- **Night secrets:** moon-runes and aurora paths that show only at night.
- **Telegraphs by light:** a red glow swells under a big attack before it lands.

## 6. Drama ideas (each a Lab pick)

- **Boss intros:** the arena's braziers die one by one, then the boss's eyes open.
- **Solmyrk:** his radiant phase floods the arena with white light, his black phase drains it, so his shielded and open windows read at a glance.
- **The Hall of Deeds ceremony:** the braziers light in a ring as you enter.
- **Cragland's aurora:** rising over the peaks the first night you reach it.
- **Storms:** lightning that lights the whole field for a heartbeat (kept under 3 flashes a second for photosensitivity).
- **The lighthouse:** a cone light sweeping the night sea.

## 7. Painted, derived or drawn — what needs new pictures

| Need | Painted already (light baked) | Derived by code (no paint) | New paint |
|---|---|---|---|
| Lit windows, lanterns at night | in 125 building paintings | **the window masks** (quick fix, built) | — |
| Light sources glowing | in 607 pieces | **self-glow** (round 156) | — |
| Walls with height | — | **drawn faces** from the realm's wall stone (round 156) | optional: wall fronts per realm, 6 sheets × 7 pieces |
| Flames | painted in the bowls | teardrop tongues (round 156) | optional: one 8-frame flame sheet each for fire, soulfire and frost-fire (3 sheets) |
| Underground light props | some (crystals, mushrooms) | wall torches placed by code | optional: a light-prop pack per realm (6 sheets: glow-moss, hanging lanterns, crystal veins, fire bowls, lava cracks, rune lamps) |
| Interiors at night / relit | painted lit | accents only (flicker on the painted fires) | Comprehensive: ~12 "unlit" key rooms |
| Your lantern | — | a light | Comprehensive: both heroes carrying a lantern (idle and walk, ~4 sheets) |

## 8. Lag

**Measured** in the cloud browser — the game's own work per frame, not the graphics card:

| Round 156 site look | ms per frame |
|---|---|
| Today | 2.0 |
| + wall faces | 1.5 |
| + lights | 5.7 |
| + shadow map | 8.8 |

A frame at 60 fps has 16.7 ms.

**The dear parts:**
1. The canvas light map (processor). *Estimate:* 2–4 ms on a laptop.
2. Full-screen filters (graphics card), counted per pass. Bloom is ~5 passes, each at full resolution × devicePixelRatio. A laptop at 1920 × 1080 × 1.25 pushes 3.2 M pixels per pass.
3. Lit pixels × active lights.

**Ways to keep it light:**
- Cull lights to the 12 nearest the view.
- Cache still lights in the light map; redraw it only when you move or a moving light changes.
- Run bloom at half size.
- A render-scale option on Low (0.75).
- The frame-rate watch already steps down: below 45 fps the life layer goes, below 38 the lights and bloom.
- *Comprehensive only:* move the light map to a graphics-card shader.

**The light benchmark** (`?bench=1`, built) runs the village by day, by night and a site for 10 s each. It reports the frames per second and the time 95 % of frames come in under, with the graphics card's name, ready to copy back.

## 9. Things you might not be considering

1. **The old darkness and the new light stack.** Phaser 4's dimmed room plus the old darkness picture darkens sites twice (fixed underground in the quick fixes). The night veil should give way to an ambient light on Phaser 4 (Medium).
2. **Not everything takes light.** Particles, additive glows, text and the HUD are not lit. In a dark scene unlit things "pop", so each layer needs a decision (world lit, UI never).
3. **Every new scene needs its own lights.** Islands, Sky, interiors, the volcano games and the Glory room have none yet.
4. **Painted light comes from the upper left.** A real light from another side, with strong self-shadow, can look wrong. Keep self-shadow soft (it is at 0.6).
5. **Resolution multiplies the cost.** devicePixelRatio 1.25–2 on laptops means 1.6–4× the pixels. A render-scale setting matters more than the number of lights.
6. **`maxLights` is fixed when the game starts.** It is built into the shaders; changing it needs a reload. We use 16.
7. **Steam's desktop wrapper (Electron).** On laptops with two graphics chips, Windows may run it on the weaker one. The wrapper should ask for the high-performance GPU. Also check the wrapper's GPU blocklist.
8. **Photosensitivity.** Lightning and fast flicker: at most 3 flashes a second, and a "calm flicker" option.
9. **Colour-blind players.** Don't let a light's colour alone carry meaning (a red telegraph also pulses and grows).
10. **Readability in fights.** Monsters keep a faint rim in the dark. Projectiles stay unlit, so they are always bright.
11. **Cut-scene continuity.** Videos and painted panels have their own light. Match the grade at the cut so the game doesn't jump in brightness.
12. **Testing.** The cloud cannot measure a graphics card. Each lighting round needs your benchmark run on the laptop.
13. **Steam store art.** Lit scenes sell. Pick a "hero shot" scene to light first (the village at night, or a brazier hall).
14. **Context loss** (a laptop sleeping, a driver reset). Already handled: the game saves and reloads (`20-game-config.js`). Lighting adds nothing new there.

## 10. The quick fixes (built this round, on in the game — `src/js/27zzy-light157.js`, `ZQF157`)

| Fix | What |
|---|---|
| Moonlight | Each realm's night veil at most 46 % (was 50–68 %), its colour halfway to moon-blue `#1b2a55`; your circle 260 px (was 200); on Phaser 4 the realm grade turns moonlit at night (con +0.03, sat −0.08, R × 0.95, G × 0.98, B × 1.06 — gentle, so warm lamps stay warm) |
| Aurora | At night, two drifting curtains of green, teal and violet across the upper half of the view and a faint wash that lifts the dark. Strength by realm: Cragland 1, Asgard 0.85, Fernheim 0.5, Gildenmark 0.4, Cinderheim 0.15 — Cinderheim gets an ember glow from its sky instead |
| Windows at night | Every painted building's lit windows and lanterns, found from its own painting, glow through the veil; a warm pool before every door |
| Underground | Round 156's light plan on in full (Kris ✓, §16). Ambient `0x8890a4` (was `0x4c566a`), the vignette 0.3 (was 0.5 — it had the corners black); the old darkness ×0.35 where Phaser 4 already dims (it darkened twice); your light ≥ 320 px (was 230); and round 156's whole light plan on (your ✓): every light source a real light with its flames, walls with height, the shadows |
| Auto-exposure underground | The eye adapting. Every painted floor differs (a clover cave is dark, a lava hall bright), and a floor darkens far from its entrance. Every 3 s (the first after 1 s) nine small 24 × 24 patches of the finished picture are read from the graphics card. Their median brightness is found and the room's ambient eased over 1.5 s toward the level that puts it near 58 (between `0x50586c` and `0xd0d6e0`, ±6 dead band; quick at first — every second for four looks); the light map's darkness thins with it. If even the brightest leaves it under 40, the old darkness thins. Off while a mage's blinding darkness is on |
| Night tip | The first night, the ? gets a tip: too dark → Esc → ☀ Display → Brightness |
| Display tab | The pause panel's new ☀ tab: Brightness 70–150 %, and Lighting Auto / High / Low; kept per browser |
| Benchmark | `?bench=1` |

## 11. The three proposals

### A — Light: "lit where it matters" (3 rounds, r158–r160; no new paint)

| Round | What |
|---|---|
| r158 | Round 156's light sources in every site (quick fixes already); the feast hall lighter with the orbs (ZFH156); the Hall of Deeds' braziers; interiors get flicker accents on their painted fires |
| r159 | The village at night with lamp posts, ring braziers and the forge glow (ZV156); the waystones and ley lines glowing at night; island beacons |
| r160 | Boss telegraph lights (all bosses); the luminance audit across every scene type (and the full Phaser 4 sweep from doc 117) |

- **Lag:** Medium fits the laptop (*estimate*).
- **Risk:** low.

### B — Medium: "a world that lives by its light" (6 rounds, r158–r163)

Everything in A, plus:

| Round | What |
|---|---|
| r161 | Sites: round 156's walls with height and shadows on High; wall torches; painted wall fronts (6 sheets) |
| r162 | Night on Phaser 4: the veil replaced by ambient light, a moonlit GradientMap and real lights culled to the nearest 12; realm nights (Fernheim's wisps and glow-moss, the aurora on Cragland's snow, Cinderheim's ember sky, Asgard's starlight) |
| r163 | Gameplay and drama: brazier puzzles, runes as hints, light-fearing shades, lantern upgrades, boss intros, Solmyrk's light, the Hall's ceremony; the flame sheets (3) |

- **Lag:** Medium default, High for the shadows.
- **Paint:** ~9 sheets.

### C — Comprehensive: "light as a pillar of the game" (≈ 11 rounds, r158–r168)

Everything in B, plus:

| Round | What |
|---|---|
| r164 | The light map on the graphics card (a custom Phaser 4 shader): no processor cost, up to 32 lights |
| r165 | Interiors relit: ~12 key rooms repainted "unlit", lit by their fires, with window light by day and moonlight by night |
| r166 | Characters: emissive eyes and magic glows from the art, rim light in the dark; you carrying a lantern (~4 sheets) |
| r167 | Weather and sky: storms with lightning, Noise fog lit from within, god rays in forests, sunrise and sunset grades; the lighthouse beam; seasons (festival lanterns, long winter nights) |
| r168 | The volcano games, islands and sky relit; cut-scene grade matching; the Steam "hero shot" |

- **Paint:** ~25 sheets.
- **Lag:** High for gaming PCs; the laptop stays on Medium.

**Recommendation:** B. A is quick but leaves the night veil and the flat walls. C's interiors and lantern frames are the biggest paint jobs, worth it only once the release date is near.

## 12. The Phaser 4 follow-ups already proposed (kept)

| From | Follow-up | Status | Lands in |
|---|---|---|---|
| 117 | Full visual sweep of every scene type on v4 (islands, sky, volcano, boss arenas, cut-scenes still unchecked) | Partly done (r155, 11 scenes) | A r160 |
| 117 | FPS on Kris's PC | Waiting | The benchmark, now |
| 117 | Water and heat shimmer (Displacement), fog and mist (Noise), weather | Proposed | B r162, C r167 |
| 117 | The life layer everywhere | On for you and monsters | Any round |
| 117 / 155 | Motion: video-to-frames pilot (Gemini), Ludo trial, our rig's walk next | Gemini done; the slime to re-run | Separate track |
| 117 / 156 | Spine: wait (Professional when bending is wanted) | Kris to pick | Separate track |
| 117 / 156 | Normal maps | Dropped (r156); revisit only with unlit interiors | C r165 |
| 118 | The outline ring behind things on v4 (cut-to-shape mask) | Open; the darkness no longer counts (r156) | Quick-fix list for r158 (Stencil) |
| 118 | Steam as a desktop wrapper of the web game (Electron / Tauri) | Proposed | Release track (with the high-performance GPU flag) |
| 118 | Godot as a yardstick | Kept | — |
| 118 | Retire `?engine=3` after a few rounds | Open | r160 |
| 156 | The light plan on, or in part (`r156-fx_on` / `fx_part`) | Picked in part by the quick fixes (sources) | B r161 |
| 156 | Walls: painted fronts / taller / keep | Kris to pick | B r161 |
| 156 | Feast hall lighter (ZFH156), village night (ZV156) | Kris to pick | A r158–r159 |
| 156 | Title take 5 on | Kris to pick; the third movements are now in | — |

## 13. The title's third movements (Kris: "can you run the python tool on your own please?")

- **The tool:** `tools/title/title155_beasts.py` was run on the three new sheets (`sc_tl156_hare`, `_fox`, `_owl`). It now also finds which end of the new movement is the resting pose, and whether to mirror it: the end frame whose shape, scaled and stood on its feet, overlaps the resting frame best.

  | Animal | Rests at | Overlap | Scale |
  |---|---|---|---|
  | Hare | c1 | 0.85 | 0.70 |
  | Fox | c1 | 0.79 | 0.57 |
  | Owl | c8 | 0.96 | 0.64 |

- **Output:** `assets/title/t155/{hare,fox,owl}_c.webp`; `beasts.json` marks `"c": true` and `"cs"` (the resting frame).
- **In the game:** the title (still off until Kris ✓) plays them in its 60 s timetable instead of the "glance".
- **Not run:** the general sprite intake. These sheets are used only by the title, through this tool.

## 14. Spine — set aside; our own rig

**Kris:**
- "spine is installed, but just the trial. let's start with that"
- then: "i also only want to use spine if you can do this for me, i.e. if you can take over the computer and use the app. if this is not possible, let's just use the rigging you said you developed yourself"

**Why not Spine:**
- **Driving it from here doesn't work well.** Screen control of Spine on his PC is possible in principle, but rigging is hundreds of precise drags read off screenshots — slow and unreliable.
- **The trial can't help anyway.** It cannot save, pack images or export, so nothing made in it can reach the game.
- **Writing Spine's files directly still needs a licence.** Their runtime in the game needs one either way.

**Decision: our own rig.** The two heroes' Spine files stay in `tools/spine157/pilot` (made by `make_spine_pilot.py`: legs/body/head, an `idle` animation, Spine 4.2 JSON), in case he ever opens them.

**The trial's limits** (Esoteric's download page): every Professional feature, but no saving, texture packing or exporting.

**The runtime, for the record:**
- `spine-phaser-v4` 4.3 needs Phaser ≥ 4.2.1.
- The data must come from the same Spine major.minor.
- It is loaded as a scene plugin.

## 15. Light puzzles for the sites, and light in the familiar trials (Kris: "look into how we can use lighting to create more interesting adventure site puzzles as well as familiar trials")

**Site puzzles.** They build on the site pieces that exist (`pz_brazier`, `pz_mirror`, `pz_block`, `pz_crystal`, `pz_wake`) and on the round 156/157 light (real lights, cone lights, the shadow map):

| Puzzle | How it plays |
|---|---|
| Brazier order | Light the braziers in the order the wall runes show; each lights its part of the room; a wrong order gutters them out |
| Mirror beams (rebuilt) | A real cone light from a sun-shaft or crystal, bounced by mirrors you turn to strike the seal crystal; the beam lights the floor it crosses |
| Shadow plates | A plate opens only in shadow: push a block between the brazier and the plate |
| Carry the flame | An unlit room: carry a flame orb (your own light shrinks without it) to the pedestals; set down, it keeps lighting |
| Crystal relay | Crystals stay lit a few seconds after your light touches them — chain them to the door |
| Coloured lenses | Red, blue and gold glass in a beam's path; the seal opens only to the right colour |
| Sun and moon doors | Outdoor sites whose doors open only at night (moon runes) or by day (a sun-dial) |
| Shades in the dark | Corridors held by light-fearing shades; light braziers to drive them back |

**Familiar trials.** Twelve themes exist (`07y-trial-arenas.js`). Three are about light but drawn without it.
- **Rebuild with real light (recommended):**
  - Runic Light Alignment — a real, bouncing beam.
  - Lights-Out Labyrinth — true darkness: only you, your familiar and the wisps give light.
  - Beam Gauntlet — real sweeping cone lights.
- **New themes:**

  | Theme | How it plays |
  |---|---|
  | Kindle the Circle | Fire fairies: keep four braziers lit against gusts |
  | Moths to the Lantern | Lead glowing moths with your light |
  | The Prism Garden | Split a beam to strike three runes |
  | Eclipse | The light closes in; sun-shards push it back |
  | Lantern Watch | Stealth past watchers' lantern cones |
  | Shadow Duel by light | Braziers weaken the shadow copy |

- **Where they land:** plan B r163, plan C later.

## 16. Kris's round-156 notes, and what was done

**Picks:**
- ✓ fx_on, feast, frames, rig, s_crystals, s_wisp, wall_paint, spine_wait
- ✗ fx_part
- ? s_braziers, s_candles, s_lava, s_stairs, walls, village, title

| Note | Done |
|---|---|
| Light plan on (✓) | `ZFX156.on = true`: sources, wall faces, shadow map, wall torches, your light (320 px, 1.3) and shadow |
| "a weird flashlight effect through a pinhole where the walls meet" | Each merged wall block is grown 1.5 px when it becomes an occluder; corner-touching walls close |
| "when you go on top of the black block, your light goes out" | A light inside a block ignores that block (each edge carries its block's index) |
| "the chest didn't seem to have any height and light didn't move around it" | Chest tiles and solid pieces (`ZFX156.SOLID`: chest, pillar, column, statue, crate, barrel, cauldron, altar, pedestal, totem, throne, coffin, anvil, boulder, obelisk) occlude at their foot |
| "things like lava should provide a light source" | A ⅛ copy of each floor picture is kept before upload (`gpuTex` wrapper); lava-coloured cells (3 × 3 tiles) become lava lights, at most 12 |
| "things like the crystals should also provide light" | Crystal kind also matches icicle, ice, frost_ |
| "wisps are a great way to add light where its needed" | Up to 5 wisps a floor where floor is > 7 tiles from any light, 10 tiles apart, coloured by element |
| Feast ✓ | `ZFH156.on = true` |
| Village: no outside braziers, runes glow more or more street lamps; "a very large round of new painted images for light sources" | ZV156: no braziers, a lamp post every 3 tiles, the rune-stones' lights ×1.8 and 1.4× wider (still a prototype); 10 sheets of light sources asked |
| Walls: plan for 4, "more realistic painted images for walls"; wall_paint ✓ | 6 sheets of wall fronts asked (r157) |
| Title: birds flap, owl head only and not looking at you, fox looking around, fog and smoke moving like the falls, 6 movements, smaller | Animals ×0.85 (`ZT153.BSIZE`). The painted bird frames barely differ (alpha change frame to frame 2.5–37), so a clear wingbeat is asked. Three more movements per animal asked, from a resting pose looking away (sheets `sc_tl157_*`, 8 × 3). The fog and smoke flows are next round |
| Rig ✓: lag analysis, more positions | Section 18; positions next round |
| Frames ✓: cost and latency analysis; "the blob got cut off on the edges" | Section 17. The cut: atlas frames can reach past their box (`clover_slime/idle/q/0`: trimmed 103 px wide, box 78, offset −12); every tool now keeps the overhang (`frames_prep`, `frames_compare`, the rigs, the Spine pilot); the slime's start picture remade |
| Spine | Section 14 |

## 17. More frames for every character — cost, time, lag

**Cost.** $0.07 per second at 720p for `gemini-omni-1.2-flash`, from a third-party page (braindetox.kr, 2026-11-07). Google's own pricing page doesn't list Omni yet — *check before a big run*. Not financial advice.

| Batch | Clips | Video seconds | Cost |
|---|---|---|---|
| The pilot | 10 | 40 s | $2.80 |
| Everything (542 characters, 4,266 clips, one 4 s video each) | 4,266 | 17,064 s | ≈ $1,190; with retakes ×1.5 ≈ $1,800 |
| Heroes, companions, bosses (~60 × ~8 clips) | 480 | — | ≈ $135 |
| Monsters' idle and walk (~300 × 4) | 1,200 | — | ≈ $340 |

**Time.** Not published by Google. *Estimate:* 1–2 min a clip, so 480 clips take 8–16 h one at a time, 2–4 h four at a time. Kris to note his own timings.

**Lag and memory.**
- **Pilot output:** 24 frames for idles, 12–17 for walks, at 128 px tall.
- **Today:** 1.94 frames a clip on average; 8,289 frames averaging ~36,600 px² (~190 × 190), ≈ 1.2 GB as raw RGBA if all were resident (they load as needed).
- **At 12 frames a clip:** ≈ 7 GB — too much for a laptop.

**Plan:**
- 8 frames for idles and walks; 12–16 only for heroes and bosses.
- Store at display size (128 px).
- Load per realm.

That comes to about 2.5× today's picture memory (*estimate*), with the same draw cost: a frame is still one picture.

## 18. The rig's lag (estimates, to be measured with the benchmark when built)

- **Pictures:** a rigged character is 3 pictures instead of 1.
- **Processor:** about 1 µs each per frame, so 40 rigged characters (120 pictures) take about 0.1 ms of the 16.7 ms frame.
- **Graphics card:** 3 small quads in one batch — negligible.
- **Memory:** the parts are cut from the painted frame, about 3× that frame's pixels per rigged pose (the hero, ~110 × 110 px, comes to ~150 kB).

**Next round:**
- split the legs and arms;
- walk, attack (wind-up, strike), cast, block, hurt and cheer, from the painted frames.

## 19. For Kris to run

1. **The slime:** delete `sprites\frames_pilot\out\clover_slime_idle_gemini.mp4` and `clover_slime_walk_gemini.mp4`, then run `.\tools\sprites\frames_pilot.ps1 -Service gemini -Only clover_slime`. Note the time per clip.
2. **The benchmark:** open the game with `?bench=1` (laptop and PC) → Copy → paste.
3. **Paintings:** `.\tools\sprites\paint.ps1 -List r157` (20 sheets, 212 pictures).

## 20. Tests (Phaser 4 unless noted)

| Suite | Result |
|---|---|
| `test_round157` (new) | 8/8; Phaser 3 7/7 |
| `test_round156` (updated: the light plan and the feast hall now on) | 7/7; Phaser 3 6/6 |
| `test_round154` | 6/6 |
| `test_round153` | 9/9 |
| `test_round152` | 8/8 (re-run; the first run's browser crashed mid-build) |
| `test_round151` | 8/9 — "winded: 30 % more damage" fails the same way with all lighting switched off, so it isn't this round's; to look at next round |
| `test_round150` | 14/14 |
| `test_round149` | 11/11 |
| `test_round147` | 98/98 |
| `test_round147d` | 10/10 |
| `test_round146` | 18/18 |
| `audit_rules` | 11/11 |

**The Tome:** no change — nothing new to discover appears in the game; the Display tab is a setting.
