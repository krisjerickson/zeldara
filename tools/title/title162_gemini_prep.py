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
 'goose': [('flap', 'The greylag goose flies in place: one strong, steady wingbeat repeating smoothly — wings up high, sweeping down below the body, and up again — its neck stretched forward. It stays in the same place.')],
 'crane': [('flap', 'The common crane flies in place: one slow, deep wingbeat repeating smoothly — wings up, sweeping down, and up again — neck stretched forward, legs trailing straight behind. It stays in the same place.')],
 'bird': [('flap', 'The dark bird flies in place: one full, strong wingbeat repeating smoothly — wings fully up, sweeping down below the body, and back up. It stays in the same place.')],
}
# round 163 (Kris: "make sure we make 4 videos for each of their movements, and then we can iterate between them, in an unsequenced manner"):
# three more takes of every movement, each told a little differently (the side, the pace, how far), so no two plays look alike. The first take
# keeps the words above. Kept as <move>2 … <move>4 (strips <animal>_v<move>2.webp …).
TAKES = {
 'hare': {'look': ['to its other side, a little further', 'up toward the sky, then back down', 'quickly toward a sound behind it, a short glance only'],
          'ears': ['both ears turn outward together, then back', 'only the far ear dips forward and lifts again', 'both ears lower softly flat along its back, then rise again'],
          'nose': ['sniffing upward into the air, the head lifting slightly', 'sniffing down toward the snow at its paws, then back up', 'three quick twitches, a pause, then two more'],
          'groom': ['with both front paws together, washing behind its ears', 'licking one front paw, then smoothing the fur on its cheek', 'a quick scratch behind one ear with a hind paw, then settling']},
 'fox': {'look': ['to its other side, a little further', 'up at a bird passing overhead, following it, then back', 'down at something in the grass by its paws, then back up'],
         'ears': ['only one ear turns back, then forward again', 'both ears flatten a little then prick up alert', 'the ears twitch twice quickly as if hearing a mouse'],
         'yawn': ['a bigger, sleepier yawn with its eyes closing', 'a small yawn followed by licking its nose', 'a yawn and a little shake of the head'],
         'tail': ['sweeping the whole tail slowly across in front of its paws', 'the tail tip flicks up twice, then rests', 'wrapping the tail around its feet, then letting it loosen']},
 'owl': {'turn': ['to its other side, a little further', 'a slow look over its shoulder, then back to the front', 'a quick turn toward a sound, a pause, then a slow turn back'],
         'blink': ['one slow wink with only one eye', 'eyes half closing, sleepy, then opening wide again', 'three quick blinks in a row'],
         'tilt': ['tilting the head to the other side', 'tilting one way, then the other, then upright', 'a deep, curious tilt almost sideways, then back'],
         'ruffle': ['a gentle shake of the whole body, feathers settling', 'stretching one wing out to the side, then folding it back', 'puffing up round and fluffy, then slimming down']},
 'bird': {'flap': ['quicker, lighter wingbeats, three in a row, steady in place', 'two strong beats and then a short glide with the wings held out, then a beat again', 'a fast flutter of small beats, as a small bird hovering']}}
import sys, cv2
HS = next((a for a in sys.argv[1:] if a.endswith('.png')), os.path.join(R, 'sprites', 'incoming', 'sc_tl160_hare.png'))
def settle(fr):      # as tools/title/title155_beasts.py: the outline fringe off, dimmed and cooled to sit in the night painting
    a = fr[..., 3].astype(np.uint8); inner = cv2.erode((a > 40).astype(np.uint8), np.ones((7, 7), np.uint8)); rim = (a > 0) & (inner == 0)
    r, g, b = fr[..., 0].astype(int), fr[..., 1].astype(int), fr[..., 2].astype(int)
    fringe = rim & (((b > r + 25) & (g > r + 10)) | ((r > g + 40) & (b > g + 40)))
    out = fr.copy(); out[..., 3] = np.where(fringe, 0, a); out[..., :3] = np.clip(fr[..., :3] * np.array([0.84, 0.86, 0.9]), 0, 255).astype(np.uint8); return out
