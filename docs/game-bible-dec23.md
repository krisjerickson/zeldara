# Game Bible — additions of Dec 23, 2026 (to merge into `docs/game-bible.md`)

These rows were written while the PC was unlinked. The next session that has the PC merges them into the Bible's sections and its R table, keeping the IDs. Run 2 of the nightly may have used R-77 and up, so these rows carry the `-1223` IDs below until then.

## New standing checks (every deep play-test, desktop AND phone)

| ID | Element | What must be true |
|---|---|---|
| M8 | Painted over pixel | Wherever a painted picture exists, the game shows it and never the pixel stand-in. That covers the open world, every room inside a building, boards, signs, props, NPCs and effects, on the desktop and on a phone (lean mode: `?lean=1` or a touch screen under 900 px). A stand-in may show for at most the few seconds a phone needs to fetch a page. The room-door curtain ("Opening the door…") covers that wait inside buildings. To check: walk the village, enter every building and look at the Green's board on an emulated phone; screenshot anything blocky. |
| B13 | Hero colors | The hero is never washed out, tinted or hidden by an added light: glowing buildings (the guild, the Hall of Deeds), door lights, lamps, posts, the Runestone Green, fires, story halos, the lights layer (depth 10.9). No ADD-blend picture may sit above the hero where it overlaps him (27zzzzZG keeps them under him). To check: stand in front of and behind every lit thing, by day and at night; the hero's colors must match the plain-grass screenshot. |
| B14 | Behind things: the blue outline | Whenever any standing picture covers part of the hero (buildings, the Smeltery, trees, posts, statues, set pieces, monsters), the covered part shows the thin teal outline (10o, `_zcv`), and only that part. To check: walk behind every building and set piece. Any picture that hides him with no outline is a fail. |
| B15 | Front / behind and where you can walk | For every object: the hero is drawn behind it when his feet are above (north of) its foot line and in front of it when below. The front of a building (about the front half: walls, steps, door) blocks walking. The back half and the roof can be walked behind, and the hero shows there with his outline. Small props block only their own base. To check: try to walk into the front of each building and around the back of it, and write down any you can walk into or that block you from behind. |
| D12 | Story glow | Everyone with something to tell you stands in the gold glow and shows a "!" or "?" (both, never just one): Oswin before his first words, Elder Runa while her lesson waits, every villager with a request or a delivery, the shepherd before he pays. |
| D13 | One seller per item | Each item is sold in one place only. Weapons, shields and arrows: Brask's armory. Body armor, food and the Empty Cup: Tilda's General Store, which is also the place to sell your finds. Potions: the apothecary. Boots, trousers, gloves and cloaks: the clothing shop. Rings, amulets and gems: the jeweler. Benno's bakery has no counter. |
| D14 | Village lamps | No two lamps' light pools overlap at night. Lamps stay at least 5 tiles apart, with no street lamp within 3 tiles of a building's own door lantern (27zzzzZK). |
| J5 | Words for the way you play | Every tip, prompt, top line, card and spoken instruction names the controls of the current input: touch (the on-screen buttons and the ☰ menu), keyboard, or controller (the pad's own buttons). Display → "Controls shown for" can fix it. Nothing on a phone says "press Q" or "Esc". |
| J6 | One menu | Everything is reached from the one ☰ / Esc menu: Map & Quests, Saga, Inventory, Skills & Familiars, Mounts, Tome, Sound, Display… No stray pop-up windows. The full-screen button is back whenever the page is not full screen, including after leaving the browser and coming back. |
| J7 | Lines at the top | A tap or click on a line at the top of the screen clears it at once. |

## Kris's notes of Dec 23 (R rows)

| ID | Note | Element | Status |
|---|---|---|---|
| R-1223a | Phone: the old loading screen until new/returning player | A1, M8 | built: the first-load screen is the title painting with the Zola and Zoldor logo |
| R-1223b | Tips should match the way you play (touch, keyboard, Steam Deck / controller) | J5 | built: auto-detect plus the Display setting (27zzzzZM) |
| R-1223c | Pixel art on the phone (Runa's board and other places) | M8 | built: boot pages, late repaint (27zzzzZG) |
| R-1223d | The glowing halo is too pixelated | D12 | built: soft 128 px halo |
| R-1223e | No shepherd paid the 40 gold → a shepherd NPC who hides behind the fence, then walks up and pays in the dialogue box | D | built: Old Sigurd (27zzzzZH) |
| R-1223f | Hero coloration near the guild and behind the General Shop's post; the outline when behind; front/behind and walkable parts | B13, B14, B15 | lights under the hero (27zzzzZG); the Smeltery and painted set pieces count as covers (27zzzzZK) |
| R-1223g | Phone: no painted interiors | M8 | built: "Opening the door…" curtain, then the painted room |
| R-1223h | "Make current" missing on most quests; the stray quest pop-up after Oswin | J6 | built: buttons on every step; after Oswin the menu opens on Map & Quests; the journal is the menu's Saga tab; the star follows the pick (b_next, b_runa) |
| R-1223i | Always check for painted images over pixel images | M8 | standing check |
| R-1223j | Leaves: half as many and following the seasons; spring pieces to plan | C | built: halved and seasonal (27zzzzZJ); spring pieces in the Lab |
| R-1223k | Runa not lit, nothing to say after Oswin sends you | D12, H | built: her step never runs out in the errands flow; recovered for games where it did; the glow and "?" |
| R-1223l | Lost the full-screen button after leaving the browser | J6 | built |
| R-1223m | The hero hidden in the light at the Green's center | B13 | covered by the lights-under-hero fix; not reproduced since; re-check on the phone |
| R-1223n | Tap the top lines to dismiss | J7 | built |
| R-1223o | Nell: "?" but no halo | D12 | built |
| R-1223p | The Smeltery: no blue outline behind it | B14 | built |
| R-1223q | The star didn't move to a new pick | J6 | built |
| R-1223r | Twin: Q for the Saga isn't on the phone; everything through the one menu | J5, J6 | built: the Saga tab; the twin's line names the menu |
| R-1223s | Twin should stand up from the library seat and walk out when heading to the Hall of Deeds | H | built |
| R-1223t | Smoke around the Hall of Deeds | M8 | built: chimney smoke only from a painted chimney |
| R-1223u | Phone: stuck in the Hall of Deeds | J | built: the touch controls also show in the Glory and Crypt rooms |
| R-1223v | Brask should teach when you buy the sword there; an equip tutorial | H | built: his lesson on buying; a one-time "Wear your …" card |
| R-1223w | One place to buy each item; the shop's future | D13 | built: weapons only at Brask's; Tilda's store took over the merchant's goods and the selling; Benno's building pending Kris |
| R-1223x | Night lamps overlap; too dense | D14 | built: spaced and thinned; building paintings with their own lantern: Lab test on 3 |

## Added Dec 23, evening

| ID | Element | What must be true |
|---|---|---|
| J8 | Menu button placement | On a touch screen the ☰ (with the full-screen button) sits a little right of center (61 %), never over an NPC, a counter or a door you need to tap, in any room. |
| D15 | Practice where you're taught | Whatever a teacher asks you to try can be tried where they ask: in Brask's armory the sword swings and the shield rises (Sven the dummy: a 3-hit combo on the rune ring, a perfect block just as he swings). Morwen's spell drill and Brask's bow drill happen outside their doors, where spells and the bow work. No other room allows combat. |

| ID | Note | Element | Status |
|---|---|---|---|
| R-1223y | The ☰ covers NPCs in buildings on a phone | J8 | built (61 %) |
| R-1223z | Can't swing or block in the armory to try what Brask teaches; check the apothecary too | D15 | built: armory only (27zzzzZN); the apothecary asks for nothing indoors |
