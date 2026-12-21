#!/usr/bin/env python3
"""Round 176c (Kris: "the fish jumping to also be a little video instead of sprites, and 5 different ways for it to jump"): the start picture and
the words for five Gemini clips of the title's leaping fish, added to sprites/frames_pilot/in/title/title.json (the list title_gemini.ps1 reads).
The start picture is the painted fish bursting out of its little splash pool (tl_fish2_2, saved as title_fish_src.png), set low and centred on
magenta (the fish and its water are blue and silver) with room above for the leap. Unlike the animals, the fish is NOT held in place: the
clip's whole leap is kept, the splash pool fixed at the bottom of the picture (track false).
    python3 tools/title/title176_fish_prep.py          then on the PC:  .\\tools\\title\\title_gemini.ps1 -Only title_fish_hop,…"""
import os, json
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); IN = os.path.join(R, 'sprites', 'frames_pilot', 'in', 'title')
KC = (230, 0, 190)
LOCK = (' The camera is completely still (locked off, no zoom, no pan). The little splash pool stays exactly where it is at the bottom of the'
        ' picture, the same size. Only one fish, the same fish, the same size all the way through. The flat magenta background stays one plain colour'
        ' everywhere above and around the water. Keep the painted storybook style, colours and dark outlines exactly; no new objects, no text, no'
        ' shadow, no camera cuts. It ends with the fish gone under the water and only the small calm ripple rings left, still for the last second.')
JUMPS = [
 ('hop', 'The silver fish springs out of the water in one quick, low hop — just above the pool, a short arc to the right — and slips straight back in nose first with a small splash.'),
 ('arc', 'The silver fish leaps high straight up out of the water, bends its body into a graceful crescent at the very top of the leap, then dives back down head first into the same pool with a splash and a few droplets.'),
 ('twist', 'The silver fish leaps up out of the water and twists one full turn in the air, its silver side flashing in the light, then drops back into the pool tail first with a splash.'),
 ('skip', 'The silver fish bursts out of the water at a low angle toward the right, skims and skips once off the water\'s surface with a tiny splash, and slides back under the water at the edge of the pool.'),
 ('flop', 'The silver fish leaps up clumsily, wriggles its whole body and flaps its tail in the air at the top, then falls back flat on its side with a big round splash, droplets falling back into the pool.')]
src = Image.open(os.path.join(IN, 'title_fish_src.png')).convert('RGBA'); src = src.crop(src.getbbox())
s = 260 / src.width; big = src.resize((round(src.width * s), round(src.height * s)), Image.LANCZOS)
g = Image.new('RGBA', (1280, 720), KC + (255,)); g.alpha_composite(big, ((1280 - big.width) // 2, 720 - big.height - 40)); g.convert('RGB').save(os.path.join(IN, 'title_fish_key.png'))
P = os.path.join(IN, 'title.json'); L = [c for c in json.load(open(P)) if c.get('who') != 'fish']
for mv, w in JUMPS: L.append({'id': 'title_fish_' + mv, 'who': 'fish', 'move': mv, 'words': w + LOCK, 'key': 'magenta', 'keypic': 'title_fish_key.png', 'track': False})
json.dump(L, open(P, 'w'), indent=1); print(len(L), 'clips;', ', '.join('title_fish_' + m for m, _ in JUMPS))
