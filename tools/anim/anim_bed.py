#!/usr/bin/env python3
"""Round 178 — the heroes going to bed, sleeping and getting up, as Gemini clips (Kris: "We also need a full Gemini animation for the hero
going into the bed, sleeping, and getting out of bed").

Three moves for each hero (Zoldor hero_m, Zola hero_f), wave B, made in two steps because each clip starts from a picture:
  B1  bed_in   the hero beside the painted bed (tf_bed) → turns back the blanket, climbs in, lies down, pulls the blanket up, closes the eyes
  B2  sleep    from the last frame of bed_in: asleep, breathing slowly (a seamless loop)
      bed_out  from the same last frame: wakes, sits up, stretches, throws back the blanket, climbs out and stands beside the bed
The start pictures are built here from the game's own painted pieces (the hero's front idle frame from the atlas, the bed from the scenery
sheets), on the key color the heroes' clips already use, so anim_cut.py cuts them like every other move.

    python tools/anim/anim_bed.py            B1: the bed_in folders (and adds wave B to sprites/anim/plan.json)
    python tools/anim/anim_bed.py --only hero_m     just one hero (Dec 22: Zoldor first, Zola made to match once his are right)
    python tools/anim/anim_bed.py --chain    B2: once bed_in's clips are in — the sleep and bed_out folders from their last frames
Then: .\\tools\\anim\\anim_run.ps1 -Wave B   (each time; it only sends folders with a start picture and no clip yet)"""
import os, sys, json, subprocess
import numpy as np
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(R, 'sprites', 'anim'); REQ = os.path.join(OUT, 'requests'); PLAN = os.path.join(OUT, 'plan.json')
AT = json.load(open(os.path.join(R, 'assets', 'atlas', 'index.json')))['frames']
SC = json.load(open(os.path.join(R, 'assets', 'scenery', 'index.json')))['items']
KEYS = {'green': (0, 177, 64), 'magenta': (230, 0, 190), 'blue': (0, 70, 230)}
HEROES = {'hero_m': 'the young man (Zoldor)', 'hero_f': 'the young woman (Zola)'}
STYLE = ('It is the SAME person from the first frame to the last: the same face, hair, clothes, colors and body shape, and the same size '
         'relative to the bed the whole time — never smaller, taller or different. '
         'Keep the flat plain {key} background exactly as it is, with no floor, room, scenery, shadow or text. Keep the hand-painted '
         'storybook-cartoon look of the picture: the same face, clothes, colors and proportions, and the same bed. The bed stays exactly where '
         'it is and the same size; the camera is locked and does not move or zoom. Smooth, calm, natural motion, about 4 seconds{loop}. '
         'Nothing new appears.')
WORDS = {
 'bed_in': '{who} stands beside the bed, turns back the blanket, sits on the edge of the bed, swings the legs up, lies down on the pillow, '
           'pulls the blanket up to the chest and closes the eyes, ending asleep',
 'sleep': '{who} lies asleep in the bed under the blanket, breathing slowly and deeply, the chest rising and falling, a tiny shift of the head',
 'bed_out': '{who} wakes in the bed, opens the eyes, sits up and stretches the arms, throws back the blanket, swings the legs over the side, '
            'stands up beside the bed and stands ready, ending in the same standing place as a hero ready to walk'}
LOOP = {'sleep'}
HERO_TO_BED = 0.6      # the hero's height / the bed's length, as in the house

def frame(cid, mv='idle', fc='f'):
    ks = sorted((k for k in AT if k.startswith('%s/%s/%s/' % (cid, mv, fc))), key=lambda k: int(k.rsplit('/', 1)[1]) if k.rsplit('/', 1)[1].isdigit() else 99)
    f = AT[ks[0]]; pg, x, y, w, h, sw, sh, ox, oy = f[:9]
    im = Image.open(os.path.join(R, 'assets', 'atlas', pg + '.webp')).convert('RGBA')
    L, T = min(0, ox), min(0, oy); cell = Image.new('RGBA', (max(sw, ox + w) - L, max(sh, oy + h) - T)); cell.alpha_composite(im.crop((x, y, x + w, y + h)), (ox - L, oy - T))
    return cell.crop(cell.getbbox())

def piece(pid):
    it = SC[pid]; im = Image.open(os.path.join(R, 'assets', 'scenery', it[0] + '.webp')).convert('RGBA')
    c = im.crop((it[1], it[2], it[1] + it[3], it[2] + it[4])); return c.crop(c.getbbox())

