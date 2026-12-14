# 138 — Round 175: the Lab by theme, the next 33 sites, the forges / Muspelheim / Asgard, the town before the redesign, the first ten minutes

Kris, this round:
- "we need to build out the next adventure sites and options … updated proposals for the forges, muspelheim and asgard … alternative versions … include the current layout and rules for comparison";
- "the town comparisons for before and after need to go back to before we started to redesign the town … compare and contrast";
- the title: "what we have in round 174 is good, let's put that in" (and on the Lab: "we don't have the returning player button shown here");
- "there are gemini api requests outstanding. put the script in for me to run, as well as any images … keep on progressing on the animated hero and bosses gemini images, i don't see these requests. make sure you are not dropping things between these rounds";
- "remake a new version of the lab with separate thematic tabs (with short titles …) … with updates to these tabs when we progress, instead of the round-based updates. propose all tabs";
- "a tab for "minor fixes""; "little yellow circles with a number … and … "next""; "harbors should be another tab"; "go deep back into our history and see if there are things we dropped";
- "a comparison of the first 10 minutes … oswin still tells you about his purse and the net … no mention of pia and learning to roll … the analysis, then … proposals … in a separate tab".

## The Lab by theme (`tools/lab/themes.py`, content in `tools/lab/themes_data.py`)

19 tabs with short names, the round tabs moved to the drop-down: **▶ Run · Fixes · First 10 · Town · Build · Harbor · Sites · Forges · Crypt · Anim · Cuts · Title · Music · Art · Combat · Extras · End · Tech · All**.
- A yellow circle on a tab counts the asks waiting for Kris (an ask is answered by ✓ ? ✗ or a note after the date it was opened).
- "Next ▸" (bottom right) jumps to the next waiting ask in the tab. "All" lists every open item of every tab, grouped by who it waits on, with Go →.
- Each tab is updated in place from now on; a section's `since` moves on when it needs Kris again. Picks are stored as `<tab>-<item>`.
- The old "Waiting for your picks" button is hidden (its count mixed old rounds in).

## History swept for dropped items

Docs 95–137 (every "Kept", "Next", "Still pending" list) and every Lab note since Nov 20 were read again. Brought back:
- **Music:** 19 tracks of round 145's list are not in the game (7 to bring in, 12 new boss tracks with their phase 2) — the Music tab.
- **Extras:** the ✓ from rounds 168–171 not built (the 8-relic blessing, bounty marks, crypt mastery, Alpha sets, villagers' quests in the town, elder familiars, the Hall of Deeds' crown).
- **Tech:** Steam desktop build (round 154: "steam release is the goal"), familiars' light and sun/moon shadows, the Phaser 4 follow-ups, the thin white lines.
- **Crypt:** "how all the bosses show at the later stages" (round 167) — answered in the Crypt tab.
- **The end:** the World Tree rising, Dunn's longboat, the open sea.
- Paintings r173 and redo173 were painted (Dec 11) but not taken in — now in.

## Built and fixed

- **The title:** both buttons always show (Returning player opens New player when no one is saved). The round-174 title stays as Kris approved.
- **Oswin's sigil-stone line** (round 174) only reached older saves; a new game uses `ZF170.first`, which now has it.
- **Paintings in:** the Glasswrights' Tale (5) and the opening's basket, raised and eyes panels. The intake on the PC re-packed 24 existing families; they were restored from git and only the new rooms and their index entries kept (the "never repack" rule).

## The next 33 sites (`src/js/27zzzz5-sites175.js`, ZS175)

The 16 mage towers, 12 castles, 4 familiar isles and the Ember Cave get A (today), B (an archetype A–H) and C (a new shape I–R), chosen from Kris's round-159 note on each where there was one. Examples: castle_q2_c B is wings joined by long galleries, the Drowned Lighthouse C is rings joined by long walks, the Monolith is a 2.4 : 1 rectangle, the Crimson Spire narrows 17 % a floor, the Astral Spire C is a constellation. Every floor of every option was checked for a path. The game keeps A until a pick. Maps: the Sites tab.

## The forges, Muspelheim and Asgard (the Forges tab)

