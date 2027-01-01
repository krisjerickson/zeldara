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
| D2 | Every enterable building | Labeled, enterable from the front, a painted exterior; Tab prompt at the door: tavern, shop, home, forge, guild, armory, clothing, jeweler, apothecary (potion tower), bakery (Benno’s; type `merchant` in code), stables, library, Mira's workshop, Glimmerhall, Hall of Deeds, Relic Hall, town hall, Smeltery | [F] enter and leave each; [V] label + exterior | R-46 |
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
| E13 | Boss arenas (Kris, Dec 27) | The site's last room is phase 1; later phases keep their own arenas. Every arena: a rectangular border (pits, moats and pillars only inside); at most 3 other monsters in it; the boss not there until you walk in — near the middle it gathers out of a rune circle in its own color (Gemini clips later, wave A); then the arena locks (a glowing rune wall neither you nor the monsters cross) and the camera comes 25% closer (1.6 → 2.0); the whole arena revealed. Boss heights (pick C): 30% smaller, held at 2–3× the hero, the last forms (Surtharn, Solmyrk) up to 4× | [S] `tests/test_arena1227.py`; [V] the locked arena | R-300 |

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
| M-R14 | A spell's light is cut from the magenta screen by un-mixing (alpha from the green channel for light, the hero solid in his own colours), never by the colour-distance key, and its box takes every pixel above 3 %: its faint glow and rays are never cut at a hard edge or left pink (Kris, Dec 31, Lab h2_1231) | [V] `tools/anim/anim_spellcut.py`; Lab compare |
| M-R15 | A flyer's moves never change its size or flip its view within a move, and play at 24 pictures a second (moves that do are left out); every frame holds the flyer's BODY on one spot (not its centre of mass), so only the wings move and the game moves and turns the body about its middle (Kris, Dec 22–31) | [S] `test_n1228`; `crit1231_body.py` |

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


## Run 6 additions (Dec 27)

### §L — new rules, verses and proposals
- **L-R20 · The ground keeps painting while a box holds the world.** A welcome, a card, a dialogue or a menu pauses the World scene, not the painter: chunks in view are still painted behind it (`ZNT1227.step`, L-v22).
- **L-R21 · The world asleep lets its parked ground go.** 1.5 s into a site or an isle the parked chunks are dropped; at most 8 stay parked (`ZMEM1227`, L-v23).
- **L-R22 · A wait before a scene change waits for the scene, not for a clock.** Pausing a sleeping scene wakes it: ask, then go only when the old scene is really active or really asleep (R-411).
- **L-v22 (Dec 27)** Runa's realm welcome paused the World before its ground was painted, and the painter ran inside the World: flat blocks behind the card, arrivals of 15.1 s in realms 3 and 4 on Kris's PC (Dec 26 GPU pass), and the walk probe timing a paused World (L-v16, L-v20). **Fixed** (L-R20); this also closes L-P8.
- **L-v23 (Dec 27, memory)** 250–340 MB of overworld ground stayed in texture memory under every site floor; a boss floor stood at 560 MB. **Fixed** (L-R21): 502 MB, the rest is monster pages (L-P14).
- **L-v24 (Dec 27, probe)** the first sight of a moving plant or a critter strip still cost 344–385 ms (`ZWE.animTex`). **Fixed**: the strips of the realm you stand in are made ahead, one a frame, while nothing moves (the second half of L-P3; `_wrMount` remains).
- **L-P15** (done, L-v23) · **L-P16** a short curtain on "Defeated — back to the village": the village ground is unpainted for 1–3 s after the fall.

### §R — new rows
(Numbered from R-401: the day session of Dec 26–27 was writing its own rows at the same time, not yet pushed.)

| Row | Note | Elements | State | Check |
|---|---|---|---|---|
| R-401 | (run 6) the ground behind a realm's welcome is unpainted blocks | C2, L10 | Dec 27 | `tests/test_nt1227.py` |
| R-402 | (run 6) beating one phase of a many-phase boss gave Glory and counted a clear | E8, D16 | Dec 27: only when the boss is down for good | `tests/test_nt1227.py` |
| R-403 | (run 6) Runa's card ran off the bottom of a 1280×720 window | J2 | Dec 27: it moves up over the minimap | `tests/test_nt1227.py` |
| R-404 | (run 6) the festival's name pushed the day line out of its box | J2 | Dec 27: on its own line | a festival day |
| R-405 | (run 6) the quest banner over the place banner | J2 | Dec 27: under it | arriving with a new quest |
| R-406 | (run 6) the difficulty picker at castles and forges had no painted back | E8, J3 | Dec 27 | each door |
| R-407 | (run 6) lines still said a trader sells the metal | H3, S6 | Dec 27: the fjord mine and the Smeltery | lore check |
| R-408 | (run 6) the card's icon strip squeezed | J2 | Dec 27 | Runa's card |
| R-409 | (run 6) "when the Fernheim opens": realm names with "the" | H, S | Dec 27 | lore check |
| R-410 | (run 6) the Tome said a keeper "opens the Sky Ports" | H, S | Dec 27: "wakes the forges" | lore check |
| R-411 | (run 6) the first Tab at each realm's boss tower played the sigil scene, then left you outside | E1, E4 | Dec 27 | `tests/test_nt1227.py` |
| R-412 | "notch C is best, but this needs to be directly painted into the dock" (Dec 26, Lab: Harbor) | F1 | answered: build when the dock's repaint lands | the notch is part of the dock's painting, not laid over it |
| R-413 | yes to all nine food proposals F1–F9 (Dec 26, Lab: Food) | B11, D5 | answered: to build | one kitchen, one job; food heals slowly, potions at once |
| R-414 | yes to the building repaints 3–9 (thaw, seasons, cottages, lanterns, full-size halls, Freya's spring, the code mismatches) (Dec 26, Lab: Town) | D14 | answered: to build | each building in each season |
| R-415 | yes to the tall street lanterns, a ground lantern at one spot in five, and to the Relic Hall's new place (Dec 26, Lab: Light, Town) | P, D14 | built (bdaeb9b) | the home's door is clear; the lamp mix |
| R-430 | (run 6) the fjord mines' game windows: words on the painted frame, the frame growing with the window | F6, D8, J3 | Dec 27: the panel in nine pieces (`border-image`), the words on the wood | every mine game, the Smeltery, the festival games, at 1280×720 and 844×390 |
| R-431 | (run 6) "Knock for the veins" and "Prop the roof": the stones and beams ran off the window (each was dressed as a 170 px button) | F6 | Dec 27 | all 24 stones and 5 beams inside the panel |
| R-432 | (run 6) "Fire and strike" had an empty panel: the rock and the fire were never drawn | F6 | Dec 27 (an error on the first picture) | the rock cracks with each strike |
| R-433 | (run 6) the twelve side guardians were painted on Dec 17 but still wore the elite's figure (three of realm 2's were the same troll) | E8, M8 | Dec 27: each wears its painting, the second form from half health | `tests/test_nt1227.py`; each side site's boss |
| R-434 | (run 6) the mines were labeled "(Tower)" | F6 | Dec 27: "(Mine)" | the label at each mine mouth |
| R-435 | (run 6) dotted yellow pixels on the ground round Cinderheim's tower: slivers of lava a pixel or two wide | C2, M8 | open | the ground west of Dawn Sanctum |
| R-436 | (run 6) the isles' docks on dry ground, the rowboat on the sand; you landed on top of the harbor master | F2, W3 | Dec 27: the sea comes in round every isle's dock; you land one tile further out | each isle's landing |
| R-437 | (run 6) the jeweler's six gems in one thin column beside their headings | D5 | Dec 27 (the counter shared a class with the journal) | the jeweler's counter |
| R-438 | (run 6) the sigil quarter's "Onward" under the hotbar at 1280×720 | E2, J2 | Dec 27: the bars step aside | the first quarter of any realm |

Changed rows: **R-272** fixed on Dec 26 (bdaeb9b): the Relic Hall is off the home's doorstep. **R-274** fixed: the isles' lighthouse was put on the nearest shore to where you start, and on an isle that is the dock itself; it now keeps 7 tiles away. **R-271** the boss card now sits above the hotbar, which hides while it is up. **R-275** you arrive beside the arena's stairs, not in the arch. **R-276** by design (round 64d: the oval under each foe is the only solid part). **R-277** a robot fault: the guards and side bosses finish by plain blows. **R-278** the exit's label steps aside while a boss is near. **R-280** the workshop's prompt follows its door.

### §R — backfill, round docs 88–97
| Row | Note | Elements | State | Check |
|---|---|---|---|---|
| R-416 | (88) hold for power; the arrow keys switch the target while aiming; the default aim rule in Controls | B8, G2, J3 | built | the rule survives a save |
| R-417 | (88) "click spell or projectile and then a direction": it aims at the strongest foe that way | B8, G2 | built | a spell with two foes in one direction |
| R-418 | (89) the mana bar stays hidden until the first spell; the aim ring until a ranged weapon; each gets a small ceremony | B2, B8, J2 | built | a new game's first minutes |
| R-419 | (89) evergreens stay green in fall; the others vary; spring and harvest fields look their season | C11, M | built | the fall and spring tour |
| R-420 | (91) at least 40 lines a villager; a backstory for each fairy and NPC | H11 | built | lore check |
| R-421 | (91) a small quest for the shield at the start | B3, H1 | built | the opening |
| R-422 | (92) go back to a freed fairy and talk; spirits come from other realms' lost cities; hamlets return only after Freya | H4, H8, C14 | built | the second talk at each spirit |
| R-423 | (92) the Binders' reward from Surtharn | H8 | built | Surtharn's end |
| R-424 | (93) banners: the thin one kept; 9 and 13 out | J2 | built | no banner 9 or 13 in the build |
| R-425 | (95–96) names on saves; "Tonight" became "Three things to do next"; the game pauses when the window loses focus | A4, J2, J3 | built | menu words |
| R-426 | (96) the roll has a cooldown slot; a dodge is a graze; a boss warns 0.85 s before it teleports | B9, G5, E8 | built | a boss fight |
| R-427 | (96) "Wake at the door" after a fall in a site | A5, E1 | built | a fall in a site |
| R-428 | (96) Tilda's shop once froze the game | D5 | fixed then | buy in every shop |
| R-429 | (97) hit numbers easy to read | G3, J2 | built | a hit on snow and on lava |

## Run 5 additions (Dec 26) — the project copy `claude/148-the-game-bible.md` is the fuller Bible (§L, §M9, §N3, §P, §S, §W and R up to R-280); these are tonight's lines for the repo copy

### §L — new rules, verses and proposals
- **L-R18 · A texture made for one floor or room goes with it.** Anything a scene makes under a fresh key is removed when the scene shuts down (L-v21).
- **L-R19 · The light map is redrawn at most 30 times a second** (L-v17).
- **L-v17 (Dec 26, boss)** the quarter-size light map was still uploaded every frame (320–338 uploads, 18 Mpx, in a 9 s fight). Fixed (`?lm30=0` for the old way): Surtvald 331 → 173 uploads, median 1.4 → 0.6 ms, 95th 4.0 → 3.0 ms; Malgorath 335 → 184, median 2.5 → 0.5 ms.
- **L-v18 (Dec 26, walking)** village median 2.6–3.6 ms (Dec 25: 9.0–12.9); `ZWE.critTex` first-sight spikes (136–339 ms) fixed — critters made ahead; `World._wrMount` up to 501 ms remains (L-P3).
- **L-v19 (Dec 26, probe)** the boss probe barely touches the boss (phase 1 only). Proposal L-P12.
- **L-v20 (Dec 26, probe)** the realm-4 walk timed a paused World in 1 of 3 runs. Proposal L-P13.
- **L-v21 (Dec 26, memory)** texture memory 176 → 1,012 MB over two realms: each lit floor's `fx156_faces_N` (28 MB) and light map never removed. Fixed (L-R18).
- **L-P12** the boss probe with a realm-level hero, timed into phase 2 · **L-P13** probe_walk retries the welcome close and drops idle phases · **L-P14** release other realms' monster and boss sheets (~77 MB) and the title canvas in the village.

