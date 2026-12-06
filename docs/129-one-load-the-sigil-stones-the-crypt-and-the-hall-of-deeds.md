# 129 — Round 166: one load, the crashes found, the sigil stones built, the crypt you walk into, the Hall of Deeds' altar

Kris, this round: "for the crashes, this is worrisome … if we spread the city out"; the title's button text and the logo's glow; "Requests are in". During the round he added:
- the load analysis;
- the benchmark result;
- the sleeping outline;
- the Hall of Deeds (the dialogue, the altar and trophies, clickable tapestry, zoom);
- the round-165 feedback;
- the rugs;
- the quest sheets for the sigil stones;
- "can't click and select a quest";
- the inventory gauges flashing;
- the crypt as a level;
- the ? badge and its painting;
- painted roads;
- snow melt (the land and the windmill);
- the missing first wolf, the still lamb, the sheep vanishing on pause;
- the old blue rune lines.

Lab: the new **"Round 166"** tab.

## The load audit

Measured in the test browser on the build machine (software graphics, local files). The seconds are longer than on a real PC; before and after are on the same machine.

| Load | Before | After |
|---|---|---|
| The title appears | 11.3 s (it waited for all 190 scenery pages; after 20 s on a slow device the old pixel title stood in) | 1.4 s (its own pages first, alone; the rest six at a time). The old title is never shown again. |
| Choice to play | Two loading screens, then the world for ~4 s, then the saga card on top | One screen and one bar (`ZR166.one`) until the first screen is truly painted, with the saga card already up when it lifts. Before the world opens: 8.1 s → 3.2 s here. The painting itself takes as long as before; the saga card used to cut it short. |
| Main thread at start | One 8.8 s freeze: every page decoded into a bitmap for the paint workers | No freeze over 2.3 s (the world being built) |
| Paint workers' memory | Every page × every worker: up to 227 × 16 MB × 2 workers, 6 GB and more late in the game | 18–22 pages each (≈300–350 MB) |
| Crash test (walk through all four realms) | Crashed at stage 2 and stage 5 | No crash |
| Inventory gauges | Old drawn gauges, then the painted ones | Painted from the first open (measured at start) |
| Saga card | 2.6 s after the world appeared, even over a site's loading screen | During the one load |
| Tips | Sites' loading screens only | Every loading screen, every 7 s, with "Your road: …" among them (36 tips) |

**The cause of the crashes.** The paint workers (05c2) were sent every scenery page as a decoded bitmap, copied to each worker. The town's density was not the cause.
- Now a worker asks for the pages a chunk uses (`need` → `feed` → `rerun`). Pages are handed over (transferred) rather than copied.
- The pages used last time (`zeldara_wp_pages`) and a default list (`ZWP.DEF`) are handed over at the start.
- `ZWP.LAZY` is the switch.

**Proposals in the Lab** (for ✓):
- pictures by place: about 100 MB less before play, an estimate;
- boss figures when needed (7 MB);
- the 20 logo candidates out;
- a site waits only for its own pages;
- pictures kept between visits;
- smaller pages.

**The benchmark.** The 31–112 s "frames" were the tab being hidden: the browser stops drawing a tab that is not in front.
- A part measured while hidden now starts again once the tab is back in front.
- The report names its round.

## This round's asks, done

