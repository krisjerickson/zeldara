# The Quests of Zola and Zoldor — the Game Bible (what the game is, and how to test every part of it)

*Started Dec 22, 2026 (round 178c). Kept current by the `zola-game-bible-update` skill after every round; read by the nightly deep play-test (`zola-deep-playtest`). Project copy: `claude/148-the-game-bible.md`.*

**How to read this.** Each element has an ID, what it should be (**Expect** — Kris's decisions, with the round they came from), how to test it (**Test**), and what has gone wrong before (**Past** — Kris's own play-test notes; every one of them is a regression check, listed in full in §R). Test methods:

- **[S] state** — read the game's state in the test browser (`tests/harness.py`, `g.js(...)`): positions, depths, flags, counts.
- **[V] visual** — take a screenshot (deviceScaleFactor 1 for checks) and *look at it* with the image tools, against the Expect line. A visual check is not passed by a state check.
- **[T] timing** — measure with `performance.now()` / frame times; the test browser draws in software (~2–3 fps), so compare against its own baseline, and use Kris's PC (built-in browser, `?perf=1` / F9) for real frame rates.
- **[F] flow** — play a path through, step by step, as a player would (keys, Tab, menus), and check every screen on the way.
- **[B] balance** — numbers: damage, health, gold, XP, time to clear, against the tables named.
- **[A] art** — the art rules (§M) applied to every picture on screen.

Severity for findings: **S1** blocks play or loses progress · **S2** wrong behaviour / clearly broken look · **S3** polish · **S4** idea.

---

## A — Start, menus, saves

| ID | Element | Expect | Test | Past |
|---|---|---|---|---|
| A1 | Home page (/) and title | Next.js home "World Tree Veil" (black, runes, aurora, slow glows, shooting stars); /play = game, /lab = Lab. Painted title with the World Tree, waterfalls, aurora, rune glow, windmill turning clockwise, fish leap, creatures (fox, hare, owl, deer) in small realistic loops, geese in flocks of 8–12 in an uneven V that never overlap (a straggler catches up), and a line of three cranes; three bird crossings a minute (geese, cranes, geese) | [V] title at 0 s, 20 s, 60 s; [S] flock size per pass; [S] no two birds touch (every 0.1 s over 2 min); [T] time to first frame | R-12, R-13, R-74 |
| A2 | New player / Returning player | Both buttons always shown; Returning player with no saves opens New player | [F] fresh browser and with saves | R-14 |
| A3 | Save slots | Six slots per profile; Export/Import save codes (ZLD1:); autosaves at story beats | [F] save, reload, load each slot; export → import | R-15 (tips said three) |
| A4 | Loading screens | Painted picture per place, a true tip (§A5), no spinning rune ring | [V] every loading screen kind (new game, site, floor, island, forge) | R-16 |
| A5 | Loading tips | One list (27zzzzS-tips178), every tip true for the game as it plays now; updated every round (zola-tips-update) | [S] `tests/test_tips.py`; read each tip against this Bible | R-15 |
| A6 | Pause panel (Esc) | One panel: Map & Quests · Inventory · Skills & Familiars · Mounts · Tome · Sound · Controls · Dev; the world waits | [F] open/close from every scene; game time frozen | — |
| A7 | Help ❓ | Next step on your path, every tip given so far | [F] from the start and mid-game | — |
| A8 | Full screen ⛶ | Keeps Windows key and Esc in the game; hold Esc to leave | [F] | — |
| A10 | Esc on any screen | Esc closes the screen in front (site screen, harbor screen, door choice) and never opens the pause panel on top of it | [F] Esc on each screen | R-67 |
| A9 | "Paused" tag | Shows only while something really pauses the game, and goes away when it closes | [S] `_openOverlays()` vs the tag, after every overlay closes | R-41 |

## B — The hero

| ID | Element | Expect | Test | Past |
|---|---|---|---|---|
| B1 | Heroes | Zola (auburn twin braids, headband with teal gem, fur-collared teal mantle) and Zoldor; chosen at New Game; painted frames, Gemini animations | [V] both heroes, all four facings, idle/walk/run | — |
| B2 | Movement | 8 directions, smooth; sprint skill from the castles; no sticking on edges | [F] walk loops in village, world, site; [S] position over time | — |
| B3 | Attack and target ring | Gold ring marks the foe you will hit; hold to charge; direction while holding switches | [F] fight 3 foes | — |
| B4 | Bow, ammo, spells, mana | Each fires its painted projectile (Heavy Bodkin arrows, Solid Elements spells); Meteor and Time-slow cast with the staff in hand, Zola casts like Zoldor | [V] each cast, both heroes | — |
| B5 | Skills from castle teachers; the roll | Sprint, Whirlwind, Petal Step … each with its animation. The roll (Alt) works while a direction key is held, in that direction | [F] each skill once; roll with each arrow and WASD key held | R-65 |
| B6 | Hero colour integrity | The hero never takes on the colour of a glow, lamp or story light; pale/green-white/blue wash is a bug | [V] hero at every lit door, crypt, apothecary, harbor, island lamps, mine; [S] no ADD-blend object above the hero's depth overlapping him | R-1, R-2, R-47 |
| B7 | Hidden hero outline | Behind anything (roof, tree, pillar, wall, cart, boulder, boss) the covered part is hidden and a light-blue outline shows where he is — in the world, buildings, sites, Hall of Deeds | [V] walk behind one thing of each kind in each scene | R-33, R-37 |
| B8 | Health | Hit points today; hearts study pending (Lab) — minimum hit ¼–⅕ heart proposed | [B] damage taken per realm | — |
| B9 | Death | Trace-the-rune pop-up only; nothing else stacks on it; respawn rules | [F] die in world, site, boss | R-17 |
| B10 | Level and XP | XP to level = `_xpNeed` (300 × level, 400 × from 15); each realm caps the level until its master builder is free | [B] XP per kill/site; [S] cap | R-44 |
| B11 | Inventory, potions, food | I opens it; the world waits; pick up food (Tab) | [F] eat, drink, pick up island meat | R-25 |
| B12 | Bed: sleep | At home, Tab at the home's own bed (no canopy, no pillars): bed in, sleep, bed out from Gemini clips made with that bed and the hero at his in-game size (27zzzzZA plays them only over the bed they show; until then the round-44 sleep); lights down while asleep; wakes healed; the game saves | [V] the three moves over the painted bed, the hero the same person and size throughout, no double hero | R-18, R-76 |

