# 128 — Round 165: the clock tower and the Relic Hall in, the long pier, the harbour sites' boats, the sigil stones planned

Kris: "feedback in and requests are in - please proceed!" His round-164 picks:
- the village plan: every part ✓, with notes;
- every adventure site ✓;
- the gating: option 2, the sigil stones, with his rules;
- both birds ✓;
- and notes on the fixes.

Lab: the new **"Round 165"** tab.

## Done

| Note | Done |
|---|---|
| "the overall dock needs to be longer to support the end game situation with multiple jetties" | The long pier is planned up to 26 boards (`pierFrom(…, 26)`, was 16). It is laid by stage: 8, 32, 32, 42, all cells, that is about 4, 16, 16, 21, 26 boards. The jetties grow off it at stages 3–5. The notch (`VR_EXTRA.pierEnd`) is the full pier's end. |
| "the harbor adventure site still doesn't have the ship close enough" | `ZH163.place` is wrapped in `27zzzh`. The longboat goes against the dock's side, about 1.35 tiles across and 1.2 along. Only that one tile must be water. |
| Keep every store building from the start, and the crypt, the Glimmerhall and the rest | A commitment for the re-lay: every building and place stays. The re-lay itself has not started. |
| The windmill from halfway, animated | `VR.mills` = 0, 0, 1, 2, 3. The painted sails already turn (`sp.spin` 9–13 s, `10c`). |
| The clock follows the game | **The clock tower** (`vb_clocktower`) stands on a lot reserved from the start (`LM165`, near (3, −15)) from stage 3. `ZC165` draws an hour hand and a minute hand over the face, set from `WR_DAY`, with midnight at the middle of the night. Hands-free faces are asked (`vb_clock_nh`, `_lit`); the game prefers them once they are in. |
| The Relic Hall | `vb_relic_hall` stands at the market's head (lot near (15, −8)) from stage 2. The painting's sheet held both the outside and the room, so the index was trimmed to the outside (683 × 794); a later full re-pack would need the same trim. The room (`rm_relic_hall`) is in; moving the relics and trophies in is next. |
| "always sufficiently lit in the town, even in the first season" | At stages 1–2 every building gets its district's post (`ZD162`: every 1, was 1/2/3). |
| Both birds | Painted (`tl_goose_up/down`, `tl_crane_up/down`, family `title164`). Their wingbeat start pictures and words are made (`title_goose_flap`, `title_crane_flap`). |

**Paintings in (r164):** 8 sheets, through the intake mirror.
- The first pass re-packed the existing `title` family over the mirror's stand-in pictures, which would have corrupted it. The birds moved to their own family, `title164`, and the pass was run again with 0 changed.
- The road textures needed their item files marked new to be kept.

## The sigil stones (Kris ✓ option 2)

His words: "the dungeon and mage tower always give you a stone, and then 1 random site on the main land, but you get hints from the other 2, and they also give you hints for which island adventure site to go to". He also asked for paintings, places in the Tome, Oswin's preparation, and pop-ups showing the stones fitting together.

| Part | How |
|---|---|
| Four stones per realm | The dungeon. The first mage tower beaten. One random side site (per save). One island site (castle isle or familiar isle) with the wave stone for the fourth socket. |
| Hints | The other two side sites' bosses tell you which side site and which island hold stones, sometimes taunting that the holder "cannot be beaten". |
| Pop-up | The stone flies to the middle of the screen, the sigil ring shows with the stones you have, and the new one locks into its quarter with a flash and a chime ("2 of 4"). |
| Tome | A Sigils page per realm, with the hints heard. |
| Oswin | Prepares you before the first realm tower. |
| The door | Four sockets; it opens in a short scene once all four are in. |

Paintings asked; built in r166.


## Mid-round asks (Village Lab, version 2)

### Season pieces

Kris: "a place for a christmas tree during the first real winter … zola and zoldor themed"; "other signature pieces like this for the different seasons, as well as where it would go".

| Season | Piece | Where |
|---|---|---|
| Spring | the Twins' Maypole | the Green's south lawn |
| Summer | the Midsummer Fire Ship | the shore by the quay |
| Autumn | the Harvest Arch | the market's gate |
| Winter | the Twins' Yule Tree (from the first real winter) | the Green's south lawn |
| Bloom | the Spirits' Lantern Arch | Clock Square |

All five are asked by day and lit (`sc_ss165_*`).

### Funding the town

Kris: funding "wrapped up into the full town proposal … highly visual tangible rewards"; "a board in the great hall … showing up in the tome … a new NPC … like the city planner"; "the overall economy and budget".

- **How it works:** every season has a slate of projects, each a visible change. The slate shows on the Planning Board in the Great Hall and is funded with Hallvard the Town Planner there. The Tome's Town Ledger tracks it, but you pay only at the hall.
- **Old fund:** round 76's village fund (N7) folds into the slates.
- **Costs:** each slate is about a fifth of what you could buy in its realm (round 151's economy):

| Season | Realm | Slate |
|---|---|---|
| Spring | Gildenmark | 1,120 g |
| Summer | Fernheim | 4,000 g |
| Autumn | Cragland | 6,000 g |
| Winter | Cinderheim | 14,000 g |
| Bloom | after the end | 20,000 g |

- **Who can afford it:** explorers can fund every slate; story players about half. Nothing is needed to finish.
- **Status:** the costs are estimates to tune. It is a proposal until Kris ✓.

## Found: the test browser crashes on late-stage saves

Loading a stage-4 or stage-5 save crashes the headless test browser in about 2 of 3 loads. It still crashes with this round's pieces switched off (the clock, the harbour sites).

The likely cause: the game's start loads most of its 221 scenery pages, which is heavy for the software GPU (SwiftShader) used in tests. Mitigation now: the title's new bird page is moved to "later".

Kept: a memory and loading audit in r166. It may matter on smaller PCs.

## Paintings asked — `r165.txt` (11 sheets, 34 pictures)

- the clock tower without hands (day, lit);
- four realms' sigil stones (4 quarters + the whole each);
- the sigil door (shut, open);
- the five season pieces (day, lit).

## Kept

| What | When |
|---|---|
| The sigil stones built | r166 |
| Every site to its layout at +50 % | from r166, Gildenmark first |
| The town re-laid by quarter; roads by stage; festivals | r166–r167 |
| The Relic Hall's room in use | r166 |
| Geese and cranes on the title | when their clips are in |
| Remaining sequence puzzles; the end | r166–r168 |

## Tests

`test_round163` and `test_round162` run again (results in the Lab and the commit).
