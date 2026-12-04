# 119 — Round 156: light sources, walls with height, little scenes, the 60-second title

Kris's request this round and his round-155 Lab notes. Lab tab "Round 156".

## The request

> "plan out how to create more visual effects from light sources, like these braziers and from glowing runes … moving light effects (things glowing, adding flames) as well as what it would look like visually, creating little scenes. Also look into how to make the walls a bit more 2.5D (have some height to them) so we can play with shadows"

## Kris's round-155 picks and notes

| Pick | Verdict | Note | Done this round |
|---|---|---|---|
| v4, g_verdict, hall, library, frames | ✓ | Stay on Phaser 4 | Kept |
| g_dungeon | ? | "we need light to follow the hero … way more light sources for the dungeons!!" | The light plan (below): your light, wall torches, every glow a light |
| g_feast | ✓ | "a bit dark … make it lighter … the orbs in godot … seem to be a light source" | ZFH156 (below) |
| look_hall | ? | "i like the lighting in the left better" (today) | Today's look kept as the base of ZFH156 |
| g_title / title | ? | "minimum 3 movements … a more randomized timer … a 60 second loop" | Title take 5 (below) and the third movements asked |
| g_village | ? | "need way more light sources now!" | ZV156 (below) |
| normals | ? | "i don't see a difference, both are too dark" | Dropped |
| rig | ? | "some weird choppiness … propose if i should get the basic plan" | The smooth rig and the Spine proposal |

## The light plan (`src/js/27zzw-fx156.js`, `ZFX156`)

Phaser 4 only. Off in the game (`ZFX156.on = false`) until Kris picks. Turned on, it builds per site and floor.

**Light-source kinds**, found from each floor's painted pieces, the pieces placed straight on the scene and its painted glows:

| Kind | Matches (id) | Colour | Radius | Behaviour |
|---|---|---|---|---|
| fire | brazier, torch, campfire, hearth, soulfire, forge | `#ffa64d` | 150 | Fast uneven flicker (noise), 3 flame tongues, sparks |
| candle | candle, candelabra | `#ffd08a` | 80 | Small, steady |
| rune | rune, obelisk, glyph, circle, waystone, puzzle stones, keys | `#6fe3f5` | 110 | Slow breath; wakes within 3.2 tiles (brighter, wider, ring pulse, spark burst) |
| crystal | crystal, shard, gem | `#a8e0ff` | 120 | Slow pulse, glints |
| lava | lava, magma, ember | `#ff7a30` | 190 | Wide, rolling, heat sparks |
| glow | mushroom, glow, lantern, lamp, orb, wisp | `#c8ffb0` | 90 | Soft breath |

A puzzle piece's id carries its site's name (`pz_rune_mage_hearthfire`), so only the part after `pz_` is matched.

