"""Round 155/156 — the more-frames pilot, side by side: each character's frames in the game today (left) and the loop made from its
Gemini Omni Flash video (right), both at the game's size ×2, playing at 12 frames a second, for 8 s.
    python3 tools/sprites/frames_compare.py <out.mp4>"""
import os, sys, json, glob, subprocess
from PIL import Image, ImageDraw, ImageFont
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); OUT = sys.argv[1]; ST = os.path.join(R, 'sprites', 'frames_pilot', 'strips')
AT = json.load(open(os.path.join(R, 'assets', 'atlas', 'index.json'))); pages = {}
def frame(k):
    pg, x, y, w, h, sw, sh, ox, oy = AT['frames'][k][:9]
    if pg not in pages: pages[pg] = Image.open(os.path.join(R, 'assets', 'atlas', pg + '.webp')).convert('RGBA')
    L, T = min(0, ox), min(0, oy); c = Image.new('RGBA', (max(sw, ox + w) - L, max(sh, oy + h) - T)); c.alpha_composite(pages[pg].crop((x, y, x + w, y + h)), (ox - L, oy - T)); return c.crop(c.getbbox())      # round 157 (Kris: the slime "got cut off on the edges"): a frame may reach past its box (negative offsets) — keep all of it
TODAY = {'hero_m': {'idle': 'idle/f', 'walk': 'walk/f'}, 'hero_f': {'idle': 'idle/f', 'walk': 'walk/f'}, 'cinder_hounds': {'idle': 'idle/q', 'walk': 'move/q'}, 'clover_slime': {'idle': 'idle/q', 'walk': 'move/q'}, 'cliff_harpy': {'idle': 'idle/q', 'walk': 'float/q'}}
def today(cid, mv):
    pre = cid + '/' + TODAY[cid][mv] + '/'; n = 0
    while pre + str(n) in AT['frames']: n += 1
    return [frame(pre + str(i)) for i in range(n)], (2 if mv == 'idle' else 8)
def strip(p):
    s = Image.open(p).convert('RGBA'); j = json.load(open(p.replace('.webp', '.json'))); n, cw = j['n'], j['cw']
    return [s.crop((i * cw, 0, (i + 1) * cw, s.height)) for i in range(n)]
ids = ['hero_m', 'hero_f', 'cinder_hounds', 'clover_slime', 'cliff_harpy']; FPS = 12; SEC = 8; tmp = '/tmp/fc156'; os.makedirs(tmp, exist_ok=True)
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 20)
except Exception: F = None
data = {}
for cid in ids:
    for mv in ('idle', 'walk'):
        t, tfps = today(cid, mv); g = strip(os.path.join(ST, '%s_%s_gemini.webp' % (cid, mv)))
        data[(cid, mv)] = (t, tfps, g)
for i in range(FPS * SEC):
    tt = i / FPS; can = Image.new('RGB', (1920, 1080), (30, 34, 42)); d = ImageDraw.Draw(can)
    d.text((40, 16), 'Today (the game\'s painted frames)', fill=(255, 230, 160), font=F); d.text((1000, 16), 'From Gemini Omni Flash video (12 frames a second)', fill=(160, 240, 170), font=F)
    for r, cid in enumerate(ids):
        for c, mv in enumerate(('idle', 'walk')):
            t, tfps, g = data[(cid, mv)]; a = t[int(tt * tfps) % len(t)]; b = g[int(tt * FPS) % len(g)]
            for k, im in enumerate((a, b)):
                h = 180; s2 = h / im.height; big = im.resize((max(1, round(im.width * s2)), h), Image.LANCZOS)
                x = 60 + k * 960 + c * 440 + (200 - big.width // 2); y = 56 + r * 204
                can.paste(big, (x, y), big)
    can.save(os.path.join(tmp, 'f%03d.png' % i))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', os.path.join(tmp, 'f%03d.png'), '-vf', 'fps=24', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '22', OUT], check=True)
print('→', OUT)
