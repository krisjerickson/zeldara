# 123 — Round 160: the village lit, the Green glows, the title take 7

Kris's Lab notes on round 159, his benchmark, and the round-159 paintings (village lanterns, torches, the lighthouse, the shades, one bird).

Lab: the "Rounds 157–160" tab, top.

## Your notes, done

| Note | Done |
|---|---|
| village ?: "pulsing is still too much" | **The lights barely breathe:** 5 % deep (was 14 % in round 159, 50 % before). Each light is on its own slow rhythm and runs on the game's clock (`ZL159.flick` had counted frames). |
| village ?: "video also seems to be sped up, make sure it's game speed, and zoom of a typical game" | **Recordings at game speed:** two 1/60 s steps for every 1/30 s video frame (`/tmp` recorder `r160rec.py`). They use the game's own zoom (1.4), with the camera following you. |
| village ?: "the entire tree should also glow, as well as the runes around the edge of the tree" | **`ZV160.green`:** the Runestone Green's own bright teal (the tree, its roots, the rune ring) is cut from its painting and blurred. At night it is laid on the ground at its place: under the walkers, breathing once every 7 s. The night veil is cut away over it. |
| village ?: "we also need more street lanterns" | **`ZV160.place`, from the picks.** A lantern by every door (lanterns 2, 3, 5, 6, 7), a lamp post at every fourth house (posts 1–7) and eight posts round the Green. Each throws a warm pool through the dark. Not the paper lantern; the moth-winged fairy lantern is kept for fairy places. |
| vl_moon ✗: "always have moonlight at a good balanced amount" | **Dropped:** the moonlight stays the same every night. |
| size ?: "budget can be up to 2.5 GB"; 720p AV1 ✓ | **Budget 2.5 GB** in `size_budget.py`. Cut-scenes at 720p AV1/VP9. Estimate unchanged, about 1.06 GB. |
| title ?: "the birds go too fast across the screen, and don't flap their wings enough" | **The new bird** has a clear down-stroke. It is cut by `title155_beasts.py` → `bird1.webp`, keeping only the bird's largest piece. It flies as a flock of five, each bird out of step, bobbing with its wingbeat, crossing in 19–26 s (was 9–13). |
| title ?: "in-between pose … make that the default" | **Asked** (`r160`). The cutter makes a `g` row, and `ZT160.pose` rests on `g1` as soon as it is in, fading into every movement and back. |
| title ?: "fog is still not moving" | **Moving fog (`ZT160.fog`):** two layers of soft cloud scroll left at 11 and 6.5 px/s, masked to an oval in the lower right. The round-159 banks are retired. |
| title ?: "leaves falling from the tree of life" | **`ZT160.leaves`:** 16 glowing teal leaves fall from the canopy, swaying and fading. |
| title ?: "a hill that looks like it has a moving aurora effect" | **The top-right mountains held still.** The moving sky frames (round 146, box 0) bent the mountains under them. `tools/title/title160_hills.py` cuts the mountains and hilltops of the top right from the painting. It follows the skyline by the black outline and leaves the waterfall alone. The cut is laid over the moving frames, so only the sky moves. |

## The benchmark

The pasted result is in round 157's wording ("95 % of frames under …"). Round 158 changed the report to give half-frames, 99 % and hitches, and fixed what it measures. So it came from an older copy of the game: the browser cache, or a deployment not yet updated.

**Fix:** the report now starts with **"Build: round 160+"**.

**To do:** Ctrl+F5, then `?bench=1` again.

## The lighthouse and the river lights (Kris ✓ d_beam, lighthouse, vl_harbour)

**`ZLH160` places:**
- **The lighthouse** (take A) on the land tile nearest the village that touches the sea.
- **Its beam:** a soft cone sweeping once every 14 s at night, plus a glow at its head.
- **River posts:** up to eight, at least 9 tiles apart, on river banks 14–70 tiles from the Green.

The lighthouse painting family is no longer review-only. All the light families load after the start (`ZScn.LATER`): `light157`, `light159`, `wall157`.

## Picks waiting

The round-159 paintings are in the Lab, numbered:
- village lanterns (8);
- torches and fires (8);
- the lighthouse and river posts (8);
- the shades (8).

## Paintings asked (r160)

6 sheets, 56 pictures:
- each title animal's in-between pose and a tiny idle (3);
- the brazier slits (four slit walls, plaque, basin, bucket, doused brazier);
- the Lampwight (idle, dart, flee aglow);
- the night watchman (walk 8, calling the hour 4).

## Kept (nothing dropped)

| Item | Round |
|---|---|
| The brazier slits, the Lampwight and the watchman (paint asked) | r161 |
| The shades in the shade-trap sites | r161 |
| The frames batch (heroes) | r161 |
| Familiars' light; sun- and moon-position shadows | r161 |
| Picked puzzles, trials and drama | r161–r163 |
| The layer decisions | r161–r163 |
| Lighting for interiors and the Hall of Deeds | r161–r163 |
| Phaser 4 follow-ups | r161 |

## Tests

| Test | Result |
|---|---|
| `test_round160` (new) | see the Lab |
| `test_round159` | updated (the light families now load later) |

**The Tome:** no change.
