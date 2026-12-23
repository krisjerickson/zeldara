"""The Lab by theme — the content (round 175 on). Edit a section in place as the work moves; when it needs Kris again, move its `since` on
(an ask counts as waiting until he answers after `since`). Section fields: k (id, never reused), h (heading), st (you / run / doing / built /
later), p / p2 (text, **bold**, `code`), rows (+ head), code (commands), imgs / vids ([blob name, caption]), ask (+ ph), since, up.
Blob names: tools/lab/themes_blobs.json. Built into lab/src/js/79t0-lab-themes.js by tools/lab/themes.py."""
UPDATED = 'Dec 16 · round 175g'
S175 = '2026-12-11T12:00:00Z'      # asks opened round 175
S175D = '2026-12-12T08:00:00Z'     # round 175d
S175E = '2026-12-13T08:00:00Z'     # round 175e
S175F = '2026-12-14T03:00:00Z'     # round 175f
S175G = '2026-12-16T08:00:00Z'     # round 175g

def site(k, name, who, note, B, C, why, nf):
    return {'k': 's_' + k, 'h': name + ' — ' + who, 'st': 'you', 'since': S175,
            'p': ('Your round-159 note: "' + note + '"\n' if note else '') + '**A** today (your round-159 pick, ×1.32 since round 173) · **B** ' + B + ' · **C** ' + C + '. ' + why,
            'imgs': [['m175_' + k, 'Every floor, A · B · C (green dot: the way in; red: the way down; gold: the guardian). ' + str(nf) + ' floor' + ('s' if nf > 1 else '')]],
            'ask': 'Which layout for ' + name + ' — A, B or C (or a mix)?', 'ph': 'e.g. B, but fewer rooms — or C floor 1 + B floor 2'}

