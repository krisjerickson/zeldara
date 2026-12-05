# 125 — Round 162: the watchman on his round, lamps by district, game-speed recordings, and the title as video

Kris's notes on round 161, plus his ask: "let's make sure to remake all of the title screen sprites as gemini videos instead".

Lab: the new **"Round 162"** tab (its own tab, first in the row).

## Your notes, done

| Note | Done |
|---|---|
| green: "the night watchman is terrible. this needs to be a person sprite, not a spirit" | **Watchman Corr** (`ZW162`): the village guard's painted walk (`vf_guard`), with a lantern glow and a light pool at his feet. The spirit (`ZW161`) is off. |
| green: "walk slowly … go throughout the village during the night, like its doing a route" | **A round past every door:** 14 stops at the door fronts, sorted by angle round the Green, joined by paths found along the streets (breadth-first over walkable tiles, never through buildings): 203 cells (it keeps out of the 3 rows behind each building where the roof hides him, when the street allows), about 4 min a lap at 26 px/s. He stops at each door; every third stop he calls the hour. Out once the night is deep (night > 0.3), gone by day. He keeps time by the game clock (`ws.time.now`). |
| green: "this lab still shows things at like 4x speed" | **Found and fixed.** The recorder stepped the game by hand, but `game.loop.delta` stayed at its last real value and `Date.now` / `performance.now` kept real time between frames, so breaths and walks ran 3–4× fast. The recorder now runs a virtual clock: `performance.now` and `Date.now` overridden, 2 steps of 16.667 ms per frame at 30 fps, `game.loop.delta = 16.667`, game zoom 1.4, camera following. Every Lab video from this round is at game speed. |
| green: "the middle part of the tree seems to still get lighter than the rest" | **The glow is weighed against the painting** (`ZV160.greenTex`, texture `g162_green`): glow alpha = 230 × (1.18 − L/215), clamped 20–200, where L is the painting's brightness. Bright middle → less glow; dark roots and rune ring → more. The veil cut is 0.6. |
| green: "laterns and village lighting seems to be placed randomly. create thesis …" | **Lamps by district** (`ZD162`), below. |
| village: "now the pulsing of light seems to almost be gone. let's go somewhere in between" | **Halfway:** world lights 4 % (`ZL159.DEPTH` 0.04; was 6 → 3); runestones 0.86 ± 0.10 (was ±15 → ±5); lanterns ±3.5 %; the Green ±10 % at 0.55 rad/s (about 11 s); windows ±5 %. |
| title: "make them like we're starting to make the heros and monsters with little videos" + "remake all of the title screen sprites as gemini videos" | **Ready to run:** 13 Gemini clips (below). The title already plays clips, crossfading from the painted rest and back. |
| title: the Returning Player button's text is smaller | **Blank painted buttons** (`btn_02_blank`, `btn_02_blank_long`, asked this round). The game writes the words: Cinzel 900 at a fifth of the button height, gold gradient, dark stroke. The returning button is longer, the same height. The old buttons stay until the painting comes. |
| title: "the zola and zoldor title image to slightly pulse and glow" | **The logo breathes:** scale 1 ± 0.008 over 5 s, its glow 0.32 ± 0.14 with it, and a soft light sweep across the letters every 9 s (`ZT162.logoK`, `logoGlowA`, `logo`). |

## The lamps by district — the thesis

What a village lights, and with what, follows who paid for it and what they had to hand. The door lantern stands just to the right of the door (or the nearest free side if something stands there); the posts at the building's street corner. All 14 doors of the first-stage village have their lantern. The pattern repeats, so it reads as planned.

| District | Buildings | Lights | Why |
|---|---|---|---|
| Market (iron) | tavern, shops, merchant, jeweller, apothecary, clothier, armoury, forge, stables | wrought-iron posts (`lt7_lamps_1`, `_3`) at every building; iron door lanterns (`lt7_lanterns_2`); the inn's sign lantern at the tavern; the wall torch at the forge | Trade has the money; iron lasts and is made next door; lit late for customers. Brightest. |
| Old heart (carved wood and stone) | hall, library, guild, temple, the Green | carved wood post on stone (`lt7_lamps_2`) at every second building; carved-stone door lanterns (`lt7_lanterns_5`); the temple lamp at the library and hall; 8 posts round the Green, alternating | The oldest buildings, made together from oak and hill stone, carved with runes. Dignified, not busy. |
| Homes (ivy and wood) | houses and cottages | ivy-wrapped post (`lt7_lamps_6`) at every third house; the householder's lantern (`vl9_lamp_1`) at each door | People light their own doors; the lanes stay darker and quieter. |
| Harbour (ship lights) | fishing hut, boathouse, stilt house | ship's lanterns on posts (`lt7_lamps_7`); ship's lantern at the door (`vl9_lamp_5`) | The fishers' boat lights, hung ashore. |
| Gates (great stone) | outside the four gates only | stone bollard and rune-stone post in pairs; iron cressets on the gate towers | Kris, round 160. |

