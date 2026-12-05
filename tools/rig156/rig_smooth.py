"""Round 156 — the cut-out rig without the choppiness (Kris on round 155's rig: "i like the body movements on the right more, but there is some
weird choppiness going on with their movement, too").
Why it was choppy: the rig moved the small painted frame (about 60 px tall) in whole pixels — the body's stretch, its rise and the weight
shift were each rounded to a whole pixel, and the picture was then shown four times bigger, so every rounding became a 4-pixel jump a few times
a second. Now the parts are first enlarged (×8, smooth), every move is a float affine (no rounding anywhere), the body stretches about its
hips, the head turns about the neck and rides the breath a beat later, and the result is shrunk to ×4 for showing (each shown pixel the
average of four, so sub-pixel moves glide). The same curves as round 155 (breath 3.2 s, weight 5.3 s, head 4.1 s), a little smaller.
Left: the game today (two idle frames). Middle: round 155's rig. Right: this one. 8 s at 30 fps.
    python3 tools/rig156/rig_smooth.py <out.mp4>"""
import os, sys, json, math, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); OUT = sys.argv[1]
AT = json.load(open(os.path.join(R, 'assets', 'atlas', 'index.json'))); pages = {}
def frame(k):
    pg, x, y, w, h, sw, sh, ox, oy = AT['frames'][k][:9]
    if pg not in pages: pages[pg] = Image.open(os.path.join(R, 'assets', 'atlas', pg + '.webp')).convert('RGBA')
    L, T = min(0, ox), min(0, oy); c = Image.new('RGBA', (max(sw, ox + w) - L, max(sh, oy + h) - T)); c.alpha_composite(pages[pg].crop((x, y, x + w, y + h)), (ox - L, oy - T)); return c      # round 157: keep what reaches past the frame's box
SS, SHOW = 8, 4      # worked at ×8, shown at ×4
def bands(im):
    a = np.asarray(im).astype(np.float32); ys = np.nonzero(a[..., 3].max(1) > 30)[0]; top, bot = ys.min(), ys.max(); H = bot - top
    neck = top + H * 0.40; hips = top + H * 0.72; F = 2.5 * SS / SS
    big = np.asarray(im.resize((im.width * SS, im.height * SS), Image.LANCZOS)).astype(np.float32); yy = (np.arange(big.shape[0]) + 0.5) / SS
    def band(y0, y1, f=3.0):
        m = np.clip(np.minimum((yy - (y0 - f)) / (2 * f) if y0 > 0 else 1e9, ((y1 + f) - yy) / (2 * f)), 0, 1)
        b = big.copy(); b[..., 3] *= m[:, None]; return Image.fromarray(b.clip(0, 255).astype(np.uint8))
    return band(0, neck), band(neck, hips), band(hips, 1e6), neck * SS, hips * SS
def aff(im, a, b, c, d, e, f):      # output (x, y) ← input (a x + b y + c, d x + e y + f), float, bicubic
    return im.transform(im.size, Image.AFFINE, (a, b, c, d, e, f), Image.BICUBIC)
def rig(parts, t, ph=0.0):
    head, body, legs, neck, hips = parts; W, H = legs.size; c = Image.new('RGBA', (W, H))
    br = math.sin(t * 2 * math.pi / 3.2 + ph); br2 = math.sin(t * 2 * math.pi / 3.2 + ph - 0.5)
    shift = math.sin(t * 2 * math.pi / 5.3 + ph) * 0.5 * SS; tilt = math.radians(math.sin(t * 2 * math.pi / 4.1 + ph + 1.2) * 1.4)
    sy = 1 + 0.016 * br
    c.alpha_composite(legs)
    # the body stretches upward about the hips and leans with the weight
    c.alpha_composite(aff(body, 1, 0, -shift, 0, 1 / sy, hips - hips / sy))
    # the head rides the body's top (neck lifted by the stretch, a beat later) and turns about the neck
    lift = (hips - neck) * 0.016 * br2; cx, cy = W / 2, neck; ca, sa = math.cos(tilt), math.sin(tilt)
    # inverse map: translate by (-shift*1.3, -lift), rotate about (cx, cy)
    ox, oy = -shift * 1.3, -lift
    a, b, d, e = ca, sa, -sa, ca
    c0 = cx - a * (cx + ox) - b * (cy + oy); f0 = cy - d * (cx + ox) - e * (cy + oy)
    c.alpha_composite(aff(head, a, b, c0, d, e, f0)); return c
sys.argv = [sys.argv[0], '/dev/null']; src = open(os.path.join(R, 'tools', 'rig155', 'rig_pilot.py')).read().split('FPS, SEC')[0]; old = {}; old['__file__'] = os.path.join(R, 'tools', 'rig155', 'rig_pilot.py'); exec(src, old)      # round 155's rig, for the middle column
FPS, SEC = 30, 8; tmp = '/tmp/rig156'; os.makedirs(tmp, exist_ok=True)
heroes = [('hero_m', 0.0), ('hero_f', 1.7)]
bg = Image.new('RGB', (1920, 720), (28, 32, 40))
try: fnt = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 26)
except Exception: fnt = None
P = {w: bands(frame(w + '/idle/f/0')) for w, _ in heroes}
for i in range(FPS * SEC):
    t = i / FPS; can = bg.copy()
    for j, (who, ph) in enumerate(heroes):
        idle = [frame(who + '/idle/f/0'), frame(who + '/idle/f/1')]
        today = idle[int(t * 2) % 2].resize((idle[0].width * SHOW, idle[0].height * SHOW), Image.LANCZOS)
        r155 = old['rig'](idle[0], t, ph); r155 = r155.resize((r155.width * SHOW, r155.height * SHOW), Image.LANCZOS)
        r156 = rig(P[who], t, ph); r156 = r156.resize((r156.width * SHOW // SS, r156.height * SHOW // SS), Image.LANCZOS)
        for k, im in enumerate((today, r155, r156)):
            x = 30 + k * 630 + j * 250; y = 690 - im.height; can.paste(im, (x, y), im)
    d = ImageDraw.Draw(can)
    for k, (s, col) in enumerate((('Today: two idle frames', (255, 230, 160)), ("Round 155's rig", (200, 200, 210)), ('Round 156: smooth rig', (160, 240, 170)))):
        d.text((110 + k * 640, 40), s, fill=col, font=fnt)
    can.save(os.path.join(tmp, 'f%03d.png' % i))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', os.path.join(tmp, 'f%03d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', OUT], check=True)
print('smooth rig →', OUT)
