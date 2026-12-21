# 141 — Round 176c: the geese and the fish, phones round two, the rig from its parts, the fjord mines and the story glow

Kris's asks of Dec 20–21, in order, and what was done. Lab: Title, Fixes, Town, Rig, and three new tabs — **Mine**, **Glow**, **Light**.

## The title

| Ask | Done |
|---|---|
| "checking if we got the geese to have gemini videos versus sprites? … each goose should act independently … sometimes gliding … go inbetween flapping and gliding" | They were still the two painted frames. Now one clean wingbeat from each Gemini clip (goose 34 frames, crane 37; `tools/title/title176_birds.py` → `assets/title/t176`). Each bird has its own beat speed and phase, flaps 1.4–3.4 s, slows into a glide when its wings come level, glides 0.9–2.6 s (rocking between three level frames, sinking a touch), picks the beat back up gently; its own drift. `27zzzzF-birds176.js` (ZB176). `?birds=old` for the old pair. |
| "the windmill rotating clockwise" | Flipped (`27zzs-r153.js`). |
| "the fish jumping to also be a little video … 5 different ways" | Five Gemini clips asked from the painted fish on magenta (`tools/title/title176_fish_prep.py`: hop, arc, twist, skip, flop). Cutter ready (`title176_fish_cut.py`); the game plays them (ZF176: every 9 s, shuffled, never the same twice running); the painted leap stays until they are in. |

## Phones, round two (`27zzzzH-mob176c.js`, ZMOB176)

| Note | Cause → fix |
|---|---|
| Old start screen until New/Returning, then the new one | The round-146 painting (its own file) came late on a phone; the round-144 backdrop stood in. The title waits for it now (the rune shows) and asks for it at once. |
| Lost the full-screen button / "a weird book icon" | The ⛶ had become a painted icon that read as a quill → a plain full-screen mark (SVG). |
| Can't go full screen | iPhone browsers cannot make a page full screen. The button opens a card: Share → Add to Home Screen. The game is now an installable web app (`manifest.webmanifest` written to `dist/play` by `build.mjs`, apple-mobile-web-app tags, a Z icon `assets/ui/app_icon_*.png`), opening full screen and landscape. |
| Pixel trees; no Relic Hall beside the house | Lean phones fetched no world pages first, so the first chunks used stand-ins and were never redrawn. `ZScn.LEANKEEP` (the world's 19 pages + this device's remembered ones) load with the start; any page a chunk asks for is fetched and the chunks redrawn. |
| Inventory hero squished | The canvas keeps its 260 × 300 shape. |
| Food and potion buttons | Removed from the phone (column and ≡ menu). |
| A tap just missing a button walks you there | Taps within 36 px of a button or inside the fight-button block are not walks. |
| Oswin should name the buttons, which glow blue and grow | `27zzzzJ-touchteach176c.js` (ZTT176): on touch, lessons, cards and notes say the buttons; each named button pulses blue at 125 % while shown + 4 s. |
| The quest arrow too small | Sized by the little map's shown size (≥ 30 screen px); the paces on a dark plate, bold. Painted arrows asked (r176c). |
| No wolf at the sheep pen | Not phone-only: a monster made by a story moment had no realm (`section`), and the world hides monsters outside your opened realms. Every `MX.spawn` result now gets one; a save made mid-fight brings the wolf back near the pen. |

## Also

- **The trophy shelf** is out of the home (the Relic Hall holds the relics).
- **Low-resolution pieces** (blown up past 2.2 painted px per drawn px: 19 of 5,751 — 11 forest clumps, 3 vignettes, 2 water pieces, 3 set-pieces) are left out of the world (`27zzzzI-lowres176c.js`, `?lowres=1` to compare).
- **Painted drifting pieces:** the lag check (Lab → Fixes) found one tiny texture per emitter, so painted ones cost the same. Five pale pieces asked; once in they are drawn into the same textures (ZAIR176).
- **The Heroes' Square:** no triple swordsman; an axeman statue asked (r176c) to stand beside the monument.
- **The Lab:** Numbers and Challenge were missing from the new Lab's list (LAB_NEW) — fixed; a theme tab with nothing to answer or run moves to the drop-down by itself (Forges, Combat, Extras now). The Town tab has a status table of every note.

## The rig from its parts (Kris: "break down as the individual component parts")

