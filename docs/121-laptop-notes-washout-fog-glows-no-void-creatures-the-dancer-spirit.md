# 121 — Round 158: Kris's laptop notes (washed out, fog glows, the void creatures, the dancer as a spirit)

Kris ran `?bench=1` on his laptop and played. Lab: the "Rounds 157–158" tab, top box.

## The benchmark

```
Light benchmark — Phaser 4, 1536×791 @2x, ANGLE (Intel, Intel(R) Iris(R) Xe Graphics (0x0000A7A0) Direct3D11 vs_5_0 ps_5_0, D3D11)
Village by day: 53 fps (95 % of frames under 17.8 ms)
Village at night: 45 fps (95 % of frames under 18.8 ms)
A site (s1 dungeon): 50 fps (95 % of frames under 20.5 ms)
```

**Reading:**
- **Pixels.** The game uses `Scale.RESIZE` with no resolution multiplier. Phaser draws at the window's CSS size (1536 × 791 = 1.2 Mpx), not at the 2× screen's 4.9 Mpx. (Doc 120 §9 item 5 — "resolution multiplies the cost" — does not apply to this game as configured. The price is a softer picture on 2× screens.)
- **Frame times.** With 95 % of frames at or near the 60 Hz refresh (16.7 ms), the low averages come from occasional long frames (hitches), not a steady load.
- **Why the hitches.** The old benchmark measured only 3 s after each switch, while the village was still building. At night every visible building's window glow was made in one frame.

**Changes:**
- Window glows: at most one new one a frame. Their wide blur is done at a quarter size (16× fewer pixels).
- `ZBENCH157.SETTLE = 8000` ms.
- The report adds the median, the 99th percentile and the count of hitches (> 34 ms).
- Kris to re-run.

## "You are also a little overlight and washed out"

| Change | Detail |
|---|---|
| You are drawn unlit | `ZQF157.HERO_UNLIT`: the hero's container `pCont` is flagged `_zlNoLight`; `ZLOOK.litAll` now skips flagged objects. Your light lights the room, not you |
| A softer light you carry | `ZFX156.HERO.i` 1.0 (was 1.3) |
| Lower auto-exposure | `ZQF157.EXPO.target` 52 (was 58) |

## "a weird worm that pops up outside of the walls … remove all of the things that pop-up outside of where you can walk"

- `ZVOID.CREATURES = false` (`07zy2-site-void.js`).
- No creature rises or crosses in a site's empty space any more: rock worm, mole, beetle, gargoyles, magma serpent, tentacle, whale fin, bat swarm, storm eel.
- Shooting stars stay (starry voids), and the storm keeps its lightning flash, without the eel.

## "objects that seem to provide light seem to become visible before you've cleared the fog of war … OK to have these add lighting, but we shouldn't see them until you reveal them"

- `ZFX156.fog`, run each tick.
- These stay hidden until any tile in the 3 × 3 round the source is explored (`_dngFogExplored`):
  - a source's glow, halo, flame tongues and sparks;
  - a wall torch's own picture (`L.img`);
  - a wisp's core.
- The Phaser light itself stays on.
- Once seen, a fixed source stays shown; wisps are checked each frame because they move.

## "i also don't like the live woman being shackled, it should be a spirit, and it should be moving a bit. we may need sprite images for this"

- **Which picture:** the Sunken Courtyard's "wake" puzzle piece `pz_wake_sunken_courtyard`.
- **Now** (`27zzz-r158.js`, `ZR158`):
  - Her picture is recoloured once into a spirit's: brightness kept, colour mapped to pale rune-blue, alpha 0.9.
  - She is drawn unlit, with an additive glow copy breathing (0.4–0.6).
  - She bobs 3 px over 2.4 s and sways ±1.2° over 3.1 s.
  - The stone post is recoloured with her until her painted frames come.
- **Asked:** `sc_pz158_dancer` — 8 frames bound (small movements, chained to the post), 4 frames freed (rising as the chain breaks). Paint list `r158`.

## Lighting for every other scene — the plan (Kris: "lets plan to build lighting for all of these")

