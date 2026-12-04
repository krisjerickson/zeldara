# 116 — Rounds 153–154: four fires, title take 3, the Keeper, the Glory room → the great hall

Rounds 153 and 154 cover Kris's round-152 notes, the fire notes on takes 1–7, the title notes and the round-153 Lab picks. The Lab is at version 232 and later, tabs "Round 153" and "Round 154". The looks deep dive is doc 117.

## Round 153

### The feast hall fire: four options (`src/js/27zzt-fire153.js`, `ZFIRE153`)

**Fixes common to every option:**
- **The "falling embers" are gone.** They were never the fire. They were the realm's falling autumn leaves: the `#ambient-layer` page overlay (06-scene-title-boot `_setAmbient`) showing through indoors. That layer is now hidden while the feast hall, a building or the Glory room is active (checked every 250 ms).
- **The orbs** drift 3 px over 4 s. They were 6 px over 1.8 s.
- **The camera** sits at zoom 1.2. It was 1.5.
- **Take 7's coals** stay in every option.

| Option | What it is |
|---|---|
| A | Take 3's painted-hall flames, cropped per brazier. Each frame is shifted so its flame centroid matches frame 1, which removes the lean of up to 16 px. The frames blend continuously, and the big frame f3 is capped at 0.4. |
| B | The six-frame painted loops, sunk 0.3 of their height into the bowls and 4 % shorter. They are always mid-blend: each fade takes 0.55–0.9 s, with holds of 0.05–0.25 s. |
| C | Take 1's drawn flames, reshaped. Each is a teardrop growing from a semicircle in the bowl, 0.85 of the bowl's width (bowl = 1.25 × the flame box). The glow is held to 1.5 × the bowl. The sway is half of take 1's. The embers rise only from the hearth's coal bed (748–772 × 300–550 on the painting). |
| D | A's flames with C's semicircle of light and the coal-bed embers. |

**Round 154: Kris ✓ C**, so `ZFIRE153.opt='C'` is now the hall's fire.

### The title, take 3 (`ZT153`, `tools/title/title153_frames.py`, `title153_mill.py`)
- **From round 146's film:** the falls, the lava, the aurora in the sky and lake, and the World Tree's motes.
- **New:**
  - the water round the isle ripples, with the lake's gems held still;
  - light runs along the roots;
  - the rune-stones pulse;
  - the painted fish leaps.
- **The windmill** was re-cut:
  - The hub was measured again at (1300, 164); the first cut was 10 px off.
  - The four blades are separate bands 89–91° apart.
  - The ground behind them is mirror-filled from just outside each blade. Wall fills from wall and trees from trees, with no smear.
  - The sails turn smoothly, once every 12 s.

### The Keeper (`ZK153`)
- On every floor above Hearthside, the strongest foe carries the floor's site key or the cabinet's key.
- It is guarded and labelled "⚜ The Keeper".
- Below 45 % health it flees, shouting "To me!".
- It drops the key when it falls.

### A wrong step wakes foes (`ZK153.WAKE`)
A wrong step wakes 1 / 2 / 2 sleeping foes.

### The Glory room
- **The door:** the library's back door to it stands in the back wall. The tall bookshelf that stood there is taken out.
- **The room:** the painted room with the tapestry of roundels and the pedestal.
- **The twin:** waits by the door on the first visit and says three lines inside.
- **Names:** island castles get their names on the tapestry (`ZGR153.nm`), for example "Thornwood Keep".

## Round 154 (Kris's round-153 picks)