def key_for(*ims):
    px = np.concatenate([np.asarray(i).reshape(-1, 4) for i in ims]); px = px[px[:, 3] > 128][:, :3].astype(float)
    return max(KEYS, key=lambda k: np.percentile(np.linalg.norm(px - np.array(KEYS[k]), axis=1), 2))

def start_in(cid, dst):
    # Dec 22 (Kris: "bed needs to be longer for zoldor, as he gets smaller as he goes in and out of bed … delete the tall pillars and cover
    # for the bed, as this was not there before"): the home's own bed (if_bed, no canopy), and the hero at his size beside it in the game
    # (about 0.6 of the bed's length — he was 0.85, too big to lie in it, so Gemini shrank him).
    hero, bed = frame(cid), piece('if_bed' if 'if_bed' in SC else 'tf_bed')
    kn = key_for(hero, bed)
    bh = 500; bed = bed.resize((round(bed.width * bh / bed.height), bh), Image.LANCZOS)
    hh = round(bh * HERO_TO_BED); hero = hero.resize((round(hero.width * hh / hero.height), hh), Image.LANCZOS)
    g = Image.new('RGBA', (1280, 720), KEYS[kn] + (255,)); base = 720 - 60
    bx = 640 - (bed.width + 40 + hero.width) // 2
    g.alpha_composite(bed, (bx, base - bed.height)); g.alpha_composite(hero, (bx + bed.width + 40, base - hero.height))
    g.convert('RGB').save(dst, quality=93); return kn

def last_frame(mp4, dst):
    """the clip's last frame, as the next clip's start (ffmpeg, as anim_cut uses)"""
    r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-sseof', '-0.15', '-i', mp4, '-frames:v', '1', '-q:v', '2', dst])
    return r.returncode == 0 and os.path.isfile(dst)

def write(q, kn, d):
    txt = WORDS[q['move']].format(who=HEROES[q['char']]) + '. ' + STYLE.format(key=kn, loop=', ending exactly as it began so it loops seamlessly' if q['move'] in LOOP else '')
    open(os.path.join(d, 'PROMPT.txt'), 'w', encoding='utf-8').write(txt[0].upper() + txt[1:] + '\n')

def main():
    chain = '--chain' in sys.argv
    P = json.load(open(PLAN)) if os.path.isfile(PLAN) else {'made': 'tools/anim/anim_plan.py', 'secs': 4, 'cost_s': 0.07, 'requests': []}
    L = [q for q in P['requests'] if q.get('wave') != 'B']; B = [q for q in P['requests'] if q.get('wave') == 'B']
    have = {q['id']: q for q in B}; made = 0; wait = []
    only = sys.argv[sys.argv.index('--only') + 1] if '--only' in sys.argv else None      # Dec 22: Zoldor first, then Zola to match
    for cid in HEROES:
        if only and cid != only: continue
        for mv in (['bed_in'] + (['sleep', 'bed_out'] if chain else [])):
            q = have.get('B/%s/%s_f' % (cid, mv)) or {'wave': 'B', 'char': cid, 'move': mv, 'face': 'f', 'now': 0, 'loop': mv in LOOP, 'id': 'B/%s/%s_f' % (cid, mv)}
            d = os.path.join(REQ, 'B', cid, mv + '_f'); os.makedirs(d, exist_ok=True); sp = os.path.join(d, 'start.jpg')
            if not os.path.isfile(sp):
                if mv == 'bed_in': q['key'] = start_in(cid, sp); made += 1
                else:
                    src = os.path.join(REQ, 'B', cid, 'bed_in_f', 'clip.mp4')
                    if not os.path.isfile(src) or not last_frame(src, sp): wait.append(cid + ' ' + mv); continue
                    q['key'] = have.get('B/%s/bed_in_f' % cid, {}).get('key', 'green'); made += 1
            q.setdefault('key', 'green'); write(q, q['key'], d); have[q['id']] = q
    P['requests'] = L + list(have.values()); json.dump(P, open(PLAN, 'w'), indent=0)
    print('%d start picture(s) made; wave B now has %d request(s)%s' % (made, len(have), ('; waiting for bed_in clips: ' + ', '.join(wait)) if wait else ''))
    print('Next: .\\tools\\anim\\anim_run.ps1 -Wave B' + ('' if chain else '   then   python tools\\anim\\anim_bed.py --chain   and   .\\tools\\anim\\anim_run.ps1 -Wave B   again'))

if __name__ == '__main__': main()
