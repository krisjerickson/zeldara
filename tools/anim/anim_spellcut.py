"""Dec 31 (Kris, Lab h2_1231: "the new spell ones seem to cut off without including all of the images of spell effects"). A spell's light is
half see-through over the magenta screen, so the ordinary key (a colour distance cut at 40–110) dropped its faint outer glow and rays, left
the rest pink, and the strip's box (alpha > 40) cut what reached past it. This cut un-mixes the screen colour from every pixel instead
(alpha from how far each channel moved away from the screen, toward white or black; the colour divided back out), so the glow keeps its own
colour and fades out softly, and the box takes in everything with alpha above 3 %, with a margin. The hero's scale still comes from his
standing first frame (160 px body), his feet on the bottom line.
  python3 tools/anim/anim_spellcut.py hero_m/magic_staff_b [hero_m/...]   (clips from sprites/anim/requests/*/<char>/<move>/clip.mp4)"""
import sys, os, glob, json, cv2, numpy as np
from PIL import Image
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'sprites', 'anim')
def unmix(rgb):
    f = rgb.astype(np.float32); bg = np.median(np.concatenate([f[:8].reshape(-1, 3), f[-8:].reshape(-1, 3), f[:, :8].reshape(-1, 3), f[:, -8:].reshape(-1, 3)]), axis=0)
    # light over the magenta screen: its red and blue barely move (they start near the top), so its green says how strong the light is
    glow = (f[..., 0] >= bg[0] - 14) & (f[..., 2] >= bg[2] - 14)
    ag = np.clip(((f[..., 1] - bg[1]) / max(1, 255 - bg[1]) - 0.06) / 0.94, 0, 1)
    ad = np.clip((np.linalg.norm(f - bg, axis=2) - 60) / 60, 0, 1)      # the hero himself: far from the screen colour, solid, his own colours
    a = np.where(glow, ag, ad)
    am = cv2.blur(a, (9, 9)); a[(a < 0.45) & (am < 0.12)] = 0      # lone specks of the screen's noise go
    fg = bg + (f - bg) / np.maximum(a, 0.05)[..., None]; fg = np.where(glow[..., None], np.array([255, 250, 236], np.float32), fg); fg = np.where((~glow & (ad >= 0.999))[..., None], f, fg); fg = np.clip(fg, 0, 255)      # the screen hides a pale light's hue: it is drawn warm white
    return np.dstack([fg, a * 255]).astype(np.uint8)
def cut(clip, H=160, N=20):
    cap = cv2.VideoCapture(clip); F = []
    while True:
        ok, fr = cap.read()
        if not ok: break
        F.append(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB))
    idx = np.linspace(0, len(F) - 1, N).round().astype(int); K = [unmix(F[i]) for i in idx]; ref = unmix(F[0])
    M = np.zeros(K[0].shape[:2], bool)
    for k in K: M |= k[..., 3] > 8
    lab2, n2 = __import__('scipy.ndimage', fromlist=['label']).label(cv2.dilate(M.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0); sz2 = np.bincount(lab2.ravel()); sz2[0] = 0; M = M & (lab2 == sz2.argmax())
    ys, xs = np.nonzero(M); pad = 6; y0, y1 = max(0, ys.min() - pad), min(M.shape[0], ys.max() + 1 + pad); x0, x1 = max(0, xs.min() - pad), min(M.shape[1], xs.max() + 1 + pad)
    lab, nl = __import__('scipy.ndimage', fromlist=['label']).label(ref[..., 3] > 100); sz = np.bincount(lab.ravel()); sz[0] = 0; ry = np.nonzero((lab == sz.argmax()).any(axis=1))[0]; foot = ry.max() + 1; y1 = max(foot, min(y1, foot + 2)); k = H / (foot - ry.min())
    S = [Image.fromarray(f[y0:y1, x0:x1]).resize((max(1, round((x1 - x0) * k)), max(1, round((y1 - y0) * k))), Image.LANCZOS) for f in K]
    cw = max(s.width for s in S); sh = max(s.height for s in S); body = H
    if cw > 4096 or sh > 4096: kk = 4096 / max(cw, sh); S = [s.resize((max(1, int(s.width * kk)), max(1, int(s.height * kk))), Image.LANCZOS) for s in S]; cw = max(s.width for s in S); sh = max(s.height for s in S); body = int(H * kk)
    cols = max(1, min(len(S), 4096 // cw)); rows = -(-len(S) // cols); strip = Image.new('RGBA', (cw * cols, sh * rows))
    for n, s in enumerate(S): strip.alpha_composite(s, ((n % cols) * cw + (cw - s.width) // 2, (n // cols) * sh + sh - s.height))
    return strip, {'n': len(S), 'cw': cw, 'h': sh, 'cols': cols, 'body': body, 'loop': False, 'from': int(idx[0]), 'to': int(idx[-1]), 'of': len(F), 'spell': 1}
if __name__ == '__main__':
    for cm in sys.argv[1:]:
        c, mv = cm.split('/'); clips = sorted(glob.glob(os.path.join(A, 'requests', '*', c, mv, 'clip.mp4')), key=os.path.getmtime)
        if not clips: print('  ✗ no clip for', cm); continue
        s, info = cut(clips[-1]); dst = os.path.join(A, 'strips', c, mv + '.webp'); a = np.array(s); a[a[..., 3] == 0, :3] = 0
        Image.fromarray(a).save(dst, 'WEBP', quality=90, alpha_quality=100, method=4); json.dump(info, open(dst[:-5] + '.json', 'w')); print('  ✓', cm, info['n'], info['cw'], info['h'])