## C — The open world

| ID | Element | Expect | Test | Past |
|---|---|---|---|---|
| C1 | The world | 1200 × 1200 tiles, baked (`world.bin.gz`, hash in build); four realms Gildenmark, Fernheim, Cragland, Cinderheim round Mirror Lake and Mirrowby | [S] bake hash = build hash ("SAME WORLD") | — |
| C2 | Painted ground | Painted textures inside soft kind shapes; outlines only where materials meet | [V] a screenshot per realm | — |
| C3 | No light lines | No white stair-step lines on grass/sand/sea; no pulsing white foam lines on banks | [V] the harbor, lake shores, terraces, the sea | R-3, R-4 |
| C4 | Water | Ripples, rolling sea waves; no rim | [V] | R-3 |
| C5 | Cliffs and height | Walls with height, cliff faces, overhang lips | [V] | — |
| C6 | Depth sorting | In front of anything you stand in front of; behind what you are behind; never on top of a roof or wall | [V][S] walk round each building kind, tree, rock, harbor | R-5, R-29 |
| C7 | Collision | Painted things are solid where drawn (harbor, forge pictures, site entrances); you can walk behind tall things | [F] walk into each from 4 sides | R-5, R-29, R-34 |
| C8 | Critters | Butterflies, dragonflies, crows, gulls and the void's bat swarm flap with their Gemini loops (16–47 frames at 24 fps, 27zzzzZ9-crit178, assets/critters); fish, frogs, crabs move smoothly; no choppy 3-frame loops | [V] record 3 s each; sized like the painted figure | R-26 |
| C9 | Seasons | Thaw → … ; trees, ground grade, seasonal air (petals, leaves, flakes) painted; outdoor only | [V] each season (`?season=`) | R-20, R-21 |
| C10 | Theme layer (CSS leaves) | Only out in the world/isles, never indoors, underground, in sites, or behind a door's choice; painted leaves | [S] `#ambient-layer` visibility in every scene | R-20, R-21 |
| C11 | Day and night | Night falls; the watchman walks; lamps light streets; calm lights (no flashing) | [V] dusk, night, dawn in the village and wild | R-27 |
| C12 | Lighting | Glows on one layer, batch; no washout on laptops (iGPU) | [V] + Kris's PC readout | R-1, R-27 |
| C13 | Waystones | Map opens; you travel to the chosen stone; village stone always open | [F] travel 3 stones | R-19 |
| C14 | Map, minimap, fog | Map shows realms, sites, mountains as impassable; minimap in the corner | [V] map per realm and on each isle | R-31 |
| C15 | Monsters in the world | Roam, chase, camps guard something, Alphas, bounties | [F][B] | — |
| C16 | Streaming | No visible unpainted chunks while walking; no hitch > 100 ms on Kris's PC | [T] walk a fixed loop; Kris's F9 readout | — |
| C17 | Region banners | The place banner and realm name on entering | [V] | — |

## D — Mirrowby, the village

| ID | Element | Expect | Test | Past |
|---|---|---|---|---|
| D1 | Village stages 1–5 | Grows one stage per master builder freed (Bram, Mira, Dunn, Vela): houses, harbour, shipyard, fountains, statues, lighthouse | [V] each stage (sandbox) | — |
| D2 | Every enterable building | Labeled, enterable from the front, a painted exterior; Tab prompt at the door: tavern, shop, home, forge, guild, armory, clothing, jeweler, apothecary (potion tower), merchant, stables, library, Mira's workshop, Glimmerhall, Hall of Deeds, Relic Hall, town hall, Smeltery | [F] enter and leave each; [V] label + exterior | R-46 |
| D3 | Interiors | 14 × 10 rooms dressed for their trade and the season, painted furniture (no wrong pieces such as cake cases on a relic table) | [V] every interior | R-42 |
| D4 | Your home | One room (the old second room removed), your bed, your twin's bed (Tab wakes them) | [F] | R-22 |
| D5 | The Relic Hall | Its own building beside your home from day one; inside: trophy wall (Tab to choose), three tables for relics, chest; out at the bottom to the village | [F][V] | R-38 |
| D6 | The Hall of Deeds | Tapestry of every site (click a roundel for its record), the altar with four trophies in its rings, pillars you walk behind, the door you leave by | [F][V] | R-35, R-36, R-37 |
| D7 | The crypt of echoes | Door on the Green (glow sits on the door, not over you); the chamber with the guardians in its windows; the rune well | [F][V] | R-2, R-20 |
| D8 | The Smeltery | Ruin → working; 300 px tall; own spot by water; its stream turns the wheel (wheel turning, faster while smelting) | [V] | R-23 |
| D9 | Mira's workshop and trays | Hearth trays from mountain metal (the mine chain) | [F] | — |
| D10 | Harbour and ships | Ships per stage moor by the piers; the harbor hut solid | [V] | R-5 |
| D11 | Village people | Oswin, Runa (board), Nell (pier), Hallvard (ledger), Rolf (tavern), Pia, the watchman, the fairy at the waystone; each with a painted portrait and voice in the dialogue box | [F] talk to each | — |
| D12 | Village fund and planning | The board, the ledger, funded upgrades appear | [F] | — |
| D13 | Festivals | The first three game-days of each new season (Thaw-fair, Midsummer Fires, Harvest Fires, Yule; the Blossom Feast after the end): games on the Green, a ribbon, the season's set piece once funded on Hallvard's board. Each season and festival has its verse (the book §5.6): after the season's banner, with the festival, on the festival board, and in the Saga under "The year's turning" (seasons seen only; 27zzzzZT) | [F]; [V] the verse card and the Saga block | R-165 |
| D14 | Village lights | Lamps by district, windows warm at night, no flicker storms | [V] at night | R-27 |
| D16 | Villagers stay in the village | Villagers' figures are only ever in the village. Allowed outside: Nell on her pier, Pia at her north-meadow camp, the fjord's folk, your twin on a quest walk, the watchman's round, a villager leading you on a set task. Words from afar come by dialogue box only (Kris, Dec 22) | [S] every `_villageNPCs` figure and Oswin's first-walk figure within village radius + 10 tiles while the hero is far away | R-64 |
| D17 | The World Tree on the Green | The tree emblem and its runes glow evenly (no strong pulsing), the whole tree lit; at night the Green is dark around the glow, not washed | [V] day and night | R-58, R-63, R-72 |
| D15 | Dialogue boxes | Rise in place (never from the bottom right), painted portrait, typing, Space next | [V] open 3 dialogues and capture the first 300 ms | R-39 |

