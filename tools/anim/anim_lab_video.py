#!/usr/bin/env python3
"""Dec 27 — the Lab's Anim tab, revived (Kris: "revive this section of the lab for all of the movements we currently have animated").
Makes one looping contact video per set of cut Gemini moves (sprites/anim/strips/<char>/<move>_<facing>.webp + .json): one row a
character, one cell a move, every strip playing at the game's 12 frames a second, labeled. Raw clips (the flyers) are tiled as they came.
    python3 tools/anim/anim_lab_video.py --set G            the eight guardians       -> sprites/anim/lab/G.mp4
    python3 tools/anim/anim_lab_video.py --set M1 / M2      the mage masters (8 + 8)
    python3 tools/anim/anim_lab_video.py --set SPELL        the four remade spells (Meteor, Time-slow; both heroes)
    python3 tools/anim/anim_lab_video.py --set BED          going to bed, asleep, getting up (both heroes)
    python3 tools/anim/anim_lab_video.py --set FLY          the flyers' 20 chained moves (raw clips)"""
import os, sys, json, glob, subprocess, shutil, argparse
from PIL import Image, ImageDraw, ImageFont
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ST = os.path.join(R, 'sprites', 'anim', 'strips'); OUT = os.path.join(R, 'sprites', 'anim', 'lab')
NAMES = {'boss_goblin_king': 'Grubnash', 'boss_dark_warlock': 'Morvane', 'boss_swamp_witch': 'Greenteeth', 'boss_storm_mage': 'Tharnwald',
         'boss_rock_dragon': 'Grauldr', 'boss_iron_sentinel': 'Brokkrun', 'boss_lava_titan': 'Surtvald', 'boss_shadow_lord': 'Malgorath',
         'hero_m': 'Zoldor', 'hero_f': 'Zola'}
FPS = 12; SECS = int(os.environ.get("LABSECS", 8)); CELL = (210, 220); BG = (58, 54, 50)

def font(n):
    for p in ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 'C:/Windows/Fonts/arial.ttf']:
        if os.path.exists(p): return ImageFont.truetype(p, n)
    return ImageFont.load_default()