| Pick | Kris's note | Built |
|---|---|---|
| fire_C ✓ | — | The hall's fire (above) |
| wake ✓ | — | Kept as built |
| keeper ? | "scales up per level" | Each floor deeper: health 1.6 + 0.25 per floor; hit +10 % per floor; size 1.18 + 0.04 per floor, up to 1.35; +1 guard every second floor, at most +2 (`ZK153.k(floor)`). Read as *per floor*; Kris can say if he meant his own level |
| glory ? | painted door; "a different and better name"; "the candelabras need to be off on the sides of the big open book instead of on the rug" | Candelabras moved to tiles (5,3) and (8,3), beside the lectern, with their lights (`16v-twin-library.js`). Then Kris (mid-round): "some sort of town hall instead of the back room of the library … propose with the updated name … plan out where it goes … and still plan for your twin to bring you there". That became **the great hall** proposal (below) |
| title ? | animals not moving; "the runes on the rune-stones … as well as the runes on the world tree"; "an exploding ember for the volcano" | See "Title, take 3b" below |

### Title, take 3b
- **Rune glow** (`tools/title/title154_glow.py` → `assets/title/t153/glow/`):
  - A cyan glow is made from the runes' own pixels inside 9 hand-measured boxes: the six rune-stones, two isle stones and the trunk rune.
  - It is drawn additively and breathes over 4 s.
- **The volcano** (`ZT153.ember`):
  - Every 7 s: a flash in its mouth (311, 37), found as the highest bright lava.
  - Then 28 embers arc up and fall back, cooling from yellow to red.
  - It is all worked out from the time alone, so every recording comes out the same.
- **The animals** (`ZT153.beasts`) wait on two things:
  - `title3_base`, the painting with only the three animals painted out, asked for in `r154`;
  - the `tl3_*` frames, asked for in `r153`.

  Once both are in:
  - only the three patches where the animals sat are laid over, feathered;
  - each animal stands still, then every 9–13 s plays one of its two movements, 8 frames forward and back, cross-faded.

### The great hall (proposal, not yet built)

**Names** — Kris picks one:
1. The Hall of Deeds (recommended)
2. The Moot Hall
3. The Saga Hall
4. The Hall of Renown
5. The Weaving Hall

**Places** — each a 6 × 5 tile plot:

| Place | Plot (dx, dy from the green) | Where |
|---|---|---|
| A (recommended) | (−27, −4) | The end of the west road, beside the library. The road already ends there, and the twin walks you along it |
| B | (2, −22) | Up the north road, past the Guild |
| C | (19, 13) | South-east, past the apothecary |

**What it reuses and needs:**
- **Inside:** the Glory room painting.
- **Outside:** two takes asked for (`vb_hall_a`, `vb_hall_b`).
- **The twin:** the first time back in the world after the first clear, the twin walks you to its door. This is the same invite as now, with a new destination.
- **The library:** when the hall is built, the library's back door goes and its bookshelf returns.

### The looks prototypes (`src/js/27zzu-looks154.js`, `ZLOOK`, off by default)
- grade
- hall
- torch
- alive

See doc 117.

### Phaser 4
- Four `setTintFill` calls now go through `ZENG.tintFill`.
- `gpuTex` empties a canvas only after two frames have drawn under v4 (see doc 117).

## Paintings asked
- `.\tools\sprites\paint.ps1 -List r153`: 5 sheets, 62 pictures. The title's hare, fox and owl (two movements, 8 frames each), the birds, and the library door.
- `.\tools\sprites\paint.ps1 -List r154`: 2 sheets, 3 pictures. `title3_base`, and the great hall's outside in two takes.
- The library door in r153 is not needed if the great hall is built. Leaving it unpainted is fine.

## Tests

| Suite | Phaser 3.60 | Phaser 4.2.1 |
|---|---|---|
| `test_round154` | 6/6 | 6/6 |
| `test_round153` | 9/9 | 9/9 |
| `test_round152` | 8/8 | 8/8 |
| `test_round151` | 9/9 | 9/9 (one earlier run 8/9: the winded-damage check is timing-flaky) |
| `test_round150` | 14/14 | 14/14 |
| `test_round149` | 11/11 | 11/11 |
| `test_round147` | 98/98 | 98/98 |
| `test_round147d` | 10/10 | |
| `test_round146` | 18/18 | 18/18 |
| `audit_rules` | 11/11 | |
