# 118 — Round 155: Phaser 4 by default, Godot side by side, the Hall of Deeds, the title's animals

Kris's round-154 picks, his answers to the four questions at the start of the round, and his notes. Lab tab "Round 155".

## Kris's picks and answers

**Lab picks**

| Pick | Note | Built |
|---|---|---|
| look_v4 ✓ | — | Phaser 4 is the default (below) |
| look_world ✓, look_light ✓ | — | A colour grade per realm, on |
| look_torch ✓ | "quite a bit darker on the right, but overall looks better" | On; the room a little lighter (ambient `0x4c566a`, was `0x3a4252`); your light 300 px (was 260) |
| look_alive ✓ | "make sure this doesn't add a bunch of lag" | On, with a frame-rate watch (below) |
| look_hall ? | "hard to tell as the right side is so much darker" | The ambient raised (`0x8a7a70`); a fairer still pair in the Lab; still off in the game |
| look_normals ? | "let's try this too in the lab" | A Phaser 4 still pair, without and with a normal map |
| look_godot ? | "steam release is the goal, i installed the winget - let's just build a few comparison scenes to start, not a full build" | Four Godot scenes, side by side with Phaser 4 |
| look_spine ? | "if we can do this with spine essential, then lets try it!" | Our own rig first (Kris's answer to the question) |
| look_frames ✓ | — | The API pilot tools (Gemini Omni Flash and Ludo) |
| name_1 ✓ | — | The Hall of Deeds |
| place_A ✓ | — | The Hall of Deeds at the end of the west road |
| keeper ✓ | — | Kept as built |
| library ? | "now we are going to have a separate hall … not a doorway in the back of the library" | The door is gone |
| title ? | "at the end of the 12 second loop, things pulse in a weird way … different loop timers … the runes not glow too much … the animals are still not moving" | Take 4 (below) |

**Answers to the questions**
- **Godot:** download it in the cloud (a one-time exception to the no-web-downloads rule).
- **Scenes:** all four — the feast hall, dungeon torchlight, the village at dusk, the title.
- **Spine:** our own cut-out rig first.
- **More frames:** "let's only do these for ones that have an api", naming Ludo.ai and Google's Gemini Omni Flash.

## Phaser 4 is the default

- **Builds:**
  - `build.mjs` now defaults to `--engine=4` (Phaser 4.2.1 from jsDelivr).
  - Any page still takes `?engine=3` for Phaser 3.60.
  - The tests' harness defaults to `ZELDARA_ENGINE=4`.

**Fixes made for Phaser 4:**

| Problem | Fix |
|---|---|
| Painted scenery vanished outdoors (rocks, crystals, bushes; up to 18 average difference per pixel in Cragland) | Phaser 4's `setTextureFilter` re-uploads a texture from its source canvas, and `gpuTex` empties canvases once uploaded (round 44). `ZENG.fixFilter` (`00a-engine.js`, hooked in `20-game-config.js`) sets the filter with `texParameteri` alone, as Phaser 3 did |
| Pictures not uploaded yet when their canvas was emptied | Round 154's two-frame delay in `gpuTex`, kept |
| `setTintFill` removed in Phaser 4 | All calls go through `ZENG.tintFill`: `10o-outline`, `15-scene-sky`, `16i-grimnir-pulse`, `27z3-r140` |
| The outline ring behind objects | **Known difference:** on Phaser 4 the ring shows whole while something stands in front. Neither a `BitmapMask` nor the Mask filter drew anything for the render-texture mask. Each draw is now rendered at once (`ZOL._d` / `ZOL._e`, because Phaser 4 buffers render-texture draws). Still to finish |

- **The sweep, Phaser 3 vs 4** (average difference per pixel, 0–255):

  | Scene | Difference |
  |---|---|
  | title | 3.3 |
  | village | 4.3 |
  | tavern | 0.5 |
  | feast hall | 4.7 |
  | Cragland | 18 (the realm grade; expected) |
  | dungeon | 1.6 |
  | tower | 1.3 |
  | bonus site | 1.5 |
  | mage tower | 0.9 |
  | Glory room | 5.7 |
  | sky port | 2.2 |

- **The frame-rate watch** (`ZLOOK.watch`):
  - Below 45 fps for 4 s, the life layer turns off.
  - Below 38 fps, the lights and bloom turn off too.
  - `?fps=1` shows the frame rate and the engine in a corner.
  - **Kris to check on his PC.** The cloud browser renders in software, so it cannot measure his GPU.

## The looks (`27zzu-looks154.js`, `ZLOOK.on = true`)

- **Realm grades:** `ZLOOK.REALM`, eased over 2 s.

  | Realm | Contrast | Saturation | R | G | B |
  |---|---|---|---|---|---|
  | Gildenmark | +0.09 | +0.12 | 1.04 | 1.01 | 0.95 |
  | Fernheim | +0.07 | +0.06 | 0.96 | 1.03 | 1.02 |
  | Cragland | +0.11 | +0.04 | 0.97 | 0.99 | 1.05 |
  | Cinderheim | +0.12 | +0.10 | 1.07 | 0.98 | 0.90 |
  | Asgard | +0.06 | +0.08 | 1.04 | 1.03 | 0.97 |

- **Lighting for late arrivals:** objects that appear later (new monsters, drops) take the light every second (`ZLOOK.relit`).
- **Prototypes, off in the game:**
  - `ZLOOK.dusk` — the village at dusk, for the Godot comparison.
  - `ZLOOK.normal` — a normal map under a painted room. `room_feast_hall_lit_n.webp` is made from the painting's light and dark.

## The Godot comparison (`tools/godot155/`)

- **Engine:** Godot 4.7.2, the official Linux build. Checksum matched the release's SHA512 (`9aa00f7a…`). It runs under Xvfb with the Compatibility renderer, the same one a Godot web build uses.
- **The project:** `tools/godot155/zeldara_godot/`.
  - `project.godot`, `main.tscn`.
  - `scripts/` — `util.gd`, `main.gd`, `feast.gd`, `dungeon.gd`, `village.gd`, `title.gd`.
  - `shaders/` — water, aurora, flow.
  - `art/` — 46 files, made by `tools/godot155/prep_art.py` from the game's own pictures, plus `tools/godot155/export/` (the village and dungeon as the game draws them, with their lamps and walls).
  - On the PC: open it in Godot, press F5, use keys 1–4.

**The four scenes**

| Scene | What it shows |
|---|---|
| Feast | A normal map guessed from the painting; 14 brazier lights (10 casting shadows) and 3 along the hearth; pillar occluders; particle flames on a glowing bowl; embers; the orbs; both heroes walking up the hall with shadows |
| Dungeon | The game's render of the floor; 188 wall tiles merged into occluders; an AStarGrid2D walk; a torch with PCF5 shadows; dust |
| Village | Dusk modulate; 25 of the game's lamps and glows as lights; a moon DirectionalLight2D with building occluders; fireflies; the heroes walking to the Hall of Deeds |
| Title | Lake, aurora, falls and lava as shaders over the painting's own pixels, with masks (the lake's gems excluded); runes; the windmill; volcano bursts every 8 s; the animals from the t155 strips; birds; fish; fireflies |

