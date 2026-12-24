#!/usr/bin/env python3
"""Dec 24 — the Smeltery's water wheel as a Gemini animation (Kris: "this spinning water wheel is bad for the smelter. we need to create a
full animation for this").

Today the wheel is one painted piece turned on its axle and squashed to the three-quarter view, which reads as a flat disc spinning.
Instead, wave S: the whole working Smeltery painting (vb_smelt and vb_smelt_lit, with their own painted wheel) as the start picture, and a
clip in which only the wheel turns, the flume's water pours over its paddles into the stream, and (lit) the chimney smokes and the forge
mouth glows — the building and camera locked, a seamless loop. anim_cut.py cuts it into a strip; the game plays the strip in place of the
building picture (27zzzzT ZSM178 then stops turning its separate wheel).

    python tools/anim/anim_smelt.py           the two folders (and wave S in sprites/anim/plan.json)
    .\\tools\\anim\\anim_run.ps1 -Wave S -Dry     what would be sent (2 clips, about 8 s of video, roughly $0.56–0.80 — an estimate, not financial advice)
    .\\tools\\anim\\anim_run.ps1 -Wave S          make them; then tell Claude they are in"""
import os, json
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(R, 'sprites', 'anim'); REQ = os.path.join(OUT, 'requests'); PLAN = os.path.join(OUT, 'plan.json')
SRC = os.path.join(R, 'sprites', 'out', 'scenery', 'items')
KEY = (0, 177, 64)
WORDS = {
 'wheel': ('The big wooden water wheel on the side of this smeltery turns steadily and smoothly on its axle, one full slow turn after another; '
           'clear water pours from the wooden flume above onto its paddles and spills off them in splashes and spray into the stream below, '
           'which runs and ripples away. Everything else stays still: the walls, roof, chimney, awning and stones do not move.'),
 'wheel_lit': ('The big wooden water wheel on the side of this working smeltery turns steadily and smoothly on its axle, one full slow turn '
               'after another; clear water pours from the wooden flume onto its paddles and splashes into the stream below; thin grey smoke '
               'rises and drifts from the chimney, and the forge mouth glows and flickers warm orange. Everything else stays still: the walls, '
               'roof, awning and stones do not move.'),
}
STYLE = ('Keep the flat plain green background exactly as it is, with no ground, scenery, shadow or text added. Keep the hand-painted '
         'storybook-cartoon look of the picture: the same building, colors, outline and size, in the same place; the camera is locked and does '
         'not move or zoom. Smooth, calm, natural motion, about 4 seconds, ending exactly as it began so it loops seamlessly. One shot, no cuts.')

def start(src, dst):
    im = Image.open(src).convert('RGBA'); W, H = 1280, 720
    s = min(W * 0.62 / im.width, H * 0.86 / im.height); im = im.resize((max(1, int(im.width * s)), max(1, int(im.height * s))), Image.LANCZOS)
    bg = Image.new('RGBA', (W, H), KEY + (255,)); bg.alpha_composite(im, ((W - im.width) // 2, (H - im.height) // 2))
    bg.convert('RGB').save(dst, quality=94)

def main():
    plan = json.load(open(PLAN)) if os.path.exists(PLAN) else {'requests': []}
    reqs = [q for q in plan['requests'] if q.get('wave') != 'S']
    for move, src in (('wheel', 'vb_smelt.png'), ('wheel_lit', 'vb_smelt_lit.png')):
        d = os.path.join(REQ, 'S', 'smeltery', move + '_f'); os.makedirs(d, exist_ok=True)
        p = os.path.join(SRC, src)
        if not os.path.exists(p): print('missing', p); continue
        if not os.path.exists(os.path.join(d, 'start.jpg')): start(p, os.path.join(d, 'start.jpg'))
        open(os.path.join(d, 'PROMPT.txt'), 'w', encoding='utf-8').write(WORDS[move] + ' ' + STYLE + '\n')
        reqs.append({'wave': 'S', 'char': 'smeltery', 'move': move, 'face': 'f', 'now': 0, 'loop': True, 'id': 'S/smeltery/' + move + '_f', 'key': 'green'})
    plan['requests'] = reqs; json.dump(plan, open(PLAN, 'w'), indent=1)
    print('wave S: 2 folders in sprites/anim/requests/S/smeltery — next: .\\tools\\anim\\anim_run.ps1 -Wave S')

if __name__ == '__main__':
    main()