## E — Adventure sites (towers, dungeons, side sites, mage towers, castles)

| ID | Element | Expect | Test | Past |
|---|---|---|---|---|
| E1 | Site screen | Tab at the door; painted picture; difficulty choice (last time here offered); no leaves behind it | [V][F] each kind | R-21, R-40 |
| E2 | Floor loading | Fast; no stall; no long black screen | [T] each floor change | R-24, R-41 |
| E3 | Floors and puzzles | Keys on the first floor, cabinets, sigil quarters, levers, verses; the Keeper holds the floor's key (not on Hearthside), guards round it | [F] clear a site at Wayfarer | R-41 |
| E4 | Stairs | Wait for Tab | [F] | R-28 |
| E5 | Secret rooms | Not visible on map, minimap or screen until their door opens | [V] map before/after | R-30 |
| E6 | Indoor light | Sconces every ~5 tiles, wisps; the room's exposure does not shift as you walk | [V] | R-32 |
| E7 | Monsters inside | Painted, moving with life; big foes breathe only (no fast pulsing labels) | [V] 2 s capture of a Keeper | R-31b |
| E8 | Bosses | Painted, right size (side guardians ×1.5), phases, painted FX only (no bare circles/dots), never stuck at fight start | [F] each boss once a week; [V] FX | R-33b, R-34b |
| E9 | Rewards | First-clear gold by kind (boss ×1.5, side/isle ×1, mage/castle ×0.75), relics, gear, glory marks | [B] | — |
| E10 | Leaving | Back in the world at the door; HUD restored | [F] | — |
| E11 | The rush | The chase/mob at the door by difficulty | [F] | — |
| E12 | Mine pieces (adit) | Rails flat on open floor under you; carts, rubble, timbers solid against back walls, never blocking a corridor; hidden-hero outline | [V][S] | R-43, R-44b, R-45 |

## F — Islands, sea, fjords

