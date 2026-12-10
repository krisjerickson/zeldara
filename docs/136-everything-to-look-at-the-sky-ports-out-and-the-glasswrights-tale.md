# 136 — Round 173: everything to look at, the sky ports out, the Glasswrights' Tale, the opening asked again

Kris's round-172 picks, plus his notes this round:
- "1 video came back as an attempted realistic version with real-looking people … everything needs to be made in the zola cartoonish style. also, there were children other than zola and zoldor in some of these. remake them."
- "I also want to make sure any new images i have a chance to review … the updated harbors … the new crypt … all of the seasonal village upgrades and anything else that has been missed recently."
- "while i review, progress with all of the items above you can without my feedback needed."

Lab: the main Lab's new **"Round 173"** tab. It opens with everything to look at.

## The opening: what went wrong

| Clip | What was wrong | Cause |
|---|---|---|
| The basket on the lake | The clip turned realistic, with real-looking people. The painting has two children on the pier. | The clip's words asked to keep the painted style, but not strongly enough. The painting's words never said "no children". |
| Raised by the village | Young-looking faces among the villagers. | The painting's words said "the only children" and the painter missed it. The clip's words asked for "the youngest villagers" (my mistake). |
| The glowing eyes | Two young-looking girls among the villagers. | As above. |

The cradles and the storm clips were fine and stay.

**What changes:**
- The three paintings are asked again (`redo173.txt`). Their words now say the twins are the only children, every other person is a grown adult, in the storybook cartoon style, never photographic.
- Every clip's words now say it stays a hand-painted cartoon from the first frame to the last. That means never realistic, no real-looking people, no new people, and no children but the twins.
- The negative words now add photograph, live action, realistic people and children.
- The old three clips are moved aside to `sprites\_replaced_redo\video173`.
- The order is: paint, then I look, then Kris looks in the Lab, then the clips.

## Everything to look at (the Lab)

- **The harbours:**
  - the village harbour at each stage;
  - the four realms' harbour docks with their longboats;
  - the 9 paintings they are built from.
- **The crypt** at two points in the game.
- **The town through the seasons:**
  - each season with its slate funded;
  - Market Square;
  - the outer ring (late);
  - the five season pieces, Hallvard and his board, the road textures, the clock tower and the Relic Hall.
- **Everything else painted since round 162** that never had its own look: the sigil stones and door, the Glimmerhall's altar and cups, the help button, the buttons, the gift panel, the goose and the crane.

Each picture has ✓ / ? / ✗ and a note.

**Found while taking the pictures:** the village pier is tangled since the town grew.
- The finger jetties cross each other and the main pier.
- The lake house sits on the pier.

The fix is next round.

## Round-172 picks, built

| Pick | Built |
|---|---|
| Sky ports: **S4, take them out** | `27zzzz2-sky173.js` (`ZSKY173.cut`). Details below. |
| The town (?): "more streets in between, like 2 diameters of circular roads … final form should be a nice and dense city" | Rings at 19, 26 (from stage 3), 32 and 39 (stage 5). Every band of buildings has a street on both sides. The diagonal lanes reach the outer ring at stage 5. Buildings by stage: 14 · 20 · 29 · 38 · 50 (was 13 · 20 · 28 · 34 · 38). |
| The gate (✓): "Solveig to teach you this, told as a tale … a cut-scene … ancient lore passed down by glasswrights" | **The Glasswrights' Tale** (`27zzzz3-tale173.js`). Details below. |
| B8 (?): "yes, but we would need to teach this" | Next round, with its lesson (see Kept). |
| C8 (✗) | Dropped. The bar sizes stay as built. |
| The title's takes | 41 kept. The unticked takes leave the pool. The bird: both the goose and the crane ✓. |

**The sky ports, out:**
- The four sites leave the world. Their four places stay as scenery.
- The fliers go. A save that had one gets the horse.
- The Dragon now asks for the 12 great quests (boss dungeon, boss tower and isle in each realm).
- The Sovereign Bow now asks for 6 island castles. The crown still asks for all 12.
- Each Cinderheim mage tower gives a skystone on the first win.
- Vela's Sky Dock becomes Vela's Lookout.
- The Tome's realm road and mount list drop the sky ports.

**The Glasswrights' Tale:**
- The night the first forge rises, Sólveig sends word.
- At the Glimmerhall's door she tells the tale in six pages:
  1. the first glasswrights;
  2. the Heartglass: her lattice + Mira's tray + the forge's hearth;
  3. the gate: all four Heartglasses, the four forge keys and the Sovereign staff;
  4. the song etched on a pane of glass, passed from master to apprentice;
  5. "now it is passed to you".
- Then the five-panel cut-scene plays, once painted (`r173.txt`).
- The tale goes into the ? list. Kris can ask her for it again at any time (Tab, "Tell me the tale again").
- Hjalti still keeps the gate with the checklist.

## Round 173, built

- **The mage towers, castles and familiar isles, bigger** (`27zzzx2-sites173.js`, ZS173):
  - all 32 plans: every floor 1.32× as wide and as tall, capped at 104 tiles a side;
  - the isles get side galleries; the castles get a T, H or L outline per floor;
  - every floor builds and is joined as before.
  - The Lightning Rod's floors 1–4 already missed their goal before this round. It is to fix with its layouts.
- **The realm passes, wired** (`27zzzx-pass173.js`):
  - Bram's bridge, Dunn's iron bridge, Vela's pass and Mira's lift are drawn over each open crossing;
  - the lift is ridden across.
- **The hero out of the realm's colour grade** (`27zzzy-heroinv173.js`): the inverse of the realm's grade is set on the hero.
- **Runa's realm card, camps → rune-posts → outposts, the Relic Hall's blessings** (`27zzzz-r173.js`):
  - the 4-relic blessing (gold kept) and the 12-relic blessing (Last Stand) are built;
  - the 8-relic blessing is not.

## Paintings and clips asked

| List | What | Command |
|---|---|---|
| `redo173.txt` | the three opening panels again | `.\tools\sprites\redo.ps1 -List redo173` |
| `r173.txt` | the Glasswrights' Tale, 5 panels | `.\tools\sprites\paint.ps1 -List r173` |
| clips (after the panels are in and looked at) | basket, raised, eyes | `.\tools\video\clips.ps1 -Only pn_saga_basket,pn_saga_raised,pn_saga_eyes` |

`tools/video/clips.ps1` is new. It asks for the Gemini key in the window and never writes it to disk.

## Kept

| What | When |
|---|---|
| The village pier untangled | r174 |
| B8 with its lesson (Corr at the Training yard; the Tome's roll entry) | r174 |
| Three layouts each for the 32 bigger sites | r174 |
| The 8-relic blessing | r174 |
| The World Tree rising, Dunn's longboat, the open sea | later |
| The thin white lines | needs a screenshot |

## Tests

`tests/test_round173.py` (results in the commit).
