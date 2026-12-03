# tools/lab/r152_lab.py — round 152: writes lab/src/js/79n9-v-lab-r152.js (the tab "Round 152"). Run from the repo root.
import json, os
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(H, '..', '..'))
B = {'backs': '26144d276c4f35d73652adbfc8c4f381', 'marks': '2fbb5c38a79648ef816e1757c6b2f250', 'pz151': 'c7fedd719375da159592dfb3b4d2c819', 'site': '742431c9cf43c3262ed90d9c58163a00', 'title': '9cf85acac89f05384698f3e66b54f720'}
IN = [
 {'k': 'r152-title', 'b': 'title', 'kind': 'video', 'bc': '#ffb070', 't': 'The title in layers — take 2 (12 s, recorded from the game; ✓ to switch it on)',
  'd': 'Your notes, one by one: <b>sizes</b> — every animal now keeps one scale (each painted frame at its own size × one factor); <b>the fox</b> — the old fox (and the hare) are painted out of the base; <b>moving about</b> — the hare hops a few steps off and back, the fox trots along the meadow and back, the owl stays on its branch (now and then spreading its wings); <b>the windmill</b> turns once every 12 s, so it ends where it began; <b>choppy</b> — the idle loops cross-fade between frames; <b>the waterfalls</b> are drawn live again (bright streaks running down each, the lava slower), <b>the water ripples</b> live (two slow crossing waves, the reflections a little more), and <b>the aurora</b> sways and shimmers live — no painted frames for any of these. Birds (the new sheet) cross now and then; a fish leaps; the deer steps out.'},
 {'k': 'r152-site', 'b': 'site', 'kind': 'img', 'bc': '#9fe8a0', 't': 'The site screen — built (Tab at a site\'s door)',
  'd': 'As you asked: the site\'s own big map picture over its realm\'s painted backdrop, the painted marks, its name, realm, kind, floors and line; your marks there and whether it still pays ("full rewards", "rewards once more", "glory only"); the four difficulties with your game\'s chosen — pick another for this visit only (↑ ↓, Enter, Esc). A cleared site opens again from here, for glory. Each clear records its mark at the difficulty you chose (the load screen\'s tally counts them).'},
 {'k': 'r152-marks', 'b': 'marks', 'kind': 'img', 't': 'The glory marks, painted — which set? (top: A and its lit versions; bottom: B, then C)',
  'd': 'You ✓ A and C and wanted B painted. The game uses A for now. Say which set stays (or mix: e.g. C on the load screen, A in the site screen) in the note.'},
 {'k': 'r152-backs', 'b': 'backs', 'kind': 'img', 't': 'In: the site screen\'s five backdrops and the Glory room',
  'd': 'Gildenmark, Wetlands, Highlands, Ashlands, Asgard (the screen uses the site\'s realm), and the Glory room with its blank tapestry wall — the room is built next, with the twin\'s first visit.'},
 {'k': 'r152-pz', 'b': 'pz151', 'kind': 'img', 't': 'In: the sequence-puzzle pieces and the deep\'s big pieces',
  'd': 'The drawbridge and rope winches, the plank walkway, the sun-font, the mirror (four turns and lit), the light door, the six grid runes with their glow and turning plate, the hint tapestry and tablet, the roots, the sky shaft, the pit\'s edge — and the title\'s birds and fish, clean this time. They go in with the new site generator.'}]
SPR = [['small beasts, bats, insects', '0.4–1.0', 'never', '1.2–1.6', '130–140 %', '80–85 %'], ['swarms, wisps, books, eyes, orbs', '0.8–1.6', 'never', '3–4', '120–130 %', '80–85 %'],
       ['wraiths', '1.6–2.4 (a long glide)', 'never', '5', '120 %', '85 %'], ['birds', '1.0–1.6', '0.6', '3', '135 %', '80 %'], ['spiders, frogs', '0.4–0.9 (a pounce)', '0.6–0.8', '1.8–2.2', '145–150 %', '70 %'],
       ['four-legged beasts, drakes', '1.4–2.6 (a long run)', '1.2–1.6', '4–4.5', '130 %', '75 %'], ['two-legged foes', '1.0–1.8', '1.2', '4', '125 %', '75 %'], ['crabs', '0.8–1.2', '1.0', '3', '125 %', '70 %'],
       ['serpents, eels', '2.0–3.0 (a long rush)', '0.8', '4', '120–125 %', '80 %'], ['casters', '0.8–1.2', '2.2 (spent)', '6', '115 %', '70 %'], ['blobs', '1.0–1.6', '2.0', '5', '120 %', '65 %'], ['turtles', '1.2–1.8', '2.4', '7', '115 %', '60 %']]
NEXT = ['The new site generator: building shapes and the deep, 75 % larger, every old element kept (rooms, centre lakes and open sky, interior walls, water with walkways, roots), with the sequence puzzles (winches, bridges, mirrors, the rune grid) — the Gildenmark first, shown to you site by site',
        'Alphas holding the keys, two kinds of puzzle joined, the state gates, the timed steps, the puzzle wardens',
        'The Glory room and the twin\'s first visit; the tapestry woven from your clears',
        'Round 149\'s picks still waiting: the forge rehaul (with the toil loops), the boss windows and patterns, every phase in its own arena (with the retreats and great stairs), the fairy trials']
out = ('// 79n9-v-lab-r152.js — round 152 (made by tools/lab/r152_lab.py — edit there). Picks: r152-<id>.\nvar R152=' + json.dumps(dict(B=B, IN=IN, SPR=SPR, NEXT=NEXT), ensure_ascii=False, separators=(',', ':')) + ';\n'
       + open(os.path.join(H, 'r152_lab_render.js'), encoding='utf-8').read())
open(os.path.join(R, 'lab', 'src', 'js', '79n9-v-lab-r152.js'), 'w', encoding='utf-8').write(out); print('ok')
