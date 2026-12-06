# 130 — Round 167: the painted docks, the guardians in the crypt, the Yule Tree, faster loads

Kris, this round:
- "you saw my note on the painted image for the dock as well? let's make sure to do that as well";
- "feedback and requests are in": the round-166 picks, and the round-166 paintings.

His round-166 picks:
- ✓ loads, fixes, title, hall, hallcard, rug, sigil;
- ✓ all six load proposals;
- ✓ v_b (the town a quarter wider);
- crypt ?: "it should be the boss, not the site that shows in each window";
- relic ?: "let's have the jule tree at 12 o-clock at the top of the world tree rune at the city center";
- hsite ?: "nope, still need a longer dock and the boat right next to the dock".

Lab: the new **"Round 167"** tab.

## Done

| Ask | Done |
|---|---|
| The village pier painted | `ZR167.pier` (27zzzm) lays the painted pieces along the pier: stone steps at the shore, two-board lengths, a jetty on each finger, and the end platform with the notch once the notch is shown. The boards painted into the ground under the pier are left as water (05d), so only the painted pier shows. It is still walkable. |
| Harbour sites: a longer dock, the boat beside it | `ZR167.docks`: every harbour site gets the long painted dock (`dk3_long`) with the World-Tree longboat moored beside it, from the harbour house out over its boards. Length by stage: 6.5, 8 and 9.5 tiles, shorter if land is in the way. The old short dock and its boat are hidden. Docks facing north, east or west are the south-facing painting turned for now. The same dock painted facing those ways is asked (`dk3_long_n`, `dk3_long_side`), and the code uses them, unturned, once they are in. |
| The crypt: the boss in each window | Each window holds the guardian's own figure, greyed to stone (`ZCRYPT.boss`). The site's picture is a fallback only. The windows were measured on each of the five chamber paintings, which differ by stage (`ZCRYPT.ALS`). Tab wakes a guardian from the floor in front of its window. |
| Yule Tree | At 12 o'clock on the World-Tree rune (`rune_n`, 6.9 tiles north of the centre). |
| The ? | The painting is in. The class's background shorthand (!important) was blanking it, so it is now set with priority. It glows (`ui_help_q_lit`) while something is unread. |

## The six load proposals (all ✓)

- **l_area.** The rooms' pictures load in the background: interior, trophies, glory166, sigil165 and roads166, 22 MB. `ZScn.KEEP` keeps the hero portrait's page at boot.
  - A room (Building, GloryRoom, CryptRoom, FeastHall) entered before its pages are in moves them to the front of the queue (`ZScn.promote`). It waits behind "The door opens…" for at most 8 s.
- **l_boss.** A boss farther than 4,000 px is hidden without fetching its figure.
- **l_logo.** Only the eight logos with a job load.
- **l_site.** A site's loading screen waits only for the background pages sites use (LATER minus `ZScn.SITEX`), and moves them to the front.
- **l_cache.** `dist/play/sw.js` (made by build.mjs) answers `/play/assets/` images and JSON from a cache named for the assets' version. Range requests (sound and video) are left alone. It is registered only on https under /play.
- **l_small.** New pages are saved at quality 84 (was 88).
  - Re-saving the existing 234 pages at quality 80 was measured: 16 % smaller, about 24 MB.
  - It was held back because every painting would be compressed a second time and git history would grow by about 125 MB.
  - It is a Lab ✓ ("resave") if wanted anyway.

## v_b ✓ — the town a quarter wider

It goes in round 168 together with funding (Hallvard, the Planning Board, the Town Ledger). Both re-lay the quarters' squares, so they are done together.

## Paintings asked — `r167.txt` (2 sheets, 7 pictures)

- `sc_dk167_docks`: the long dock facing north, and facing sideways.
- `sc_fd167_fund`: Hallvard, the Planning Board (and its finished version), the Town Ledger, a project seal.

## Tests

`test_round167` 8/8, `test_round166` 8/8, `test_round163` 9/9, `test_round162` 4/4. The world baked SAME WORLD.
