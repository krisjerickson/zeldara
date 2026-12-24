# The Kris lens — what Kris notices, as questions a fresh reviewer asks of every screenshot

Dec 24. Built from every visual note Kris has given (Game Bible §R, R-1 … R-170). A reviewer that did **not** build the feature
reads each screenshot cold, answers every question with yes / no / can't tell, and writes one line per "no". Narrow questions
find far more than "is anything wrong?" (VideoGameQA-Bench: visual regression 45 %, UI checks 40 % when asked broadly).

Use: `tests/vis/review.md` explains the pass. Give the reviewer the screenshot, where it was taken, the time of day, the input
mode, and this file. Never the code or the intent of the change.

## 1. Scale and proportion
- Is every building about the size of its neighbors (no lighthouse, hall or hut far larger or smaller)? (R-167, R-23, R-31)
- Are props at village scale on the isles and in the fjords (huts like cottages, not towers)? (R-31)
- Are the hero, villagers and monsters at sizes that make sense next to doors and furniture? (R-34b)

## 2. Where two things meet
- Does anything stand on top of something it should not (a building on a wall, a wall through a building)? (R-157)
- Is every boat in open water, clear of the shore, beside a dock rather than in it? (R-157, R-88, R-102)
- Does every stream, river and rapid meet bridges, wheels, springs and the lake without a hard straight edge? (R-156, R-158)
- Does water leave a spring or a wheel from the painted outlet, not from its back? (R-158)
- Does any path, dock or stair end abruptly in grass, or have stair-step edges? (R-112)
- Behind the mine's mouth and at a map's edge: rock and mountain, never water or blank? (R-161)

## 3. In front of, behind, on top of (Bible §W)
- Is the hero drawn in front of what he stands in front of, and behind what he is behind? (R-5, R-29)
- Wherever anything covers the hero — on foot or mounted — is the light-blue outline showing? (R-37, R-133, R-154)
- Is the hero ever inside an arch, a wall, a pillar or a cart? (R-110, R-150, R-34)
- On bridges, docks and stairs: deck under him; banners, rails and posts over him when he passes behind? (R-155)
- Are doors and gates he walks through painted open? (R-153)

## 4. Light and color
- Is the hero his own colors (no pale, green-white or blue wash from a glow)? (R-1, R-47, R-53, R-124)
- At night: are the streets dark between pools of lamplight, not washed out? Does any glow turn ground white? (R-151, R-72)
- In sites: does the hero carry a soft pool of light around him? (R-162)
- Are shadows soft and layered, not hard rectangles or stair-steps along the tile grid? (R-163)

## 5. Painted, not stand-in
- Is anything blocky, pixel-art, a flat colored shape, a bare circle or a dot? (R-33b, M1, M8)
- Is the old version of something showing where its painting should be (the harbor planks, a gray arch)? (R-157, R-114)
- Is any painting cut at the edge of the screen in a way that hides its point (the volcano top, a creature's body)? (R-148, R-194)
- Does any picture just look odd — a shape that reads as a mistake (the hanging ivy rocks)? (R-160)

## 6. Words on screen
- Do any two labels overlap? Does a label sit on a face or cover a prompt? (R-111, R-145)
- Does any label, plate or note move while nothing moves? (R-149; needs two frames)
- On a phone: does any word name a key (Space, Esc, Q, Tab)? On a controller: the pad's buttons? (R-120, R-136, R-197)
- US spelling; no word of a removed thing (sky ports) or a god before the feast hall. (§S)

## 7. Motion and life (needs a short clip or three frames)
- Does anything spin, pulse, flash or flicker where it should move gently (a wheel spinning as a flat disk, a lamp flashing)? (R-169, R-57, R-61)
- Are creatures and birds smooth, not jumping between 3 frames, and do flocks never overlap? (R-26, R-74)
- Do labels and dialogue boxes appear in place, never sliding in from a corner? (R-39)

## 8. Does it feel finished
- Is a mini-game or window plain where the rest of the game is painted (a bare bar, a default button)? (R-168)
- Is a room bare next to the others? (R-71)
- Would a first-time player know what to do here (a glow, a prompt, a mark)? (R-123, R-131, R-135)