### §R — new rows
| # | Kris's note | Element | Fixed in | Check |
|---|---|---|---|---|
| R-239 | "his three notes: the newest Ashlands by day, the Mirror Lake village night rewrite, and the new Hearth on its own" (paraphrase) (r78) | K1 | round 123 (doc 78: the 11-14 music intake) | Play the Cinderheim overworld by day, the village at night and the Hearth: each plays its 11-14 file (hash or length against the intake list), and the Hearth plays alone. At least 27 music pieces listed. |
| R-240 | "All of the pulse, storybook and dream ones are very bad … Keep all of the 'saga' ones" (r79) | I1, I2 | round 124 (doc 79, Lab picks) | Play the five story cut-scenes (first spirit freed, Bram's bridge, Mira's lift, Dunn's bridge, Vela's passes): each in the Saga look (letterbox, teal-and-orange grade). The video list names no Pulse, Storybook or Dream file. |
| R-241 | "We also need text to come out during each image, which is paced with how you would read it. Some images are also OK not having any text" (r79) | I1, I2, D15 | open (word cues built round 124 for the Lab only) | Play a cut-scene: words build phrase by phrase at about 14 letters a second (never over 17), at least 1.5 s a phrase, fading before each cut; the opening wide shot and the blow shot carry none. |
| R-242 | "are there visual elements from [the cut-scene images] that we can better incorporate into the overworld" (r79) | M1, C3, C11 | open (round 124: Lab mock-ups only) | 7 summer world shots with the HUD hidden: saturation, vivid color, deep shadow and contrast never below the round-124 baseline (0.36 / 8 % / 3 % / 0.10); lit lanterns and runes visible. |
| R-243 | "we also need more options for skirmish music, as fighting happens often. Let's create new prompts for 4 new ones" (r79) | K1 | open (round 124: prompts only; mu_fight.b–.e awaited) | The fight cue lists mu_fight and takes .b–.e; five fights in a row rotate the takes, none twice running; a missing take's file is flagged. |
| R-244 | "right now the game went back to a terrible pixel art version of the game. we need to roll back that change" (r80) | M1, C2, D2 | round 124b (doc 80) | Load painted: the scenery index's pages all exist, no load errors; the village and a site room are painted trees, buildings and ground, no pixel stand-ins. |
| R-245 | "Find the summons that are still pixel art" (paraphrase) (r82) | E7, E8, M1 | round 127 (doc 82; all already painted) | Trigger each summoned unit (kit summons, phase allies, Muspelheim guards, elites' kin, mirror copies, Asgard risers, forge foes, the volcano swarm): 16 frames after it appears, each a painted sheet. |
| R-246 | "Give the five seasons their own looks" (paraphrase) (r82) | C9, D13 | round 127 (doc 82; 10zs) | Set progress in turn: new game thaw; Fernheim open summer; Cragland open harvest; Cinderheim open Yule; all spirits home Freya's spring with the Blossom Feast. A village shot in each with the season id. |
| R-247 | "Rework every boss fight, with area attacks kept inside the arena" (paraphrase) (r82) | E8, G4 | round 127 (doc 82; 09bd) | A site's last-floor boss and a phase-arena boss: every telegraph, beam, ring, burning patch, lava wave and blink spot lies on the arena floor; nothing drawn over walls or outside the room. |
| R-248 | "realm color grade on natural ground only; sprites, buildings and painted pieces keep their own color" (paraphrase of the r127 answer to Kris's note) (r82) | M1, C2 | open (round 127: Lab only) | With a realm grade on: the hero, villagers, buildings and laid stone keep hue and saturation within ±5 % of an ungraded frame; only natural ground shifts. |
| R-249 | "no added shadow where the painting already has one" (paraphrase of the r127 answer) (r82) | M1 | open (rounds 127–128: Lab only) | Trees, bushes and characters each have exactly one shadow, from where they touch the ground; flat things (puddles, rugs, stepping stones) cast none. |
| R-250 | "air calm most of the time; a quarter as much in a fight, never over a boss's telegraphs" (paraphrase of the r127 answer) (r82) | C9, E8 | open (round 127: Lab only) | 120 s outdoors: drifting pieces calm, a gust every 25–40 s; in a fight at most 25 % of calm and none over a boss telegraph. |
| R-251 | "Dropped as Kris said: cloud shadows, painterly depth" (paraphrase) (r82) | M1 | round 127 (doc 82; never to be built) | World shots: no moving cloud-shadow layer and no painterly depth blur. |
| R-252 | "i think i need to change the female hero name … (too close to Zelda)" (r84) | A1, B1, J2 | renamed Nov 23 to Zola and Zoldor | Every on-screen line, the title, captions and dialogue: no "Zeld" (internal keys may keep it); the title reads "The Quests of Zola and Zoldor". |
| R-253 | "especially considering how much AI we've used and any labels we will need to have on the game" (r84) | A1, H8 | open (round 128: proposal only) | The About screen and the credits carry the AI-disclosure sentence; no text claims a person painted the art. |
| R-254 | "look into all the places we are still using emojis or icons, and make proposals of how to replace these with painted images" (r85) | A6, B11, G9 | partly round 128 (items, trophies, saddles); open (menu, season and shop icons) | Every pause tab, a shop and the journal open: count the distinct emoji on screen (32 in round 128) — 32 or fewer and falling; items, Alpha trophies and saddles 0 emoji. |
| R-255 | "Increased health, ward and resistances should be part of it" (paraphrase) (r85) | E8, G4, G1 | round 129 (doc 86) | Every boss phase at every difficulty: health multiplier above 1, element resist active; ward, guard and plate bars where kept. |
| R-256 | "Check every element fits the game: ceiling climbing, walls falling in" (paraphrase) (r85) | E8 | round 129 (doc 86) | Every phase of every boss: no wall or ceiling climbing, no ropes, chandeliers, portcullises or falling bridges; every set piece on the arena floor. |
| R-257 | "Rank-ordered by difficulty … Each phase selectable on its own" (paraphrase) (r85) | E8, G2 | round 129 (doc 86) | Log each difficulty's patterns: Hearthside's are a subset of Wayfarer's, of Shieldbearer's, of Ragnarök's. |
| R-258 | "i don't see any proposals for new art or images" (the five seasons) (r85) | C9, D1, D13 | partly round 128 (thaw and Freya's-spring repaints); open (harvest, Yule, thaw set pieces) | In the thaw the _th repaints show, not summer art; in Freya's spring the village repaints show; list missing harvest and Yule set pieces. |
| R-259 | "there's quite a few picks in there that i don't think i ever picked, and they sound really bad … cross-check this with what is in the game" (r85) | K2 | round 128 (doc 85) | For every sound effect the take played matches Kris's own ★ in the Lab pick data, never an unchosen "Today" take. |
| R-260 | "all the picks for boss fights are in … let's get it into the game" (r86) | E8, G4 | round 129 (doc 86) | Bosses at each difficulty draw their patterns from 09bx-0-boss-plan2-data.js (97 phases); the attacks he left out never fire. |
| R-261 | "a share of the list" (his chosen difficulty scheme) (r86) | G2, E8 | round 129 (doc 86) | Per phase: Hearthside uses the top 50 % of each list, Wayfarer 70 %, Shieldbearer 85 %, Ragnarök 100 %, never fewer than 2. |
| R-262 | "only bosses with magic keep the blink" (paraphrase) (r86) | E8 | round 129 (doc 86) | Only magic users teleport, each with its tell; the Bone King, trolls, dragons, knights and machines leap, charge, dash, dive or burrow instead. |
| R-263 | "loads of sound effects have a star that i never approved, and old ones i did approve are lost" (r87) | K2 | round 129 (doc 87) | The 12 effects re-picked on Nov 22 play his earlier picks; no Lab preview's end time runs past its file's length. |
| R-264 | "we thinned out the wrong ones … the default should be tall street lanterns" (Dec 25, Lab) | D14, P2 | open | most lamps the tall metal or wooden street lanterns |
| R-265 | "we need to do the painted in lanterns for all buildings" (Dec 25, Lab) | D14, D2 | open | every building's painting with its own lantern |
| R-266 | "take B is best, but i don't think the notch is correct yet" (Dec 25, Lab, harbor take 2) | D10, W3 | open | take B; the notch fitted to the dock |
| R-267 | "see my notes on the flue imagery and the river passing through the water wheel" (Dec 25, Lab) | D8, W5 | open | the stream through the wheel by the painted flume |
| R-268 | (run 5) texture memory climbs with every lit site floor (1,012 MB after realm 2) | §L L12 | Dec 26 patch (27zzzzZZ) | `tests/test_pt1226.py` |
| R-269 | (run 5) the light map uploaded every frame | §L L10 | Dec 26 patch (27zzw, 30 Hz) | `tests/probe_boss.py` |
| R-270 | (run 5) the first critter on screen cost up to 339 ms | §L L9 | Dec 26 patch | `tests/probe_walk.py` |
| R-271 | (run 5) the boss card read "PHASE 1 OF 11"; its line under the hotbar | J2, E8 | Dec 26 patch (numbers); the overlap open | `tests/test_pt1226.py` |
| R-272 | (run 5) the Relic Hall's roof over the home's doorstep | D5, D4, W6 | open (Town tab) | the hero visible at the home's door |
| R-273 | (run 5) the masters' name labels run together on the Green | J2 | open | label sweep on the Green |
| R-274 | (run 5) Corsair Isle's landing hides the hero behind the lighthouse | W4, F3 | open | each isle's landing |
| R-275 | (run 5) boss phase arenas: arrival inside the up-stairs arch | E4 | open | arrival below the stairs |
| R-276 | (run 5) the hero walks into a boss's body | W6, E8 | open | stopped at the boss's edge |
| R-277 | (run 5) bosses at 4 % not finished by the sword in 9 s | E8 | open | to check by hand |
| R-278 | (run 5) boss name plate over "Sealed Exit" | J2 | open | no overlaps on boss floors |
| R-279 | (run 5) the Hall of Deeds draws the hero 1.90× | M9 | open | the M9 sweep in every room |
| R-280 | (run 5) Mira's workshop shows "(shut)" while open | D2, J2 | open | the workshop's label |
| R-208 | (update) Kris said yes to 0.34 | P3, D17 | Dec 26 patch (27zzzzZZ) | `tests/test_pt1226.py` |
| R-281 | "update from merchant to bakery for Benno" (Dec 26, chat) | D2, D5 | Dec 26 patch c: the sign, the door prompt, the Tome ("The Baker"), the character sheet | `tests/test_food1226.py` |
| R-282 | "Ok for the building sizes to change slightly" (Dec 26, chat, on the building repaints) | D14 | answered: a repaint may come back slightly bigger | the lot and blocking checked per painting when it lands |
| R-283 | "lanterns painted [unlit], with lighting at night for the night buildings" (Dec 26, chat) | D14, P7 | answered: one unlit painting per building; the game lights the lantern at night | lanterns dark by day, lit at night |
| R-284 | "propose some additional food items to come from Benno … how to balance food from Benno and other places … unique things and mechanics from each source" (Dec 26, chat) | B11, D5 | proposal in the Lab's Food tab (F1–F9) | — |
| R-300 | boss arenas: "minimal other monsters … max 3 … walk into the arena area before the boss shows up … zoomed in on by ~25%, and locked … boss sizes … about 2-3 times the height of the heroes … entire arena should always be revealed … borders of the arenas rectangular" (Dec 27, Lab arena1227; answers: C, code now + Gemini later, own arenas locked, rune wall) | E8, E13 | Dec 27 (27zzzzZZb-arena1227) | `tests/test_arena1227.py` |

## Dec 28 additions (Kris's notes, the day session; `src/js/27zzzzZZf-dec28.js`, `tests/test_dec28.py`)

### New rules (verses) — each is a nightly check from now on
- **Q-R4 · Where a quest points is where it is done.** Every quest row (village rows, side quests, the Saga) points its arrow at the door of the building, or the person, where it is finished — never at a building the story has moved away from (the sword moved from the general store to Brask's armory on Dec 23, and the village row kept pointing at the store). The building of the current quest glows gold (the story glow) until that quest is done. Check: every row's target within 1 tile of its building's door; the glow names that building (`test_dec28`).
- **W8-R2 · Everything that stands on the ground takes up room where it touches the ground** — lamp posts, tents, wells, notice boards, carts, ruins and every piece placed one by one, even the ones you can walk behind. Only flat things (rugs, mats, inlays, paths, tufts, puddles) let you walk over them. A big piece (a ruin, a building drawn as one picture) is solid across its lower part, not only at one point. Check: walk into the foot of every standing piece near the Green and the roads from below — refused (`test_dec28`, the standing sweep).
- **W4-R2 · Behind something tall, the outline shows only the part of you that is hidden.** The ring is cut to the shape of what stands in front; standing near a tree's empty corner shows no outline. Every standing piece taller than the hero's head counts — the `z3_` pieces (Pia's tent) as well as `zs_`.
- **W8-R3 · People are solid in every room, not only outdoors.** The other twin, every shopkeeper (Oswin in his guild, Brask behind his counter), and anyone walking — in the world, in each house, in the Hall of Deeds. A scripted walk goes round you, never through.
- **W9-R1 · Nothing stands in front of something else by mistake.** A street lamp never stands in front of a well, a drying rack, a building or any standing piece (it steps aside, or goes); no lantern hangs from a bracket with no wall. Check: the misplaced-object sweep over the whole village (`test_dec28`: lamps against every standing piece 56 px or taller; hanging lanterns 0).
- **W9-R2 · A building's sign and name stand by the building.** A painted building drawn away from its lot carries its name over its own roof; a quarter's carved sign stands beside the building it belongs to (the harbour sign by Nell's hut).
- **E8-R3 · One size in every move.** A Gemini strip is scaled by its first painted frame's height against the standing frame's, so a crouch, a block or a roll is shorter and nobody grows. Check: `ZD28.k` — idle 1, block/roll below 1; the M9 sweep compares heights.
- **M10-R2 · Things made for people are people-sized by what they are**, read from each piece's own painting words (bench, chair, stand, rack, mannequin, mirror, ladder, pegs of clothes, armour, a helmet on a trophy…), not from a hand-made list — the list missed the home hall's spring piece (a helmet on a bench).
- **T-R1 · Every key game element is taught by a person, in dialogue, when it first matters** — and a skill lesson waits until you have done it right (Brask: raise the shield, block, perfect block; after the iron sword: swing, combo). No lesson card shows before its teacher has spoken. The first mount: Hana says where it may not go. The first item bought: equipping it is shown (proposal in the Lab). Check: the teachers' audit (every element below has its teacher and its line), and the armory walk-through (`test_dec28`).
- **C3-R2 · Mist only over broad water**: no fog, mist or wisps on a stream two tiles wide.
- **K-R3 · The skirmish only in a fight**: a monster that has noticed you does not start fight music; a blow given or taken in the last 8 s does.
- **H-R4 · Dialogue waits for its moment**: Oswin's Five Tankards (his lost Ravens) only after your first adventure site; when the village and beyond-the-wall side quests are done, Oswin turns you to the Saga wherever you are.

### The teachers (T-R1) — who teaches what
| Element | Teacher, today | State |
|---|---|---|
| Moving, swinging, the map, the guild | Oswin (the first walk) | dialogue |
| The waystone and travel | Elder Runa | dialogue |
| The shield and the perfect block | Brask, on first entering the armory | dialogue, waits for each step (Dec 28) |
| The sword combo | Brask, once the iron sword is yours | dialogue, waits for the combo (Dec 28) |
| The roll, the counter | Pia | dialogue |
| The Tome and the Saga | your twin | dialogue |
| The journal and the Saga quests | Oswin | dialogue (the turn to the Saga, Dec 28) |
| The first mount, where it may not go | Hana | dialogue (Dec 28) |
| Equipping what you buy | Brask | **missing — proposal in the Lab (Fixes)** |
| Shops and selling, potions, the tavern, bed, camps, sites, bows, elements, seasons, bindstones, familiars, skills, spells, crafts, wards, forges | lesson cards with a speaker (21t) | **to audit one by one** (Lab: "Every key element has a teacher") |

### New rows
| Row | Note | Elements | State | Check |
|---|---|---|---|---|
| R-310 | "we need to get rid of this line from oswin, as it's too early" + "the wood takes the bite … refers to … the shield (which you don't have)" + "2 wolves during a pause screen" | H, G | Dec 28: the first fight ends after one wolf; no shield words, no second wolf | `test_pt1227` |
| R-311 | "brask at the armory my current quest … the other side of the green … the building wasn't lit up in yellow" | Q-R4, D | fixed: the row points at the armory; the building glows | `test_dec28` |
| R-312 | "when the quests pop up after talking to Oswin, i can't select any as my current quest" | J | not reproduced; the click now counts wherever it lands on the button | — |
| R-313 | "brask is supposed to teach … this needs to be dialogue … waiting for you to do it right"; "he should welcome you … ask if you want to buy a sword"; "i should not get the notifications off on the side until he talks" | T-R1 | built (ZBR) | `test_dec28` |
| R-314 | "i get this rune ring showing, but i don't see the sword swing animation" (armory) | B | fixed: the swing plays whole, facing Sven | `test_dec28` |
| R-315 | "in the overworld, i don't see these [the ring, the shield bubble]" | B, G | fixed: the ring after every swing; the bubble under the hero | — |
| R-316 | "zoldor still walked directly through me when leaving the library"; "our twin should get the animated versions … he does not occupy space" | W8-R3, B | built: the twin's strips, solid everywhere, walks round you | `test_dec28` |
| R-317 | "i was able to walk directly though this lamp post"; "walk right through pia's tent, and you don't get the blue outline"; "walk all the way through the smelter ruins" | W8-R2, W4-R2 | built | `test_dec28` |
| R-318 | "the lamp-post is still in front of the well … a random latern hanging on nothing"; "still in front of the linen's drying rack" | W9-R1 | built (lamps step aside or go) | `test_dec28` |
| R-319 | "a blue outline from just standing in the middle of nowhere … only … the part … actually behind the object" | W4-R2 | built (the cut ring on Phaser 4) | `test_dec28` |
| R-320 | "this rune still had its light turn off when i approached it"; "at night … lights are turning on and off in the buildings as you walk around them" | B6, P | built: a glow that would hide under its own stone or house stays lit (dims only where you show over it) | — |
| R-321 | "in the hall of deeds, i shouldn't need to go to the side of the altar to view the tapestry" | D | built | — |
| R-322 | "when going to tumbler pia, you seem to get skirmish music" | K-R3 | built | `test_dec28` |
| R-323 | "the shield animation shows zola slightly larger … she also loses her cape"; "the roll … you get much bigger" | E8-R3, M9 | sizes built; the cape: the painted defend sheets are asked again with the cape, then the clips | `test_dec28` |
| R-324 | "he's talking about the ravens … this dialogue should wait until later" | H-R4 | built | `test_dec28` |
| R-325 | "once you complete the ready in the village and beyond the wall side quests, oswin should say … focusing now on the saga quests … liberate runeheim" | H-R4 | built | — |
| R-326 | "old sigurd and tob the farmer are using the same NPC" | D | Sigurd's own sheet asked (vf_shepherd); until it is in he wears Old Fenwick's | — |
| R-327 | "some of the animations of the birds … oscillate up and down"; "the dragonflies and butterflies also … bouncing … the dragonfly … gets much larger" | C | built: strips held steady (crit1228_steady.py), sized, a gentler bob | — |
| R-328 | "the mist effect here at the stream is bad" | C3-R2 | built | — |
| R-329 | "this bench and objects on it are too small … there was supposed to be a bible verse" | M10-R2 | built | — |
| R-330 | "why is the sign for the harbor … so far away from nell's fishing pier" | W9-R2 | built | — |
| R-331 | "when you get your first mount, the NPC should talk to you …" | T-R1 | built (Hana) | — |
| R-332 | "i don't think the saddle does anything" | D | it does: every mount 5 % faster per saddle; now said on the row, and shown only once you own a mount | — |
| R-333 | "the first time i buy an item with brask, he should teach me how to equip it" | T-R1 | proposal in the Lab | — |
| R-334 | "animate any fire objects … like asgards hall" | P | prototype (?fire28=1) and proposal in the Lab | — |
| R-335 | "we still need a larger little pond that the spring feeds into … color match the stream to the spring" | C | open: the painted pools (sm_pool_a/b) go under the spring next | — |
| R-336 | "we need to get the updated docks in" | D10 | open: take B (hb6_dock_b) laid as the village pier next (R-266) | — |
| R-337 | "this old rune pixel image needs to be updated to a painted image" (by a broken cart) | M11 | open: to find and repaint | — |
| R-338 | "the NPCs look weird compared to the heros … plan … updating all of our NPCs to animations … estimate the cost" | B, D | plan and cost in the Lab (Anim) | — |

### The nightly, from Dec 28 (Kris: "i want all the playtesting and updates to be done through this thread")
- The nightly runs in the day session's thread (a reminder at 12:30 am Pacific), on Kris's PC, committing on `main` — no play-test branches, no pull requests; Kris pushes in the morning. Up to 12 hours.
- Every night it also runs `tests/test_dec28.py` and checks, across the whole village: Q-R4 (every quest row's arrow and glow), W8-R2 (the standing sweep), W9-R1 (the misplaced-object sweep: lamps, hanging lanterns, signs by their buildings), W4-R2 (no outline away from anything), E8-R3 / M9 (every strip's size), M10-R2 (people-sized pieces in every room) and T-R1 (the teachers' table above: one more element given its teacher each night until none is missing).

## Run 7 additions (Dec 28, the first nightly in Kris's thread, on PC main)

### §R — backfill, round docs 98, 102–109, 111 (run 7, Dec 28)
| Row | Note | Elements | State | Check |
|---|---|---|---|---|
| R-450 | (98) the corner cards "lag and distract. Take them out" — a ? at the top right with a count of unread things; nothing important only there | A7, J4 | built r142 (ZHELP) | no corner card on screen except the drill counter; the ? badge counts new items |
| R-451 | (98) "an awesome loading screen, unique to each site, with tips (including how to restart)" | A4, A5 | built r142 (ZLOADS) | each site kind's loading screen: its painting, name, realm, floor, a true tip |
| R-452 | (98) the end-of-site screen "can't be left … should pause the game … cover the load back"; ~6 frames so fire and candles flicker | E10, J4 | built r142 (ZHEARTH, `zhearth` in PAUSE_OVERLAYS) | Enter/Space/Esc leaves the hearth; the world waits behind it |
| R-453 | (98) "Glades heal too much" — about one heart, once a game day each, halved for each further glade that day | B8 | built r142 | three glades in a day: 10, 5, 0 HP |
| R-454 | (98) "The hero should flash red when hit" | B6, G4 | built r142 (ZHURT) | a hit: solid red 70 ms, then a red cast to 180 ms, both engines |
| R-455 | (98) halve the Runestone Crawler's armor | G3 | built r142 (red 0.48) | a blow keeps about half its damage |
| R-456 | (98) Cindra is "always red" | E8, M6 | built r142 (the white-flash tint cleared) | a boss after a spell hit keeps its painted colors |
| R-457 | (98) "Remove the puddle and the 'tire tracks'" (mud ruts) | C2 | built r142 | no lt_puddle or lt_mud in the world |
| R-458 | (98) Runa's board needs a [Tab] prompt | J2, D11 | built r142 | "[Tab] Read Runa's board" within 2.2 tiles |
| R-459 | (98) "The sheep still don't move" | C8, H1 | built r142 (ticked every frame) | a sheep moves ≥ 40 px in 9 s |
| R-460 | (98) world take 5: Vela's landmark "confused how you move across it … much wider"; Bram and Dunn span the whole river or lava | C5, W3 | asked r142_wr5; open | walk across each landmark: a clear way through, spanning its water |
| R-461 | (98) "We completed all the NPC lines" — not yet | D11 | open (lines by batch) | villagers' line counts against the target |
| R-462 | (104) secret walls: "some sort of trick to opening the secret wall, like a key in a chest or cabinet or other object in the room" | E3, E5 | built later (sites remade) | each secret wall opens from a found key or lever in its room |
| R-463 | (104) levers that need a familiar "should be uncommon, and there should be some hint" | E3, G5 | built later | familiar levers rare and signed |
| R-464 | (104) pushing blocks onto plates: "we would need to add ability to move things around" | E3 | built later | a block pushed onto a plate holds its door |
| R-465 | (104) the painted map edge outside the walls ✗; sky and far land ✓; the abyss with a glow ✓ | E3, M1 | built later | towers show far land outside the walls, dungeons a lit abyss; no parchment edge |
| R-466 | (104) health and mana gauges: "the dark obelisk … tighter and narrower, and the numbers easier to see" | J1 | built later | the gauges' numbers clear of the frame's carving |
| R-467 | (104) site length "scaled to the importance of the site as well as which realm it is in" | E3, G11 | built later (sites remade) | floors per site by realm and importance (★ ◆ ○ table) |
| R-468 | (104) "where there are puzzles, there are few to no enemies … but they also follow you to puzzle areas" | E3, C15 | built later | puzzle rooms hold 0–1 foes of their own; chasers follow you in; the way out stays open |
| R-469 | (104) "the world tree to rise up at the end … a way to take a boat out to see it … also … out to the ocean" | H8, F2 | built (the rising, Dunn's longboat, the open sea) | after the end: the isle in Mirror Lake, the boat from the pier, the sea and the wreck |
| R-470 | (105) killed foes came back white after a building visit | C15 | fixed r146 (the timer off; respawns clean) | a foe brought back has no white tint and full health |
| R-471 | (105) "not all enemies should be in the overworld. some are only in adventure sites" | C15 | built r146 | no site-only kind roams the overworld |
| R-472 | (105) "make sure we are not limiting the overall spread of enemies in the overworld … it's actually pretty balanced" | C15 | built r146 (hunting grounds over today's spread) | foes per region as before; the same foe at the same spot every game |
| R-473 | (105) "Tome saying approximately where is good"; hunting grounds with "fun ways to label spaces" | J3, C17 | built r146 | each ground named on first entry; the Tome's "Where" line per foe |
| R-474 | (105) respawns: about 50 % when the realm's builder is freed (25 % after a site); none after the mini-volcano; sites stop after Surtharn | C15, E7 | built r146 | the counts after each event; a never-beaten foe stays |
| R-475 | (105) chests: never spell tomes, skill scrolls, shards, metals, keys or rare materials; what's inside grows with how hard the chest was to find | E9 | built r146 (golden chests: a tier potion and forge iron) | chest contents by difficulty of reach; no unique-source item in a chest |
| R-476 | (105) weapons grow slower — realm attack bands; element damage only against foes weak to it | G7, G1 | built r146 | Gildenmark weapons ≤ 8 attack; first-realm foes take 3–5 hits |
| R-477 | (105) scenery variety: 5 painted kinds of each very common thing, 3 of the fairly common | C2, M1 | built r146 (ZScn.vary) | varieties chosen by spot, no shimmer between visits |
| R-478 | (106) rewards map take 1 "was not a holistic proposal, as it didn't consider things on island. remake this considering the harbors and things on islands" | E9, F3, F4 | take 2 r146 (one kind of reward per kind of place; bonus sites give the realm's armor) | no reward kind from two kinds of place; each bonus site's armor piece |
| R-479 | (106) "a way to distinguish between the main dungeon and tower, that are needed for the realm, vs. the bonus sites" | C14, E1, H2 | built later (beacon, markers, door words, journal) | the realm's sites: crowned marker, "needed to go on" at the door; bonus sites under Side adventures |
| R-480 | (107) camps and sites "somewhat thematic in terms of elements … not so much that it's easy with cold weapons versus fire enemies … not solely monsters of that element … match the boss" | G1, C15, E7 | built r146 (27zz-elem146: ~40 % main, ~18 % second, ~42 % other) | `tests/test_round146.py` shares per site and camp; the site's main element = its boss's |
| R-481 | (108) lengths: "screen all of this by 1: side sites are 1-2, unique rewards 2-3, realm sites 3-4. this can go up by 1 for the 3rd and 4th realms" | E3, G11 | built r147 (ZS147) | floors per site: ○ 1/1/2/2, ◆ 2/2/3/3, ★ 3/3/4/4 by realm |
| R-482 | (108) outside the walls: layered depth and "the walls are the world" — "these are both great" | E3, M1 | built r147 in part; the painted layers a paint wave | each remade site's outside as in its table |
| R-483 | (108) telling the realm's sites apart: all five ways, A to E | C14, E1, H2, J3 | built r147 (ZMARK147) | beacon over the realm sites (out once cleared); crowned marker; door words; Side adventures in the journal |
| R-484 | (108) side adventures no longer seal the boss sites (flagged ✓/✗ in the Lab) | H5, H2 | built r147 | a new realm: "Next on your path" goes straight to the tower |
| R-485 | (108) walk-on stairs: step off the stairs you arrived by first; Tab still works | E4 | built r147 | arrive, step off, walk on: down; no bounce back up |
| R-486 | (109) "make sure all the sites are getting completed so they all get the updated format" | E3 | built r147b (all 47 sites: stair puzzle, hidden room, trap) | `tests/test_round147.py`; a stair puzzle on every floor but the last |
| R-487 | (109) "have a way of archiving the old sites in case we ever want to go back" | N1, E3 | built r147b (ZS147.ARCH; Site Lab → Layouts) | the switch brings back Silverwood's old 5 floors and back again |
| R-488 | (109) title frame loop "is bad, it needs to be multiple images compiled into a video, not just weird moving things" | A1, I3 | r147c (12 painted frames), later the title video | the title plays painted frames or the video, no warping pieces |
| R-489 | (111) "Checking that all adventure sites are in and complete? … little descriptions and visuals for all the puzzles, include any pop-ups … single level adventure sites?" | E3, N2 | r148 (every floor: puzzle, hidden room, trap; one-floor sites: the puzzle opens the hidden room) | every floor of every site can be finished; a one-floor site's puzzle pop-up says a hidden door gives |
| R-490 | (111, found) the crypt pieces were never painted — their sheet shared an older sheet's name | D7, M8 | r148 (renamed sc_crypt145_pieces) | no two sheets share a name (`tools` index check) |
| R-491 | (111) the feast hall's braziers and trench flames: six painted frames each, stepping about 5 a second | H8, I3 | r148 (ZFIRE147) | the feast hall: the flames move, each at its own point in the loop |

### §R — run 7's rows (found tonight)
| Row | Note | Elements | State | Check |
|---|---|---|---|---|
| R-492 | (found Dec 28, run 7, P3 on a phone) every site's foot line read "WASD: Move · SPACE: Attack · Tab: Interact" — plain page text, never reworded | J6 | fixed (27zzzzZZg §1) | `tests/test_pt1228.py`: no WASD or SPACE in the line on a phone |
| R-493 | (found run 7) the site and harbor screens said "↑ ↓ to choose · Enter · Esc" on a phone | J6, E1, F1 | fixed (§3) | test_pt1228 |
| R-494 | (found run 7) the lines at the top (showNotif) never took the phone's words: "press M out there" | J6 | fixed (§5) | test_pt1228 |
| R-495 | (found run 7) the fjord mines were told as towers: "▼ Floor 2 · Go Down to Floor 2" on floor 3, "Climb Up" for the way on, a tower's 🗼 in the bar | E4, F6 | fixed (§2, words only) | test_pt1228 at Greyhollow's deep floor |
| R-496 | (found run 7) the familiars' chips (#fam-hud) stood over the festival board, its games and the dialogue box, and mid-screen on a phone | J2, J5 | fixed (§4, §6) | test_pt1228: hidden while a dialogue is open |
| R-497 | (found run 7) the hosted build asked for the cut canopy-bed clips (assets/hero/bed/bed.json): a 404 and a console error on every play page | L4, B12 | fixed (§7) | test_pt1225, test_pt1227: no page errors |
| R-498 | (found run 7) on a phone Runa's side card rose under the ? button and over the little map | J5, J2 | fixed (§8) | test_pt1228 |
| R-499 | (found run 7) mouse words on a phone: "Press Space (or click)", "Double-click to equip", "click for details · N to switch", "click to add/remove" | J6 | fixed (§9) | test_pt1228 |
| R-500 | (found run 7) on a phone the forge door's prompt clamps to the top left over the HUD when the forge is above the view | J2, J5 | open | the forge doors on a phone |
| R-501 | (found run 7, your GPU) arriving in realm 2 took 1,635 ms (Dec 27: 460) | L11 | open — watch | `lag.py arrive` |
| R-502 | (found run 7) "Sealed — defeat the guardian" over a boss's name bar; monster names piled at the forge hearth; two labels on the hero's head at the Ashmouth mine; three at a bindstone | J2 | open (R-145, R-278 kin) | the label sweep on site floors and at bindstones |
| R-503 | (found run 7, on your GPU too) a plank strip across a Gildenmark lake, stair-stepped, ending in open water (the tour's bridge_1) | C2, W3, W5 | open | every bridge cell: a painted deck that reaches land at both ends |
| R-504 | (found run 7, on your GPU too) Cinderheim's lava meets the ground in square stair-steps (bridge_5) | C2, C3 | open | the lava's edges soft, never along the tile grid |
| R-505 | (found run 7) two flat white spikes on Ironwall's landing | M1, F5 | open | Ironwall's landing: no flat white shape |

- **J6 in the robot's phone runs (run 7):** the robot presses keys, and the game then words everything for the keyboard. A phone path now fixes "Controls shown for: Touch" (ZIN.setPref), and the nightly also reads every page-text line and window on a phone (site lines, screens' foot lines, the lines at the top, the festival games, the inventory) for key names.

### §L — run 7's lines
- **L-v25 (Dec 28) · The GPU boss pass measured nothing.** Since Dec 27 (E13) a boss gathers only when the hero walks into its arena; `tests/vis/lag.py` waited for a boss that never came (0 frames, the Molten Isles). **Fixed:** it steps into the arena as `probe_boss.py` does.
- **L-v26 (Dec 28) · The quiet-hour probes.** Village walk 5.6 / 22.1 / 75 ms (Dec 27 midnight 9.6 / 37.8 / 556); realm arrivals 5–6 ms at the median; boss fights 0.4–0.7 / 3.3–5.3 / 7–12 ms, no frame over 33 ms in seven fights, 150–155 uploads a fight. Boss-floor textures 449–506 MB (L-B5: 250) — L-P2 / L-P14 open.
- **L-P18 · The light map only when something moved.** A dirty flag beside the 30 Hz cap (L-R19): redraw when a light, the hero or a wall's light changed. Expected: about half a boss fight's uploads when you stand and fight. Small.

*Backfill so far (Dec 28): docs 60–111 done (102 and 103 held no play notes; 110 earlier), 114, 116, 119, 121, 123–136. Next: 112, 113, 115, 117, 118, 120, 122, then 137–146.*

## Dec 28 evening additions (Kris's Lab answers; `src/js/27zzzzZZh-teach1228.js`, `tests/test_teach1228.py`)
- **T-R1, as built:** every lesson that used to fall to Oswin is spoken by the person it belongs to, in their own words; a lesson about something you *do* waits for you to do it (a task line at the top until you have), as Brask's does.
- **T-R2 · Equipping is taught once, by the seller (Kris ✓ A).** The first time a piece of gear you bought is not worn: the seller says so, the pack opens by itself, the new piece pulses gold with an arrow ("Click it, then Equip"; on a phone "Tap it, then Equip"), its slot glows, and the arrow moves to the Equip button when the piece is picked. When it is on: "There — that's how it's done …". The pack stays open; a drill that follows (Brask's swing) waits until it is closed. A later first piece from another shop: one line from that keeper.
- **T-R3 · Lessons for what we had forgotten:** the festivals (Elder Runa), the mount a boss dungeon gives you and the next realm's ground it crosses (Hana), the secrets (Old Fenwick). The crypt's echoes were already told (ZF170, the first guardian beaten).
- **C8-R1 · Every fire burns like the feast hall's (Kris ✓ round 154 option C):** drawn flames growing from a semicircle at the painting's own flame, a tight glow, a gentle sway, each fire on its own time; only fires in view are animated.
- **F7-R1 · The fjord folk have names and stories:** each fjord's trader and well-keeper wears a name; the first talk of a visit is one of four greetings, each talk after that one more of their ten lines, then Trade (or Drink) or Goodbye. On every isle, the people at the landing win over the village's story stone.

### The teachers (T-R1) — Dec 28 evening
| Element | Teacher | Waits for you |
|---|---|---|
| Equipping | the seller (Brask first) | yes — until it is on |
| Shops and selling | the keeper of the shop you are in (Tilda / Pell / Benno / Brask after his drill) | — |
| Potions and food | Morwen | yes, when you are hurt — drink or eat |
| The tavern | Rolf | — |
| Camps | Watchman Corr | — |
| The bow | Brask (outdoors, bow in hand) | yes — loose an arrow |
| Elements, spells and mana | Morwen | spells: yes — cast |
| Seasons, waystones, bindstones, festivals | Elder Runa | — |
| Soulglass and the Glimmerhall | Sólveig | — |
| Familiars, Together! | a fairy of your familiar's realm | familiars: yes — choose one |
| Skills | the castle master | yes — use it |
| Mounts; the boss dungeon's mount and the next realm | Hana | — |
| Sky ports | Captain Vela | — |
| The forges, the great hearth | Dunn | — |
| The crafts | Garrick / Iva / Morwen, by shop | — |
| Secrets | Old Fenwick | — |
| Moving, the map, the guild, bed, sites and floors, death, wards | Oswin (the guild's own) | — |

### The fjord folk (F7-R1)
| Fjord | Trader | Well-keeper |
|---|---|---|
| Greyhollow (Gildenmark) | Asgeir | Torunn |
| Mistfall (Fernheim) | Eydis | Arne |
| Ironwall (Cragland) | Halvor | Gyda |
| Ashmouth (Cinderheim) | Svala (was proposed "Bersa": too close to the hamlet's Bersi) | Kolfinna (was "Rannveig": too close to the hamlet's Ranveig) |

### New rows
| Row | Note | Elements | State | Check |
|---|---|---|---|---|
| R-333 | "the first time i buy an item with brask, he should teach me how to equip it in inventory … dialogue … inventory popping up and visual help" (✓ A) | T-R2 | built | `test_teach1228` |
| R-506 | "execute this plan, but also think about how to expand for other game elements, like what the festivals do, how mounts help you move around the next unlocked region, and anything else we may have forgotten" | T-R1, T-R3 | built | `test_teach1228` |
| R-507 | "i want the pixel art version for these … look back at the development of the fire we did for the feast hall" | C8-R1 | built | `test_teach1228` (the flames move) |
| R-508 | "make sure we have 4 different variations of these lines. And then another 10 individual lines related to their backstory" | F7-R1 | built | `test_teach1228` |
| R-509 | (found Dec 28 evening) on every isle the village's story stone ("[Tab] Geode village") stood over the trader and the well | F7-R1 | fixed | `test_teach1228` |
| R-505 | (run 7) the white spikes on Ironwall's landing — **reproduced Dec 28 evening**: just south of the lamp post by the trader, the landing's own sprite `wi3b_1_0_a` s12 (50 × 90) | M1, F5 | open — for run 8 | — |

## Dec 28 night additions (Kris playing live; `src/js/27zzzzZZi-order1228.js` … `27zzzzZZn-guide1228.js`, `27zzzzZZl-play1228.js`)

### New rules (verses) — each is a nightly check from now on
- **W4-R3 — the outline is never lost.** Whenever a standing picture covers any of the hero, the light-blue ring shows on the covered part (on foot and mounted). The tour must FAIL when a covering picture exists and the ring drew nothing (run 7's tour change "cut && covered===0 ⇒ no ring" hid the Dec 28 erase-cut regression; the cut is now off, `ZD28.olCutOn=false`, and `ZOL28` keeps only pictures whose own pixels cover him). Check: `ZOL` ring visible behind Home's back wall; `ZOL28` rejects a bush that only touches his box.
- **M9-R2 — the size sweep includes every state.** The hero's drawn height and feet are measured in dialogue, paused, mid-cut-scene, mid-lesson, and while an NPC talks to him, not only while walking. (Missed: "when oswin talks to you, you somehow change to a smaller size" — the sweep only walked.) Headless shows 64–67 px through Oswin's talk; Kris's GPU showed ~30 % smaller: the sweep also runs on his PC (F9) each week.
- **W9-R3 — nothing hides another thing by more than half.** Two standing pieces may overlap, each keeping its keep-out zone, but no piece may cover more than 50 % of another; the smaller one steps aside or is taken away (`ZP28.unhide`). Check: the tree by the tavern's lamp; nightly sweep lists `ZP28.shifted/gone`.
- **W9-R4 — placed like the real world.** Pieces that belong together (chair and table, bench and wall, lamp and door) stand at the distance they would in life — a chair beside or tucked at a table, never on it; a lamp beside a doorway, never in the way of a door or a walk.
- **W10-R — on top or behind, always the same.** A flat piece (mat, rug, target, puddle) always lies under everyone; a site's stairs always draw under the hero when he is near them (`ZPK1223.onStair` now a tile either side, one above, two below). Nightly: `ZP28.flatSorted(ws)` must be empty; a walk across Pia's mat and onto each site's stairs from all four sides.
- **W11-R — inside, nothing straddles a wall.** A floor piece never pokes past a side wall; a wall piece never hangs down past the wall's foot (`ZP28.roomCheck(sc)` empty in every building).
- **J-R7 — text stays up long enough to read.** Any text that goes away by itself stays at least max(1.6 s, 70 ms per character); combo words 50 % longer than before. Speech in a side card becomes the bottom dialogue box (`ZP28.spoken`).
- **H-R9 — no line says what hasn't happened.** Dialogue is read against the save: "they wove our first quest" before any glory mark is false. Each nightly reads every line spoken in the first hour against the state at that moment.
- **S-R6 — no out-of-date text.** Removed mechanics never show in words: waystone travel fees (travel is free), site time guesses (removed Dec 28 night), "You're on your way" banners. Nightly grep of all shown strings against the removed list.
- **K-R4 — calm unless you can see a fight.** The skirmish plays only with a foe in view that you are fighting; it gives way under every cut-scene, when a Binder falls (his helpers fade), and on Pia's meadow (the village day tune).
- **C10-R — mist only over broad water.** Fog, mist and wisps only where 15 of the 24 cells round a point are wet; the moving-water flipbook only within a tile of open water (no "breathing" lines on grass). Missed because Dec 28 filtered water tiles only, and the mist sits on the reeds and mud of the bank.
- **C9-R2 — every leaf layer follows the season** (the page's falling-leaf layer too; it kept a fixed autumn list).
- **B6-R3 — the hero never puts a light out.** A light he walks near or behind stays lit on its own picture; it is only kept off his own pixels (`ZGLOW28.cut`). Front-of-building warm pools are gone (consistent lighting).
- **C8-R2 — fires stay on their bowls.** Every moving fire re-reads its brazier each frame and is painted in the brazier's colors (`ZP28.fireOff(ws)` empty).
- **T-R4 — first-time lessons come from a person.** Oswin teaches "make current" and the yellow arrow's distance; Runa teaches picking the next quest; the twin opens Quests → Tome → Saga, pointing at each; after Oswin's Saga talk the Quests open with the first Saga quest current.

### New rows
| Row | Note | Elements | State | Check |
|---|---|---|---|---|
| R-510 | "we need to wait for the world to load before we start oswin's intro" | A, T | fixed (ZORD.ready) | first-walk test |
| R-511 | "oswin says 3 good hits … update to 2 hits" | H | fixed | text |
| R-512 | "this line needs to wait until the shepard thanks you" (Come along; lambs) | H-R9 | fixed (ZORD queue) | order test |
| R-513 | "when facing back, your cloak is in front of you" | B, M9 | open — remakes prepped (Anim) | Lab |
| R-514 | "when oswin talks to you, you somehow change to a smaller size" | M9-R2 | open — on Kris's GPU only | weekly PC sweep |
| R-515 | "the crypt shouldn't be placed on the road … behind the guild hall" | D | fixed (ZECHO.spot) | bake |
| R-516 | "the runes at the center green still lose their light" | B6-R3 | fixed (ZGLOW28) | `ZGLOW28.dark` |
| R-517 | "the chair … is effectively on top of the table" | W9-R4 | open | guild interior |
| R-518 | "this is actually a teaching moment for oswin … current quest … yellow arrow … how far" | T-R4 | built (ZG28) | guide test |
| R-519 | "terrible lag for chosing it" (Make current) | L | open — not reproduced headless | PC F9 |
| R-520 | "you're on your way … remove this" | S-R6 | fixed | text |
| R-521 | "referring to needing to pay to travel from waystones needs to be removed" | S-R6 | fixed | text sweep |
| R-522 | "for your first completed quest, the quest menu should pop-up … runa should instruct you" | T-R4 | built | guide test |
| R-523 | "the area occupied by buildings has gotten too large … the blue outline … got removed!!!" | W4-R3 | fixed (VB_FRAC 0.5; outline back) | tour |
| R-524 | "Quests (Q), then Tome … tome go yellow … then the same thing for … saga" | T-R4 | built | guide test |
| R-525 | "we have 2 different ways the saga's tell us stuff, we need to only have 1" | J | built; portrait `pt_saga_book` ordered | text |
| R-526 | "when your twin exits the library, they go right first" | N-M | fixed | walk test |
| R-527 | "birds are still flying weird, and bouncing up and down" | C | open | motion frames |
| R-528 | "they have not yet woven the first quest" | H-R9 | fixed | text |
| R-529 | "weird pink artifact flying around zeldor while he is standing" | B, M | open — idle strip re-despeck | Lab |
| R-530 | "more precise cutting around the laterns in the relic hall" | W4, M | open | Relic Hall |
| R-531 | "we need to label whom sven is" | D | fixed | armory |
| R-532 | "we need to actually have timed blows … 0.5 second … faint to bold" (✓ 0.55 s / 0.80 s ± 0.1) | G | built (ZCOMBO) | combo test |
| R-533 | "we don't have a shield yet, needs to wait for this line" | H-R9 | fixed | armory |
| R-534 | "pink dialogue about sven … disappears before you can read it" | J-R7 | fixed | text timing |
| R-535 | "the text that pops up … combo … needs to stay about 50% longer" | J-R7 | fixed | hit numbers |
| R-536 | "the door of the armory glows slightly yellow … same for all the buildings" | B6-R3 | fixed (front pools hidden) | `ZP28.fronts` |
| R-537 | "i'm still getting orange leaves next to the relic hall … check into why" | C9-R2 | fixed (page leaf layer) | season walk |
| R-538 | "this tree here covers up the lamp post … never … more than 50%" | W9-R3 | built | `ZP28.unhide` |
| R-539 | "weird overlap going on for pia's objects … should be on top of" | W10-R | fixed | `ZP28.flatSorted` |
| R-540 | "the fire animations here are not lined up … coloration does not match" / "the fire location also changed when i talked to pia" | C8-R2 | fixed | `ZP28.fireOff` |
| R-541 | "2 out of 3 juggling pins had a glow" | D | fixed | pins |
| R-542 | "pia's pin pickup … sounds like skirmish music" | K-R4 | fixed | music |
| R-543 | "important pop-ups like oswin telling you to come back … should be a dialogue box" | J-R7 | fixed (side speech → box) | `ZP28.spoken` |
| R-544 | "when walking close to a latern or building at night, you extinguish their light … don't cause other hero miscoloration" | B6-R3 | fixed (light with a hero-sized hole) | glow sweep |
| R-545 | "a little version of zoldor … with a blue outline" | W4-R3 | expected gone with the erase cut off — watch | tour |
| R-546 | "the pixel art image of the waystone and a pixel green flag" (a guard's stone wall and mine trap left after the fight) | M11, G | fixed (they expire) | camp walk |
| R-547 | "after defeating the scarecrows … he should lead you to the stables" (✓ Hana gives the horse as Tob's reward) | T, D | built (ZTOB) | walk test |
| R-548 | "the horse post and water in front of the stables … blocks your entrance" | W9-R4 | ordered (vb_stables2 + seasons) | — |
| R-549 | "the bench … in the apothecary … straddled … the wands … somewhat on the floor" | W11-R | fixed | `ZP28.roomCheck` |
| R-550 | "i tried to go to sleep, and just woke zola instead. move the twins beds" | D | fixed | home |
| R-551 | "the mist from the stream is still here … look into why" | C10-R | fixed | mist count |
| R-552 | "the larger pond at the foot of the spring was not made … look into why" (pools painted Dec 24 but never placed) | C | open — both in the Lab (Kris's pick) | Lab |
| R-553 | "these dark black lines in the middle of the grass that breathe" | C10-R | fixed (flipbook only near water) | diff |
| R-554 | "oswin … should not pop up to talk about other things like the ravens" / "your quests should pop-up and the first saga quest should turn into your main quest" | H-R9, T-R4 | fixed | text |
| R-555 | "when doing the cut-scenes, you should go back to calm music" / "after freeing the spirit and defeating the binder, intense skirmish music is still going" | K-R4 | fixed | music |
| R-556 | "the blue arrow for … main saga quests needs to have a number … not be overlapping with the season" | J | fixed | minimap |
| R-557 | "i don't like the reference to amount of time the adventure site will take" | S-R6 | fixed (all removed) | text sweep |
| R-558 | "sometimes being on top of, sometime below … stairs" | W10-R | fixed | stairs walk |
| R-559 | "the little pop-up for acheiving the next level … bigger … pause … centered … banner frames" | J | built (ZLVL) | level test |
| R-560 | "the keeper … was not walking, just hovering" | B, G | open — walk clip to order | Anim |
| R-561 | "the rune wall is nice, but we need to update to painted images" / "the boss should not have appeared until i solved the floor" | E-R12, M | wall ordered (sc_rw1228); boss waits for the puzzle | arena test |
| R-562 | "the words are obscured by my buttons on the bottom … bible verse … whom teaches me the spell?" | J-R8, T | words above the bar, bar hidden in scenes; who teaches — Lab (spell1228) | `ZP28.underHud` |
| R-563 | "when you rest to the title screen after defeating an adventure site … i should not have an option to rest by the hearth" | A | removed; proposal in the Lab (rest1228) | site end screen |
| R-564 | "when we are loading, the title image should not move in and out" | L, A | still background | loading screen |
| R-565 | "these objects need to be removed from the road" | W9-R5 | removed (`ZP28.offRoad`) | `ZP28.onRoad` |
| R-566 | "the fair gal here was getting smaller and then larger while walking" | M9-R3 | evened per frame | `ZP28.folkSize` |

- **J-R8 — no words under the buttons.** No text a player must read sits under the action bar or the button row; full-screen story scenes hide both and keep their words in a band above (nightly `ZP28.underHud()` empty in every overlay).
- **E-R12 — the boss waits for the floor.** On a last floor with a puzzle, the boss's circle wakes only after the puzzle is solved.
- **W9-R5 — nothing small on the road.** No stones, logs, tufts or small rune stones on a road's stones (`ZP28.onRoad(ws)` empty on a walk along every road).
- **M9-R3 — moving NPCs keep one size.** A villager's drawn height changes by no more than 4 % across its frames while walking (`ZP28.folkSize(ws)`).

## Run 8 additions (Dec 29, nightly in Kris's thread, PC main)

### New rules (verses)
- **M9-R3 (extended) — a villager's walk is one size.** Every walking frame of a painted villager is held to the height of that villager's own standing frame (a table measured off the atlas, the same in every build); nightly `ZP28.folkSize(ws)` empty while folk walk. Found: Marta's (vf_vendor) stride frame is 86 px against her 113-px stance.
- **M9-R4 — a villager's Gemini strip is his painted size.** The strip is scaled by ZAtlas's own measure of the painted figure every draw; no villager move draws him taller than he stands. Check: Brask's strip 60–120 px and steady within 20 % (test_n1228).
- **C2-R2 — no bridge into deep water.** Boards that run past a bridge's last land contact into deep water are taken back into the water when the world is made (piers, docks and harbor landings are left alone); `ZBRIDGE.dead(wd)` lists any left. Found: 3 places (Gildenmark lake R-503, a Fernheim river, one more).
- **C3-R2 — lava edges are never the tile grid.** Lava and the ground beside it wander a third of a tile into each other (R-504).
- **T-R5 — the freed master teaches her spell.** After a mage tower's "before the dark" scene, the master stands in the tower (one robed figure recolored per tower) and teaches the spell, its key and its mana in the dialogue box.
- **C11-R — the spring's pond and its stream.** A small pond of wadeable water at the spring's foot, the whole stream in the spring's turquoise (its own water kind); test_n1228.
- **L-R12 — measure A/B before blaming new code.** When the cloud test machine is slower than the night before, run the probe with the newest modules switched off; tonight both runs were alike (village p50 18.7 ms on, 27 ms off), so the slowdown was the machine, not the code.

### New rows
| Row | Note | Elements | State | Check |
|---|---|---|---|---|
| R-567 | (Lab an1228_npc ✓) "The first villagers and teachers moving (25 of 174 clips)" | B, D | in the game | test_n1228 (Brask) |
| R-568 | (Lab an1228_cape / an1228_z62 ✓) Zola's cape remakes and 62 % remakes | B | in the game | anim index |
| R-569 | (Lab an1228_bed) "these are still all bad. zoldor gets taller … does not look like him … redone" | B, M9 | open — Lab question bed1229 | — |
| R-570 | (Lab equip_b1228) "pop directly to the inventory once buying the sword … close the window that shows what you can buy" | T-R2 | fixed | test_teach1228 |
| R-571 | (Lab sm1228) "create a fresh new smelter image with everything … inlet and outlet for the stream" | D, C | painted (vb_smelt2/_lit/_ruin); Lab question smelt1229 | — |
| R-572 | "the freed master should … show the freed master … a generic one that just changes color" | T-R5 | built | test_n1228 |
| R-573 | "use pixel art to show a little pond that connects to the pixel art streams" | C11-R | built | test_n1228 |
| R-503 | (run 7) plank strip ending in open water | C2-R2 | **fixed** | `ZBRIDGE.dead` |
| R-504 | (run 7) lava stair-steps | C3-R2 | **fixed** | tour bridge_5 |
| R-505 | (run 7) Ironwall's white spikes | M1 | **fixed** (hidden by name; its canvas is freed after upload, so it cannot be read) | — |
| R-574 | (run 8) Marta shrinks on one stride frame | M9-R3 | fixed | `ZP28.folkSize` |
| R-575 | (run 8) Brask's strip drew 40 % larger than his painting at times | M9-R4 | fixed | test_n1228 |

### Backfill (run 8): Kris's notes in round docs 112, 113, 115, 117, 118, 120, 122
| Row | Note (doc) | Elements | Check |
|---|---|---|---|
| R-576 | "remove the mini-volcanoes' key requirements" (112) | F | `_forgeNeeds(r)` returns nothing |
| R-577 | "spread single toilers" (112) | F | `ZF149.solo` — 7 single bound spirits a forge floor |
| R-578 | "2.5D rugs" (112) / 2.5D floor pieces ✓ (113) | M | `ZPERSP.RX` matches rug, mosaic, starmap, rune_circle, stage, dais, pool |
| R-579 | "six saves per player" (112) | K | `ZSave.SLOTS === 6` |
| R-580 | "Old Grimmar's drawn face" (112) | B, S | `ZPORT149.miss` empty; audit check 11 |
| R-581 | "go back to only the mana gauge once you get the first spell" (112, 149b) | H | `ZVIT.THREE149 === false` |
| R-582 | gear-slot filter (112) | H | `ZINV.only` exists |
| R-583 | "12 painted frames is really bad" (112, 149b) | A | `ZT147.on === false` |
| R-584 | "feast hall fires now hover awkwardly above the braziers" (112, 149b) | N | `ZFIRE147.SINK` 0.12–0.2 (foot in the bowl) |
| R-585 | title hold "only 1.0 seconds" (113) | A | `ZTP149.HOLD === 1.0` |
| R-586 | forge rising, pick B (113) | F | `ZR150` present; a forge needs tower + dungeon + one island |
| R-587 | the site screen only from Tab at a site's door; visit difficulty (115) | E | `ZSS152` present |
| R-588 | gold where it piles up (115, eco151 picks) | G | `ZG152` present; a site cleared twice pays no gold |
| R-589 | "what are ways we could make zeldara more visually appealing …" (117) | M, L | the looks are on (`ZLOOK.on`) with the frame-rate watch |
| R-590 | look_alive: "make sure this doesn't add a bunch of lag" (118) | L | `ZLOOK.watch` exists |
| R-591 | "a separate hall … not a doorway in the back of the library" (118) | D | `ZGR153.LIBDOOR === false`; `ZHALL155` present |
| R-592 | "don't get any parts of the game too dark" (120) | P | night budget test; underground median ≥ 45 |
| R-593 | "a weird flashlight effect through a pinhole where the walls meet" / "the chest didn't seem to have any height" / "lava should provide a light source" (120) | P | `ZFX156.on`; `ZFX156.SOLID` lists chest, pillar … |
| R-594 | "make an estimate on the total file size … as a download on steam" → "budget can be up to 2.5 GB" (122, 123) | L | `tools/size/size_budget.py` total under 2.5 GB |
| R-595 | "the new layouts of all of the adventure sites …" (122) | E | the site atlas (Lab: Adventure sites) |
| R-596 | "make sure the lab gets updated for all items i need to address, and add any lab tabs, as needed" (139) | N3 | every ask in its theme tab (this report lists them) |
| R-597 | "go back to individual image and video requests, instead of the composite script, and just tell me all of the commands to enter" (139) | Run | every message lists commands one at a time |

## Dec 30 additions (Kris's notes and Lab picks after run 8)

### New rules (verses)
- **M9-R5 — front and back clips follow the side you last headed.** A clip seen from the back or the front that is painted turned a little to one side is mirrored when the one moving last headed the other way (hero, twin, villagers, teachers; walk, run, idle, block, roll, attacks, spells, shield bash, Godsbane). Fixed scenes (bed, sleep) are not. Check: test_n1228 (walk away after heading left → mirrored; after heading right → as painted).
- **D-R9 — a building outside the wall stays outside every stage's wall.** Anything placed "outside the walls" is measured against the largest wall the village will ever build (octagon radius VR.wallR plus the yard bulge), two tiles clear. Check: test_n1228 (the Smeltery).
- **C11-R2 — a painting's water meets the world's water.** A building painted with its own channels (the Smeltery's inlet and outlet) has the stream cut to touch each channel, reaching under the picture's edge, and never vanishing under a road.

### New rows
| Row | Note | Elements | State | Check |
|---|---|---|---|---|
| R-598 | "when walking away from the screen, i always saw zeldor with his feet slightly off to the right. if he is facing left, we should see the feet slightly off to the left … think of other places where a mirror image of the animation could be used" (Dec 30) | B, M9-R5 | built (`ZMIR`, `?mirror=0`) | test_n1228 |
| R-599 | (Lab smelt1229 ✓) "these are great! however, we might need the mirror image, such that the stream lines up better with the inlet for the smelter" | D, C11-R2 | built (`ZSM30`, `?smelt2=0`) | test_n1228 |
| R-600 | (Lab smeltwall1229) "A" — move the Smeltery outside the largest wall | D-R9 | built | test_n1228 |
| R-601 | "i still don't see a harbor one, so not sure if we have the updated harbor with notch to review yet" (Dec 30) | N3 | the dock1229 question moved to the Harbor tab with the painting (it had none) | Lab |
| R-602 | "i picked zola, and the first image shows zoldor, once oswin stopped talking it snapped to zola" · "the small version of the hero still shows up when oswin talks" (Dec 30) | M9, A | fixed: the hero is drawn while the World is paused (item 51) | play1228 51 |
| R-603 | "when attacking, the animation is now totally messed up, and cut very wrong" · "the blue outline … around a small version of zoldor" (Dec 30) | M9, W4 | fixed: never the old drawn hero — the last painted frame is held while a move's page loads (item 52, `?heldframe=0`) | play1228 52 |
| R-604 | "the roll animation is also not cut properly, when rolling to the left … as well as to the right" (Dec 30) | B, E8 | fixed: the side roll plays only to standing (Zoldor frames 0–12, Zola 0–11), not into the clip's next dive | assets/anim index act |
| R-605 | "we also still have the pink artifact … floating across the screen … not taking out the backdrop fully" (Dec 30) | B | fixed: loose key-colored specks removed from every non-spell strip (tools/anim/anim_unpink.py) | — |
| R-606 | "did we not yet fix the wrong position of the cloak for zoldor? … in front of him … when he's faced away" · "make sure we put in new animation requests for this" (Dec 30) | B | asked: a new back picture (r1230 hm_back_cloak) → wave H2, 15 back clips (tools/anim/anim_back1230.py) | Lab Anim |
| R-607 | "still have the issue of the lamp not being cut properly in the deed hall and obscuring too much of the hero" (Dec 30) | W4, D6 | fixed: the two front pillars end at their own edge; each lantern is cut along its own outline (item 53) | — |
| R-608 | "the fire still doesn't line-up to these braziers, it needs to be higher" (Dec 30) | N | fixed for the Green's pillar braziers (vl9_lamp_4, −12 % of their height) | ZP28.FIRE_DY |
| R-609 | "i still have the orange fall leaves next to the hall of deeds, 3rd time i've asked" (Dec 30) | C9, M | fixed: the cause was the painted leaf flipbook (an_leaf), which bypassed the season's list; it is used only in autumn now (item 54). Why missed: the Dec 27 fix changed the leaf list but not the flipbook path | — |
| R-610 | "this line from oswin needs to wait until i've tried rolling … at least 2 seconds until after i've rolled for the first time" (Dec 30) | J-R | fixed (item 55) | — |
| R-611 | "when i went to the runestone with elder runa and pressed tab, the quests popped up first instead of the map … waystone map first, then the quests" (Dec 30) | J-R, T | fixed (item 56) | — |
| R-612 | "zoldor doesn't walk out of the library anymore to show me the hall of deeds" (Dec 30) | J | fixed: the library talk was rewritten (guide1228) and lost the twin's walk-out hook | — |
| R-613 | "something is wrong with the bush, it looks like its burning … moving smoke" (Dec 30) | C3 | fixed run 9 (5f891f2): the first village's chimney puffs were still placed at the OLD drawn forge's top-right corner — the bush there; gone with the painted buildings (item 57) | tests/test_r9.py |
| R-614 | "the light from the runes in the town center is still going on and off when you are close to it" (Dec 30, night) | P, B6-R3 | open — run 9: the eight rune glows round the Green keep their alpha, depth and size with the hero beside, below or behind the lower and upper stones (test browser, forced night); to look at on your GPU (added to the tour) | — |
| R-615 | "clicking on quests in your quest journal still takes about a second" (Dec 30) | L, R-519 | run 9: not seen in the test browser (handled in 3–28 ms, lit in 9–54 ms, no redraw while open); the button now answers the press and every press is timed (item 58) — to confirm on your PC | ZP28.clk; tests/test_r9.py |

### Backfill, run 9 (round doc 125 — round 162)
| Row | Note | Elements | State | Check |
|---|---|---|---|---|
| R-616 | "the night watchman is terrible. this needs to be a person sprite, not a spirit" (125) | P, C | fixed r162 (Watchman Corr, vf_guard) | night shot: a painted person with a lantern, no spirit |
| R-617 | "walk slowly … go throughout the village during the night, like its doing a route" (125) | P | fixed r162 (14 door stops, ~4 min a lap) | ZW162 moves between stops at night, gone by day |
| R-618 | "this lab still shows things at like 4x speed" (125) | Lab | fixed r162 (virtual clock in the recorder) | Lab videos at game speed |
| R-619 | "the middle part of the tree seems to still get lighter than the rest" (125) | P, C | fixed r162 (glow weighed against the painting) | night shot of the Green: the tree's middle no brighter than its roots |
| R-620 | "laterns and village lighting seems to be placed randomly. create thesis …" (125) | P, D | fixed r162 (lamps by district, ZD162) | night shots: each district's lamp kind; seams.py lamp checks |
| R-621 | "now the pulsing of light seems to almost be gone. let's go somewhere in between" (125) | P | fixed r162 (4 % breath) | ZL159.DEPTH 0.04 |
| R-622 | the Returning Player button's words smaller than New Player's (125) | A1 | fixed r162 (blank buttons, words drawn by the game) | title shot: both buttons' words the same size |
| R-623 | "the zola and zoldor title image to slightly pulse and glow" (125) | A1 | fixed r162 (ZT162.logo) | title: the logo breathes |

## Run 9 additions (Dec 30)

### New rules (verses)
- **C3-R4 — no smoke where no painted chimney stands.** Smoke, steam and sparks come from a painted piece that shows them (a chimney, a vent, a forge mouth) and follow that piece: hidden, moved or replaced, its smoke goes with it. Nothing placed for an old drawn building survives its painting.
- **L-R13 — a button answers the press.** A button in a window changes on pointerdown, and the click that follows the same press never repeats it. Presses are timed; over 300 ms to the changed button is a finding.
- **K-R5 — notices never cover the hero.** On a short screen (500 px tall or less) the notices sit at the left under the hearts, two at most; nothing but the talk box may cover the middle of the screen.
- **Run-R3 — a test names the build it tested, and checks it.** The GPU pass stops when its copy is not origin/main's commit (it tested e190cc8 from Dec 28 to Dec 30 because the checkout silently refused).

### New rows
| Row | Note | Elements | State | Check |
|---|---|---|---|---|
| R-624 | (run 9, P8 on the phone) two notices stack over the hero in the middle of an 844 × 390 screen | K, M | fixed run 9 (item 59) | phone shot: notices at the left |
| R-625 | (run 9) the GPU pass on your PC has tested the Dec 28 build every night since Dec 28 | Run | fixed run 9 (Zeldara-desktop 001ced1: forced checkout, stops on a mismatch) | report.md names origin/main |
| R-626 | (run 9 reviewer) labels run together at the top of the Green ("…rf ForgerCaptain Vela"); two Tab prompts at once on the Green | K, A | open — S3 | Green shot |
| R-627 | (run 9, P8 after a tower) the village ground showed as flat grey squares 9 s after coming back from a site, drawing off (robot) | C, B9 | open — S3, to check on your PC | village after a site |

## W11 — Every object: walk on, pass behind, or walk round (Dec 31, Kris: "create a bible chapter that speaks to the blue outline requirement, difference of objects that we walk on top of and ones we go behind and ones that take up volume … every object should be categorized … a check for if an object touches the ground")

Every painted object in the world, in buildings and in sites belongs to exactly one of these kinds. The kind decides three things: whether the hero (and every NPC) is drawn over it or can pass behind it, whether it takes up room where it touches the ground, and whether the light-blue outline shows when it covers someone.

| Kind | Examples | Drawn | Takes up room | Outline |
|---|---|---|---|---|
| **Flat** | mats, rugs, Pia's target, paths, puddles, flowers lying flat, floor inlays, rune circles on the ground | always under everyone | no | never |
| **Low plant** (Kris: walk through, drawn over you) | bushes, tall grass tufts, flower clumps, ferns | sorted by its foot: in front of you when you are north of it | no | no (too small) |
| **Standing** | rune stones, wells, crates, barrels, stumps, statues, waystones, braziers, lamp posts, trees | sorted by its foot | yes, an ellipse at its foot | yes, only the covered part |
| **Low wall / fence** (Kris: solid, behind them from the north) | the shepherd's stone wall, pen fences, garden walls | sorted by its foot | yes, along its whole length | yes, on the covered legs |
| **Hanging** (Kris: post solid, the hanging part drawn over you) | lanterns on brackets, signs, banners, the Deeds hall's lanterns | the post sorted by its foot; the hanging part over anyone passing under or behind | only the post's foot | yes, only where the hanging part covers |
| **Building** | every house, hall and shop | sorted by its foot line; the front half blocks, the back half you walk behind | the front half (doorway open) | yes |
| **Person / creature** | NPCs, monsters, the twin, animals | sorted by feet like the hero | yes, a small foot ellipse (NPCs and the hero both) | yes, when it covers the hero |

### Rules (verses)
- **W11-R1 — the kind is decided by what the object is, never by its picture's size alone.** Named pictures say it in their name (ZD28.FLAT for flat; wall/fence for walls; the hanging list for brackets). Pieces baked into the world's chunks (wc… pages) are sorted by their foot; they take up room only when upright (at least 40 px and 1.1 × as tall as wide). Run 8's rule broke this (it laid 81 chunk pieces and the low walls under everyone) — fixed Dec 31, item 63.
- **W11-R2 — touching the ground.** Anything whose painted bottom rests on the ground (its lowest opaque row within 6 px of its anchor) is Standing, a Low wall, a Low plant or a Building — never Flat. Only things painted lying down are Flat.
- **W11-R3 — NPCs obey the same kinds as the hero.** A villager north of a wall is behind it; no NPC stands on a wall, a rune stone or a well.
- **W11-R4 — changes keep the kinds.** Moving, repainting or re-baking a piece keeps its kind; every play-test lists, near the Green, the harbor, the shepherd's field and each building's front, any piece whose kind changed (`ZP28.flatSorted`, `ZD28.standing`).
- **W4-R6 — the outline is cut from the frame on screen.** The outline is drawn at the last moment before each frame shows (play1228 item 60), from the hero's current Gemini frame, at his own size; the play-test compares the outline's frame with the hero's frame while walking behind a building (they must match).
- **M9-R6 — every figure is set to its strip's size last.** Villagers' and the twin's Gemini strips are sized just before each frame shows, so nothing in the frame's update can draw them at their painted picture's scale (Oswin drew 99 px instead of 69).
- **J-R10 — a talking NPC rests.** While the talk box is open, or once a villager has stood still a fifth of a second, he plays his talking or standing strip facing you, never his walk.
- **Run-R4 — the build you test is the build that was pushed.** The game names its build in the title's corner and asks you to reload when a newer one is out (item 64); a "still there" note is checked against that build first.
- **B-R12 — strips carry no haze.** No hero or villager move keeps pixels fainter than alpha 28 away from the figure, nor a pink (key) fringe; spells' and skills' smoke and glow are left as painted (tools/anim/anim_haze.py).

### Rows
| Row | Note | Elements | State | Check |
|---|---|---|---|---|
| R-628 | "oswin started too large, about 2x normal size … both he and Runa got large … NPCs go back and forth getting large and small" (Dec 31) | M9 | fixed (item 60) | Oswin 69 px through the opening (was 99) |
| R-629 | "while oswin is talking, he is stuck in a walking animation" (Dec 31) | J | fixed (item 61) | |
| R-630 | "the blue outline … the same wrong size outline of a single pose that is not the right pose" (Dec 31) | W4 | fixed (item 60): the ring was cut from the frame before | outline frame = hero frame |
| R-631 | "the shepard is on top of the wall" · "zoldor should be behind the rune" · "walking on top of the well" (Dec 31) | W11 | fixed (item 63) | no chunk piece flat near the Green |
| R-632 | "the weird artifacts, now blue, that move across the screen" · "pink features that move across the hero" (Dec 31) | B | fixed (anim_haze.py; back moves lossless) | idle_b: 0 pink px |
| R-633 | "the fire in the braziers at pia's area still didn't get fixed" (Dec 31) | N | raised to −22 % (item 54) | |
| R-634 | "the burning bush still hasn't been fixed!!" (Dec 31) | C3 | the old chimney puffs are off in the pushed build; the old door torches and laundry now too (item 65); to confirm after a reload on the new build | build stamp |
| R-635 | "make sure we figure out why these issues are not getting closed" (Dec 31) | Run | four causes found (fixes too narrow; checked only in a fresh test game; timing hidden by the 3–5 fps test browser; run 8's flat rule); build stamp + reload banner (item 64) | |
| R-636 | crypt too close to the guild; guild hall and library too small for their doors; guild chair on the desk; wolf nearer the sheep and chasing; Zola not walking to the Relic Hall; Deeds-hall leaves; NPC talk animations in the dialog window (Dec 31) | D, J, A | open — run 10 | |

## Run 10 additions (Dec 31)

### New rules (verses)
- **D-R10 — the door sets a building's size.** Every painted building is drawn so its door is the same share of a person's height (about 0.85 × the hero); a building on a narrow plot is drawn larger than its plot rather than shrinking its door (the guild 1.3 ×, the library 1.12 ×; play1228 item 66).
- **D-R11 — nothing stands inside another building's picture.** Anything placed near buildings (the crypt, lamps, signs) is checked against every painted building's drawn box plus a tile, not only its plot (item 67's ZDOOR66.hitsPic: the crypt stood behind the Glimmerhall).
- **W11-R5 — a footprint holds at any frame rate.** A step counts as entering a footprint if any point along it lies inside; only a jump of more than 90 px (a teleport) skips the footprints (item 69).
- **Run-R5 — test on Kris's graphics card each night.** The run opens the pushed build in the desktop app's browser pane on Kris's PC and checks sizes (hero, Oswin, Runa), the outline's frame and the journal press there.

### Rows
| Row | Note | Elements | State | Check |
|---|---|---|---|---|
| R-636 | crypt too close to the guild; guild and library small for their doors; guild chair on the map table; wolf far from the sheep; the twin not walking out of the library | D, J | fixed run 10 (75ccf65): items 66–68, 07v chair row, guide1228 closes windows before the walk | P9 shots: chair below the table; wolf at the flock |
| R-637 | (run 10, P9) the crypt stood behind the Glimmerhall once the hall rose | D | fixed (D-R11) | crypt clear of every building box |
| R-638 | (run 10, P9) Sólveig's tale read "…it is ours.1 / 6" (its old page counter inside the talk box) | K | fixed (tale173) | |
| R-639 | (run 10, test_w11) at a low frame rate you walked through a rune stone | W11 | fixed (item 69) | test_w11 |
| R-640 | (run 10, on Kris's GPU) Runa's walking and working strips drew 76 px against her standing 68 | M9 | fixed (item 70) | GPU check: one height per villager |
| R-626 | labels side by side read as one ("…rf ForgerCaptain Vela") | K | fixed (6 px gap, picks1223) | |
| R-614 | the Green's lower rune going dark near the hero | P | open — not seen in the test browser or in the GPU check's frames; waiting for a picture with the build stamp | |
| R-615 | the journal's one-second click | L | on Kris's GPU: 7–94 ms from press to the lit button (item 58) — close if not seen again | ZP28.clk |
| R-641 | harbor take C into the village (Kris's Lab pick dock1230) | D, F | next round: the walkable boards re-laid under the slanted picture, seven berths, the notch at the end landing | |
| R-642 | bed: wait for option C (Kris's Lab note bed1230) | A | waits for the Gemini spend cap | |
| R-643 | "i didn't see the updated smelter as a scene, if we can create that, making sure it looks right and positioned correctly with the stream inlet and outlet as well as how the spring with the little pond looks" (Dec 31) | C10-R, W9-R5 | fixed (item 71): the stream below the outlet is the spring's turquoise, two tiles wide, nothing growing in it; the spring's painting steps off the road, its spout in its pond; scene in the Lab (✅ Check · chk_smelt) | `test_n1228` |
| R-644 | "let's also create lab inputs for all visual components i've requested updating to show how these have been fixed … do this for all fixes i've requested over the past 4 days" (Dec 31) | N3 | built: the Lab's ✅ Check tab, one picture and one question per fix (17) | Lab |
| R-645 | (Lab h2_1231) "new ranged bow b has the arrow fly off to the right, while zoldor aims to the left … the new spell ones seem to cut off without including all of the images of spell effects" | B, M | fixed: the bow's stray arrow frames cleaned; the spells and Godsbane cut again with `tools/anim/anim_spellcut.py` (light un-mixed from the screen, the box takes every pixel above 3 %); all 15 back moves in the game | Lab (h2_compare4) |
| R-527 | "birds are still flying weird, and bouncing up and down" | C | **fixed Dec 31**: the jerky extra moves taken out (gull flap and right roll, crow banks, dragonfly dart and banks); the calm ones blended to 24 pictures a second | `test_n1228` |
| R-646 | (found Dec 31, making the check pictures) a building's old front light could glow again for up to a second before it was hidden (1 test in 3) | B6-R3 | fixed (item 72: held hidden every frame) | `test_n1228` |
| R-647 | (Lab chk_smelt) "the water inlet to the top of the smelter needs to be gravity fed … Replace the spring with an entire new scene that is a small rocky mountain with the spring on top, and a waterfall … a pool, which the smelter water inlet is connected to … toggled by the barrier being raised or lowered. remake as 1 entire object" (✓ mountain on the right; the gate rises on its own when rebuilt; the curving road by the spring ends at the Smeltery) | C10-R | ordered (r1231: vb_smelt3 / _lit / _ruin); laid out when it arrives | Lab |
| R-648 | (Lab chk_fly) "the seagull has a beak for a butt … the dragonfly grows an extra long butt … the movement needs to center around the body of the flyer" | C, M-R15 | crow and butterfly held by the body (`crit1231_body.py`); a new gull painting (an_gull3_1) and five dragonfly clips with a fixed body ordered | Lab |
| R-649 | (Lab chk_lvl) "expand it out to the entire screen, and rotate which screen banner to use" | J | fixed (item 73) | Lab |
| R-650 | (run 11, both playthroughs; runs 10's too) "the voyage to q2_d / q3_d / q3_c did not land": those castle isles' own harbors face the reef; the longboat set you on the reef, and home again you stood there stuck | F4 | fixed (item 75: set down on open ground that joins the world) | `test_r11` |
| R-641 | harbor take C into the village (Kris's Lab pick dock1230) | D, W11 | **in** (07l2-dock1231.js: 143 boards read from the painting, the notch on the landing, the big ships at the side piers' ends; lamps kept off it) — the right-side moorings face the shore here: Lab question | `test_r11` |
| R-651 | (run 11) Dunn's longboat waited on the new dock's boards | H8 | fixed (off the landing's open side) | playthrough |
| R-614 | the Green's lower rune going dark near the hero | B6-R3 | not reproduced; the guard now finds stones laid with the ground pieces too (item 74) | `test_r11` |
| R-652 | (run 11 seams) lh9_post_2 in deep water | W3 | fixed (a post needs ground under its foot) | seams |
