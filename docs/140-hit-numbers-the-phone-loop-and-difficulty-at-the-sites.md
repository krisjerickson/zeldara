# 140 — Round 176b: hit numbers, the phone loop, and difficulty at the sites

Dec 20, 2026. Kris asked for four things:

1. A hit-number feature: "see how many hitpoints you are getting hit for by monsters as well as the inverse". It should study other games, offer 5 ways to show it with little videos in a new Lab, cover blocks, elements, combos and heals, include a table of every combo, attack and defense mechanic, and suggest anything he may have missed.
2. "users are getting stuck starting a new game, going in a loop not being able to select their old games or start a new one on mobile."
3. "take out the initial selection for difficulty, and now only the adventure sites will have the selection … as a proposal, in the lab, first."
4. Go back to individual image and video commands (done in round 176).

## Kris's answers on the hit numbers (asked first, as he wanted)

- **Videos:** the five styles are built in the game and filmed.
- **Icons:** small painted icons, color-coded until they are painted.
- **Default:** Full by default, with a Full / Minimal / Off setting.
- **Many hits:** fast repeat hits merge into a running total.

## The phone loop (found and fixed)

- **Cause:**
  - The game fetches all 249 scenery pages. That is about 1.9 GB of decoded images; 0.9 GB of it is the "now" set and loads before the village appears. Measured in the browser as an iPhone 13: 217 pages and 1,880 MB.
  - A phone runs out of graphics memory and the WebGL context is lost.
  - The graphics-reset guard (`20-game-config.js`) then saves, reloads, and has the title continue straight back in (`qoz_resume`). The same thing happens again: a loop in which the title never stays up long enough to choose a game. A browser that kills the tab for memory gives the same result.
- **Fixes:**
  - **Lean pictures** (`04h-scenery.js`, `ZScn.LEAN`). On phones (coarse pointer and a short screen side under 900 px), on devices with `deviceMemory` ≤ 4, with `?lean=1`, or after a graphics loss:
    - only the title's pages load at the start;
    - any other page comes the first time `ZScn.has()` asks for one of its pictures;
    - `promote()` fetches only the pages it names;
    - there is no background queue.
    - Measured: 53 pages and ~500 MB after a minute in the village (was 217 and 1,880 MB).
  - **The loop:**
    - Each graphics loss is counted (`zeldara_gl`) and the device is switched to lean pictures.
    - The second loss within 10 minutes does not auto-continue. The title stays, shows a note, and every button works.
  - **A load that died:** a flag is set when a game starts loading and cleared after a minute of play. If it is found at the next start, a touch device goes lean.
  - **Ghost click:** a phone repeats the opening tap as a click about 0.3 s later, onto whatever button is now under the finger. The profile boxes ignore clicks for 0.38 s after they open.
  - **The Begin / Continue row** stays pinned in view on short screens.
  - **Touch menu:** added Eat (O), Mana draught (Shift+P), Next ammo (C), Rewind in Asgard (R) and Help (H).
- **Also for everyone:** the round-176 families nobody needs at the start became background pages: rig175, sideg175, roads174, houses174, pier175, boats174, crypt175 and slates175 (about 124 MB less at the start).
- **Tests:** `tests/test_round176m.py` (iPhone 13), 9/9.

## The hit numbers (`src/js/27zzzzE-hitnums176.js`, ZHN)

- **One path for every number:**
  - **The hero's hits:** `_heroHitMonster` is wrapped. Each number carries the element tier from `ZHit.last`, the crit flag and the combo tag.
  - **What the hero takes and gains:** read from `ps.hp` every 50 ms, so every source is caught. The cause (BURN, STOMP, SLOW …) and the heal source come from the old floating words.
  - **The old words are taken over** for damage, heals, BLOCKED, miss, critical and the combo tags, so nothing shows twice. All other floating words stay as they were.
- **Merging:** hits on one target within 0.5 s add into one running total with ×n.
- **Sizes:** a number grows with the hit's share of the target's health. Crits and combos are gold.
- **Minimal mode:** shows what you take, heals, blocks, crits and combos, and only your hits worth at least a tenth of a foe's health.
- **Styles:**
  - 1 Rune Rise (rises 28 px, 0.75 s);
  - 2 Arc Pop (springs out sideways and falls);
  - 3 Ledger (one static running total above each target);
  - 4 Glyph Tags (word above, mark beside, slow drift);
  - 5 Side Streams (your damage to the left of the hero, heals to the right, your hits small over foes).
- **Rollout:** until Kris picks, `ZHN.style = 0` and the game shows the old words. `?hn=1…5` and `&hnm=min|off` try the styles.
- **Icons:** the painted element (`el_*`) and status (`so_*`) icons are used now. Twenty-five new marks are requested in `hn176` (`07zt72-art-r176.js`, fam `hn176`, so no existing family is repacked). Until they are painted, colored glyphs stand in.
- **The films:** `/tmp` recorder, 15 s each, the same scripted fight per style, with the two monsters held in place. The fight runs:
  1. a chain and a finisher;
  2. a weak and a resisted spell;
  3. a full-draw crit;
  4. a blow taken, then burn ticks;
  5. a block, then a perfect block and a crit;
  6. a roll, then a roll counter;
  7. a familiar heal and a Together;
  8. a miss, a potion, and a stomp taken.
- **Research (Lab › Numbers):** Warframe's damage-number colors and modes, Isleward's element colors, the RPG Maker "damage number philosophy" essay, a game-dev thread on showing blocked hits, PC Gamer's HUD ranking, plus well-known conventions (WoW scrolling text, Genshin reaction words, the Souls running total, Terraria/Stardew arcs, classic adventure games with no numbers).
- **Table:** every attack, defense, combo, boss bar and heal, with how each would show (Lab › Numbers › table).
- **Suggestions M1–M10:**
  - M1 ghost health;
  - M2 off-screen hit arrows;
  - M3 low-health edge;
  - M4 color-blind safety;
  - M5 size and opacity;
  - M6 combo counter;
  - M7 Hall of Deeds records;
  - M8 Oswin's lesson;
  - M9 clutter caps;
  - M10 keep gold and XP apart.

## Difficulty only at the sites (proposal, Lab › Challenge)

- **Today:** the save's difficulty (0–3, chosen at New Game and changeable in the pause panel) rules everything outside an adventure site. The site screen (round 152) picks per visit (`ps._visitDiff`), inside the Dungeon scene only.
- **Proposal:** take the choice out of New Game. The open world plays at Wayfarer. Every challenge place without a site screen either gets one (A) or follows the last pick (B). Optionally, a "World difficulty" stays in Options (C).
- **What would have to change** (10 items, listed in the Lab):
  - the New Game box;
  - old saves on levels 0, 2 and 3;
  - the pause switch;
  - the site screen's "your game's" marker;
  - the places with no site screen;
  - world rewards;
  - Ragnarök-only rules outside sites;
  - the wording;
  - the slot line;
  - the tests.

## Tests

- `tests/test_round176.py`: the round-176 checks plus the hit-number checks. These cover the merge (10 + 12 = 22, ×2), the combo joining its number, no doubled old words, hero damage read from health (7), BLOCK, a +5 heal, other words untouched, the default of style 0, and no page errors.
- `tests/test_round176m.py`: the phone fixes.
