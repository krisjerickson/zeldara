#!/usr/bin/env python3
"""Round 159 — draws every adventure site's floors as maps with the puzzle pieces, the places you fight and the key features marked
(from tests/out/sites159.json, made by site_dump.py). Writes <out>/<site>.png (all its floors side by side) and <out>/legend.png.
    python3 tools/sites159/site_maps.py <out_dir>"""
import sys, os, json, math
from PIL import Image, ImageDraw, ImageFont
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, 'tests', 'out', 'sites159')
os.makedirs(OUT, exist_ok=True)
S = json.load(open(os.path.join(R, 'tests', 'out', 'sites159.json')))
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def font(n): return ImageFont.truetype(FONT, n)
# what each piece is drawn as: (letter, colour, meaning)
PIECE = {
 'wake': ('★', (255, 200, 60), 'the floor\'s main deed: free, wake, ring, light, bind… (see each site)'),
 'rune': ('R', (90, 220, 230), 'trap rune: touch it to still the trap ground nearby'),
 'lever': ('L', (240, 150, 70), 'lever: opens a gate or turns the floor'),
 'winch': ('W', (240, 150, 70), 'winch / sluice: lowers a bridge or raises the water'),
 'gate': ('▮', (200, 90, 60), 'gate: shut until its lever or plate'),
 'plate': ('P', (170, 170, 190), 'pressure plate: stand on it or push a block onto it'),
 'block': ('B', (150, 130, 110), 'push-block (onto a plate)'),
 'verse': ('V', (190, 150, 255), 'verse-stone: read them in order'),
 'step': ('S', (200, 170, 255), 'mirror step: walk them in the order shown'),
 'tune': ('T', (120, 200, 255), 'tuning stone: ring them low to high'),
 'pick': ('?', (255, 120, 160), 'pick the odd one (one of these lies)'),
 'cab': ('C', (230, 190, 90), 'locked cabinet: a side reward (the floor\'s Keeper carries its key)'),
 'sitekey': ('K', (255, 230, 120), 'the site\'s key-piece (the Keeper carries it)'),
}
FLOOR, WALL, TRAP = (222, 214, 196), (52, 50, 58), (236, 140, 60)
def draw_floor(f, px=7):
    W, H = f['w'], f['h']; im = Image.new('RGB', (W * px, H * px), WALL); d = ImageDraw.Draw(im)
    sol = f['solid']
    for y in range(H):
        for x in range(W):
            if sol[y * W + x] == '0': d.rectangle([x * px, y * px, x * px + px - 1, y * px + px - 1], fill=FLOOR)
    # side rooms (dashed outline), calm rooms (green ring), traps (orange hatch)
    for r in f.get('rooms') or []:
        if len(r) >= 4: x, y, w, h = r[:4]; d.rectangle([x * px, y * px, (x + w) * px, (y + h) * px], outline=(120, 110, 150), width=2)
    for tr in ((f.get('pzx') or {}).get('traps') or []):
        for c in tr.get('cells', []):
            x, y = c; d.rectangle([x * px, y * px, x * px + px - 1, y * px + px - 1], fill=(240, 196, 150)); d.line([x * px, y * px + px - 1, x * px + px - 1, y * px], fill=TRAP, width=1)
    for c in f.get('calm') or []:
        if c and c[0] == c[0]: x, y = c; d.ellipse([(x - 2.5) * px, (y - 2.5) * px, (x + 2.5) * px, (y + 2.5) * px], outline=(70, 170, 90), width=3)
    # the lights (warm dots)
    for L in f.get('lights') or []:
        x, y = L[0], L[1]; col = L[2] or '#ffd890'
        try: rgb = tuple(int(col.lstrip('#')[i:i + 2], 16) for i in (0, 2, 4))
        except Exception: rgb = (255, 216, 144)
        d.ellipse([x * px - 3, y * px - 3, x * px + 3, y * px + 3], fill=rgb, outline=(90, 70, 30))
    fs = font(max(10, int(px * 1.7)))
    def mark(x, y, txt, col, shape='circle', r=None):
        r = r or px * 1.25; cx, cy = x * px + px / 2, y * px + px / 2
        if shape == 'circle': d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=col, outline=(20, 20, 24), width=2)
        elif shape == 'square': d.rectangle([cx - r, cy - r, cx + r, cy + r], fill=col, outline=(20, 20, 24), width=2)
        elif shape == 'diamond': d.polygon([(cx, cy - r * 1.2), (cx + r * 1.2, cy), (cx, cy + r * 1.2), (cx - r * 1.2, cy)], fill=col, outline=(20, 20, 24))
        elif shape == 'up': d.polygon([(cx, cy - r * 1.3), (cx + r * 1.2, cy + r), (cx - r * 1.2, cy + r)], fill=col, outline=(20, 20, 24))
        elif shape == 'down': d.polygon([(cx, cy + r * 1.3), (cx + r * 1.2, cy - r), (cx - r * 1.2, cy - r)], fill=col, outline=(20, 20, 24))
        if txt: d.text((cx, cy + 1), txt, font=fs, fill=(15, 15, 20), anchor='mm')
    for o in f.get('pz') or []:
        if o['t'] == 'gate' and o.get('cells'):
            for c in o['cells']: d.rectangle([c[0] * px, c[1] * px, c[0] * px + px - 1, c[1] * px + px - 1], fill=(200, 90, 60))
            continue
        L, col, _ = PIECE.get(o['t'], ('·', (200, 200, 200), ''))
        mark(o['x'], o['y'], L, col)
    for t in f.get('treasure') or []:
        if t and t[0] == t[0]: mark(t[0], t[1], '', (240, 200, 70), 'square', px * 0.9)
    ch = (f.get('pzx') or {}).get('chest')
    if ch and isinstance(ch, list) and len(ch) >= 2 and isinstance(ch[0], (int, float)): mark(ch[0], ch[1], '', (240, 200, 70), 'square', px * 0.9)
    for s in f.get('secrets') or []:
        if s.get('at'): mark(s['at'][0], s['at'][1], '', (170, 90, 220), 'diamond', px)
    if f.get('entry'): mark(f['entry'][0], f['entry'][1], '', (70, 200, 90), 'up', px * 1.3)
    if f.get('exit'): mark(f['exit'][0], f['exit'][1], '', (70, 130, 240), 'down', px * 1.3)
    return im
