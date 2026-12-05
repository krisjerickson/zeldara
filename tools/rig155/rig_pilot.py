"""Round 155 — our own cut-out rig, a pilot (Kris on Spine: "if we can do this with spine essential, then lets try it!"; the answer chosen:
"our own cut-out rig first"). The hero's and the twin's painted standing frame cut into three parts — head, body (with arms), legs — each
turning about its own joint (neck, hips), feathered where they meet so no seam shows. Driven by a few slow curves: breathing (the body
rises 1.8 % and the head rides on it a beat later), a small head tilt, a weight shift from one foot to the other. Left: the game today (its
two idle frames, swapped every half second). Right: the rig. Writes a 6 s video for the Lab.
    python3 tools/rig155/rig_pilot.py <out.mp4>"""
import os, sys, json, math, subprocess, numpy as np
from PIL import Image, ImageFilter
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); OUT = sys.argv[1]
AT = json.load(open(os.path.join(R, 'assets', 'atlas', 'index.json'))); pages = {}
def frame(k):
    pg, x, y, w, h, sw, sh, ox, oy = AT['frames'][k][:9]
    if pg not in pages: pages[pg] = Image.open(os.path.join(R, 'assets', 'atlas', pg + '.webp')).convert('RGBA')
    L, T = min(0, ox), min(0, oy); c = Image.new('RGBA', (max(sw, ox + w) - L, max(sh, oy + h) - T)); c.alpha_composite(pages[pg].crop((x, y, x + w, y + h)), (ox - L, oy - T)); return c      # round 157: keep what reaches past the frame's box
S = 4      # shown four times bigger
def parts(im):
    a = np.asarray(im); ys = np.nonzero(a[..., 3].max(1) > 30)[0]; top, bot = ys.min(), ys.max(); H = bot - top
    neck = top + int(H * 0.40); hips = top + int(H * 0.72); F = 3
    def band(y0, y1):
        m = np.zeros(a.shape[:2], np.float32); m[max(0, y0 - F):y1 + F] = 1
        for i in range(F): m[y0 - F + i] = (i + 1) / (F + 1) if y0 > 0 else 1; m[min(m.shape[0] - 1, y1 + i)] = 1 - (i + 1) / (F + 1)
        b = a.copy(); b[..., 3] = (b[..., 3] * m).astype(np.uint8); return Image.fromarray(b)
    return band(0, neck), band(neck, hips), band(hips, a.shape[0]), neck, hips, bot
def rig(im, t, ph=0.0):
    head, body, legs, neck, hips, bot = parts(im); W, H = im.size; c = Image.new('RGBA', (W, H))
    br = math.sin(t * 2 * math.pi / 3.2 + ph)                            # breathing, 3.2 s
    shift = math.sin(t * 2 * math.pi / 5.3 + ph) * 0.6                  # weight from foot to foot
    tilt = math.sin(t * 2 * math.pi / 4.1 + ph + 1.2) * 1.6              # the head tilts a little
    sy = 1 + 0.018 * br; lift = (hips - neck) * (sy - 1)
    c.alpha_composite(legs)
    b2 = body.resize((W, int(round(H * sy))), Image.BICUBIC); off = int(round(hips - hips * sy)); bb = Image.new('RGBA', (W, H)); bb.alpha_composite(b2.crop((0, 0, W, min(H, b2.height))), (0, 0))
    bb = bb.transform(bb.size, Image.AFFINE, (1, 0, -shift, 0, 1, -off), Image.BICUBIC); c.alpha_composite(bb)
    br2 = math.sin(t * 2 * math.pi / 3.2 + ph - 0.5); lift2 = (hips - neck) * 0.018 * br2
    hd = head.rotate(tilt, Image.BICUBIC, center=(W / 2, neck)).transform(head.size, Image.AFFINE, (1, 0, -shift * 1.4, 0, 1, lift2), Image.BICUBIC)
    c.alpha_composite(hd); return c
FPS, SEC = 30, 6; tmp = '/tmp/rig155'; os.makedirs(tmp, exist_ok=True)
heroes = [('hero_m', 0.0), ('hero_f', 1.7)]
bg = Image.new('RGB', (1280, 720), (28, 32, 40))
for i in range(FPS * SEC):
    t = i / FPS; can = bg.copy()
    for j, (who, ph) in enumerate(heroes):
        idle = [frame(who + '/idle/f/0'), frame(who + '/idle/f/1')]
        today = idle[int(t * 2) % 2]; rg = rig(idle[0], t, ph)
        for k, im in enumerate((today, rg)):
            big = im.resize((im.width * S, im.height * S), Image.LANCZOS); x = 90 + k * 620 + j * 250; y = 690 - big.height
            can.paste(big, (x, y), big)
    from PIL import ImageDraw, ImageFont
    d = ImageDraw.Draw(can)
    try: fnt = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 26)
    except Exception: fnt = None
    d.text((150, 40), 'Today: two painted idle frames', fill=(255, 230, 160), font=fnt); d.text((760, 40), 'Cut-out rig: head · body · legs', fill=(160, 240, 170), font=fnt)
    can.save(os.path.join(tmp, 'f%03d.png' % i))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', os.path.join(tmp, 'f%03d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', OUT], check=True)
print('rig pilot →', OUT)