SUBJ = {'goose': 'The greylag goose', 'crane': 'The common crane', 'hare': 'The white snow hare', 'fox': 'The small orange fox', 'owl': 'The small brown owl', 'bird': 'The dark bird'}
LEAD = {'look': 'slowly looks', 'ears': 'moves only its ears:', 'nose': 'sniffs,', 'groom': 'grooms itself,', 'yawn': 'yawns:', 'tail': 'moves only its tail:',
        'turn': 'turns ONLY its head, its body perfectly still,', 'blink': 'blinks:', 'tilt': 'tilts its head:', 'ruffle': 'moves its feathers and wings:', 'flap': 'flies in place, staying in the same spot, with'}
def cell(strip, cw, ch, i):
    return Image.open(os.path.join(T, strip)).convert('RGBA').crop((i * cw, 0, (i + 1) * cw, ch))
def keycol(im):
    px = np.asarray(im).reshape(-1, 4); px = px[px[:, 3] > 128][:, :3].astype(float)
    return max(KEYS, key=lambda k: np.percentile(np.linalg.norm(px - np.array(KEYS[k]), axis=1), 2))
out = []
for k, clips in CLIPS.items():
    if k in ('goose', 'crane'):      # round 165 (Kris ✓ both birds): the painted bird, wings up (scenery page title164)
        I = json.load(open(os.path.join(R, 'assets', 'scenery', 'index.json')))['items']['tl_%s_up' % k]; pg = Image.open(os.path.join(R, 'assets', 'scenery', I[0] + '.webp')).convert('RGBA'); src = pg.crop((I[1], I[2], I[1] + I[3], I[2] + I[4]))
    elif k == 'bird':
        J = M.get('bird1'); src = cell('bird1.webp', J['cw'], J['ch'], 0) if J else None
    elif k == 'hare' and os.path.exists(HS):      # round 163 (Kris: "current hare sprite has 1 ear cut off"): the hare's in-between pose straight from its sheet, both ears whole
        g = np.asarray(Image.open(HS).convert('RGBA')); gh, gw = g.shape[0] // 2, g.shape[1] // 4; c0 = settle(g[:gh, :gw]); c0[..., 3] = np.where(c0[..., 3] > 60, c0[..., 3], 0); src = Image.fromarray(c0)      # the soft dark halo round the painting off
    else:
        J = M[k]; strip = '%s_g.webp' % k if M[k].get('g') else '%s_d.webp' % k; src = cell(strip, J['cw'], J['ch'], 0)
    if src is None: continue
    src = src.crop(src.getbbox()); kn = keycol(src); kc = KEYS[kn]
    s = 520 / max(src.size); big = src.resize((round(src.width * s), round(src.height * s)), Image.LANCZOS)
    g = Image.new('RGBA', (1280, 720), kc + (255,)); g.alpha_composite(big, ((1280 - big.width) // 2, (720 - big.height) // 2 + 20)); g.convert('RGB').save(os.path.join(OUT, 'title_%s_key.png' % k))      # one start picture per creature
    for mv, words in clips:
        for v in range(1, 2 if k in ('bird', 'goose', 'crane') else 5):      # round 164: the bird's extra takes wait — Kris wants a goose or a crane instead
            if k == 'hare': cid = 'title_hare_%s_%d' % (mv, v)      # every hare clip made again from the whole-eared picture
            else: cid = 'title_%s_%s' % (k, mv) + ('' if v == 1 else '_%d' % v)
            w = words if v == 1 else '%s %s %s, then comes back to exactly this resting pose.' % (SUBJ[k], LEAD[mv], TAKES[k][mv][v - 2])
            out.append({'id': cid, 'who': k, 'move': mv + ('' if v == 1 else str(v)), 'words': w + LOCK, 'key': kn, 'keypic': 'title_%s_key.png' % k, 'track': k not in ('bird', 'goose', 'crane')})
        if k == 'hare': out.append({'id': 'title_hare_%s' % mv, 'who': k, 'move': mv, 'old': True, 'key': kn, 'track': True, 'words': ''})      # the first hare clips (cut ear): used until their remakes are in
json.dump(out, open(os.path.join(OUT, 'title.json'), 'w'), indent=1)
print(len(out), 'clips:', ', '.join(c['id'] for c in out))
new = [c for c in out if not c.get('old') and not os.path.exists(os.path.join(R, 'sprites', 'frames_pilot', 'out', 'title', c['id'] + '_gemini.mp4'))]
print('to make: %d clips × 4 s × $0.07 ≈ $%.2f (third-party price, to confirm; not financial advice)' % (len(new), len(new) * 4 * 0.07))