def legend():
    rows = [('up', (70, 200, 90), 'the way in'), ('down', (70, 130, 240), 'the stairs on (or the boss on the last floor)'), ('square', (240, 200, 70), 'chest / treasure'),
            ('diamond', (170, 90, 220), 'secret door or room'), ('ring', (70, 170, 90), 'calm room (no fighting, a breather)'), ('dot', (255, 216, 144), 'a light (torch, brazier, lamp)'),
            ('trap', TRAP, 'trap ground (rubble, flame, shade…)'), ('room', (120, 110, 150), 'side room / vault')] + [(k, v[1], v[0] + '  ' + v[2]) for k, v in PIECE.items()]
    im = Image.new('RGB', (760, 26 * len(rows) + 16), (24, 24, 30)); d = ImageDraw.Draw(im); f = font(15)
    for i, (k, col, txt) in enumerate(rows):
        y = 10 + i * 26; cx, cy = 18, y + 10
        if k == 'up': d.polygon([(cx, cy - 9), (cx + 8, cy + 7), (cx - 8, cy + 7)], fill=col)
        elif k == 'down': d.polygon([(cx, cy + 9), (cx + 8, cy - 7), (cx - 8, cy - 7)], fill=col)
        elif k == 'square': d.rectangle([cx - 7, cy - 7, cx + 7, cy + 7], fill=col)
        elif k == 'diamond': d.polygon([(cx, cy - 9), (cx + 9, cy), (cx, cy + 9), (cx - 9, cy)], fill=col)
        elif k == 'ring': d.ellipse([cx - 9, cy - 9, cx + 9, cy + 9], outline=col, width=3)
        elif k == 'dot': d.ellipse([cx - 4, cy - 4, cx + 4, cy + 4], fill=col)
        elif k == 'trap': d.rectangle([cx - 8, cy - 8, cx + 8, cy + 8], fill=(240, 196, 150)); d.line([cx - 8, cy + 8, cx + 8, cy - 8], fill=col, width=2)
        elif k == 'room': d.rectangle([cx - 9, cy - 7, cx + 9, cy + 7], outline=col, width=2)
        else: d.ellipse([cx - 9, cy - 9, cx + 9, cy + 9], fill=col)
        d.text((40, y + 1), txt, font=f, fill=(230, 230, 235))
    im.save(os.path.join(OUT, 'legend.png'))
legend()
for s in S:
    fl = [draw_floor(f) for f in s['floors'] if 'err' not in f]
    if not fl: continue
    gap, top = 18, 34; W = sum(i.width for i in fl) + gap * (len(fl) - 1); H = max(i.height for i in fl) + top
    im = Image.new('RGB', (W, H), (24, 24, 30)); d = ImageDraw.Draw(im); x = 0
    for k, f in enumerate(fl):
        im.paste(f, (x, top)); d.text((x + 4, 8), 'Floor %d%s' % (k + 1, ' (last)' if k == len(fl) - 1 else ''), font=font(17), fill=(235, 230, 220)); x += f.width + gap
    sc = min(1.0, 1500 / W)
    if sc < 1: im = im.resize((int(W * sc), int(H * sc)), Image.LANCZOS)
    im.save(os.path.join(OUT, s['id'] + '.png')); print(s['id'], im.size)
