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

## Round 175g: Kris's Lab picks built — Proposal B, the town picks, G1

Kris left his Lab notes on Dec 16. Three questions were asked, and he picked:
- the shepherd pays for the sword;
- the west wall bulges out round the Masters' Yard;
- the monuments go in their own square by the Hall of Deeds.

**The first ten minutes, as Proposal B** (`27zzzz8-r175g.js`, ZB175):
- **The wolf:** after the third swing, Oswin leads you to the sheep pen. He walks ahead, waits for you, and stands by for the fight. The shepherd then pays 40 g.
- **Oswin's first talk:** "Before you set foot past the wall, ready your kit". Three teachers in the village, in any order:
  - the iron sword, then Brask;
  - Pia's pins and the roll;
  - your twin at the library, then the Hall of Deeds.

  Elder Runa comes first. She is the first journal row, the gold arrow's first target, and a ᛟ pin on the map.
- **Back to Oswin:** "You are ready" calls you back. His second talk gives the purse camp and Nell's net, the sigil-stone line, and the goal card.
- **The journal:** "Ready in the village" (5 rows), then "Beyond the wall" (2 rows).
- **Play-tested:** about 13 minutes straight through (an estimate), with every tool learned before the first camp.
- **P1:** Oswin's camp (c1_osw, the Overturned Merchant Cart) is placed 46 tiles out on the east road. It was 144, and it has no Alpha.
- **P2:** the realm's open sigil quarters are taken nearest first, measured from the village, with the boss dungeon last.
- **P3:** Pia stands at a fixed spot, (3, −29).
- **P4:** her meadow is asked as paintings.

**The town** (`07l` VR.f175, `27zzzz9-town175g.js` ZT175G, `27zzze-r162.js`):
- the windmill from stage 1, and the roads by stage;
- the west wall bulges to 47 tiles round the Masters' Yard, with a gate and towers (ZR175F keeps monsters out);
- the market square is taller (6 × 7), with the fountain in its middle;
- the Heroes' Square stands before the Hall of Deeds (stage 3 on), with the bloom slate's statues;
- quarter names show in the region name (the Green, the Old Heart, the Market, the Craft Yards, the Homes, the Harbor, the Heroes' Square, the Masters' Yard);
- labels on every place you can go into: the Relic Hall, the Glimmerhall, Mira's Workshop, Bram's yard, Dunn's hall, Nell's hut, the Masters' Yard;
- the size and the ring streets are unchanged;
- Hallvard's projects have new before/after pictures, each season shown at its own stage. The stage-5 statues are no longer free (the bloom slate adds them).

**G1** (ZG175): each of the twelve side sites ends with its own named guardian, with 1.6× the elite's health and 1.5× its reward. Examples: Quillmoth, the Page Warden; Sir Hollowhelm; Mother Mireshroom; Lunara, the Glass Heron; Gemback; Gnarlroot; Galewing; the Dusk Herald; Pillarbane; Ashmirror; Rumblehide; Coilmaw. The elite's figure stands in for each until its painting is in.

**Paint list r175g** (11 sheets, about $1, an estimate — not financial advice). It is step 9 in `tools/run_pending.ps1`:
- the long village pier as ONE painting at 45°;
- three side jetties;
- Pia's meadow (fence, gate, mat with pins, tent);
- six quarter signposts;
- the Heroes' Square monument and statue;
- the twelve guardians, two forms each.

Round 174's three whole-harbor-per-stage sheets are moved to `hb174.txt` and are not painted. r174 is now 18 sheets.

`tests/test_round175.py` has eight new checks for these changes.

## Round 175h: the rest of Kris's Lab notes (Dec 16), overnight

Kris: "almost all feedbacks are in! make sure to progress on all of this while i'm sleeping"; for the desktop build he picked Electron, in its own folder beside the game, and asked "how we keep these in sync, as i want the default build to be the html version so i can host it on vercel".