**Techniques**
- **Self-glow:** the bright, saturated pixels of the piece's own painting, blurred into a halo that breathes with the light.
- **Wall torches:** on walls 3+ tiles long, at most one per 8 tiles, 14 per floor; crystals instead in water and ice sites.
- **Your light:** 300 px, warm, follows you. **Your shadow:** soft, away from the nearest strong light.
- **Wisps:** `ZFX156.wisp(scene, x, y, R, col)` — an orbiting light; its shadows swing with it.
- **The light map:** a half-screen canvas, `rgba(6,8,14,0.6)` everywhere; each light cuts a radial gradient clipped to its visibility polygon (raycast against the wall faces' edges); unchanging lights cached; a Blur filter softens it. It replaces the old darkness picture.

**Walls with height:** every wall tile with floor below gets a front face 0.55 tile high in the realm's wall stone (courses, lit from the top, darker at the foot), an ambient-occlusion strip on the floor and side shadows. The faces are also the light map's occluders.

**Cost:** the game's own work per frame in the cloud browser — today 2.0 ms, faces 1.5, + lights 5.7, + shadows 8.8 (of 16.7 ms at 60 fps). The graphics card's share could not be measured there. The light map is canvas work on the processor, at half size, with still lights cached. Your light dims beside a fire or lava (up to 55 %) so you are not washed white.

**Other fixes**
- `render.maxLights: 16` in `20-game-config.js` (Phaser's default is the 10 nearest the camera).
- Turning `ZFX156.on` off clears the floor and brings the old darkness back; a cleared floor rebuilds when it is turned on again.
- `ZOL._front` (`10o-outline.js`) skips the room's darkness picture (`dngdark*`) on Phaser 4, so the outline ring no longer shows whole just because the darkness overlay sits above you.

**The six little scenes** (`/tmp/claude-0/fxrec.py`, recorded with `game.step` at 30 fps, off vs on):

| Scene | Site |
|---|---|
| Braziers and a waking rune | mage_hearthfire |
| Crystals | s2_b_crystal_grotto |
| Lava | s4_dungeon |
| Candles | mage_frostbitten_crown |
| Wall torches | s4_tower |
| A wisp | s1_dungeon |

**Next, by pick:** switch on everywhere or in part; painted wall fronts per realm (6 sheets) or taller walls.

## The feast hall (`src/js/27zzx-r156.js`, `ZFH156`, off)
Today's look, brightness ×1.1 (ColorMatrix), a halo of the orbs' own bright pixels shining OUT of them (blurred, with the orbs' own shape cut out so the gods' faces stay crisp) breathing over 4 s, a warm pool of light on the floor (330 px) and a soft aura.

## The village at night (`ZV156`, off)
On top of round 155's dusk: a lantern at every door, the windows lit (two per building 4+ tiles wide), lamp posts (`vp_lamppost`) every 5 tiles along the line from the green to each door, 8 braziers round the green (9.5 tiles out, clear of the rune circle) with flames and sparks; no posts within 10 tiles of the centre. Every one a flickering glow with a pool of light on the ground — drawn, not Phaser lights, because a camera shows at most 16 Phaser lights and the dusk's own lamps and rune-stones need theirs (adding real ones made the village darker).

## The title, take 5 (`ZT156`)
- One 60 s timetable drawn by a fixed seed (156), so recordings repeat.
- Each animal: movements 3.5–9.5 s apart (plus the quiet across the loop's end), 1.6–2.8 s long, one of a/b/c never twice running, sometimes holding 0.4–1.2 s at the far end; eased. Hare 7, fox 6, owl 6 movements a loop.
- The volcano 6 bursts, the fish 5 leaps, 3 bird flocks (9–13 s each, different heights, every other one flying left).
- The third movement: painted sheets asked (`sc_tl156_<animal>`, 4 × 2). `tools/title/title155_beasts.py` now cuts them (scaled to the resting frame's body height, feet aligned) and marks `"c": true` in `beasts.json`. Until then the third is a "glance" (half of movement a, held).
- Hooks in `27zzs-r153.js`: `ZT153.pose`, `ZT153.burst`, `ZT153.leap`, `ZT153.birds`.
- Still off in the game (`ZT153.on = false`).

## The rig (`tools/rig156/rig_smooth.py`)
- **Cause of the choppiness:** round 155 moved the ~60 px figure in whole pixels, then showed it ×4.
- **Fix:** work at ×8 with float affine transforms, show at ×4.
- **Measured** (spread of the frame-to-frame change over 2 s): today 3.87 (the two-frame swap), round 155 1.49, round 156 0.04.

## Spine (not financial advice)
From Esoteric Software's purchase page (December 2026): Essential $69 (from $99), Professional $379 (from $449), upgrade for the difference; the licence covers shipping the runtimes; Essential has no meshes, weights or IK; companies over $500,000 a year need Enterprise. **Recommendation:** wait — our rig now does what Essential would; buy Professional when bending (meshes) is wanted.

## More frames
Kris's 10 Gemini Omni Flash videos were cut into loops and compared with today's frames (Lab card). The clover slime was eaten by the green key; the tools now pick a key colour per character (all magenta). Re-run: delete its two mp4s, then `.\tools\sprites\frames_pilot.ps1 -Service gemini -Only clover_slime`.

## Normal maps
Dropped (no visible difference).

## Paintings asked
`r156`: 3 sheets, 24 pictures — the hare scratching, the fox yawning, the owl fluffing up.

## Tests (Phaser 4 unless noted)

| Suite | Result |
|---|---|
| `test_round156` (new) | 7/7; Phaser 3 6/6 |
| `test_round154` | 6/6 |
| `test_round153` | 9/9 |
| `test_round152` | 8/8 |
| `test_round151` | 9/9 |
| `test_round150` | 14/14 |
| `test_round149` | 11/11 |
| `test_round147` | 98/98 |
| `test_round147d` | 10/10 |
| `test_round146` | 18/18 |
| `audit_rules` | 11/11 |

Recordings: the frame-rate watch is switched off in the recorders (the cloud browser draws in software, and the watch turned the village's grade and bloom off mid-recording).

## The Tome
No change: nothing new appears in the game this round (every new look is off until picked).