def strips(chars, moves=None):
    rows = []
    for c in chars:
        L = []
        for j in sorted(glob.glob(os.path.join(ST, c, '*.json'))):
            mv = os.path.basename(j)[:-5]
            if moves and mv not in moves: continue
            m = json.load(open(j)); im = Image.open(j[:-5] + '.webp').convert('RGBA')
            nc = m.get('cols') or m['n']; L.append((mv, m, [im.crop(((i % nc) * m['cw'], (i // nc) * m['h'], (i % nc + 1) * m['cw'], (i // nc + 1) * m['h'])) for i in range(m['n'])]))      # Dec 27: strips in rows
        if L: rows.append((c, L))
    return rows

def wrap(rows, k=8):      # a set with one character and many moves: rows of k moves
    out = []
    for c, L in rows:
        for i in range(0, len(L), k): out.append((c if i == 0 else '', L[i:i + k]))
    return out

def render(rows, path, title):
    rows = wrap(rows)
    cols = max(len(L) for _, L in rows); W = 150 + cols * CELL[0]; H = 44 + len(rows) * CELL[1]
    tmp = path + '_f'; shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp)
    F, FB = font(14), font(17)
    for t in range(FPS * SECS):
        img = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(img); d.text((10, 12), title, fill=(245, 232, 205), font=FB)
        for r, (c, L) in enumerate(rows):
            y0 = 44 + r * CELL[1]; d.text((10, y0 + CELL[1] // 2 - 8), NAMES.get(c, c.replace('mg_', '').replace('_', ' ')), fill=(255, 236, 190), font=FB)
            for k, (mv, m, fr) in enumerate(L):
                x0 = 150 + k * CELL[0]; n = len(fr)
                i = t % n if m.get('loop') else min(n - 1, t % (n + 8))      # a one-shot move plays, holds its last frame a moment, and starts again
                f = fr[i]; s = min((CELL[0] - 6) / f.width, (CELL[1] - 30) / f.height); f2 = f.resize((max(1, int(f.width * s)), max(1, int(f.height * s))))      # Dec 27 (Kris: the Lab cut the sides off): every frame whole, fitted to its cell
                img.paste(f2, (x0 + (CELL[0] - f2.width) // 2, y0 + CELL[1] - 26 - f2.height), f2)
                d.text((x0 + CELL[0] // 2 - d.textlength(mv, font=F) / 2, y0 + CELL[1] - 22), mv, fill=(225, 215, 195), font=F)
        img.save(os.path.join(tmp, '%04d.png' % t))
    sc = 'scale=min(1400\\,iw):-2'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', os.path.join(tmp, '%04d.png'), '-vf', sc, '-c:v', 'libx264',
                    '-pix_fmt', 'yuv420p', '-crf', '28', '-movflags', '+faststart', path], check=True)
    shutil.rmtree(tmp, ignore_errors=True); print(path, os.path.getsize(path) // 1024, 'KB')

def fly(path):
    src = os.path.join(R, 'sprites', 'frames_pilot', 'out', 'title'); ids = sorted(f for f in os.listdir(src) if f.startswith('crit_') and f.count('_') >= 3)
    ins = []; [ins.extend(['-i', os.path.join(src, f)]) for f in ids]
    n = len(ids); cols = 5; rows = (n + cols - 1) // cols
    fl = ''.join('[%d:v]scale=256:144,drawtext=text=\'%s\':x=6:y=6:fontsize=14:fontcolor=white:box=1:boxcolor=black@0.5[v%d];' % (i, ids[i][5:-11], i) for i in range(n))
    lay = '|'.join('%d_%d' % ((i % cols) * 256, (i // cols) * 144) for i in range(n))
    fl += ''.join('[v%d]' % i for i in range(n)) + 'xstack=inputs=%d:layout=%s:fill=black[o]' % (n, lay)
    r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error'] + ins + ['-filter_complex', fl, '-map', '[o]', '-t', '4', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '28', path])
    if r.returncode:   # no drawtext in this ffmpeg: tile without the names
        fl = ''.join('[%d:v]scale=256:144[v%d];' % (i, i) for i in range(n)) + ''.join('[v%d]' % i for i in range(n)) + 'xstack=inputs=%d:layout=%s:fill=black[o]' % (n, lay)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error'] + ins + ['-filter_complex', fl, '-map', '[o]', '-t', '4', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '28', path], check=True)
    print(path, os.path.getsize(path) // 1024, 'KB', ids)

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('--set', required=True); s = a.parse_args().set; os.makedirs(OUT, exist_ok=True)
    G = [c for c in NAMES if c.startswith('boss_')]; M = sorted(os.path.basename(p) for p in glob.glob(os.path.join(ST, 'mg_*')))
    if s == 'G': render(strips(G), os.path.join(OUT, 'G.mp4'), 'Wave G - the eight realm guardians (45 moves, cut Dec 22)')
    elif s == 'M1': render(strips(M[:8]), os.path.join(OUT, 'M1.mp4'), 'Wave M - the mage masters, 1 of 2')
    elif s == 'M2': render(strips(M[8:]), os.path.join(OUT, 'M2.mp4'), 'Wave M - the mage masters, 2 of 2')
    elif s == 'SPELL': render(strips(['hero_m', 'hero_f'], {'meteor_s', 'timeslow_s'}), os.path.join(OUT, 'SPELL.mp4'), 'Meteor and Time-slow, remade with the staff (Dec 21)')
    elif s == 'BED': render(strips(['hero_m', 'hero_f'], {'bed_in_f', 'sleep_f', 'bed_out_f'}), os.path.join(OUT, 'BED.mp4'), 'Going to bed, asleep, getting up (wave B)')
    elif s == 'FLY': fly(os.path.join(OUT, 'FLY.mp4'))
    elif s in ('C1', 'C2'): Cs = sorted(os.path.basename(p) for p in glob.glob(os.path.join(ST, 'cw_*'))); render(strips(Cs[:6] if s == 'C1' else Cs[6:]), os.path.join(OUT, s + '.mp4'), 'Wave C - the castle wardens, %s of 2' % s[1])
    elif s == 'A': render(strips(G, {'appear_f', 'appear_q'}), os.path.join(OUT, 'A.mp4'), 'Wave A - the guardians appearing (asked as a dissolve, played backwards)')
    elif s in ('HM', 'HF'): render(strips(['hero_m' if s == 'HM' else 'hero_f']), os.path.join(OUT, s + '.mp4'), ('Zoldor' if s == 'HM' else 'Zola') + ' - every move, re-cut Dec 27')
