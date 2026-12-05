#!/usr/bin/env python3
"""Round 162 (Kris: "animals still are jumpy going from one position to another … make them like we're starting to make the heros and monsters
with little videos" and "let's make sure to remake all of the title screen sprites as gemini videos instead"): the start pictures and the
words for every moving creature on the title, made as short Gemini (image-to-video) clips instead of painted frames.

For each creature: its resting painted pose (the in-between pose for the hare, fox and owl; the bird's wings-up frame; the fish mid-leap) is
set large on a flat key colour (the one farthest from its own colours), 1280 × 720, and each clip gets its own words: one small, slow,
natural movement that starts AND ends in the same resting pose, the camera locked, nothing else moving. 4 s each at 720p.
Writes sprites/frames_pilot/in/title/<clip>_key.png, sprites/frames_pilot/in/title/title.json (clip, creature, words, key colour, track).
    python3 tools/title/title162_gemini_prep.py        then on the PC:  .\\tools\\sprites\\frames_pilot.ps1 -Set title"""
import os, json, numpy as np
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); T = os.path.join(R, 'assets', 'title', 't155')
OUT = os.path.join(R, 'sprites', 'frames_pilot', 'in', 'title'); os.makedirs(OUT, exist_ok=True)
M = json.load(open(os.path.join(T, 'beasts.json')))
KEYS = {'green': (0, 177, 64), 'magenta': (230, 0, 190), 'blue': (0, 70, 230)}
LOCK = (' The camera is completely still (locked off, no zoom, no pan). The animal stays exactly the same size and in exactly the same place; only the moving'
        ' part moves, slowly and smoothly, like a real animal resting. It starts in this exact pose and ends back in this exact pose. The flat background stays'
        ' one plain colour. Keep the painted storybook style, colours, outlines and proportions exactly; no new objects, no text, no shadow, no camera cuts.')
CLIPS = {
 'hare': [('look', 'The white snow hare slowly turns its head a little to look to one side, pauses, then turns it back to where it was.'),
          ('ears', 'The white snow hare flicks one ear back, then the other, slowly, as if listening, then both ears settle upright again.'),
          ('nose', 'The white snow hare twitches its nose and whiskers, sniffing the air, its head still.'),
          ('groom', 'The white snow hare lifts one front paw and wipes it once over its face, then puts the paw back down.')],
 'fox': [('look', 'The small orange fox slowly turns its head a little to look into the distance on one side, pauses, then turns it back.'),
         ('ears', 'The small orange fox swivels its ears toward a sound, then back.'),
         ('yawn', 'The small orange fox gives a small slow yawn and closes its mouth again.'),
         ('tail', 'The small orange fox curls the tip of its tail slowly, then lets it settle.')],
 'owl': [('turn', 'The small brown owl slowly turns ONLY its head a little to one side, pauses, then back; its body stays perfectly still.'),
         ('blink', 'The small brown owl blinks slowly, once, then again.'),
         ('tilt', 'The small brown owl tilts its head slowly to one side, curious, then back upright.'),
         ('ruffle', 'The small brown owl fluffs its feathers up a little and lets them settle.')],
 'bird': [('flap', 'The dark bird flies in place: one full, strong wingbeat repeating smoothly — wings fully up, sweeping down below the body, and back up. It stays in the same place.')],
}
def cell(strip, cw, ch, i):
    return Image.open(os.path.join(T, strip)).convert('RGBA').crop((i * cw, 0, (i + 1) * cw, ch))
def keycol(im):
    px = np.asarray(im).reshape(-1, 4); px = px[px[:, 3] > 128][:, :3].astype(float)
    return max(KEYS, key=lambda k: np.percentile(np.linalg.norm(px - np.array(KEYS[k]), axis=1), 2))
out = []
for k, clips in CLIPS.items():
    if k == 'bird':
        J = M.get('bird1'); src = cell('bird1.webp', J['cw'], J['ch'], 0) if J else None
    else:
        J = M[k]; strip = '%s_g.webp' % k if M[k].get('g') else '%s_d.webp' % k; src = cell(strip, J['cw'], J['ch'], 0)
    if src is None: continue
    src = src.crop(src.getbbox()); kn = keycol(src); kc = KEYS[kn]
    s = 520 / max(src.size); big = src.resize((round(src.width * s), round(src.height * s)), Image.LANCZOS)
    for mv, words in clips:
        cid = 'title_%s_%s' % (k, mv); g = Image.new('RGBA', (1280, 720), kc + (255,)); g.alpha_composite(big, ((1280 - big.width) // 2, (720 - big.height) // 2 + 20))
        g.convert('RGB').save(os.path.join(OUT, cid + '_key.png'))
        out.append({'id': cid, 'who': k, 'move': mv, 'words': words + LOCK, 'key': kn, 'track': k != 'bird'})
json.dump(out, open(os.path.join(OUT, 'title.json'), 'w'), indent=1)
print(len(out), 'clips:', ', '.join(c['id'] for c in out))
print('cost: %d clips × 4 s × $0.07 ≈ $%.2f (third-party price, to confirm; not financial advice)' % (len(out), len(out) * 4 * 0.07))