| Ask | Done |
|---|---|
| Title text centred | The words sit on the middle of the grey field (52.7 % down, measured), centred by the letters' ink (`ZT162.btn`). |
| Logo glow on the edges only | A halo with the logo cut out of it, drawn behind (`ZR166.halo`). The sweep through the letters is retired. |
| Outline while sleeping | Hidden when you lie down (`BuildingScene._rest` / `update`). |
| Hall of Deeds dialogue | The twin's lines are in the dialogue box: the Hall of Deeds' three, and four more of the twin's lines elsewhere. |
| Hall of Deeds altar and tapestry | `27zzzl-hall166.js`, details below. |
| Journal clicks | The dialogue layer (`#zdlg`) took every click. Now only its box does. |
| Saga for the sigil stones | Four quarters, then the door (below). |
| Rugs | 70 % of their size. Furniture that overlapped moves beside the rug; a centred table keeps its chairs (`ZR166.fitRugs`). |
| The first wolf | Brought back near the pen whenever the step waits for one. |
| The still lamb; sheep on pause | The lamb is gone. The atlas tidy-up no longer hides pictures while paused. |
| Snow melt | `lt_snow_a/b` are out of the thaw set. The thaw keeps the summer windmill. |
| Blue rune lines | `ZLEY_OFF`: the ley lines are no longer painted. |
| The ? | The count sits on a rune-stone badge in the rune lettering. The painted ? is asked (`ui_help_q`). |
| Painted roads | No lag: the ground is painted once into each chunk. Six pieces are asked to try. |
| The crypt | `27zzzk-crypt166.js`, details below. |

**The Hall of Deeds altar and tapestry** (`27zzzl-hall166.js`):
- A wide altar with four places, one per difficulty.
- Each place shows the count of sites cleared at that difficulty. At 0 it shows the faint mark; from 1 a trophy, with a new size at 1, 5, 10, 15 and 20.
- Each clear's record is kept in `ps.deeds`.
- Click the tapestry to see it whole; click a roundel for that site's card.
- The altar and the 20 trophies are asked.

**The crypt** (`27zzzk-crypt166.js`):
- Tab at its door to walk in. The round chamber is painted at five stages.
- Each guardian you have beaten stands in its alcove, greyed, with its medal plaque.
- Tab at an alcove to face that guardian's echo.
- The rune well keeps the old list and friends' codes.
- The far door opens after the end.
- The gauntlet comes next.

## Round 165's notes

| Note | Done |
|---|---|
| Clock hands not centred | `ZC165.FACE` = [0.5, 0.57, 0.2], measured on the hands-free face (now in). |
| Relic Hall next to Zola's house | Its lot is near (−7, 7), beside the twins' house. |
| Harbour pieces; World-Tree longship | Asked. `bo3_worldtree` is used the moment it is in. The notch stays at the pier's end. |
| Harbour site: a longer dock | `dk3_long` is asked. |
| Sigil stones: island stone always at the familiar isle; a video | Built that way. The video is in the Lab. |
| Season ✓ | The pieces stand in place (`ZR166.ssTick`): Maypole and Yule Tree on the Green's south lawn, Fire Ship by the quay, Harvest Arch at the market, Lantern Arch on Clock Square. They are lit at night. |
| Fund ✓ | The Planner, the board and the ledger are next. |

## The sigil stones (`27zzzj-sigil166.js`)

- **The quarters.** 1: the boss dungeon. 2: any mage tower of the realm. 3: one side site, chosen once per saga. 4: the familiar isle.
- **The hints.** The other two side guardians name the side site and the isle as they fall.
- **The pop-up.** The stone with the quarters you hold; the new one flies in and locks; "n of 4".
- **The door.**
  - The realm tower is shut (`_bossSiteGate`) until all four quarters are in.
  - The first time it stops you, Oswin explains.
  - With all four, the door opens in a short scene.
- **The journal's Saga.** The four quarters replace "clear its three treasure sites". The dungeon step folds into quarter 1.
- **Old saves.** Quarters already earned are given quietly; a won tower counts as whole.

## Paintings asked — `r166.txt` (10 sheets, 37 pictures)

- the wide altar and 20 trophies;
- the ? rune-stone;
- pier pieces;
- the long island dock;
- the World-Tree longship;
- six road pieces.

## Kept

| What | When |
|---|---|
| The Planner, board and Town Ledger | r167 |
| The town re-laid at the size picked (A/B/C in the Lab) | r167 |
| The crypt's gauntlet | r167 |
| Every site to its layout at +50 % | r167 |
| The Relic Hall's room | r167 |
| The geese and cranes | when their clips are in |
| The remaining puzzles; the end | r167–r168 |
