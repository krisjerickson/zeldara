# 114 — Round 151: zoom-and-comment, speed and the stairs, glory tally, the deeper economy, and the site design

Kris's asks: "i need the feast hall images to be able to be zoomed into and allowed to make comments at same time"; his round-150 Lab notes; the r150 paintings; and mid-round, the site-design message (keep the old sites' elements; sequence puzzles: winches for one bridge, a series of bridges, mirrors carrying light, a rotating rune grid with a tapestry hint; large paintings welcome). Lab version 230.

## Built

### Lab: LABZV, the zoom-and-comment viewer
Source: `tools/lab/labzv.js`, bundled in `79n9-t`.
- Full-screen viewer for videos and pictures.
- Zoom with the wheel at the mouse, or with Fit / 100 / 200 / 400 %; drag to pan.
- Playback: play/pause, ¼ and ½ speed, and step one frame at a time.
- ← → move between items in the list.
- The side panel has the item's ✓ ? ✗, a note box and 📍 pins. Pins are numbered spots on the picture, each with its own comment, saved as `regions` with the pick. Saves as you type.
- On every feast-fire take (round 150 tab) and every r150 painting card (round 151 tab).

### Paintings in (r150)
- **Puzzle pieces:** in use. Each trap state keeps the quiet tile's scale (`ZPZ150.w`).
- **Title layers:** `tl_base` and 110 pieces are in. Problems:
  - The repaint left a ghost where the fox was.
  - The windmill became a round tower.
  - Birds and fish came back mixed up on their shared sheet; they are asked for again as `tl_birds2_` and `tl_fish2_`.
  - Fixed: the aurora reflection is clipped off the World Tree (`ZTL150.TREE`).
  - Held off (`ZTL150.on=false`) until Kris ✓.
- **Toil A and B, the 15 retreats, the 14 great stairs:** in; they wait for the forge rehaul and the arenas.

### Game (`27zzq-r151.js`, `ZR151`)
**XP**
- Each realm's XP is scaled: Gildenmark ×0.58, Wetlands ×1.19, Highlands ×1.10, Ashlands ×0.67 (`ZECO.xpGive`).
- In sites, forges and Muspelheim, foes 3 or more levels below you give 25 % less per level beyond 2, never under 10 %.
- The world keeps its old steeper rule.

**Speed** (sites, forges and Muspelheim only; bosses unchanged)
- Each monster gets `_spdK` at spawn, applied in `MX.step`, capped at 380 px/s.
- Formula: `v' = 186·1.045·(v/55.6)^0.6`, clamped to 90–320, then × 0.564 / 0.773 / 0.909 / 1 by difficulty.
- Resulting averages: 105 / 144 / 169 / 186.

**Sprint**
- Monsters cruise at 0.75 of top speed.
- In sight within 6 tiles, they sprint for 1.2–1.6 s at 1.25.
- Then they are winded for 1.2 s: half speed, a 💨 puff, and they take 30 % more damage.
- After that, a 4 s cooldown.
- Slow movers and chargers never sprint.

**Notice**
- Sight range: 8 / 10 / 12 / 14 tiles.
- They hear a fight within 8 tiles.
- A monster that spots you calls others within 5 tiles.
- Give-up time: 6 / 10 / 14 / 20 s, set through `ZRUSH.LV.chase`. ZRUSH's old speed bursts are turned off.

**Stairs**
- Wardens: 0 / 2 / 3 / 3, chosen once per floor and held at a ring round the stairs. A warden leaves its post only when the hero is within 3 tiles.
- Horn: the first sighting of the stairs calls 0 / 2 / 4 / 4 more monsters, with "Guard the door!" the first 3 times per site (`ps.r151shout`).
- Crowd: chasers move to the stairs while the hero is within 9 tiles (up to 0 / 3 / 5 / all).
- The stairs stay shut until at most 1 warden is left (Wayfarer) or none (Shieldbearer, Ragnarök).
- The walk-on stairs (`ZS147G.stairs`) now ask `ZRUSH`; they did not before.

**Glory (`ZGLORY`)**
- `ps.glory[site] = [difficulty]` is recorded when a site first counts as done.
- The load screen shows the count of each mark per save, with emoji standing in until the marks are painted.