`tools/rig176/rig_parts.py`: the 12 painted parts of a view, each part's axis and joints from its own outline, limbs turned upright and scaled to chibi proportions, hung on hips → torso → neck → head; shoulder → elbow → hand (sword / shield); hip → knee. Idle, walk, attack, roll, cheer — side view for both heroes, with the wire figure (Lab → Rig). Next: front and back, tuning from Kris's notes, then beside the Gemini frames and in the game behind a switch.

## Proposals (Lab)

- **Mine** — the fjord mines and the **Bergmasters** (from the Norwegian *bergmester*). Why fjords (glacial valleys flooded by the sea, cliffs straight up, flat land only at river mouths, travel by boat), how Røros and Kongsberg mined (fire-setting, carts and lifts, water wheels, winter sledges, charcoal-hungry smelters by a river). Recommended: one castle isle per realm becomes a fjord landing with a three-floor mine whose warden holds the Bergmaster; the castle's skill moves to them. Coral can no longer sell the metal → Hallvard's charts, Garrick, Runa → the fjord → the mine → mine the vein together → ore by longboat → **the Smeltery** (new, by the river; ore + charcoal, keep the bellows in the glow band) → Mira's tray → Heartglass → Lodestar. The mechanics list and a build order.
- **Glow** — buildings with a story step waiting glow gold, with a short note on hover (on a phone, within 5 tiles); NPCs with something to say get a gold halo and a "?". Three looks filmed at the guild (A halo · B + motes and a saga-mark · C + a pillar of light), every moment it would be used, the rules. Prototype `27zzzzG-sglow176.js` behind `?sglow=A|B|C`.
- **Light** — the lighting that is in (to assess) and the 15 items still open from the plan.

## Tests

`tests/test_round176c.py` (desktop + iPhone 13); `test_round176m` updated (no food or mana in the touch menu).

## Addendum — every drifting kind, painted (Kris: "let's plan to do this for other features like this … embers in ashlands … update all similar art")

**The audit:** the realms use nine kinds (`WPART` in `07g`: embers, ash, snow, motes, petals, mist, wind, dust, fireflies) across 40+ zones and 17 isles; about 75 more emitters run in sites, castles, boss arenas, mage towers and trials; plus the world's edge effects (`10c`: spray, glitter, fog, mist, steam, lava embers), the fires' sparks (`27zzw-fx156`, the feast hall's coals `27zzt-fire153`) and chimney smoke (`27z5-motion`). Nearly all are an 8 px soft dot or the 128 px glow, tinted. One texture per emitter → a painted piece costs the same (no new draw calls, same counts).

| Kind | Where | Painted as |
|---|---|---|
| Embers | Cinderheim (8 zones), 3 isles, lava edges, 4 sites, 3 castles, 5 boss arenas, Ember-Forge tower, fires | `pz_ember` |
| Ash | Cinderheim (4), 4 isles, 1 castle | `pz_ash` |
| Snow | Cragland, 1 isle, 1 site, 1 castle, Frost Spire | `px_flake` |
| Motes / sparkles | Gildenmark (7), Fernheim (4), Cragland (4), 3 isles, village; ~40 site/castle/arena/tower emitters; glitter | `pz_sparkle` |
| Spores | 1 castle, 3 arenas, 6 mage towers | `pz_spore` |
| Petals, leaves | meadows, 2 isles, 3 sites/castles, seasons | `px_petal`, `px_leaf`, `px_leaf2` |
| Dust | Cragland (3) | `pz_dust` |
| Wind | Cragland ridges, 2 isles | `pz_wind` |
| Mist, fog | Fernheim (4), Cinderheim (2), 3 isles, edges | `pz_mist` |
| Steam, smoke | vents, chimneys | `pz_steam` |
| Spray, bubbles | falls; the Tidal Aquarium | `pz_droplet`, `pz_bubble` |
| Fireflies | summer nights, marshes | stay a glow (light) |

**Built:** `27zzzzK-pz176.js` (ZPZ). Every emitter asks `ZPZ.tex(scene, spec)`; the realms' specs carry a `kind`, the sites' are sorted by colour and drift. Until the paintings are in nothing changes; once in, a small smoothed `pz_<kind>` texture is made once and used. `?pz=0` compares. The two drifting sheets load with the start (`ZScn.KEEP`). **Asked:** `sc_fx176_kinds` (ten pale pieces), in paint list r176c. **Later:** the title's canvas-drawn embers and teal leaves.
