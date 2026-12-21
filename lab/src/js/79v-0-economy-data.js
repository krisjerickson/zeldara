// ═══════════════════════════════════════════════════════════════════════
// ║ 79v-0-economy-data.js — round 119: THE ECONOMY REVIEW (Kris: "do a detailed analysis of all the places you can earn money in the game …
// ║ create a new place in the lab to consider all of this"). LECO.M is measured from the live game (tools/economy/eco_dump.py → eco_model.py);
// ║ the rest is the review: comparable games, theory, critique and proposals for Kris to ✓ / ◐ / ✕.
// ═══════════════════════════════════════════════════════════════════════
var LECO={
  ASSUME:'How the minutes are estimated: the hero at each realm\'s level cap (5 / 10 / 15 / 20) with that realm\'s shop sword; half a second a swing; 6 s to find the next monster out in the world, 3.5 s inside a site, 25 s to cross each floor and a minute for the boss. Gold is the middle of each range. Real play will vary, but the shape holds.',
  // ── what the numbers say, in a sentence each ──
  HEAD:[
    ['3 in 4 gold pieces come from monsters inside sites','Monsters in towers, dungeons, castles and vaults pay their full purse. Out in the world they pay a third (the world cut, 0.33).'],
    ['Finishing a place pays almost nothing','The Dawn Sanctum\'s 98 monsters carry about 9,100 g; beating its guardian adds 200 g. The prize for the hardest fight is 2 % of the run.'],
    ['A rematch pays more than the first win','Boss towers and dungeons: 50 g × realm the first time, 75 g × realm on a rematch.'],
    ['Floor chests are plain (corrected in round 121)','Every floor has its chests — 2 on a tower floor, 3 on a dungeon floor (my round-119 check looked only at the old treasure spots and wrongly said none). Each one is 60 % gold, 40 % an item, the same every time. Round 121 gives them the rarity roll you picked.'],
    ['Alphas are harder but pay the same','An Alpha has 1.6 × health and 1.3 × attack, and the same gold and XP as any other monster of its kind.'],
    ['The first realm is the tightest; the last is flooded','The Grasslands\' kit costs about 12 minutes of site gold; in the Ashlands it costs 6. A full Ashlands sweep brings about 70,000 g.'],
    ['Gold is not the real bottleneck; gems and coins are','A plain monster drops its gem 1.5 % of the time. Every forge recipe, staff and gem setting needs gems, and the jeweller wants 3 Dungeon Coins on top of the gold.'],
    ['One choice can lock a completionist out','Oswin\'s Tankards: the Raven cloak or 600 g, never both. (Round 120 correction: the sky ports\' swords are also sold on Ember Isle and Frost Isle, so the sky ports lock nothing away.)'],
    ['Dying costs a tenth of what you carry','The more you save for a 2,000 g recipe, the more one death costs, so saving up is punished.']
  ],
  // ── every way to earn gold (live numbers are filled in from LECO.M by the tab) ──
  SOURCES:[
    {id:'world',  n:'Monsters out in the world', how:'Every kill: the monster\'s gold range × 0.33. They come back 75 s after dying.', once:false, diff:1, note:'About 200 a realm, two thirds of them guarding camps.'},
    {id:'alpha',  n:'Alphas (gold-ringed monsters)', how:'The same as their kind; 35 % a gem; 20 % a rare forging item.', once:false, diff:3, note:'1.6 × health, 1.3 × attack: harder for no more gold.'},
    {id:'camps',  n:'Camp chests and nests', how:'Chests: 25–45 g (Grasslands) to 120–200 g (Ashlands), plus two items. Nests: 15–50 g and a gem.', once:true, diff:2, note:'33 camps a realm; only about a third are chests or nests. Food, wells and shrines refill every 10 minutes.'},
    {id:'caches', n:'Hidden caches', how:'40 g × realm + up to 20 g × realm, a realm gem and two potions.', once:true, diff:1, note:'18 in all (3 / 5 / 5 / 5).'},
    {id:'inside', n:'Monsters inside sites', how:'The full purse, from the site\'s own monsters: 7–18 on a tower floor, 10–20 on a dungeon floor.', once:false, diff:2, note:'The great earner, and it can be repeated without limit.'},
    {id:'boss',   n:'Boss towers and dungeons', how:'First win: 50 g × realm, plus a region, rings or a mount. Rematch: 75 g × realm, a gem and an item.', once:false, diff:4, note:'The rematch pays more gold than the first win.'},
    {id:'vault',  n:'Treasure vaults', how:'First: 60 g × realm + 15 g a floor, a gem, a piece of gear, a relic (+3 health). Again: 30 g × realm + 10 g a floor.', once:false, diff:3, note:'12 vaults.'},
    {id:'mage',   n:'Mage towers', how:'First: 60 g × realm and the master\'s spell. Again: 35 g × realm.', once:false, diff:4, note:'16 towers, 2–4 floors.'},
    {id:'castle', n:'Castles', how:'First: 70 g × realm and the teacher\'s skill. Again: 40 g × realm.', once:false, diff:4, note:'12 castles. The warden has 1.5 × the realm guardian\'s health.'},
    {id:'island', n:'Island guardians', how:'80 g × realm, a gem and a familiar.', once:true, diff:3, note:'One familiar island a realm.'},
    {id:'sky',    n:'Sky ports', how:'No gold. A mount, and one of two rewards (a sword or gems). The port then locks.', once:true, diff:4, note:'The hardest set-pieces pay no gold.'},
    {id:'quests', n:'Villagers\' requests', how:'80–600 g each (25 requests, about 4,000 g in all); a hint costs 10 % on riddles.', once:true, diff:2, note:'Nearly all of it lands in the first two realms.'},
    {id:'oswin',  n:'Oswin\'s purse', how:'50 g, once.', once:true, diff:1, note:''},
    {id:'end',    n:'Surtharn', how:'2,500 g and 500 XP.', once:true, diff:5, note:'Paid when there is nothing left to buy.'},
    {id:'sell',   n:'Selling', how:'Gear at about a third of its price; gems at their worth (50–200 g); Dungeon Coins 15 g.', once:false, diff:1, note:'Most drops are potions and the realm\'s basic sword (it sells for 15 g).'},
    {id:'wood',   n:'Wood', how:'5 g a log.', once:false, diff:1, note:''}
  ],
  // ── how items are found ──
  FIND:[
    ['Shops','194 of the 362 items. Prices rise from 35 g (a short bow) to 620 g (the war axe); a realm\'s shelves open with the realm.'],
    ['The forge and the apothecary','65 recipes: 100–2,500 g each plus gems (about 47,000 g in all); the staffs cost 60–6,000 g (about 7,000 g).'],
    ['Site drops','After a rematch or vault refill: a potion (3 chances in 10), the realm\'s basic sword or armour, a realm gem, two Dungeon Coins or raw iron.'],
    ['Monster gems','A plain monster drops its element\'s gem 1.5 % of the time (5 % if tier 4, 12 % if it has two elements); Alphas 35 %, elites always.'],
    ['Guardians and masters','First wins give 2 gems of the boss\'s element, a rare gem, 2–3 Dungeon Coins and, from named wardens and masters, a rare forging item (1 in 4 on a rematch).'],
    ['Quests and story','Rings from the four boss towers, mounts from the dungeons and sky ports, keepsakes and cloaks from villagers, spells from mage towers, skills from castles.'],
    ['Choices that lock','Sky ports (a sword or gems) and Oswin\'s Tankards (the cloak or 600 g).']
  ],
  // ── comparable games ──
  COMPS:[
    {g:'Classic top-down adventure series',t:'Money is everywhere, and late in most games there is little left to buy, so it stops meaning anything. One later entry fixed it by making money rent and then buy the main items, so it mattered the whole way through.',l:'Money needs a reason to exist late on, not only early on.',src:[]},
    {g:'Diablo II and III',t:'Gold piles up and soon matters little. Items and crafting materials are the real currency. Diablo III added a hidden "pity timer" so long runs without a legendary item became more and more likely to end in one.',l:'Materials are the true currency; protect players from long dry runs.',src:[7,15]},
    {g:'Old School RuneScape',t:'"Dry protection" on some rewards: after many misses the next roll is guaranteed, so nobody is stuck far past the average.',l:'A guarantee after N misses keeps randomness exciting instead of cruel.',src:[8]},
    {g:'Stardew Valley',t:'Prices stay fixed and progress is bought: tools, buildings, a bigger house. Late sinks are large, optional and visible (buildings, the casino, the walnut room), so a full purse always has a use.',l:'Big optional sinks that change the world give late gold a purpose.',src:[13]},
    {g:'Action RPGs with loot beams',t:'Rarity is shown before you pick it up: colours, light beams, sounds and a counting-up total at the end of a run. The moment of reveal is half the reward.',l:'How a reward is shown matters as much as how big it is.',src:[11,12,14]},
    {g:'Free-to-play and mobile games (as a warning)',t:'Escalating streaks and random boxes create strong anticipation, but are tuned to compel. A single-player hero game can borrow the anticipation without the compulsion: no paid rolls, and guarantees instead of near-misses.',l:'Use variety and anticipation; avoid manipulation.',src:[9,10]}
  ],
  // ── theory: how an economy like ours is best set up ──
  THEORY:[
    ['Faucets and sinks','Every way gold enters the game is a faucet; every way it leaves is a sink. When faucets outrun sinks, prices stop meaning anything (inflation). We have about 131,000 g of faucets and about 105,000 g of sinks; three quarters of both sit in the last two realms.',[0,1,2,3]],
    ['Anchor prices to time','Price things in minutes of play. A realm\'s kit should cost roughly 10–15 minutes of that realm\'s play; a forge masterpiece 30–60; a completionist luxury several hours. Ours run 12 / 4 / 5 / 6 minutes, so after the first realm, kits cost almost nothing.',[2,13]],
    ['Constant where it is earned, random where it is repeated','Milestones (a first win, a story beat, a quest) should pay a fixed, known amount, because the player earned that exact thing. Repeatable rewards (kills, chests, rematches) should roll in a range, so the 50th run still has a chance to surprise.',[9,10]],
    ['The challenge–reward floor','Every fight the game calls hard (a guardian, a warden, a master, an Alpha, an elite den) must pay at least a set floor above a normal fight, in what the player needs right now.',[11]],
    ['Bad-luck protection','Random drops of things a player needs (gems, rare forging items) should get likelier after each miss and be guaranteed by a known count, so no one is stuck far past the average.',[7,8,16]],
    ['Anticipation and the reveal','A reward is felt in three beats: the hint (a glow, a sound), the reveal (rarity colour, a count-up) and the record (it lands in a ledger, the Tome, the HUD). Each beat can be shown without making the number bigger.',[11,12,14]],
    ['No permanent either/or for collectors','A completionist must be able to own everything. A choice can decide what comes first, never what can never come.',[]],
    ['Late gold needs a purpose','The last realm should end with sinks that are optional, large and visible in the world (the village, the festivals, a hall of trophies), so the 2,500 g from Surtharn means something.',[13]]
  ],
  SRC:[
    ['Sinks & Faucets: Lessons on Designing Effective Virtual Game Economies (1kx)','https://medium.com/1kxnetwork/sinks-faucets-lessons-on-designing-effective-virtual-game-economies-c8daf6b88d05'],
    ['The F-words of MMOs: Faucets (Game Developer)','https://gamedeveloper.com/design/the-f-words-of-mmos-faucets'],
    ['How to design a game economy: sources, sinks, loops and balance','https://dev.to/hiroshi_takamura_c851fe71/how-to-design-a-game-economy-sources-sinks-loops-and-balance-j05'],
    ['What is game economy design? (Machinations)','https://machinations.io/articles/what-is-game-economy-design'],
    ['(source removed: it named another game series)',''],      // kept as a placeholder so the numbers of the sources after it stay the same
    ['(source removed: it named another game series)',''],      // kept as a placeholder so the numbers of the sources after it stay the same
    ['(source removed: it named another game series)',''],      // kept as a placeholder so the numbers of the sources after it stay the same
    ['Pity timer (Diablo Wiki)','https://diablowiki.net/Pity_timer'],
    ['Dry protection (Old School RuneScape Wiki)','https://oldschool.runescape.wiki/w/Dry_Protection'],
    ['How games build anticipation through escalating rewards (dotGG)','https://dotgg.gg/how-games-build-anticipation-through-escalating-rewards/'],
    ['The invisible pull of randomized rewards (Game Wisdom)','https://game-wisdom.com/general/invisible-pull-randomized-rewards-mobile-games'],
    ['GDC 2017: Ben Lewis-Evans on player psychology and rewards (Shacknews)','https://shacknews.com/article/99219/gdc-2017-epic-games-ben-lewis-evans-on-player-psychology-and-rewards'],
    ['Reward, progression and juice: level-ups and loot','https://gamejuice.pages.dev/articles/reward-progression-juice-levelups-loot'],
    ['How video game economies are designed (Game Maker\'s Toolkit)','https://gmtk.substack.com/p/how-video-game-economies-are-designed'],
    ['Why opening loot boxes feels like Christmas (Kotaku)','https://kotaku.com/why-opening-loot-boxes-feels-like-christmas-according-1793446800'],
    ['Diablo II, lessons for game economy design (Metaversus)','https://metaversus.substack.com/p/diablo-ii'],
    ['Stop bad RNG: build a pity system (GameDev.net)','https://gamedev.net/news/3360-stop-bad-rng-build-a-pity-system/']
  ],
  // ── proposals: Kris picks ✓ / ◐ / ✕ ──
  PROPS:[
    {id:'cut',grp:'Balance',t:'A fairer world cut',
     what:'Monsters out in the world pay half their purse instead of a third (0.5 instead of 0.33). Monsters guarding a camp pay full until the camp is cleared.',
     why:'Fighting in the open is most of the game\'s moment-to-moment play, and it pays 25–166 g a minute against 60–510 inside sites. This narrows the gap without making sites pointless.',
     nums:'World gold per realm: 545 → 830, 1,765 → 2,670, 3,411 → 5,170, 5,366 → 8,130 for one full sweep.',kind:'range'},
    {id:'prize',grp:'Balance',t:'The prize is worth the climb',
     what:'Finishing a site pays a fixed prize worth about a quarter of what its monsters carried: first win 25 %, rematch 10 % (rolled ±20 %). The first win always pays more than a rematch.',
     why:'Right now the prize adds 2–12 % to a guardian\'s run (less the deeper the realm). The last fight should feel like the jackpot.',
     nums:'Silverwood Palace: 50 g → 110 g (rematch 40–50 g). Dawn Sanctum: 200 g → 2,280 g (rematch 730–1,100 g). A castle in the Ashlands: 280 g → 860 g.',kind:'constant'},
    {id:'chests',grp:'Rewards',t:'Treasure on every floor',
     what:'Each floor gets one chest in a side room (towers every other floor), with a rarity roll: Common 70 % (gold in the realm\'s range), Rare 25 % (gold ×2 and a gem), Golden 5 % (gold ×5, a gem and a rare forging material). The last floor\'s chest is always at least Rare.',
     why:'The floor designs have no treasure spots, so a dungeon is fight, fight, fight. A chest gives each floor its own small payoff and a reason to look around.',
     nums:'About +15 % gold per run; the Golden roll is the "did you see that?" moment.',kind:'range'},
    {id:'alpha',grp:'Balance',t:'Alphas pay their way',
     what:'An Alpha pays 2.5 × gold and 2 × XP, always drops its gem, and its rare forging item chance rises from 20 % to 35 %.',
     why:'An Alpha takes about twice as long to beat as its kind and hits harder. Today it pays the same.',
     nums:'Grasslands Alpha: about 7 g and 15 XP (now about 3 g and 8 XP).',kind:'range'},
    {id:'floor',grp:'Balance',t:'A floor under every hard fight',
     what:'A table of minimum rewards for every fight the game calls hard: guardians, wardens, masters, sky-port waves, the Volcano boss rush, elite dens. Each pays at least: its realm\'s gold floor, a gem of its element, and 2 Dungeon Coins, plus its story reward. The boss rush (which pays nothing today) and the sky ports (no gold) both join it.',
     why:'"Never a difficult challenge without a sufficient reward."',
     nums:'Gold floors by realm: 150 / 400 / 800 / 1,400 g.',kind:'constant'},
    {id:'squeeze',grp:'Balance',t:'Price by the minute',
     what:'Re-price the shops so each realm\'s full kit costs 10–15 minutes of that realm\'s play: the Grasslands kit a little cheaper (about 600 g), the later kits dearer (about 2,400 / 4,500 / 7,500 g). The forge masterpieces rise with them.',
     why:'Kits now cost 12 / 4 / 5 / 6 minutes of site gold: tight at the start, nearly free after. With the fixes above, the later realms would flood unless prices rise too.',
     nums:'War axe 620 → 1,400 g; flame blade 500 → 1,200 g; iron sword 40 → 35 g.',kind:'constant'},
    {id:'pity',grp:'Fairness',t:'Bad-luck protection for gems and rare items',
     what:'Every kill of an element that drops no gem adds +0.5 % to that element\'s next chance; a drop resets it. Rare forging items: guaranteed on the 4th rematch of a warden or master if none has dropped. The Tome shows each counter as a small glowing pip row.',
     why:'At 1.5 % a plain monster can go 150 kills without its gem. A known guarantee turns frustration into a countdown.',
     nums:'Average wait for a gem: about 67 kills → about 16; 19 players in 20 have it within 32.',kind:'range'},
    {id:'collect',grp:'Fairness',t:'Nothing is lost for a collector',
     what:'Sky ports: a rematch is allowed after the first victory, and its reward is the choice not taken. Oswin\'s Tankards: choose the cloak and he still pays you 600 g later ("the feast can wait"); choose the gold and the cloak hangs for sale at his door. The Tome gets a "Still to find" page with a hint for each missing item.',
     why:'The Flame Sword and the Sky Sword exist only as sky-port choices, and the Raven cloak only as Oswin\'s, so a 100 % run is impossible now.',
     nums:'3 items made findable; 0 permanent either/or choices.',kind:'constant'},
    {id:'death',grp:'Fairness',t:'A lost purse, not a lost tenth',
     what:'Dying drops a purse with 10 % of your gold where you fell. Walk back and pick it up to recover it all. Die again first and it is gone. Gold kept with Oswin\'s strongbox in the village is never at risk.',
     why:'Losing 10 % punishes saving for a 2,000 g recipe. A purse to recover turns the loss into a small quest.',
     nums:'Saving 3,000 g: a death costs 300 g, but only if you never go back.',kind:'constant'},
    {id:'xpmoments',grp:'Excitement',t:'Bonus XP moments',
     what:'Five sources of bonus XP, each shown in its own colour on the XP bar: First of its kind (+50 % XP the first time you beat each kind of monster; the Tome page opens with a chime). Daring (beating a monster above your level: the existing bonus, now named in gold text, "DARING ×2"). Flawless (finishing a floor without being hit: +25 % of the floor\'s XP). Rested (a night at the tavern fills a blue stretch of the bar; XP earned inside it counts double). Discovery (a new zone, landmark or rune spot: a small XP gift).',
     why:'Bonus XP is a cheap, satisfying reward that never breaks the economy, and showing why you got it teaches players what the game values.',
     nums:'Each is about +5–10 % XP over a play session; Rested is the visible one.',kind:'range'},
    {id:'overflow',grp:'Excitement',t:'XP past the cap is not wasted',
     what:'XP earned while at the realm\'s level cap fills a "Valour" bar. Each time it fills: a Valour chest (gold, a gem or two Dungeon Coins). The bar shows in gold where the XP bar would be full.',
     why:'With caps at 5 / 10 / 15 / 20, careful players hit the cap early in each realm and then earn nothing from XP for hours.',
     nums:'A Valour chest every 500 XP × realm.',kind:'range'},
    {id:'ledger',grp:'Excitement',t:'The spoils screen',
     what:'Leaving a site shows a short spoils card: gold counting up by source (monsters, chests, the prize), the XP bar filling with its bonus colours, then each item flipped over one by one in its rarity colour with its own sound. Gold coins fly to the HUD purse when picked up out in the world.',
     why:'Rewards are now floating text that disappears in a second. A reveal moment makes the same reward feel twice the size.',
     nums:'Under 4 seconds; any key skips it.',kind:'show'},
    {id:'rarity',grp:'Excitement',t:'Rarity you can see from across the room',
     what:'Five rarity bands for drops (Common white, Fine green, Rare blue, Epic violet, Legendary gold). Drops on the ground glow in their colour; Epic and Legendary send up a light beam and play a rising chord.',
     why:'It gives every drop a reveal and makes the rare ones instantly exciting.',
     nums:'Bands set from each item\'s price and source; gems and forging materials get their element colour inside the band.',kind:'show'},
    {id:'bounty',grp:'New',t:'The bounty board',
     what:'A board on the Green (Runa posts it) with three bounties that change each in-game day: hunt an Alpha, clear a named site, beat a warden without a potion. Each pays a fixed reward plus a random bonus roll; finishing all three pays a chest.',
     why:'It gives repeat play a direction, spreads players across the map, and is the natural home for constant + random rewards.',
     nums:'Rewards about 15 minutes of the realm\'s play each.',kind:'range'},
    {id:'sinks',grp:'New',t:'Late gold builds the village',
     what:'Large, optional, visible purchases for the late game: rebuild and decorate the village (each building\'s seasonal dressings, a new hall), fund the festivals (better food, music, prizes), a trophy hall for boss relics, and reforging at Mira\'s (re-roll a weapon\'s element). Each one shows in the world.',
     why:'The Ashlands flood the purse and Surtharn adds 2,500 g at the end. Gold needs a purpose late on, and the village and festivals are already the heart of the game.',
     nums:'About 40,000 g of optional sinks across the four realms.',kind:'constant'},
    {id:'maps',grp:'New',t:'Treasure maps',
     what:'Golden chests and bounties can hold a torn map. Each shows a painted corner of the world; find the spot and dig (Tab) for a buried hoard. Three maps a realm, each with a fixed hoard.',
     why:'Exploration pays only 18 caches today. Maps make the world itself a reward, and join the hidden caches to the treasure system.',
     nums:'Hoards: 300 / 700 / 1,200 / 2,000 g plus a rare gem.',kind:'constant'},
    {id:'coins',grp:'New',t:'A use for gold that fixes the real bottleneck',
     what:'The jeweller sells Dungeon Coins for gold at a price that rises with each one bought in a realm (100 g, then 150, 200 …), and Mira trades three gems of one element for one of another.',
     why:'Gems and coins are the true limit on the forge; surplus gold is not. This joins them, as a sink that matters.',
     nums:'A coin: 100 g, rising 50 g each, back to 100 g in each new realm.',kind:'constant'}
  ],
  // ── constant or random: the rule, case by case ──
  RULE:[
    ['Story milestones (towers, dungeons, sky ports, Surtharn)','Constant','The player earned exactly this; it is part of the story.'],
    ['First win of any site','Constant','Lets players plan; the prize is shown on the map before they go.'],
    ['Villagers\' requests','Constant (with the existing hint cut)','A promise from a person must be kept exactly.'],
    ['Monster kills','Range (the monster\'s gold range)','Hundreds of them; variety keeps them alive.'],
    ['Floor chests','Rarity roll, then a range','The roll is the excitement; the range keeps sums smooth.'],
    ['Rematches and vault refills','Range ±20 %','Repeatable, so a little surprise each time.'],
    ['Gems and rare items','Chance + bad-luck protection','Exciting, never cruel.'],
    ['Bounties','Constant + a random bonus roll','The base is the promise; the bonus is the fun.']
  ]
};