| ID | Element | Expect | Test | Past |
|---|---|---|---|---|
| F1 | Harbor voyage screen | Tab at a harbor lists every voyage of the realm (picture, kind, crossing time, been, description, painted backdrop) | [V][F] each realm | R-6 |
| F2 | Sailing | Longboat crossing, arrival at the dock | [F] | — |
| F3 | Familiar isles | Their own creatures, trader, well, captain, familiar | [F] | — |
| F4 | Castle isles | Castle on its isle, warden, teacher in chains, skill learned | [F] | — |
| F5 | The four fjords | Greyhollow (Gildenmark), Mistfall (Fernheim), Ironwall (Cragland), Ashmouth (Cinderheim) — each the castle isle it replaced, named so on the voyage screen. Pictures at village size (Mistfall, Ironwall and Ashmouth in their realm's look once painted, r1224; until then the Greyhollow pieces tinted); the mountain wall (cliff, gray on the map) round the mine and **all rock behind the mine's mouth, no water** (27zzzzZ5); the lift with no mini-game | [V][F] each fjord | R-31, R-42b, R-161, R-164 |
| F6 | The mines and the Bergmasters | Door picker over the mine's painting; floors with the realm's own pieces (its vein; pumps and the wheel at Mistfall, timbering at Ironwall, fire-setting at Ashmouth); the warden; then each fjord's own games (27zzzzZS): Greyhollow — the winch, fire and strike · Mistfall — pump the sump dry, knock for the hollow veins · Ironwall — prop the roof, sort ore from waste · Ashmouth — fire-set the rockfall, the cart switches; home with the Bergmaster, who teaches the castle's skill | [F] sandbox Ⅹ rows and ⛏ Fjords & mines (every fjord, every step) | R-40, R-41, R-43, R-164 |
| F7 | Smelting and the trays | The Smeltery works once any Bergmaster is home. Greyhollow: clamp, then bellows · Mistfall: the bellows · Ironwall: pour at straw-gold · Ashmouth: white heat (a hotter, narrower band). Each tray made by its Bergmaster and Mira together; the isle traders no longer sell any of the four metals; all four home → *The four masters* and the seal of the four hammers | [F] | R-164 |
| F8 | Island pickups | Food and loot have Tab prompts on isles too | [F] | R-25 |

## G — Combat and balance

| ID | Element | Expect | Test | Past |
|---|---|---|---|---|
| G1 | Elements | Fire, water, grass, earth, storm, shadow; the wheel, Bane / Weak / Resists / Warded, statuses — as told in the book §5.8; the Tome shows each foe's lines; weapon element damage applies only against a foe weak to it | [B]; the book §5.8 against `03b-elements.js` and `07rc` | R-166 |
| G2 | Difficulty at the doors | Hearthside / Wayfarer / Shieldbearer / Ragnarök per visit; the open world is Wayfarer | [B][F] | — |
| G3 | Monster scaling | By realm; Keeper scaling per floor (+25 % HP, +10 % hit) | [B] | — |
| G4 | Bosses' numbers | HP ×2 (r12) on top of earlier rises; hurtbox lower two-thirds; pulls and safe zones | [B] | — |
| G5 | Familiars | Damage by slot 100/60/40/25 %; file behind the hero; N chooses | [F][B] | — |
| G6 | Mounts | Each realm's boss dungeon wins its mount; riding painted | [F] | — |
| G7 | Weapons and forge tiers | Six lanes at Garrick's (blade before + one gem + gold), tiers by realm; two-element weapons from rare and paired gems; the Elemental Sovereign — the book §5.8 | [B] | R-166 |
| G8 | Gems, rings | Gems come from adventuring (guardians give their own element; chests the next realm's weakness; Alphas and elites; the jeweler one at a time for gold and Dungeon Coins); setting up to two elements on armor and jewelry — the book §5.8 | [B] | R-166 |
| G9 | Gold and shops | Prices, sell, buy back | [B] | — |
| G10 | Hit numbers | Float above hero/monsters; merge fast hits; Full/Minimal/Off | [V] | — |
| G12 | Spells | Spells are strong but must be aimed: no spell homes onto foes unless it is a seeker by design; damage per mana in line across a realm's tomes; no realm-1 spell far above the others (Kris, Dec 22: "arcane burst is overpowered … many spells are overpowered … always hit"). Built Dec 22 (27zzzzZE): bolts fly straight (Arcane Burst a ¼ curve); multi-bolt spells share 1.5× (two bolts 1.25×), the first bolt the most; about 2 per mana single-target, 1.55 area, Starfall 4; bosses resist ¼ of Arcane Burst; fight mana 1.0/s | [B] the spell table (dmg/cast, dmg/mana, dmg/s, homing) each run | R-66 |
| G11 | Time to clear | Each site within its planned time (Lab: site sizes) | [T] | — |

## H — Story and saga

| ID | Element | Expect | Test | Past |
|---|---|---|---|---|
| H1 | The first ten minutes | Oswin; the wolf at ~2:30 near the sheep and the lamb; three errands (shop→armory, camp→jeweler, net→tavern); twin at the library ~11:00 with the Tome and the Saga | [F] new game, 15 min | R-26b |
| H2 | Journal and Saga | Q: the Saga in order, side quests, ☆ makes current (gold arrow) | [F] | — |
| H3 | Spirits and bindstones | 40 spirits; the Binder; soulglass shards; lines join into the World Tree | [F] | — |
| H4 | Master builders | Bram, Mira, Dunn, Vela each free a realm and grow the village | [F] | — |
| H5 | Towers and sigil stones | Tower wants the sigil stone's four quarters; the dungeon is open from the start and wins the mount | [F] | — |
| H6 | Forges, Muspelheim, the Lodestar, Godsbane | Forges rise one by one; Muspelheim's gate wants four forge keys | [F] | — |
| H7 | Bifröst, Asgard, Solmyrk | The citadel; Solmyrk's three forms (light/dark balance) | [F] | — |
| H8 | The feast hall and the end | Odin and Freya freed; the rune-circle ending; after the end; credits paused | [F] | — |
| H9 | Rules of the telling | Gods are not named before they are freed; story timing 3 years apart × 4 + 16 | [S] text search of all lines | — |
| H10 | Twin moments | Hall of Deeds invitation, crypt door, library, wakes at home | [F] | — |
| H11 | Bergmaster cut-scenes | Before the walls (first landing on the fjord), The mountain wakes (Bergmaster freed), The first smelt (first ingot), The four masters (all four home); 18 panels with lines, each once (27zzzzZB-minecut178) | [V] each panel shows with its line; the game waits underneath | — |

## I — Cut-scenes, videos, title media

| ID | Element | Expect | Test | Past |
|---|---|---|---|---|
| I1 | Story panels (pn_*) | Painted, in order, no stray creatures (e.g. the lion), Zola style | [V][A] every panel | — |
| I2 | Flow / Gemini clips | Play smoothly, right length, no glitches, captions | [V] first, middle, last frame | — |
| I3 | Title clips | Waterfalls, aurora, rune glow, windmill, fish, birds | [V] | R-12 |

## J — HUD and interface

| ID | Element | Expect | Test | Past |
|---|---|---|---|---|
| J1 | HUD | Hearts/health, level, gold, slots; hidden in cut-scenes | [V] each scene | — |
| J2 | Prompts | Every Tab thing says "[Tab] …" at a fixed height (no pulsing); click/tap to interact | [V] | R-31b |
| J3 | Tome | Bestiary, relics, places, weapon wheel | [F] | — |
| J4 | Notifications | Speech-like notices become dialogue; nothing stacks on the death pop-up | [F] | R-17 |
| J5 | Phone layout | Touch controls, camera ×0.82, round buttons | [V] phone viewport | — |

## K — Sound

| ID | Element | Expect | Test | Past |
|---|---|---|---|---|
| K1 | Music | Per place, ≤ 125 BPM, Nordic folk | [S] tracks per scene | — |
| K2 | Effects and voices | Two takes per effect; dialogue blips; quiet when away | [S] | — |

## L — Latency, loading and lag (critical; Kris, Dec 24: "we are still having issues with lag throughout the game … this also comes up when doing complex battles like boss fights, and matters the most then. Make this a part of the Bible … a critical aspect of the game")

*Lag is judged in three places, because each one shows part of it:*
- *the **probes** (`tests/probe_walk.py`, `tests/probe_boss.py`, round 72's `probe_*.py`) time the game's own JavaScript per frame with the drawing switched off, and count the calls that stall (style recalcs, texture uploads, GPU read-backs). This is the part that is the same on every machine, scaled by CPU speed; the cloud's CPU is slower than Kris's.*
- *the **lag pass on Kris's graphics card** (`tests/vis/lag.py`, run by the PC's nightly GPU tour) measures real frames, walking and fighting.*
- *the in-game **F9 readout** (`?perf=1`, "Copy the last 10 s") on any real device.*

*A frame has 16.7 ms at 60 fps. Every rule below came from a measured cost; every new finding is added as a verse (L-v…), and every fix that holds becomes a rule (L-R…).*

### The budgets (what passes)

| ID | What | Passes when | Test |
|---|---|---|---|
| L-B1 | Walking (village and every realm) | On Kris's PC: 95 % of frames ≤ 20 ms, no frame over 50 ms. In the probe: the game's own work ≤ 4 ms a frame at the median, none over 33 ms once the ground is painted | `tests/vis/lag.py walk` on the GPU; `tests/probe_walk.py` |
| L-B2 | **Boss fights (matter most)** | On Kris's PC: 95 % of frames ≤ 25 ms, the worst ≤ 50 ms, from the first blow to the boss's fall. In the probe: no texture made, no GPU read-back, worst game step ≤ 33 ms | `tests/vis/lag.py boss`; `tests/probe_boss.py` (realm 4's dungeon boss, and one tower boss in rotation) |
| L-B3 | Arriving (waystone, door, isle) | The screen painted in ≤ 1.5 s on Kris's PC, under the curtain | `lag.py arrive` |
| L-B4 | Loading | Page to title ≤ 3 s, New Game to standing ≤ 5 s, a site floor ≤ 2 s (Kris's PC) | probe_boot; the daily pass's report |
| L-B5 | Memory | Graphics memory ≤ 150 MB in the village and ≤ 250 MB on a boss floor (iPhones close tabs above ~300 MB) | the probes' `textureMB` |
| L-B6 | The baked world is fresh | `world.bin.gz` matches the build (SAME WORLD). A stale bake is **S1** — see L-R3 | the build's warning; `python3 tests/bake_world.py` |

### Elements

| ID | Element | Expect | Test | Past |
|---|---|---|---|---|
| L1 | First screen | Ready before you see it (start curtain) | [T] | — |
| L2 | Floor and island loads | No long black screens; picker answers at once | [T] | R-24, R-40 |
| L3 | Frame rate | 60 fps on Kris's PC; smooth on a laptop with built-in graphics | [T] the GPU lag pass; Kris's F9 readout | R-201 |
| L4 | Console | No errors or warnings that repeat | [S] page errors in every run | — |
| L5 | Size | The Steam download within budget (ledger); no redundant files | [S] `dist/` sizes | — |
| L6 | Engine | Phaser 4 build plays the same | [F] | — |
| L7 | Desktop build | Zeldara-desktop builds after each push | [S] Actions run | — |
| L8 | World bake fresh | `world.bin.gz` matches the code (SAME WORLD) after every commit | [S] | R-70, R-201 |
| L9 | Walking lag | L-B1 | [T] | R-201 |
| L10 | Boss-fight lag | L-B2 | [T] | R-201 |
| L11 | Arrival | L-B3 | [T] | R-99 |
| L12 | Graphics memory | L-B5 | [S] | — |
| L13 | The worker painter | Always on (`ZWP.state` = ready) on every machine that has OffscreenCanvas, stale bake or not; `ZWP.stats.fb` (chunks painted on the main thread) stays 0 | [S] | R-201 |

### The rules (every change to the game keeps these)

- **L-R1 · The ground is painted off the main thread.** Every ground chunk is painted in Web Workers on OffscreenCanvas (`05c2` ZWP, round 72 P1). The main thread only mounts the finished picture.
- **L-R2 · The workers run even when the bake is stale** (Dec 24, `27zzzzZX`). The world the game generated is encoded once, under the start curtain (≈ 0.25 s), and handed to the workers. Before this, a stale bake switched the workers off without a word.
- **L-R3 · Re-bake after every change** to `src/js`, the atlas or the scenery index, a painting intake included (`python3 tests/bake_world.py`, then commit `assets/world/world.bin.gz`). The bake's hash covers every game file, so any change makes it stale. A stale bake means a slower New Game (the world generated, ≈ 3.5 s more). The nightly run checks it and re-bakes on its branch.
- **L-R4 · The first screen is ready before it shows** (the start curtain, `10c3`, round 72). Every chunk on screen and within 360 px is painted and mounted, the painted sheets are in, and the nearby monsters are awake.
- **L-R5 · Make it before it is needed.** No texture is created, cut from a page or decoded in a frame that matters.
  - On a last floor, the fx pages are decoded ahead (`img.decode`, off the main thread) and the boss effects (`bfx_*`) are made one a frame while you walk in (Dec 24).
  - The same goes for critter and water-animation textures (proposal L-P3).
- **L-R6 · No GPU read-back in play.** No `readPixels` and no `getImageData` on a WebGL canvas: each one waits for the graphics card to finish.
  - The old behind-things outline did this every frame (round 46, the one-second hitch over gardens).
  - The lighting's auto-exposure (`27zzy` ZQF157) reads 9 patches every 3 s. It is skipped while a boss is within ~900 px (Dec 24).
- **L-R7 · Spread the arrivals.**
  - A chunk's first 40 pictures mount in the frame it arrives, the rest about 3 ms a frame after (round 72 P3).
  - Monsters wake at most 3 a frame (P5).
  - The painter's slices stop at the frame's deadline.
- **L-R8 · Don't draw what can't be seen.**
  - Off-screen objects are culled (`WR_CULL`, round 45).
  - Off-screen chunks skip wind and animals (round 44).
  - All glows sit on one layer so they batch (round 45).
- **L-R9 · Ask the page once a frame.**
  - No game code looks up elements or computes styles many times a frame.
  - "Is any menu open?" (`_openOverlays`) is answered once a frame, from kept element references (Dec 24: 375 → 48 `getElementById` calls a frame).
  - The HUD writes to the page only when a value changes (proposal L-P5 for `_emitUI`).
- **L-R10 · Static things are listed once.** Building footprints, walls and collision rectangles are computed once per world (or when it changes), never per call per frame (Dec 24: `ZR166.inBld`, 2 ms a frame → off the list).
- **L-R11 · Loops touch only what needs it.**
  - A per-frame loop over all ~800 world monsters, props or tiles is a bug.
  - Loop over the awake or near ones, or over a list kept up to date (Dec 24: `_heroStatusTick` walks only burning or slowed monsters on the overworld).
- **L-R12 · Darkness and light maps are small and cheap.**
  - Site darkness is a quarter-resolution canvas with no render passes (round 49).
  - Fog is one pixel per tile, redrawn only when you uncover more.
  - A canvas re-uploaded every frame is a cost to justify (finding L-v7).
- **L-R13 · Load textures when they are needed, and let them go** (round 72 P4, round 166 memory audit).
  - Scenery pages go to a worker only when a chunk it paints uses them.
  - Boss and other-realm monster sheets are not held in the village (finding L-v8).
- **L-R14 · The world is built once** (round 72 P2). It is shipped as `world.bin.gz` and fetched while the title shows.
- **L-R15 · Phone mode** (round 72, `10c2`): a softer ground uploaded at half size, one worker, smaller painter slices, 6 chunks parked.
- **L-R16 · Every new per-frame system states its cost.** Its file header gives its milliseconds a frame in the probe. Anything over 0.5 ms a frame in `probe_walk.py` or `probe_boss.py` needs a reason in the header and a line here.

### How the play-test measures lag (every run)

1. **The probes:** `python3 tests/probe_walk.py` (the village, then two realms just after arriving) and `python3 tests/probe_boss.py` (realm 4's dungeon boss; a tower boss in rotation).
   - Record the median, 95th percentile and worst step.
   - Record the top 10 parts and the stalling calls a frame (style recalcs, `getElementById`, texture uploads, read-backs).
   - Any part that grew by 25 % or more since the last run is a finding.
2. **The GPU lag pass** on Kris's PC (`tests/vis/lag.py`: walk, boss, arrive), judged against L-B1–L-B3. The cloud run reads its numbers from zeldara-desktop and reports them as "on your GPU".
3. **The bake and the workers:** SAME WORLD, `ZWP.state` = ready, and `ZWP.stats.fb` = 0 after the walk.
4. **Report:** the lag table in the Lab's Playtest section, every run, with one new proposal at least (L-P…) or a note why none.

### Findings (verses; newest last)

- **L-v1 (Dec 24) · The stale bake was silently costing the worker painter.**
  - The bake's hash covers every game file and the painting indexes, so any commit or painting intake without a re-bake made it stale.
  - With a stale bake, the workers switched off and every ground chunk was painted on the main thread.
  - Probe, realm 1 just after arriving: game work 24 ms a frame at the median, 74 at the 95th percentile, worst 190.
  - Main thread after the fix: median 9.4, 95th 27, worst 45. Frames over 33 ms went from 24 to 1.
  - On main, 44cd61c and 63b7747 shipped stale bakes, and very likely 3c62bb0 too (re-baked from a cloud tree that also held the branch's file).
  - **Fixed** (L-R2), and L-R3 made a rule.
- **L-v2 (Dec 24) · About 375 `getElementById` calls a frame.** "Is any menu open?" was asked about 10 times a frame, and checked about 40 overlays each time. **Fixed**: 48 a frame (L-R9).
- **L-v3 (Dec 24) · `ZR166.inBld`: 2 ms a frame.** It ran about 8 times a frame, testing every world prop with a regular expression. **Fixed** (L-R10).
- **L-v4 (Dec 24) · `_heroStatusTick`: 2 ms a frame.** It walked all ~800 overworld monsters every frame. **Fixed** for the base loop (L-R11). The wrappers other modules hang on it still cost about 1 ms (L-P6).
- **L-v5 (Dec 24, boss) · A GPU read-back every 3 s mid-fight.** The lighting's auto-exposure did 9 `readPixels` every 3 s. **Fixed**: none during a boss fight (L-R6).
- **L-v6 (Dec 24, boss) · The first use of each boss effect cost up to 150 ms mid-fight.**
  - The effect was cut from an undecoded fx page.
  - **Fixed** (L-R5).
  - Surtvald, the Lava Titan (the Molten Isles), probe, game work: worst step 175 → 26 ms, frames over 33 ms 4–7 → 0, median 2.1 → 1.0 ms.
- **L-v7 (Dec 24, sites) · Two canvases re-uploaded to the graphics card every frame on a lit floor.**
  - The light map (640 × 360, `27zzw` fx156) and a 499 × 324 one.
  - About 0.4 Mpx a frame: 12 % of the fight's CPU in the test browser, and a steady upload on Kris's built-in graphics.
  - **Open:** L-P1.
- **L-v8 (Dec 24) · Graphics memory: 153 MB in the village, 313 MB on a boss floor.**
  - Realm 3 and 4 monster sheets and boss sheets (2048 px) are already loaded in the village.
  - **Open:** L-P2.
- **L-v9 (Dec 24) · Walking in the village costs about 10 ms a frame of steady game work** (test CPU, ground already painted):
  - `_movePlayer` 1.6–2.3 ms;
  - world monsters 1.6–2.1;
  - `_tickTravel` 1.2–1.4;
  - the outline 0.75–1.3;
  - `_emitUI` 0.64 (HUD writes every frame);
  - `_updateLife` 0.6;
  - `_runicTick` peaks of 69 ms.
  - **Open:** L-P4–L-P7.
- **L-v10 (Dec 24) · First-sight spikes.**
  - Animated water textures (`ZWE.animTex`): 150–380 ms.
  - Critter textures (`ZWE.critTex` / `ZScn.texture`): 318 ms.
  - Mounting a chunk: up to 630 ms when several arrive together.
  - **Open:** L-P3.
- **L-v11 (Dec 24, Kris's PC, Intel Iris Xe) · The GPU tour.**
  - 47–56 fps on the Green, and the night budget passes.
  - Two places never paint, on the GPU too: bridge_2 and the ground around Rimehall. Not slow painting: a fault (finding F2).
  - **Open:** L-P8.

### Proposals (biggest first; measured cost → expected effect)

| # | What | Effect | Effort |
|---|---|---|---|
| L-P1 | Light map at quarter resolution (it is blurred anyway), redrawn at 30 Hz unless a light moves fast | 4–8× less upload on every lit floor, boss floors included | small |
| L-P2 | Load monster and boss sheets per realm when you enter it (and on a boss floor), and release the others; a 150 MB cap with least-recently-used release | memory 153 → under 100 MB in the village; fewer stalls on built-in graphics | medium |
| L-P3 | Pre-warm water and critter textures under the start curtain and the arrival curtain; mount at most one chunk a frame when several are ready | removes the 150–630 ms first-sight spikes while walking | small–medium |
| L-P4 | `_tickTravel`, `_updateLife`, `_runicTick`: run at 10–20 Hz instead of every frame, or only near their objects | about 2–3 ms a frame back while walking | small |
| L-P5 | `_emitUI`: write to the HUD only when a value changes (a dirty flag per field) | about 0.6 ms a frame, and fewer style recalcs | small |
| L-P6 | Fold the wrappers on `_heroStatusTick` (and other per-frame wrappers stacked by later modules) into one registry that skips idle systems | about 1 ms a frame | medium |
| L-P7 | World monsters: a spatial grid, so collision and wake checks look only at the near cells | about 1–2 ms a frame in busy realms | medium |
| L-P8 | Find why bridge_2 and Rimehall's ground never paint (a worker error on a kind it lacks? a chunk job that never finishes?) | no blocky ground | small (investigate) |
| L-P9 | An automatic re-bake on Kris's PC: `paint.ps1` and the daily pass re-bake whenever the build says STALE | L-v1 can't come back | small |

## M — Art rules (apply to every picture)

| ID | Rule | Test |
|---|---|---|
| M1 | Everything painted — no leftover pixel art, bare circles or dots | [V] look for flat shapes in every screen |
| M2 | Zola cartoon style; never realistic people; no children other than Zola and Zoldor | [A] |
| M3 | No Hollow Knight / Silksong look-alikes; no valknut | [A] |
| M4 | Scale: buildings by the size ledger (tavern 197 px, Smeltery 300, Relic Hall 397); props at village scale on isles | [V][S] |
| M5 | Depth and height right everywhere (front/behind, on top of walls never) | [V] |
| M6 | Colours of the hero and NPCs true (no glow wash) | [V] |
| M7 | US English in every line | [S] text search |

## N — Sandbox and Lab

| ID | Element | Expect | Test |
|---|---|---|---|
| N1 | Every sandbox button works and does what it says (Level Up, travel, give, saga jumps, ⛏ Fjords & mines) | [F] press every button (`tests/test_saga_arcs.py` style) |
| N2 | The Lab | Every item has a feedback place; the "What still needs you" section is current | [V] |

---

## R — Kris's play-test notes (every one is a regression check)

*Each row: the note in Kris's words (shortened), the element, the fix, and the check that must keep passing. The nightly run re-tests all of them. Backfill: rows for rounds before 178 are being added from the round docs (claude/60–146) by the nightly runs, ten docs a night, until done. **Backfill so far (Dec 22): docs 99, 100, 101, 110, 114, 116, 119, 121, 123, 124. Next: 125–136, then 60–98, then 137–146.***

| # | Kris's note | Element | Fixed in | Check |
|---|---|---|---|---|
| R-1 | "still have times when you are turning different colors" (pale green-white at the potion tower) | B6 | 178c (story-glow wash on its building) | hero at every glowing door: no ADD above him |
| R-2 | "visual glitch when standing in front of the crypt" | B6, D7 | 178c (crypt glow follows its picture) | hero at the crypt door |
| R-3 | "pulsing white lines" (lakes, sea) | C3 | 178b | shore capture over 3 s |
| R-4 | "weird white lines … in the grass and in the ocean" | C3 | 178c (`?lines=1` old) | harbor and terraces |
| R-5 | "i dissappear behind the harbor … should always be in front … then i shouldn't be able to go any further" | C6, C7 | 178c | walk up to every harbor |
| R-6 | "when i tab at the harbor, i should have options … with a short description" | F1 | 178c | Tab at each harbor |
| R-12 | geese: "~8–12 in a flock" | A1 | 178b | title flock counts |
| R-13 | title animals in loops/size changes (r153) | A1 | 153–155 | title capture |
| R-14 | Returning player missing for new playtesters | A2 | 175h | fresh browser |
| R-15 | tips said 3 save slots | A5 | 178b | test_tips |
| R-16 | spinning rune circle on the loading screen | A4 | 178b | loading screens |
| R-17 | stuck under layered pop-ups at death | B9, J4 | 106 | death with dialogue queued |
| R-18 | Gemini bed/sleep/getting up | B12 | canopy clips retired Dec 22 (R-76); new clips: Zoldor first | bed clips |
| R-19 | waystone travel left you in place | C13 | 12 | travel |
| R-20 | "there shouldn't be leaves falling in the underground crypt (nor in any building)" | C10 | 178c | crypt, building, site |
| R-21 | leaves during the Gilded Adit's difficulty screen; needs a background | C10, E1 | 178c | picker |
| R-22 | the old hall from your home still there, stuck inside | D4 | 178b | home |
| R-23 | Smeltery too large; a stream and turning wheel | D8 | 178b, wheel taken in Dec 22 | Smeltery |
| R-24 | floors load slowly | E2 | 178b (preload, now off) | floor change time |
| R-25 | can't pick up the deer meat on the island | F8 | 178c | isle meat |
| R-26 | butterflies choppy; Gemini clips for fast creatures | C8 | in the game Dec 22 (cu1222) | — |
| R-26b | first wolf far from the sheep, flickering | H1 | 178b | first fight |
| R-27 | washout, fog, glows on the laptop (r121); calm lights (r124) | C11, C12 | 121–124 | night village |
| R-28 | stairs forced before Tab | E4 | 178b | stairs |
| R-29 | walking on top of the Hall of Deeds' door / wall | C6, D6 | 178c | Hall of Deeds |
| R-30 | secret room visible on the map first | E5 | 178b | map |
| R-31 | fjord pictures too large; no mountains/barrier on the map | F5 | 178c | fjord |
| R-31b | the Keeper's label pulsing ~5 Hz | E7, J2 | 178b | Keeper capture |
| R-32 | more indoor lights; exposure shifting | E6 | 178b | site rooms |
| R-33 | walk behind the Hall of Deeds' pillars | B7, D6 | 178c | pillars |
| R-33b | Magister Quillon's pixel circles | E8, M1 | 178b | boss FX |
| R-34 | "you walk right through these carts" | C7, E12 | 178c | adit carts |
| R-34b | Quillmoth: stuck at the start, too small | E8 | 178b | boss start |
| R-35 | altar too close to the tapestry, far from the chalice | D6 | 178c | altar |
| R-36 | (the room as a whole) "consider height, position, and if you are in front or behind things" | D6, M5 | 178c | full walk of the room |
| R-37 | light-blue outline when hidden, "like in the rest of the game" | B7 | 178c | behind things everywhere |
| R-38 | the Relic Hall missing as a building | D5 | 178c | Relic Hall |
| R-39 | dialogue boxes start bottom right, then snap | D15 | 178c | first frames of a dialogue |
| R-40 | stuck on the Gilded Adit's selection screen | E1, L2 | 178c (not reproduced; backdrop) | picker → floor 1 time |
| R-41 | stalled and paused at the Keeper | A9, E2 | 178c (preload off) | Keeper approach |
| R-42 | (found in testing) wrong furniture pieces from a stale atlas | D3 | — | interiors |
| R-42b | ore-lift balancing "weird, take it out" | F5 | 178c | lift |
| R-43 | rails on top of walls, going under them | E12 | 178c | adit |
| R-44 | sandbox Level Up didn't work | N1, B10 | 178c | Level Up |
| R-44b | "behind this stone, instead of it blocking your path" | E12 | 178c | adit rubble |
| R-45 | fjords not reachable from the sandbox | N1 | 178c | ⛏ row |
| R-46 | every enterable building gets a label (r175g) | D2 | 175g | labels |
| R-47 | hero washed pale by lights when lifted above them (found 178c) | B6 | 178c | hero colour on isles |
| R-48 | "stronger potions … a minimum of 15 % is OK, but not 30 %" (r101) | B11 | 101 | potion heals ≥ 15 % of max |
| R-49 | "the flames need to have very minor movement … rich outline" (r110) | E6, I3 | 110 | fires capture 2 s |
| R-50 | "the candelabras need to be off on the sides of the big open book instead of on the rug" (r116) | D3 | 116 | library interior (passed Dec 22) |
| R-51 | "we need light to follow the hero … way more light sources for the dungeons" (r119) | E6 | 119, 178b | sconce count, hero light |
| R-52 | "some weird choppiness" (r119, title) | A1 | 119– | title frames |
| R-53 | "You are also a little overlight and washed out" (r121, laptop) | B6, C12 | 121 | hero colour, on Kris's PC |
| R-54 | "a weird worm that pops up outside of the walls … remove all of the things that pop-up outside of where you can walk" (r121) | E7 | 121 | no foe on a wall tile (passed Dec 22, s1_dungeon) |
| R-55 | "objects that … provide light … become visible before you've cleared the fog of war" (r121) | E5, E6 | 121 | lights hidden in unexplored cells |
| R-56 | "i also don't like the live woman being shackled, it should be a spirit, and it should be moving" (r121) | H3, M2 | 121 | spirits at bindstones |
| R-57 | "pulsing is still too much" (r123) | C11, D14 | 123–124 | glow alpha range over 2 s |
| R-58 | "the entire tree should also glow, as well as the runes around the edge of the tree" (r123) | D17 | 123 | the Green, day and night |
| R-59 | "we also need more street lanterns" (r123) | D14 | 123 | lamps by district |
| R-60 | "the birds go too fast across the screen, and don't flap their wings enough" (r123) | A1 | 123– | title birds |
| R-61 | "the rate of flickering is too much … about 30% of the current speed … intensity difference should be less" (r124) | D14 | 124 | lamp flicker (passed Dec 22: no change seen over 60 frames) |
| R-62 | "i also don't see the new lanterns and street lights providing light yet" (r124) | D14 | 124 | lamp glows at night |
| R-63 | "the world tree needs to have an even light" (r124) | D17 | 124 | the Green |
| R-64 | "I noticed master oswin all the way at a tower … villagers stay in the village" (Dec 22) | D16 | play-test Dec 22 | Oswin waits at his guild when you are far |
| R-65 | "when clicking left arrow button and trying to roll, it doesn't seem to work, and you need to release the arrow key" (Dec 22) | B5 | Dec 22 (not reproduced; two safety nets) | roll with each key held |
| R-66 | "arcane burst is overpowered … many spells are overpowered … always hit monsters" (Dec 22) | G12 | built Dec 22 (P1, P2 first bolt most, P3, P4, P6) | spell table |
| R-74 | title geese overlapping, one far behind; come more often (Dec 22) | A1 | built Dec 22 (27zzzzZC) | no-touch check |
| R-75 | flyers always in one orientation look weird: 5 moves each, chained at random (Dec 22) | C8 | 20 clips asked | — |
| R-76 | bed: Zoldor shrinks in and out; Zola's changes size and form; no pillars or canopy (Dec 22) | B12 | canopy clips retired; new Zoldor start picture | bed clips |
| R-67 | (found Dec 22) Esc on the harbor's voyage screen opened the pause panel on top of it | A10, F1 | Dec 22 | Esc on every door screen |
| R-68 | (found Dec 22) a side tower's door said "free the captive craftsman. Reward: next region + 2 rings" | E1 | Dec 22 | side site, mage tower and castle lines |
| R-69 | (found Dec 22) the voyage list repeated "— a castle isle: its skill" after each kind | F1 | Dec 22 | voyage rows |
| R-70 | (found Dec 22) the world bake went stale after the paintings were taken in (new game would build the world again) | L8 | Dec 22 | SAME WORLD after every commit |
| R-71 | (found Dec 22) the Relic Hall's room is bare next to the others | D5 | open — painting suggested | Relic Hall interior |
| R-72 | (found Dec 22) at night the Green is washed pale green, hardly dark (test browser; to check on Kris's PC) | D17, C11 | open | night on the Green |
| R-73 | (found Dec 22) foes stand on the fjord's new mountain band | F5 | open | no foe on a cliff tile |
| R-201 | "we are still having issues with lag throughout the game, with lag happening even just when walking around the map … also comes up when doing complex battles like boss fights, and matters the most then" (Dec 24) | §L | Dec 24, in part (27zzzzZX + 09-hero-core; L-v1–L-v6); open: L-P1–L-P9 | probes and the GPU lag pass every run |

---

## How the nightly deep play-test uses this

1. Every night (or after a push), every **R** row and every element marked S1/S2 last time is re-tested.
2. Then a rotation: all of §A–§N over a week (about 15 elements a night), each with at least one [V] screenshot looked at, not only state checks.
3. A run that finds nothing is suspect: it must show the screenshots it judged and why each passed.
4. Findings go to the Lab's Playtest tab (each with its picture and a feedback box) and, when the fix is clear and safe, are fixed on a branch (PR) the same night.
5. New elements and new notes from Kris are added here by `zola-game-bible-update`.
6. **Every run measures lag** (§L): the walking and boss probes, the GPU lag pass, the bake and the workers; each new finding a verse (L-v…), each lasting fix a rule (L-R…).
