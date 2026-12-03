# 115 — Round 152: the title take 2, the site screen, the sprint by kind, wardens that vary, gold where it piles up

Kris's round-151 notes and the economy picks (`eco151-purse`, `eco151-rep_purse`). The r151 paintings are in (16 sheets). Lab version 231, tab "Round 152".

## Built (`src/js/27zzr-r152.js`)

### Title, take 2
Still off (`ZTL150.on=false`) until Kris ✓ the 12 s recording in the Lab.

- **Base.**
  - The fox's and the hare's ghosts are cloned over in `tl_base.webp`.
- **Animals.**
  - Each animal keeps one scale: `box h / idle-1 h`, applied to every frame's own painted height.
  - Idle loops cross-fade between frames.
  - The hare hops 64 px off and back.
  - The fox trots 170 px along the meadow and back.
  - The owl stays put, spreading its wings now and then.
  - All are set in `ZTL150.ANIM`.
- **Sails.**
  - They turn once every 12 s.
- **Live effects (ZT151).**
  - Masks come from `tools/title/title151_masks.py` and land in `assets/title/t151/`.
  - The lake ripples as row-shifted bands (two crossing sines).
  - The reflections sway more than the open water.
  - The aurora sways by rows and shimmers with an additive pass.
  - Streaks run down all 10 falls; the lava streaks are slower.
  - None of this uses painted frames.
  - The painted fall, aurora and floe pieces are no longer drawn.
- **Life.**
  - The birds (`tl_birds2_`) and the fish (`tl_fish2_`) come from their new sheets.

### Site screen (ZSS152)
- **Opening.**
  - Opens only from the Tab key at an adventure site's door; other ways in go straight in.
  - The world pauses while it is open.
- **What it shows.**
  - The site's own map picture, taken from its world sprite.
  - `gs_back_<realm>` as the backdrop.
  - Name, realm, kind and floors, plus the Tome line.
  - The marks already earned there (painted set A).
  - The reward state.
  - The four difficulties, with the game's own difficulty pre-chosen.
- **Visit difficulty.**
  - The chosen difficulty lasts only for that visit (`ps._visitDiff`, read by `ZDiff.lv` while in that site).
- **Cleared sites.**
  - A cleared (locked) site can be entered again from here, for glory.
- **Glory and clears.**
  - Clearing a site adds glory at the visit's difficulty and counts the clear (`ps.siteClears`).

### Sprint by kind (`ZR151.SPRINT_BY`)
Sprint length, winded time, cooldown, speed and cruise vary by body type. For example:
- Bats and insects are never winded.
- Beasts run long.
- Casters are winded for a long time.
- Serpents rush long.

The 💨 puff shows only for monsters that do get winded.

### Wardens, horn and crowd
Each floor rolls its own numbers, and the per-floor state resets on every floor. Round 151 kept the first floor's state because the scene is reused.

| | Hearthside | Wayfarer | Shieldbearer | Ragnarök |
|---|---|---|---|---|
| Wardens | 0 | 1–3 | 2–4 | 2–4 |
| Horn | 0 | 1–3 | 2–5 | 3–6 |
| Crowd | 0 | 2–4 | 3–6 | 5–all |

### Gold (ZG152)
- **Monster purses are cut where they pile up:**
  - the open world: ×0.5;
  - side and bonus sites: ×0.55;
  - castles, mage towers and islands: ×0.7.
- **Unchanged:** realm sites, bosses and chests.
- **A site cleared twice:**
  - no gold;
  - monsters give a tenth of their XP;
  - chests are empty;
  - this is decided when you enter, so the visit that makes the second clear still pays.

### Tests
| Suite | Result |
|---|---|
| `test_round152` | 8/8 |
| `test_round151` | 9/9 (wardens 2–4) |
| `test_round150` | 14/14 |
| `test_round149` | 11/11 |
| `test_round147` | 98/98 |
| `test_round147d` | 10/10 |
| `test_round146` | 18/18 |
| `audit_rules` | 11/11 |

## In (r151)
- **Glory marks**
  - Sets A (with lit versions), B and C.
  - The game uses A for now; Kris picks in the Lab.
- **Site-screen backdrops**
  - Five of them.
  - Used by the site screen now.
- **The Glory room and its props**
  - Waiting: the room comes next.
- **Sequence-puzzle pieces**
  - The drawbridge, rope winch, plank walkway, sun-font, mirrors (four turns and lit), light door, grid runes with glow and plate, hint tapestry and tablet.
  - Waiting for the new generator.
- **The deep's big pieces**
  - Roots, the sky shaft, the pit edge.
  - Waiting for the new generator.
- **The title's birds and fish**
  - Their new sheets.
  - Used by the title now.

## Next
1. The new site generator:
   - building shapes and the deep;
   - 75 % larger;
   - every old element kept;
   - the sequence puzzles;
   - the Gildenmark first, site by site.
2. Alphas holding the keys, joined puzzles, state gates, timed steps, puzzle wardens.
3. The Glory room and the twin's first visit.
4. Round 149's waiting picks:
   - the forge rehaul, with the toil loops;
   - boss windows and patterns;
   - arenas, with the retreats and great stairs;
   - the fairy trials.
