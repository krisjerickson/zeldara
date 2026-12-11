# 137 — Round 174: Flow vs the Gemini API, the title's takes, the Flow sets, the hero and boss videos, the town before and after

Kris's round-173 picture notes, plus his asks this round:
- "compare the gemini api video to the flow version, so complete the api version";
- "all 6 images in 1 folder and 1 prompt … confirm the video_requests folders (1-34) are already setup … or update them";
- "be ready to review the title screen with animal videos";
- "a bunch more videos for the heros and bosses based upon the gemini api — check back in on progress and propose next steps";
- the new-player box;
- Elder Runa's third arm;
- the journal's last line;
- Oswin and the sigil stones;
- side quests that would not become current.

Lab: the main Lab's new **"Round 174"** tab.

## The opening: Flow vs the Gemini API
- **The plan:** the Flow plan has 10 shots, about 55 s (`video_requests/flow/01_opening_both/01–10`). Only shot 1 has been made in Flow. The game's opening part 1 is shown beside it.
- **The new tool:** `tools/video/omni_flow.mjs` (wrapper: `omni_flow.ps1`).
  - It sends each Flow shot to Gemini Omni Flash with the same picture, the same words and the same length.
  - It adds one guard to each shot: a cartoon all through, nobody new, no children but the twins.
  - Each clip is kept beside the Flow clip as `<shot>/api.mp4`.
  - The shots are joined into `01_opening_both_api.mp4`, and the Flow version into `_flow.mp4` once all its shots are in.
- **Checked with `-Dry`:** 10 shots, about 57 s of video, roughly $4.00–5.70 at 720p. This is an estimate and not financial advice.
- **Side effect of the dry run:** it left `_api_in.jpg` in the ten shot folders. These are scratch files; the real run overwrites them. I tried to move them aside, but an automatic safety check stopped the command because it also removed a scratch folder.

## The Flow sets (one folder, one prompt)
- **The old folders:** the Kling folders from round 97 (90 of them) already had up to six pictures and one prompt naming each picture. But they hold the 4 Nov paintings, the old names and the pre-round-141 words.
- **The new tool:** `tools/video/flow_sets.py` writes `video_requests/sets/`:
  - 93 sets covering all 34 cut-scenes;
  - `image1–6.jpg` with the current paintings;
  - one Locked Shot List prompt per set, naming each `@imageN` with its mini-scene, camera, end frame and length;
  - a SAVE AS name, a README and a manifest.
- **Elder Runa (opening shot 11):** her words now say both hands are on the pack and her staff leans on the stone (`redo174.txt`).

## The title
- Only the 34 kept takes play: a filter on `ZT162.vids` in `27zzzz4-r174.js`.
- The birds crossing the sky are the geese (a V of five) and the cranes (a line of three), in turn: `tl_goose_*` / `tl_crane_*`, wings beating.
- The Lab has a one-minute recording and an animal close-up.

## The hero and boss videos (the more-frames plan)
- **Done:** the pilot of 10 clips was compared in round 156.
- **Not built:** the batch.
- **Proposed:**
  - F1: build the batch tools and the game's loader, heroes first.
  - F2: the heroes, about $36.
  - F3: the bosses, a realm at a time (about $25 a realm, about $100 in all).
  - F4: the companions.
- All costs are estimates.

## Built from the picture notes
- **The crypt:** each guardian sits in a tank of bright rune-blue light, as a dark silhouette with glass sheen, bubbles and a frame (`ZR174.glass`).
- **The new-player box:** the hero pictures are cut to the hero; the box is now 618 px tall.
- **The journal:**
  - the last line reads "- N more steps in your journey", in italic;
  - the third quarter is vaguer;
  - the Dragon's line counts 12 quests;
  - the journal now lies above the corner pieces over its right column. In my test the side quest's button already worked.
- **Oswin:** on the first visit he now introduces the sigil stones.
- **The town:**
  - the streets wander (`VR.organic`);
  - the windmills stand inside the wall (within 36 tiles);
  - the Lab shows round 170's town beside today's.
- **Paintings asked (`r174.txt`, 21 sheets):**
  - the sigil stones, each quarter holding a quarter of ONE emblem;
  - the door with one round socket;
  - the World-Tree longship with a tree head and five gems;
  - two sets of road pieces;
  - nine road surfaces made more 3D;
  - the harbour as one painting per stage;
  - four larger houses.

## Proposed (in the Lab)
- T1: smooth painted streets.
- T2: the harbour from its single paintings.
- T3: the larger houses.
- T4: the Masters' Yard inside the wall?

## Tests
- `test_round174`: 7/7.
- `test_round173`: 14/14.
- `test_round172`: 15/15.
- The world is re-baked and matches the build.
