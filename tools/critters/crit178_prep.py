#!/usr/bin/env python3
"""Round 178 (Kris: "the butterflies need a gemini animation, the choppiness between sprite images is annoying. let's request these and for other
moving creatures that move fast enough that its annoying"). The world's small fast creatures — butterflies, dragonflies, crows, gulls, the bat
swarm — flap through 4–8 painted frames, which reads as choppy. As with the title's geese (round 176), each gets a Gemini Omni Flash clip of its
own painted figure flapping in place, later cut into a smooth loop of 24+ frames (tools/critters/crit178_cut.py) and played in the world.
Writes the start pictures (the creature on a flat key colour, 1280×720) into sprites/frames_pilot/in/title/ and adds the requests to its
title.json, so the same runner sends them:   .\\tools\\title\\title_gemini.ps1 -Only crit_butterfly,crit_dragonfly,crit_crow,crit_gull,crit_bats
    python3 tools/critters/crit178_prep.py"""
import os, json, numpy as np
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); IN = os.path.join(R, 'sprites', 'frames_pilot', 'in', 'title')
SC = json.load(open(os.path.join(R, 'assets', 'scenery', 'index.json')))['items']
KEYS = {'green': (0, 177, 64), 'magenta': (230, 0, 190), 'blue': (0, 70, 230)}
STILL = ('The camera is completely still (locked off, no zoom, no pan). The creature stays exactly the same size and in exactly the same place in the frame; '
         'only its wings move, smoothly and naturally, like a real {what}. It starts in this exact pose and ends back in this exact pose so the clip loops seamlessly. '
         'The flat background stays one plain colour. Keep the painted storybook style, colours, outlines and proportions exactly; no new objects, no text, no shadow, no camera cuts.')
C = [('crit_butterfly', 'butterfly', 'an_butterfly2_1', 'The butterfly hovers in place, beating its wings in soft, quick, fluttering strokes, the wings opening wide and folding up together, its body bobbing very slightly. ', 'butterfly'),
     ('crit_dragonfly', 'dragonfly', 'an_dragonfly2_1', 'The dragonfly hovers in place, its four clear wings blurring in fast, even beats, the long body held level with a tiny bob. ', 'dragonfly'),
     ('crit_crow', 'crow', 'an_crow_1', 'The crow flies in place: steady, strong wingbeats, the wings rising high and sweeping down below the body, its head held forward. ', 'crow in flight'),
     ('crit_gull', 'gull', 'an_gull_1', 'The gull flies in place with long, easy wingbeats, gliding a moment between strokes, wings bending at the wrist. ', 'gull in flight'),
     ('crit_bats', 'bats', 'vd_bat_swarm', 'The small swarm of bats flutters in place, each bat beating its leathery wings quickly and out of step with the others, the swarm keeping its shape. ', 'bat swarm')]
def piece(pid):
    it = SC[pid]; im = Image.open(os.path.join(R, 'assets', 'scenery', it[0] + '.webp')).convert('RGBA'); c = im.crop((it[1], it[2], it[1] + it[3], it[2] + it[4])); return c.crop(c.getbbox())
def main():
    J = json.load(open(os.path.join(IN, 'title.json'))); have = {c['id'] for c in J}; made = 0
    for cid, who, pid, words, what in C:
        if pid not in SC: print('no painted', pid); continue
        im = piece(pid); px = np.asarray(im).reshape(-1, 4); px = px[px[:, 3] > 128][:, :3].astype(float)
        kn = max(KEYS, key=lambda k: np.percentile(np.linalg.norm(px - np.array(KEYS[k]), axis=1), 2))
        k = 420 / max(im.size); big = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
        g = Image.new('RGBA', (1280, 720), KEYS[kn] + (255,)); g.alpha_composite(big, ((1280 - big.width) // 2, (720 - big.height) // 2)); g.convert('RGB').save(os.path.join(IN, cid + '_key.png'))
        e = {'id': cid, 'who': who, 'move': 'flap', 'words': words + STILL.format(what=what), 'key': kn, 'keypic': cid + '_key.png', 'track': False, 'crit': pid}
        if cid in have: J = [e if c['id'] == cid else c for c in J]
        else: J.append(e)
        made += 1
    json.dump(J, open(os.path.join(IN, 'title.json'), 'w'), indent=1, ensure_ascii=False)
    print('%d creature clips asked (about $%.2f at ~$0.28 a clip — an estimate, not financial advice)' % (made, made * 0.28))
if __name__ == '__main__': main()