THEMES = [
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tRun', 's': '▶ Run', 't': 'Things for you to run', 'b': 'Every request that waits on your keys, in order. One script runs them all; each step skips what is already done.', 'sec': [
 {'k': 'all', 'h': 'One script for everything outstanding', 'st': 'run', 'up': 'Dec 11',
  'p': 'It lists each step with ✓ (done) or ○ (to do), then runs the open ones in order and asks before each one (Enter = yes, n = skip). The OpenAI key is asked once (pictures), the Gemini key once (videos); both stay in the window only. Safe to stop and run again.',
  'code': 'cd C:\\Claude\\games\\Zeldara-v4\n.\\tools\\run_pending.ps1\n\n# or one step at a time:\n.\\tools\\sprites\\redo.ps1 -List redo174          # 1 · Runa with two arms (2 pictures)\n.\\tools\\sprites\\paint.ps1 -List r174            # 2 · round 174\'s 18 sheets (sigil stones, door, World-Tree longship, roads, road surfaces, larger houses)\n.\\tools\\sprites\\paint.ps1 -List crypt175        # 3 · the crypt: the 8 guardians as glowing blue statues in alcoves + the hall of alcoves\n.\\tools\\sprites\\paint.ps1 -List r175g           # 9 · new: the long pier as one painting + side jetties, Pia\'s meadow, signposts, the Heroes\' Square, the 12 side-site guardians (11 sheets, ≈ $1, an estimate)\n.\\tools\\sprites\\paint.ps1 -List r175h           # 10 · new: Hallvard\'s projects as painted pieces (12)\n.\\tools\\sprites\\redo.ps1 -List redo175h          # 11 · new: the basket panel and the Tale\'s frame 5 again\n.\\tools\\sprites\\paint.ps1 -List rig175h         # 12 · new: the heroes as rig parts (side, front, back)\n.\\tools\\video\\clips.ps1 -Only pn_saga_basket,pn_saga_raised,pn_saga_eyes   # 4 · the opening\'s 3 repainted panels as clips (look at them in the Cuts tab first)\npython tools\\video\\flow.py --scene opening        # 5 · the opening\'s Flow shots again, with the new Runa\n.\\tools\\video\\omni_flow.ps1 -Scene 01_opening_both   # 6 · the opening as the Gemini API makes it (10 shots, ~$4–6)\n.\\tools\\anim\\anim_run.ps1 -Wave H -Max 6         # 7 · the first 6 hero moves, to judge (~$1.70)\n.\\tools\\anim\\anim_run.ps1 -Wave H                # 8 · every hero move (126, ~$35)',
  'p2': 'Costs are estimates (Google and OpenAI bill what they make; not financial advice). After pictures or clips come in, tell me: I take them in and show them here.'},
 {'k': 'state', 'h': 'Where each request stands', 'st': 'run', 'up': 'Dec 16', 'head': ['#', 'Request', 'State', 'Shows in'],
  'rows': [['1', 'redo174 — Runa with two arms (opening shot 11, both versions)', '○ waits on you (OpenAI)', 'Cuts'],
           ['11', 'redo175h — the basket panel (a baby with auburn hair, not white) and the Glasswrights\' Tale frame 5 (Sólveig as in frame 4, handing it to Zoldor)', '○ waits on you (OpenAI) — new', 'Cuts'],
           ['2', 'r174 — 18 sheets (sigil stones, door, the World-Tree longship with a tree-spirit\'s face for its head, roads, surfaces, larger houses)', '○ waits on you (OpenAI)', 'Art, Build, Harbor'],
           ['3', 'crypt175 — the 8 guardians as glowing blue statues in alcoves + the hall of alcoves (remade from your picture)', '○ waits on you (OpenAI)', 'Crypt'],
           ['9', 'r175g — the long pier + side jetties, Pia\'s meadow, the quarters\' signposts, the Heroes\' Square, the 12 side-site guardians (11 sheets)', '○ waits on you (OpenAI) — new', 'Town, First 10, Fixes'],
           ['10', 'r175h — Hallvard\'s projects as painted pieces (3 sheets, 12 pieces; your A3)', '○ waits on you (OpenAI) — new', 'Town'],
           ['12', 'rig175h — Zoldor and Zola painted as parts for the rig, side / front / back (6 sheets; your R3)', '○ waits on you (OpenAI) — new', 'Rig'],
           ['4–6', 'The opening\'s clips, Flow shots, the Gemini API version', '○ after 1 and 11', 'Cuts'],
           ['7–8', 'The animated heroes (wave H)', '○ waits on you (Gemini) — then G and M (your plan)', 'Anim']],
  'p2': 'The script runs the pictures first (1, 11, 2, 3, 9, 10, 12), then the clips. Costs are estimates (not financial advice): the new picture steps ≈ $3–4 together with OpenAI at today\'s prices.'},

]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tFix', 's': 'Fixes', 't': 'Minor fixes — every gameplay change you ask for', 'b': 'Each small ask, what was done, and whether it waits on you to check it in the game.', 'sec': [
 {'k': 'r175', 'h': 'This round', 'st': 'built', 'up': 'Dec 13', 'head': ['Your ask', 'Done'],
  'rows': [['"master oswin popped over to be next to you once you went to tumbler pia … oswin should just tell you about tumbler pia during his first dialogues"', 'The roll lessons were spoken in Oswin\'s voice and picture (the lesson box\'s default teacher). They are Pia\'s now. Oswin\'s first talk in the guild now tells you about Pia, and she waves the first time you pass her after it (not only after the library).'],
           ['The town back to the old layout', 'The round-163 town is in the game, with the Relic Hall, the clock tower and the Masters\' Yard kept (Town tab).'],
           ['The title: "we don\'t have the returning player button shown here"', 'Both buttons always show now. With no one saved yet, Returning player opens New player (it was hidden when no save existed — as in my recording).'],
           ['Oswin readies you for the sigil stones (round 174)', 'Found while checking the first ten minutes: the line was only in his talk for older saves — a new game uses a different first talk, so you never heard it. It is in the new game\'s talk now.'],
           ['Paintings taken in', 'The Glasswrights\' Tale (5) and the opening\'s basket, raised and eyes panels are in the game.']]},
 {'k': 'r175h', 'h': 'Found while testing overnight (Dec 16)', 'st': 'built', 'up': 'Dec 16', 'head': ['What', 'Fixed'],
  'rows': [['The title showed only New player to anyone with no save (every new Vercel playtester)', 'Both buttons always (see Title)'],
           ['A freed spirit said "The Cinderheim\' cruellest Binder"', '"Cinderheim\'s cruelest Binder" — and "cruellest" gone everywhere (US spelling)'],
           ['With Proposal B, a player past the first steps could still get the gold arrow pointing at the shop, Brask or Pia', 'The first-steps arrow stands down once any site is done'],
           ['The old glowing tree under Mirror Lake drowned the risen isle', 'It fades to a faint shape once the tree stands on the isle (see End)'],
           ['Mirror Lake does not reach the sea over water', 'A fjord passage at the lake\'s end nearest the coast (see End)']]},
 {'k': 'r175g', 'h': 'Your Lab notes of Dec 16', 'st': 'built', 'up': 'Dec 16', 'head': ['Your note', 'Done'],
  'rows': [['First 10: Proposal B, the wolf, Runa first, P1–P4', 'Built — First 10 tab, "Built from your picks" (Pia\'s meadow asked as paintings).'],
           ['Fixes: "go for G1 directly"', 'Each side site has its own named guardian now; the twelve are asked as paintings — "G1 built" below.'],
           ['Town: the mill, the roads, the labels, the yard inside the wall, the squares, the quarters, the size, the rings, the larger houses', 'Built or kept as you picked — Town tab, "Built from your picks".'],
           ['Town: "make a better comparison" (Hallvard\'s projects)', 'New before/after pictures, each season at its own stage — Town item 3.'],
           ['Town: the long pier as one image', 'Asked as one painting + side jetties — Town item 4.']]},
 {'k': 'r175f', 'h': 'The play-test and the town audit (Dec 14)', 'st': 'built', 'up': 'Dec 14', 'head': ['Your ask', 'Done'],
  'rows': [['"play-test as well to make sure we have the first 10 minutes still all lined up"', 'A new game played step by step on the old town (First 10 tab, "Play-tested"): 7 things fixed — the errands\' order and the sword\'s price, the gold arrow, the journal, the wolf\'s card, Tilda\'s and Pia\'s words, US spelling. 4 proposals wait for you there.'],
           ['"go through all the current town growth and seasonal mechanics, making sure this all works"', 'Stages 1–5 checked one by one (Build tab, "Growth and seasons"): growth, landmarks, the yard, every slate and every set piece. 6 things fixed; 3 questions wait for you there.']]},
 {'k': 'r175e', 'h': 'Your three play notes (Dec 13)', 'st': 'you', 'since': S175E, 'up': 'Dec 13', 'head': ['Your note', 'Cause', 'Fixed'],
  'rows': [['"when you go right next to an adventure site, you don\'t need to click tab anymore, it just auto starts you"', 'A Tab press that nothing used (talking to someone, the Runestone, Hallvard\'s board) was kept by the engine as "just pressed" until something asked — so the next site door or building you stood by took it and walked you in (and skipped the site screen).', 'A Tab now counts only within 0.4 s of the real key press (the phone\'s Tab button too).'],
           ['"there\'s also a glitch where you go invisible now"', 'The only code that hides the hero on purpose is Mira\'s lift ride (round 173). If its timer stopped mid-ride (an error, a scene change), the hero stayed hidden and the lift never took you again.', 'The ride is guarded; a ride that never ended is cleared; and a hero hidden for more than 1.5 s outside a ride is shown again — with a console line saying what state it was in. If it happens again, press F12 → Console and send me the line starting "ZFIX175".'],
           ['"master oswin popped over … once you went to tumbler pia"', 'The roll lessons were spoken in Oswin\'s voice and picture (the lesson box\'s default teacher).', 'Pia speaks her own lessons; Oswin tells you about her in his first talk at the guild; she waves the first time you pass her after it.']],
  'ask': 'All three right in the game?'},
 {'k': 'g1', 'h': 'G1 built: the side sites\' own guardians (Dec 16)', 'st': 'run', 'since': S175G, 'up': 'Dec 16', 'head': ['Site', 'Its guardian'],
  'rows': [['The Leafbound Library', 'Quillmoth, the Page Warden — a moth of pressed leaves and book pages'], ['The Pale Keep', 'Sir Hollowhelm, the Pale Warden — an empty pale armor with a blue wisp inside'], ['The Toadstool Deep', 'Mother Mireshroom — a toad-like mushroom matron'],
           ['Moonglass Spire', 'Lunara, the Glass Heron'], ['Glimmerdeep', 'Gemback, the Crystal Crab'], ['Root Hollow', 'Gnarlroot, the Hollow King — a walking stump with a moss crown'],
           ['Sky Cloister', 'Galewing, the Cloister Griffin'], ['The Dusk Hall', 'The Dusk Herald — a stag-headed knight in twilight armor'], ['The Hundred Pillars', 'Pillarbane, the Stone Colossus — four stone arms of broken pillars'],
           ['The Still Hall', 'Ashmirror, the Still Wraith — a mirror for a face'], ['Tumblestone', 'Rumblehide, the Boulder Tortoise'], ['The Winding Deep', 'Coilmaw, the Ember Wyrm']],
  'p2': 'In the game now: each side site ends with its own named guardian, 1.6× the elite\'s health and 1.5× its reward, its kin as its guard; the site clears only when it falls. Until its painting is in, the realm elite\'s figure stands in for it. **Asked:** the twelve, two forms each (r175g, 6 sheets, ▶ Run). After that: their second forms in the fight and their animations (Anim, wave G).',
  'ask': 'These twelve — any to change before they are painted?', 'ph': 'e.g. make the Dusk Herald a woman, Coilmaw with legs'},
 {'k': 'sides', 'h': '"You get rewards for just defeating a few monsters" — the side sites\' guardians', 'st': 'you', 'since': S175E, 'up': 'Dec 13', 'head': ['', 'How', 'Cost'],
  'p': 'What happens: the twenty realm sites end with their real guardian (Grubnash, Morvane …). The twelve **side sites** (the realm\'s three additional sites, which hold a sigil quarter) end with a realm **elite** — the Barrow Wight, the Bog Troll Chieftain, the Runic Stone Golem or the Ash Wraith Lord — and its kin, a pack of ordinary monsters. Beating the elite clears the site and pays, so it feels like "a few monsters", not a boss. (Mage towers and castles have their masters and wardens; the isles their guardians.)',
  'rows': [['G1 (recommended)', 'A guardian of its own for each side site: 12 new bosses, each painted in its site\'s elements (the round-110 plan), two forms each, a boss bar and a name the other guardians boast about (the sigil "secret"). The kin stay as its guard.', '12 pictures (OpenAI), then their animations (Anim, wave G)'],
           ['G2', 'Keep the elite, make it a real boss fight now: its own name per site, a boss bar, ×3 health, a second form at half health, the kin coming in two waves; the site clears only when the elite and every kin are down.', 'code only'],
           ['G3', 'G2 now, G1 when the paintings are in.', 'both']],
  'ask': 'G1, G2 or G3?'},
 {'k': 'r174', 'h': 'Round 174 — check these in the game', 'st': 'you', 'since': S175, 'up': 'Dec 11', 'head': ['Your ask', 'Done'],
  'rows': [['The new-player box too tall', 'The heroes\' pictures trimmed; the box is 618 px, fits 720 px without scrolling.'],
           ['" - 42 more steps in your journey " in italic', 'Done.'],
           ['Can\'t click the side quests to make one current', 'The journal now sits above the corner pieces that floated over that column. In my test the click works.'],
           ['The Dragon\'s quest shown too early', 'Hidden until a realm\'s three great quests are done.'],
           ['Quarter 3 vaguer', '"one of Gildenmark\'s three additional sites holds it — a secret their guardians hold".']],
  'ask': 'Do these work for you in the game?'},
 {'k': 'open', 'h': 'Still open', 'st': 'doing', 'up': 'Dec 11', 'head': ['Ask', 'State'],
  'rows': [['Elder Runa\'s third arm', 'The words are fixed; the picture waits on redo174 (▶ Run, step 1).'],
           ['Stormspike (Lightning Rod) floors 1–4: the goal unreachable', 'Found in round 170\'s checks; not fixed yet. Next round.'],
           ['The thin white lines', 'Still not found for certain. A screenshot with the spot circled would settle it.'],
           ['Tilda says Brask is "next door"', 'The armory is across the Green (38 tiles west). Fixed with the first-ten-minutes pick (First 10 tab).'],
           ['Oswin\'s purse is "on the road east of the village"', 'The camp the game picks is 160 tiles north. Fixed with the first-ten-minutes pick.']]},
 {'k': 'verify', 'h': 'Earlier asks to look at once more (rounds 165–167)', 'st': 'you', 'since': S175, 'head': ['Your ask', 'Built in'],
  'rows': [['The clock hands centered', 'Round 166'], ['The Relic Hall next to Zola\'s house', 'Round 166'], ['The Yule Tree at 12 o\'clock on the rune', 'Round 167'], ['"Leave site?" warning kept', 'Kept']],
  'ask': 'Anything here still wrong?'},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tF10', 's': 'First 10', 't': 'The first ten minutes — the plan against the game', 'b': 'A deep look at what a new game does today, step by step, against what we planned; then three ways to fix it.', 'sec': [
 {'k': 'b175g', 'h': 'Built from your picks (Dec 16): Proposal B, the wolf, Runa first, P1–P3', 'st': 'you', 'since': S175G, 'up': 'Dec 16', 'head': ['Your pick or note', 'In the game now'],
  'rows': [['Proposal B ✓ ("keep proposal B … don\'t change how and where brask, pia and corr do their first lessons")', 'Oswin\'s first talk: **"Before you set foot past the wall, ready your kit."** Three in the village, any order — ① the iron sword → Brask (combo, perfect block), ② Pia (pins → the roll, the roll-counter), ③ your twin at the library (the Tome, the Saga → the Hall of Deeds). Their lessons are where and how they were. When all are done Oswin calls you back ("you are ready") and only then sends you **beyond the wall**: his purse at the camp (→ Iva) and Nell\'s net (→ Rolf), with the sigil-stone line and the first goal card.'],
           ['"oswin leads you to the wolf before leading you to the guild hall"', 'After the third swing: "A wolf at the lambs … Follow me — quick!" — he walks ahead to the pen (waiting if you fall behind) and stands by for the fight. Then he walks you to the guild.'],
           ['The sword\'s gold: "bigger wolf reward"', 'The shepherd runs up after the second wolf: **+40 gold** "For my lamb". With the wolf\'s 6 you have 46; the sword is 35.'],
           ['"elder runa … as one of the first tasks, before the 3 quests, and show the marker on the map"', 'Runa is the first row of "Ready in the village", the gold arrow goes to her first (Oswin\'s purse used to outrank her), and she has a ᛟ pin on the map.'],
           ['P1 ✓ the camp nearer', 'Oswin\'s camp (the Overturned Merchant Cart) is placed on the east road, **46 tiles out (55 on foot, ≈ 12 s)** — it was 144 — and has no Alpha among its guards.'],
           ['P2 ✓ the arrow after the village', 'The realm\'s open sigil quarters are taken nearest first (measured from the village), the boss dungeon last: for Gildenmark the arrow now goes to "Quarter 2: win any of Gildenmark\'s mage towers" (123 tiles), not the Sunken Courtyard (370).'],
           ['P3 ✓ Pia\'s spot', 'A fixed spot just past the north end of the village (3, −29), not "a screen north".'],
           ['P4 ✓ a meadow for Pia', 'Asked: a fence, a gate, a tumbling mat with her pins, her little tent (▶ Run, r175g). They go up round her spot when painted.'],
           ['Also', 'The gold arrow shows Oswin (not a far quarter) before the first walk and while he leads you.']],
  'imgs': [['g175_lead', 'Oswin leading you to the sheep pen']],
  'ask': 'Does the new order play right?', 'ph': 'anything to change in the order or the words'},
 {'k': 'ptB', 'h': 'Proposal B, play-tested (Dec 16)', 'st': 'built', 'up': 'Dec 16', 'head': ['≈ time', 'Step', 'Walk', 'Learned'],
  'rows': [['0:00', 'The opening', '—', 'the story (≈ 1:30)'],
           ['1:30', 'Oswin on the Green: walk, three swings', '—', 'move, attack'],
           ['2:00', 'Oswin leads you to the sheep pen; the wolf, the shield, the second wolf; the shepherd\'s 40 g', '≈ 25 tiles behind him', 'the shield, the block'],
           ['2:50', 'Oswin walks you to his guild; "ready your kit"', '≈ 30 tiles', '—'],
           ['4:10', 'Elder Runa: wake the Runestone', '12 tiles', 'waystones'],
           ['4:40', '① the iron sword (35 g) → Brask', '15 + 27 tiles', 'the combo, the perfect block'],
           ['5:50', '② Pia: three pins → the roll', '37 tiles; pins ≈ 44', 'the roll, the roll-counter'],
           ['7:20', '③ your twin at the library → the Hall of Deeds', '41 tiles', 'the Tome, the Saga'],
           ['8:40', '"You are ready" → back to Oswin: beyond the wall; the first goal card', '20 tiles', 'the sigil stone'],
           ['9:40', 'The camp on the east road → Iva', '55 + 55 tiles', 'camps, gems'],
           ['11:10', 'Nell\'s net (two skeletons) → Nell → Rolf', '≈ 80 + 59 + 34 tiles', 'the tavern']],
  'p2': 'Played by script on a new game, every line and arrow logged, no errors. Times are estimates (walk 4.7 tiles/s, reading 20 letters/s, fights 25–35 s). Every tool — sword, shield, roll, waystone, Tome, Saga — is learned before the first camp; the camp walk fell from ≈ 1:15 to ≈ 25 s, so the whole run stays ≈ 13 minutes with the village half first.'},
 {'k': 'pt', 'h': 'Play-tested on the old town (Dec 14) — a new game, step by step', 'st': 'built', 'up': 'Dec 14', 'head': ['≈ time', 'Step', 'Walk (path on the map)', 'What you hear and learn'],
  'rows': [['0:00', 'The opening cut-scene', '—', 'the story (≈ 1:30)'],
           ['1:30', 'Oswin on the Green: walk, three swings', '—', 'move, attack — **the gold arrow now points at Oswin** (it pointed at a sigil quarter 370 tiles away)'],
           ['2:00', 'The wolf at the sheep pen', '29 tiles ≈ 6 s', 'the wood shield; the card now says "step aside" (it asked for a roll you did not have yet)'],
           ['2:40', 'Follow Oswin to the guild; his first talk', '≈ 23 s behind him', '**One:** his purse at the camp (50 g + the goblin ring) · **Two:** with that gold the iron sword (35 g), then Brask across the Green · **Three:** Nell\'s net · Pia\'s roll · the sigil stone · Runa'],
           ['4:10', 'The first goal card; Runa wakes the Runestone with you', '13 tiles', 'waystones'],
           ['4:40', 'Tumbler Pia on the north road: three pins, the roll', '22 tiles, pins 8 + 18 + 17', '**the roll (Alt) and the roll-counter — before the first camp**'],
           ['5:40', '1 · The Overturned Merchant Cart: Oswin\'s purse', '**144 tiles ≈ 31 s**', 'camps; +50 g (56 g)'],
           ['7:00', '→ Iva the jeweler: the emerald', '**194 tiles ≈ 41 s**', 'gems'],
           ['8:00', '2 · The iron sword at the shop → Brask at the armory', '29 + 27 tiles', 'the combo, the perfect block'],
           ['8:50', '3 · Nell\'s net (two skeletons) → Nell → Rolf at the tavern', '79 tiles from the Green · 52 · 33', 'the tavern, Rolf\'s cup; +50 g'],
           ['10:30', 'Your twin\'s card → the library: the Tome and the Saga → the Hall of Deeds', '8 tiles', 'the Tome, the Saga']],
  'p2': 'Played by a script on a new game (opening, first walk and lessons on), every line, card, notice, journal row and gold-arrow target logged; walking measured as a path search on the map at the hero\'s 4.7 tiles/s; reading at the dialogue\'s 20 letters/s plus 1.5 s a line; fights estimated (wolf 25 s, camp 35 s, skeletons 30 s). **≈ 11 minutes** for a player who goes straight from step to step — and almost all of the third minute group is walking to and from the camp.',
  'imgs': [['f175_pia', 'Pia, 22 tiles north of the Green: the roll is learned on the way to the camp now']]},
 {'k': 'ptfix', 'h': 'What the play-test found — fixed', 'st': 'built', 'up': 'Dec 14', 'head': ['#', 'Found', 'Fixed'],
  'rows': [['1', 'Oswin sent you to buy a 40-gold sword with the 6 gold the wolf gives; the gold arrow skipped the shop and went to the camp anyway.', 'The errands are in the order you can do them: his purse first (50 g), then the sword with it. Oswin reads the price from the shop (it is 35 g, he said forty).'],
           ['2', 'The gold arrow pointed at "Sigil stone, quarter 1: Sunken Courtyard" (370 tiles away) while Oswin taught you to walk and swing.', 'It points at Oswin until the wolf.'],
           ['3', 'The journal listed "The Tumbler\'s Lesson — Pia\'s pins" from the first second, before anyone had named her.', 'It joins Oswin\'s first tasks when he tells you about her.'],
           ['4', 'The wolf\'s cards: "roll away (Alt) when it crouches" — the roll is Pia\'s, later.', '"when it crouches to leap, step aside".'],
           ['5', 'Tilda: "go next door to Brask" — the armory is across the Green.', '"cross the Green — Brask at the armory, on the west side".'],
           ['6', 'Pia hailed "the one with the new sword" (you may not have it yet), then introduced herself a second time.', 'Her hail: "You there — Oswin\'s new adventurer? Over here, on the meadow!"; she gives her name once.'],
           ['7', 'British spellings in the game\'s own words: "harbour" (the goal card, two of Hallvard\'s projects), "Practise" (Brask), "greyed" (the Hall of Deeds).', 'harbor, Practice, grayed.']]},
 {'k': 'ptmore', 'h': 'What the play-test found — to improve (your call)', 'st': 'you', 'since': S175F, 'head': ['#', 'What', 'Proposal'],
  'rows': [['P1', 'The camp is the farthest step: 144 tiles out, then 194 back to Iva — ≈ 1:15 of walking in the first ten minutes, and the words say "the road east" while it lies north-east.', 'Place Oswin\'s camp on purpose, ≈ 45 tiles out on the east road (a guarded cart with its chest; the two other first-realm camps stay where they are). Saves ≈ 50 s.'],
           ['P2', 'Straight after the library the gold arrow points at "Sigil stone, quarter 1: Sunken Courtyard\'s guardian" — the boss dungeon, 370 tiles away and the hardest of the four.', 'Point at the nearest open quarter instead (usually a mage tower or a side site), with the dungeon last.'],
           ['P3', 'Where Pia stands depends on the window\'s height (her spot is "a screen north" of the Green) — on a tall screen she stands farther out.', 'A fixed spot on the north road, just past the merchant.'],
           ['P4', 'Pia has no meadow on the old town: she stands on the Green\'s north lawn, where the clock tower rises at stage 3.', 'Fixed now: she keeps clear of the tower. Would you like a small meadow for her (a painted fence and pin targets)?']],
  'ask': 'P1, P2, P3, P4 — which?', 'ph': 'e.g. P1 and P2 yes, P3 no'},
 {'k': 'now', 'h': 'What a new game does today (read from the code and measured on the map)', 'st': 'doing', 'up': 'Dec 11', 'head': ['≈ time', 'Step', 'Where', 'What it teaches'],
  'rows': [['0:00', 'The opening cut-scene', '—', 'the story'],
           ['1:30', 'Oswin on the Green: walk, three swings', 'the Green', 'move, attack'],
           ['2:30', 'The wolf at the sheep pen (the lamb, the wood shield, a second wolf)', 'east of the Green', 'the shield'],
           ['3:30', 'Oswin walks you to his guild; his first talk: three errands', 'the guild (16 tiles NE)', '—'],
           ['4:30', 'Elder Runa: wake the Runestone yourself', 'the Green', 'waystones'],
           ['5:00', '1 · the iron sword at the shop → Brask at the armory', 'shop (east) → armory (38 tiles west)', 'the combo, the perfect block'],
           ['6:30', '2 · Oswin\'s purse at the camp → Iva the jeweler', 'the camp is **160 tiles north** (≈ 45–60 s each way on foot)', 'gems'],
           ['10:00', '3 · Old Nell\'s net on the lake\'s far shore → Nell → Rolf at the tavern', '71 tiles south-west, two skeletons', 'the tavern'],
           ['13:00', 'All three done (or 25 minutes): your twin at the library, then the Hall of Deeds', 'the library, the hall', 'the Tome, the Saga'],
           ['15:00+', 'Leaving the village again: Tumbler Pia waves', 'her meadow, 24 tiles north', '**the roll** (Alt), the roll-counter']],
  'p2': 'Times are estimates for a player who goes straight from step to step (hero 150 px/s = 4.7 tiles/s; real paths ≈ 1.3 × the straight line; fights and talks added).'},
 {'k': 'finds', 'h': 'What is wrong (your notes, confirmed)', 'st': 'you', 'since': S175, 'up': 'Dec 11', 'head': ['#', 'Finding', 'Why it matters'],
  'rows': [['1', 'Oswin\'s first talk sends you out of the village twice — his purse at a camp and Nell\'s net across the lake — before you have learned the roll.', 'Your round-174 idea ("begin your quests once you feel comfortable with your equipment") says the opposite: get ready in the village first.'],
           ['2', 'The journal\'s first group, "Oswin\'s first tasks", lists only the purse and the net (the two outside fights). The three village steps (Brask, Iva, Rolf) never show in it; the quest pop-up and the gold arrow point at the camp first.', 'The pop-up teaches "go and fight", not "get ready".'],
           ['3', 'Pia is silent until your twin\'s library visit — after all three errands or 25 minutes. Her meadow is on the north road, so on the way to the camp you walk right past her (24 tiles from the center) and she says nothing. Her lesson is not in the journal until you meet her.', 'The roll (and B8\'s "roll through it" moments) is learned after the first real fights, if at all. **Dec 13: Oswin now tells you about Pia in his first talk, and she waves the first time you pass her after it.**'],
           ['4', 'Round 174\'s sigil-stone line was only in Oswin\'s talk for older saves; a new game never heard it (fixed this round).', 'The first goal card then names four quarters you were never told about.'],
           ['5', 'Words that do not match the map: "a camp on the road east of the village" (it is north-east), and Tilda\'s "next door" for the armory (it is across the Green).', 'You go the wrong way. **Dec 14: Tilda now says "cross the Green"; the camp is proposal P1 in "to improve".**'],
           ['6', 'Nobody teaches the two B8 marks (the gold ring: block it; the red ring: roll out) — B8 waits on its lesson.', 'B8 can\'t go in until something teaches it.']],
  'ask': 'Do these match what you saw?'},
 {'k': 'pA', 'h': 'Proposal A — a light touch (keep the order, fix the gaps)', 'st': 'you', 'since': S175,
  'rows': [['Pia', 'Waves the first time you pass her on the north road (any time), and her lesson is in the journal from the start ("Tumbler Pia, just north of the village — learn to roll").'],
           ['Oswin', 'Mentions her: "And Pia the tumbler, up the north road — learn her roll before you go far."'],
           ['The journal', '"Oswin\'s first tasks" lists all five: the sword and Brask, Pia, the purse, the net.'],
           ['The words', 'The camp named by its real direction; Tilda says "across the Green".'],
           ['B8\'s lesson', 'Pia teaches the red ring (roll out), Brask the gold ring (block it) — one practice blow each.']],
  'p2': 'About 1 day of work. The roll comes at ≈ 7:00 for most players (on the way north), still after the first wolf.',
  'ask': 'Proposal A?'},
 {'k': 'pB', 'h': 'Proposal B (recommended) — ready in the village, then out', 'st': 'you', 'since': S175, 'head': ['≈ time', 'Step'],
  'rows': [['0:00–3:30', 'As now: the opening, Oswin on the Green, the wolf (the shield), Oswin walks you to the guild.'],
           ['3:30', 'Oswin: "Before you set foot past the wall, ready your kit — three in this village will teach you." Then the sigil-stone line.'],
           ['4:00', 'Runa at the Runestone (as now).'],
           ['4:30', '**Ready in the village** (any order, all inside the wall): ① the sword at the shop → Brask: the combo, the perfect block and the gold ring (block it); ② **Pia, moved to the Green\'s north gate**: three pins hidden in the village (the mill, the well, the pier) → the roll, the roll-counter and the red ring (roll out); ③ your twin at the library: the Tome and the Saga → the Hall of Deeds.'],
           ['≈ 9:00', 'Back to Oswin: "Now your true quests begin." **Beyond the wall:** his purse at the camp (→ Iva: the emerald) and Nell\'s net (→ Rolf\'s cup), then the first goal card (the four quarters).'],
           ['After', 'The moments stay: Hana at 200 g, Corr the first night, the Relic Keeper, the crypt, the fairy, Hallvard.']],
  'p2': 'The journal shows two groups — "Ready in the village" (4 ✓) and "Beyond the wall" (2) — and the pop-up and the gold arrow follow that order. Every tool (sword, shield, roll, waystone, the journal) is learned before the first camp. About 2 days of work, no new paintings (Pia\'s meadow pins exist).',
  'ask': 'Proposal B?'},
 {'k': 'pC', 'h': 'Proposal C — a training day at the Masters\' Yard', 'st': 'you', 'since': S175,
  'rows': [['The yard', 'The Masters\' Yard moves inside the wall (by the craft yards — your town note "I don\'t see the training grounds"). Brask, Pia and Corr each have a post there; it grows with each castle master you free (as now).'],
           ['The flow', 'After the wolf, Oswin walks you to the yard instead of the guild: three posts, one lesson each (blade and block, roll, bow), each ending with its ring mark. Then the guild, Runa, your twin — and only then the purse and the net.'],
           ['Also', 'The yard is where every later lesson happens (castle masters\' skills, B8\'s marks again before Cragland).']],
  'p2': 'About 3–4 days with the yard\'s move (it also answers the town\'s "training grounds" note). Needs 2–3 paintings (training posts, the yard\'s fence and targets).',
  'ask': 'Proposal C?'},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tTown', 's': 'Town', 't': 'The town — back on the old layout, then one improvement at a time', 'b': 'Your call this round: "the old town layout was much better … revert back to the before town, and then we can slowly build in some of the improvements". The game is on the round-163 town again; below, every improvement we discussed since, one at a time, each with how it would go into the old town and a picture.', 'sec': [
 {'k': 'g175', 'h': 'Built from your picks (Dec 16)', 'st': 'you', 'since': S175G, 'up': 'Dec 16', 'head': ['Item', 'Your pick', 'In the game now'],
  'rows': [['1 · Windmill', '✓', 'On its hill north-east from stage 1.'],
           ['2 · Roads', '✓ "improve the roads as shown"', 'Dirt → gravel → cobbles → setts → grand paving by stage (the full ladder). Hallvard\'s paving projects bring a step early.'],
           ['3 · Hallvard\'s projects', '"make a better comparison"', 'New pictures below (item 3): each season\'s projects at the stage they are offered, before and after.'],
           ['4 · The long pier', '"1 single image for a long dock … side piers can then come off the side"', 'Asked as ONE painting (r175g, ▶ Run): the long pier at the game\'s 45° angle, with three side jetties (short, middle, long) that join it as the harbor grows. Round 174\'s three "whole harbor per stage" sheets are set aside (not painted) — see item 4.'],
           ['5 · Relic Hall', '✓ + "every building you can enter should have a label"', 'Labeled — and so are the Glimmerhall, Mira\'s Workshop, Bram\'s Builder\'s Yard, Dunn\'s Forge Hall, Nell\'s Fishing Hut and the Masters\' Yard.'],
           ['6 · Clock tower', '✓', 'Kept on the north road.'],
           ['7 · Masters\' Yard', '"expand the wall so the master\'s yard is inside of it" (west bulge)', 'The west side of the wall swings out round the yard (to 47 tiles) with its gate and two towers; the yard\'s rings sit inside, a tile clear of the wall. No monster or camp starts there.'],
           ['8 · Squares', '"a taller square … another place … for [the monuments]" (by the Hall of Deeds)', 'The market square runs from the shop\'s door to the stables\' corner (6 × 7), the fountain in its middle, from stage 2. The Heroes\' Square in front of the Hall of Deeds (8 × 5, stage 3 on): a monument, benches, a signpost; Hallvard\'s "Fountains and statues" adds two more statues. The old second plaza (under the library\'s walls) is gone.'],
           ['9 · Size', '"stay the current size"', 'Unchanged.'],
           ['10 · Quarters', '✓ names only', 'The name at the top of the screen follows you: The Green, the Old Heart, the Market, the Craft Yards, the Homes, the Harbor, the Heroes\' Square, the Masters\' Yard. A carved signpost for each is asked (r175g).'],
           ['11 · Rings', '"keep as is currently"', 'No ring streets.'],
           ['12 · Larger houses', '✓ "yes, do this"', 'Their four paintings are in r174 (▶ Run, step 2); they go in when painted.']],
  'imgs': [['g175_s1_all', 'Stage 1: the windmill from the start'], ['g175_s3_market', 'Stage 3: the taller market square'], ['g175_s3_heroes', 'Stage 3: the Heroes\' Square before the Hall of Deeds (the yard\'s rings left)'], ['g175_s5_yard', 'Stage 5: the wall swung out round the Masters\' Yard'], ['g175_s5_all', 'Stage 5: the whole town']],
  'ask': 'Anything to change in these?', 'ph': 'e.g. the Heroes\' Square bigger, the wall closer'},
 {'k': 'back', 'h': 'In the game now: the round-163 town', 'st': 'built', 'up': 'Dec 13', 'min': 380,
  'p': 'The round-163 village (radius 48, the dirt paths, the houses close round the Green, the wall at 35) is back. Kept, because the game needs them (placed to fit the old town): **the Relic Hall** beside your house (the relic blessings and the Relic Keeper use it), **the clock tower** on the north road by the Green (stage 3), **the Masters\' Yard** just outside the old wall, west (a ring for each castle master you free), and **Vela\'s Lookout** (the sky ports are gone). Everything else from rounds 164–174 is off and is asked about below, one by one.',
  'imgs': [['e175_b_s1_all', 'Stage 1'], ['e175_b_s3_all', 'Stage 3'], ['e175_b_s5_all', 'Stage 5'], ['e175_b_s5_market', 'Stage 5 · the market'], ['e175_b_s5_homes', 'Stage 5 · your house and the Relic Hall'], ['e175_b_s5_west', 'Stage 5 · the west (the Masters\' Yard beyond the wall)'], ['e175_b_s5_harbor', 'Stage 5 · the harbor']]},
 {'k': 'mech', 'h': 'The mechanics and story lines — checked on the old town', 'st': 'you', 'since': S175E, 'up': 'Dec 13', 'head': ['From', 'Needs', 'On the old town'],
  'rows': [['The Relic Hall, the relic blessings, the Relic Keeper (r165–r173)', 'a Relic Hall', '✓ kept, beside your house'],
           ['The clock tower (r165)', 'a lot by the Green', '✓ kept, north road, stage 3'],
           ['The castle masters\' rings (r172)', 'the Masters\' Yard', '✓ kept, outside the west wall'],
           ['Hallvard, the Planning Board, the Town Ledger (r172)', 'the Hall of Deeds', '✓ the board stands by the hall, at its old place (west road)'],
           ['The crypt door, the Yule Tree (r166–r167)', 'the Green', '✓ unchanged'],
           ['The sheep pen and the first wolf (r137)', 'the stone fence', '✓ the old pen, east'],
           ['The Glimmerhall (Sólveig)', 'its lot', '✓ its old lot'],
           ['The pier\'s notch, the Bifröst (r59)', 'the pier\'s end', '✓ the old pier (16 boards)'],
           ['The long pier, its jetties, boats at berths (r164–r167)', 'the long pier', '○ off — item 4 below'],
           ['Hallvard\'s projects you see in the streets (r172)', 'the new streets', '○ off — item 3 below']],
  'ask': 'Anything you miss on the old town that is not in this list?'},
 {'k': 'i_mill', 'h': '1 · A windmill from the start', 'st': 'you', 'since': S175E,
  'p': 'Round 164 (you: "we also need to add a windmill to the town, as we have one in the title screen"). The old town gets its first mill at stage 2. **Proposal:** the first mill stands from stage 1 on its old hill, north-east.',
  'imgs': [['e175_b_s1_all', 'Stage 1 today (no mill)'], ['e175_f_mills0_s1_all', 'Stage 1 with the mill']], 'ask': 'Windmill from the start?'},
 {'k': 'i_roads', 'h': '2 · Roads that improve by stage', 'st': 'you', 'since': S175E,
  'p': 'Round 172 (your ✓ r164 v_roads): dirt → gravel → cobbles → dressed setts → grand paving, on the painted road textures. **Proposal for the old town:** keep its worn dirt paths through stage 2; the four main streets gravel at 3, cobbled at 4, setts at 5; the side paths stay dirt (the old feel) — or follow the full ladder (the pictures show the full ladder).',
  'imgs': [['e175_b_s3_all', 'Stage 3, as now'], ['e175_f_roads_s3_all', 'Stage 3 with the roads by stage'], ['e175_b_s5_market', 'Stage 5, as now'], ['e175_f_roads_s5_market', 'Stage 5 with the roads by stage']],
  'ask': 'Roads by stage — main streets only, all, or none?'},
 {'k': 'i_slates', 'h': '3 · Hallvard\'s projects — a better comparison', 'st': 'you', 'since': S175G,
  'p': 'Your note: "i don\'t see the differences in these pictures". They were not there to see: the pictures of round 175e were made wrongly (my picture script set the projects, but the town put back the funded ones — none — before drawing, so "with" and "without" were the same town). Below, made the right way: **each season\'s projects funded on Hallvard\'s board at the stage they are offered**, the same spot before and after.',
  'p2': 'What shows: spring — the main streets graveled and iron posts on the east street; summer — the inner lanes cobbled; autumn — a third windmill (bottom right) and the market cross; winter — setts (only a little change, the streets are cobbled by then); bloom — two more statues on the Heroes\' Square. The rest (the barn, cases, slipway, bunting, windows, bell, crane, gatehouses, quay, the hall\'s wing, trophy hall, gilded clock) are painted pieces now — your A3 — asked in r175h (▶ Run) and placed in the town as soon as each is funded; the lighthouse stands once its project is funded.',
  'imgs': [['g175_sl1', 'Spring at stage 1: the main streets graveled, the posts'], ['g175_sl2', 'Summer at stage 2: the inner lanes cobbled'], ['g175_sl3', 'Autumn at stage 3: the third mill'], ['g175_sl3m', 'Autumn at stage 3: the market cross'], ['g175_sl4', 'Winter at stage 4: setts'], ['g175_sl5', 'Bloom at stage 5: statues on the Heroes\' Square']],
  'ask': 'Does this read now?', 'ph': 'e.g. yes; winter should change more'},
 {'k': 'i_pier', 'h': '4 · The long pier — one painting, side jetties as the harbor grows', 'st': 'run', 'since': S175G,
  'p': 'Your notes: "the long piers need to be remade as 1 single image instead of this weird modular series of docks"; "1 single image for a long dock, put at the right angle and perspective. side piers can then come off the side as the town and harbor and ships expands". **Asked (r175g, ▶ Run):** the whole long pier as ONE painting at the game\'s three-quarter view, running at 45° from the shore stair out to the notch (the old town\'s pier runs that way, south-west into the lake); and three side jetties (4, 7 and 10 planks) drawn to match, which join it at stage 3, 4 and 5 with boats at their ends. Round 174\'s three "whole harbor per stage" sheets are set aside (moved to hb174.txt, not painted) — they would draw the pier again each stage.',
  'imgs': [['e175_b_s5_harbor', 'The old town\'s harbor now (the modular pier)']],
  'ask': 'One pier + side jetties as asked — and drop the per-stage harbor sheets?', 'ph': 'e.g. yes, drop them'},
 {'k': 'i_relic', 'h': '5 · The Relic Hall beside your house (kept)', 'st': 'you', 'since': S175E, 'imgs': [['e175_b_s5_homes', 'Stage 5: your house and the Relic Hall']], 'ask': 'Is this the right spot?'},
 {'k': 'i_clock', 'h': '6 · The clock tower on the north road (kept)', 'st': 'you', 'since': S175E, 'imgs': [['e175_b_s3_all', 'Stage 3: north of the Green']], 'ask': 'Is this the right spot?'},
 {'k': 'i_yard', 'h': '7 · The Masters\' Yard (kept, outside the west wall)', 'st': 'you', 'since': S175E,
  'p': 'Your town note: "i also don\'t see the training grounds". **Proposal:** keep it just outside the west gate (it fills as castle masters are freed), or bring it inside by the armory (with First 10 proposal C it is where every lesson is taught).',
  'imgs': [['e175_b_s5_west', 'Stage 5: the west']], 'ask': 'Outside the wall, or inside by the armory?'},
 {'k': 'i_square', 'h': '8 · A market square with the fountain you liked', 'st': 'you', 'since': S175E,
  'p': 'You liked the stage-4 fountain on round 173\'s Market Square. **Proposal:** the old town\'s small market plaza (east of the Green) becomes a square with that fountain from stage 4, the carts round it.',
  'imgs': [['r173_town_s4_market', 'Round 173\'s square and fountain'], ['e175_b_s5_market', 'The old town\'s market now']], 'ask': 'The fountain square?'},
 {'k': 'i_size', 'h': '9 · A bigger town at the end', 'st': 'you', 'since': S175E,
  'p': 'Round 172 made the whole town 1.25× wider (radius 57). **Proposal:** keep the old size through stage 4; at stage 5 the town spills past the old wall with a new outer row of houses and gardens (the wall stays, with gates), so the end feels grand without losing the close heart.',
  'imgs': [['e175_b_s5_all', 'The old town, stage 5'], ['t175_now_s5_all', 'Round 174, stage 5 (radius 57)']], 'ask': 'Grow past the wall at stage 5, or stay this size?'},
 {'k': 'i_quarters', 'h': '10 · Named quarters', 'st': 'you', 'since': S175E,
  'p': 'Round 172 grouped the buildings into quarters (the Old Heart, the Market, the Craft Yards, the Homes, the Harbor). **Proposal:** keep every building where it stands in the old town, and only name the parts that already grew that way — signposts and the map\'s labels — no moving.',
  'ask': 'Names only?'},
 {'k': 'i_rings', 'h': '11 · Ring streets', 'st': 'you', 'since': S175E,
  'p': 'Rounds 172–174 added two to four ring streets (you then said they made the town "too structured"). **Proposal:** none; at most one worn ring path between the houses at stage 4, wandering, dirt.',
  'imgs': [['t175_now_s3_all', 'Round 174\'s rings, stage 3']], 'ask': 'No rings, or one worn path?'},
 {'k': 'i_houses', 'h': '12 · Larger houses of their own', 'st': 'run', 'p': 'Your note: no small houses scaled up. Four larger houses were asked (r174: townhouse, longhouse, merchant\'s, corner house — ▶ Run, step 2); they would replace any scaled-up house here too.'},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tBuild', 's': 'Build', 't': 'The town build-out — what grows, stage by stage and season by season', 'b': 'Houses, the seasonal upgrades (Hallvard\'s slates), the training grounds, the larger houses.', 'sec': [
 {'k': 'audit', 'h': 'Growth and seasons — checked on the old town, stage by stage (Dec 14)', 'st': 'built', 'up': 'Dec 14', 'head': ['Stage', 'Season (world · Hallvard)', 'Growth', 'Landmarks · yard', 'Slate funded → in the town', 'Season piece'],
  'rows': [['1', 'The thaw · The thaw', '→ 2: "The village has grown!" ✓', '— · 0 rings', 'gravel axes, iron posts, flower boxes ✓ (the barn goes to the Ledger)', 'the Maypole, south edge of the Runestone ✓'],
           ['2', 'Summer · Summer', '→ 3 ✓ (and the Ember Forge rises)', 'Relic Hall ✓ · 2 rings for 2 castles ✓', 'inner ring cobbled ✓', 'the Midsummer Fire Ship by the quay ✓'],
           ['3', 'Autumn · Autumn', '→ 4 ✓', 'Relic Hall, clock tower ✓ · 4 for 4 ✓', 'second mill, market cross ✓', 'the Harvest Arch — **was in the General Shop\'s door; fixed**'],
           ['4', 'Winter · Winter', '→ 5 ✓', 'both ✓ · 6 for 6 ✓', 'setts inside the walls ✓', 'the Yule Tree at 12 o\'clock on the rune (your round-167 pick) ✓'],
           ['5', 'Freya\'s spring · Freya\'s spring', '— (the last stage)', 'both ✓ · 6 for 6 ✓', 'grand paving, fountains and statues ✓', 'the Lantern Arch — **covered a house under the clock tower; fixed**']],
  'p2': 'Each stage loaded from a save, one more builder freed while playing (the town re-lays and says so), then the season\'s whole slate funded on Hallvard\'s board, then photographed. No errors on any stage.',
  'imgs': [['f175_s1_maypole', 'Stage 1, the thaw: the Maypole once its festival is funded'], ['f175_s2_fireship', 'Stage 2, summer: the Fire Ship by the quay'], ['f175_s3_arch', 'Stage 3, autumn: the Harvest Arch, now over the east road'], ['f175_s4_yule', 'Stage 4, winter: the Yule Tree'], ['f175_s5_lantern', 'Stage 5, Freya\'s spring: the Lantern Arch beside the clock tower'], ['f175_s5_all', 'Stage 5, the whole town']]},
 {'k': 'auditfix', 'h': 'What the audit found — fixed', 'st': 'built', 'up': 'Dec 14', 'head': ['#', 'Found', 'Fixed'],
  'rows': [['1', 'Hallvard\'s "Bloom" slate came with Solmyrk\'s fall while the world stayed in winter until the spirits were home; and his "Spring" was the world\'s "The thaw".', 'His slate follows the world\'s season and uses its names (The thaw, Summer, Autumn, Winter, Freya\'s spring).'],
           ['2', 'The festival projects (the Maypole festival 250 g, Midsummer 600 g, the Harvest Fair 800 g, the Yule 1,500 g, the great feast 3,000 g) went only into the Ledger, while their set pieces stood in the town for free.', 'Each set piece stands once its festival is funded; the board says "the work shows in the town". (Switch `ZR175F.fest`.)'],
           ['3', 'The Masters\' Yard sits outside the old town, 38–45 tiles west — exactly where monsters begin (38 tiles); a goblin stood beside its rings.', 'No monster or camp starts in the yard\'s band now.'],
           ['4', 'The Harvest Arch stood in the General Shop\'s door; the Lantern Arch over a house below the clock tower (the spot check saw props, not buildings).', 'Set pieces keep out of every building, its roof and its doorstep; the Harvest Arch spans the east road into the market.'],
           ['5', 'Pia\'s spot on the old town is where the clock tower rises at stage 3.', 'She keeps 6+ tiles clear of it.'],
           ['6', 'Left from the bigger town (round 172) and found on the old one: the world map\'s village circle (46 → 30 tiles), the gate lamps, the market spot for the Harvest Arch, the quay\'s start for the Fire Ship, and Hallvard\'s slates showing no change in the town.', 'All put back to the old town\'s places; the slates show by default (Town item 3).']],
  'imgs': [['f175_s2_yard', 'Before: a goblin beside the Masters\' Yard (stage 2)'], ['f175_s4_yard', 'Stage 4: the yard just outside the west wall']]},
 {'k': 'auditask', 'h': 'From the audit — your call', 'st': 'you', 'since': S175F, 'head': ['#', 'Question'],
  'rows': [['A1', 'Festivals paid for (fix 2): keep it? The alternative is the old way — the set piece stands every season for free, and the festival slate is only a Ledger entry.'],
           ['A2', 'The season set pieces: the Maypole stands on the Runestone\'s south edge (like the Yule Tree on its north edge, your round-167 pick); the Lantern Arch beside the clock tower is tight. Move either?'],
           ['A3', 'Most of each slate still changes nothing you can see: the barn, the Relic Hall\'s cases, the slipway, bunting, glass windows, the bell, the jetties, the crane, the gatehouses, the quay, the hall enlarged, the trophy hall, the lighthouse, the gilded clock. Paint them in (≈ 14 pieces, about $1.70 with OpenAI at today\'s prices; not financial advice), or trim the slates to what shows?']],
  'ask': 'A1, A2, A3?', 'ph': 'e.g. A1 keep · A2 move the Maypole east · A3 paint them'},
 {'k': 'stages', 'h': 'The town through the stages (round 173\'s pictures)', 'st': 'later', 'min': 360,
  'imgs': [['r173_town_s1_all', 'Stage 1'], ['r173_town_s2_all', 'Stage 2'], ['r173_town_s3_all', 'Stage 3'], ['r173_town_s4_all', 'Stage 4'], ['r173_town_s5_all', 'Stage 5'], ['r173_town_s4_market', 'Stage 4, the market (you liked the fountain)']]},
 {'k': 'season', 'h': 'The seasonal upgrades — Hallvard\'s slates (built round 172)', 'st': 'you', 'since': S175,
  'p': 'Each season Hallvard offers a slate of projects, paid in gold: spring (gravel the axes, iron posts, flower boxes, the barn, the Maypole), summer (the inner ring cobbled, the Relic Hall\'s cases, the slipway, bunting, Midsummer, glass windows), autumn (the clock bell, the second mill, the jetties, the market cross, the Harvest Fair, the crane), winter (gatehouses, setts inside the walls, the quay, the hall enlarged, the Yule Tree, the trophy hall), Bloom (grand paving, fountains and statues, the lighthouse, the gilded clock, the great feast). Your round-168 note asked for these to be "more elaborate … seasonal sometimes … use up almost all the extra gold … a very tangible reward of something amazing in the village".',
  'imgs': [['r173_sc_ss165_maypole', 'The Maypole'], ['r173_sc_ss165_yuletree', 'The Yule Tree'], ['r173_sc_ss165_harvestarch', 'The harvest arch'], ['r173_sc_ss165_lanternarch', 'The lantern arch']], 'min': 260,
  'ask': 'Are the slates elaborate enough? Which should be bigger?'},
 {'k': 'houses', 'h': 'Larger houses (not small ones scaled up)', 'st': 'run', 'p': 'Your note: "we shouldn\'t have same buildings at different sizes … make larger houses". Four of their own were asked in r174.txt (townhouse, longhouse, merchant\'s, corner house) — ▶ Run step 2. Then they replace the scaled-up small houses (T3).'},
 {'k': 'yard', 'h': 'The training grounds', 'st': 'you', 'since': S175, 'p': 'Your note: "i also don\'t see the training grounds for skills". The Masters\' Yard is there, west outside the wall (rune circles that fill as castle masters are freed). Proposal: move it inside, by the craft yards — and, with First 10\'s proposal C, make it where every lesson is taught.', 'ask': 'Move the yard inside the wall?'},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tHarb', 's': 'Harbor', 't': 'The harbor — one painting per stage', 'b': 'The village pier and docks, and the harbor sites\' docks with their boats.', 'sec': [
 {'k': 'ask174', 'h': 'Your note (round 173) and what was asked', 'st': 'run', 'up': 'Dec 11',
  'p': 'You: "the harbor needs to not be modular, needs to be one large single image and put in right perspective. boat positions look good though … the notch at the end of the pier was supposed to have been there at the beginning … one very long pier". Asked in r174.txt: the harbor as **one painting per stage** (sc_hb174_a/b/c — stages 1–5: the long pier with the notch from the start, side jetties and boats added stage by stage). ▶ Run step 2. When they are in, each stage\'s painting replaces the pieces and the boats stay where they are.'},
 {'k': 'now', 'h': 'Round 173\'s harbor on the new town (the pieces you said no to) — the game is now back on the old town\'s harbor; the long pier is Town item 4', 'st': 'later', 'min': 300,
  'imgs': [['r173_town_s1_harbour', 'Stage 1'], ['r173_town_s3_harbour', 'Stage 3'], ['r173_town_s5_harbour', 'Stage 5'], ['r173_dock_s1_harbor', 'A harbor site\'s dock (realm 1)'], ['r173_dock_s3_harbor', 'Realm 3']]},
 {'k': 'boat175h', 'h': 'The World-Tree longship — asked again with a tree spirit\'s face (Dec 16)', 'st': 'run', 'since': S175G, 'p': 'Your note: "there should be a head like an ent\'s instead … the 5 gems should be at the breast". The r174 request (not painted yet, ▶ Run step 2) now asks for the prow carved into a living tree whose top is a wise, gentle old face of bark — deep-set glowing eyes, a long mossy beard, leafy branches for hair — with the five gems in an arc in its breast below the face; by night the eyes and gems glow. And: "the docks in the town below are bad" — the long pier is asked as one painting with side jetties (Town › item 4).'},
 {'k': 'boat', 'h': 'The World-Tree longship', 'st': 'run', 'p': 'Your note: "a tree for the head and the 5 glowing gems at the breast". Asked again (sc_bo174_worldtree, ▶ Run step 2).', 'imgs': [['r173_sc_bo162_ships', 'Today\'s (bottom left)']]},
 {'k': 'sites', 'h': 'The harbor sites: the boat right next to a longer dock', 'st': 'doing', 'p': 'From rounds 163–167 ("the boat should look like it\'s attached … longer docks"): the long isle dock (sc_hb166_isledock) is in; each harbor site\'s boat sits at its end. Check once the per-stage paintings are in.'},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tSites', 's': 'Sites', 't': 'The adventure sites — three layouts for the next 33', 'b': 'The sixteen mage towers, twelve island castles, four familiar isles and the Ember Cave, each as A (today), B and C — like the twenty realm sites in round 170.', 'sec': [
 {'k': 'picks175h', 'h': 'Your picks built (Dec 16) — 15 sites, before and after', 'st': 'you', 'since': S175G, 'up': 'Dec 16',
  'p': 'Every note from your Sites picks is in the game now (the 18 sites you marked "A is good" stay as they are). Each map: **left today, right with your note built**, every floor top to bottom. Every floor of all 15 was checked by a walk from the stair up to the goal or the stair down: all reachable (the hidden doors count — they open when you bump them). Tan = floor, dark slate = wall, black = void, orange = lava, blue = water (pale blue = ice), brown = bridges, pink = hidden doors; green dot = way in, red = stair down, gold = the goal.',
  'p2': 'The changes are made on top of the layout the game draws, so they hold for every seed. Where a change would have cut the way through, that change is undone for that floor, so the floor keeps the plain A layout there.',
  'imgs': [['h175_castle_q1_b', 'Castle Q1 — B as you picked (left today, right B)'],
           ['h175_castle_q2_d', 'Castle Q2-d — A + wider landings where the bridges meet, and a lava barrier splitting it into rooms'],
           ['h175_castle_q3_b', 'Castle Q3-b — A with about a quarter fewer rooms (merged, so each is bigger)'],
           ['h175_castle_q4_c', 'Castle Q4-c — A, a quarter fewer rooms, two more lava barriers with bridges'],
           ['h175_castle_q4_d', 'Castle Q4-d — between A and C: two lava barriers and big landings at the bridge joins'],
           ['h175_ember_cave', 'Ember Cave — between A and C: more land than A, two lava barriers, landings at the bridges'],
           ['h175_isle_3', 'Isle 3 — A, the maze 30% less dense, lava barriers with bridges (the broken maze)'],
           ['h175_isle_4', 'Isle 4 — A, 20% fewer (bigger) rooms, a pool in the middle and a water barrier with bridges'],
           ['h175_mage_astral_spire', 'Astral Spire — A, rooms grown a little and pillars like B'],
           ['h175_mage_crimson_spire', 'Crimson Spire — A, floors 1 and 2 with fewer, bigger rooms'],
           ['h175_mage_ember_observatory', 'Ember Observatory — C as you picked, with landings like A'],
           ['h175_mage_frozen_belfry', 'Frozen Belfry — A with a frozen lake in the middle, like B'],
           ['h175_mage_hearthfire', 'Hearthfire — A with four more hidden doors through the spiral'],
           ['h175_mage_lightning_rod', 'Lightning Rod — A with three more secret rooms and rooms in a series at the ends'],
           ['h175_mage_scriptorium', 'Scriptorium — A with more rooms at the ends of the star walkways, joined in a series']],
  'ask': 'Which of these still need work?', 'ph': 'e.g. isle_3 needs more lava; the rest good'},
 {'k': 'status', 'h': 'Where every site stands', 'st': 'built', 'up': 'Dec 11', 'head': ['Sites', 'State'],
  'rows': [['The 20 realm sites', 'Remade on your round-170 picks, every floor with its interactions (round 171).'],
           ['16 mage towers · 12 castles · 4 isles · the Ember Cave', '**Below: three layouts each.** Today they are your round-159 picks, 1.32× bigger.'],
           ['The forges, Muspelheim, Asgard\'s citadel', 'The Forges tab: today\'s layout and rules, and two alternatives each.']]},
 {'k': 'key', 'h': 'How to read the maps', 'st': 'later', 'p': 'Sand: floor · green: the other ground (courtyard, carpet, terrace, gallery) · dark gray: wall · blue: water (orange: lava; black: sky or void) · brown: bridges and raised walkways · gray dots: pillars · pink: hidden doors. Green dot: the way in; red: the way down; gold: the guardian. Every floor\'s walkable tiles are counted; every floor was checked to have a path from the way in to the way on.\n**B** uses one of the eight round-164 shapes (wings, galleries and raised walkways, keep and courtyards, round a shaft, ant-hill warren, hill in the cave, chasm and bridges, flooded halls), **C** a new one (ruin fallen into the earth, spiral descent, towers and sky-bridges, hub and spokes, underground river, mirrored halves, terraces, sinkholes, the stacks, the root web). Your round-170 notes are applied to the layout you pick when built: fewer, bigger rooms, a reason to enter each room, interactions.'},
 site('mage_rime_spire', 'The Rime Spire', 'Frostwhisper (Gildenmark)', '', 'round a shaft', 'mirrored halves', 'A spire of ice: B puts the rooms round an open shaft; C splits each floor into frost and thaw halves.', 2),
 site('mage_scriptorium', 'The Scriptorium Tower', 'Magister Quillon', 'star is good, but we need more points to the star, and there should be multiple connecting stars', 'galleries and raised walkways', 'the stacks', 'A scribe\'s tower: aisles of shelves (C) or a gallery round a reading floor (B).', 2),
 site('mage_hearthfire', 'Hearthfire Tower', 'Cindra, the Hearth-Witch', '', 'keep and courtyards', 'hub, spokes and the loop back', '', 2),
 site('mage_rootspire', 'The Rootspire', 'Old Bramblebeard', '', 'hill in the cave', 'the root web', 'C fits a druid: a great root at the heart, tunnels out to chambers.', 2),
 site('mage_conductor', "The Conductor's Spire", 'Voltara, the Storm Caller', 'we need about 5 halls instead of just 2, with entrance and exit in different halls. Also, 2 out of the 5 halls should be big enough that they have halls within the hall', 'wings and long halls', 'hub, spokes and the loop back', 'B gives the wings joined by long halls; C five great rooms off a hub.', 2),
 site('mage_frozen_belfry', 'The Frozen Belfry', 'Glacius', '', 'round a shaft (each floor up a little smaller)', 'spiral descent', '', 2),
 site('mage_mire_tower', 'The Mire Tower', 'Mother Morrow', '', 'flooded halls', 'the underground river', '', 2),
 site('mage_drowned_lighthouse', 'The Drowned Lighthouse', 'Tidelord Marenus', 'we need to have multiple of these rings that are connected by long hallways, and you need to go through each of the rings and hallways to get to next stairs', 'flooded halls', 'towers and sky-bridges (rings joined by long walks)', 'C is your note: round towers in the water joined by long walkways.', 2),
 site('mage_ember_observatory', 'The Nova Dome', 'Pyrrhia', 'Crystal lattice is cool, but we need more variety in the design, like with bridges that connect different sections of the lattices', 'chasm and bridges', 'towers and sky-bridges', '', 3),
 site('mage_hollow_spire', 'The Hollow Spire', 'Nihilus', 'the hollow spire should have hollow space in the middle, instead of a big room, so it looks like a donut. But make the rooms and hallways in the donut more complex', 'round a shaft (the donut)', 'spiral descent', 'B is the donut: rooms in a ring round the hollow.', 3),
 site('mage_lightning_rod', 'Stormspike', 'Stormhelm', 'make multiple stars with multiple different numbers of points', 'chasm and bridges', 'hub, spokes and the loop back', 'Today\'s floors 1–4 have an unreachable goal (Fixes); B or C would replace them.', 3),
 site('mage_monolith', 'The Monolith', 'Thane Gravelstone', 'as a monolith, then should be a rectangular design … a long rectangle for each floor', 'wings and long halls (a long rectangle, 2.4 : 1)', 'the stacks (a long rectangle)', '', 3),
 site('mage_frostbitten_crown', 'The Frostbitten Crown', 'Hiemal', 'make it look like a frozen glacier maze with different widths of hallways and rooms … more rectangular', 'ant-hill warren (rectangular)', 'mirrored halves', '', 3),
 site('mage_rift_tower', 'The Rift Tower', 'Vargrim, the Rift Lich', 'make this one more like a castle layout with multiple connected turrets and hallways with an inner courtyard', 'keep and courtyards (your note)', 'the ruin fallen into the earth (the rift)', '', 3),
 site('mage_crimson_spire', 'The Crimson Spire', 'Lady Vesperine', 'since this is a spire, every subsequent floor should be smaller than the previous', 'round a shaft, each floor 17 % smaller', 'spiral descent, each floor smaller', 'Both B and C narrow as you climb (your note).', 3),
 site('mage_astral_spire', 'The Astral Spire', 'Astraeus', 'the lattices should only have 2-6 cells together, and then should be connected by a series of long hallways to each other, so it looks like a constellation of stars', 'chasm and bridges', 'towers and sky-bridges (a constellation)', 'C is the constellation: small clusters joined by long walks over the void.', 3),
 site('castle_q1_b', 'Thorn bailey', 'Sir Brambleheart', '', 'keep and courtyards', 'terraces and switchbacks', '', 2),
 site('castle_q1_c', 'Sunflower château', 'Baron Goldcrest', '', 'wings and long halls', 'hub, spokes and the loop back', '', 2),
 site('castle_q1_d', 'Pinwheel mill', 'Grumbold, the Mill Troll', '', 'keep and courtyards', 'mirrored halves', '', 2),
 site('castle_q2_b', 'Lotus court', 'Nagaryn', '', 'wings and long halls', 'terraces and switchbacks', '', 2),
 site('castle_q2_c', 'Abbey wings', 'Abbot Draugmere', 'make different wings for the castle, and you need to go from wing to wing through some of the turrets, or perhaps a long hallway that connects from the middle of one of the wings to another', 'wings and long halls (your note)', 'hub, spokes and the loop back', 'B is your note: wings round a cloister joined by long galleries.', 2),
 site('castle_q2_d', 'Mangrove roots', 'Old Rootmarch', '', 'keep and courtyards', 'the ruin fallen into the earth', '', 2),
 site('castle_q3_b', 'Anvil forge', 'Forge-Thane Brukkr', '', 'galleries and raised walkways', 'terraces and switchbacks', '', 3),
 site('castle_q3_c', 'Glacier cross', 'Skadra, the Frost Queen', '', 'keep and courtyards', 'mirrored halves', '', 3),
 site('castle_q3_d', 'Eyrie ring', 'Roc Lord Skyrend', 'we need a big pit in the middle of each floor that you can\'t go through. Also, the walls of the castle should actually be entire rooms and hallways that connect from turret to turret', 'round a shaft (the pit)', 'spiral descent', 'B is your note: the pit in the middle, rooms in the walls.', 3),
 site('castle_q4_b', 'Obsidian star-wings', 'Keyward, the Obsidian Jailer', 'not always having 4 wings, changing the number of wings, and sometime having an even larger great room in the middle', 'wings and long halls', 'hub, spokes and the loop back', '', 3),
 site('castle_q4_c', 'Cinder halls', 'Ignis, High Priest of Muspel', '', 'keep and courtyards', 'the ruin fallen into the earth', '', 3),
 site('castle_q4_d', 'Bonefall galleries', 'Hraudrik, the Bone King', 'don\'t make it so repeating long lines. Make the galleries different sizes and shapes, and the bridges longer and shorter', 'galleries and raised walkways', 'towers and sky-bridges', '', 3),
 site('isle_1', "Smugglers' caves", 'Captain Blackvane (Corsair Isle)', '', 'hill in the cave', 'the underground river', '', 3),
 site('isle_2', 'Bog warrens', 'Mossgut (the swamp isle)', '', 'flooded halls', 'the underground river', '', 3),
 site('isle_3', 'The Ember Crypt', 'Emberhulk (Ember Isle)', '', 'chasm and bridges', 'sinkholes and the far caverns', '', 3),
 site('isle_4', 'Frozen flood', 'Hrimgar (the frost isle)', '', 'ant-hill warren', 'the root web', '', 3),
 site('ember_cave', 'The Ember Cave', 'Ember Isle, above the crypt', '', 'ant-hill warren', 'sinkholes and the far caverns', '', 2),
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tForge', 's': 'Forges', 't': 'The forges, Muspelheim and Asgard — today, and alternatives', 'b': 'Each with today\'s layout and rules for comparison, then two alternative versions (layout and rules).', 'sec': [
 {'k': 'f_now', 'h': 'The four forges — today\'s rules', 'st': 'later', 'up': 'Dec 11', 'head': ['', 'Today'],
  'rows': [['When', 'A realm\'s forge rises from the sea when its boss tower AND boss dungeon are both done (round 146): Ember after Gildenmark, Cinder after Fernheim, Clinker after Cragland, Ash after Cinderheim.'],
           ['To enter', 'No key (round 149). The door opens only with the realm\'s Soulglass lattice (Sólveig) and hearth tray (Mira) in your pack (round 170b); its card says what is missing and where it comes from.'],
           ['Inside', '4 floors: the Mouth, the Spirit Galleries, the Deep Workings, the Hearth Hall. Mine galleries over a lake of lava (the same shape every floor). HEAT fills on every floor (quench troughs, steam, fire resistance cool it; full = 3 % health a second). Single bound spirits toil through the floors; break their chains.'],
           ['Its trial', 'Ember: Brokkr\'s anvil (mine ore, three timed strokes, Loki\'s fly). Cinder: the lava tide (pump the bellows). Clinker: ore-cart rails and switches. Ash: free the toilers (three open the spirit door). Each with its rules pop-up.'],
           ['The master', 'Three phases, warded by Muspelheim (×0.35 from every element, ×2 from Sovereign weapons), bars from the third form (round 172); fought at its realm\'s strength.'],
           ['Leaving', 'Once the master falls, no way out until the Heartglass is made at the hearth (a fall still takes you out). The master gives the forge\'s key (Muspelheim\'s gate wants all four).']]},
 {'k': 'f_alt', 'h': 'The forges — alternatives', 'st': 'you', 'since': S175, 'head': ['', 'F1 · "The realm\'s last trial"', 'F2 · "Shorter and sharper"'],
  'rows': [['Idea', 'The forge is the realm\'s finale: everything the Heartglass needs is won inside it.', 'Three floors, each built round the forge\'s own trial; the master\'s fight uses it too.'],
           ['To enter', 'Opens as it rises; no lattice or tray needed at the door.', 'As today (lattice and tray).'],
           ['Inside', 'Floor 1: the trial. Floors 2–3: the lattice\'s three shards (Sólveig\'s part) and the tray\'s metal (Mira\'s part), guarded. Floor 4: the hearth.', 'The Mouth + the trial, the Galleries, the Hearth Hall. Heat ×1.3.'],
           ['The master', 'As today.', 'The trial in the arena: Ember — anvil strikes crack his armor (Plate bar); Cinder — the tide floods half the arena; Clinker — carts cross it; Ash — chained toilers shield him until freed.'],
           ['Layout', 'B below (the mine: workings, warren, river of lava, the hearth on a hill)', 'C below (the great forge-hall: galleries, workshops, chasm, the hearth round a shaft)'],
           ['Gains', 'One trip per realm instead of three (Sólveig → Mira → forge); simpler to follow.', 'Every forge feels different; about 25 % shorter.'],
           ['Loses', 'Sólveig and Mira\'s parts become finds, not visits (your round-168 note kept the soul gem and the trader metal).', 'One floor of mining.']],
  'imgs': [['m175_forge_ember', 'The Ember Forge: A today · B · C (4 floors)'], ['m175_forge_cinder', 'The Cinder Forge'], ['m175_forge_slag', 'The Clinker Forge'], ['m175_forge_ash', 'The Ash Forge']], 'min': 520,
  'ask': 'The forges: today, F1 or F2 — and which layout (A, B or C)?'},
 {'k': 'm_now', 'h': 'Muspelheim — today\'s rules', 'st': 'later', 'head': ['', 'Today'],
  'rows': [['To enter', 'The gate wants the four forge keys, the four Heartglasses and the Sovereign staff; Hjalti (a chained villager\'s spirit) gives the checklist (round 170b).'],
           ['Inside', '5 floors: 1 the Chain Lifts (lifts over a lava shaft; free the spirit hauling each and it locks into a bridge) · 2 the Lava Rafts · 3 the Ash-warden Fortress (levers call the wardens) · 4 the Falling Bridges · 5 the Throne Cavern. Two of the old volcano bosses guard each hall\'s stairs; five chained spirits a hall. The Ragnarök track ticks (marks 3, 6, 9: the heat climbs faster, a stronger foe walks in).'],
           ['Surtharn', 'Six forms, warded (Sovereign bites deep), bars from his third form. Then the Great Hearth: the staff and the Heartglasses become the Lodestar. No leaving until it is made. Then the collapse and the escape.']]},
 {'k': 'm_alt', 'h': 'Muspelheim — alternatives', 'st': 'you', 'since': S175, 'head': ['', 'M1 · "The caldera"', 'M2 · "The descent"'],
  'rows': [['Idea', 'A hub: the caldera floor, with the four halls as four doors round it, in any order; the throne opens when all four are won.', 'One long way down into the mountain: fewer, bigger halls, the forge-masters back as hall wardens.'],
           ['Halls', 'Lifts, rafts, fortress, bridges — each its own branch, each ending in its two volcano bosses; a spirit freed in each lights a brazier on the caldera.', '3 halls (lifts and rafts in one river shaft, the fortress, the falling bridges) then the throne; each hall\'s warden is a returning forge-master (a quick reprise, one form).'],
           ['Surtharn', 'Six forms as today.', 'Four forms, the arena changing between them (the floor breaking into islands, the lava rising).'],
           ['Layout', 'B below (chasm, river, keep, towers, the throne on a hill)', 'C below (the spiral down the shaft, flooded halls, keep, sinkholes, the throne round the shaft)'],
           ['Gains', 'Choice and a clear "4 of 4" goal; the caldera as a resting place.', 'Shorter (≈ 25 %), with a strong last climb; the masters matter again.']],
  'imgs': [['m175_muspelheim', 'Muspelheim: A today · B · C (5 floors)']], 'min': 700,
  'ask': 'Muspelheim: today, M1 or M2 — and which layout?'},
 {'k': 'a_now', 'h': 'Asgard — today\'s rules', 'st': 'later', 'head': ['', 'Today'],
  'rows': [['Coming down', 'Asgard settles into Mirror Lake; set the Lodestar in the pier\'s notch, the spirits line the ley line, the Bifröst runs to the gate; the spirits teach Godsbane ([V], ×2 against Asgard\'s wards).'],
           ['The city', 'Four gates, golden roads to the rune circle, about forty buildings, a column of light over the center.'],
           ['The citadel', '5 floors: 1 Heimdall\'s Watch (sweeping lens beams; hide or break a lens with Godsbane) · 2 Valhöll (put out the horn-braziers or the einherjar rise) · 3 the Hall of the Norns (cut golden threads: bridges, walls or warriors; the Lodestar rewinds a cut, three times) · 4 Yggdrasil (climb the tree; Grimtooth\'s rot climbs after you; Ratatoskr shows a way) · 5 the throne. The Ragnarök track: Fimbulwinter slows you, einherjar walk in.'],
           ['Solmyrk', 'Health takes blows, arrows and skills; Light only Godsbane (5, 5 and 7 pips); his host walks in every 12 / 9 / 7 s and shields him with gold threads (round 172).']]},
 {'k': 'a_alt', 'h': 'Asgard — alternatives', 'st': 'you', 'since': S175, 'head': ['', 'A1 · "The city is the dungeon"', 'A2 · "The climb"'],
  'rows': [['Idea', 'The four trials move out into the city: each gate\'s district is one (the Watch, Valhöll, the Norns\' garden, the Tree\'s roots), open-air, in any order; the citadel is only the throne.', 'The citadel as one tower climbed round Yggdrasil: each floor smaller, Ratatoskr leading, Valkyrie ravens on the open floors.'],
           ['Gains', 'The city you walk through becomes the place you play; a sense of freeing Asgard quarter by quarter.', 'A spire you see from the lake and climb; a clear rising finale.'],
           ['Needs', 'The districts\' walls and props (paint wave); the trials re-laid outdoors.', 'The ravens (no raven monster painted yet).'],
           ['Layout', 'B below (galleries, wings, towers and sky-bridges, the root web, the throne round a shaft)', 'C below (the stacks, keep, mirrored halves, the spiral up the tree, the throne at a hub)']],
  'imgs': [['m175_asgard_citadel', 'The citadel: A today · B · C (5 floors)']], 'min': 700,
  'ask': 'Asgard: today, A1 or A2 — and which layout?'},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tCrypt', 's': 'Crypt', 't': 'The crypt of echoes — the guardians in their windows', 'b': 'Its own tab, as you asked: "the boss images need a new separate lab tab, as these still don\'t look right".', 'sec': [
 {'k': 'alc', 'h': 'Your picture (Dec 16): statues in alcoves, glowing blue', 'st': 'run', 'since': S175G, 'up': 'Dec 16',
  'p': 'Your note: "here\'s an image for inspiration for the crypt, showing how statues in alcoves could look, but needs to be the monsters and glowing blue color instead of white". Taken as the idea, not copied: a tall dark hall with tiers of lit arched niches, each holding a statue. **The crypt175 request is remade that way** (it had not been painted yet): each of the eight realm guardians as a statue of translucent, glowing rune-blue crystal on a plinth in its own arched Norse alcove — eyes closed, blue light pooling below, motes rising, the stone around it in deep shadow — and a ninth picture: the hall itself, three tiers of five empty alcoves with cold blue lanterns, a balcony rail and a stair, for the statues to stand in (15 niches: the 8 realm guardians now, the later bosses as you beat them). ▶ Run, step 3.',
  'p2': 'In the game: the crypt room becomes that hall; each guardian you have beaten lights up in its niche, the rest stay dark and empty. The tanks (below) are dropped.',
  'ask': 'Alcoves like this?', 'ph': 'e.g. yes — and the plaques with their names'},
 {'k': 'now', 'h': 'Today (round 174\'s tanks)', 'st': 'later', 'min': 420, 'imgs': [['r174_crypt_tanks', 'The tanks, close'], ['r174_crypt', 'The room']],
  'p': 'Each of the eight realm guardians hangs in a tank of blue light drawn in code over its game sprite: a back gradient, a halo, the figure tinted deep blue, a sheen, bubbles, a frame.'},
 {'k': 'why', 'h': 'Why it still looks wrong', 'st': 'doing', 'p': 'The figure is the game\'s small fighting sprite, mid-pose, tinted — so it reads as a dark cut-out pasted on a glow, not a body floating in liquid light; the tank is a flat rectangle, not a round vessel; and the eight sprites are different sizes and styles.'},
 {'k': 'opts', 'h': 'Three ways', 'st': 'you', 'since': S175, 'head': ['', 'How', 'Cost'],
  'rows': [['C1 (recommended)', 'Paint each guardian\'s echo IN its tank: a tall round glass vessel of rune-blue liquid light, the guardian floating inside asleep, a dark silhouette with a pale rim and faint glowing eyes, an iron base and cap with rune bands. 8 paintings, one per window. **Asked: crypt175.txt** (▶ Run step 3).', '8 pictures'],
           ['C2', 'Paint only an empty tank (one picture, used 8 times) and draw each guardian inside it in code: a calm standing pose (not mid-fight), scaled to one height, the glass and the light over it.', '1 picture + code'],
           ['C3', 'Keep code only, but replace the sprite with each guardian\'s Tome portrait, faded to blue, inside a round-topped tank shape.', 'code only']],
  'ask': 'C1, C2 or C3?'},
 {'k': 'later', 'h': 'All the bosses at the later stages (your round-167 question)', 'st': 'you', 'since': S175,
  'p': 'You asked how all the bosses could be shown later. Proposal: the eight realm guardians keep the eight windows; the room grows a lower gallery at stage 4 (sixteen small tanks for the mage masters, round the rune well) and, at stage 5, the twelve castle wardens and four isle guardians in a ring of niches up the far wall. Each lights when you beat it; Tab opens its echo as now.',
  'ask': 'Show them all like this?'},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tAnim', 's': 'Anim', 't': 'The animated heroes and bosses (Gemini)', 'b': 'Every move the game draws, made smooth from one painted frame by Gemini Omni Flash and cut into 8–16 frames.', 'sec': [
 {'k': 'built', 'h': 'Built this round (F1, your ✓)', 'st': 'built', 'up': 'Dec 11', 'head': ['Tool', 'What it does'],
  'rows': [['`tools/anim/anim_plan.py`', 'For every move the game draws (the atlas), one request folder: `sprites/anim/requests/<wave>/<character>/<move>_<facing>/` with start.jpg (the move\'s first painted frame, centered on a flat key color — green, magenta or blue, whichever is farthest from the character\'s colors) and PROMPT.txt (what the move does, the camera locked, the style kept, a seamless loop or one move start to finish). **680 requests are made.**'],
           ['`tools/anim/anim_run.ps1` / `.mjs`', 'Sends them to Gemini, three at a time, with resume (a made move is kept) and a log (`sprites/anim/run.log`). `-Dry` shows what and how much; `-Max 6` makes a handful to judge.'],
           ['`tools/anim/anim_cut.py`', 'Cuts each clip: the key color out, the smoothest loop (or the whole one-shot move), 8–16 frames on one box, feet on one line; a contact sheet per wave for this tab.'],
           ['Next (F2, after your first run)', 'The game\'s motion loader behind a switch: the new frames play where they exist, today\'s elsewhere; before/after here.']]},
 {'k': 'waves', 'h': 'The waves', 'st': 'you', 'since': S175, 'head': ['Wave', 'Who', 'Characters', 'Clips', '≈ cost'],
  'rows': [['H', 'the heroes (every move, every facing)', '2', '126', '$35'], ['G', 'the eight realm guardians', '8', '45', '$13'], ['M', 'the sixteen mage masters', '16', '80', '$22'], ['C', 'the twelve castle wardens', '12', '68', '$19'],
           ['I', 'the four isle guardians and nine volcano bosses', '13', '74', '$21'], ['F', 'the forge-masters, Surtharn\'s forms, Solmyrk', '21', '126', '$35'], ['E', 'the guardians\' evolved forms', '23', '161', '$45'], ['all', '', '95', '680', '$190']],
  'p2': 'Bosses: each move once, in the facing the game shows most; transform and enrage left out (they play as flashes). Costs: 4 s a clip at about $0.07 a second at 720p — estimates; Google bills the real length (not financial advice).',
  'ask': 'Go with H first (▶ Run steps 7–8)? Any wave to drop?'},
 {'k': 'plan175h', 'h': 'Your plan (Dec 16): H, G and M first', 'st': 'run', 'since': S175G, 'up': 'Dec 16', 'p': 'Your notes: "let\'s plan for H, G and M for now to start, and then we\'ll decide on more after that"; "make sure to show all animation videos here once ready!". So: the heroes (H, 126 clips ≈ $35), then the realm guardians (G, 45 ≈ $13) and the mage masters (M, 80 ≈ $22) — estimates, not financial advice. C, I, F and E wait for your word. Every clip that comes in is cut and shown here, move by move, beside the rig version (Rig › R2).'},
 {'k': 'starts', 'h': 'The requests — the start pictures', 'st': 'later', 'min': 520, 'imgs': [['a175_hero_m', 'Zoldor: all 63 moves'], ['a175_hero_f', 'Zola: all 63 moves'], ['a175_bosses', 'Every boss (its first move\'s start picture)']]},
 {'k': 'pilot', 'h': 'What the pilot showed (rounds 155–156)', 'st': 'later', 'p': '10 clips (the heroes idle and walking, the clover slime, the cliff harpy, the cinder hounds) cut into loops of 12–24 frames: smooth, on model, the key color came out clean except the green slime on green (fixed: the key color is now chosen per character).'},
]},
{'id': 'tRig', 's': 'Rig', 't': 'Our own rig — the bone model and its wire figure', 'b': 'The cut-out rig of rounds 155–157 (your ✓ in round 157), dropped from the lists after round 160 — my miss. Back, with its next step built.', 'sec': [
 {'k': 'hist', 'h': 'What we built, and where it stopped', 'st': 'built', 'up': 'Dec 12', 'head': ['Round', 'What'],
  'rows': [['155', '`tools/rig155/rig_pilot.py`: the standing painting cut into head, body and legs; breathing (3.2 s), a head tilt (4.1 s), a weight shift (5.3 s). You: "i like the body movements … but there is some weird choppiness".'],
           ['156', '`tools/rig156/rig_smooth.py`: the choppiness fixed — worked at ×8 with float transforms, shown at ×4 (frame-to-frame jitter 3.87 → 0.04).'],
           ['157', 'Spine set aside (the trial cannot save or export; driving it by screen is unreliable); **our own rig** chosen, your ✓. Lag estimate: 40 rigged characters ≈ 0.1 ms of a 16.7 ms frame; a hero pose ≈ 150 kB. Planned next: split the arms and legs; walk, attack, cast, block, hurt, cheer.'],
           ['158–174', 'Not done — it fell off the "kept" lists after round 160. Now in its own tab so it cannot drop again.']],
  'vids': [['r156_rig', 'Round 156: today\'s two idle frames · round 155\'s rig · the smooth rig']]},
 {'k': 'bones', 'h': 'New this round: arms and legs on a bone model, with its wire figure', 'st': 'you', 'since': S175D, 'up': 'Dec 12',
  'p': '`tools/rig175/rig_bones.py` cuts the side-view painting into **six parts on a bone model** — root → hips → spine → neck → head; hips → front and back leg; spine → front and back arm (the torso\'s width read at the belt; what reaches past it is an arm). Each part turns about its joint and rides its parent, all from ONE painted frame. Six moves: idle, walk, attack (wind-up, strike, follow-through, a step), cast, hurt, cheer. Left: the game today (its painted frames); middle: the bone rig; right: the **wire figure** — the bones (teal) and joints (gold) over the painting.',
  'vids': [['r175_rig_bones', 'Zoldor and Zola, six moves, 13 s']], 'imgs': [['r175_rig_still', 'Every move, still: the rig (top) and its wire figure (bottom)']],
  'p2': 'What to look for: the walk (legs and arms swinging against each other) is the strongest; the arms are thin slices of the painting, so a raised arm leaves a gap at the shoulder and can cover the face — the painting was never drawn in parts. The rig also starts from the idle painting, which holds no sword, so its attack is empty-handed. The fix for both is below (R3).',
  'ask': 'How does the bone rig look?'},
 {'k': 'use', 'h': 'Where the rig fits beside the Gemini frames (proposals)', 'st': 'you', 'since': S175D, 'head': ['', 'What', 'Cost'],
  'rows': [['R1 · the living crowd (recommended)', 'The rig gives every character that has no smooth frames a calm life of its own: villagers, NPCs, shopkeepers and the monsters waiting in camps breathe, shift and look about — instead of a 2-frame swap. The Gemini frames stay for the heroes and bosses (Anim tab).', 'code only; ≈ 0.1 ms a frame for 40 (estimate)'],
           ['R2 · the heroes by rig', 'The heroes\' moves made by the rig instead of Gemini (no video cost), with the painted frames kept for the strikes.', 'code; saves ≈ $35'],
           ['R3 · painted in parts', 'Each hero (and later each villager) painted once as a parts sheet — head, torso without arms, each arm, each leg — so nothing has a gap when it moves; then the rig does every move cleanly (as Spine-style art is made).', '2 sheets for the heroes (OpenAI), then 1 per character'],
           ['R4 · elbows and knees', 'Two bones per arm and leg (bend at elbow and knee), and the front and back facings.', 'code; needs R3 to look right']],
  'ask': 'Which of R1–R4 (any mix)?'},
 {'k': 'r175h', 'h': 'Your picks (Dec 16): R1, R3, R4 — and R2 both ways', 'st': 'run', 'since': S175G, 'up': 'Dec 16', 'head': ['', 'What happens'],
  'rows': [['R3 ✓ parts sheets', 'Asked: Zoldor and Zola each painted once as rig parts — head, torso, upper and lower arms, thighs and shins, sword, shield — in side, front and back views (rig175h, 6 sheets, ▶ Run step 12). Painted as parts, nothing gaps when an arm lifts.'],
           ['R4 ✓ elbows and knees, front and back', 'The rig tool gets the two extra joints on every limb and the front and back facings as soon as the parts are in.'],
           ['R1 ✓ the rig for the rest', 'Villagers, NPCs and waiting monsters move by rig (Gemini stays for heroes and bosses): after the heroes, the same parts sheets for them, in waves.'],
           ['R2 — both, and a Lab to compare', 'The heroes are made both ways — the rig (from the parts) and Gemini (wave H, ▶ Run 7–8) — and a compare tab plays them side by side, move by move, for you to pick.']],
  'ask': 'Anything to change in this plan?', 'ph': 'e.g. start R1 with the villagers'},
 {'k': 'next', 'h': 'Next, once you pick', 'st': 'doing', 'p': 'The game\'s loader behind a switch (`ZRIG.on`): the rig plays where it is picked, today\'s frames everywhere else; before/after here; the lag measured on your PC with `?bench=1`.'},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tCuts', 's': 'Cuts', 't': 'The cut-scenes', 'b': 'The opening (Flow vs the Gemini API), the repainted panels, the Glasswrights\' Tale, the 34 Flow scenes.', 'sec': [
 {'k': 'c175h', 'h': 'Your notes (Dec 16): the basket and the Tale\'s last frame', 'st': 'run', 'since': S175G, 'up': 'Dec 16', 'head': ['Your note', 'Done'],
  'rows': [['"1 of the children in the basket has white hair, and it should be auburn instead"', 'The basket panel is asked again: one baby with a tuft of auburn hair, the other dark brown, neither white, gray or blond (redo175h, ▶ Run step 11). Its clip (step 4) now waits for it.'],
           ['"the last frame 5 … doesn\'t look like the glasswright in frames 1-4 and doesn\'t look like zoldor"', 'Frame 5 is asked again with frame 4 and Zoldor\'s model sheet attached: Sólveig is the apprentice of frame 4, older, and she hands the pane to Zoldor as he looks in the game, his face turned to us (step 11).'],
           ['"make sure to also include the words that go with the images"', 'Below: each frame\'s words as the game shows them.']]},
 {'k': 'talewords', 'h': 'The Glasswrights\' Tale — the words with each frame', 'st': 'later', 'up': 'Dec 16', 'head': ['Frame', 'The words'],
  'rows': [['1 · The first glasswrights', 'Long ago, before the Binders, the first glasswrights of Runeheim learned to catch a living flame in glass.'],
           ['2 · The heart of fire', 'Each realm keeps a heart of fire in a forge beneath its mountains. Into that hearth go a lattice of soulglass and a tray of star-metal — and out comes a Heartglass.'],
           ['3 · The fire-gate', 'Four Heartglasses, four forge keys and a staff of the four stones: only all of them together open the fire-gate of Muspelheim.'],
           ['4 · The song on the glass', 'The glasswrights never wrote it in a book. Master to apprentice, they etched it as a song on a pane of glass, and sang it at the furnace.'],
           ['5 · Passed to you', 'The last pane came down to Sólveig. And now, at her bench in the Glimmerhall, she passes the song to you.']],
  'imgs': [['c175_pn_gt173_1', '1'], ['c175_pn_gt173_2', '2'], ['c175_pn_gt173_3', '3'], ['c175_pn_gt173_4', '4'], ['c175_pn_gt173_5', '5 (being painted again)']]},
 {'k': 'panels', 'h': 'The opening\'s three panels, painted again (in the game now)', 'st': 'you', 'since': S175, 'up': 'Dec 11', 'min': 380,
  'imgs': [['c175_pn_saga_basket', 'The basket on the lake'], ['c175_pn_saga_raised', 'Raised by the village'], ['c175_pn_saga_eyes', 'The glowing eyes']],
  'p2': 'Painted with the rule: the twins the only children, everyone else grown, the storybook cartoon. Look at the eyes panel: the red-braided woman at the front right reads young to me — your call. If they are right, ▶ Run step 4 makes their clips.',
  'ask': 'Are these right (no extra children, the cartoon style)?'},
 {'k': 'tale', 'h': 'The Glasswrights\' Tale — its five panels (in the game now)', 'st': 'you', 'since': S175, 'up': 'Dec 11', 'min': 300,
  'imgs': [['c175_pn_gt173_1', '1 · The first glasswrights'], ['c175_pn_gt173_2', '2'], ['c175_pn_gt173_3', '3'], ['c175_pn_gt173_4', '4'], ['c175_pn_gt173_5', '5']],
  'ask': 'Keep these five?'},
 {'k': 'cmp', 'h': 'The opening: Flow vs the Gemini API', 'st': 'run', 'p': 'Waits on Runa\'s picture (▶ Run 1), then the Flow shots again (5) and the API version (6). Then both play here side by side, shot by shot.', 'vids': [['r174_flow_shot01', 'Flow — shot 1'], ['r174_game_opening_p1', 'In the game now (part 1)']]},
 {'k': 'sets', 'h': 'The Flow folders', 'st': 'built', 'p': 'Kept as single-scene prompts (your note: Flow struggles with many pictures at once): `video_requests\\flow\\<scene>\\<shot>\\start.jpg` + PROMPT.txt, one shot at a time. The one-prompt sets (`video_requests\\sets`) stay for reference only.'},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tTitle', 's': 'Title', 't': 'The title screen', 'b': 'The living title with the animals\' kept takes.', 'sec': [
 {'k': 'ret175h', 'h': 'The Returning player button — why the video lacked it, fixed', 'st': 'you', 'since': S175G, 'up': 'Dec 16', 'vids': [['title175h', '40 seconds of the title with no saves (as a new playtester sees it): both buttons']],
  'p': 'Your note: "i don\'t see the button for returning player in the video, but i see it in the game". You were right, and it was a real bug, not the video: the painted title (round 144) drew **only New player when nothing was saved in that browser** — so you, with saves, saw both, but every new playtester on Vercel saw one. Round 175 fixed the old title\'s list but not the painted one\'s. Now both always show; with no one saved, Returning player opens New player.',
  'ask': 'Good now?', 'ph': 'e.g. yes'},
 {'k': 'now', 'h': 'In the game (round 174, your "this is good now!")', 'st': 'built', 'up': 'Dec 11', 'vids': [['r174_title', 'A minute of the title (software-drawn, a little slower than on your PC)'], ['r174_title_animals', 'The hare, the fox and the owl, close']],
  'p2': 'Your one change — the Returning player button — is in (Fixes). Anything further you notice, put it here.'},
 {'k': 'more', 'h': 'Anything to change?', 'st': 'you', 'since': S175, 'ask': 'Anything else on the title?', 'p': 'Open from before: more animal takes (the 14 you unticked are out), the birds\' speed.'},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tMusic', 's': 'Music', 't': 'Music still to make', 'b': 'Round 145\'s list, checked against the game\'s files this round.', 'sec': [
 {'k': 'state', 'h': 'Where the list stands', 'st': 'you', 'since': S175, 'up': 'Dec 11', 'head': ['Group', 'State'],
  'rows': [['Six remakes (Asgard comes down, Cinderheim day, the feast hall, home, the mage towers, the wetlands at night)', '✓ in (Nov 29)'],
           ['Eleven slowed tracks', '✓ in the game (the speed changes)'],
           ['Seven to bring in: the citadel (2), Solmyrk, realm 2\'s boss, Cinderheim day 2, a second castle, the fight variations', '○ not in the game'],
           ['Twelve new boss tracks: each realm\'s boss and its phase 2, the forge-masters, Grímnir, the Alphas, the castles', '○ not made']],
  'p2': 'The music rules stay: no faster than 125 BPM; half-time, calm, the electric violin and lyre.',
  'ask': 'Make these 19 next (the Music Lab\'s prompts are ready), or later?'},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tArt', 's': 'Art', 't': 'Paintings asked and waiting', 'b': 'Everything painted-to-order that is not in yet, and the ones to look at.', 'sec': [
 {'k': 'sigil', 'h': 'The sigil stones and the door (asked again in r174)', 'st': 'run', 'min': 260,
  'p': 'Your notes: each piece holds a quarter of ONE large leaf / wave / mountain / flame; the door shows one large round socket per completed sigil.',
  'imgs': [['r173_sc_sg165_stones_1', 'Today\'s Gildenmark stones'], ['r173_sc_sg165_stones_4', 'Cinderheim\'s'], ['r173_sc_sg165_door', 'Today\'s door']]},
 {'k': 'roads', 'h': 'Road pieces and surfaces (more options, 3D)', 'st': 'run', 'min': 260, 'p': 'Two more sets of road pieces and nine surfaces (three cobble, three gravel, three setts) in r174.txt.',
  'imgs': [['r173_sc_vt164_cobble', 'Today\'s cobble'], ['r173_sc_vt164_gravel', 'Gravel'], ['r173_sc_vt164_setts', 'Setts'], ['r173_sc_rd166_roads', 'Road pieces']]},
 {'k': 'list', 'h': 'The lists', 'st': 'run', 'head': ['List', 'Sheets', 'For'],
  'rows': [['r174', '21', 'sigils, door, longship, roads, surfaces, harbor per stage, larger houses'], ['redo174', '2', 'Runa (opening shot 11)'], ['crypt175', '8', 'the crypt\'s tanks']]},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tCombat', 's': 'Combat', 't': 'Combat — the shield and the roll (B8) and the bosses', 'b': 'B8 waits on its lesson; the rest of the rebalance is in.', 'sec': [
 {'k': 'b8', 'h': 'B8 — the shield moment and the roll moment', 'st': 'you', 'since': S175,
  'p': 'From Cragland on every boss gets two marked blows: a gold ring 🛡 (a wall of fire, a volley, a wave — too wide to roll through; only a raised shield stops it; a perfect block staggers him and bares his weak point for 3 s) and a red ring ⟳ (a slam that breaks your guard — a blocked hit lands in full; only rolling out works). You: "yes, but we would need to teach this". The teaching goes with First 10 (Brask the gold ring, Pia the red ring), plus a Tome entry and one reminder card at the first Cragland boss.',
  'ask': 'Build B8 with the First 10 pick?'},
 {'k': 'reb', 'h': 'The rebalance (round 172) — in the game', 'st': 'built', 'p': 'Gear past the starters ×0.7; levels give half the attack; two ring slots (+1 a tower); a boss\'s plain hit ≥ 12 % / 16 % of your health; the bars (C1–C6) from Wayfarer up; Solmyrk\'s host. Play notes welcome here.'},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tIdeas', 's': 'Extras', 't': 'The extras off the main road — your ✓ not yet built', 'b': 'Round 168–171 proposals you picked, brought back so none is lost.', 'sec': [
 {'k': 'todo', 'h': 'Picked (✓), not built yet', 'st': 'you', 'since': S175, 'up': 'Dec 11', 'head': ['Extra', 'What it is', 'State'],
  'rows': [['The 8-relic blessing', 'With 8 relics in the Relic Hall, a fall inside a site wakes you at that floor\'s stairs, not on the Green.', 'not built (4 and 12 are in, round 173)'],
           ['Bounty marks', 'Each bounty also pays a mark; marks buy barding at the stables and pieces for Hallvard\'s slates.', 'not built'],
           ['Crypt mastery', 'All eight echoes on gold: an echo glow and a title; all on silver: one more potion slot.', 'not built'],
           ['Alpha sets', 'Each realm\'s Alphas drop a matched set piece; the set gives a bonus.', 'not built'],
           ['Villagers\' quests in the town', 'A finished villager\'s quest leaves something you see (a garden, a sign, a stall).', 'not built'],
           ['Elder familiars', 'Each familiar grows into its elder form when its realm is freed.', 'not built'],
           ['The Hall of Deeds\' crown', 'When the tapestry is full, a crown of light over the hall.', 'not built']],
  'ask': 'Build these next, in this order? (Reorder in your note.)'},
 {'k': 'done', 'h': 'Done from that list', 'st': 'built', 'head': ['Extra', 'Built'],
  'rows': [['The Relic Hall\'s blessings (4 relics: a fall costs no gold; 12: the Last Stand)', 'round 173'], ['Camps → rune-posts → outposts', 'round 173'],
           ['Who tells you what the forges need (r171 re_gate)', 'round 173: Runa\'s realm card lists each realm\'s part of the Lodestar; Hjalti reads the same list at the gate'],
           ['c_size: bars 22–35 % of a form\'s health', 'round 172 (bars are a share of the boss\'s real health)'], ['Sky ships at the harbor', 'dropped with the sky ports (round 173)']]},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tEnd', 's': 'End', 't': 'The end of the game', 'b': 'What happens after Solmyrk.', 'sec': [
 {'k': 'built175h', 'h': 'Built (Dec 16): the World Tree rises, Dunn\'s longboat, the open sea', 'st': 'you', 'since': S175G, 'up': 'Dec 16', 'head': ['', 'In the game now'],
  'rows': [['The rising', 'After the World Tree\'s light settles under Mirror Lake (all forty spirits free), the next time you are in the village the three "rising" panels play and Dunn\'s gift: an isle rises in the middle of the lake with the World Tree on it, glowing at night.'],
           ['Dunn\'s longboat', 'Moored at the end of the village pier. Tab to sail: the boat goes wherever there is water — the lake, the rivers, the sea — and nowhere else; Tab beside land to step ashore (it sails itself home). Drawn in its eight directions.'],
           ['The isle', 'Sail up to it and Tab: Odin, Freya and your twin have a last word under the tree, and you are healed in full (any time after).'],
           ['The open sea', 'Out through the lake\'s outlet to the ocean round Runeheim, where only the boat goes: a lighthouse islet, seal rocks, a grassy islet, a whale, and a shipwreck with one last chest (2,500 gold and a gem).']],
  'p': '**Play-tested (Dec 16)** with a finished save: the panels play when you next stand in the village, the boat is moored at the pier, Tab boards it, it sails across the lake (395 steps, water only), Tab at the isle gives the three words and a full heal, and at the wreck Tab gives the chest. One change from the plan: **Mirror Lake does not reach the sea over water** (the river out of it has falls and land between), so at the lake\'s end nearest the coast the prompt says "Sail down the fjord to the open sea" — a short fade, and you are on the ocean; the same spot out at sea takes you home.',
  'p2': 'Two things I changed on the way: the old glowing tree painted under the lake (110 tiles wide, from the godsbane round) now fades to a faint shape once the real tree stands on the isle — it was drowning the isle (picture 5); and a text fix found in the same play: the freed spirits said "The Cinderheim\' cruellest Binder" — now "Cinderheim\'s cruelest Binder".',
  'imgs': [['end175_pier', 'The village pier after the rising'], ['end175_isle', 'At the isle (before the lake glow was dimmed)'], ['end175_odin', 'Under the tree: Odin\'s word'], ['end175_sea', 'The open sea: the wreck, the lighthouse islet, the seal rocks'], ['end175_lake', 'Mirror Lake with the isle (the lake glow dimmed)']],
  'ask': 'The isle reads small on the big lake (11 tiles across) — make it about twice as big? And anything to add?', 'ph': 'e.g. twice as big; more islands, a sea monster'},
 {'k': 'open', 'h': 'Still to build', 'st': 'doing', 'head': ['', 'State'],
  'rows': [['The World Tree rising over Mirror Lake (its 3 panels are in, and Dunn\'s gift)', 'built (Dec 16)'], ['Dunn\'s longboat and the open sea', 'built (Dec 16); the World-Tree longship painting (the tree spirit\'s face at the prow) is asked again in r174'],
           ['After the end: Odin and Freya name the souls still bound', 'built (round 170)'], ['The aurora not in the water; the tree under it', 'built (round 169)']]},
 {'k': 'order', 'h': 'When', 'st': 'you', 'since': S175, 'p': 'My order: the sites and the first ten minutes first (they are what every player sees), then the end. Or the end sooner, if you would rather play it through.', 'ask': 'Order OK?'},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tTech', 's': 'Tech', 't': 'Engine, size and release', 'b': 'The things under the hood that are still open.', 'sec': [
 {'k': 'open', 'h': 'Open', 'st': 'doing', 'head': ['', 'State'],
  'rows': [['The thin white lines', 'needs your screenshot (circle the spot)'], ['Size budget 2.5 GB', 'checked each round'], ['A desktop build for Steam (Electron or Tauri)', 'proposed round 118; not started'],
           ['Phaser 4 follow-ups: the outline ring, retiring ?engine=3', 'open'], ['Familiars give light; sun- and moon-position shadows', 'planned round 160; not built']]},
 {'k': 'desk175h', 'h': 'The desktop build — set up (Dec 16), and how it stays in sync with the web build', 'st': 'run', 'since': S175G, 'up': 'Dec 16',
  'p': 'Your picks: Electron, in its own folder beside the game. **C:\\Claude\\games\\Zeldara-desktop** is a new git repo (first commit made) with only the desktop shell: a window that plays the game over app:// (so its pictures, music and the baked world load as on the web), F11 full screen, links open in your browser, the game\'s saves kept apart from the browser\'s. The Phaser engines come from npm, so it plays offline.',
  'rows': [['One game, one source', 'Every change to the game is made in Zeldara-v4, as now, and goes to Vercel as now — the web build stays the default, for your play-testers. Nothing in Zeldara-desktop is game code.'],
           ['npm run sync', 'Builds Zeldara-v4, copies its dist/play into the desktop app, and writes game/VERSION.json with the Zeldara-v4 commit it came from — every desktop build names the web build it matches.'],
           ['Desktop-only differences', 'Go into the game behind if (window.ZDESK) (the desktop sets it), never as a fork — e.g. Steam achievements later. The web build ignores them.'],
           ['When to sync', 'Whenever a web build is good enough for desktop — e.g. after you push and the testers are happy. Desktop bugs are fixed in Zeldara-v4, then synced.']],
  'code': 'cd C:\\Claude\\games\\Zeldara-desktop\nnpm install          # once (Electron, ~150 MB)\nnpm run dev          # sync + open the game in a desktop window\nnpm run dist         # sync + make release\\ (the Windows app and installer)',
  'ask': 'Try npm run dev — does it play the same?', 'ph': 'e.g. yes / what differs'},
 {'k': 'steam', 'h': 'Steam — when?', 'st': 'you', 'since': S175, 'p': 'You said in round 154 that Steam is the goal. A first desktop build (Windows, Electron) is about 2 days, and would let you play it as an app; the store page comes later.', 'ask': 'Start the desktop build now, or after the sites?'},
]},
# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{'id': 'tAll', 's': 'All', 't': 'Everything open, in one list', 'b': 'Every item of every tab, grouped by who it waits on, with Go →.', 'sec': []},
]

# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# Round 176 (Dec 17): the paintings came in (70 sheets from Kris's run), taken in and put up here; individual commands instead of one script.
# Added after THEMES so each tab gets its section at the top; answered asks marked done.
S176 = '2026-12-17T07:00:00Z'
def _tab(i): return [t for t in THEMES if t['id'] == i][0]
def _add(i, sec, at=0): _tab(i)['sec'].insert(at, sec)
UPDATED = 'Dec 17 · round 176'

_add('tRun', {'k': 'cmd176', 'h': 'Your commands, one request at a time (Dec 17)', 'st': 'run', 'since': S176, 'up': 'Dec 17',
  'p': 'Your note: "go back to individual image and video requests, instead of the composite script, and just tell me all of the commands to enter". **Every painting is in** (all 70 sheets of redo174, redo175h, r174, crypt175, r175g, r175h and rig175h — taken in and shown in each tab). What is left is video only, below, in order. Each command asks for its key in the window (it is never written to disk).',
  'code': 'cd C:\\Claude\\games\\Zeldara-v4\n\n# 1 · the animated heroes: ONE clip first, to check the fixed script (about $0.30, an estimate)\n.\\tools\\anim\\anim_run.ps1 -Wave H -Max 1\n# 2 · if that one is good: the first six to judge (about $1.70)\n.\\tools\\anim\\anim_run.ps1 -Wave H -Max 6\n# 3 · after you have looked at them in the Anim tab: every hero move (126 clips, about $35)\n.\\tools\\anim\\anim_run.ps1 -Wave H\n# 4 · later, as you planned: the realm guardians, then the mage masters\n.\\tools\\anim\\anim_run.ps1 -Wave G\n.\\tools\\anim\\anim_run.ps1 -Wave M\n\n# 5 · clips of the opening\'s three repainted panels (look at them in Cuts first)\n.\\tools\\video\\clips.ps1 -Only pn_saga_basket,pn_saga_raised,pn_saga_eyes\n# 6 · the opening\'s Flow shots again, with the new Runa (no key; makes the folders for Flow)\npython tools\\video\\flow.py --scene opening\n# 7 · the opening by the Gemini API, shot for shot (about $4–6)\n.\\tools\\video\\omni_flow.ps1 -Scene 01_opening_both\n\n# the desktop build (no key)\ncd C:\\Claude\\games\\Zeldara-desktop\nnpm install\nnpm run sync\nnpm run dev',
  'p2': 'Costs are estimates (Google bills what it makes; not financial advice). **Why step 1 is a single clip:** your wave-H run on Dec 17 got six answers back that our script could not read ("finished but no video in the answer") — fixed (see Anim), but one clip first proves it before more is spent. tools\\run_pending.ps1 stays in the folder but is no longer the way.'})
r = _tab('tRun')['sec']; r[:] = [s for s in r if s['k'] != 'all']
for s in r:
    if s['k'] == 'state':
        s['up'] = 'Dec 17'; s['rows'] = [['Paintings', 'All 70 sheets painted and taken in (Dec 17)', '✓ done', 'Cuts, Crypt, Harbor, Town, Art, Fixes, Rig'],
          ['Anim H', 'The first run failed (the script read the answer wrongly) — fixed', '○ run step 1 again', 'Anim'],
          ['Clips', 'The opening\'s three panels', '○ step 5', 'Cuts'], ['Flow', 'The opening with the new Runa', '○ steps 6–7', 'Cuts'], ['Desktop', 'npm install / sync / dev', '○ when you like', 'Tech']]

_add('tAnim', {'k': 'fail176', 'h': 'Your wave-H run (Dec 17): six clips made, none saved — the script fixed', 'st': 'run', 'since': S176, 'up': 'Dec 17',
  'p': 'The log (sprites\\anim\\run.log) shows six moves — berserker, blink, block (back, front, side) and cheer — "finished but no video in the answer". Google made them (and may have billed them, roughly $1.70 — an estimate); our script looked for the video in the wrong place in the answer. The title and frames scripts read it from `steps[].content[]` (type "video"); the animation script, and the two opening-film scripts, looked at `output_video` only. **Fixed** in tools/anim/anim_run.mjs, tools/video/omni.mjs and omni_flow.mjs: they now find the video wherever the answer puts it, and if an answer really has none, they keep the whole answer (answer.json beside the clip, the pictures left out) and say what came back.',
  'p2': 'Your commands are in ▶ Run: one clip first (`-Max 1`), then six, then the wave. Every clip shows here as soon as it is cut.',
  'ask': 'Run the one-clip test when you can — did it save a clip?', 'ph': 'e.g. yes, clip.mp4 is in'})

_add('tCuts', {'k': 'p176', 'h': 'In (Dec 17): Runa with two arms, the basket, the Tale\'s frame 5', 'st': 'you', 'since': S176, 'up': 'Dec 17',
  'imgs': [['p176_sb_opening_11_m', 'Opening shot 11 (Zoldor\'s game): Runa gives the pack with both hands, her staff beside her'], ['p176_sb_opening_11_f', 'Opening shot 11 (Zola\'s game)'],
           ['p176_pn_saga_basket', 'The basket panel again: no white hair now'], ['p176_pn_gt173_5', 'The Glasswrights\' Tale, frame 5: Sólveig hands the pane to Zoldor']],
  'p': 'All three of your notes painted. **Two things to look at:** in the basket, one baby has auburn hair and the other dark hair — but the second baby also came out with darker skin than Zoldor has (say if it should be redone); and in frame 5 the room is full of glassworkers — check that no one in the back reads as a child (your rule). In the game now: the basket panel and frame 5 (both are room pictures the game already shows). Runa\'s shot feeds the opening film (▶ Run steps 6–7).',
  'ask': 'Keep these, or redo one?', 'ph': 'e.g. keep Runa and the Tale; redo the basket with both babies fair-skinned'})

_add('tCrypt', {'k': 'p176', 'h': 'In the game (Dec 17): your alcove statues, glowing blue', 'st': 'you', 'since': S176, 'up': 'Dec 17',
  'imgs': [['p176_crypt', 'The crypt now, with all eight guardians beaten'], ['p176_cr175_goblin_king', 'Grubnash'], ['p176_cr175_dark_warlock', 'Morvane'], ['p176_cr175_swamp_witch', 'Granny Greenteeth'],
           ['p176_cr175_storm_mage', 'Tharnwald'], ['p176_cr175_rock_dragon', 'Grauldr'], ['p176_cr175_iron_sentinel', 'Brokkrun'], ['p176_cr175_lava_titan', 'Surtvald'], ['p176_cr175_shadow_lord', 'Malgorath'],
           ['p176_cr175_hall', 'The hall of alcoves (painted; not used yet)']],
  'p': 'From your picture: each guardian is its own statue in an arched alcove, carved in glowing blue — no tank, no tint, a soft glow that breathes. They stand in the crypt\'s eight windows as each guardian falls; the six plinth spirits (forge-masters, Surtharn, Solmyrk) stay as they were. **The hall of alcoves** (ten niches on two tiers, a stair up) is painted too — it could become the crypt\'s back wall for the later stages, with the plinth spirits moving into its niches. Not done: it changes the room\'s painting.',
  'ask': 'Are the statues right? And the hall: use it for the later bosses?', 'ph': 'e.g. statues good; yes, put the later six in the hall'})

_add('tHarb', {'k': 'p176', 'h': 'In (Dec 17): the World-Tree longship and the long pier', 'st': 'you', 'since': S176, 'up': 'Dec 17',
  'imgs': [['p176_pier', 'In the game: Dunn\'s longboat moored at the village pier (top of the picture)'], ['p176_bo174_worldtree', 'The longship by day and lit by night: the tree spirit\'s face at the prow, the gems at its breast'],
           ['p176_dk175_pier', 'The long pier as one painting'], ['p176_dk175_jetty', 'The three side jetties']],
  'p': '**In the game:** after the World Tree rises, Dunn\'s longboat waiting at the pier is this longship (its lit take by night). Out on the water you still sail the round-146 boat, drawn in eight directions — this one is a single view. **Not wired yet: the long pier.** It is one painting now as you asked, but putting it in means taking out the town\'s modular pier pieces and re-placing the boathouse, the stilt house and the longboats along it.',
  'ask': 'The longship: right? And the pier: put it in now (with the jetties at stages 3, 4, 5)?', 'ph': 'e.g. yes to both'})

_add('tTown', {'k': 'p176', 'h': 'In the game (Dec 17): Pia\'s meadow, the signposts, the heroes\' monument — and the larger houses to place', 'st': 'you', 'since': S176, 'up': 'Dec 17',
  'imgs': [['p176_pia', 'Pia\'s tent and her tumbling mat on the grass beside her spot'], ['p176_pm175_meadow', 'The meadow sheet (the fence and gate are not used — they stood on the road)'],
           ['p176_sign_market', 'A signpost at the way into a quarter'], ['p176_sp175_signs', 'The six signposts (pictures, no letters)'],
           ['p176_heroes', 'The Heroes\' Square: the monument, a statue each side (with the bloom slate)'], ['p176_mn175_heroes', 'The monument sheet'],
           ['p176_sl175_1', 'Hallvard\'s projects, painted (1 of 3) — each stands in the town when funded'], ['p176_sl175_2', '2 of 3'], ['p176_sl175_3', '3 of 3'],
           ['p176_vh174_large', 'Larger houses of their own (not placed yet)']],
  'p': '**In the game:** Pia\'s tent and mat; a signpost at the way into each quarter (the Heroes\' Square\'s from stage 3); the painted monument in the middle of the Heroes\' Square in place of the plain statue, with a hero\'s statue on each side once the bloom slate is funded; Hallvard\'s twelve pieces (they were wired on Dec 16 and now have their pictures). **To place:** the four larger houses — your "yes, do this" on i_houses. Proposal: from stage 4, the townhouse and the corner house replace two small houses on the Market\'s main street, the merchant\'s house faces the taller square, and the longhouse stands in the Homes by the harbor road.',
  'ask': 'Are the meadow, signposts and monument right? And the larger houses where proposed?', 'ph': 'e.g. all good; houses as proposed'})

_add('tArt', {'k': 'p176', 'h': 'In (Dec 17): the sigil stones and door (in the game), and the road pieces and surfaces to choose from', 'st': 'you', 'since': S176, 'up': 'Dec 17',
  'imgs': [['p176_sg174_stones_1', 'Gildenmark: one birch leaf split over four stones, and whole'], ['p176_sg174_stones_2', 'Fernheim: one wave'], ['p176_sg174_stones_3', 'Cragland: one three-peaked mountain'],
           ['p176_sg174_stones_4', 'Cinderheim: one flame'], ['p176_sg174_door', 'The tower door: one round socket, shut and open'],
           ['p176_vt176_grid', 'Road surfaces: three of each (gravel, cobbles, setts), tiled as in the game'], ['p176_rd174_roads_a', 'Road pieces: packed earth'], ['p176_rd174_roads_b', 'Road pieces: a kerbed cobble lane']],
  'p': '**In the game:** the new sigil stones and the door replace the old ones everywhere they show. **Your pick:** the roads by stage today use one gravel, one cobble and one setts surface — choose one of each from the grid (the stage 3, 4 and 5 roads take them). The road pieces (bends, forks, ends, a small square) can lay the old town\'s lanes as painted pieces instead of tiles — say if you want that tried.',
  'ask': 'Which gravel, cobbles and setts? And try the road pieces?', 'ph': 'e.g. gravel 2, cobble 1, setts 3; yes, try the pieces'})

_add('tFix', {'k': 'p176', 'h': 'In (Dec 17): the twelve side-site guardians, two forms each', 'st': 'you', 'since': S176, 'up': 'Dec 17',
  'imgs': [['p176_sg175_1', 'Quillmoth and Sir Hollowhelm'], ['p176_sg175_2', 'Mother Mireshroom and Lunara'], ['p176_sg175_3', 'Gemback and Gnarlroot'],
           ['p176_sg175_4', 'Galewing and the Dusk Herald'], ['p176_sg175_5', 'Pillarbane and Ashmirror'], ['p176_sg175_6', 'Rumblehide and Coilmaw']],
  'p': 'G1\'s guardians are in the game since Dec 16 with their names, health and rewards, but drawn as the elite they replaced. These are their own pictures, a first and a second form each. **Next:** each side site\'s guardian fights as its painted figure, changing to its second form at half health (as the realm bosses do).',
  'ask': 'Are these the guardians you want? Any to paint again?', 'ph': 'e.g. all good; Coilmaw needs more fire'})

_add('tRig', {'k': 'p176', 'h': 'In (Dec 17): Zoldor and Zola as rig parts — side, front, back', 'st': 'you', 'since': S176, 'up': 'Dec 17',
  'imgs': [['p176_rg175_m_side', 'Zoldor, side'], ['p176_rg175_m_front', 'Zoldor, front'], ['p176_rg175_m_back', 'Zoldor, back'], ['p176_rg175_f_side', 'Zola, side'], ['p176_rg175_f_front', 'Zola, front'], ['p176_rg175_f_back', 'Zola, back']],
  'p': 'Your R3: the heroes painted as parts for the smooth rig (head, torso, upper and lower arms and legs, hands, feet — 72 pieces, cut and packed). **Next (R4 and R2):** the rig tool puts them on the bone model, and a compare page sets the rig\'s walk, attack and roll beside the Gemini frames for the same moves.',
  'ask': 'Do the parts look right for the rig?', 'ph': 'e.g. yes; Zola\'s braids should be their own part'})

# the asks answered on Dec 16 and acted on: shown as done
_DONE = {'tFix': ['sides'], 'tF10': ['finds', 'pA', 'pB', 'pC', 'ptmore'], 'tTown': ['i_mill', 'i_roads', 'i_relic', 'i_clock', 'i_yard', 'i_square', 'i_size', 'i_quarters', 'i_rings'],
         'tBuild': ['auditask', 'season', 'yard'], 'tForge': ['f_alt', 'm_alt', 'a_alt'], 'tCrypt': ['opts', 'later'], 'tAnim': ['waves'], 'tRig': ['bones', 'use'],
         'tCuts': ['panels', 'tale'], 'tTitle': ['more'], 'tCombat': ['b8'], 'tIdeas': ['todo'], 'tEnd': ['order'], 'tTech': ['steam']}
for _t, _ks in _DONE.items():
    for _s in _tab(_t)['sec']:
        if _s['k'] in _ks and _s.get('st') == 'you': _s['st'] = 'built'
for _s in _tab('tSites')['sec']:
    if _s['k'].startswith('s_') and _s.get('st') == 'you': _s['st'] = 'built'

# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# Round 176b (Dec 20): the hit numbers (new tab), the difficulty proposal (new tab), the phone fixes (Fixes).
S176B = '2026-12-20T20:00:00Z'
UPDATED = 'Dec 20 · round 176b'
_HN_TABLE = [
 ['**Your hits**', '', '', ''],
 ['A plain hit', 'Any weapon, spell, skill or familiar', 'Damage after armor', 'Warm white number over the foe; bigger for a bigger share of its health'],
 ['Sword chain', 'Space again on the beat after a hit (the rune-ring shines 0.28 s)', '2nd swing ×1.2', 'Gold **CHAIN ×2** with the hits merged into one running total'],
 ['Finisher', 'The 3rd swing on the beat', '×1.6, a wide sweep that knocks back', 'Gold **FINISHER**, the total pops bigger'],
 ['Axe cleave', 'The axe\'s 2nd swing on its slower beat (0.36 s)', 'Full-circle cleave ×1.8', 'Gold **CLEAVE**'],
 ['Perfect block', 'Raise the shield within 0.2 s of a blow landing', 'No damage, the striker staggers 1 s, your next swing is a sure critical ×2', '**PERFECT BLOCK** at the hero (gold), then the next number gold with **CRIT**'],
 ['Roll counter', 'Swing within 0.4 s after a roll ends', '×1.5 and a 0.5 s stun', '**DODGE** as you roll, then **ROLL COUNTER** on the hit'],
 ['Rune-weave', 'Cast within 1 s of a sword finisher', 'The spell +25 %, landing where the finisher went', 'Violet **RUNE-WEAVE**'],
 ['Together!', 'Your familiar strikes the foe you struck (or you strike its foe) within 0.5 s', 'Both hits +20 %', '**TOGETHER** on the pair'],
 ['Follow-up shot', 'A full-draw arrow at a frozen, rooted, stunned or staggered foe', '×1.5 on top of the draw', '**FOLLOW-UP**'],
 ['Bow draw', 'Hold Ctrl: a tap, half a draw, a full draw', '×1 · ×1.5 · a sure critical ×2', '**HALF DRAW** / gold **CRIT**'],
 ['Charged spell', 'Hold X before casting', 'Charged ×1.5 · full charge ×2', '**CRIT** on a full charge'],
 ['Elements (6)', 'Fire > Grass > Earth > Water > Fire; Storm and Shadow against each other', 'Bane ×2 · Weak ×1.5 · Resists ×0.6 · Warded ×0.35 (Wayfarer)', 'The number in the element\'s colour with its painted element mark; **BANE** / **WEAK** — or grey-blue with **RESIST** / **WARDED**'],
 ['Element effects', 'Fire burns, Water slows, Grass roots, Earth staggers, Storm arcs to a second foe, Shadow drains health', 'Timed effects; none permanent', 'The painted status mark on the foe; a Shadow drain shows as a green +number on the hero'],
 ['Spell effects', 'Frost bolt, fireball, chain lightning, flame nova, ice shards, void orb, meteor, thunder step', 'Freeze, burn, shock, chill, hex, knock-down', 'The status mark, once, when it lands'],
 ['Skills', 'War stomp, whirlwind, shield bash, petal step, meteor, smoke bomb', 'Each counts as melee, spell or ranged against a boss\'s bars', 'As any hit; the bar it bites shows (below)'],
 ['Familiars', 'Slots 1–4', '100 / 60 / 40 / 25 % of their damage; a quarter on a Ward', 'Smaller numbers (¾ size), never gold unless **TOGETHER**'],
 ['**A boss\'s bars**', '', '', ''],
 ['Light (Solmyrk)', 'Only Godsbane takes a pip', 'He cannot fall while Light is left', 'A gold sun mark and **−1 LIGHT**'],
 ['Guard', 'Melee leaks 8 %; arrows hit it in full', 'Sovereign gear ×2', 'Iron-grey number with the guard mark; **GUARD BROKEN** when it goes'],
 ['Plate', 'War stomp and heavy blows in full', '', 'Steel number with the plate mark; **PLATE BROKEN**'],
 ['Ward', 'Spells and meteor in full; familiars a quarter; on Ragnarök arrows nothing', 'Muspelheim\'s ward ×0.35', 'Blue number with the ward mark; **IMMUNE** (grey) when nothing gets through'],
 ['Far spell on a boss', 'A spell from beyond 6 tiles', '−40 %, and the boss charges you', '**WARDED** (grey) and the boss\'s own words'],
 ['**What you take**', '', '', ''],
 ['A blow', 'Any monster, boss, trap or fall', 'Armor takes a share (never all); a boss\'s plain hit costs at least 10 % of your health (Wayfarer)', 'Red number over the hero, read from your health itself — nothing is missed; bigger for a bigger share'],
 ['Element damage', 'A monster\'s element against your gear\'s resistances (capped at 50 %, Wayfarer)', '', 'Red number with the element\'s mark, **RESIST** when your gear cut it'],
 ['Burn, slow, freeze on you', 'Fire, water, frost monsters', 'Damage over time / slowed', 'One running red total with **BURN** (not a stream of 3s)'],
 ['Block', 'Hold Shift with a shield', 'The blow is stopped', 'Teal **BLOCK** with the shield mark (a number only if part got through)'],
 ['Dodge', 'A roll\'s moment of safety', 'The blow passes', 'Grey **DODGE**'],
 ['Miss', 'A monster\'s swing that misses', '', 'Small grey **MISS**'],
 ['Familiar ward', 'A familiar\'s shield (one at a time in a boss fight, 8 s apart)', 'Absorbs a blow', 'Blue **ABSORBED 12** (proposed — the ward does not report it yet)'],
 ['**What you gain**', '', '', ''],
 ['Potion, food', 'P, O', 'Health back', 'Green **+30**'],
 ['A familiar\'s heal', 'Healing familiars (halved in boss fights)', '', 'Green **+12 FAMILIAR** with the familiar mark'],
 ['Resting, the springs, the wells', 'The glade, Freya\'s spring, the World Tree isle, a site\'s healing well', '', 'Green running total'],
 ['Health coming back by itself', 'Out of a fight', 'A trickle', 'Merged into one quiet green number (Minimal: hidden)'],
 ['Mana', 'Shift+P, mana trickle', '', 'Blue **+20 MANA** (proposed)']]

THEMES.insert(1, {'id': 'tHit', 's': 'Numbers', 't': 'Hit numbers — what you deal, take and gain', 'b': 'Five ways to show the numbers, filmed in the game; every attack, defense, combo and heal they cover.', 'sec': [
 {'k': 'start', 'h': 'What you asked, and your answers (Dec 20)', 'st': 'built', 'since': S176B, 'up': 'Dec 20',
  'p': 'Your ask: see how many hit points you take from monsters and deal to them — near or above the hero and the monsters, floating up and gone quickly; the blocks, the elements and every other attack and defense shown and why; health gained from familiars and other effects; combos and roll attacks; subtle but obvious. **Your answers:** five styles built in the real game and filmed (below); small painted icons (colour-coded until they are painted); Full by default with a Full / Minimal / Off setting; fast repeat hits merge into one running total.',
  'p2': '**Built:** one system for every number (`27zzzzE-hitnums176.js`, ZHN). Your hits come straight from the hit itself (its element step, crits and combos); what you take and gain is read from your health every frame, so nothing is missed whatever caused it, with the cause taken from the game\'s old floating words (which these take over — not shown twice). Until you pick, the game keeps its old words; on your PC you can play any style with `?hn=1` … `?hn=5` (and `&hnm=min` for Minimal).'},
 {'k': 'research', 'h': 'How other games show it (studied)', 'st': 'built', 'since': S176B, 'head': ['Game', 'How it shows', 'What we take'],
  'rows': [['Warframe', 'White hits; yellow → orange → red for bigger crits; blue for shield damage; grey on an invulnerable foe. Legacy / Enhanced / Off, with size and opacity', 'Gold for crits, a colour of its own for each boss bar, grey for "immune"; a setting'],
           ['Isleward', 'Each number in its attack\'s element colour; a switch to turn them off', 'The element colour on your hits'],
           ['RPG Maker essay "Damage number philosophy"', 'Rising is the simplest; a bounce adds punch; heals, misses and poison should each look different; a miss should feel weightless; show the total of a multi-hit; icons so the meaning survives', 'Different looks per kind; the running total; icons'],
           ['Game-dev discussion on blocked hits', 'Show a 0 or the word "blocked" instead of nothing; red damage, green heal, blue shield, yellow block; colour with icons for colour-blind players', 'The BLOCK word with its mark; colour never alone'],
           ['PC Gamer\'s HUD ranking', 'Plain numbers can turn play into arithmetic; coloured ones are "numeric dopamine"', 'Keep them small and short-lived, and optional'],
           ['World of Warcraft (well known)', 'Scrolling combat text: what you take and gain streams up beside your character; your hits over the target; words for Block, Parry, Absorb, Resist', 'Style 5 (side streams); the words'],
           ['Genshin Impact (well known)', 'Element-coloured numbers; the reaction\'s name in small words above the number', 'Style 4 (word above, mark beside)'],
           ['Souls games (well known)', 'No flying numbers: a running total sits by the foe\'s health bar while you keep hitting', 'Style 3 (the ledger)'],
           ['Terraria / Stardew Valley (well known)', 'Numbers pop out in a little arc and drop', 'Style 2 (arc pop)'],
           ['Classic adventure games (well known)', 'No numbers: flash, knock-back and hearts', 'Off stays a real choice']]},
 {'k': 's1', 'h': '1 · Rune Rise — rises 28 px and fades in ¾ s', 'st': 'you', 'since': S176B, 'vids': [['hn_s1', 'Rune Rise, in a fight (15 s)']],
  'p': 'The classic: each number rises a short way above its target and fades. Your hits warm white, element-coloured on a weakness, gold on crits and combos; what you take red over the hero; heals green. A small word under the number says why (WEAK, BLOCK, BURN, CHAIN ×2). **For:** the most familiar, quiet. **Against:** in a crowd numbers can stack.',
  'ask': 'Rune Rise — keep, change or drop?', 'ph': 'e.g. good, a little smaller'},
 {'k': 's2', 'h': '2 · Arc Pop — springs out sideways and drops', 'st': 'you', 'since': S176B, 'vids': [['hn_s2', 'Arc Pop (15 s)']],
  'p': 'Each number springs out of the target in a little arc, left and right in turn, and falls away, with a bounce on the way in. **For:** punchy, never stacks on one spot. **Against:** busier; the eye follows it away from the fight.',
  'ask': 'Arc Pop?', 'ph': 'e.g. too busy'},
 {'k': 's3', 'h': '3 · Ledger — one running total that stays put', 'st': 'you', 'since': S176B, 'vids': [['hn_s3', 'Ledger (15 s)']],
  'p': 'No flying: a single number sits just above each target and counts up while the hits keep coming, then fades 1.3 s after the last. **For:** the calmest; you see the sum of a combo at a glance. **Against:** single hits feel less lively.',
  'ask': 'Ledger?', 'ph': 'e.g. best for boss fights'},
 {'k': 's4', 'h': '4 · Glyph Tags — the word above, the mark beside', 'st': 'you', 'since': S176B, 'vids': [['hn_s4', 'Glyph Tags (15 s)']],
  'p': 'The reason comes first: a small word above (WEAK, CRIT, BLOCK, FINISHER) and the painted mark beside the number (element, shield, combo), drifting up slowly. **For:** explains the why best — the one that teaches. **Against:** the most to read.',
  'ask': 'Glyph Tags?', 'ph': 'e.g. yes, with the painted icons'},
 {'k': 's5', 'h': '5 · Side Streams — what you take on the left, what you gain on the right', 'st': 'you', 'since': S176B, 'vids': [['hn_s5', 'Side Streams (15 s)']],
  'p': 'Your own numbers never sit on your head: damage you take streams up on your left, heals on your right; your hits stay small over the foes. **For:** nothing ever covers the hero; incoming and healing are easy to tell apart. **Against:** your eyes have two places to look.',
  'ask': 'Side Streams?', 'ph': 'e.g. like it for the hero, Rune Rise for foes'},
 {'k': 'pick', 'h': 'Your pick', 'st': 'you', 'since': S176B,
  'p': 'Pick one (or a mix — e.g. Side Streams for the hero with Rune Rise over foes). Whatever you pick goes into the game for everyone, with **Options › Hit numbers: Full / Minimal / Off** (Minimal = what you take, heals, blocks, crits and combos, and only hits worth a tenth of a foe\'s health).',
  'ask': 'Which style (or mix)?', 'ph': 'e.g. 4 for foes, 5 for the hero'},
 {'k': 'table', 'h': 'Every attack, defense, combo and heal — and how each would show', 'st': 'you', 'since': S176B, 'head': ['What', 'How you do it', 'What it does', 'How it shows'], 'rows': _HN_TABLE,
  'p2': 'The combos and their numbers are from the game\'s code (09t-rhythm, 09s-combat102, 03b-elements, 04g-difficulty, 27zzzu-balance172). Two lines are proposals the game cannot show yet: a familiar ward\'s absorbed amount, and mana gained.',
  'ask': 'Anything shown wrong, or missing?', 'ph': 'e.g. show stagger on the foe too'},
 {'k': 'icons', 'h': 'The 25 small marks to paint (hn176)', 'st': 'run', 'since': S176B,
  'rows': [['Defense', 'block · perfect block · dodge · miss · immune'], ['Hits', 'crit · bane / weak · resist / warded · drain · stagger'], ['Combos', 'chain · finisher · cleave · roll counter · rune-weave · together · follow-up · full draw'],
           ['Heals', 'heal · healed by a familiar · health coming back'], ['Boss bars', 'ward · guard · plate · light']],
  'head': ['Group', 'Marks'], 'p': 'The six element marks (el_fire …) and the status marks (so_ice …) are painted already and used now. These 25 are one sheet, 48 px each, a silhouette that reads at 16 px. Until they come, a coloured glyph stands in.',
  'code': 'cd C:\\Claude\\games\\Zeldara-v4\n.\\tools\\sprites\\paint.ps1 -List hn176'},
 {'k': 'more', 'h': 'More to consider (suggestions)', 'st': 'you', 'since': S176B, 'head': ['#', 'Idea', 'Why'],
  'rows': [['M1', 'A "ghost" piece on the health gauge: the part just lost stays pale for half a second, then drains', 'You see how big a hit was even when you weren\'t looking at the hero'],
           ['M2', 'An arrow at the screen\'s edge when something off-screen hits you', 'Arrows and spells from outside the view'],
           ['M3', 'A soft red edge on the screen below 25 % health, a heartbeat below 10 %', 'The moment to drink or roll'],
           ['M4', 'Colour-blind safety: never colour alone — every kind has its mark and word; a high-contrast option', 'About 1 in 12 men'],
           ['M5', 'Size and opacity in Options (as Warframe does)', 'Phones and big screens'],
           ['M6', 'A combo counter by the hero for chains (×2, ×3, FINISHER) that resets on a miss', 'Teaches the beat'],
           ['M7', 'The Hall of Deeds keeps your biggest hit, longest chain and perfect blocks', 'Glory from the numbers'],
           ['M8', 'Oswin\'s first lesson shows the numbers once, with one line about the colours', 'New players learn the words'],
           ['M9', 'No numbers during cut-scenes, dialogue and the title; at most 24 on screen', 'Clutter and speed'],
           ['M10', 'Gold and XP: keep them as now (their own small line), apart from the combat numbers', 'Two kinds of reward never mix']],
  'ask': 'Which of these do you want?', 'ph': 'e.g. M1, M3, M6, M7'}]})

THEMES.insert(2, {'id': 'tDiff', 's': 'Challenge', 't': 'Difficulty only at the adventure sites (proposal)', 'b': 'Taking the choice out of New Game — what else would have to change first.', 'sec': [
 {'k': 'now', 'h': 'How it works today', 'st': 'built', 'since': S176B, 'head': ['Where', 'What decides the difficulty'],
  'rows': [['New Game', 'You pick Hearthside, Wayfarer, Shieldbearer or Ragnarök (stored as the save\'s difficulty, 0–3)'], ['Pause panel', 'You can change it later'],
           ['Adventure sites', 'The site screen offers all four, starting at "your game\'s", shows what each pays, and records glory per level (round 152)'],
           ['Everywhere else', 'The save\'s difficulty: the open world\'s monsters and camps, the forges, Muspelheim and its escape, Asgard, the islands, the trials, the site rush'],
           ['What it changes', 'Health, damage and speed of bosses and monsters, pack sizes, warnings, armor and element steps, familiars against bosses, world rewards (+15 % / +30 %)']]},
 {'k': 'prop', 'h': 'The proposal', 'st': 'you', 'since': S176B,
  'p': '**Take it out of New Game.** The open world plays at Wayfarer for everyone (its balance); each adventure site keeps its own choice on its site screen, as now. The places that use the save\'s difficulty today but have no site screen get one (the forges, Muspelheim, Asgard, the island castles) — or follow your last pick (A/B below).',
  'rows': [['A', 'Every challenge place gets the site screen\'s choice (forges, Muspelheim, Asgard, islands, trials)', 'Most consistent; one more screen before each'],
           ['B', 'Those places follow the difficulty you last picked at a site', 'No extra screens; less obvious'],
           ['C', 'Keep a "World difficulty" in Options (default Wayfarer) for players who want harder roads', 'Nothing lost for Ragnarök players']],
  'head': ['', 'Option', 'Trade-off'], 'ask': 'A, B or C (or A + C)?', 'ph': 'e.g. A + C'},
 {'k': 'change', 'h': 'What else would have to change', 'st': 'you', 'since': S176B, 'head': ['#', 'What', 'Where in the game'],
  'rows': [['1', 'The New Game box: the four difficulty cards and their line go (and on phones the box gets shorter)', '04d-profiles, 27zl-fit145 (ZDiff\'s cards)'],
           ['2', 'Saves made on Shieldbearer or Ragnarök: keep their level as the world\'s (C), or move them to Wayfarer', 'the save\'s `difficulty`'],
           ['3', 'The pause panel\'s difficulty switch: removed, or becomes "World difficulty"', '24p-pause-panel, 21t-lessons'],
           ['4', 'The site screen\'s "(your game\'s)" mark: becomes "last time here", defaulting to Wayfarer', '27zzr-r152 ZSS152'],
           ['5', 'Places with no site screen (forges, Muspelheim, Asgard, islands, trials, the rush) need A or B', '16-scenes-volcano, 16d-escape, 16e/16g, 13-scene-island, 12b-trial-realm, 16y-site-rush'],
           ['6', 'World rewards: the +15 % / +30 % for the harder levels end in the open world (sites already pay by their pick)', '04g ZDIFF reward'],
           ['7', 'Ragnarök-only rules outside sites (e.g. the old gear caps, arrows on a Ward)', '27zl-fit145, 27zzzu-balance172'],
           ['8', 'Words that mention choosing a difficulty: the New Game note, Oswin, the lessons, the Tome\'s element page', '21u-oswin, 21t-lessons, 26b-tome-elements'],
           ['9', 'The save slot line shows the difficulty; it would show glory only', '04d-profiles (slotLine)'],
           ['10', 'Tests that pick a difficulty at New Game', 'tests (rounds 28, 40, 152, 172)']],
  'ask': 'Anything else you want changed with it?', 'ph': 'e.g. show the level on the site door'}]})

_add('tFix', {'k': 'mob176', 'h': 'Phones: the start loop found and fixed (Dec 20)', 'st': 'you', 'since': S176B, 'up': 'Dec 20',
  'p': 'Your report: on phones players get stuck starting a new game, in a loop, unable to pick their old games or start a new one. **What happened:** a phone runs out of graphics memory loading the game (it fetches all 249 picture pages — about 1.9 GB once unpacked — 0.9 GB of them before you even reach the village). When the graphics are lost, the game saves, reloads, and the title *continues straight back in* — which runs out again, and again: the loop, with the title never staying long enough to choose. (A browser that closes the page for memory does the same from the title.)',
  'rows': [['Lean pictures on phones', 'A phone (or a machine with ≤ 4 GB) fetches only the title\'s pages at the start and every other page the first time something asks for one of its pictures: in a test on an iPhone-size screen, 53 pages (~0.5 GB) instead of 217 (~1.9 GB). Things you haven\'t seen yet may pop in a moment later.'],
           ['The loop broken', 'After a graphics loss the device switches to lean pictures; a second loss within ten minutes no longer continues by itself — the title stays, with a note, and every button works.'],
           ['A load that died', 'If a phone closed the page while a game was loading, the next start goes lean by itself (?lean=0 turns it off).'],
           ['The tap that opened a box', 'A phone sends the tap again as a click 0.3 s later, onto whatever button now lies under your finger (it could press Back): ignored for 0.38 s.'],
           ['Begin / Continue always in view', 'On a short screen the New Game box\'s Begin row stays pinned at the bottom while the rest scrolls.'],
           ['Touch menu', 'The keys added since the touch controls were made: Eat (O), Mana draught (Shift+P), Next ammo (C), Rewind in Asgard (R), Help (H).']],
  'head': ['Fix', 'What it does'],
  'p2': 'Tested in the browser as an iPhone 13 (tests/test_round176m.py, 9 of 9), and the title boxes on an iPhone SE and a Pixel 5. A real phone is the true test: once you push, please try a new game on a phone.',
  'ask': 'Does it start on your phone now?', 'ph': 'e.g. yes on my iPhone'})

# ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# Round 176c (Dec 21): the geese and the fish, the phone fixes, the bone rig from its parts, the fjord-mine and story-glow proposals,
# the lighting tab, the town's notes status.
S176C = '2026-12-21T06:00:00Z'
UPDATED = 'Dec 21 · round 176c'
for _t, _k in [('tFix', 'p176'), ('tTown', 'p176'), ('tRig', 'p176'), ('tRig', 'r175h'), ('tRig', 'bones'), ('tFix', 'mob176')]:
    for _s in _tab(_t)['sec']:
        if _s['k'] == _k: _s['st'] = 'built'

# ── Run: this round's commands ──
_add('tRun', {'k': 'cmd176c', 'h': 'New this round: three paintings and five fish clips (Dec 21)', 'st': 'run', 'since': S176C, 'up': 'Dec 21',
  'p': 'One command per request, as you asked. **Paintings** (r176c): the axeman statue for the Heroes\' Square, the two painted quest arrows, and the five pale pieces that drift through the air (leaf, maple leaf, petal, snowflake, seed). **Clips:** the five ways the title\'s fish jumps (Gemini, from the painted fish — start picture in Title).',
  'code': 'cd C:\\Claude\\games\\Zeldara-v4\n\n# the axeman statue, the quest arrows, the drifting leaves / petals / flakes (3 sheets)\n.\\tools\\sprites\\paint.ps1 -List r176c\n# the hit numbers\' 25 marks (from Dec 20, if not run yet)\n.\\tools\\sprites\\paint.ps1 -List hn176\n# the title\'s fish: five jumps (about $1.40 for the five, an estimate)\n.\\tools\\title\\title_gemini.ps1 -Only title_fish_hop,title_fish_arc,title_fish_twist,title_fish_skip,title_fish_flop',
  'p2': 'Costs are estimates (not financial advice). When they are in, tell me: the clips are cut by tools/title/title176_fish_cut.py and play on the title at once; the paintings go in by the usual intake. The commands from Dec 17 (below) still stand.'})

# ── Title: geese, fish, windmill ──
_add('tTitle', {'k': 'geese176', 'h': 'The geese and cranes from their Gemini clips — each bird on its own, flapping and gliding (Dec 21)', 'st': 'you', 'since': S176C, 'up': 'Dec 21',
  'vids': [['birds176', 'A V of geese, then a line of cranes, close up (the title draws them smaller): each bird flaps and glides on its own']],
  'p': 'Your question: "checking if we got the geese to have gemini videos versus sprites?" — **no, they were still the two painted frames** (wings up, wings down) swapped back and forth, which is the choppiness. The Gemini clips from round 162 were on your PC, unused. **Now:** one clean wingbeat cut from each clip (the goose 34 frames, the crane 37; tools/title/title176_birds.py), and every bird keeps its own state — its own wingbeat speed (a goose 0.95–1.3 s a beat, a crane 1.7–2.4 s) and its own place in the beat; it flaps a while (1.4–3.4 s), slows over its last half beat as its wings come round level, **glides** with the wings held out (0.9–2.6 s) rocking a little and sinking a touch, then picks the beat up gently. Each also drifts up and down on its own, so the V breathes. `?birds=old` shows the old pair beside it.',
  'ask': 'Do the geese look natural now? Faster, slower, more gliding?', 'ph': 'e.g. good; a little more gliding'})
_add('tTitle', {'k': 'fish176', 'h': 'The fish: five ways to jump, as Gemini clips (asked — ▶ Run)', 'st': 'run', 'since': S176C, 'up': 'Dec 21',
  'imgs': [['fish176_key', 'The start picture each clip is made from: the painted fish bursting out of its splash pool, on magenta (taken out after)']],
  'head': ['Jump', 'The words to Gemini'], 'rows': [['1 · hop', 'a quick, low hop to the right, back in nose first'], ['2 · arc', 'high straight up, a crescent at the top, a head-first dive'], ['3 · twist', 'one full twist in the air, its silver side flashing, back in tail first'], ['4 · skip', 'out at a low angle, a skip off the surface, slides under at the pool\'s edge'], ['5 · flop', 'a clumsy leap, a wriggle, a flat belly-flop with a big splash']],
  'p': 'Your ask: "the fish jumping to also be a little video instead of sprites, and 5 different ways for it to jump". The game side is built: a jump every 9 s at one of the four places on the lake, the jumps in a shuffled order (never the same twice running), the whole leap played with its splash where the painted one sat; the painted leap stays until the clips are in.',
  'ask': 'Anything to change in the five jumps before they are made?', 'ph': 'e.g. make 4 a double skip'})
_add('tTitle', {'k': 'mill176', 'h': 'The windmill turns clockwise (Dec 21)', 'st': 'built', 'since': S176C, 'up': 'Dec 21',
  'p': 'Your ask: "the windmill rotating clockwise" — it turned counter-clockwise; flipped (27zzs-r153.js).'})

# ── Fixes: the phone round two ──
_PH = [['"starts with the old starting screen, until you click on new or returning player, and then pops to the new title screen"', 'On a phone the painted title of round 146 is its own file and came after the rest; meanwhile the round-144 backdrop stood in. The title now waits for it (the quiet rune shows), and asks for it at once.'],
 ['"lost its full-screen button" / "the full-screen mode is now a weird book icon"', 'The ⛶ beside ☰ had become a painted icon that read as a quill; it is a plain full-screen mark again (on the title and in the game).'],
 ['"i can\'t go to full-screen mode"', 'An iPhone\'s browser cannot make a page full screen at all. There the button now opens a short card: Share → Add to Home Screen, then open the game from its icon — it fills the screen (the game is now an installable web app: its icon, name, full screen, landscape). Android: the ⋮ menu → Add to Home screen / Install app. Opened that way, the button hides.'],
 ['"old pixel trees instead of painted trees"', 'A phone plays lean (Dec 20): the trees\' pages were not among those it fetched first, so the first stretch of world was drawn with the stand-ins and never again. Now the world\'s own pages come with the start, any other page a stretch asks for is fetched, and the stretches are drawn again when it arrives (tested as an iPhone 13: the trees in, 50 pages held).'],
 ['"i don\'t see the relic hall next to my house" (phone)', 'The same cause: its painting is on a page a phone did not fetch (village164). It comes with the start now. (It also only stands from the village\'s stage 2.)'],
 ['"squished (narrower) image of the hero" in the inventory', 'The hero was held to a narrow column and stretched to the row\'s height; now it keeps its shape (it fits the column instead).'],
 ['"the extra buttons for food and potion … remove these buttons"', 'Gone from the phone (the small column and the ≡ menu): potions and food are used from the pack. Ammo, mount and familiar stay; the flask throw stays in ≡.'],
 ['"if you click on the button right on a button, but miss it, your hero shouldn\'t move"', 'A tap within 36 px of any on-screen button, or inside the block the fight buttons make, is not a walk.'],
 ['"when oswin instructs you on the mobile version … talk about the buttons … glow blue and get larger"', 'On a touch screen every lesson, card and note says the button ("hold the 🛡 shield button", "the ⚔ button", "the ✋ button", "the 🤸 roll button"…) and each button named glows blue and grows by a quarter while the words are up and 4 s after.'],
 ['"the yellow arrow … too small to see and read … a painted image … scale to the screen size"', 'The arrows on the little map are sized by how big the map is shown (on a phone it is shrunk): never under 30 screen px, a fifth bigger on a computer; the paces left sit on a dark plate in a bigger bold figure. Painted arrows asked (r176c) — they take over once in.'],
 ['"when i go to defend the sheep from the wolf, i see no wolf"', 'Not only phones: the world shows a monster only in the realms you have opened, and a monster made by a story moment (the sheep-pen wolves, Asgard\'s foes) had no realm — so it was there but never drawn and never moved. Fixed for every such monster. And a game saved while a sheep-pen wolf was out brings it back when you are near the pen.']]
_add('tFix', {'k': 'mob176c', 'h': 'Phones, round two — your notes of Dec 20, each fixed', 'st': 'you', 'since': S176C, 'up': 'Dec 21',
  'imgs': [['m176c_title', 'An iPhone 13, upright: the title (the rune waits until the painting is in)'], ['m176c_world', 'An iPhone 13, sideways: painted trees, the ⛶ mark beside ☰, no food or potion buttons']],
  'head': ['Your note', 'What was done'], 'rows': _PH,
  'p2': 'Tested as an iPhone 13 in the browser; please try it on your phone once pushed. **To play full screen on an iPhone:** Safari → Share → Add to Home Screen → open Zola & Zoldor from the Home Screen.',
  'ask': 'Better on your phone?', 'ph': 'e.g. full screen works from the Home Screen'})
_add('tFix', {'k': 'home176c', 'h': 'The trophy shelf out of your home (Dec 21)', 'st': 'built', 'since': S176C, 'up': 'Dec 21',
  'p': 'Your note: "since we have the relic hall now, we need to remove the trophy shelf from your home". Gone: the shelf in the hall room, its [Tab] spot and its button. Your Alpha trophies still hang on the hall\'s wall; relics live in the Relic Hall.'})
_add('tFix', {'k': 'air176', 'h': 'Painted leaves and drifting things — the lag check, then the change', 'st': 'run', 'since': S176C, 'up': 'Dec 21',
  'head': ['What drifts', 'Where', 'Drawn today', 'Cost now → painted'],
  'rows': [['Falling leaves', 'towers, castles, groves, the world\'s trees', 'a 10 × 6 ellipse drawn in code, unsmoothed (the pixel look)', 'one texture per emitter → the same one texture'],
           ['Season leaves (autumn)', 'everywhere in autumn', 'a 12 × 8 leaf shape in code', 'same'],
           ['Petals (bloom)', 'everywhere in bloom, flower meadows', 'a 10 × 8 ellipse in code', 'same'],
           ['Snowflakes, thaw seeds', 'winter, the thaw', 'a 6 × 6 soft dot', 'same'],
           ['Fireflies, motes, sparks, embers, smoke', 'summer nights, sites, fires', 'soft round glows', 'unchanged (they are light, not pictures)']],
  'p': 'Your ask: "the falling leaves, and other background particles … should be updated to painted images, but only if it is not going to add any lag. do an analysis first". **The analysis:** every one of them is a particle emitter drawing one tiny texture (15 emitters in the code). A painted piece costs the same: the same emitters, the same number of pieces alive (about 25 leaves on screen in autumn), one texture each (a few KB), no new draw calls. **No lag added.** **The change:** five pale painted pieces asked (r176c: leaf, maple leaf, petal, snowflake, seed) — pale so each place\'s own tint still colours them; once in, they are drawn into the same textures, smoothed. The soft glows (fireflies, motes, sparks) stay — they read as light.',
  'p2': '**Also (your note on the low-resolution pieces):** the painted pieces blown up past 2.2 painted pixels per drawn pixel are left out of the world\'s dressing — the forest clumps (2.2–4.7 ×), the roadside vignettes, two water pieces and the three softest set-pieces (19 pieces of 5,751: 11 forest clumps, 3 vignettes, 2 water pieces, 3 set-pieces; the Great Scar\'s cliff pieces stay). `?lowres=1` shows them again to compare.',
  'ask': 'Any other moving thing that still looks like pixel art?', 'ph': 'e.g. the dust when running'})

# ── Town: every note and where it stands ──
_TS = [['Dec 14', 's1: "this was much better, revert back"', 'built', 'The round-163 town came back (Dec 16).'],
 ['Dec 16', 'back: "extend the walls for the master\'s yards to be inside the walls"', 'built', 'Stage 5: the wall swings out round the Masters\' Yard (g175, picture 4).'],
 ['Dec 16', 'back / i_pier: "1 single image for a long dock … side piers"', 'doing', 'The one-piece pier is painted and in (Harbor tab). Next: the notch and the side piers drawn on it, to review (your Dec 20 note there).'],
 ['Dec 16', 'i_relic: "relic hall gets a label - every building you can enter should have a label"', 'built', 'Every enterable building is labeled (Dec 16).'],
 ['Dec 16', 'i_rings: "keep as is, don\'t force these ringed streets"', 'built', 'Kept as is.'],
 ['Dec 16', 'i_roads: "improve the roads as shown"', 'built', 'Roads improve by stage.'],
 ['Dec 16', 'i_size: "stay the current size"', 'built', 'Kept.'],
 ['Dec 16', 'i_square: the taller market square; the monument in a square of its own', 'built', 'The taller market, and the Heroes\' Square (g175).'],
 ['Dec 16', 'i_houses: "yes, do this" (larger houses)', 'doing', 'Painted (Dec 17); placed from stage 4 next round — the proposal is in p176.'],
 ['Dec 16', 'i_slates: "i don\'t see the differences"', 'you', 'Remade the right way (i_slates, below) — waiting on your look.'],
 ['Dec 20', 'g175 (stage 5): "there shouldn\'t be a triple statue of the swordsman … 2 statues … different … an axeman"', 'built + paint', 'The two side swordsmen are gone; an axeman statue is asked (▶ Run, r176c) and stands beside the monument once painted (with the bloom slate).'],
 ['Dec 20', 'back (stage 3): "turrets should be in front of tree … at 3 o\'clock at the wall edges"', 'next', 'The trees standing just south of the east gate\'s turrets are drawn over them; next round no tree stands in a turret\'s footprint (and the turret draws in front).'],
 ['Dec 20', 'p176 (Heroes\' Square): "2 trees on top of each other"', 'next', 'Next round, with the turrets: no two trees closer than their crowns allow, in the town.'],
 ['Dec 20', 'p176: the meadow, signposts and monument ✓', 'built', 'Kept.']]
_add('tTown', {'k': 'status176c', 'h': 'Every note you left here, and where it stands (Dec 21)', 'st': 'you', 'since': S176C, 'up': 'Dec 21',
  'head': ['When', 'Your note', 'State', 'What was done / is next'], 'rows': _TS,
  'p': 'Your ask: "i have feedback in, but i\'m not sure what has been addressed and not". Every note in this tab, oldest first. **built** = in the game; **doing** = started, a step left; **next** = next round; **you** = waiting on your look.',
  'ask': 'Anything missing from this list?', 'ph': 'e.g. the clock tower note'})

# ── Harbor: the pier note ──
for _s in _tab('tHarb')['sec']:
    if _s['k'] == 'p176': _s['st'] = 'doing'; _s['p2'] = (_s.get('p2', '') + ' ' if _s.get('p2') else '') + '**Your Dec 20 note:** "yes! we now need to show how this would look with the notch, as well as the side piers added" — next round: the pier with the notch drawn in and the side jetties at each stage, as pictures here.'

# ── Rig: from its parts ──
_add('tRig', {'k': 'parts176', 'h': 'The rig built from the painted PARTS — only what should move moves (Dec 21)', 'st': 'you', 'since': S176C, 'up': 'Dec 21',
  'vids': [['rig176_m', 'Zoldor, side: idle, walk, attack, roll, cheer — the rig (left) and its wire figure (right)'], ['rig176_f', 'Zola, side: the same five moves']],
  'p': 'Your note on the bone rig: "we need to break down as the individual component parts, like in the new proposal, as different part of the character are moving then they shouldn\'t". **Now:** the rig is built from the 12 painted parts of the side view (head, torso, both upper and lower arms, both thighs and shins, sword, shield — round 175h), not cut from one painting. Each part\'s own outline gives its axis and its two joints (the sleeve\'s or boot-top\'s opening is the upper one); each limb is turned upright and hung on the bones — hips → torso → neck → head; shoulder → upper arm → elbow → lower arm → hand (sword in the near hand, shield on the far); hip → thigh → knee → shin. The five moves are angles only (tools/rig176/rig_parts.py). A first pass: proportions and joints are set by rule, so some will want tuning.',
  'p2': '**Next:** the front and back views the same way (their parts are in), your notes on the joints here, then R2 — the rig beside the Gemini frames for the same moves, and in the game behind a switch.',
  'ask': 'Is this the right direction? Which joints or proportions look off?', 'ph': 'e.g. the head a little smaller; the shield higher'})

# ── NEW TAB: the fjord mine (proposal) ──
_MINE_SITES = [['Gildenmark', 'Thornwood Isle (castle; Swift Aldo — Sprint)', 'Greyhollow Fjord', 'the Gilded Adit', 'Sea-silver → **Gildsilver**', 'Sprint moves to the Bergmaster'],
 ['Fernheim', 'Tangle Isle (castle; Blink)', 'Mistfall Fjord', 'the Drowned Shaft', 'Bog-iron → **Tide-iron**', 'Blink moves to the Bergmaster'],
 ['Cragland', 'Anvil Isle (castle; the Forge Thane\'s dwarven hold — War Stomp)', 'Ironwall Fjord', 'the Deep Hold (the dwarven hold becomes a mine)', 'Rime-steel stays', 'War Stomp moves to the Bergmaster'],
 ['Cinderheim', 'Obsidian Isle (castle; Phantom)', 'Ashmouth Fjord', 'the Ember Drift', 'Fire-bronze stays', 'Phantom moves to the Bergmaster']]
_MINE_FLOW = [['1', 'The rumor', 'Coral the island trader can no longer sell the trays\' metal: "beach silver" was the last of the old stock. She tells you the metal came from the fjord mines "before the walls" — and that the Bergmasters who ran them were taken.', 'Coral (her stall) and Mira (who cannot make a tray without it)'],
 ['2', 'Who knows where', 'Hallvard keeps the old mining charts in the Town Ledger (the four fjords and their mines); Garrick the smith remembers the Bergmasters\' marks on old ingots; Elder Runa sings the song of the "mountain-hearts" that tells which fjord holds which ore.', 'the Town Hall (Hallvard), the forge (Garrick), the Green (Runa)'],
 ['3', 'The fjord', 'One of each realm\'s four harbors now sails up a fjord instead of out to an isle: a narrow strip of flat land at the water\'s edge, a jetty, two or three turf-roofed huts, a cold forge, the mountain wall rising straight up, a waterfall, and the mine\'s mouth high on the slope reached by a switchback track and an ore lift.', 'the harbor (as today)'],
 ['4', 'The mine (adventure site)', 'Three floors down into the mountain: the adit (tracks, carts, timbering), the galleries (ore veins, flooded drifts, fire-set faces), the deep hall where the Bergmaster is held by the mine\'s warden. Puzzles of the craft: cart switches, the water wheel and pumps, fire-setting a face (fire, then water), a lift counterweight.', 'the mine (built on the site engine, like the castles)'],
 ['5', 'Freeing the Bergmaster', 'Beat the warden; the Bergmaster (a named master per realm) is free. He or she teaches the castle\'s old skill and lights the mine again: the lamps, the bellows, the lift.', 'the deep hall'],
 ['6', 'Mining the ore', 'The Bergmaster opens the vein: you mine it with them (a short timed task: they set the fire, you quench and strike — the rhythm of your sword combo), three loads of ore. Later visits: a load a day, more with the forge\'s pick.', 'the mine, the vein room'],
 ['7', 'Bringing it back', 'The ore goes down the lift to the jetty, onto the realm\'s longboat, and home: the Bergmaster sails with you to the village (the first time) and stays.', 'the fjord jetty → the village harbor'],
 ['8', 'The Smeltery (a new building)', 'Built by the river at the edge of town (a water wheel works its bellows, as at Røros): the Bergmaster runs it. Ore + charcoal (from the charcoal burner\'s stack — wood from Bram) → the realm\'s metal ingot. Smelting: keep the bellows in the furnace\'s glow band (a short rhythm task) — a better smelt, a purer ingot.', 'the Smeltery (new), its yard and wheel'],
 ['9', 'The tray', 'Mira forges the hearth tray from the ingot and the soul gem, as now — her workshop unchanged, the metal\'s source new.', 'Mira\'s workshop'],
 ['10', 'The Heartglass and the Lodestar', 'Unchanged: Sólveig\'s lattice + the tray + the forge\'s hearth = the realm\'s Heartglass; four of them and the Sovereign staff make the Lodestar.', 'the forges, Muspelheim']]
THEMES.insert(3, {'id': 'tMine', 's': 'Mine', 't': 'The fjord mines and the Bergmasters (proposal)', 'b': 'The trays\' metal from a mine on a fjord\'s mountainside instead of an island trader — the story, the site, the smelter.', 'sec': [
 {'k': 'ask', 'h': 'What you asked (Dec 21)', 'st': 'built', 'since': S176C,
  'p': '"the harbors bringing you to island are now instead sometimes bringing you to a little patch of land at the edge of a fjord and mountains … look into scandinavian geography, especially norway, to better understand why … rekindle a mine that is built on the mountain-side … where you get the special metals that allow you to forge the glasshearts … liberating a master miner (come up with a better name) … replace one of the adventure sites currently on the island … whom would initially tell you about the old master miners … how they help you mine the ore … bring back this ore … to a smelter in town … how you smelt and then forge the trays".'},
 {'k': 'why', 'h': 'Why a fjord (what Norway teaches)', 'st': 'built', 'since': S176C,
  'rows': [['How fjords were made', 'Ice ages again and again deepened the same valleys into U-shapes; when the ice went, the sea flooded them. Norway has more than a thousand named fjords; the Hardangerfjord runs 179 km inland and is over 800 m deep, with a shallow mouth and the deep basins inland.'],
           ['Walls straight up', 'Hard old bedrock lets the walls stand high and steep — the mountains rise straight out of the water.'],
           ['Flat land is scarce', 'Only small patches at the water\'s edge — a delta where a river comes down, a shelf below a waterfall — hold a farm or a hamlet; everything else is cliff. So people, goods and ore travelled by boat.'],
           ['Mines in the mountain', 'Norway\'s great mines were cut into mountains: Kongsberg\'s silver (1623–1958) reached 1,070 m down; Røros\'s copper (1644–1977) worked more than 40 mines.'],
           ['How they mined', 'For its first hundred years Røros broke rock by **fire-setting**: huge wood fires against the face until it cracked, then crowbars; later hand-drilled holes and gunpowder. Water was the constant enemy — carried out, then horse buckets, then water wheels.'],
           ['How ore travelled', 'In sacks, trestles, wheelbarrows, then carts and shaft lifts; sorted near the mine and again by the smelter. In winter it went by horse-drawn sledges over frozen rivers and lakes.'],
           ['Smelting', 'The smelting houses stood by a river that did not freeze, its water driving the bellows. They ate whole forests of charcoal — Røros\'s hills were bare within a few years, and smaller smelters were built nearer the fuel.'],
           ['The master of a mine', 'German mining law named the mine\'s manager and judge the **Bergmeister**; Sweden\'s Bergmästare is known from 1347. The Norwegian is **bergmester** — the "mountain-master".']],
  'head': ['', ''],
  'p2': 'Sources: Live Science on why Norway has so many fjords; NASA Earth Observatory (Hardangerfjord); the Røros World Heritage pages on the mines, the smelters and the winter road; Wikipedia on the Kongsberg Silver Mines and the Bergmeister. (One page, on the Norwegian bergmester, would not load; the name comes from the German and Swedish titles it shares.)'},
 {'k': 'names', 'h': 'A better name than "master miner"', 'st': 'you', 'since': S176C,
  'rows': [['**Bergmaster** (my pick)', 'From bergmester, "mountain-master" — the real title; easy to say; fits Runeheim\'s names'], ['Deepwright', 'Like the Glasswright — a maker of the deep'], ['Lodewarden', 'Keeper of the lode (and of the Lodestar\'s metal)'], ['Orecaller', 'They hear the ore in the rock'], ['Hollowkeeper', 'Keeper of the mountain\'s hollows']],
  'head': ['Name', 'Why'], 'p': 'One Bergmaster per realm, each with a name of their own (e.g. **Ulla Stonehand** of Greyhollow, **Torvald Deepfell** of Ironwall — names to pick later).', 'ask': 'Which name?', 'ph': 'e.g. Bergmaster'},
 {'k': 'which', 'h': 'Which island site the fjord replaces (one per realm)', 'st': 'you', 'since': S176C,
  'head': ['Realm', 'Replaced (today)', 'The fjord', 'The mine', 'Its metal', 'The castle\'s skill'], 'rows': _MINE_SITES,
  'p': '**My recommendation: one castle isle per realm becomes the fjord.** A castle isle is already "a warden holds a captive teacher" — the mine is the same shape (the warden holds the Bergmaster), so the story and the reward carry over: the Bergmaster teaches the castle\'s skill, and you keep all 12 skills. The familiar isles stay (they give the realm\'s familiar and opened the Glimmerhall). Anvil Isle\'s dwarven hold under the Forge Thane is already half a mine.',
  'p2': '**Other ways:** (B) the familiar isle becomes the fjord and the familiar\'s adventure moves into the mine (fewer sites, a bigger one); (C) only ONE fjord in the whole game, the deepest mine, four galleries — one per realm\'s metal (one new site instead of four; less travel; the realms\' metals all in one place). **The metals:** keep the four names, or rename the two that no longer fit a mountain (Sea-silver → Gildsilver, Bog-iron → Tide-iron).',
  'ask': 'Castle isles (A), the familiar isle (B), or one great mine (C)? And the metal names?', 'ph': 'e.g. A; keep the old names'},
 {'k': 'flow', 'h': 'The whole chain, step by step', 'st': 'you', 'since': S176C, 'head': ['#', 'Step', 'What happens', 'Where'], 'rows': _MINE_FLOW,
  'ask': 'Anything to change in the chain?', 'ph': 'e.g. Garrick should smelt, not the Bergmaster'},
 {'k': 'mech', 'h': 'The mechanics we would need (and what already exists)', 'st': 'you', 'since': S176C,
  'head': ['Part', 'What it needs', 'Have already'],
  'rows': [['The fjord landing', 'A new harbor map type: a strip of shore at the foot of a cliff wall; the jetty, huts, the mine track and lift', 'the harbor sites, the docks by stage, the longboats'],
           ['The mine (site)', '3 floors on the site engine: tracks and carts (ride a cart along a rail as a short chase), the water wheel and pumps (flooded drifts drain when you turn it), fire-set faces (fire then water cracks a wall: the element system), a lift with a counterweight (a sequence puzzle)', 'the site engine, mine galleries (Sunken Courtyard has them), sequence puzzles (winches), elements, the castle wardens and teachers'],
           ['The warden', 'One per mine: the castle\'s warden reworked (the Forge Thane fits Ironwall as is)', 'the 12 castle wardens and their kits'],
           ['The Bergmaster', 'An NPC per realm: freed, follows you to the jetty, lives at the Smeltery; a line set (Oswin\'s voice style)', 'the castle teachers, the villagers\' lines'],
           ['Mining the ore', 'A short timed task at the vein: they set the fire, you strike on the beat (the sword rhythm), three loads', 'the combo beat, the digging (G)'],
           ['The ore and the ingot', 'Items: ore per realm, charcoal, the four ingots (the trays\' metals become ingots)', 'the four metals as items, Coral\'s stall'],
           ['The Smeltery', 'A new village building by the river: a water wheel, a furnace, bellows; the smelt (keep the bellows in the glow band); stage-gated like the other buildings', 'the village plan, buildings by stage, Hallvard\'s projects (a "rebuild the smeltery" slate could fund it)'],
           ['Coral', 'Stops selling the metals; sells charcoal and mine gear (a better pick, a lamp)', 'her stall'],
           ['The journal and the Saga', 'The Saga\'s "realm\'s heart" step gains: free the Bergmaster → ore → smelt → tray', 'the journal, the path line'],
           ['Paintings', 'The fjord backdrop and shore pieces (2 sheets), mine tiles and props (2–3 sheets), carts, lift, wheel (1), the Smeltery by stage (1), four Bergmasters (2), ore and ingot icons (1)', '—'],
           ['Old saves', 'A save that already has a metal or a tray keeps it; a castle won on a replaced isle counts as that Bergmaster freed', '—']]},
 {'k': 'plan', 'h': 'A build order (if you pick it)', 'st': 'later', 'since': S176C,
  'rows': [['1', 'The names and the chain decided (this tab); the paintings asked'], ['2', 'The Smeltery in the village; the ore, charcoal and ingots; Coral\'s change; the Saga step'], ['3', 'The first fjord (Gildenmark) and its mine, with the Bergmaster'], ['4', 'The other three fjords and mines'], ['5', 'The castle isles they replace taken out; old saves moved over']], 'head': ['Round', 'What']}]})

# ── NEW TAB: story glow (proposal + prototype) ──
_GLOW_WHEN = [['The start', 'The Adventurers\' Guild', 'until Oswin\'s first words', '"Master Oswin waits within. Your first quest begins at his table."'],
 ['The first errands', 'The armory (the shield lesson), the tavern (Nell\'s net), the jeweler (the purse)', 'while that errand points there', 'one line each'],
 ['Your twin', 'The library', 'when your twin has the Tome / Saga for you', '"Your twin has found something in the old books."'],
 ['The first cleared site', 'The Hall of Deeds', 'until you have seen the tapestry', '"They have woven your first quest into the tapestry."'],
 ['The first relic', 'The Relic Hall', 'until you have placed it', '"A new case stands empty, waiting."'],
 ['The first soulglass', 'The Glimmerhall', 'when Sólveig can fuse a lattice', '"Sólveig is singing to the glass. She has asked for you."'],
 ['The first castle', 'Mira\'s workshop', 'when it opens, and when a tray can be made', '"Sparks at the window. Mira has a tray to show you."'],
 ['The forges rise', 'The Glimmerhall', 'the Glasswrights\' Tale', '"Sólveig sends word — come to the Glimmerhall door."'],
 ['Hallvard\'s board', 'The Town Hall', 'a new season\'s slate offered', '"A new slate of projects hangs on Hallvard\'s board."'],
 ['Gear gates', 'The blacksmith', 'a new forge line opens', '"Garrick has the iron hot. Something is ready for you."'],
 ['The staff', 'The apothecary', 'the Sovereign staff can be bought', '"The staff of the Sovereign is on the counter."'],
 ['The mines (if picked)', 'The Smeltery', 'ore waiting to be smelted', '"The furnace is cold, and the ore is waiting."'],
 ['People', 'Any NPC with something that matters to say', 'until they have said it', 'a soft gold halo round them and a gold "?" over the head']]
THEMES.insert(4, {'id': 'tGlow', 's': 'Glow', 't': 'Story glow — where to go next (proposal, with a prototype)', 'b': 'A building with a story step waiting glows gold, with a short note when you point at it; people with something to say get a halo and a "?".', 'sec': [
 {'k': 'ask', 'h': 'What you asked (Dec 21)', 'st': 'built', 'since': S176C,
  'p': '"entire buildings likely need to have a yellow glow when they have a critical story element needed, with a brief thematic notification when you hover on them, when you need to go there for the first time, or they have a key part of the story that needs to progress through them … start this with the guild hall and owsin at the very beginning … propose what they would look like as well as all the times in the game where we could use this" — and: "if NPCs have something critical to say to you, let\'s also have a light yellow halo around them, as well as the yellow question mark above".'},
 {'k': 'looks', 'h': 'Three looks, filmed in the game (the guild at the start)', 'st': 'you', 'since': S176C,
  'vids': [['sglow_A', 'A · the halo: a soft gold halo round the building\'s own outline and a faint gold wash, breathing every 2.4 s'], ['sglow_B', 'B · A + gold motes rising off the roof and a small gold saga-mark bobbing over the ridge'], ['sglow_C', 'C · A + a soft pillar of light from the roof, seen from across the village']],
  'p': 'In each: the hero stands off, then the mouse points at the guild — the note fades in over it (on a phone it shows when you come within 5 tiles); then the hero walks closer. The note is the place\'s name and one line in the story\'s voice, never an order. It goes out the moment the step is done. Built as a switch (`?sglow=A|B|C`), off until you pick.',
  'ask': 'A, B or C?', 'ph': 'e.g. B, the motes a little slower'},
 {'k': 'npc', 'h': 'People: the halo and the "?"', 'st': 'you', 'since': S176C,
  'p': 'An NPC with something that matters to say gets a soft gold pool and rim round the figure and a bobbing gold "?" over the head, until they have said it. In the prototype: Master Oswin at the start (seen in the films when he stands by the guild). The same rule would mark Runa at the Runestone, your twin at the library, Sólveig, Mira, Hallvard, the Bergmasters.',
  'ask': 'Right for people? Gold "?" or another mark?', 'ph': 'e.g. yes; "!" for a new quest, "?" to return'},
 {'k': 'when', 'h': 'Every moment it would be used', 'st': 'you', 'since': S176C, 'head': ['When', 'What glows', 'Until', 'The note'], 'rows': _GLOW_WHEN,
  'p2': '**Rules:** at most two buildings glow at once (the Saga\'s next one first); a glow never shows inside a fight; the little map\'s arrow and the glow agree; Display → Lighting Low keeps the glow but drops the motes and pillar.',
  'ask': 'Any moment to add or drop?', 'ph': 'e.g. drop the blacksmith'}]})

# ── NEW TAB: lighting — what is in, what is left ──
THEMES.insert(5, {'id': 'tLight', 's': 'Light', 't': 'Lighting — what is in, and what is still to do', 'b': 'The latest lighting to look at again, and every piece of the lighting plan still open.', 'sec': [
 {'k': 'look', 'h': 'In the game — the latest lighting to assess', 'st': 'you', 'since': S176C,
  'vids': [['l_village', 'The village at night (round 157 quick fixes: moonlight, lit windows, warm door pools)'], ['l_village2', 'The village at night, take 2 (no braziers, lamp posts)'], ['l_braziers', 'Sites: braziers, wall faces and shadows (the light plan on)'], ['l_dungeon', 'A site away from its entrance (the eye adapting)'], ['l_cragland', 'Cragland at night: the aurora'], ['l_watch', 'The night watchman with his lantern']],
  'rows': [['Moonlight', 'night veil ≤ 46 % and moon-blue; your circle 260 px', 'r157'], ['Aurora', 'two drifting curtains at night, strongest in Cragland; Cinderheim an ember sky', 'r157'], ['Windows at night', 'every painted building\'s windows found from its painting, glowing; a pool at each door', 'r157'], ['Underground', 'real lights for every source, walls with height, the shadow map; ambient raised; your light ≥ 320 px', 'r156–157'], ['Eye adaptation', 'each floor eased toward a set brightness every 3 s', 'r157'], ['Display tab', 'Brightness 70–150 %; Lighting Auto / High / Low', 'r157'], ['Village lamps', 'a lantern post every few houses, lamps by district, calm (no fast flicker)', 'r160–161'], ['The watchman', 'walks the lanes at night, calls the hours, his lantern lights the ground', 'r161'], ['The lighthouse', 'its beam sweeping once every 14 s; river posts', 'r160'], ['The Green\'s glows, the title\'s runes', 'soft breathing rune light', 'r159–160']],
  'head': ['What', 'How', 'Since'], 'ask': 'How does the lighting look to you now? (best judged on your laptop, at night in the village and deep in a site)', 'ph': 'e.g. sites still too dark at the far end'},
 {'k': 'todo', 'h': 'Still to do (the plan B rounds you picked, and what came after)', 'st': 'you', 'since': S176C, 'head': ['#', 'Item', 'Needs', 'State'],
  'rows': [['1', 'The brazier slits puzzle (light patterns; douse a wrong brazier with water)', 'painted (r160) — to build into the new site floors', 'to build'],
           ['2', 'The Lampwight (steals your light 8–12 s)', 'painted (r160)', 'to build'],
           ['3', 'The shades in the shade-trap sites (shrink from light)', 'painted (r159)', 'to build'],
           ['4', 'Interiors lit by their own fires (≤ 8 lights a room), dimmer bluer windows at night', 'no paint', 'planned r159 — check'],
           ['5', 'The Hall of Deeds: braziers lighting in a ring as you enter; earned roundels glowing', 'no paint', 'to build'],
           ['6', 'Night on Phaser 4: the veil replaced by ambient light, a moonlit grade, real lights culled to the nearest 12', 'no paint', 'to build'],
           ['7', 'Realm nights: Fernheim\'s wisps and glow-moss, Cinderheim\'s ember sky, Asgard\'s starlight', 'optional glow props', 'partly (aurora, ember wash)'],
           ['8', 'Boss light: telegraph glow before big attacks; intros (braziers dying, the eyes); Solmyrk\'s radiant and black phases', 'no paint', 'to build'],
           ['9', 'Islands and the five volcano games lit', 'no paint', 'to build'],
           ['10', 'Familiars carrying a light; lantern upgrades from the forge (300 → 420 px)', 'no paint', 'picked — to build'],
           ['11', 'Moon nights (fewer lanterns on bright-moon nights)', 'no paint', 'to build'],
           ['12', 'Flames: an 8-frame sheet each for fire, soulfire, frost-fire', '3 sheets', 'optional'],
           ['13', 'Storms with lightning (≤ 3 flashes a second)', 'no paint', 'later'],
           ['14', 'Comprehensive only: ~12 key rooms repainted unlit; the heroes carrying a lantern', '~16 sheets', 'later'],
           ['15', 'Your laptop benchmark (?bench=1) with the current build', 'you', 'waiting']],
  'ask': 'Which of these next?', 'ph': 'e.g. 1, 5 and 8'}]})

_LAB_DONE_TABS = ['tForge', 'tCombat', 'tIdeas']      # nothing open in them: to the drop-down (Kris: "if nothing is needed from other tabs, these can be archived")

# ── round 176c (b): every drifting kind, painted (Kris: "let's plan to do this for other features like this … embers in ashlands … update all similar art") ──
for _s in _tab('tRun')['sec']:
    if _s['k'] == 'cmd176c': _s['p'] = _s['p'].replace('and the five pale pieces that drift through the air (leaf, maple leaf, petal, snowflake, seed)', 'and every drifting piece — the leaves, petals, flakes and seeds, and the ten kinds that drift through the realms (ember, ash, sparkle, spore, dust, wind curl, mist, steam, bubble, droplet)')
_AIR = [['Embers', 'Cinderheim (8 zones), 3 isles; lava edges; 4 sites, 3 castles, 5 boss arenas, the Ember-Forge tower; fires and braziers; the feast hall\'s coals', 'an 8 px soft dot, orange', 'pz_ember — a glowing coal fleck'],
 ['Ash', 'Cinderheim (4 zones), 4 isles, 1 castle', 'the dot, grey, falling', 'pz_ash — a curled ash flake'],
 ['Snow', 'Cragland\'s snowfields, 1 isle, 1 site, 1 castle, the Frost Spire; winter', 'the dot, white / a soft dot', 'px_flake — a snowflake'],
 ['Motes and sparkles', 'Gildenmark (7 zones), Fernheim (4), Cragland (4), 3 isles, the village; 12 sites, 5 castles, 11 boss arenas, 11 mage towers, the trials; glitter on crystal and ice', 'the dot, tinted', 'pz_sparkle — a four-pointed sparkle'],
 ['Spores', '1 castle, 3 boss arenas, 6 mage towers (the Witch\'s, the Alchemist\'s, the Fungal Grotto…)', 'the dot, green / violet', 'pz_spore — a fuzzy spore'],
 ['Petals and leaves', 'Gildenmark\'s meadows, Cragland\'s shepherds, 2 isles; 2 sites, 1 castle; the seasons', 'a 10 × 6 ellipse', 'px_petal, px_leaf, px_leaf2 (asked with the first sheet)'],
 ['Dust', 'Cragland (3 zones)', 'the dot, tan', 'pz_dust — a few fine grains'],
 ['Wind', 'Cragland\'s ridges, 2 isles', 'the dot, stretched by speed', 'pz_wind — a curling streak'],
 ['Mist and fog', 'Fernheim (4 zones), Cinderheim (2), 3 isles; fog and mist at the world\'s edges', 'the dot ×4–7 / the 128 px glow', 'pz_mist — a feathered puff'],
 ['Steam and chimney smoke', 'vents; every chimney', 'the 128 px glow', 'pz_steam — a billowing puff'],
 ['Spray and bubbles', 'falls and rapids; the Tidal Aquarium', 'the dot', 'pz_droplet, pz_bubble'],
 ['Fireflies', 'Gildenmark, Fernheim, 3 isles; summer nights', 'a glow', 'stay a glow — they are light']]
_add('tFix', {'k': 'airall176', 'h': 'Every drifting thing, kind by kind — painted, the same cost (Dec 21)', 'st': 'run', 'since': S176C, 'up': 'Dec 21',
  'head': ['Kind', 'Where it drifts', 'Drawn today', 'Painted as'], 'rows': _AIR,
  'p': 'Your ask: "let\'s plan to do this for other features like this. i believe we have embers in ashlands and others for other areas. let\'s plan to update all similar art". **The audit:** nine kinds drift through the realms (40+ zones and 17 isles), and about 75 more emitters run in the sites, castles, boss arenas, mage towers and trials, plus the world\'s edges (spray at falls, glitter on crystal, fog, steam from vents, embers off lava), the fires\' sparks and the chimneys\' smoke — nearly all an 8 px soft dot or a 128 px glow, tinted. **The cost:** each emitter draws one texture, so a painted piece costs the same: no new draw calls, the same number of pieces alive. No lag.',
  'p2': '**Built:** every emitter now asks for its kind\'s piece (`27zzzzK-pz176.js`, ZPZ): the realms\' kinds by name, the sites\' by their colour and drift (warm and rising fast → ember, grey falling → ash, white falling → snow, green or violet rising → spore, tan drifting → dust, the rest sparkles). Until the paintings are in, everything looks as now; once in, the painted pieces appear by themselves (a little larger than the dots, smoothed). `?pz=0` shows the old ones to compare. **Asked:** ten pale pieces (sheet sc_fx176_kinds, in the same ▶ Run command as the leaves). **Later, on the title:** the volcano\'s embers and the World Tree\'s falling teal leaves are drawn on the title\'s own canvas — they take the same pieces next.',
  'ask': 'Any kind missing, or one you would rather keep as a glow?', 'ph': 'e.g. keep the motes as glows'})

# ── round 176c (c): what came in on Dec 21, and what is still pending ──
_PEND = [['Paintings r176c', '.\\tools\\sprites\\paint.ps1 -List r176c', '1 of 4 in (the axeman ✓, taken in). Two failed on their sheet size (1536 × 384 is wider than 3 : 1; 1024 × 512 is under the smallest size) — both sheets are now 1536 × 1024 / 1024 × 1024. The fourth sheet (the ten drifting kinds) is new.', 'run it again'],
 ['Paintings hn176 (hit-number marks)', '.\\tools\\sprites\\paint.ps1 -List hn176', 'in ✓ — taken in (25 marks, Numbers tab)', 'done'],
 ['The animated heroes, wave H', '.\\tools\\anim\\anim_run.ps1 -Wave H', '45 of 126 clips: Zoldor 45 of 63, Zola 0 of 63 — the run stopped part way (no error was written)', 'run it again (it skips the 45)'],
 ['Clips of the three repainted panels', '.\\tools\\video\\clips.ps1 -Only pn_saga_basket,pn_saga_raised,pn_saga_eyes', 'not in sprites\\video_incoming', 'run it'],
 ['The title\'s fish', '.\\tools\\title\\title_gemini.ps1 -Only title_fish_hop,…', 'not in sprites\\frames_pilot\\out\\title', 'run it'],
 ['The opening by the Gemini API', '.\\tools\\video\\omni_flow.ps1 -Scene 01_opening_both', 'in ✓ — 55 s, all ten shots joined (Cuts tab)', 'look in Cuts'],
 ['The opening in Flow (the website)', 'python tools\\video\\flow.py --scene opening (folders) + Flow by hand', 'shots 1–2 made in Flow; 3–10 not yet. "Not joined" only means the Flow side is not complete — the API version needs nothing from it', 'make 3–10 in Flow, or drop the Flow side'],
 ['Desktop build', 'npm install / sync / dev', '—', 'when you like']]
_add('tRun', {'k': 'pend176c', 'h': 'What came in (Dec 21) and what is still pending', 'st': 'run', 'since': S176C, 'up': 'Dec 21',
  'head': ['Request', 'Command', 'State', 'Next'], 'rows': _PEND, 'imgs': [['r176c_in', 'In and taken in: the axeman statue and the 25 hit-number marks']],
  'code': 'cd C:\\Claude\\games\\Zeldara-v4\n.\\tools\\sprites\\paint.ps1 -List r176c\n.\\tools\\anim\\anim_run.ps1 -Wave H\n.\\tools\\video\\clips.ps1 -Only pn_saga_basket,pn_saga_raised,pn_saga_eyes\n.\\tools\\title\\title_gemini.ps1 -Only title_fish_hop,title_fish_arc,title_fish_twist,title_fish_skip,title_fish_flop'}, 0)
_add('tCuts', {'k': 'api176c', 'h': 'The opening, made by the Gemini API — all ten shots joined (Dec 21)', 'st': 'you', 'since': S176C, 'up': 'Dec 21',
  'vids': [['opening_api176', 'The opening (55 s), the Gemini API version, shot for shot from the Flow prompts (with the new Runa)']],
  'p': 'From `.\\tools\\video\\omni_flow.ps1 -Scene 01_opening_both`. The note it printed ("The Flow version is not joined: 3 … 10 have no Flow clip") is about the other version: the Flow website clips, made by hand, exist for shots 1–2 only. The API version above is complete on its own. When Flow 3–10 are made, the two play side by side here.',
  'ask': 'Is this opening good enough to use, or should we finish the Flow version to compare?', 'ph': 'e.g. use the API one; redo shot 4'})
for _s in _tab('tHit')['sec']:
    if _s['k'] == 'icons': _s['st'] = 'built'; _s['imgs'] = [['r176c_in', 'In: the 25 marks (right), taken in as hn176']]; _s['p2'] = '**In (Dec 21):** painted and taken in; the numbers use them as soon as you pick a style.'
for _s in _tab('tTown')['sec']:
    if _s['k'] == 'status176c':
        for r in _s['rows']:
            if r[1].startswith('g175 (stage 5)'): r[2] = 'built'; r[3] = 'The two side swordsmen are gone; the axeman is painted (Dec 21) and stands beside the monument once the bloom slate is funded.'

# ── round 176c (d): the paintings in; the Gemini credits ran out ──
_PEND2 = [['Paintings r176c (4 sheets)', 'in ✓ — all taken in: the axeman, the two quest arrows, the leaves / petal / flake / seed, and the ten drifting kinds. They show in the game now (no code change needed).', 'done'],
 ['Paintings hn176', 'in ✓ (Numbers tab)', 'done'],
 ['The animated heroes, wave H', 'still 45 of 126. The log says why: Google stopped every request — first "temporarily rate-limited … monthly spending cap" (Dec 20), then since Dec 21 "Your prepayment credits are depleted"', 'add credit in AI Studio (aistudio.google.com → your project → billing), then run it again'],
 ['Clips of the three repainted panels', 'not made — the same empty credits', 'after the credit: run it'],
 ['The title\'s fish', 'not made — the command was cut off after -Only (the list of five has to be on the same line); it would also stop on the credits now', 'after the credit: run the one-line command below'],
 ['The opening by the Gemini API', 'in ✓ (made before the credits ran out; Cuts tab)', 'look in Cuts'],
 ['The opening in Flow (by hand)', 'shots 3–10 not made', 'your call: make them in Flow, or drop the Flow side']]
_add('tRun', {'k': 'pend176d', 'h': 'Checked (Dec 21): what came in, what is still out — and why', 'st': 'run', 'since': S176C, 'up': 'Dec 21',
  'head': ['Request', 'State', 'Next'], 'rows': _PEND2, 'imgs': [['r176c_air', 'In: the leaves, petal, flake and seed; the ten drifting kinds; the two quest arrows']],
  'code': 'cd C:\\Claude\\games\\Zeldara-v4\n# after adding credit to the Gemini project in AI Studio:\n.\\tools\\anim\\anim_run.ps1 -Wave H\n.\\tools\\video\\clips.ps1 -Only pn_saga_basket,pn_saga_raised,pn_saga_eyes\n.\\tools\\title\\title_gemini.ps1 -Only title_fish_hop,title_fish_arc,title_fish_twist,title_fish_skip,title_fish_flop',
  'p2': 'Costs (estimates, not financial advice): the 81 hero clips left about $23, the three panel clips about $1, the five fish about $1.40.'}, 0)
for _s in _tab('tRun')['sec']:
    if _s['k'] == 'pend176c': _s['st'] = 'built'
for _s in _tab('tFix')['sec']:
    if _s['k'] == 'airall176': _s['imgs'] = [['r176c_air', 'In (Dec 21): the painted pieces — in the game now']]; _s['st'] = 'you'; _s['ask'] = 'They are in the game now (?pz=0 shows the old dots). Any kind that looks wrong?'
    if _s['k'] == 'air176': _s['st'] = 'built'

# ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# Round 177 (Dec 21): the fjord mines — the tasks to choose, the cut-scene, the paintings asked; the hit numbers remade; glow and light queued.
S177 = '2026-12-21T09:00:00Z'
UPDATED = 'Dec 21 · round 177'
for _s in _tab('tMine')['sec']:
    if _s['k'] in ('why', 'names', 'which', 'flow', 'mech', 'plan'): _s['st'] = 'built'
    if _s['k'] == 'names': _s['p2'] = '**Picked (Dec 21): Bergmaster.** The four: **Ulla Stonehand** (Greyhollow, Gildenmark), **Ivar Deepwater** (Mistfall, Fernheim), **Torvald Deepfell** (Ironwall, Cragland), **Sigrun Emberhand** (Ashmouth, Cinderheim).'
    if _s['k'] == 'which': _s['p2'] = '**Picked (Dec 21): A** — one castle isle per realm becomes the fjord and its mine; the castle\'s skill moves to the Bergmaster.'
_TASKS = [
 ['T1 · How you hear of it', 'A · Coral\'s last crate: you buy the trays\' metal and she shows you the empty crate — "that was the last of the old mine stock"', 'B · Mira\'s cracked tray: the first tray made from beach silver cracks in the hearth test; she sends you to ask where good metal came from', 'C · Hallvard\'s Ledger: a page of the town\'s old accounts lists ore shipments "from the fjord mines, before the walls"'],
 ['T2 · Finding the fjord', 'A · Runa\'s song: four verses, one per fjord; each names a landmark you look for from the harbor', 'B · Garrick\'s ingot marks: old ingots in his forge carry a mine\'s mark; match the mark on the realm map', 'C · The chart in four pieces: Hallvard, Coral, Runa and the harbormaster each hold one'],
 ['T3 · Getting up to the mine', 'A · Mend the jetty (plank by plank, the tide coming in) before the longboat can land', 'B · The switchback climb: loose stones fall on a rhythm; climb between them', 'C · The ore lift: fix its counterweight (load the bucket with the right number of stones) and ride up'],
 ['T4 · The mine\'s puzzles (pick any)', 'A · Cart switches: route rolling carts to knock the lamps alight; fire-setting: fire then water cracks a wall (the elements)', 'B · The water wheel and pumps: drain the flooded drifts in the right order; knocking: tap the walls, the hollow one hides a vein', 'C · Timbering: prop the gallery before it falls (timed); bad air: your lamp dims — find the vent shaft'],
 ['T5 · Freeing the Bergmaster', 'A · Beat the warden; the chain is on the old winch — turn it together to break the links', 'B · Beat the warden; the Bergmaster\'s tools are hidden on the floor — find the pick, the lamp, the seal', 'C · Beat the warden; the Bergmaster is cut off by a rockfall — fire-set it together (they set the fire, you quench)'],
 ['T6 · Mining the ore', 'A · Fire and strike: they set the fire, you quench and strike on the beat (the sword rhythm), three loads', 'B · Follow the vein: a small glowing vein on a grid — dig along it before the lamp burns down', 'C · Sorting: ore and waste slide past on the chute — keep the ore (a quick sort, like Røros\'s washer lads)'],
 ['T7 · Bringing it home', 'A · The lift to the jetty, the longboat home — automatic once loaded (the Bergmaster sails with you)', 'B · Escort the full cart down the switchback (an ambush halfway)', 'C · In winter: the sledge road across the frozen fjord (a timed run; the ice cracks behind)'],
 ['T8 · Smelting (the Smeltery)', 'A · The bellows: keep the furnace in its glow band (a rhythm on Space / the ⚔ button)', 'B · Charcoal first: build and light a charcoal clamp with the burner, then smelt', 'C · The pour: tip the crucible when the colour is right — too early, slag; too late, it burns'],
 ['T9 · The tray', 'A · As now: Mira makes it from the ingot and the soul gem', 'B · You and Mira at the anvil: a short hammer rhythm', 'C · The Bergmaster and Mira together (a scene; the first tray only)'],
 ['T10 · Later visits', 'A · A load of ore a day from each freed mine (more with the Bergmaster\'s pick)', 'B · The mine\'s deeper floors open after the forges rise (extra ore, a rare gem)', 'C · None — once is enough']]
_add('tMine', {'k': 'tasks', 'h': 'The tasks — ideas to choose, step by step (Dec 21)', 'st': 'you', 'since': S177, 'up': 'Dec 21',
  'head': ['Step', 'Option A', 'Option B', 'Option C'], 'rows': _TASKS,
  'p': 'Your note: "we will need to build out all of the tasks for these as well, so may need to develop individual ideas for some of these for me to choose from". Three ideas for each task in the chain. Pick one per row, or a mix (e.g. "T4: A and B").',
  'ask': 'Your picks per row (e.g. T1 B, T2 A …)', 'ph': 'e.g. T1 B, T2 A, T3 C, T4 A+B, T5 A, T6 A, T7 A, T8 A, T9 A, T10 A'}, 1)
_add('tMine', {'k': 'cut', 'h': 'A cut-scene with the Bergmasters — where it goes', 'st': 'you', 'since': S177, 'up': 'Dec 21',
  'head': ['', 'The cut-scene', 'When', 'Panels'],
  'rows': [['1', '**The mountain wakes**: freed, the Bergmaster lays a hand on the rune lintel; lamp after lamp lights down the galleries, the great wheel turns, the bellows breathe, the mountain hums', 'each realm\'s first freeing (short, 30 s)', '4'],
           ['2', '**The first smelt**: the Smeltery fires for the first time; the Bergmaster pours, the town gathers, the ingot glows in your hands', 'the first ingot', '5'],
           ['3', '**The four masters** (my pick): with all four freed they meet at the Smeltery and tell how the mines fell — the wardens came down the fjords the night the walls rose, and they hid the deepest veins; they give you the Bergmaster\'s seal', 'the fourth Bergmaster freed', '6'],
           ['4', '**Before the walls**: a story frame in the Tome — the fjords busy with boats and ore, the realms trading', 'shown in 3, or alone in the Tome', '3']],
  'p': 'Your note: "we should also think of a good place for there to be a cut-scene we develop with the bergmasters". **My suggestion: 1 (short, each time) and 3 (once, the big one).** Panels are painted once you pick; the clips follow by the Gemini command as before.',
  'ask': 'Which cut-scenes?', 'ph': 'e.g. 1 and 3'}, 2)
_add('tMine', {'k': 'paint177', 'h': 'The paintings asked (r177 — ▶ Run)', 'st': 'run', 'since': S177, 'up': 'Dec 21',
  'rows': [['The fjord landing', '12: cliff wall, waterfall, jetty, two turf-roofed huts, the mine mouth, the switchback track, the ore lift, the cold forge, the Bergmaster\'s cairn, an ore heap, the shingle shore'], ['Inside the mines', '16: rails and a switch, carts empty and full, timbering, the four ore veins, the water wheel, the pump, lamps cold and lit, a fire-set face, the winch, a rockfall'], ['The Smeltery', '6: a ruin, rebuilt, at work at night; the great bellows, a charcoal clamp, an ingot stack'], ['The four Bergmasters', '8: each free, and each held by the warden'], ['Ore and gear', '12 icons: four ores, charcoal, two picks, the lamp, an ore sack, the seal, the chart, bellows']],
  'head': ['Sheet', 'Pieces'], 'code': 'cd C:\\Claude\\games\\Zeldara-v4\n.\\tools\\sprites\\paint.ps1 -List r177',
  'p': 'The plan you picked: names and chain decided → the paintings asked (now) → the Smeltery and the items → the first fjord (Gildenmark) → the other three → the castle isles they replace taken out. The tasks above decide what the mine floors and the Smeltery play like.'}, 3)

# ── Numbers: Kris's notes, built; above or below ──
for _s in _tab('tHit')['sec']:
    if _s['k'] in ('icons', 'more', 'table'): _s['st'] = 'built'
_add('tHit', {'k': 'r177', 'h': 'Rune Rise, remade from your notes — above or below? (Dec 21)', 'st': 'you', 'since': S177, 'up': 'Dec 21',
  'vids': [['hn177_above', 'Above: over the name line of each monster and over the hero\'s head (15 s fight)'], ['hn177_below', 'Below: under the feet, sinking a little (the same fight)']],
  'rows': [['Never on the figure', 'Above: over the monster\'s name line, over the hero\'s head. Below: under the feet.'], ['Floating away', 'Rises 22 px easing out; over its last half it floats on, drifts a little, spreads its letters, blurs and thins away (1.1 s in all)'], ['Lower case', '"weak", "chain ×2", "block", "burn" — only "Perfect block" and "Finisher" keep a capital'], ['Italic, 30 % smaller', 'in the game\'s label face (the world\'s place names)'], ['Painted marks only', 'the 25 painted marks (in since Dec 21) and the element and status marks — no emoji or drawn symbols']],
  'head': ['Your note', 'Now'],
  'p': 'Your notes on Rune Rise: never on top of the character; above the name, or below — both to review; floating away and dissipating; lower case, italic, about 30 % smaller; the game\'s font; painted marks instead of the emoji. On the table: lower case, a capital now and then. **M1–M10 (✓):** next round, with the style you settle on here.',
  'ask': 'Above or below? Anything else before it goes in for everyone?', 'ph': 'e.g. above; a touch slower'}, 0)

# ── Glow and Light: the picks recorded, queued ──
for _s in _tab('tGlow')['sec']:
    if _s['k'] in ('looks', 'npc', 'when'): _s['st'] = 'built'
    if _s['k'] == 'looks': _s['p2'] = '**Picked (Dec 21): A**, with the people\'s halo and "?" and every moment listed — built next round.'
for _s in _tab('tLight')['sec']:
    if _s['k'] == 'look': _s['st'] = 'doing'; _s['p2'] = '**Your notes (Dec 21):** take 2 of the village is better; the light plan in the sites is great; between the two site takes, and not too much light from the hero; the aurora shown like this goes; the watchman\'s face is far too bright when he passes in front of the forge (the forge is behind him) — all next round.'
    if _s['k'] == 'todo': _s['st'] = 'doing'; _s['p2'] = '**Picked (Dec 21): all of them** — in the coming rounds, starting with your notes above.'
_add('tLight', {'k': 'bench', 'h': 'Reminder: the benchmark on your laptop (?bench=1)', 'st': 'run', 'since': S177, 'up': 'Dec 21',
  'p': 'You asked to be reminded. It measures how smooth the game runs on your machine with the lighting, so the lighting choices fit your laptop. **How:** 1 · on the laptop, plugged in, other tabs closed, open the game in Chrome at your Vercel address with `?bench=1` on the end (e.g. …/play/?bench=1) and press Ctrl+F5 once (the newest build); 2 · Returning player → continue any saved game; 3 · once you are in the world, let go of the keys — it starts by itself and measures 10 s each of the village by day, the village at night and the first dungeon (about a minute in all, it moves you there itself); 4 · a box appears starting "Build: round …" with frames per second, the median, 95 % and 99 % frame times and the hitches — copy it into the chat.',
  'ask': 'Paste the report here (or in the chat)', 'ph': 'Build: round 160+ …'}, 0)

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# Round 177b (Dec 21): where the Gemini animations stand (Zoldor's 63 cut), the -Only bug, the rig matched to 50 frames, difficulty A picked.
S177B = '2026-12-21T10:30:00Z'
UPDATED = 'Dec 21 · round 177b'
_add('tAnim', {'k': 'gem177', 'h': 'Where the animations stand — and what blocks them (Dec 21)', 'st': 'run', 'since': S177B, 'up': 'Dec 21',
  'vids': [['zoldor_h', 'Zoldor: all 63 moves, cut from his Gemini clips and playing in a loop (the same size in every move)']],
  'head': ['Wave', 'Who', 'Clips in', 'Next'],
  'rows': [['H', 'The heroes: Zoldor', '63 of 63 ✓ — cut into frames (above)', 'your look; then into the game'],
           ['H', 'The heroes: Zola', '1 of 63', 'blocked: the spend cap (below)'],
           ['G', 'The guardians', '0 of 45', 'after Zola'],
           ['M', 'The mage masters', '0 of 80', 'after G'],
           ['C, E, F, I', 'Monsters, bosses, folk, the rest', '0 of 429', 'later, a wave at a time']],
  'p': '**What blocks it:** Google stops every request with *"Your project is temporarily rate-limited to prevent exceeding its monthly spending cap. Please raise your project spend cap"* (the run log, Dec 21 01:49 — after you added credit). Adding credit does not lift this: the cap itself has to be raised, at https://aistudio.google.com/projects (your project → Billing → spend cap). Then run the first command below; it picks up where it stopped (the clips already made are skipped).',
  'p2': '**Zoldor, cut:** each move is cut to 8–16 frames (loops: the smoothest loop; blows and casts: start to end). The first cut sized every move to its whole picture, so a spell\'s light made him tiny — fixed: he is now sized from the clip\'s first frame, the same in every move. Seen: the "back" moves mostly show him from behind; roll_s starts crouched, so it plays a little large. Costs (estimates, not financial advice): Zola\'s 62 clips about $18.',
  'code': 'cd C:\\Claude\\games\\Zeldara-v4\n# after raising the spend cap in AI Studio:\n.\\tools\\anim\\anim_run.ps1 -Wave H -Char hero_f\n.\\tools\\anim\\anim_run.ps1 -Wave G\n.\\tools\\anim\\anim_run.ps1 -Wave M',
  'ask': 'Zoldor\'s moves: any that look wrong (name them), or all good to put in the game?', 'ph': 'e.g. all good; redo roll_b'}, 0)
for _s in _tab('tAnim')['sec']:
    if _s['k'] == 'fail176': _s['st'] = 'built'

_PEND3 = [['The title\'s five fish jumps', '0 made: the scripts read -Only a,b,c wrong (PowerShell hands them a list; they joined it with spaces, so no name matched) — fixed in all three scripts (Dec 21)', 'run it again (below)'],
 ['Clips of the three repainted panels', '0 made: the same -Only bug — fixed', 'run it again (below)'],
 ['The animated heroes, wave H', '64 of 126 (Zoldor all 63, Zola 1) — stopped by the monthly spend cap', 'raise the cap at aistudio.google.com/projects, then run it'],
 ['Paintings r177 (the fjord and the mines, 54 pieces)', 'not yet run', 'run it (Mine tab)'],
 ['The opening in Flow (by hand)', 'shots 3–10 not made', 'your call: make them in Flow, or drop the Flow side']]
_add('tRun', {'k': 'pend177', 'h': 'Your commands now (Dec 21) — the 0-clip runs explained', 'st': 'run', 'since': S177B, 'up': 'Dec 21',
  'head': ['Request', 'State', 'Next'], 'rows': _PEND3,
  'p': 'The fish and panel commands printed "0 clips" because of a bug in my scripts, not your typing. They now also say which clips they make, or that no name matched. All three Gemini commands will stop on the spend cap until it is raised — raise it first.',
  'code': 'cd C:\\Claude\\games\\Zeldara-v4\n.\\tools\\title\\title_gemini.ps1 -Only title_fish_hop,title_fish_arc,title_fish_twist,title_fish_skip,title_fish_flop\n.\\tools\\video\\clips.ps1 -Only pn_saga_basket,pn_saga_raised,pn_saga_eyes\n.\\tools\\anim\\anim_run.ps1 -Wave H -Char hero_f\n.\\tools\\sprites\\paint.ps1 -List r177'}, 0)
for _s in _tab('tRun')['sec']:
    if _s['k'] in ('pend176d', 'cmd176c'): _s['st'] = 'built'

# ── Rig: the parts rig cut; the rig matched to 50 of Zoldor's frames instead ──
for _s in _tab('tRig')['sec']:
    if _s['k'] == 'parts176': _s['st'] = 'built'; _s['p2'] = '**Your verdict (Dec 21): cut** — "absolutely terrible … the stitching of each of the body elements was not done properly". Set aside; the next step is below.'
_add('tRig', {'k': 'fit177', 'h': 'The bone rig matched to 50 of Zoldor\'s own frames — check the fit (Dec 21)', 'st': 'you', 'since': S177B, 'up': 'Dec 21',
  'imgs': [['rig177_fit1', '1–10: standing and walking'], ['rig177_fit2', '11–20: running, the cheer, the sword'], ['rig177_fit3', '21–30: sword, axe, the roll'],
           ['rig177_fit4', '31–40: hurt, death, block, pick-up'], ['rig177_fit5', '41–50: the bow, the shield bash, drinking, resting'],
           ['rig177_mp', 'Why by hand: a pose-finding model on the same frames (yellow) — it loses the arms on a big-headed cartoon figure']],
  'p': 'Your note: "start with matching the bone rig to each of the individual sprite images for about 50 initial images, reviewed in the lab". **Done for 50 frames** of Zoldor\'s new Gemini moves (side view: idle, walk, run, cheer, sword, axe, roll, hurt, death, block, pick-up, bow, shield bash, drink, rest). Each shows the frame with the bones over it (left) and the same bones alone (right): white = head and spine, yellow = the near arm and leg, blue = the far ones, the circle = the head. The joints are placed by eye (a pose-finding model was tried first and failed — last picture).',
  'p2': '**If the fit is good,** the next step tests the idea for real: the painted parts posed by these 50 skeletons, side by side with the frames — if the parts can match the frames, the rig can make in-between and new moves from the frames.',
  'ask': 'Which numbers are off (and how)? Worth going on?', 'ph': 'e.g. 12 and 26 arms wrong; otherwise close — go on'}, 0)

# ── Picks with no notes: looked at, done ──
for _t, _ks in [('tCrypt', ('alc', 'p176')), ('tFix', ('air176', 'airall176', 'g1', 'verify')), ('tTown', ('mech',))]:
    for _s in _tab(_t)['sec']:
        if _s['k'] in _ks: _s['st'] = 'built'

# ── Challenge: A picked ──
for _s in _tab('tDiff')['sec']:
    if _s['k'] in ('now', 'change'): _s['st'] = 'built'
    if _s['k'] == 'prop': _s['st'] = 'doing'; _s['p2'] = '**Picked (Dec 21): A** — difficulty leaves New Game; the open world plays at Wayfarer; every challenge place (the forges, Muspelheim, Asgard, the island castles, the trials, the rush) gets the site screen\'s choice. All ten changes listed below go with it — being built.'

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# Round 177c (Dec 21): everything Gemini made is in (Zola's 63, the fish, the three panels); Kris's desktop notes fixed.
S177C = '2026-12-21T12:00:00Z'
UPDATED = 'Dec 21 · round 177c'
for _s in _tab('tAnim')['sec']:
    if _s['k'] == 'gem177':
        _s['vids'] = [['zoldor_h', 'Zoldor: all 63 moves'], ['zola_h', 'Zola: all 63 moves (in Dec 21, cut the same way)']]
        _s['rows'][1] = ['H', 'The heroes: Zola', '63 of 63 ✓ — cut into frames (above)', 'your look; then into the game']
        _s['p'] = '**The spend cap was lifted and both heroes are done:** Zoldor 63 of 63 and Zola 63 of 63, cut into 8–16 frames a move, the hero the same size in every move. Next: your look at both, then the guardians (G) and the mage masters (M).'
        _s['code'] = 'cd C:\\Claude\\games\\Zeldara-v4\n.\\tools\\anim\\anim_run.ps1 -Wave G\n.\\tools\\anim\\anim_run.ps1 -Wave M'
        _s['p2'] = 'Seen: the "back" moves mostly show them from behind; Zoldor\'s roll_s starts crouched, so it plays a little large. The "Needs OpenCV" line at the end of the command meant only that your Windows Python does not cut the clips — I cut them; the line now says so. Costs (estimates, not financial advice): the guardians\' 45 clips about $13, the mage masters\' 80 about $22.'
        _s['ask'] = 'Zoldor\'s and Zola\'s moves: any that look wrong (name them), or all good to put in the game?'; _s['up'] = 'Dec 21'
for _s in _tab('tTitle')['sec']:
    if _s['k'] == 'fish176':
        _s['st'] = 'you'; _s['h'] = 'The fish: five ways to jump, as Gemini clips (in, Dec 21)'; _s['up'] = 'Dec 21'
        _s['vids'] = [['fish177', 'The five jumps as the title plays them: arc, flop, hop, skip, twist (in turn, never the same twice running)']]
        _s['p2'] = '**In and on the title** (one jump at a time, picked at random). Fixed while cutting: a pink pool for a moment in hop (the key colour) and flop\'s fish was half the size. Still seen: skip leaves a small extra puddle beside its splash.'
        _s['ask'] = 'Keep all five? Any to redo or drop?'; _s['ph'] = 'e.g. drop skip'
_add('tCuts', {'k': 'pn177', 'h': 'The three repainted opening panels, moving (in, Dec 21)', 'st': 'you', 'since': S177C, 'up': 'Dec 21',
  'vids': [['pn177', 'The basket on the lake · raised by the village · the glowing eyes (8 s each)']],
  'p': 'Made by `clips.ps1 -Only pn_saga_basket,pn_saga_raised,pn_saga_eyes` and taken in (assets/video): the game plays them on these three panels of the opening saga.',
  'ask': 'All three good?', 'ph': 'e.g. yes; the eyes one is too busy'}, 0)
_add('tFix', {'k': 'desk177', 'h': 'Your notes from the desktop app and the browser (Dec 21)', 'st': 'you', 'since': S177C, 'up': 'Dec 21',
  'head': ['Your note', 'What it was', 'Now'],
  'rows': [['"the opening video does not progress the videos with the text, it is stuck on the first mini-scene"', 'The desktop app served its files without byte ranges, so a video could not seek or stream: the opening\'s video sat on its first shot while the lines went on.', 'The desktop app serves ranges (seek and stream as on the web). And anywhere: a video that does not move within 2 s gives way to the paintings for the rest of the opening.'],
           ['"i can\'t seem to close the application"', 'The game asks "Leave site?" when a tab is closed mid-game; the desktop window has no such box, so the close was silently refused.', 'It saves and closes. The menu (Esc) also has ⏻ Quit in the desktop app.'],
           ['"there is still no wolf to battle"', 'A bramble wolf is a night monster: by day it hid itself — the sheep-pen wolf was there, unseen and still.', 'The pen\'s wolf is out by day and comes at you (tested).'],
           ['"make the arrow direction for your quest smaller now"', 'The painted arrow was drawn at 30 units.', 'A little over half that size (17), its glow smaller.'],
           ['"some weird effect … poor image of the hero" (walking)', 'Most likely the outline that shows him when something stands in front: on Phaser 4 it is not cut to the covering picture, so a bush at his feet drew his whole outline stamp over him — pale and blurry on some graphics cards.', 'On Phaser 4 only a picture taller than him that covers a third of him counts (a tree, a house), not a bush. If you still see it, tell me where.']],
  'p': '**For the desktop app to get these:** the app\'s copy of the game was from round 176 (before the wolf fix too) — run `npm run dev` in Zeldara-desktop after you push; it rebuilds and copies the game in.',
  'code': 'cd C:\\Claude\\games\\Zeldara-desktop\nnpm run dev',
  'ask': 'Does the desktop app play the opening and close properly now? Is the pale hero gone?', 'ph': 'e.g. all fixed; the hero still pale by the mill'}, 0)
for _s in _tab('tRun')['sec']:
    if _s['k'] == 'pend177':
        _s['rows'] = [['The title\'s five fish jumps', 'in ✓ (Title tab)', 'done'], ['Clips of the three repainted panels', 'in ✓ (Cuts tab)', 'done'],
                      ['The animated heroes, wave H', 'in ✓ — all 126 (Anim tab)', 'next: -Wave G, then -Wave M'],
                      ['Paintings r177 (the fjord and the mines, 54 pieces)', 'not yet run', 'run it (Mine tab)'], ['The opening in Flow (by hand)', 'shots 3–10 not made', 'your call']]
        _s['h'] = 'Your commands now (Dec 21)'; _s['p'] = 'Everything Gemini was asked for is in. Next, when you want them: the guardians and the mage masters (about $13 and $22 — estimates, not financial advice), and the mine paintings.'
        _s['code'] = 'cd C:\\Claude\\games\\Zeldara-v4\n.\\tools\\sprites\\paint.ps1 -List r177\n.\\tools\\anim\\anim_run.ps1 -Wave G\n.\\tools\\anim\\anim_run.ps1 -Wave M'

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# Round 177d (Dec 21): the mine picks made into one plan; Meteor and Time-slow asked again with the staff (both twins); the rig's real test.
S177D = '2026-12-21T13:30:00Z'
UPDATED = 'Dec 21 · round 177d'
for _s in _tab('tMine')['sec']:
    if _s['k'] == 'tasks': _s['st'] = 'built'; _s['p2'] = '**Your picks (Dec 21)** are below, made into one plan per mine.'
    if _s['k'] == 'cut': _s['st'] = 'built'; _s['p2'] = '**Picked (Dec 21): all four.**'
_add('tMine', {'k': 'plan177', 'h': 'The mines, from your picks — one plan for each fjord (Dec 21)', 'st': 'you', 'since': S177D, 'up': 'Dec 21',
  'head': ['Step', 'Greyhollow (Gildenmark) · Ulla', 'Mistfall (Fernheim) · Ivar', 'Ironwall (Cragland) · Torvald', 'Ashmouth (Cinderheim) · Sigrun'],
  'rows': [['T1 · You hear of it', 'Mira\'s cracked tray (the first one — it starts the whole thread)', 'Coral\'s last crate', 'Hallvard\'s Ledger', 'any of the three you have not seen'],
           ['T2 · Getting there', 'The clue names the fjord; from then on the harbor\'s longboat takes you straight there — no searching the seas for it (your note)', 'the same', 'the same', 'the same'],
           ['The landing', 'A patch of land you walk around (your note, Dec 21): the jetty, the shore, the huts, the waterfall, the Bergmaster\'s cairn, a few monsters — and, as you explore, the old track to the cliff foot and the mine', 'its own shape', 'its own shape', 'its own shape'],
           ['T3 · Up to the mine', 'Exploring, you find the ore lift at the cliff foot: load its counterweight right and ride up to the ledge with the mine entrance', 'the same', 'the same', 'the same'],
           ['T4 · The mine\'s puzzles', 'A · cart switches and fire-setting', 'B · the water wheel and pumps, and knocking for the hollow wall', 'C · timbering against the clock, and bad air (the lamp dims: find the vent)', '**D (new) · the cart ride:** ride an ore cart down the old rails, throwing the switches on the fly and ducking the low beams, to reach the warden\'s gallery'],
           ['T5 · Freeing the Bergmaster', 'A · beat the warden, then turn the old winch together to break the chain', 'B · beat the warden, then find the hidden pick, lamp and seal', 'A · the winch', 'B · the tools'],
           ['T6 · Mining', 'A · fire and strike on the beat, three loads', 'the same', 'the same', 'the same'],
           ['T7 · Home', 'A · the lift and the longboat, automatic once loaded (the Bergmaster sails with you)', 'the same', 'the same', 'the same'],
           ['T8 · Smelting', 'B then A: build and light the charcoal clamp, then keep the furnace in its glow band with the bellows', 'the same', 'the same', 'the same'],
           ['T9 · The tray', 'C · the Bergmaster and Mira make it together (a scene)', 'A · Mira makes it', 'A', 'A'],
           ['T10 · Later', 'C · once per mine: nothing more to do there', 'the same', 'the same', 'the same'],
           ['Cut-scenes', '1 · the mountain wakes (after each freeing, 30 s) · 2 · the first smelt (once) · 3 · the four masters (when the fourth is freed) · 4 · before the walls (inside 3, and in the Tome)', '1', '1', '1, then 3']],
  'p': 'Your picks, mine by mine. Where you said "all of these, but different ones for different mines" (the puzzles, the freeing) each mine gets its own, so no two play the same. The **fourth puzzle (D, the cart ride)** is new, as you asked.',
  'p2': '**Next:** the paintings for the landing, the mines, the Smeltery, the Bergmasters and the items are asked (r177 — your command in ▶ Run); the cut-scene panels (18) are asked once those are in, so they match. Then: the Smeltery and the items, Greyhollow first, then the other three.',
  'ask': 'Is the plan right, and the cart ride a good fourth?', 'ph': 'e.g. yes; swap Ironwall and Ashmouth\'s puzzles'}, 0)

for _s in _tab('tAnim')['sec']:
    if _s['k'] == 'gem177':
        _s['st'] = 'run'; _s['p2'] = '**Your note (Dec 21):** "these are pretty great! … a few spells where zoldor doesn\'t have a staff … should be remade" — you picked **Meteor and Time-slow**, and the same for Zola. Asked again for both twins: each starts from the staff-casting picture, and the words say the staff stays in the hand. The old clips are kept (clip_v1.mp4). About $1.10 for the four (an estimate, not financial advice).'
        _s['code'] = 'cd C:\\Claude\\games\\Zeldara-v4\n.\\tools\\anim\\anim_run.ps1 -Wave H -Only meteor_s,timeslow_s\n# then, when you want them:\n.\\tools\\anim\\anim_run.ps1 -Wave G\n.\\tools\\anim\\anim_run.ps1 -Wave M'

for _s in _tab('tRig')['sec']:
    if _s['k'] == 'fit177': _s['st'] = 'built'; _s['p2'] = '**Your verdict (Dec 21): "fits are good".** The real test is below.'
_add('tRig', {'k': 'posed177', 'h': 'The real test: the painted parts posed by those 50 skeletons, beside each frame (Dec 21)', 'st': 'you', 'since': S177D, 'up': 'Dec 21',
  'imgs': [['rig177_posed1', '1–10'], ['rig177_posed2', '11–20'], ['rig177_posed3', '21–30'], ['rig177_posed4', '31–40'], ['rig177_posed5', '41–50']],
  'p': 'Left: the Gemini frame. Right: the 12 painted parts of the side view (round 175h) laid on that frame\'s bones — the lean, the legs and the arms follow the frame.',
  'p2': '**What it shows:** the bones carry the pose (the run, the lunge, the dive, the fall), but the parts do not look like the frame — no cape, the sword and shield always in hand, the arms joined stiffly — and making them match would mean repainting the parts to the Gemini look. **My suggestion:** for the heroes the Gemini clips are the way (both twins, all 126 moves, already in); set the rig aside, and keep it only for small extras later (a held item swapped, a hit flinch) if ever needed.',
  'ask': 'Set the rig aside (my suggestion), or keep going with it?', 'ph': 'e.g. set it aside'}, 0)

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# Round 177e (the night of Dec 21): Challenge A built, the story glow on, the first fjord mine (Greyhollow) playable, the mine paintings in,
# the cut-scene panels asked, the title's embers and leaves painted.
S177E = '2026-12-21T16:00:00Z'
UPDATED = 'Dec 21 · round 177e (overnight)'
for _s in _tab('tDiff')['sec']:
    if _s['k'] == 'prop': _s['st'] = 'built'
_add('tDiff', {'k': 'built177', 'h': 'Built: difficulty only at the doors (overnight, Dec 21)', 'st': 'you', 'since': S177E, 'up': 'Dec 21',
  'imgs': [['d177_door', 'A forge\'s door: how hard, this time? ("last time here" marks what you chose there before)']],
  'head': ['#', 'Change', 'Now'],
  'rows': [['1', 'New Game', 'No difficulty cards; the note says each site, forge and trial asks at its door'], ['2', 'Old saves on Shieldbearer / Ragnarök', 'The world plays at Wayfarer; their level is offered as "last time" at every door, so nothing turns easier unasked'],
           ['3', 'The ❓ panel', 'No difficulty switch'], ['4', 'The site screen', '"(your game\'s)" became "(last time here)"; Wayfarer the first time'],
           ['5', 'The forges, Muspelheim, the castle isles, Asgard\'s citadel, the trials', 'Each asks at its door (the choice holds for that visit only); "Not now" puts you back where you were'],
           ['6', 'World rewards', 'The +15 % / +30 % end in the open world (the world is Wayfarer); sites still pay by your pick'],
           ['7', 'Ragnarök-only rules', 'Only inside a place where you chose Ragnarök'], ['8', 'Words', 'The New Game note; Oswin\'s and the lessons\' difficulty lines no longer fire'],
           ['9', 'The save slot', 'Level and gold only'], ['10', 'Tests', 'tests/test_round177e.py, 9 of 9; the site screen\'s and the phone suites still pass']],
  'ask': 'Play a forge or a site: does choosing at the door feel right?', 'ph': 'e.g. yes; show the choice on the site sign too'}, 0)
for _s in _tab('tGlow')['sec']:
    if _s['k'] == 'looks': _s['st'] = 'built'
_add('tGlow', {'k': 'built177', 'h': 'Built: look A in the game, with the people\'s halo (overnight, Dec 21)', 'st': 'you', 'since': S177E, 'up': 'Dec 21',
  'imgs': [['g177_lib', 'The library glowing while your twin waits there (look A: the soft gold halo and wash, breathing)']],
  'rows': [['The guild', 'until Oswin\'s first words (and Oswin\'s halo and "?")'], ['The armory', 'while the sword errand points there'], ['The jeweler', 'while the gem does'], ['The tavern', 'while Nell\'s cup does'], ['The library', 'while your twin waits there'],
           ['Still to wire', 'the Hall of Deeds, the Relic Hall, the Glimmerhall, Mira\'s workshop, the Town Hall, the Smeltery — they are drawn on their own, so each needs its own hook (next round)']],
  'head': ['Glows', 'When'], 'p': 'On for everyone now (?sglow=B or C still shows the other looks; ?sglow=0 turns it off).',
  'ask': 'Too strong, too faint, or right?', 'ph': 'e.g. a little fainter on the library'}, 0)
_add('tMine', {'k': 'built177', 'h': 'Playable tonight: Greyhollow and the Gilded Adit, start to tray (overnight, Dec 21)', 'st': 'you', 'since': S177E, 'up': 'Dec 21',
  'imgs': [['m177_fjord', 'Greyhollow Fjord: the jetty, the shore, the huts and the cold forge on Thornwood\'s old landing'], ['m177_mouth', 'The mine side: the switchback, the mine\'s mouth, the lift and the ore heap'],
           ['m177_lift', 'T3 · the ore lift: stones in the counterweight until the beam lies level'], ['m177_adit', 'The Gilded Adit: cave walls, rails, carts, lamps, timbering'],
           ['m177_smelt', 'Back home: the Smeltery by the river, working again'], ['m177_bellows', 'T8 · the bellows: keep the heat in the gold band (after the charcoal clamp)'], ['r177_in', 'In: all 54 mine paintings (r177)']],
  'rows': [['T1', 'Mira\'s first tray from beach silver cracked; Hallvard\'s chart names Greyhollow (Coral sells no Sea-silver now — "the last of the old stock")', 'built'],
           ['T2', 'The harbor\'s longboat for Thornwood Isle lands at Greyhollow Fjord — the island ground for now, dressed with the painted landing', 'built — a true fjord ground (cliffs, the narrow water) is next'],
           ['T3', 'The ore lift (counterweight) before the mine', 'built'], ['T4', 'The Adit: the old castle\'s two floors as a cave, with the mine\'s pieces; the warden as before', 'built — cart switches and fire-setting puzzles next'],
           ['T5', 'Ulla Stonehand painted in her chain beside the winch; beat the warden, "heave!" — she teaches Sprint', 'built'], ['T6', 'Fire and strike on the beat, three loads → silver ore', 'built'],
           ['T7', 'Home with Ulla (she speaks at the village)', 'built'], ['T8', 'The Smeltery: the clamp, then the bellows → an ingot of Sea-silver', 'built'],
           ['T9', 'The first tray: Ulla and Mira together', 'built'], ['T10', 'Once per mine', 'built'],
           ['Cut-scenes', 'the 18 panels asked (r178 — ▶ Run); played once painted', 'asked'], ['Mistfall, Ironwall, Ashmouth', 'the same chain with their own puzzles', 'next rounds']],
  'head': ['Step', 'What you can play', 'State'],
  'p': 'Tested start to finish in the game (tests/test_round177m.py, 9 of 9). Try it: clear any island castle so Mira\'s workshop opens, talk to Mira, then sail from Gildenmark\'s second harbor.',
  'ask': 'How does the first mine play? What to change before the other three?', 'ph': 'e.g. the lift is too easy; Ulla should be bigger'}, 0)
_add('tMine', {'k': 'cut178', 'h': 'The cut-scene panels asked (r178 — ▶ Run)', 'st': 'run', 'since': S177E, 'up': 'Dec 21',
  'rows': [['The mountain wakes', '4: the hand on the rune lintel, the lamps lighting down the gallery, the water wheel, the mountain humming at dusk'], ['The first smelt', '5: the clamp, the bellows, the pour, the town at the door, the ingot'],
           ['The four masters', '6: the meeting, the wardens coming up the fjords, the hidden veins, the chains, the seal handed to you, four lights'], ['Before the walls', '3: the busy fjords, the trade, the four mountains']],
  'head': ['Cut-scene', 'Panels'], 'code': 'cd C:\\Claude\\games\\Zeldara-v4\n.\\tools\\sprites\\paint.ps1 -List r178', 'p': 'Each with Ulla, Ivar, Torvald and Sigrun as painted in r177 (sent as references).'}, 0)
for _s in _tab('tMine')['sec']:
    if _s['k'] == 'paint177': _s['st'] = 'built'; _s['p2'] = '**In (Dec 21):** all 54, taken in — used in the game tonight (Greyhollow).'
_add('tTitle', {'k': 'embers177', 'h': 'The volcano\'s embers and the Tree\'s falling leaves, painted (overnight, Dec 21)', 'st': 'you', 'since': S177E, 'up': 'Dec 21',
  'imgs': [['t177_title', 'The title now: the embers and the leaves drawn from the painted pieces, tinted as before']],
  'p': 'The last canvas dots on the title: the embers the volcano throws up (yellow cooling to red) and the teal leaves falling from the World Tree are now the painted ember and leaf of r176c, same count, same paths, same timing.',
  'ask': 'Better, or back to the dots?', 'ph': 'e.g. better; the leaves a bit bigger'}, 0)
for _s in _tab('tRun')['sec']:
    if _s['k'] == 'pend177':
        _s['rows'] = [['Meteor and Time-slow with the staff (both twins, 4 clips)', 'stopped on Google\'s daily limit (200 videos a day) on Dec 21 — free again after midnight Pacific', 'run it (below)'],
                      ['The mine cut-scene panels (r178, 18)', 'asked tonight', 'run it (below)'], ['The mine paintings (r177)', 'in ✓ — all 54 (Mine tab)', 'done'],
                      ['The guardians (G, 45 clips) and mage masters (M, 80)', 'when you want them — they share the 200-a-day limit', 'one wave a day'], ['The opening in Flow (by hand)', 'shots 3–10 not made', 'your call']]
        _s['h'] = 'Your commands now (Dec 21, morning)'; _s['up'] = 'Dec 21'
        _s['p'] = 'Two to run this morning; the waves after, one a day (Google allows 200 video requests a day on your tier). Costs (estimates, not financial advice): the four staff clips about $1.10; the 18 panels about $1.'
        _s['code'] = 'cd C:\\Claude\\games\\Zeldara-v4\n.\\tools\\anim\\anim_run.ps1 -Wave H -Only meteor_s,timeslow_s\n.\\tools\\sprites\\paint.ps1 -List r178\n# later, one a day:\n.\\tools\\anim\\anim_run.ps1 -Wave G\n.\\tools\\anim\\anim_run.ps1 -Wave M'

# Round 178 (Dec 21, evening): Kris — hearts instead of health points, and a smallest hit (¼ or ⅕ of a heart). A study tab (numbers from a
# simulation of the game's own formulas: MX.stats, ZDiff.hit, the level gains) and the desktop auto-build.
S178 = '2026-12-22T00:30:00Z'
UPDATED = 'Dec 21 · round 178 (hearts study, desktop auto-build)'
THEMES.insert(0, {'id': 'tHeart', 's': 'Hearts', 't': 'Health in hearts, and a smallest hit (study)', 'b': 'Your ask: the hero\'s health becomes hearts instead of numbers, and every monster hit costs at least ¼ (or ⅕) of a heart. What it means, the numbers, four choices, and how I would build it.', 'sec': [
 {'k': 'now', 'h': 'How health works today', 'st': 'built', 'since': S178, 'head': ['', 'Today'],
  'rows': [['Max health', '30 at the start; each level +5 to +16 (5 + half the level); each relic +3; the Giant draught +25 % for 3 min. At each realm\'s level cap (5 / 11 / 17 / 23): 54 / 105 / 174 / 261'],
           ['The hearts you see', 'Since rounds 102 and 140 the HUD already draws teal hearts: one per 10 health, up to 20 (two rows of ten), after that each heart is worth more. They share your health evenly and empty in quarters from the right'],
           ['Numbers still shown', 'The red "-7" over the hero, the green "+4" when healing, the vitals panel and inventory ("54 / 54"), the save slot, potion and armor texts'],
           ['A monster\'s hit', 'Its attack (realm 4 / 9 / 14 / 20, more for stronger kinds) ± a little; armor takes a share (Wayfarer, ordinary monsters: 100 / (100 + 2 × defense)); element resistance; a shield block takes it all. Never less than 1 health'],
           ['A boss\'s hit', 'At least 10 % of your max health per plain hit on Wayfarer (7 % Hearthside … 16 % Ragnarök), heavier attacks in proportion'],
           ['Safe time after a hit', '0.9 s in sites, 0.4 s in the open world'],
           ['Everything that hurts you', 'About 25 places in the code: monster strikes and specials (one function), the open world\'s animals (an old rule), touching monsters in sites, traps (7 % of max), fire camps (5 %), Muspelheim\'s falls (12 %), the escape (20 % / 8 %), trials, forge ideas, the volcano (a flat 10 / 15), burning and lava (per second), poison and auras'],
           ['Healing', 'Potions (at least 15 % of max; the elixir 30 %), drain (+40 % of a hit), the tavern and inn (full), level-ups']]},
 {'k': 'nums', 'h': 'The numbers: how big a hit is, in hearts', 'st': 'built', 'since': S178,
  'p': 'A simulation of the game\'s own formulas (Wayfarer; the hero at each realm\'s level cap; that realm\'s ordinary monsters, with their light and heavy attacks mixed in). "Under ¼" is how often today\'s hit is smaller than a quarter heart — how often the floor would decide the hit.',
  'head': ['Realm', 'Your hearts', 'Typical hit (no armor / half / best)', 'Hits under ¼ ♥ (no / half / best)'],
  'rows': [['1', '5', '0.46 / 0.37 / 0.28 ♥', '21 % / 31 % / 34 %'], ['2', '10', '0.95 / 0.67 / 0.48 ♥', '6 % / 12 % / 16 %'],
           ['3', '17', '1.7 / 1.0 / 0.8 ♥', '0 % / 4 % / 12 %'], ['4', '20 (each 13 health)', '2.0 / 1.1 / 0.8 ♥', '0 % / 6 % / 12 %'],
           ['Back in realm 1 at level 23, best armor', '20', '0.13 ♥ today', '99 % — the floor doubles what old monsters do'],
           ['Back in realm 2 / 3 at level 23', '20', '0.27 / 0.45 ♥', '38 % / 22 %']],
  'p2': '**Average damage, half armor, hits rounded to the nearest step:** quarters with a ¼ floor: realm 1 +4 %, realm 2 +1 %, realms 3–4 ±0. Fifths with a ⅕ floor: ±0 everywhere. A ½ floor: realm 1 +52 %, realm 2 +8 %, realms 3–4 +4 %. So a ¼ floor barely changes the balance where you are meant to be, and mostly bites when you go back to easy places.'},
 {'k': 'what', 'h': 'Choice 1 — what a heart is underneath', 'st': 'you', 'since': S178, 'head': ['', 'How', 'Trade-off'],
  'rows': [['A', '**Hearts on top.** Keep today\'s health math; a heart is 10 health (as the HUD draws now); every change to your health is snapped to quarter hearts, with the floor; no numbers anywhere', 'Balance barely moves (above); about one round of work'],
           ['B', '**True hearts.** Health is counted in quarters (3 hearts = 12); each monster\'s hit is written in quarters by realm and kind (a realm-1 bat ¼, a wolf ½, a brute 1, a boss 1–2); armor removes whole quarters; hearts come from pieces and containers, not levels', 'The clearest for players; a full rebalance of every monster, boss, trap and potion; 3–4 rounds and many tests rewritten'],
           ['C', '**A now, B\'s feel later (my pick).** A underneath; you only ever see and earn hearts (Choice 4); after you play it, decide whether B is worth it', 'Playable soon; nothing thrown away']],
  'ask': 'A, B or C?', 'ph': 'e.g. C'},
 {'k': 'min', 'h': 'Choice 2 — the smallest hit: ¼ or ⅕ of a heart', 'st': 'you', 'since': S178, 'head': ['', 'Smallest hit', 'Why'],
  'rows': [['Q', '¼ heart (my pick)', 'The hearts already empty in quarters (painted pieces too); easy to read for young players; four hits = one heart'],
           ['F', '⅕ heart', 'Needs hearts drawn in fifths; at 10 health a heart ⅕ is 2 health, about what the weakest hits do now, so it changes little'],
           ['D', '¼ on Hearthside and Wayfarer, ½ on Shieldbearer and Ragnarök', 'The harder levels make every touch count (realm 1 hurts half again more there)']],
  'ask': 'Q, F or D? And above the floor: round to the nearest quarter (my pick) or always up (harder)?', 'ph': 'e.g. Q, nearest'},
 {'k': 'often', 'h': 'Choice 3 — how often the smallest hit comes up (my proposal)', 'st': 'you', 'since': S178, 'head': ['', 'Rule', 'What it gives'],
  'rows': [['1', 'Every hit that lands costs at least the floor: strikes, bites, arrows, spells, traps', 'At your level, the floor decides about 1 hit in 4 in realm 1, 1 in 8 in realm 2, under 1 in 10 after — the weakest critters and light attacks'],
           ['2', 'A block, a dodge, safe time or a ward: nothing (the floor never turns a block into damage)', 'Shields and timing still matter'],
           ['3', 'Things that hurt over time — burning, lava, poison, auras, a boss\'s tick — have no floor per tick: they fill a hidden pouch and take a quarter each time it fills', 'Standing in fire for a second costs what it does now, not ¼ a tick'],
           ['4', 'Going back to easy places high-level: nearly every hit is the floor', 'Old monsters still nick you: ¼ a hit, 80 hits to fall with 20 hearts'],
           ['F2', 'Instead of 1: "fair dice" — a hit under ¼ costs ¼ only sometimes (a 0.1 ♥ hit 40 % of the time, else it glances off with a tink)', 'The same average as today, still never fractions; less predictable'],
           ['F3', 'Instead of 1: the floor only for a monster\'s first hit every 3 s', 'Swarms of tiny things hurt less']],
  'ask': 'Rules 1–4 as proposed, or F2 / F3 instead of 1?', 'ph': 'e.g. 1–4 as proposed'},
 {'k': 'grow', 'h': 'Choice 4 — how you gain hearts', 'st': 'you', 'since': S178, 'head': ['', 'How', 'Effect'],
  'rows': [['G1', 'As now: level-ups (shown as "+½ ♥"), up to 20', 'No balance change'],
           ['G2 (my pick)', 'Level-ups as G1, plus heart pieces: each site\'s relic is a quarter piece (4 = a heart) instead of +3 health, and each realm\'s great guardian leaves a whole heart container', 'A little more health in realms 1–3 (up to +1 heart a realm); something to hunt; still 20 at most'],
           ['G3', 'Only pieces and containers (no hearts from levels; levels give attack, mana and skills)', 'Goes with true hearts (Choice 1 B); a rebalance']],
  'ask': 'G1, G2 or G3?', 'ph': 'e.g. G2'},
 {'k': 'change', 'h': 'Everything else that has to change', 'st': 'later', 'since': S178, 'head': ['#', 'What', 'Where in the game'],
  'rows': [['1', 'The HUD hearts: whole hearts only at full health in quarter steps; past 20 hearts, stays 20 (each worth more) or the cap holds', '21w-hud102 (ZHUD.hearts)'],
           ['2', 'The vitals panel, inventory and save slot: a row of hearts instead of "54 / 54"', '27zj-vitals145, 22c2-inv-vitals, 04d-profiles'],
           ['3', 'The red "-7" over the hero → "−½ ♥" (little heart pieces); healing "+¾ ♥" — this joins the hit-number pick (M1–M10) still open in Combat', '27zzzzE-hitnums176 and every "-"+dmg float (about 25)'],
           ['4', 'One gate for all harm: ZHP.hurt(scene, health, kind) — the floor, the rounding, the pouch — used by monster strikes, touching in sites and the open world\'s animals (whose old subtract rule goes)', '09-monster-engine, 12-scene-dungeon, 10-scene-world'],
           ['5', 'Traps and hazards that take a share of max health (5–20 %) are written in quarters instead (trap ½, fire camp ¼, a fall ¾, the escape\'s wall 2…)', '16f, 12b, 10h, 16d, 16c, 27zzg, 16-scenes-volcano'],
           ['6', 'Over-time harm (burning, lava, poison, auras) → the pouch', '10-scene-world (fire, lava), the monster kits\' zones'],
           ['7', 'Bosses: the "at least 10 % of max" rule becomes hearts (at least ½ ♥ on Hearthside … 1½ ♥ on Ragnarök for a plain hit)', '04g ZDiff.hit, 27zzzu-balance172'],
           ['8', 'Healing in hearts: potions (Red 2 ♥, Elixir 4 ♥…), drain rounds up to a quarter, food, the tavern', '22h-potions, 27zl-fit145, 09-hero-core'],
           ['9', 'Max health snapped to quarter hearts: level-ups, relics, the Giant draught', '10-scene-world, 12-scene-dungeon, 22h-potions'],
           ['10', 'Difficulty levels: their damage factors stay; the floor per level if you pick D', '04g ZDIFF'],
           ['11', 'Rules that read a share of health keep working (the shield lesson at 22 %, the first wolf\'s 25 % floor)', '21t-lessons, 27zzzzO-play177f'],
           ['12', 'Words: potion, armor, Tome, shop and lesson texts that say a health number', 'item texts, 26b, 21t, 22-ui-shops'],
           ['13', 'Old saves: health snapped to the nearest quarter on load (never down to 0)', '04d-profiles'],
           ['14', 'Sandbox ("level 20, 150 health"), the test tools and the tests that check health numbers', '23-sandbox, tests/'],
           ['15', 'Phones and the Steam Deck: two rows of ten hearts must fit the corner', '27zzzzH-mob176c, 21w-hud102']]},
 {'k': 'plan', 'h': 'How I would build it', 'st': 'later', 'since': S178, 'head': ['Step', 'What', 'Size'],
  'rows': [['1', 'ZHP: quarters, the floor, the rounding, the pouch, one switch (?hearts=0 for the old way); every source of harm and healing goes through it', 'one round, with the displays (2) and tests'],
           ['2', 'Displays: HUD, vitals, inventory, save slot, the floats in heart pieces; texts in hearts', 'same round'],
           ['3', 'Hazards and bosses written in quarters; heart pieces and containers (if G2), painted pickups', 'next round'],
           ['4', 'Tune by play: the simulation above re-run on the real build, then your notes', 'ongoing']],
  'p': 'Tests: a new suite (floor, block, pouch, rounding, saves) plus the combat, site and phone suites re-run. The world bake is redone as with any code change.'},
 {'k': 'ideas', 'h': 'More ideas that come with hearts', 'st': 'you', 'since': S178, 'head': ['#', 'Idea'],
  'rows': [['I1', 'Heart pickups: grass, pots and monsters sometimes drop a quarter or a whole heart (bobbing, teal)'],
           ['I2', 'Golden hearts: the Giant draught and some blessings give extra gold hearts on top that go first, instead of +25 % max'],
           ['I3', 'Ward quarters: the shield spell shows blue quarters on the hearts that soak hits'],
           ['I4', 'At one heart or less, the last heart beats and a soft heartbeat plays (can be turned off)'],
           ['I5', 'The bestiary and a monster\'s name tag show its bite: "Bat · ¼ ♥", "Brute · 1 ♥"'],
           ['I6', 'Armor tells you in hearts what it saves on a heavy hit; the floor explains why no armor makes you untouchable'],
           ['I7', 'Hearthside\'s last stand: once per fight, a hit that would end you from more than a heart leaves you at ¼'],
           ['I8', 'The fall screen names the hit: "Felled by a Frost Wolf\'s ½ ♥"']],
  'ask': 'Which ideas to keep?', 'ph': 'e.g. I1, I4, I5'}]})
_add('tTech', {'k': 'desk178', 'h': 'The desktop build now builds itself (Dec 21)', 'st': 'you', 'since': S178, 'up': 'Dec 21',
  'head': ['', 'What happens'],
  'rows': [['npm run dev / npm run dist', 'First pulls the newest web game from GitHub into Zeldara-v4 (fast-forward only; your local changes are never touched), then builds as before. --no-pull skips it'],
           ['GitHub (zeldara-desktop → Actions)', '"Build the desktop game": every night, whenever the desktop code changes, and by hand (Run workflow). It takes the web game\'s newest main, builds the Windows installer and puts it in Releases (the newest 5 kept)'],
           ['Right after each web push (optional)', 'The web repo\'s new "Tell the desktop build" step starts it at once, once you add one secret (steps in the chat); until then it waits for the night'],
           ['Cost (an estimate, not financial advice)', 'About 15 Windows minutes a build, which count double on a private repo: roughly 30 of the 2,000 free minutes a month — about 60 builds a month free']],
  'code': 'cd C:\\Claude\\games\\Zeldara-desktop\ngit push origin main\ncd C:\\Claude\\games\\Zeldara-v4\ngit push origin main',
  'ask': 'After the first nightly build: does the installer from Releases play the same as npm run dev?', 'ph': 'e.g. yes'}, 0)
_add('tTitle', {'k': 'flock178', 'h': 'The geese come as a flock of 8 to 12 (Dec 21)', 'st': 'you', 'since': S178, 'up': 'Dec 21',
  'vids': [['t178_flock', 'One crossing on the title (a flock of ten), each goose on its own wingbeat and glides']],
  'imgs': [['t178_flocks', 'Three crossings, three flocks: 8, 10 and 12 geese']],
  'rows': [['How many', '8 to 12, a new flock each time the title\'s minute comes round (the geese cross once a minute)'],
           ['The shape', 'A V with uneven arms, every bird a little off its place; about one flock in three has a straggler catching up'],
           ['Far flocks', 'A flock further off is a tighter V (its birds are smaller)'],
           ['Coming and going', 'The flock is centered on its path, so the last bird is off-screen before the pass ends'],
           ['Unchanged', 'Each goose\'s own wingbeat and glides; ?flock=0 shows the old V of five']],
  'head': ['', 'Now'], 'ask': 'Right size and shape for the flock?', 'ph': 'e.g. good; a little tighter / bigger birds'}, 0)

# Round 178b (Dec 21, evening): Kris's play-test notes, built.
S178B = '2026-12-22T05:00:00Z'
UPDATED = 'Dec 21 · round 178b (play-test fixes, the Smeltery\'s stream, the bed clips)'
_add('tFix', {'k': 'play178', 'h': 'Your play-test notes of Dec 21, evening — built', 'st': 'you', 'since': S178B, 'up': 'Dec 21',
  'imgs': [['s178_boss', 'Quillmoth, the Page Warden, now half again larger (a test shot: the hero was placed beside it to check you can walk)'], ['s178_stairs', 'The stairs now say [Tab] and wait for it']],
  'head': ['Your note', 'What was wrong', 'Now'],
  'rows': [['Pulsing white lines', 'The lakes\' and marsh\'s "lapping shore" was a white foam line breathing in and out along every bank (and a white rim on the sea)', 'Gone: only a soft darker breath of the water at the bank; the sea keeps its rolling waves (?foam=1 shows the old look)'],
           ['The old hall in your home', 'The cottage\'s right wall still had the doorway to round 145\'s second room, which had no way out of its own', 'No doorway, no prompt; nothing can send you there; a save standing in it opens your cottage. Trophies and relics are untouched (the Relic Hall shows them)'],
           ['Spinning rune circle on the loading screen', 'Round 144\'s ring, bottom right', 'Removed (both loading screens)'],
           ['The first wolf, far from the sheep', 'The lamb stood 6 tiles right of the pen, the wolf 2 beyond', 'The lamb just outside the pen among the sheep (2½ right, 1½ down); the wolves come at it from right beside it; the arrow points there'],
           ['The first wolf appearing and disappearing', 'Not seen in the test browser (a 70-frame fight, no change)', 'A guard holds the lesson wolf drawn and whole every frame while it lives — tell me if you still see it, and where'],
           ['The Keeper\'s name pulsing ~5 Hz', 'The "life layer" squashed and stretched every walking monster 6 % about three times a second — large on a big figure — and the "⚜ The Keeper" label rode on it', 'Big foes (bosses, guardians, the Keeper, Alphas, elites) only breathe now; others bounce half as much and slower; the label keeps one height'],
           ['Secret room seen on the map before its door', 'The fog lifted in a circle round you, through walls', 'A hidden room\'s cells stay unexplored (map, minimap, the screen\'s darkness) until its door opens'],
           ['Floors load slowly', 'Building the floor (layout and painting) ~0.3 s of ~1.4 s', 'The floor below (and above) is built in the background a few seconds after you arrive and used when you take the stairs'],
           ['Stairs take you before Tab', 'Round 147\'s walk-on stairs', '[Tab] to go up or down, as everywhere (same seal, crowd and warden checks, same fade)'],
           ['More indoor light; the shadows follow you', 'Your light was the room\'s main light, and the auto-exposure re-read the screen every 3 s, so the whole room shifted as you walked', 'Torches every 5 tiles of wall (up to 26 a floor, was 14), up to 9 wisps (was 5); your light smaller and softer (260 / 0.7); the exposure settles in the first seconds on a floor, then holds'],
           ['Magister Quillon\'s pixel-art circles', 'Some boss moves still drew bare shapes: the darts (little yellow dots), the snares (a yellow circle with a dark rim), the stagger stars, the boss rigs\' motes and embers, the boss-move warning ring, the monsters\' dust and charge dots', 'Every one wears a painted piece now (mote, snare, smoke, ember, ring, warning circle) — for all bosses and monsters'],
           ['Quillmoth: stuck at the fight\'s start, too small', 'The monster block read a boss "hurt rig" that side-site guardians do not have: every step threw, so you could not move', 'Fixed for every boss without a rig; the twelve side-site guardians drawn half again as large (until their own paintings, r175g)'],
           ['The loading tips', 'Said three save slots, and more had gone stale (Esc\'s panel, the elements, Mira\'s trays)', 'One list (27zzzzS-tips178), facts read from the game where they can be (the slots: six); a test checks them each round, and a skill keeps them current']],
  'ask': 'Play them through: anything still off?', 'ph': 'e.g. the lake looks right; the wolf still flickers at …'}, 0)
_add('tMine', {'k': 'smelt178', 'h': 'The Smeltery at its right size, with its own stream (Dec 21)', 'st': 'you', 'since': S178B, 'up': 'Dec 21',
  'imgs': [['s178_smelt', 'The Smeltery now (300 px tall, was 483), moved a little south off Nell\'s pier, and its stream: from a spring in the meadow, past the wheel, into the lake']],
  'rows': [['Size', '300 px tall — between the tavern (197) and the Relic Hall (397)', 'built'], ['Place', 'A few tiles south of where it was: it stood on Nell\'s fishing pier; it now needs room for the whole building, clear of the village floor', 'built'],
           ['The stream', 'Carved into the world: a spring a dozen tiles off, two tiles wide, winding past the wheel into the lake; a road it crosses becomes a bridge; shallow — you can wade it', 'built'],
           ['The turning wheel', 'The Smeltery painted without its wheel, the wheel alone face on (the game turns it, squashed to the three-quarter view, faster while smelting), the flume, the spring, a footbridge — asked (r178s, one sheet)', 'run r178s'],
           ['The ruin', 'Keeps its broken wheel, still', 'built']],
  'head': ['', 'What', 'State'], 'code': 'cd C:\\Claude\\games\\Zeldara-v4\n.\\tools\\sprites\\paint.ps1 -List r178s',
  'ask': 'Size right? The stream where you want it?', 'ph': 'e.g. a touch bigger; the stream from the north'}, 0)
_add('tAnim', {'k': 'bed178', 'h': 'Going to bed, sleeping, getting up — asked (wave B)', 'st': 'run', 'since': S178B, 'up': 'Dec 21',
  'rows': [['B1 · bed_in', 'Each hero beside the painted bed: turns back the blanket, climbs in, lies down, closes the eyes', 'start pictures made on your PC'],
           ['B2 · sleep', 'Asleep, breathing (a loop) — from the last frame of bed_in', 'after B1'], ['B2 · bed_out', 'Wakes, sits up, stretches, climbs out and stands ready — from the same frame', 'after B1']],
  'head': ['Clip', 'What', 'State'], 'p': 'Six clips in all (about $1.70, an estimate — not financial advice). Run B1, then the chain step, then B2.',
  'code': 'cd C:\\Claude\\games\\Zeldara-v4\n.\\tools\\anim\\anim_run.ps1 -Wave B\npython tools\\anim\\anim_bed.py --chain\n.\\tools\\anim\\anim_run.ps1 -Wave B'}, 0)


# Round 178c (Dec 21, night): Kris's play-test notes — the harbor, the Hall of Deeds, the Relic Hall, the fjord and the Gilded Adit.
S178C = '2026-12-22T07:00:00Z'
UPDATED = 'Dec 21 · round 178c (harbor screen, Hall of Deeds, Relic Hall, the fjord and the adit)'
_add('tFix', {'k': 'play178c', 'h': 'Your play-test notes of Dec 21, night — built', 'st': 'you', 'since': S178C, 'up': 'Dec 21',
  'imgs': [['s178c_lines', 'The grass and shore at the harbor with the stair-step light lines gone (?lines=1 shows them again)'], ['s178c_harbor', 'Tab at the harbor: where the longboat goes, with a short description of each'],
           ['s178c_deeds', 'The Hall of Deeds: the altar lower, the trophies standing in its four gold rings'], ['s178c_behind', 'Behind a pillar now: it hides you, and your light-blue outline shows where you are'],
           ['s178c_relic_out', 'The Relic Hall beside your home, from the first day, with a door'], ['s178c_relic_in', 'Inside: the trophy wall, the three tables for your relics, the hall chest'],
           ['s178c_fjord', 'Greyhollow Fjord: the pictures at 0.6 of their old size, and the mountain wall (cliff you cannot cross, grey on the map) round the mine\'s mouth'],
           ['s178c_pick', 'The Gilded Adit\'s door: "How hard?" over the mine\'s picture (its own backdrop asked: ss_back_adit)']],
  'head': ['Your note', 'What was wrong', 'Now'],
  'rows': [['Turning colours (pale green-white)', 'Glows that copy a building\'s picture — the story glow\'s wash, the crypt door\'s pulse — sat in front of the street: the wash 1000 px of depth in front of its building, the crypt\'s pulse left behind when the crypt was re-sorted. Standing at the door, you were drawn under them', 'Each sits just on its own picture now, so you are always in front of it'],
           ['White stair-step lines in grass and sea', 'Four painted light bands (the wet band, the terrace edge, the overhang lip, the shore band) drawn along the edges between two kinds of ground', 'Not drawn (?lines=1 for the old look)'],
           ['Disappearing behind the harbor', 'The harbor hut was not solid where it is drawn', 'Its painted shape is solid: you stop in front of it'],
           ['Tab at the harbor', 'It sailed at once', 'A screen of every voyage from this realm\'s harbors: its picture, kind, the crossing, been-there, what you will find; 16 backdrops asked (r178h)'],
           ['Meat on the island', 'The isle had no Tab for it', '[Tab] Pick up Roast Meat'],
           ['Butterflies choppy', 'Three or four frames each', 'Gemini clips asked for the butterfly, dragonfly, crow, gull and bats (title_gemini, about $1.40 — not financial advice); they join the game when they are in'],
           ['Hall of Deeds: altar, pillars, door', 'One painting: the hero was drawn over its pillars and its front wall, the pillars were solid from cap to foot, the altar sat against the tapestry', 'Pillars and the front wall cut out and stood up again: walk behind them (outline shows you); only their feet are solid; you walk to the door, not onto the wall; the altar 105 px lower with the trophies in its rings'],
           ['Dialogue boxes start bottom right', 'The death screen\'s "zdIn" animation had the same name as the dialogue box\'s and replaced it', 'Renamed: the box rises in place'],
           ['The Relic Hall missing', 'Only a picture, from the village\'s second stage, with no door', 'A building beside your home from day one: the old second room inside (trophy wall, three tables, chest); out the bottom to the village'],
           ['Leaves in the crypt and indoors', 'The realm\'s theme layer (CSS ovals over the whole page) was hidden in only three places', 'Shown only out in the world or on an isle — never indoors, underground, in a site, or behind a door\'s choice — and the leaves are the painted leaves'],
           ['Level Up (sandbox)', 'Gave level × 100 XP; a level has needed 300 × level since round 121', 'Gives what the level needs'],
           ['The fjord', 'Pictures too large; no mountains', '0.6 of the size; a mountain wall at the fjord\'s head and shoulders'],
           ['The ore lift\'s balance game', 'Weird', 'Gone: Tab at the lift and you ride up'],
           ['Stuck at the adit\'s door; no picture', 'The picker sat on black', 'The mine\'s picture behind it; I could not make it stick in the test browser (Enter went in after 5 s, the floor building) — tell me if it still does'],
           ['Stall at the Keeper', 'Not reproduced; the likeliest cause is round 178\'s next-floor build in the background — one long step a few seconds into each floor', 'Off (?preload=1 to try it)'],
           ['Rails on walls, carts and stones you walk through', 'The adit\'s pieces went on any floor tile under a wall, at 0.6 of a big picture, and nothing was solid', 'Rails lie flat on open floor (under you); carts, rubble, timbering and the vein stand against rooms\' back walls (never a corridor or doorway), sized, solid at their foot, and hide you with your outline']],
  'ask': 'Play them through: anything still off?', 'ph': 'e.g. the hall feels right; the fjord mountains should go further south'}, 0)
_add('tFix', {'k': 'sandbox178', 'h': 'The sandbox: the fjords, and what could go (Dec 21)', 'st': 'you', 'since': S178C, 'up': 'Dec 21',
  'p': 'Built: a "⛏ Fjords & mines" button after the Spirit Saga button opens a row — Mira, the fjord, the adit, Ulla, the Smeltery, the tray. Suggestions to make the sandbox less cluttered (nothing removed until you say):',
  'head': ['Button(s)', 'Why', 'Suggest'],
  'rows': [['→ Grasslands / Wetlands / Highlands / Ashlands', 'Old region names', 'Rename to Gildenmark / Fernheim / Cragland / Cinderheim'],
           ['Give Horse', 'All Mounts does it', 'Remove'], ['Terrain edges toggle', 'Edges were settled in round 170', 'Remove'],
           ['Object / Building size trials', 'Sizes are set', 'Remove'], ['Death-screen buttons', 'Kept for a test long done', 'Move under Test tools'],
           ['Element test, Spawn All Monsters, Run Full Bot', 'Developer tools', 'Move under Test tools'],
           ['Sky Port row', 'Sky ports were cut in round 173', 'Remove'],
           ['Unlock Volcano Quest + 4 Keys, → Big Volcano, → Next Mini-Volcano', 'Old names', 'Rename to the forges and the gate of Muspelheim'],
           ['Complete All Quests', 'Breaks the story order', 'Move under Test tools'],
           ['Everything else', 'One long list', 'Group: Travel · Give · Story jumps · Test tools · Display']],
  'ask': 'Which of these should I do?', 'ph': 'e.g. all; keep Give Horse'}, 0)

# ── Run: what still needs you, checked on your PC (Dec 22) ──
S178D = '2026-12-22T16:40:00Z'
UPDATED = 'Dec 22 · what still needs you (checked on your PC)'
for _s in _tab('tRun')['sec']:
    if _s['k'] in ('pend176c', 'pend177'): _s['st'] = 'built'
_add('tRun', {'k': 'pend178', 'h': 'What still needs you — checked on your PC (Dec 22)', 'st': 'run', 'since': S178D, 'up': 'Dec 22',
  'p': 'Checked file by file on your PC, Dec 22 16:30. This section is the one list: each round it is re-checked and replaced, and every older "pending" section is closed.',
  'head': ['Request', 'State', 'Next'],
  'rows': [['Paintings r176c, r178, r178s, r178h', 'All painted; taken into the game Dec 22 (36 pictures of round 178 are new in the game: 16 voyage backdrops, the adit\'s door, the Smeltery\'s wheel, 18 Bergmaster panels)', 'nothing'],
           ['Hero clips, wave H (incl. Meteor and Time-slow with the staff)', '126 of 126 made', 'nothing'],
           ['Wave G', '45 of 45', 'nothing'], ['Wave B (bed)', '6 of 6', 'nothing'],
           ['Saga clips (basket, raised, eyes)', 'made', 'nothing'], ['Title fish (5)', 'made', 'nothing'],
           ['Creature clips', 'butterfly made; dragonfly, crow, gull, bats not', 'run the command below'],
           ['Wave M (mage-tower masters)', '68 of 80; 12 left (rift lich 2, soul drinker 5, star sorcerer 5) — about $3.40–4.80, an estimate, not financial advice', 'run, one a day is fine'],
           ['Waves C, I, F, E (castle wardens, island bosses, forge masters, bosses)', '0 of 68 / 74 / 126 / 161 — start pictures ready; about $19–27, $21–30, $35–50, $45–64 (estimates)', 'later, when you choose'],
           ['Harbour as one painting per stage (r174, 3 sheets)', 'Never sent; the village harbour is drawn from its pieces now', 'not needed unless you want it']],
  'code': 'cd C:\\Claude\\games\\Zeldara-v4\n.\\tools\\title\\title_gemini.ps1 -Only crit_dragonfly,crit_crow,crit_gull,crit_bats\n.\\tools\\anim\\anim_run.ps1 -Wave M\ngit push origin main',
  'ask': 'Anything here you ran that still shows as not done?', 'ph': 'e.g. I ran the crow clip twice'}, 0)


# ── The deep play-test (Dec 22): the first run, against the Game Bible ──
S1222 = '2026-12-22T18:30:00Z'
UPDATED = 'Dec 22, evening · the builds caught up: Gemini flyers, the bed and the Bergmaster cut-scenes in the game; guardians and mage masters cut (Deep test tab) · Dec 22 · the first deep play-test, and the spells rebalance'
THEMES.insert(0, {'id': 'tPT', 's': '🧪 Deep test', 't': 'The nightly deep play-test against the Game Bible', 'b': 'Each run tests your past notes (§R of the Game Bible, docs/game-bible.md), what the newest commits changed, and a rotation that covers every element within a week. Newest run first; every finding has its picture and a feedback box.', 'sec': [
 {'k': 'fb1222', 'h': 'Your picks of Dec 22, evening — what is built, what waits on a clip', 'st': 'you', 'since': '2026-12-22T18:30:00Z', 'up': 'Dec 22', 'p': 'Read from your Lab answers at 21:40. Built and tested in the test browser:', 'head': ['Your pick or note', 'Now'], 'rows': [['Spells: P1, P2 (first bolt the most), P3, P4, P6', '**Built** (27zzzzZE). Bolts fly where you aim; only Arcane Burst keeps a gentle curve (¼ of the old). Multi-bolt spells share their power — Arcane Burst ¾ · ½ · ¼ in firing order, the fans (Ice Shards, Stone Spikes) 0.7 in the middle and 0.4 at the sides, Soul Drain ¾ then ½. Damage per mana: Arcane Burst 3.45 → **2.0**, Ice Shards 5.1 → **1.55**, Stone Spikes 5.6 → **1.6**, Fireball 1.27 → **1.53**, Soul Drain 4.1 → **2.0**, Starfall 8.1 → **4.0**. Bosses and guardians resist a quarter of Arcane Burst. Mana in a fight 1.5 → **1.0** a second. `?spells1222=0` plays the old way.'], ['Title geese: overlapping, one far behind, come more often', "**Built** (27zzzzZC). The V is laid out from a goose's own size and nothing ever overlaps (checked every 0.1 s over two minutes of flocks: 23,611 pairs, none touching). The straggler starts up to a body-width behind and catches up over the first half of the crossing. Three crossings a minute instead of two — geese, cranes, geese (both kinds of flock stay), each 14–16.5 s, so they fly about a third faster."], ['Deep test run 1: "all look good"', "The suggestions are done: the jeweler's floor is a warm parquet; the fjord camp by the cliff moves into open land. The Relic Hall painting needs your paint run (its own box below)."], ['Flyers: 5 moves each, flowing into one another at random', '**Asked:** four more moves per creature (turn left, turn right, glide or soar, and one of its own), each starting and ending in the painted pose so any can follow any — 20 clips (about $5.60, an estimate, not financial advice). Once they are in, I cut them and the game plays them in a random order.'], ['Bed: Zoldor shrinks, Zola is terrible, no pillars or canopy', "**Retired** the canopy clips — the house has its own bed back and the old sleep plays meanwhile. New start picture for **Zoldor first**: the home's own bed (no canopy), Zoldor at his in-game size beside it (0.6 of the bed's length — he was 0.85, too big to lie in it, which is why Gemini shrank him), and a prompt that keeps him the same person and size throughout. After his three clips look right, Zola's are made to match."], ['Hearts: C, Q, rules 1–4, G2 (maybe) with painted heart pieces, ideas I1–I8', "**Next build** (steps 1–2 of the plan: hearts on top of today's math, the ¼ floor, the pouch, every display in hearts, ?hearts=0 for the old way), then the heart pieces (painted) and the ideas."]], 'imgs': [['fb1222_geese', 'Five moments of the new flocks: a V of 8–12 geese laid out by their own size, and the line of three cranes'], ['fb1222_bed', "Zoldor's new start picture: the home's own bed, and Zoldor at his size in the game"], ['fb1222_jeweler', "The jeweler's warm parquet floor"]], 'code': 'cd C:\\Claude\\games\\Zeldara-v4\n.\\tools\\anim\\anim_run.ps1 -Wave B\n.\\tools\\title\\title_gemini.ps1 -Only crit_butterfly_bankl,crit_butterfly_bankr,crit_butterfly_glide,crit_butterfly_hover,crit_dragonfly_bankl,crit_dragonfly_bankr,crit_dragonfly_dart,crit_dragonfly_tilt,crit_crow_bankl,crit_crow_bankr,crit_crow_glide,crit_crow_climb,crit_gull_bankl,crit_gull_bankr,crit_gull_soar,crit_gull_flap,crit_bats_swirl,crit_bats_scatter,crit_bats_dive,crit_bats_drift', 'ask': 'Spells, geese, floor and fjord right in the game? The bed start picture right before you run it?', 'ph': 'e.g. spells feel fair; geese good; start picture good'},
 {'k': 'f1222_roll', 'h': 'Run 1, finding 4 — rolling with an arrow held (your note)', 'st': 'you', 'since': '2026-12-22T18:30:00Z', 'up': 'Dec 22', 'p': 'Not reproduced in the test browser (rolled with ←, A, ↑ and W held). Two safety nets were added: the roll key is caught even while an arrow is down, and a roll that did not happen on press happens on release.', 'ask': 'Does rolling with an arrow held work on your PC now?', 'ph': 'e.g. works / still fails with ← held'},
 {'k': 'f1222_relic', 'h': "Run 1, finding 9 — the Relic Hall's room is bare", 'st': 'you', 'since': '2026-12-22T18:30:00Z', 'up': 'Dec 22', 'p': 'Plain walls and three empty tables. Suggestion: one painted room like the Hall of Deeds — a trophy wall, glass cases for each relic, banners of the four realms (one sheet to paint).', 'ask': 'Paint the Relic Hall room as suggested, or something else?', 'ph': 'e.g. yes, as suggested'},
 {'k': 'f1222_night', 'h': 'Run 1, finding 10 — night on the Green looked washed green', 'st': 'you', 'since': '2026-12-22T18:30:00Z', 'up': 'Dec 22', 'p': 'In the test browser (software drawing) night on the Green was hardly dark and tinted green. It may only be the test browser.', 'imgs': [['pt1222_night', 'Night on the Green in the test browser']], 'ask': 'How does night on the Green look on your PC?', 'ph': 'e.g. fine / too green / too bright'},
 {'k': 'f1222_floors', 'h': 'Run 1, finding 11 — clover-grass floors inside realm towers and the Gilded Adit', 'st': 'you', 'since': '2026-12-22T18:30:00Z', 'up': 'Dec 22', 'imgs': [['pt1222_tower', "A realm tower's first floor: clover grass inside a palace"]], 'head': ['', 'Floors'], 'rows': [['A', 'Keep as they are'], ['B', 'Stone for towers and castles, packed earth and planks for mines (my pick)'], ['C', "Each realm's own floor (Gildenmark stone, Fernheim moss-stone, Cragland slate, Cinderheim basalt)"]], 'ask': 'A, B or C?', 'ph': 'e.g. B'},
 {'k': 'f1222_fjord', 'h': "Run 1, finding 12 — a foe on the fjord's cliff band", 'st': 'you', 'since': '2026-12-22T18:30:00Z', 'up': 'Dec 22', 'p': "**Fixed** (27zzzzZD): on a fjord, a monster camp whose ground is blocked moves to the nearest open land (its whole 5 × 5 square clear), and any foe left on blocked ground moves to the nearest open tile. In the test, Greyhollow's second camp moved two tiles off the cliff edge.", 'ask': 'Right when you sail there?', 'ph': 'e.g. yes'},
 {'k': 'f1222_jeweler', 'h': "Run 1, finding 13 — the jeweler's white floor was very bright", 'st': 'you', 'since': '2026-12-22T18:30:00Z', 'up': 'Dec 22', 'imgs': [['fb1222_jeweler', 'Now: a warm herringbone parquet']], 'ask': 'Better, or another floor?', 'ph': 'e.g. better / darker wood'},
 {'k': 'cu1222', 'h': 'The builds caught up — Dec 22 (everything made but not yet in the game)', 'st': 'you', 'since': S1222, 'up': 'Dec 22',
  'ask': 'Flyers, bed and mine cut-scenes right in the game? Zoldor getting up: keep it reversed, or a new clip? Guardians (G) and mage masters (M): into the game?',
  'ph': 'e.g. flyers good; new clip for Zoldor; G and M in',
  'p': 'Checked on your PC at 18:07: every Gemini clip you ran is in (wave B 6/6, G 45/45, M 80/80 — the star sorcerer finished — and the five flyers). What was still waiting to be cut or hooked up is now done:',
  'head': ['What', 'Made', 'Now'],
  'rows': [['The flyers (butterfly, dragonfly, crow, gull, bat swarm)', '5 Gemini clips, Dec 22', '**In the game.** Cut into smooth loops (16–47 frames at 24 a second, `tools/critters/crit178_cut.py`, Gemini\'s pink motion arcs taken off); the world\'s butterflies, dragonflies, crows and gulls and the void\'s bat swarm use them, each at its painted size and keeping its own flight (gulls hold their wings out while gliding). `?crit=0` shows the old frames.'],
           ['Going to bed, asleep, getting up (wave B)', '6 clips', '**In the game.** Cut again at 12 frames a second (`tools/anim/bed178_pack.py`). Your home\'s bed is now the canopy bed the clips were made with, so the strip lies exactly over it. Zola: all three as made. **Zoldor\'s getting-up came back as a different man** (Gemini drew a new face and clothes once he was under the blanket), so for now he gets up with his going-to-bed played backwards. `?bed=0` shows the old sleep.'],
           ['The Bergmaster cut-scenes (18 panels)', 'painted, round 178', '**In the game**, with lines: *Before the walls* the first time you land on Greyhollow, *The mountain wakes* when Ulla is freed, *The first smelt* after the first ingot, *The four masters* once all four Bergmasters are home (the later realms). Each plays once; a save already past a step shows it the next time you play. `?minecut=0` turns them off.'],
           ['Guardians (wave G) and mage masters (wave M)', '45 + 80 clips', '**Cut** (all 125 moves) — the contact sheets are below. Like the heroes\' moves (wave H), they go into the game after your look.'],
           ['The five fish jumps, the three saga clips, the Smeltery wheel', 'earlier', 'Already in the game (177c and 359f697); re-checked, nothing to do.']],
  'imgs': [['cu1222_crit', 'The five flyers\' loops as the game plays them (24 a second)'], ['cu1222_critw', 'In the world: Gemini butterflies on the reeds and dragonflies by the lake'],
           ['cu1222_bed', 'Zola and Zoldor: into bed, asleep, getting up (Zoldor\'s getting-up is his going-to-bed reversed)'], ['cu1222_bedh', 'In your home: climbing in, asleep, getting up, rested — over the canopy bed'],
           ['cu1222_mc', 'The mountain wakes, panel 1 of 4, as it plays'], ['cu1222_G', 'Wave G — the eight guardians, 45 moves (half size)'], ['cu1222_M', 'Wave M — the sixteen mage masters, 80 moves (half size)']],
  'p2': '**If you want a new clip for Zoldor getting up:** say so here and I will set up a better start picture (his face showing) and give you the one command to run.'},
 {'k': 'pt1222', 'ask': "Run 1's fixes and open findings: right? Anything it missed, or a look you want changed?", 'ph': 'e.g. roll still fails on my PC; leave the clover floors', 'h': 'Run 1 — Dec 22 (commit 62939a8)', 'st': 'you', 'since': S1222, 'up': 'Dec 22',
  'p': '**Tested:** about 55 checks over 40 elements and 33 of your past notes (R rows), plus the long flow "every building in and out" (14 buildings, all in and out, leaves hidden inside, the HUD back after). Seven play sessions in the test browser, about 130 screenshots looked at. **Findings:** S1 0 · S2 4 (3 fixed tonight, 1 from your notes still open: the spells) · S3 8 (3 fixed) · S4 2. **Fixes:** on the branch playtest/2026-12-22 (see the commands).',
  'imgs': [['pt1222_esc', 'S2, fixed — Esc on the harbor\'s voyage screen opened the pause panel on top of it (the screen stayed up behind)'], ['pt1222_sidesite', 'S3, fixed — a one-floor side tower said "free the captive craftsman. Reward: next region + 2 rings"'],
           ['pt1222_interiors', 'Every building in and out — passed; the Relic Hall (bottom middle) is bare next to the others (S3, suggestion)'], ['pt1222_deeds', 'The Hall of Deeds: going out through the door, hidden behind it with your outline — passed'],
           ['pt1222_door', 'Your colour at every lit door (14 buildings, the crypt) — passed: no glow drawn over you'], ['pt1222_keeper', 'The Keeper\'s name holds still (±1 px over 30 frames) — passed'],
           ['pt1222_boss', 'Quillmoth: 127 px tall, you can walk beside it — passed'], ['pt1222_tower', 'A realm tower\'s first floor: clover grass inside a palace (S3, a look to decide)'],
           ['pt1222_night', 'Night on the Green in the test browser: washed pale green, hardly dark (S3, to check on your PC)'], ['pt1222_fjord', 'Greyhollow: the mountain wall, the pictures at size — passed; a foe standing on the new cliff band (S3)']],
  'head': ['#', 'Sev', 'Element · note', 'What was seen', 'Now'],
  'rows': [['1', 'S2', 'B6 · R-1, R-2, R-47', 'Your colour at doors and the crypt', 'passed (no glow over you anywhere)'],
           ['2', 'S2', 'A10, F1 · new', 'Esc on the voyage screen opened the pause panel on top of it', 'fixed: the door screens are on the pause list, Esc closes them'],
           ['3', 'S2', 'D16 · R-64 (your note)', 'Oswin\'s first-walk figure was put beside you wherever you were, even at a tower', 'fixed: outside the village he waits at his guild\'s door; the rule is in the Bible'],
           ['4', 'S2', 'B5 · R-65 (your note)', 'Roll with an arrow held', 'not reproduced (rolled with ←, A, ↑, W held); two safety nets added — tell me if it still happens'],
           ['5', 'S2', 'G12 · R-66 (your note)', 'Spells too strong, always hit', 'proposal below, for you to pick'],
           ['6', 'S2', 'L8 · new', 'The world bake went stale when the round-178 paintings were taken in (a new game would have built the world again, slowly)', 'fixed: re-baked'],
           ['7', 'S3', 'E1 · new', 'Side towers, mage towers and castles all said the realm tower\'s words at the door and in the Tome', 'fixed: each says what it is'],
           ['8', 'S3', 'F1 · new', 'The voyage list said "Castle isle · — a castle isle: its skill"', 'fixed'],
           ['9', 'S3', 'D5 · new', 'The Relic Hall\'s room is bare (plain walls, three empty tables)', 'suggest: one painted room like the Hall of Deeds — a trophy wall, glass cases, banners (one sheet)'],
           ['10', 'S3', 'D17, C11 · new', 'Night on the Green: washed green, hardly dark (test browser draws in software)', 'to check on your PC'],
           ['11', 'S3', 'E3 · new', 'Realm towers and the adit have clover-grass floors inside', 'a look to decide: keep, or stone/plank floors per kind'],
           ['12', 'S3', 'F5 · new', 'A foe stood on the fjord\'s new cliff band', 'next: move spawns off cliff tiles'],
           ['13', 'S4', 'D3', 'The jeweler\'s white floor is very bright', 'idea: a warmer tile'],
           ['14', 'S4', '—', 'Painted and made but not in the game yet: the bed clips, wave M, the saga clips, the title fish, the butterfly, the 18 Bergmaster panels', 'my next work (cutting and hooking them in)']],
  'p2': '**Passed (looked at):** the dialogue box rises in place (R-39), Level Up (R-44), the harbor stops you in front (R-5), the voyage screen (R-6), the leaves only outdoors (R-20, R-21 — inside all 14 buildings, the site door, the site), the stairs wait for Tab (R-28), floor change 4.7 s and first floor 8.5 s in the test browser (E2 — slow machine), the secret room hidden (R-30), leaving a site (E10), the Smeltery 304 px (R-23), the sandbox\'s fjord row (R-45), the tips (7/7), no foe inside walls (R-54), no console errors in any session.',
  'ask': 'Anything here you see differently when you play?', 'ph': 'e.g. the night looks fine on my PC; do the Relic Hall painting'},
 {'k': 'spells1222', 'h': 'Spells: why they feel overpowered, and how to rebalance (your note, Dec 22)', 'st': 'you', 'since': S1222, 'up': 'Dec 22',
  'p': 'Your note: "arcane burst is overpowered and seems like many spells are overpowered … too powerful with letting u always hit monsters". The numbers today (after round 102: mana ×2, cooldown ×3 but at least 2.5 s, power ×2.5):',
  'head': ['Realm', 'Spell', 'Mana', 'Cooldown', 'Damage / cast', 'Per mana', 'Aim'],
  'rows': [['1', 'Arcane Burst', '20', '2.5 s', '68 (3 × 23)', '3.4', 'homing'], ['1', 'Fireball', '30', '3.6 s', '38 + splash', '1.3', 'homing'], ['1', 'Thorn Snare', '20', '3.0 s', '33 + root', '1.6', 'homing'], ['1', 'Frost Bolt', '16', '2.5 s', '30 + freeze', '1.9', 'homing'],
           ['2', 'Ice Shards', '28', '3.3 s', '143 (3 × 48)', '5.1', 'homing'], ['2', 'Lightning Chain', '24', '3.0 s', '45 × up to 3', '1.9', 'homing'], ['2', 'Tidal Wave', '32', '4.8 s', '55, pierces', '1.7', 'homing'],
           ['3', 'Stone Spikes', '40', '4.8 s', '225 (3 × 75), pierce', '5.6', 'homing'], ['3', 'Void Orb', '36', '5.4 s', '70, pierces', '1.9', 'homing'],
           ['4', 'Starfall', '68', '9.6 s', '550 (5 × 110)', '8.1', 'lands where aimed'], ['4', 'Soul Drain', '44', '4.2 s', '180 (2 × 90) + heal', '4.1', 'homing']],
  'p2': '**Why they always hit:** every bolt spell picks the strongest foe within 60° of where you face and steers onto it in flight (ZSEEK, round 47), and the target ring (round 129) aims it too — in round 64 you said spells should not auto-focus. **Why Arcane Burst stands out:** its three bolts each carry the tome\'s full power (the others carry it once), it has no element (so no foe resists it), and it costs the least. The same three-bolt rule makes Ice Shards and Stone Spikes twice their realm-mates.\n\n**Suggestions (pick any):**\n- **P1 Aim, not homing:** bolts fly straight where you aim; the ring still sets the direction when you cast, but nothing steers in flight. Keep a gentle curve (about a quarter of today\'s) only on Arcane Burst as its identity.\n- **P2 Split the power of multi-bolt spells:** 3 bolts share 1.5× the tome\'s power (Arcane Burst 68 → 34 a cast if all hit; Ice Shards 143 → 72; Stone Spikes 225 → 112).\n- **P3 One damage-per-mana line per realm:** about 1.8–2.2 per mana for single-target spells, 1.4–1.7 for area ones; Starfall stays the big finisher at about 4 per mana.\n- **P4 Arcane gets an element:** "arcane" — no foe weak to it, guardians and bosses resist 25 %.\n- **P5 A short cast:** 0.25 s before the bolt leaves (you slow while casting); monsters can step out of slow bolts.\n- **P6 Mana as the limit:** regeneration in a fight 1.5 → 1.0 per second; gear still adds up to +2.5.\n\nMy pick: P1 + P2 + P4 now (they fix "always hit" and Arcane Burst), then P3 with a play-test; P5 and P6 only if spells still dominate.',
  'ask': 'Which of P1–P6?', 'ph': 'e.g. P1, P2, P4'}]})


import json
# Round 177g (Dec 21–22): the Play-test tab (speed, balance, the look; daily play-test results). Second tab.
if not any(t['id'] == 'tPlay' for t in THEMES):
    THEMES.insert(1, json.loads('{"id": "tPlay", "s": "Play-test", "t": "Play-test review — speed, balance and the look", "b": "Every play-test pass also measures load times and lag, watches the balance and looks for anything off, including the lighting. Plain fixes are made straight away; the choices that are yours are here.", "sec": [{"k": "pass178b", "h": "Daily play-test, Dec 22 (round 178b): web + PC", "st": "built", "since": "2026-12-22T15:00:00Z", "up": "Dec 22", "p": "Web pass on the live build (1440 × 813, cloud browser) and the PC\'s first daily pass (summary in zeldara-desktop test-results/2026-12-22/pass-01).", "head": ["What", "Found", "Now"], "rows": [["New Game on the web", "Works: hero picker → Begin Quest → the Green; Oswin\'s lesson starts", "fine"], ["PC pass: \\"New Game broken\\" at 1920 × 1080 and phone", "The test script clicked the title\'s New Player button at a fixed spot that only lines up near an 800 px tall window; the game is fine", "runner fixed in zeldara-desktop PR #1 (draft)"], ["PC pass: Continue timed out", "Same cause (no save was made)", "same PR"], ["XP bar says 0 / 100 to level 2", "Still live (the real need is 300)", "fix in PR #5"], ["Draw calls read 0 in the speed readout", "Still live", "fix in PR #5"], ["Labels on the Green", "\\"[Tab] The Runestone Green\\" sits on top of Master Oswin\'s name at the start", "to look at"], ["PC pass: 817 visible monsters at the Green (Deck size)", "Very high for the village; may explain night fps 22 → 5 there (lights and life layer switch off at 12 fps)", "to check on the next pass"], ["PC pass: title 6.9 s at 1920 × 1080", "b00.webp still fetched twice (5.0 MB and 2.7 MB); PR #5 drops the unused 2.7 MB set", "fix in PR #5"]]}, {"k": "passweb", "h": "Web play-tests after each push, at low cost (plan)", "st": "you", "since": "2026-12-21T18:30:00Z", "up": "Dec 21", "p": "Your direction (Dec 21): web passes only for now, as deep as possible without large usage, and only after you push. The PC loop is stopped. **Why the PC loop cost so much:** one long Claude session on your PC re-read its whole conversation (about 285,000 tokens) at every step — about 7 million tokens for one pass. Playwright, the browsers and the builds cost nothing. All figures below are **estimates**; the first real pass gives the true number.", "head": ["", "Web pass (planned)", "What it does"], "rows": [["Trigger", "A check each hour: is there a new production deploy on Vercel since the last tested commit?", "If not, it stops at once (a very small run). If yes, a pass starts"], ["Scope", "Only what changed: the pass reads the list of changed files first and aims its checks there", "Plus a fixed short core: title, Continue, the Green by day and at dusk, one site floor"], ["Sizes", "Desktop 1440 × 813 and narrow 500 × 900 in the cloud browser", "The cloud browser can\'t go narrower than 500 px or test touch"], ["Speed", "Page and asset sizes from a local build, compared with the last pass; time to title and to the world", "No real frame rates: the cloud browser draws without a graphics card"], ["Balance", "XP, gold and level after a fixed short route, compared pass to pass", "Trends only; no long play"], ["Look and light", "At most 8 screenshots, only where something changed or looks off", "Day, dusk and a site; night only when lighting code changed"], ["Lean", "A fresh short session each pass; results go to notes and this tab only when something is found", "Plain fixes go into a pull request for you, as today"], ["Usage (est.)", "Empty check: very small. Full pass: about 1–3 million tokens, mostly re-read context", "Well under the PC loop\'s ≈ 7 million a pass"]], "p2": "Usage counts against your Claude plan\'s limits, like Cowork. The dollar figure the PC session gave was its own estimate for its whole day; Settings › Usage shows what you\'ve used.", "ask": "Is this web plan OK?", "ph": "e.g. yes, start it"}, {"k": "passdesk", "h": "Desktop play-tests after each push — three options (choice)", "st": "you", "since": "2026-12-21T18:30:00Z", "up": "Dec 21", "p": "All three run only after you push. Figures are **estimates**.", "head": ["", "Option", "Claude usage a pass (est.)", "What it misses"], "rows": [["D1", "A plain scheduled script on your PC: every 30 min it checks GitHub for a new push; if there is one, it builds and runs the pass script (Playwright on your real graphics card, so real frame rates; the Electron app\'s start and quit) and writes a report", "None — Claude reads a report only when you ask", "Judgment: only the scripted route, numbers and screenshots"], ["D2", "D1, then a fresh short Claude session reads only the summary and the screenshots that changed, and adds findings to this tab", "Small: about 0.2–0.5 million tokens", "Anything off the scripted route"], ["D3", "As today: one long Claude session plays and judges", "Large: ≈ 7 million tokens a pass", "The least — but at the cost you saw"]], "p2": "**My suggestion: D2.** Setting up D1 needs your yes, since it adds a scheduled task on your PC.", "ask": "D1, D2 or D3?", "ph": "e.g. D2"}, {"k": "fix177g", "h": "Fixed from today\'s first pass (Dec 21) — waiting for your merge", "st": "built", "since": "2026-12-21T18:00:00Z", "up": "Dec 21", "p": "Found in the live game (web, 1440 × 813) and fixed on the branch **playtest-review-177g**, pull request **#5** (draft). It goes live when you merge it; the preview build passed.", "head": ["#", "What was wrong", "Now"], "rows": [["1", "The village\'s lamp posts and lanterns appeared out of nowhere at the first dusk (they were only placed on the first night)", "Placed when the world is up; they still light only at night"], ["2", "A lantern post stood on Master Oswin on the Green, his name over its lamp", "Oswin waits clear of every lamp"], ["3", "The \\"Last time, in your saga…\\" card said \\"our hero stands in …\\" (and share cards \\"our hero defeated …\\")", "Names Zola or Zoldor (the save keeps f / m; the card looked for \\"zola\\")"], ["4", "The save slot broke into \\"Level 1\\" and \\"· 42 gold · saved …\\" on two lines", "One line again"], ["5", "The XP banners at the top left filled at a third of the real need: at 49 of 300 xp the first banner looked full, and its tip said \\"49 / 100\\"", "Banners and tip use the real need (300 × level, 400 × from 15)"], ["6", "The Paused badge sat on the area\'s name under every dialog", "Moved just below the banner"], ["7", "The F9 readout always said 0 draw calls since the move to Phaser 4 (it uses instanced draws)", "Counted again — your F9 readouts show draw calls"], ["8", "The title downloaded all 51 of the old round-146 animation strips (3.6 MB) though the round-153 title draws its own", "Not downloaded any more: 3.6 MB less on every first visit"]], "imgs": [["pt177g_lamp", "Before #1–2: at dusk the lamps pop in, one on Oswin (cloud browser)"], ["pt177g_slotline", "Before #4: the slot line broken in two"]], "ask": "Anything here you\'d rather keep as it was?", "ph": "e.g. all good"}, {"k": "speed", "h": "Speed — what the game loads, measured", "st": "built", "since": "2026-12-21T18:00:00Z", "up": "Dec 21", "p": "Measured from the build of main at 32e4424 (today). **PC, Steam Deck size and phone timings** (seconds to the title, to the world after Continue and after New Game, frames per second, worst frames) come from the play-test passes on your PC, which started today; they go into this table as each pass finishes. The cloud browser here draws without a graphics card (11–31 fps), so its frame rates are not yours.", "head": ["What", "Size", "Note"], "rows": [["The game page (/play)", "9.38 MB, 2.81 MB zipped", "One file: about 8.5 MB of code from 448 files, the painted-picture indexes, the hero\'s frames and 7 fonts"], ["…of which the code", "≈ 2.49 MB zipped", "The biggest part of the first load; a phone also has to read and compile it before the title shows"], ["…the atlas and scenery indexes", "1.04 MB, 0.23 MB zipped", "Needed to find every painting"], ["…pictures and fonts inside the page", "0.32 MB zipped (does not shrink)", "Hero frames and fonts as text"], ["Phaser 4.2.1", "1.38 MB, 0.35 MB zipped, from jsDelivr", "Loaded beside the page"], ["The baked world", "0.91 MB zipped (12.3 MB unpacked)", "Without it a New Game builds the world itself: ≈ 3.5 s on a PC, ≈ 12 s on a phone (measured in round 90b)"], ["Everything hosted", "784 MB", "Pictures, music and clips load as you go"], ["Repeat visits", "every file re-checked with the server", "Pictures then come from the game\'s own cache; music and clips are re-checked each visit"], ["PC pass 01 (Dec 21, 32e4424)", "Title: 3.6 s at 1920 × 1080, 1.4 s at 1280 × 800, 1.5 s on the phone size", "New Game to the world: 10.2 s at 1280 × 800; walking across chunks hitched up to 250 ms. The PC\'s test browser draws without the graphics card, so its 15–60 fps are not your real frame rates"], ["Title animation strips", "8.8 MB on a first visit", "3.6 MB was the unused round-146 set (fixed, #8 above); the round-153 set is 5.2 MB, one strip alone 5.0 MB (7,134 × 3,212 px) — it could be cut to about half with a small loss of sharpness: your call"], ["Phone, before play starts", "≈ 15 MB of painted sheets", "Fine on Wi-Fi, slow on a phone connection; part of the split choice below"]]}, {"k": "bake", "h": "The baked world goes stale with every code change (choice)", "st": "you", "since": "2026-12-21T18:00:00Z", "p": "The baked world (assets/world/world.bin.gz) carries a fingerprint of **all** the game\'s code, so any change — even a word in a dialog — makes it stale until someone runs `python3 tests/bake_world.py` on the PC. While it is stale, every New Game builds the world itself: ≈ 3.5 s more on a PC and ≈ 12 s on a phone. It has gone stale after most merges this week, and the bake needs a browser that only your PC has.", "head": ["", "Option", "Trade-off"], "rows": [["A", "GitHub bakes it on every push to main (a small workflow that runs the bake in GitHub\'s own browser and commits the file)", "Never stale, nothing to remember; an extra automatic commit after each push, and a few minutes before the fast world is live"], ["B", "Fingerprint only the code that builds the world", "Far fewer stale bakes; if one world file is missed from the list, players get a world that no longer matches the code"], ["C", "As now: bake by hand after changes", "No change; New Game stays slow until someone bakes"]], "p2": "**My suggestion: A.** It removes the step entirely and costs nothing for players. Today I stamped the bake by hand for pull request #5, since none of its changes touch how the world is built.", "ask": "A, B or C?", "ph": "e.g. A"}, {"k": "split", "h": "A faster first screen on phones: load the title before the whole game (proposal)", "st": "you", "since": "2026-12-21T18:00:00Z", "p": "Today a phone downloads and compiles all 8.5 MB of code (2.5 MB zipped) before the title shows, though the title needs a small part of it. Splitting the page — title, saves and the world first; the sky ports, the volcano games, the cave, the boss rush and the request lists loaded when first needed — would cut the first wait. **Estimate (not measured yet):** about half the code moves out of the first load, so roughly 1 s less on a mid-range phone and 0.2–0.4 s on a PC; the passes will give the real before-and-after.", "head": ["", "Option", "Trade-off"], "rows": [["A", "Split now, one part at a time, measured each round", "The biggest load win left; several rounds of careful work, since the files share one scope"], ["B", "Only move the painting-request lists out of the game page (they\'re for the Lab and the paint scripts)", "Small: ≈ 1.6 MB less to read, but only ≈ 0.16 MB less to download"], ["C", "Leave it until the Steam build (where everything is on disk)", "No work now; phones and the web stay as they are"]], "ask": "A, B or C?", "ph": "e.g. B now, A after the sites"}, {"k": "xp", "h": "Balance — levelling, from the code (suggestions only)", "st": "you", "since": "2026-12-21T18:00:00Z", "p": "Levelling needs 300 × your level in XP (400 × from 15), with caps of 5 / 11 / 17 / 23 by realm. A monster out in the Gildenmark world gives about **5 to 9 XP** a kill (a third of its XP outside a camp), before the bonuses (first of its kind +50 %, rested ×2, daring). So from level 1 to 2 takes about 35–60 world kills, unless quests and sites carry most of it. The test save was at 49 of 300 XP after the tutorial fight.", "head": ["To reach", "XP in all", "World kills at ~7 XP (est.)"], "rows": [["Level 2", "300", "≈ 43"], ["Level 5 (realm 1 cap)", "3,000", "≈ 430"], ["Level 11 (realm 2 cap)", "16,500", "—"], ["Level 17 (realm 3 cap)", "43,900", "—"], ["Level 23 (realm 4 cap)", "90,700", "—"]], "p2": "**What I\'d look at first** (not changed): S1 · give the world the same half share for XP as for gold (×0.5, was ×0.33). S2 · a gentler first level (level 2 at 150 XP) so the first ten minutes end with a level-up. S3 · leave it and let the passes measure XP and gold per minute in the first hour before deciding. The passes log XP, gold and level per minute from now on.", "ask": "S1, S2, S3 — or another idea?", "ph": "e.g. S3 first, then S2"}, {"k": "look", "h": "The look — improvements to choose (each with its cost)", "st": "you", "since": "2026-12-21T18:00:00Z", "head": ["#", "What", "Why", "Cost"], "rows": [["V1", "The \\"Last played …\\" note on the title: a soft dark band behind it", "It is hard to read over the painting, and the title font\'s \\"1\\" reads as \\"ı\\"", "None"], ["V2", "Lamp posts placed clear of signs and props, not only clear of walls and water", "One stands on the blacksmith\'s sign post, another by Oswin\'s spot", "None (a check once, at the start)"], ["V3", "One face for the dialogs and cards: the boxes use a plain sans, the recap card Georgia (Times on machines without Georgia), the titles the game\'s lettering", "The look feels mixed between screens", "None; the fonts are already in"], ["V4", "Warm light pools at dusk: limit them on pale ground", "On the light dirt and stone paths the pools blow out to near white (picture)", "None"]], "imgs": [["pt177g_dusk", "V4: the Green at dusk — the pools on the pale paths go white"], ["pt177g_titlenote", "V1: the note on the title, enlarged"]], "ask": "Which of V1–V4?", "ph": "e.g. all four"}, {"k": "light", "h": "Lighting — day, dusk, night and the sites (being checked each pass)", "st": "doing", "since": "2026-12-21T18:00:00Z", "p": "Each pass now checks the village by day, at dusk and at night, a site\'s entrance and deep floors, and an interior, with screenshots, using `?bench=1` for the forced night and the site. **First notes (cloud browser):** at dusk the light pools wash out on pale paths (V4 above); once, the Green darkened for dusk and was full daylight again within a minute — to confirm on your PC before calling it a fault. Your open notes in Light (village take 2, less light from the hero in sites, the aurora, the watchman by the forge) stay as they are.", "ask": "Anything you\'ve seen in the lighting that I should look for?", "ph": "e.g. sites too dark at the far end"}], "up": "Dec 22"}'))