Today's rules written out for each, plus two alternatives with layouts:
- **Forges:** F1 "the realm's last trial" (everything for the Heartglass won inside) and F2 "shorter and sharper" (3 floors, the trial in the master's arena).
- **Muspelheim:** M1 "the caldera" (four halls off a hub, any order) and M2 "the descent" (3 halls, forge-masters as wardens, Surtharn in 4 forms).
- **Asgard:** A1 "the city is the dungeon" (the trials in the districts) and A2 "the climb" (a tower round Yggdrasil).
- B and C layouts per floor; B and C were sized to about 2× today's walkable area (the finale stays tight).

## The town before the redesign (the Town tab)

The round-163 town code (git ed995a0: `07l` and `05d`, radius 48) was run inside today's game and photographed beside round 174's at stages 1, 3 and 5 (the whole town, the market, the west). The comparison table: size, streets (dirt desire paths vs. rings and lanes paved by stage), houses (clustered vs. quarters), wall, mills, harbor. A new proposal T5 keeps today's size and wall with the old feel (dirt paths and clusters until stage 3).

## The first ten minutes (the First 10 tab)

What a new game does today, read from the code and measured on the map:
- Oswin's first talk sends you out twice before the roll: the purse camp is 160 tiles north (the words say "east"), the net 71 tiles south-west.
- The journal's first group lists only those two.
- Pia, 24 tiles north on the camp's road, is silent until the twin's library visit (all errands or 25 minutes), so the roll comes at about 15 minutes.
- Tilda's "next door" armory is 38 tiles across the Green.
- Nothing teaches B8's two marks.

Three proposals:
- **A**, a light touch: Pia on first pass, her lesson in the journal, Oswin mentions her, the words fixed. About 1 day.
- **B**, recommended: "ready in the village, then out" — Brask, Pia (moved inside the north gate, pins in the village), Runa and the twin first; then the purse and the net; the journal in two groups. About 2 days.
- **C**, a training day at the Masters' Yard moved inside the wall. About 3–4 days and 2–3 paintings.

## Animated heroes and bosses (F1, the Anim tab)

- `tools/anim/anim_plan.py` → 680 requests (`sprites/anim/requests/<wave>/<char>/<move>_<facing>/start.jpg` + PROMPT.txt). The plan is made on the PC and not committed.
- `anim_run.ps1/.mjs` (Gemini, 3 at a time, resume, log) and `anim_cut.py` (key out, loop or one-shot, 8–16 frames, contact sheets).
- Waves (estimates, not financial advice):

| Wave | Who | Clips | ≈ cost |
|---|---|---|---|
| H | heroes | 126 | $35 |
| G | realm guardians | 45 | $13 |
| M | mage masters | 80 | $22 |
| C | castle wardens | 68 | $19 |
| I | isle and volcano bosses | 74 | $21 |
| F | forge-masters, Surtharn, Solmyrk | 126 | $35 |
| E | evolved forms | 161 | $45 |
| All | | 680 | ≈ $190 |

## The crypt

Its own tab. Why the tanks still look wrong: a small mid-fight sprite tinted on a glow, a flat tank. Three options:
- **C1**, recommended: 8 paintings of each guardian floating in a round tank of blue light — `crypt175.txt`, `07zt68-art-r175.js`.
- **C2**: one painted tank with the sprite inside it.
- **C3**: code only, with the Tome portraits.

Also a plan for all bosses at later stages: 16 mage-master tanks round the well at stage 4, castle and isle niches at stage 5.

## For Kris to run

`.\tools\run_pending.ps1` lists and runs every outstanding request in order, asking before each step:

1. redo174
2. r174
3. crypt175
4. the opening's 3 clips
5. flow.py --scene opening
6. omni_flow 01_opening_both
7. anim H -Max 6
8. anim H

## Tests

`tests/test_round175.py`: every floor of A/B/C has a path (11 sites incl. the forge, Muspelheim, the citadel); the Monolith's rectangle; the Crimson Spire narrowing; A kept until a pick; the title's two buttons with no save; Oswin's line; the crypt list; the animation plan; the Lab's 19 tabs and blobs.

## Round 175c–d: feedback everywhere, US spelling, the rig back

- **Feedback (Kris: "make sure every input has a place for feedback"):** every section of every theme tab has ✓ ? ✗ and a feedback box, every picture in a group has its own note, and every tab ends with "Anything else for this tab". The yellow counts still count only my questions.
- **US spelling** in the new tabs, tools and this doc (Harbor, color, center, gray). The Harbor tab is renamed.
- **The rig (Kris: "what about the wire figure improvements and bone model that we developed?")** — our own cut-out rig (rounds 155–157, ✓ round 157) had dropped off the lists after round 160. It has its own **Rig** tab now (20 tabs) with its history and round 156's video, and the next step built: `tools/rig175/rig_bones.py` cuts the side-view painting into six parts on a bone model (root → hips → spine → neck → head; front and back legs; front and back arms) and makes idle, walk, attack, cast, hurt and cheer from one painting, shown beside today's frames and as a **wire figure** (the bones and joints over the painting). The walk is the strongest. Raised arms leave a gap and the idle painting has no sword, because the painting was never drawn in parts. Proposals: R1 the rig for every character without smooth frames (villagers, NPCs, waiting monsters; Gemini stays for heroes and bosses); R2 the heroes by rig instead of Gemini; R3 paint each hero once as a parts sheet so nothing gaps; R4 elbows and knees, and front and back facings.

## Round 175e: the town back to round 163, and three play fixes

- **The town (Kris: "the old town layout was much better … revert back to the before town, and then we can slowly build in some of the improvements"):** `07l-village-runic.js` is the round-163 village again (git ed995a0), `VILLAGE_RMAX` 48. Kept because the game needs them, placed for the old town: the Relic Hall beside your house, the clock tower on the north road, the Masters' Yard just outside the west wall, Vela's Lookout. Ported but off until picked (`VR.f175`): the windmill from the start, the roads by stage, Hallvard's projects in the streets. The world was re-baked.
- **The Lab's Town tab** is rebuilt as one item at a time:
  - what the game has now, and a check of every mechanic tied to the town;
  - then twelve improvements, each with how it would go into the old town and a picture where one could be made: the windmill, the roads, Hallvard's projects (pictures from the game with each switched on), the long pier, the Relic Hall and the clock tower spots, the yard, a fountain square, growing past the wall at stage 5, named quarters, ring streets, larger houses.
- **Tab must be pressed:** Phaser's JustDown stayed true from any unused Tab press, so the next site or building door took you in (and past the site screen). A Tab now counts only within 0.4 s of the key (`27zzzz6-r175e.js`, ZFIX175).
- **The invisible hero:** Mira's lift ride (round 173) is the only code that hides the hero; if its timer stopped, the hero stayed hidden. The ride is now guarded, a stuck ride is cleared, and a hero hidden for more than 1.5 s outside a ride is shown again, with a "ZFIX175" console line naming the state.
- **Oswin and Pia:** the roll lessons were spoken in Oswin's voice and picture; they are Pia's now. Oswin's first talk tells you about her, and she waves the first time you pass her after it.
- **Side sites:** Kris noted "you get rewards for just defeating a few monsters". The twelve side sites end with a realm elite and its kin, not a boss of their own. Proposals G1 (12 painted guardians), G2 (the elite made a real boss fight now) and G3 (both) are in the Fixes tab.

## Round 175f: the first ten minutes play-tested, the town's growth and seasons audited

Kris: "now that we've gone back to the old village, i want us to play-test as well to make sure we have the first 10 minutes still all lined up, and highlight any potential inconsistencies as well improvement opportunities, and then go through all the current town growth and seasonal mechanics, making sure this all works".

**The play-test.** A script played a new game step by step (opening, first walk and lessons on). It logged every line, card, notice, journal row and gold-arrow target, and measured each walk as a path search on the map (hero 4.7 tiles/s).

- **Timeline:** about 11 minutes for a player who goes straight from step to step:
  - opening 1:30;
  - Oswin on the Green;
  - the wolf at 2:00;
  - the guild talk at 2:40;
  - Runa at 4:10;
  - Pia and the roll at 4:40;
  - the camp at 5:40 (144 tiles out);
  - Iva at 7:00 (194 tiles back);
  - the sword and Brask at 8:00;
  - the net, Nell and Rolf at 8:50;
  - the library at 10:30.
- **Fixed** (`27zzzo-first170.js`, `21v-first-walk.js`, `21q2-journal.js`, `21v2-first-win.js`, `21u-oswin.js`):
  - **Oswin's errands:** Oswin asked you to buy a 40 g sword while you had 6 g. His errands now run purse first, then the sword, and he reads the shop's price (35 g).
  - **Gold arrow:** during the first lessons it pointed at a sigil quarter 370 tiles away. It now points at Oswin.
  - **Journal:** it listed Pia before anyone had named her.
  - **Wolf's card:** it asked for a roll you had not learned yet.
  - **Tilda:** she said "next door" for the armory, which is across the Green.
  - **Pia:** her hail mentioned "the new sword", and she introduced herself twice.
  - **Spelling:** British spellings in game text (harbour, Practise, greyed) are now US.
- **Proposals P1–P4 (First 10 tab):**
  - P1: a camp placed on purpose about 45 tiles out on the east road.
  - P2: the arrow after the library goes to the nearest open sigil quarter, not the far boss dungeon.
  - P3: a fixed spot for Pia. Her spot now depends on the window height.
  - P4: a small meadow for her.

**The town audit.** Stages 1–5 were loaded one by one. At each stage, one builder was freed during play, the season's whole slate was funded, and the town was photographed. Growth, landmarks, the Masters' Yard rings (one per castle), slate effects and set pieces all work, with no errors.

Fixed (`27zzzz7-r175f.js` ZR175F, `27zzzi-r166.js`):
- **Hallvard's slate** follows the world's season and its names. His "Bloom" had come with Solmyrk while the world stayed in winter.
- **Festival projects:** each festival's set piece now stands once its project is funded. Before, the pieces stood for free and the projects went only into the Ledger. The switch is `ZR175F.fest`.
- **The Masters' Yard band** (38–45 tiles west, outside the old town) is now a safe spot. It sat where monsters begin, and a goblin stood beside the rings.
- **Set pieces and buildings:** set pieces keep out of buildings, their roofs and their doorsteps. The Harvest Arch had stood in the General Shop's door and now spans the east road. The Lantern Arch had covered a house.
- **Pia and the clock tower:** Pia keeps clear of the clock tower, which rises on her spot at stage 3.
- **Size-B leftovers:** these were put back to the old town:
  - the world map's village circle;
  - the gate lamps;
  - the market spot;
  - the quay start for the Fire Ship;
  - Hallvard's slates now show in the streets by default.

Questions A1–A3 (Build tab):
- A1: keep the paid festivals?
- A2: move the Maypole or the Lantern Arch?
- A3: paint the 14 slate projects that still change nothing visible, or trim the slates?

`tests/test_round175.py` has five new checks for these fixes.