- **Hallvard's projects** (A1 keep the paid festivals, A2 the places are good, A3 "paint all these"): 12 painted pieces asked (r175h) and placed by `27zzzz9` ZT175H as each project is funded (the barn, the Relic Hall's cases, the slipway, bunting, glass windows on the homes, the bell, the crane, the gatehouses, the quay's sail loft, the hall's wing, the trophy hall, the gilded clock); the lighthouse now stands once funded. The round-175e "before/after" pictures were wrong (the town put the funded projects back before drawing); made again by funding on the board, each season at its stage.
- **The crypt** (C1, "less like a tank and more like a statue", with his picture of lit statue niches): crypt175 remade — each guardian a glowing blue crystal statue in an arched alcove, and the hall of alcoves (9 pictures).
- **Cuts:** the basket baby's hair auburn, the Glasswrights' Tale frame 5 (Sólveig as frame 4's apprentice, handing the pane to Zoldor) — redo175h; the Tale's words are in the Lab.
- **The World-Tree longship:** a tree spirit's bark face for its head, the five gems in its breast (r174 request changed).
- **The end** (`27zzzzB-end175.js` ZEND175, "let's build all this!"): the World Tree rises (the rising panels and Dunn's gift), the isle in Mirror Lake (wt_isle, glowing by night), Dunn's longboat at the pier — Tab to sail on any water, Tab to step ashore — the isle visit (Odin, Freya, your twin; full heal), and the open sea past the lake's outlet with the lighthouse islet, seal rocks, an islet, a whale and a wreck with the last chest. All from the round-146 paintings.
- **Sites** (`27zzzzC-sites175h.js` ZS175H): castle_q1_b takes B, the Ember Observatory C; the "A, but …" changes are made on each floor and checked: fewer, larger rooms (castle_q3_b, q4_c, isle_3, isle_4, the Crimson Spire's first two floors), lava or water flows with bridges (castle_q2_d, q4_c, q4_d, the Ember Cave, isle_3, isle_4), a frozen lake (Frozen Belfry), landings (castle_q2_d, q4_c, q4_d, the Ember Cave, the Observatory), larger rooms with pillars (Astral Spire), more secret doors (Hearthfire, Lightning Rod), rooms off the star-points (Scriptorium, Lightning Rod).
- **The rig** (R1, R3, R4; R2 both ways and a compare tab): Zoldor and Zola asked as parts sheets — side, front, back (rig175h).
- **Anim:** waves H, G and M first; every clip shown in the Lab as it comes in.
- **The desktop build:** `C:\Claude\games\Zeldara-desktop` (Electron, its own repo). The game stays only in Zeldara-v4 (Vercel stays the default); `npm run sync` builds it and copies dist/play in, with the Phaser engines from npm and the web commit in VERSION.json; desktop-only behavior goes in the game behind `window.ZDESK`.
- **Title:** recorded again — both buttons show.

### Round 175h, played and checked

- **The end, play-tested** with a finished save (`/tmp` probe, pictures in the Lab's End tab): the rising plays the next time you stand in the village with nothing open; Tab at the pier boards; the boat crossed the lake (395 steps, water only) to the isle; Tab there gave the three words and the heal; Tab at the wreck gave the chest. **Mirror Lake does not reach the sea over water** (falls and land on the river out), so `ZEND175.sea` finds the lake water nearest the coast as a fjord gate: "[Tab] Sail down the fjord to the open sea" fades you onto the ocean, and the same spot at sea takes you home. The old under-lake glow (`fx_lake_tree`, 110 tiles wide, round 73) fades to 0.16 once the tree stands on the isle — it drowned the isle.
- **A text fix found in the same play:** the freed spirits' line "The Cinderheim' cruellest Binder" (10x-mira) is now "Cinderheim's cruelest Binder"; "cruellest" also gone from the fairy lines and the docs (US spelling).
- **Sites:** before/after maps of all 15 in the Lab's Sites tab ("Your picks built"); every floor reachable from its way in, hidden doors counted.
- **Tests:** round 175 now 33 checks (the 175h block: the 14 changed sites keep a way through on every floor, the sea is found, the slate pieces are wired, the spirit line).
- **A fix from the old round-170 tests:** under Proposal B the gold arrow could still point at the shop, Brask or Pia for a player who has already finished a site (the B flags were set but "out" was not). The B arrow now stands down once any site is done. The three round-170 checks of the old three-errands flow are skipped (B replaced it; round 175 checks the new flow). Round 170 now: 8/9 (the known C:silverwood / C:observatory proposal floors). Round 172's C4 check (the meteor on Surtharn's Ward) failed once and passed on a rerun with a probe (the full 100): timing, not a change of ours.
