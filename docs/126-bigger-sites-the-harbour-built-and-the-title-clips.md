# 126 — Round 163: the bigger Gildenmark sites, the harbour built, the title clips, the watchman's lantern

Kris (away for a while): "all requests are in … see how much you can do without me, including the adventure site updates, harbors and other". Mid-round his round-162 Lab notes came in.

Lab: the new **"Round 163"** tab (its own tab, first in the row).

## Your round-162 notes, done

| Note | Done |
|---|---|
| clips: "current hare sprite has 1 ear cut off" | **Fixed at the source.** Round 155's strips cut every frame to one shared box, which clipped the tip of the in-between pose's ear. The hare's start picture is now made straight from its round-160 painting (`sc_tl160_hare.png`, cell g1, halo off), with both ears whole. All the hare's clips are asked again from it. The title rests on the clips' own first frame (`ZT162.pose`: rest = `V[0].L+'1'`), and a clip's frame can be taller and wider than the painting's (`vpad` = [side, top] in `beasts.json`; `27zzs` cell drawer reads `_pad` / `_padT`). |
| clips: "make sure we make 4 videos for each of their movements … iterate between them, in an unsequenced manner" | **Four takes of every movement** (`title162_gemini_prep.py`, `TAKES`): the first as worded before, plus three told differently (the other side, up at a passing bird, a quick glance, both paws behind the ears, one slow wink…). That is 52 clips: 13 are in, 43 to make. The title picks a take at random, never the same one twice in a row (`ZT162.plan`). Letters `pqrstuvwxyzPQRSTUVWXYZ`, so up to 22 strips per animal. |
| title: "returning player disappeared" | It shows whenever a save exists; the round-162 recording was made with no save. Re-recorded with a save. The blank buttons are painted and in (`btn_02_blank`, `btn_02_blank_long`). The words are the same size on both; a long label stretches the button's middle (`stretch`) so the words never sit on the gold knots. |
| title: "when you hover over the logo, it should slightly glow teal blue" | `27zc`: `sc._lgh` eases 0→1 (12 % a frame) while the pointer is over the logo. The halo turns teal-blue, gets brighter (+0.4) and wider (×1.9), with a second wider teal pass. |
| watch: "the night watchman is supposed to also carry a lantern" | **An iron lantern in his hand** (`lt7_lanterns_2`, 22 px). It hangs from the hand and swings ±0.14 rad while he walks. The glow is 150 px (was 120), alpha 0.62. The pool at his feet is 5 tiles (was 4). The night is cut more round him. |

The districts, the Green, the village and the round-162 fixes were all ✓ and are kept.

## The paintings (r162) and the title clips — in

**Seven sheets, 33 pieces and one panel**, through the intake mirror. Only new families were packed:
- `boats162-0`, `boats162-1`, `logo162-0`;
- `rooms/pn_wt_gift.webp`.

No piece already in the game was changed (checked: 5,460 → 5,493 items, 0 lost, 0 moved).

`boats162` now loads with the world, not later: the village needs it at the start.

**13 Gemini clips** (`title162_from_video.py`):
- Specks the key-out left behind (connected bits under 60 px) are removed.
- Strips are kept under WebP's 16,383 px limit: the owl's 44 frames are spread evenly.
- The fox's tail swings past its painting, so its frame is 72 px wider each side.
- **The bird:** the clip gives one slow wingbeat and then a glide. Only the wingbeat is kept as a loop: 29 frames at 22 fps, a beat every 1.3 s.

**Size:** 13 strips = 6.4 MB. With 52 clips, about 26 MB (estimate; 20 MB more is in the ledger, which now gives about 1,095 MB for the whole game). The ledger stays well inside 2.5 GB.

## The harbour grows with the village — built (Kris ✓ r161)

All in the village plan (`07l`, baked) and drawn by `07zu2-harbour163.js`.

**Shipyard spots** are reserved early, so the houses leave room:
- the slipway: 3 × 4 on the shore, with water before it;
- the sail loft: 3 × 3;
- the crane: 2 × 2, needs water on two sides.

The village's shore has no spot for the crane, so the crane waits for the harbour islands. There is also no room for a third pier in the village's bay.

| Stage | Ships (`boat163`) | Shipyard (`ship163`) |
|---|---|---|
| 1 | faering | — |
| 2 | 2 faerings | slipway: the keel |
| 3 | Zola's karve, Zoldor's karve, Quill's knarr, faering | slipway: ribs; mooring posts |
| 4 | the karves, the knarr, 2 faerings | slipway: planked; sail loft |
| 5 | World-Tree longship (a rune-light on it), both dragonships, the karves, the knarr, a faering | slipway: the finished ship; loft; posts; 2 festival flags on the pier |