**Tome**
- Each monster's entry gains an "Inside" line with its speed and sprint.

### Tests
- `test_round151` 9/9.
- `test_round150` 14/14.
- `test_round149` 11/11: puzzle XP now × the realm share.
- `test_round147` 98/98: the wardens are beaten before the stair walk.
- `test_round147d` 10/10.
- `test_round146` 18/18.
- `audit_rules` 11/11.

## The economy, deeper (`tools/economy/eco151.py` → `tests/out/eco151.json`; Lab tab "Economy, deeper")

"All you could buy" means every item in the realm's shops, the village fund, the saddle, and the end extras.

| Realm | All you could buy | Explorer gold, ×that | Story gold (estimate), ×that |
|---|---|---|---|
| Gildenmark | 5,330 | 1.71× | 0.92× |
| Wetlands | 16,953 | 1.36× | 0.69× |
| Highlands | 24,010 | 2.34× | 0.98× |
| Ashlands | 58,985 | 1.64× | 0.87× |

- Every source pays about 380 gold a minute (Ashlands); the Binders pay twice that.
- Farming one side site today earns 3,400 / 8,400 / 14,000 / 23,000 gold an hour.

**Gold options (pick one):**

| Option | Change | Explorer, ×all you could buy | Story, ×all you could buy |
|---|---|---|---|
| Light | ×0.75 everywhere | 1.0–1.75× | 0.5–0.74× |
| Purse (recommended) | Cut only the sources you meet over and over | ≈1.0–1.6× | — |
| Mid | ×0.6 everywhere | — | — |
| Half | ×0.5 everywhere | — | — |

The Purse option cuts world purses to ½, side sites to 0.55, and castles and mage towers to 0.7.

**Replay rules (pick any):**
- A: Kris's rule — rewards at most twice per site: the first clear in full (+15 % / +30 % at the harder difficulties), the second half, then glory only.
- B: no purses in cleared sites.
- C: the world thins out where you farm.
- D: the same rules for XP.

## The site design (Lab "Round 151")

- **Kept:** rooms off halls; centre lakes and ponds with walkways; open sky in the middle of big halls; interior walls; lakes, rivers, pits and chasms with bridges; roots coming down.
- **New:**
  - building shapes (wings, galleries);
  - the deep's great halls, slopes, cliffs and mines, several kinds in one dungeon;
  - floors 75 % larger: towers ≈ 2,700 walkable tiles, dungeons ≈ 4,700.
- **Sequence puzzles:**
  - Rope winches for one drawbridge: 2 / 3 / 4 / 4, with the order mattering from Shieldbearer.
  - A series of plank walkways: each lever lowers the next and raises an earlier one.
  - A mirror hall: a sun-font, 3–5 four-way mirrors, and a light door.
  - A rune grid, 3×3 / 4×4, matched to a hint tapestry elsewhere on the floor.
- **Puzzle table as Kris asked:** Ragnarök = Shieldbearer throughout; a wrong step wakes 1 / 2 / 2; the helping marks stay at every difficulty.

## Paintings asked (`sprites/requests/r151.txt`: 16 sheets, 66 pictures)

- Glory marks, sets A (with lit versions), B and C.
- Five site-screen backdrops.
- The Glory room and its pieces.
- Puzzle pieces:
  - the drawbridge and rope winches;
  - plank walkways;
  - the mirror set and the light door;
  - six grid runes, the aligned glow and the turning plate;
  - the hint tapestry and a clue tablet.
- The deep's set pieces: root curtains, the sky shaft and a pit edge.
- The title's birds and fish again.

Command: `.\tools\sprites\paint.ps1 -List r151`

## Next

1. The site screen (Tab at a site), replays at other difficulties, and the replay rule once Kris picks.
2. The new site generator (building shapes and the deep, 75 % larger, every old element kept, the sequence puzzles); the Gildenmark first.
3. Alphas holding keys, joined puzzles, state gates, timed steps, puzzle wardens.
4. The Glory room and the twin's first visit.
5. Round 149's waiting picks: the forge rehaul (with the toil loops), boss windows and patterns, the arenas (with retreats and great stairs), and the fairy trials.
