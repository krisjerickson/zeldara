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

## Tests

| Suite | Result |
|---|---|
| `test_round158` (new) | 5/5; Phaser 3 3/3 |
| `test_round157` | 8/8 |
| `test_round156` | 7/7 |
| `test_round153` | 9/9 |
| `test_round152` | 8/8 |

The Tome: no change.