- **Software render cost** (estimate, not GPU numbers): about 136 ms per frame for the feast hall in the cloud.
- **The Phaser 4 counterparts** were recorded with `game.step` at 30 fps. Videos are side by side: Phaser 4 on the left, Godot on the right, at 1920×540.

**What the comparison shows**
- Both engines light the paintings.
- Godot's own extra is cast shadows from walls and pillars.
- On the web, Godot has these limits:
  - WebGL 2 only;
  - no C# web export;
  - Safari issues;
  - limited web audio.
- A port is a rewrite: *very rough estimate, 6–12 months of rounds*.

**Recommendation:** stay on Phaser 4. Ship Steam as a desktop wrapper of the web build (Electron or Tauri). Keep the Godot scenes as a yardstick.

## The Hall of Deeds (`27zzv-hall155.js`, `ZHALL155`)
- **Place and size:** a building `{dx:-27, dy:-4, w:6, h:5, type:'hall'}` in `05-worldgen.js` and `07l-village-runic.js`, with the label "Hall of Deeds".
- **Painting:** the outside is `vb_hall_a` (`ZHALL155.TAKE`).
- **Entering and leaving:**
  - Tab at its door launches the Glory room straight away.
  - Walking out wakes the world at the hall's door (`ZHALL155.leave`).