**Where the ships go:**
- Each ship needs open water as long as its hull: 3 tiles for a faering, 5 for karves and the knarr, 6 for the drakkars and the longship.
- It moors beside a pier, 2–14 tiles out.
- Where the piers have no room, it rides at anchor in the nearest open water of the lake.
- All 7 ships of stage 5 fit.

## The harbour sites: a dock and a longboat at each (Kris ✓ r161 h_islands)

`ZH163` (`27zzzf-r163.js`) works at run time and swaps the dock as the story moves on. At each of the 16 mainland harbours:

| When | Dock |
|---|---|
| At first | the jetty `dk2_jetty` |
| Once its island is won (the familiar island's quest, or the castle freed) | the dock with boathouse `dk2_dock` |
| Once the realm's tower and dungeon guardians are beaten | the stone landing `dk2_landing` |

**The realm's longboat** is moored beside the dock:

| Realm | Longboat |
|---|---|
| Gildenmark | green, the Grovesoul (`dk2_boat_grove`) |
| Fernheim | sea-blue, the Tidesoul |
| Cragland | amber, the Stonesoul |
| Cinderheim | red, the Embersoul |

Every harbour has its dock, laid over the harbour's own boards (`05b` lays them 3–6 tiles out), so it joins the harbour house. 15 of the 16 have open water beside it for the longboat.

## The adventure sites: the Gildenmark's five, bigger (round 151's design; Kris ✓ r161 sites)

`27zzzg-sites163.js` (`ZS163`) grows the round-147 layouts, so every element is kept.

| Site | Floor | Walkable tiles (r159 → now) | New |
|---|---|---|---|
| Silverwood (realm tower) | 48×42 → 64×56 | 1,300–1,600 → 2,561–2,625 | Building outline per floor: T, H, T. Pillared galleries along the wings. The drawbridge on floor 2. |
| Sunken Courtyard (realm dungeon) | 74×56 → 98×74 | ≈2,900 → 5,081–5,274 | 3 mine galleries (timbered, 6–10 long, to 5–7 × 4–5 chambers). A terrace of second ground on floors 1–2. |
| Leafbound Library | 50×42 → 66×56 | → 2,610 | H outline (two wings). |
| Pale Keep | 48×39 → 63×51 | → 2,565 | Courtyards 19×15 (were 14×11). |
| Toadstool Deep | 62×48 → 90×68 | → 4,405 | 2 mine galleries. |

**Targets** (round 151): towers about 2,700, dungeons about 4,700. Arenas are 15 % bigger. After an outline is cut, rooms that touch the cut are dropped, and the way in, the middle and the calm spots are moved to the nearest ground (`ZS163.fixHints`).

### The drawbridge winches — the first sequence puzzle

On Silverwood's middle floor:
- The stair down is behind a raised drawbridge: `pz_dbridge_up`, then `_down`.
- Three rope winches (`pz_rwinch`) stand round the floor, marked I, II and III.
- Turned in order, they lower the bridge; the last one brings it down with a small camera shake.
- A winch out of order lets every rope run out (the order resets).
- No key is needed.

This is built on round 147's in-order machinery (`tune`), with its own words (`F.pz.rec163`).

**Still to come** (r164):
- the wrong step waking 1 / 2 / 2;
- 2 / 3 / 4 / 4 winches by difficulty (3 for now);
- the plank walkways, the mirror hall and the rune grid (all painted in r151).

## Kept

| What | When |
|---|---|
| The other three sequence puzzles; brazier slits, the Lampwight and the shades in the new floors | r164 |
| Fernheim, Cragland and Cinderheim made bigger | a realm a round from r164 |
| The end: the rising (3 panels from r146, Dunn's gift `pn_wt_gift` in now), the isle in the lake, the hand-off at the pier | r164–r165 |
| The water mount and the open sea | r164–r165 |
| The twins' karve visiting the islands; Quill's knarr running between them | r165 |
| Frames batch; familiars' light; sun- and moon-position shadows | later rounds |
| Puzzle, trial and drama picks; layer decisions; interiors and Hall of Deeds lighting; Phaser 4 follow-ups | later rounds |

## Tests

| Test | Result |
|---|---|
| `test_round163` (new) | 9/9: title clips, floor sizes, Silverwood's shapes and drawbridge in play, the harbour at stage 5, the harbour sites, Corr's lantern |
| `test_round162` | 4/4 (updated: the rest is the clip's first frame) |
| `test_round161` 4/4, `test_round160` 6/6, `test_round159` 8/8, `test_round147` 98/98 | run again, all pass |

**The Tome:** Corr's entry (round 162) still holds. The harbour's ships are scenery, so they get no Tome entry.
