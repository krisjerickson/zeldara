#!/usr/bin/env python3
"""Jan 1, late — Watchman Corr's clips made again (Kris: "let's remake these animations for him to carry a spear in one hand, and a latern in
the other"). Wave N3: the three new painted pictures of Corr (vf_guard0101_f / _s / _b, request r0101b) are the start pictures; Gemini turns
each into a 4-second move, anim_cut.py cuts it, and the game's vf_guard strips are replaced.

    .\\tools\\sprites\\paint.ps1 -List r0101b      the three pictures first (one sheet)
    python3 tools/anim/anim_guard0101.py           the six request folders (sprites/anim/requests/N3/vf_guard/<move>_<facing>)
    .\\tools\\anim\\anim_run.ps1 -Wave N3           six clips, 24 s of video, about $1.70 (an estimate, not financial advice)"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import anim_plan as AP
import anim_npc as NP
from PIL import Image
SRC = os.path.join(AP.R, 'sprites', 'out', 'scenery', 'items')
HOLD = ' He keeps his spear upright in his right hand and his small iron lantern hanging from his left hand the whole time; both stay in his hands, the lantern swinging only a little, its flame glowing steadily.'
MOVES = [('idle', 'f', 'f'), ('talk', 'f', 'f'), ('work', 'f', 'f'), ('move', 'f', 'f'), ('move', 's', 's'), ('move', 'b', 'b')]
WORK = 'walks his night round in place, slowly, then stops, lifts his head and calls out the hour (the mouth open wide), then walks on'

def start(src, dst):
    im = Image.open(src).convert('RGBA'); im = im.crop(im.getbbox()); k = 520 / max(im.size)
    im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
    g = Image.new('RGBA', (1280, 720), AP.KEYS['magenta'] + (255,)); g.alpha_composite(im, ((1280 - im.width) // 2, max(0, 720 - 70 - im.height)))
    g.convert('RGB').save(dst, quality=93)

def main():
    p = os.path.join(AP.OUT, 'plan.json'); P = json.load(open(p))
    R = [q for q in P['requests'] if q.get('wave') != 'N3']; n = 0
    for mv, fc, pic in MOVES:
        s = os.path.join(SRC, 'vf_guard0101_%s.png' % pic)
        if not os.path.isfile(s): print('  not painted yet:', s, '- run .\\tools\\sprites\\paint.ps1 -List r0101b first'); continue
        d = os.path.join(AP.REQ, 'N3', 'vf_guard', mv + '_' + fc); os.makedirs(d, exist_ok=True); start(s, os.path.join(d, 'start.jpg'))
        words = WORK if mv == 'work' else NP.WORDS[mv]
        txt = ('The character ' + AP.FACE[fc] + ' ' + words + '.' + HOLD + ' ' +
               AP.STYLE.format(key='magenta', loop=', ending exactly as it began so it loops seamlessly'))
        open(os.path.join(d, 'PROMPT.txt'), 'w', encoding='utf-8').write(txt + '\n')
        R.append({'wave': 'N3', 'char': 'vf_guard', 'move': mv, 'face': fc, 'now': 2, 'loop': True, 'id': 'N3/vf_guard/%s_%s' % (mv, fc), 'key': 'magenta'}); n += 1
    P['requests'] = R; json.dump(P, open(p, 'w'), indent=1)
    print('wave N3: %d folders in sprites/anim/requests/N3/vf_guard - next: .\\tools\\anim\\anim_run.ps1 -Wave N3' % n)

if __name__ == '__main__':
    main()