- **The twin's walk:** the first time back near the village after the first clear (`ps.gloryInvite && !ps.gloryShown`):
  - the twin appears beside you with the line about the tapestry;
  - walks the west road to the door, waiting while you are more than 7 tiles behind;
  - waits there and says "In here — [Tab] at the door.";
  - leaves once you go in.
- **The library:** its back door is off (`ZGR153.LIBDOOR = false`), so the bookshelf is back.
- **The Tome:** a place entry "The Hall of Deeds".

## The title, take 4
- **Each part on its own pace:**
  - The 16 strip boxes run at 2, 2.4, 3 or 4 s for their 20 frames (`ZT153.RATE`), each offset.
  - The fish leaps every 12 s, the volcano bursts every 8 s, the runes breathe over 6 s and the birds cross every 24 s.
  - The hare, fox and owl move every 8, 12 and 12 s.
  - Everything divides 24 s, so the whole comes round again only after 24 s.
- **Runes:** cut to about half brightness (alpha 0.15 ± 0.09).
- **The animals** (`tools/title/title155_beasts.py` → `assets/title/t155/`):
  - Cut straight from the painted sheets' 4 × 4 grids, keeping the painter's sizes (the intake's per-item trim lost them).
  - The painter's drift is taken out with a shift of up to 12 px per frame.
  - The cyan/magenta outline fringe is removed, and the colours are dimmed and cooled a little (×0.84 / 0.86 / 0.9) to sit in the night painting.
  - Resting frames: hare b1, fox a8, owl a1.
  - Each movement plays ping-pong over 2 s, cross-faded, over the patch of `title3_base`.
  - The birds' 12-frame flight loop comes from the same tool.
- **Still off** (`ZT153.on = false`) until Kris ✓.

## Motion pilots
- **Cut-out rig** (`tools/rig155/rig_pilot.py`):
  - The hero's and twin's standing paintings are cut into head, body and legs, feathered.
  - Breathing over 3.2 s (the body +1.8 %, the head following 0.5 rad later), a head tilt of ±1.6° over 4.1 s, and a weight shift over 5.3 s.
  - The video compares this with today's two idle frames.
- **More frames:** to run on the PC with Kris's keys.
  1. `tools/sprites/frames_prep.py` makes the start pictures for 5 characters.
  2. `tools/sprites/frames_pilot.ps1 -Service gemini|ludo` sends them:
     - Gemini: `gemini-omni-1.2-flash` through the Interactions API, 4 s, 720p.
     - Ludo: `POST /sprites/animate`, 16 frames, 256 px.
  3. `tools/sprites/frames_from_video.py` keys out the background, finds the smoothest loop and cuts 12 frames onto one box.

## Paintings
- **In this round:** sc_tl153_hare / fox / owl / birds, sc_glory_door153, sc_title3_base and sc_hall154.
- **How they were cut:** the PC's intake timed out on the cloud's 45 s call limit. The items were staged and packed in the cloud (only the interior, title and village families). The guard held: nothing was dropped and 64 items were added.
- **Asked for:** nothing new this round.

## Tests (Phaser 4 unless noted)

| Suite | Result |
|---|---|
| `test_round154` | 6/6 |
| `test_round153` | 9/9 (now checks the hall instead of the library door) |
| `test_round152` | 8/8 |
| `test_round151` | 9/9 |
| `test_round150` | 14/14 |
| `test_round149` | 11/11 |
| `test_round147` | 98/98 |
| `test_round147d` | 10/10 |
| `test_round146` | 18/18 |
| `audit_rules` | 11/11 |