The plan's own door lanterns (`07l`, lines 146 and 154) are skipped when `VR_EXTRA.r162` is set, so the district lamps are the only ones.

## The title's creatures as Gemini videos

Kris: "remake all of the title screen sprites as gemini videos instead".

| Creature | Clips (4 s each, start and end at rest) |
|---|---|
| Hare | look, ears, nose, groom |
| Fox | look, ears, yawn, tail |
| Owl | turn, blink, tilt, ruffle |
| Bird | flap (one looping wingbeat) |

**Making them:**
1. `tools/title/title162_gemini_prep.py` (cloud, done) writes `sprites/frames_pilot/in/title/<clip>_key.png`. Each is the painted rest pose, 520 px tall, on a flat key colour at 1280 × 720 (magenta for the animals, green for the bird). It also writes `title.json`, which holds the words with a locked-camera clause.
2. `tools/title/title_gemini.ps1` (PC) asks `gemini-omni-1.2-flash` for 4 s at 720p, 16:9. Results go to `sprites\frames_pilot\out\title\<id>_gemini.mp4`. It is resumable; `-Only` redoes one clip. The key comes from Read-Host and is never written to disk.
3. `tools/title/title162_from_video.py` (cloud, after the clips come) does the rest:
   - keys out the colour and takes the spill off;
   - keeps 12 fps;
   - holds each frame to the first by best overlap, so the animal never slides;
   - scales by body area onto the painted cell (same `cw`, `ch`, `foot`, `fx`);
   - fades the last 4 frames into the first.
   It writes `assets/title/t155/<animal>_v<move>.webp` and `beasts.json` `vids`, and `bird1v.webp` for the bird. It was tested with a synthetic video; the test files are removed.

**In the title:** `ZT162.pose` rests on the painting and crossfades into a clip over its first 4 frames and back over its last 4. Where a clip is missing it falls back to `ZT161`'s painted movement. `ZT162.birds` uses `bird1v` when present.

**Cost:** 13 × 4 s × about $0.07/s ≈ $3.64. This is a third-party price, to confirm; not financial advice.

The fish stays painted for now; kept for later.

**Size:** about 0.6 MB a clip as WebP strips, so about 8 MB for the 13. This is added to the size ledger (`tools/size/size_budget.py`). The whole game is now estimated at about 1,075 MB, against the 2,500 MB budget.

**Corr by day and by night:**
- From stage 3, Corr also stands at the gate by day (`10g`).
- At night that sprite steps away, and talking to him works on his round (`ZW162.folk`).
- His Tome entry says so (`07s`).

## Paintings asked — `r162.txt` (7 sheets, 34 pictures)

Made by `tools/world/r162_art.py` → `src/js/07zt61-art-r162.js`.

| Sheet | What |
|---|---|
| `sc_bt162_buttons` | the two blank buttons |
| `sc_bo162_boats` | faering, Zola's karve, Zoldor's karve, Quill's knarr |
| `sc_bo162_ships` | 2 drakkars, the World-Tree longship, the crane |
| `sc_sl162_slipway` | 4 slipway stages, loft, quay, posts, flags |
| `sc_dk162_islands` | jetty, dock, landing, 4 realm longboats |
| `sc_wl162_longship` | the World-Tree longship, 8 directions |
| `sc_pn162_gift` | the end panel: Dunn gives the twins the World-Tree longship at the pier |

Families `logo162` and `boats162` load later (`04h` LATER).

**Fix (round 162b):** the first list asked again for the World Tree isle, its three rising panels and the open-sea islets. All of these were painted in round 146 (`wt_isle`, `wt_glow`, `pn_wt_rise_1..3`, `oc_lighthouse`, `oc_whale`, `oc_wreck`, `oc_isle_a/b`). The repeated id `pn_wt_rise_1` stopped the request export, so `paint.ps1` sent nothing. Those sheets are dropped, and they are used as painted, per the size rule (no redundant files). The one missing picture, Dunn's hand-off, is asked as `pn_wt_gift`. The cloud build now also checks its output for "not exported".

## The adventure sites — moved to round 163

The bigger-floor generator (round 151's design) did not start this round. The round went to:
- the watchman;
- the district lamps;
- the game-speed recorder;
- the title video pipeline.

It is first in round 163: the Gildenmark's five sites with maps and snapshots, and the brazier slits, the Lampwight and the shades built in.

## Kept

- Sites generator (r163).
- End boat build (r163–r164).
- Harbour and boats build (r163–r164).
- Title fish clip.
- Frames batch (heroes, ~$36).
- Familiars' light; sun- and moon-position shadows.
- Puzzles, trials and drama picks; layer decisions.
- Interiors and Hall of Deeds lighting.
- Phaser 4 follow-ups.

## Tests

| Test | Result |
|---|---|
| `test_round162` (new) | the round-162 checks |
| `test_round161`, `test_round160`, `test_round159` | updated to accept `ZT162` / `ZW162` and the 4 % breath |

**The Tome:** the night watchman's place entry is now Watchman Corr's; his hour calls are in `ZW162.HOURS`.
