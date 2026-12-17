# 139 — Round 176: the paintings in, the video fix, and one command at a time

Dec 17, 2026. Kris: "new requests are coming in. also make sure the lab gets updated for all items i need to address, and add any lab tabs, as needed", then "let's also go back to individual image and video requests, instead of the composite script, and just tell me all of the commands to enter".

## What came in

Kris's run of `tools/run_pending.ps1` painted every open list on Dec 16–17: all 70 sheets were checked as painted after their lists were written.

| List | Sheets | What |
|---|---|---|
| redo174 | 2 | Opening shot 11: Runa gives the pack with both hands (no third arm) |
| redo175h | 2 | The basket panel (no white hair) and the Glasswrights' Tale frame 5 |
| r174 | 18 | Sigil stones ×4 and the door, the World-Tree longship, road pieces ×2, road surfaces ×9, larger houses |
| crypt175 | 9 | The eight guardians as glowing blue statues in alcoves, and the hall of alcoves |
| r175g | 11 | The long pier, side jetties, Pia's meadow, quarter signposts, the heroes' monument, 12 side-site guardians (two forms each) |
| r175h | 3 | Hallvard's twelve project pieces |
| rig175h | 6 | Zoldor and Zola as rig parts, side / front / back (72 pieces) |

The animation run (wave H) failed: six clips were "finished but no video in the answer".

## Fixes

- **Video answers** (`tools/anim/anim_run.mjs`, `tools/video/omni.mjs`, `tools/video/omni_flow.mjs`): the Interactions API returns the video in `steps[].content[]` (type `video`). The title and frames scripts already read it there, but these three read only `output_video`. A shared `findVideo` now searches the whole answer. If an answer really has no video, the script writes `answer.json` beside the clip (base64 left out) and logs what came back. Google may have billed the six lost clips (about $1.70 at ~$0.28 per 4-second clip; an estimate, not financial advice).
- **Scenery intake** (`tools/sprites/intake_scenery.py`):
  - On the PC, a full pack of the 12 changed families takes longer than the 2-minute shell limit. The intake now has `--fams`, which lists what would be packed and why, and `--fam a,b`, which packs only the named families and keeps the rest exactly as they are. Only the 11 new families were packed: boats174, crypt175, houses174, pia175, pier175, rig175, roads174, sideg175, sigil174, signs175 and slates175. "Never repack existing families" was kept.
  - The `title` family showed 144 items not in the index (title takes Kris left out in round 174). It was not packed.
  - A run stopped before writing its index had saved the nine new road textures; the next run then dropped them as "already saved". The texture now stays listed unless the previous index already holds it.
  - Index: 5,751 objects (+173), 140 textures (+9), 249 pages (+15). No existing entry changed or was lost.

## Wired in the game (`src/js/27zzzzD-art176.js`, ZA176)

1. **Sigil stones and door:** the 22 `sg4_*` pictures stand in under the old `sg_*` names, so every place that shows them uses the new ones. Switch: `ZA176.sig`.
2. **The crypt:** each realm guardian's window shows its painted alcove statue (`cr5_<boss>`) with a soft breathing glow. The round-172 tint and the round-174 tank are skipped for these. The six plinth spirits are unchanged. The hall of alcoves is painted but not used: it would replace the room's painting (asked).
3. **Dunn's longboat:** the boat moored at the pier after the World Tree rises is the World-Tree longship `bo4_worldtree`, with `bo4_worldtree_lit` at night (changed in `27zzzzB-end175.js`). Sailing still uses the eight-direction round-146 boat.
4. **Pia's meadow:** her tent and the tumbling mat on the grass west of her spot. The fence and gate pieces would stand on the north road, so they are left out.
5. **Signposts:** one at the way into each quarter: Old Heart, Market, Craft Yards, Homes, Harbor, and the Heroes' Square from stage 3. Each is nudged to the nearest spot not inside a building.
6. **The Heroes' Square:** the painted monument replaces the plan's plain statue (`07l` leaves it out when `mn5_center` is in the index). With the bloom slate funded, a hero's statue stands on each side.

## Waiting on Kris (each asked in the Lab)

- **Cuts:** keep Runa, the basket and frame 5, or redo one? In the basket, the second baby came out with darker skin than Zoldor's; check frame 5's crowd for anyone who reads as a child.
- **Crypt:** are the statues right? Should the hall of alcoves hold the six later bosses?
- **Harbor:** is the longship right? Put the long pier in now, with jetties at stages 3–5? That means removing the modular pier pieces.
- **Town:** are the meadow, signposts and monument right? Place the larger houses as proposed from stage 4?
- **Art:** choose one gravel, one cobble and one setts surface from the 3×3 grid. Try the painted road pieces for the old town's lanes?
- **Fixes:** the twelve side-site guardians' own pictures. Next, they fight as their painted figures with a second form at half health.
- **Rig:** the 72 parts. Next come R4 (the parts on the bone model) and R2 (the compare page).
- **Anim:** run the one-clip test.

## The Lab

- New sections at the top of Run, Anim, Cuts, Crypt, Harbor, Town, Art, Fixes and Rig, with every new picture and in-game shot (40 contact sheets, the two opening frames, a texture grid and five in-game shots).
- The asks Kris answered on Dec 16 and that were acted on are marked done; this includes the 33 per-site layout asks.
- Run's "one script" section is replaced by the individual commands. No new tab was needed: each painting has a home in its theme.

## Tests

`tests/test_round176.py`: 11/11. It checks:

- the three scripts find a video in `steps[].content[]` and none in a text-only answer;
- `answer.json` is kept;
- the intake's `--fams`/`--fam` options and the texture fix;
- the new paintings are in the index;
- the sigil alias (22);
- the 11 village pieces;
- the crypt's eight statues;
- no page errors.
