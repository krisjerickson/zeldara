# 127 — Round 164: the village plan, every adventure site proposed, four sites per realm, the docks that grow

Kris's round-163 notes, plus his asks. "We also need to add a windmill … a clock tower … a reproposal of how the village grows … a separate building of zola and zoldor's shop … a full deep dive proposal … have as a separate lab … better roads … a wealthy medieval town by the end"; "all adventure sites get updated, even single level ones … how many of each type … for each quadrant"; "at-least 4 adventure sites before you progress on to the next realm … 4 different ways"; the Gemini 429 errors; "progress with the other items planned for round 164".

Labs:
- the main Lab's new **"Round 164"** tab;
- a separate **Village Lab** ("Runeheim, replanned": https://claude.ai/artifact/YMmdqfbwPtX7HECLs7iaoi). Its picks are in the main Lab, box "The village plan".

## Your notes, done

| Note | Done |
|---|---|
| harbour: "the actual docks need to grow … ships only docked where there is space on the dock … the notch" | **Finger jetties** grow off the long pier (`07l`): 2 at stage 3, 4 at stage 4, 6 at stage 5. Each is four boards out, at least 4.2 tiles apart on the same side, and never within 5 tiles of the pier's end. Ships lie only alongside a jetty or the pier (2–4 tiles off it); a ship with no berth is not placed, and the lake anchorage is gone. The village's bay is small: only two jetties fit on the lake side today (the boathouse and the lake house fill the other side), so stage 5 has the World-Tree longship and one more ship. More berths come with the re-laid harbour quarter (village plan). |
| hsites: "the boat should look like it's attached or at least right next to the dock … longer docks" | The longboat moors in the nearest open water 1–3 tiles beside the dock. The docks are drawn 30 % bigger (`ZH163`, mult 0.8). |
| watch: the light "seems to light him up instead of backlighting him" | Each lamp's glow now sits at its lamp's depth (`WR_DEPTH(y)+0.004`, was 11.21 above everything), so anyone walking in front of a lit door is drawn over it. Corr's glow sits just in front of him. |
| watch: lanterns "way too big … some should be a mirror image to not block the door" | Door lanterns are 0.38 (was 0.6), 1.2 tiles from the door, and flipped to face away from it. |
| clips: "a different bird … like a goose … propose 2 different types" | Greylag goose (recommended) and common crane, both on the paint list. The black bird's extra takes are taken off the Gemini list. |
| title: "we still need to moving things in here" | 39 clips are now in: the hare and fox have every movement with 4 takes; the owl has blink, ruffle, tilt ×2 and turn ×2. The 10 owl takes are left. The strips are now stored at half size (`vpad[2]` is the scale; the `27zzs` drawer reads `_k`), and each animal loads a random six per visit (`ZT162.MAXV`). The full-size set of 39 decoded to about 780 MB and could crash a tab. |
| Ask: the windmill from the start | `VR.mills` is 1, 1, 2, 2, 3 (was 0, 1, 2, 2, 3). |

## The Gemini errors

The model allows **40 requests a day** on Tier 1. 30 went through, and the rest were refused with "retry in 8 h 28 min". Refused requests cost nothing and the script keeps everything already made.

To go on:
- run `.\tools\title\title_gemini.ps1` again after the reset; it asks only for what is missing (10 owl takes);
- or raise the tier (ai.dev/rate-limit).

This is not financial advice.

## The village plan (separate Lab)

The town plan has a stage slider and a night switch.

**Six quarters** round the Green, divided by the four axial streets and the rings at 15 and 26 tiles:

| Quarter | Where | What is there |
|---|---|---|
| The Old Heart | north | the hall, library, guild, temple; the clock tower on Clock Square |
| The Market | east | the shops, the tavern; Zola and Zoldor's Relic Hall at the head of Market Square |
| The Craft Yards | west | the forge, armoury, stables, Bram's yard, Mira's workshop, the bakery; the windmill beyond |
| The Harbour | south-west | the piers and the boats |
| The Homes | south-east | the houses, Well Square |
| The Fields | outside the walls | the fields round the windmill |

**The rest of the Lab page:**
- growth by stage and season (fishing hamlet → market village → busy town → walled town → wealthy town);
- the balance of activities by quarter;
- the three landmarks (windmill, clock tower whose bell rings the watchman's hours, the Relic Hall);
- roads: dirt → gravel → cobbles → dressed setts → grand paving;
- the lights by quarter;
- festivals and their places;
- the signs of wealth by stage 5;
- a build order.

The balance shares are estimates.

## The adventure sites: counted, and all proposed in one go

**Count by realm** (from the game's sites):

| Kind | Per realm | Floors |
|---|---|---|
| Realm tower | 1 | 3–4 |
| Realm dungeon | 1 | 3–4 |
| Side sites | 3 | 1–2 |
| Mage towers | 4 | 2–3 |
| Castle isles (by harbour) | 3 | 2–3 |
| Familiar isle (by harbour) | 1 | 2–3 |
| **Total** | **13** | |

That is **52 sites** in all. Each realm also has a camp, a skyport and 4 harbours.

**The proposal:**
- **Eight layouts:**
  - A — wings and long halls;
  - B — galleries and raised walkways;
  - C — keep and courtyards;
  - D — tower round a shaft;
  - E — ant-hill warren;
  - F — hill in the cave;
  - G — chasm and bridges;
  - H — flooded halls.

  They draw on the shape of the space in the classic top-down adventure dungeons, souls-like castle loops and isometric height, never on those games' characters or art.
- **Seven puzzle families,** including the four r151 sequence puzzles, the brazier slits and the light thieves.
- **A table** giving every named site (the 20 realm and side sites) its layout, floors and design, plus rows for the 16 mage towers, 12 castle isles and 4 familiar isles.
- **Size:** another 50 % (Kris: "OK to make these another 50% larger"). Towers about 3,900 walkable tiles a floor; dungeons about 7,500. Every site, single floors included, gets its layout.
- **Order:** a realm a round on ✓.

## Four sites before the next realm: four ways, with words

1. **The Builder's Key.** The realm tower is locked. Its key is held by one other site's boss, and the other bosses boast that the holder "can never be defeated".
2. **Four sigil stones.** The tower door has four sockets. Any four bosses' stones open it, but one socket is a wave that only an island's stone fits.
3. **The guardians' chain.** Each boss holds the map to the next lair; the familiar isle's guardian holds the key.
4. **Four spirit lanterns.** Each site frees a spirit who lights a lantern at the tower gate. The fourth, the sea lantern, lights only for an island's spirit.

Recommended: 2 with 1's taunting bosses. Sample lines for each are in the Lab. The bosses' own names go in when the lines are written.

## Paintings asked — `r164.txt` (8 sheets, 11 pictures)

- the clock tower (day, lit);
- the Relic Hall and its room;
- three road textures (gravel, cobble, setts);
- the greylag goose and the common crane (wings up and down).

## Kept

| What | When |
|---|---|
| The sequence puzzles not yet built (plank walkways, mirror hall, rune grid); the wrong step waking foes | with the sites on ✓ |
| Every site to its layout at +50 % | from r165 |
| Realm gating | r165, on the pick |
| The village re-laid by quarter; roads by stage; festivals | r165–r166 |
| The end: rising, isle, hand-off; the water mount; the open sea | r165–r166 |
| Frames batch; familiars' light; shadows; Phaser 4 follow-ups | later |

## Tests

- `test_round163`, updated: the harbour check now asks for berths and jetties.
- `test_round162`, `test_round161`: run again.
