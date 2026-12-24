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

> **Dec 24:** the project copy (`claude/148-the-game-bible.md`) is the fuller one — it adds §W (walk through / on top / behind) and the R rows R-77 … R-170. Until this file is synced from it, read both.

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

## L — Performance and tech

| ID | Element | Expect | Test | Past |
|---|---|---|---|---|
| L1 | First screen | Ready before you see it (start curtain) | [T] | — |
| L2 | Floor and island loads | No long black screens; picker answers at once | [T] | R-24, R-40 |
| L3 | Frame rate | 60 fps on Kris's PC; smooth on a laptop with built-in graphics | Kris's F9 readout | — |
| L4 | Console | No errors or warnings that repeat | [S] page errors in every run | — |
| L5 | Size | The Steam download within budget (ledger); no redundant files | [S] `dist/` sizes | — |
| L6 | Engine | Phaser 4 build plays the same | [F] | — |
| L7 | Desktop build | Zeldara-desktop builds after each push | [S] Actions run | — |
| L8 | World bake fresh | `world.bin.gz` matches the code (SAME WORLD) | [S] | — |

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

## P — Lighting (Dec 24)

*Mirror of the project copy (`claude/148-the-game-bible.md`, which is authoritative). The world is drawn, a night veil (a dark render texture, depth 11.2) is laid over it, every light cuts a soft hole in it, and warm glows (ADD) sit above it. The budget keeps the sum of all lights inside a night.*

| ID | Element | Expect | Test | Past |
|---|---|---|---|---|
| P1 | The night veil | Village #060a1c at 0.6 × night; after every cut the veil is laid back at **0.28 × night** (27zzzzZP `night1224`) | [V] the village at full night | R-27, R-151 |
| P2 | Light sources | The hero (r 200), windows and doors (ZQF157), lamps and door lanterns (≥ 5 tiles apart; cut at 70 %), the Green (mask at half, re-cut 0.35), the lighthouse, the watchman, fires, story glows — each with its radius and strength | [S] count and spacing | R-59, R-80, R-144, R-147 |
| P3 | Night brightness | Guild by the Green, full night, winter, 1280×720: mean **60–115**, < 8 % brighter than 150, p90 ≥ mean + 20 (Dec 24 before: 145) | `tests/test_night_budget.py` | R-72, R-151 |
| P4 | No washout | No ADD light above the hero; lamp glows at 0.6; no halo whitens the ground | [V] by night | R-1, R-47, R-124 |
| P5 | Calm light | Lamps breathe ≤ 5 %, the Green over 7 s | [T] | R-57, R-61, R-81 |
| P6 | Indoors and sites | Sconces ~every 5 tiles; exposure steady as you walk | [V] | R-32, R-51, R-55 |
| P7 | Dusk and dawn | Smooth; lamps stand by day, light only at night | [V] | R-62 |
| P8 | Weakest machine | Smooth on a laptop's built-in graphics | [T] Kris's PC | R-27, R-53 |

## S — Saga and lore (Dec 24)

*The Saga & Lore Book (`docs/saga-lore-book.md`) is the one story reference; the `zola-lore-check` skill checks the web, phone and desktop builds against it.*

| ID | Element | Expect | Test |
|---|---|---|---|
| S1 | The book is current | Rebuilt after any story change (`python3 tools/lore/build_book.py`) | — |
| S2 | Names | Runeheim, Mirrowby, the four realms, Zola and Zoldor; nothing removed spoken of | `python3 tools/lore/lorecheck.py` (S1, S2) |
| S3 | The mystery | Before the feast hall: no god named or titled, no secret; Pip and Wren only after the end | lorecheck S3 |
| S4 | The timeline | 0 · 3 · 6 · 9 · 12 · 28; ages and deaths agree | lorecheck S4 |
| S5 | Who is who | Family ties agree; the forty are the forty; one name, one person | lorecheck S5, S6 |
| S6 | The telling | Captions as in the book's Part 6 | [F] sandbox saga rows |
| S7 | The way you play | Words for touch, keyboard, controller | `tests/test_lore_runtime.py web phone` |
| S8 | Every build the same | Web and desktop bundles carry the source's lines; desktop holds the newest web commit | `lorecheck.py --bundle …` |
| S9 | The road to the Lodestar | Every step reachable and told | [F] |
| S10 | The art keeps the story | Twins the only children pictured before the end; gods never golden or masked | [A] |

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

---

## How the nightly deep play-test uses this

1. Every night (or after a push), every **R** row and every element marked S1/S2 last time is re-tested.
2. Then a rotation: all of §A–§N over a week (about 15 elements a night), each with at least one [V] screenshot looked at, not only state checks.
3. A run that finds nothing is suspect: it must show the screenshots it judged and why each passed.
4. Findings go to the Lab's Playtest tab (each with its picture and a feedback box) and, when the fix is clear and safe, are fixed on a branch (PR) the same night.
5. New elements and new notes from Kris are added here by `zola-game-bible-update`.