| Round | Scene | Plan |
|---|---|---|
| r159 | Interiors (BuildingScene, 213 painted rooms) | The painting's own light is the base (ambient near white). Painted hearths, candles and forges are found by self-glow and get real flickering lights. Window daylight by day; dimmer, bluer windows and stronger fires at night. ≤ 8 lights a room, no shadow map, no new paint (plan C: ~12 rooms "unlit") |
| r159 | The Hall of Deeds (GloryRoomScene) | Braziers light in a ring as you enter; earned roundels glow; a cone light on the pedestal and the dragon cup |
| r160 | Islands (IslandScene) | A light per island theme; camp torches and campfires; the lighthouse cone; sea sparkle; monsters rim-lit in shadow |
| r160 | The sky port (SkyScene) | Night sky; airship lanterns; shots and spells as small moving glows (PointLight objects, cheap); explosion flashes; glowing eyes |
| r161 | The five volcano games | Maze: lava light from below. Bullet hell: moving fireball lights. Puzzle: channels glow as they open. Escape: the rising lava's light climbing the walls. Boss rush: arena braziers, the boss's light, red telegraphs |

All at the Medium budget (≤ 12 real lights; many small ones as cheap glows), held to the brightness targets, with Display / Low respected.

## Decisions to make: what takes light (Kris: "prepare for these decisions")

| Layer | Options | Recommended |
|---|---|---|
| World pictures | — | Lit (decided) |
| You | — | Unlit (r158) |
| Monsters, villagers | A lit · B unlit · C lit + a rim in the dark | C |
| Particles | — | Fire/magic self-lit; dust, snow, leaves, rain dimmed by the darkness |
| Glows, halos | — | Self-lit, hidden in fog until seen, softer by day |
| Shots, spells | — | Self-lit + a small moving light |
| Chests, pick-ups, drops | — | Lit + a sparkle in the dark |
| Floating words and numbers | — | Never lit, above the darkness |
| Labels, prompts, health bars | — | Never lit, above the darkness |
| HUD, menus, little map | — | Never lit |
| Weather | — | Dimmed with the night |
| Soft shadows under things | — | Kept; fade inside dark areas |

Lab picks `r158-l_*`.

## Tests

| Suite | Result |
|---|---|
| `test_round158` (new) | 5/5; Phaser 3 3/3 |
| `test_round157` | 8/8 |
| `test_round156` | 7/7 |
| `test_round153` | 9/9 |
| `test_round152` | 8/8 |

The Tome: no change.

## More frames — the plan Kris picked: the heroes, companions and bosses

Counted from `assets/atlas/index.json`. One 4 s video per clip at $0.07 a second (third-party figure for `gemini-omni-1.2-flash` at 720p, *to confirm*) = $0.28 a clip. Not financial advice.

| Who | Characters | Clips | Cost | Frames kept |
|---|---|---|---|---|
| The heroes — every clip, every facing | 2 | 128 | $36 | 12 |
| Bosses and phase forms (`boss_*`, `bf_*`) — idle, move, signature attack | 44 | 234 | $66 | 8, at ≤ 200 px |
| Fairies (float, cast, talk) and familiars (float, cast, ko, ranged) | 24 | 76 | $21 | 8 |
| The heroes on their mounts (`ride_*`) | 22 | 66 | $18 | 8 |
| **Total** | 92 | **504** | **≈ $141** (+10 % retakes ≈ $155) | |

- **The original estimate.** It said "~60 characters × ~8 clips ≈ 480 clips, $135". The count from the atlas is 92 characters and 504 clips.
- **Bosses' second attacks.** +44 clips, about $12, later.
- **Retakes.** The pilot needed 1 retake in 10.

**Memory** (raw RGBA, *estimate*):
- **These groups:** today ~60 MB, about 200 MB after.
- **What is actually loaded at once:** one hero about 40 MB, one boss in its fight about 8 MB, a fairy or mount about 3 MB.
- **Drawing cost:** unchanged, since each frame is still one picture.

**Time:** not published by Google. *Estimate:* 1–2 min a clip, so 8–17 h one at a time, or 2–4 h four at a time, on Kris's PC with his key.

**Rounds:**
- **r159:**
  - batch start pictures (each clip's own painted frame on its own key colour);
  - a PC runner: 4 at a time, resume, retry, a time and cost log;
  - the batch cutter;
  - the game reading the motion frames behind a switch (falling back to today's);
  - then Kris runs the heroes (128 clips, ~$36).
- **r160:** review the heroes (Lab side by side, in game) and fix; then the bosses (~$66).
- **r161:** the fairies, familiars and mounts (~$39).
