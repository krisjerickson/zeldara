#!/usr/bin/env python3
"""Scenery intake (round 28): sprites/incoming/sc_*.png  →  cut objects and ground textures.

  python tools/sprites/intake_scenery.py            cut every scenery sheet that is new or changed, then pack and report
  python tools/sprites/intake_scenery.py --force    cut everything again
  python tools/sprites/intake_scenery.py --check    only list what is missing or could not be cut

Reads   sprites/requests/scenery.json   (made by build.mjs from src/js/07zt-scenery.js)
Writes  sprites/out/scenery/items/<item id>.png      one object, trimmed, transparent
        sprites/out/scenery/sheets/<sheet id>.json   what was found on the sheet
        assets/scenery/<family>-N.webp + index.json  atlas pages for the game (objects)
        assets/scenery/tex/<id>.webp                 256 px ground textures, made to repeat without a seam
        sprites/preview/scenery/<sheet id>.webp      a contact sheet to look at (every object at twice its size on screen,
                                                     next to a bar as tall as the hero)

Objects are cut out by their own outline (the same code as the character sheets, tools/sprites/intake.py).
An object is stored at twice its size on screen, or at the size it was painted if that is smaller; index.json
gives, per object: page, x, y, w, h, anchor x, anchor y (bottom centre of the object = where it stands), and k =
the factor that brings the stored picture to its size on screen.
Nothing here is used by the game yet: wiring the pictures in is the next step.
"""
import os, sys, json, math, time
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import intake as CH                      # cut_background, find_poses

ROOT = os.environ.get('ZSCN_ROOT') or CH.ROOT
IN = os.path.join(ROOT, 'sprites', 'incoming'); OUT = os.path.join(ROOT, 'sprites', 'out', 'scenery')
ASSETS = os.path.join(ROOT, 'assets', 'scenery'); PREV = os.path.join(ROOT, 'sprites', 'preview', 'scenery')
REQ = os.path.join(ROOT, 'sprites', 'requests', 'scenery.json')
V = 3            # raise when the cutting rules change: every sheet is cut again
RES = 2          # stored pixels per screen pixel (never more than was painted)
TEX = 256        # ground texture size
PAGE = 2048; PAD = 2; HERO = 63

def load(): return json.load(open(REQ, encoding='utf-8'))

def by_cells(im, cols, rows, n):
    alpha = np.asarray(im)[..., 3]; solid = alpha > 120; h, w = solid.shape; cw, ch = w / float(cols), h / float(rows)
    lab, nl = CH.label(solid)
    if nl == 0: return None, None
    ys, xs = np.nonzero(lab); ll = lab[ys, xs]; cnt = np.bincount(ll, minlength=nl + 1).astype(np.float64); cnt[0] = 1
    cy = np.bincount(ll, weights=ys, minlength=nl + 1) / cnt; cx = np.bincount(ll, weights=xs, minlength=nl + 1) / cnt
    cell = (np.minimum(rows - 1, (cy / ch).astype(int)) * cols + np.minimum(cols - 1, (cx / cw).astype(int))); cell[0] = -1
    own = cell[lab]                                                     # solid pixels: the cell of their piece
    gy, gx = np.mgrid[0:h, 0:w]; here = np.minimum(rows - 1, (gy / ch).astype(int)) * cols + np.minimum(cols - 1, (gx / cw).astype(int))
    own = np.where(solid, own, np.where(alpha > 8, here, -1))           # glow and soft edges: the cell they lie in
    boxes = []; masks = []
    for k in range(n):
        m = own == k
        if (m & solid).sum() < 40: return None, None
        yy = np.where(m.any(axis=1))[0]; xx = np.where(m.any(axis=0))[0]; b = (int(xx[0]), int(yy[0]), int(xx[-1]) + 1, int(yy[-1]) + 1)
        boxes.append(b); masks.append(m[b[1]:b[3], b[0]:b[2]])
    return boxes, masks

def cut_objects(q, src):
    im, note = CH.cut_background(Image.open(src))
    if im is None: return None, note
    n = len(q['items'])
    if n == 1:                                   # a single object: everything on the sheet is it
        a = np.asarray(im)[..., 3] > 8
        if not a.any(): return None, 'empty image'
        yy = np.where(a.any(axis=1))[0]; xx = np.where(a.any(axis=0))[0]; b = (int(xx[0]), int(yy[0]), int(xx[-1]) + 1, int(yy[-1]) + 1)
        boxes = [b]; masks = [a[b[1]:b[3], b[0]:b[2]]]; mode = 'single'
    else:
        boxes, mode, masks, info = CH.find_poses(im, q['cols'], q['rows'], n)
        if len(boxes) != n or any(b is None for b in boxes):
            # an object made of loose pieces (pebbles, a pile of coins): give every piece to the cell its centre lies in
            boxes, masks = by_cells(im, q['cols'], q['rows'], n); mode = 'cells'
            if boxes is None: return None, 'found too few objects (an empty cell, or objects that cross into a neighbour)'
    rgba = np.asarray(im); out = []
    # round 43: animation frames — the frames of a row (grp) are cut at ONE scale (the largest frame decides), so nothing grows or shrinks between frames
    gsz = {}
    for k, it in enumerate(q['items']):
        if it.get('grp'): b = boxes[k]; g = gsz.setdefault(it['grp'], [1, 1]); g[0] = max(g[0], b[2] - b[0]); g[1] = max(g[1], b[3] - b[1])
    for k, it in enumerate(q['items']):
        b = boxes[k]; arr = rgba[b[1]:b[3], b[0]:b[2]].copy(); arr[..., 3] = np.where(masks[k], arr[..., 3], 0)
        c = Image.fromarray(arr, 'RGBA'); cw, ch = c.size
        flat = q['kind'] == 'flat'
        if it.get('grp'): cw, ch = gsz[it['grp']]
        # painted px → screen px. Flat decals fit their box; buildings go by WIDTH (it is their footprint on the tiles); other objects by height, with a limit on width
        s_screen = min(it['w'] / cw, it['h'] / ch) if flat else (it['w'] / cw if q['kind'] == 'bld' else min(it['h'] / ch, 1.25 * it['w'] / cw))
        cw, ch = c.size
        s = min(1.0, s_screen * RES)                                                                     # painted px → stored px
        if s < 1: c = c.resize((max(1, round(cw * s)), max(1, round(ch * s))), Image.LANCZOS)
        solid = np.asarray(c)[..., 3] > 120
        if solid.any():
            xs = np.where(solid.any(axis=0))[0]; ys = np.where(solid.any(axis=1))[0]; ax = (xs[0] + xs[-1] + 1) / 2.0; ay = ys[-1] + 1 if not flat else (ys[0] + ys[-1] + 1) / 2.0
            if q['kind'] == 'bld':      # a building stands on its walls: the middle of its lowest tenth (a sign hanging off one side does not shift it)
                lo = solid[max(0, ys[-1] - max(3, (ys[-1] - ys[0]) // 10)):ys[-1] + 1]; bx = np.where(lo.any(axis=0))[0]; ax = (bx[0] + bx[-1] + 1) / 2.0
        else: ax = c.width / 2.0; ay = c.height
        o = {'id': it['id'], 'img': c, 'ax': round(float(ax), 1), 'ay': round(float(ay), 1), 'k': round(s_screen / s, 4), 'want': [it['w'], it['h']], 'got': [round(c.width * s_screen / s), round(c.height * s_screen / s)]}
        if it.get('grp'): o['grp'] = it['grp']; o['anc'] = it.get('anc', 'base')
        out.append(o)
    frames_line_up(out)
    return out, note + ', ' + mode

def _solid(c): return np.asarray(c)[..., 3] > 120

def _core(m):
    """How deep inside the shape each pixel is (0–6 erosions), squared: the thick body counts far more than thin wings or a tail."""
    w = np.zeros(m.shape, np.float64); e = m.copy()
    for _ in range(6):
        w += e; n = e.copy(); n[1:] &= e[:-1]; n[:-1] &= e[1:]; n[:, 1:] &= e[:, :-1]; n[:, :-1] &= e[:, 1:]; e = n
        if not e.any(): break
    return w * w

def reg_shift(a, b):
    """(dx, dy) that moves picture b onto picture a (most solid pixels on top of each other), by cross-correlation."""
    a = _core(a); b = _core(b); H = a.shape[0] + b.shape[0]; W = a.shape[1] + b.shape[1]
    A = np.zeros((H, W)); B = np.zeros((H, W)); A[:a.shape[0], :a.shape[1]] = a; B[:b.shape[0], :b.shape[1]] = b
    C = np.real(np.fft.ifft2(np.fft.fft2(A) * np.conj(np.fft.fft2(B)))); dy, dx = np.unravel_index(np.argmax(C), C.shape)
    if dy >= a.shape[0]: dy -= H      # shifts run from -(b height - 1) to (a height - 1); the rest wrap round
    if dx >= a.shape[1]: dx -= W
    return float(dx), float(dy)

def frames_line_up(objs):
    """Round 43: the standing point of every frame of an animation, so the subject stays in place while it moves.
    base: the middle of the lowest tenth (a plant's foot does not move when it leans); top: the middle of the top tenth, the foot one
    first-frame height below it (hanging ivy); reg: the frames are lined up on the body by cross-correlation (flyers, fish, a leaf)."""
    groups = {}
    for o in objs:
        if o.get('grp'): groups.setdefault(o['grp'], []).append(o)
    for g, L in groups.items():
        anc = L[0].get('anc', 'base'); m0 = _solid(L[0]['img'])
        if not m0.any(): continue
        ys0 = np.where(m0.any(axis=1))[0]; h0 = ys0[-1] + 1 - ys0[0]
        for i, o in enumerate(L):
            m = _solid(o['img'])
            if not m.any(): continue
            ys = np.where(m.any(axis=1))[0]; tenth = max(3, (ys[-1] - ys[0]) // 10)
            if anc == 'base':
                lo = m[max(0, ys[-1] - tenth):ys[-1] + 1]; bx = np.where(lo.any(axis=0))[0]; o['ax'] = round((bx[0] + bx[-1] + 1) / 2.0, 1); o['ay'] = float(ys[-1] + 1)
            elif anc == 'top':
                hi = m[ys[0]:ys[0] + tenth + 1]; bx = np.where(hi.any(axis=0))[0]; o['ax'] = round((bx[0] + bx[-1] + 1) / 2.0, 1); o['ay'] = float(ys[0] + h0)
            elif i > 0:
                dx, dy = reg_shift(m0, m); o['ax'] = round(L[0]['ax'] - dx, 1); o['ay'] = round(L[0]['ay'] - dy, 1)

def seamless(sq, band, both=True):
    """sq: (N+band)² RGB array → N² that repeats: the first `band` rows / columns fade from the picture's own continuation."""
    a = sq.astype(np.float32); M = a.shape[0]; N = M - band; t = (np.arange(band, dtype=np.float32) / band)
    o = a[:, :N].copy(); o[:, :band] = a[:, N:N + band] * (1 - t)[None, :, None] + a[:, :band] * t[None, :, None]
    if both:
        p = o.copy(); o = p[:N].copy(); o[:band] = p[N:N + band] * (1 - t)[:, None, None] + p[:band] * t[:, None, None]
    else: o = o[band // 2:band // 2 + N]
    return np.clip(o, 0, 255).astype(np.uint8)

def cut_textures(q, src):
    im = Image.open(src).convert('RGB'); W, H = im.size; cw, ch = W / q['cols'], H / q['rows']; a = np.asarray(im); out = []
    for k, it in enumerate(q['items']):
        cx = (k % q['cols'] + 0.5) * cw; cy = (k // q['cols'] + 0.5) * ch; ok = None
        for frac in (0.84, 0.74, 0.62, 0.5):
            M = int(min(cw, ch) * frac); x0 = int(cx - M / 2); y0 = int(cy - M / 2); sq = a[y0:y0 + M, x0:x0 + M]
            rim = np.concatenate([sq[:3].reshape(-1, 3), sq[-3:].reshape(-1, 3), sq[:, :3].reshape(-1, 3), sq[:, -3:].reshape(-1, 3)])
            if (rim.min(axis=1) > 238).mean() < 0.06: ok = sq; break          # no white gap inside the square
        if ok is None and sq.std() >= 2.5 and sq.mean() > 215: ok = sq      # a near-white swatch (snow) on the white sheet: its edge cannot be told from the gap, so the middle half of the cell is taken
        if ok is None: return None, 'swatch %d (%s) does not fill its cell' % (k + 1, it['id'])
        if ok.std() < 2.5: return None, 'swatch %d (%s) is blank' % (k + 1, it['id'])
        band = max(8, int(ok.shape[0] * 0.14)); horiz = it['id'].startswith(('tx_cliff', 'tx_wall', 'tx_w_'))
        t = Image.fromarray(seamless(ok, band, both=not horiz), 'RGB').resize((TEX, TEX), Image.LANCZOS)
        out.append({'id': it['id'], 'img': t, 'horiz': horiz})
    return out, 'grid'

def contact(q, objs):
    pad = 14; tiles = []
    for o in objs:
        im = o['img']
        if q['kind'] == 'tex': t = Image.new('RGB', (TEX * 2, TEX * 2)); [t.paste(im, (x * TEX, y * TEX)) for x in range(2) for y in range(2)]; tiles.append(t.resize((TEX, TEX)).convert('RGBA'))
        else: sc = o['k'] * 2; tiles.append(im.resize((max(1, round(im.width * sc)), max(1, round(im.height * sc))), Image.LANCZOS))
    Hh = max(t.height for t in tiles) + 34; Wd = sum(t.width + pad for t in tiles) + pad + 26
    sheet = Image.new('RGBA', (Wd, Hh), (96, 132, 84, 255)); d = ImageDraw.Draw(sheet); x = pad
    if q['kind'] != 'tex': d.rectangle([x, Hh - 22 - HERO * 2, x + 8, Hh - 22], fill=(255, 255, 255, 255)); x += 26       # the hero's height at the same scale
    for o, t in zip(objs, tiles):
        sheet.alpha_composite(t, (x, Hh - 22 - t.height)); d.text((x, Hh - 18), o['id'], fill=(255, 255, 255, 255)); x += t.width + pad
    os.makedirs(PREV, exist_ok=True); sheet.convert('RGB').save(os.path.join(PREV, q['id'] + '.webp'), quality=82)

def process_room(q, src):
    """Round 44: a whole room painted as one picture — kept as it is (at most 1536 wide) in assets/scenery/rooms/<id>.webp."""
    im = Image.open(src).convert('RGB'); it = q['items'][0]
    if im.width > 1536: im = im.resize((1536, round(im.height * 1536 / im.width)), Image.LANCZOS)
    os.makedirs(os.path.join(ASSETS, 'rooms'), exist_ok=True); im.save(os.path.join(ASSETS, 'rooms', it['id'] + '.webp'), quality=86, method=4)
    os.makedirs(PREV, exist_ok=True); im.resize((im.width // 2, im.height // 2)).save(os.path.join(PREV, q['id'] + '.webp'), quality=80)
    meta = {'id': q['id'], 'ok': True, 'v': V, 'kind': 'room', 'fam': q['fam'], 'how': 'whole picture', 'src_mtime': os.path.getmtime(src), 'odd': [], 'items': [{'id': it['id'], 'size': list(im.size)}]}
    os.makedirs(os.path.join(OUT, 'sheets'), exist_ok=True); json.dump(meta, open(os.path.join(OUT, 'sheets', q['id'] + '.json'), 'w'))
    return meta

def process(q, src):
    if q['kind'] == 'room': return process_room(q, src)
    objs, note = (cut_textures if q['kind'] == 'tex' else cut_objects)(q, src)
    if objs is None: return {'id': q['id'], 'ok': False, 'why': note}
    d = os.path.join(OUT, 'items'); os.makedirs(d, exist_ok=True)
    for o in objs: o['img'].save(os.path.join(d, o['id'] + '.png'))
    contact(q, objs); odd = []
    if q['kind'] != 'tex': odd = [o['id'] for o in objs if not o.get('grp') and (o['got'][0] > o['want'][0] * 1.6 or o['got'][0] < o['want'][0] * 0.45)]      # animation frames vary on purpose      # proportions far from what was asked
    meta = {'id': q['id'], 'ok': True, 'v': V, 'kind': q['kind'], 'fam': q['fam'], 'how': note, 'src_mtime': os.path.getmtime(src), 'odd': odd,
            'items': [dict({k: o[k] for k in o if k != 'img'}, size=list(o['img'].size)) for o in objs]}
    os.makedirs(os.path.join(OUT, 'sheets'), exist_ok=True); json.dump(meta, open(os.path.join(OUT, 'sheets', q['id'] + '.json'), 'w'))
    return meta

def pack(J):
    """Atlas pages per family (objects) and one file per ground texture."""
    _ip0 = os.path.join(ASSETS, 'index.json'); _tex0 = set(json.load(open(_ip0)).get('tex', {})) if os.path.exists(_ip0) else set()
    os.makedirs(os.path.join(ASSETS, 'tex'), exist_ok=True); index = {'v': V, 'res': RES, 'pages': [], 'items': {}, 'tex': {}}; fams = {}
    for q in J['requests']:
        mf = os.path.join(OUT, 'sheets', q['id'] + '.json')
        if not os.path.exists(mf): continue
        M = json.load(open(mf))
        if not M.get('ok'): continue
        for it in M['items']:
            p = os.path.join(OUT, 'items', it['id'] + '.png')
            if q['kind'] == 'room': index.setdefault('rooms', {})[it['id']] = 'rooms/' + it['id'] + '.webp'; continue
            if not os.path.exists(p): continue
            if q['kind'] == 'tex' and os.path.exists(os.path.join(ASSETS, 'tex', it['id'] + '.webp')) and os.path.getmtime(os.path.join(ASSETS, 'tex', it['id'] + '.webp')) >= os.path.getmtime(p) and '--full' not in sys.argv: index['tex'][it['id']] = None if it['id'] in _tex0 else {'file': 'tex/' + it['id'] + '.webp', 'horiz': bool(it.get('horiz'))}; continue      # round 176: a texture saved by a run that stopped before its index is still listed      # round 145g: an unchanged texture is not saved again
            if q['kind'] == 'tex': Image.open(p).convert('RGB').save(os.path.join(ASSETS, 'tex', it['id'] + '.webp'), quality=88); index['tex'][it['id']] = {'file': 'tex/' + it['id'] + '.webp', 'horiz': bool(it.get('horiz'))}
            else: fams.setdefault(q['fam'], []).append((it, p))
    # round 124b — THE GUARD (round 120 wrote an index from a partial copy of the pictures and the game lost 2,300 painted items, its ground
    # textures and its room backdrops): never write pages or an index that would drop anything the current index holds.
    ip = os.path.join(ASSETS, 'index.json')
    if os.path.exists(ip) and '--rebuild' not in sys.argv:
        cur0 = json.load(open(ip)); have = set(index['items']) | set(index['tex']) | set(it['id'] for L in fams.values() for it, p in L) | set(index.get('rooms', {}))
        lost = [k for k in list(cur0.get('items', {})) + list(cur0.get('tex', {})) + list(cur0.get('rooms', {})) if k not in have]
        if lost:
            raise SystemExit('STOP: this would drop %d painted pieces the game has now (e.g. %s). The cut pictures for them are not here — run the '
                             'intake on the PC that has all of sprites/out/scenery, or pass --rebuild if dropping them is really meant. Nothing was written.' % (len(lost), ', '.join(lost[:6])))
    # round 145g (Kris: "try and run python scripts on your own"): only the families with a new or changed picture are packed again — the rest keep
    # their pages and places from the index as it is (so the intake fits in one short run). --full packs everything.
    keep = set()
    if os.path.exists(ip) and '--full' not in sys.argv:
        cur0 = json.load(open(ip)); im0 = os.path.getmtime(ip)
        for k, v in cur0.get('tex', {}).items():
            if index['tex'].get(k, 1) is None: index['tex'][k] = v
        for fam, L in fams.items():
            if all(os.path.getmtime(p) < im0 for it, p in L) and all(it['id'] in cur0.get('items', {}) for it, p in L): keep.add(fam)
        # round 176: --fams lists what would be packed (and why) and stops; --fam a,b packs only those families (one short run each on the PC)
        if '--fams' in sys.argv:
            for fam, L in sorted(fams.items()):
                if fam in keep: continue
                new = [it['id'] for it, p in L if it['id'] not in cur0.get('items', {})]; ch = [it['id'] for it, p in L if it['id'] in cur0.get('items', {}) and os.path.getmtime(p) >= im0]
                print('FAM %s  items %d  new %d  newer-than-index %d  e.g. %s' % (fam, len(L), len(new), len(ch), ', '.join((new or ch)[:4])))
            raise SystemExit(0)
        if '--fam' in sys.argv:
            only = set(sys.argv[sys.argv.index('--fam') + 1].split(',')); keep |= set(f for f in fams if f not in only)
            for f in only:
                if f not in fams: print('no family called ' + f)
        for k, v in cur0.get('items', {}).items():
            if v[0].rsplit('-', 1)[0] in keep: index['items'][k] = v
        for pg in cur0.get('pages', []):
            nm = pg if isinstance(pg, str) else (pg.get('name') or pg.get('id') or '')
            if str(nm).rsplit('-', 1)[0] in keep: index['pages'].append(pg)
        print('packing %d famil%s again, keeping %d' % (len(fams) - len(keep), 'y' if len(fams) - len(keep) == 1 else 'ies', len(keep)))
    index['tex'] = {k: v for k, v in index['tex'].items() if v is not None}
    for fam, L in sorted(fams.items()):
        if fam in keep: continue
        L.sort(key=lambda e: -e[0]['size'][1]); pages = []; cur = None
        def new_page(): return {'im': Image.new('RGBA', (PAGE, PAGE), (0, 0, 0, 0)), 'x': PAD, 'y': PAD, 'rowh': 0, 'used': 0}
        for it, p in L:
            im = Image.open(p).convert('RGBA'); w, h = im.size
            if w > PAGE - 2 * PAD or h > PAGE - 2 * PAD: im.thumbnail((PAGE - 2 * PAD, PAGE - 2 * PAD), Image.LANCZOS); f = im.width / w; w, h = im.size; it = dict(it, ax=it['ax'] * f, ay=it['ay'] * f, k=it['k'] / f)
            if cur is None: cur = new_page(); pages.append(cur)
            if cur['x'] + w + PAD > PAGE: cur['x'] = PAD; cur['y'] += cur['rowh'] + PAD; cur['rowh'] = 0
            if cur['y'] + h + PAD > PAGE: cur = new_page(); pages.append(cur)
            cur['im'].alpha_composite(im, (cur['x'], cur['y'])); name = '%s-%d' % (fam, len(pages) - 1)
            index['items'][it['id']] = [name, cur['x'], cur['y'], w, h, round(it['ax'], 1), round(it['ay'], 1), round(it['k'], 4)]
            cur['x'] += w + PAD; cur['rowh'] = max(cur['rowh'], h); cur['used'] = max(cur['used'], cur['y'] + h + PAD)
        for i, pg in enumerate(pages):
            name = '%s-%d' % (fam, i); pg['im'].crop((0, 0, PAGE, min(PAGE, pg['used']))).save(os.path.join(ASSETS, name + '.webp'), quality=84, method=4); index['pages'].append(name)      # round 167 (l_small ✓): new pages at q84 (was 88), about 10 % smaller; existing pages are not re-saved
    json.dump(index, open(os.path.join(ASSETS, 'index.json'), 'w'))
    return index

def check(J):
    miss = []; bad = []; odd = []; done = 0
    for q in J['requests']:
        if q['id'].startswith(('sc_sb_', 'sc_ss_')): continue      # story frames and shot series (round 112): tools/video/storyboards.py, series_preview.py
        src = os.path.join(IN, q['id'] + '.png'); mf = os.path.join(OUT, 'sheets', q['id'] + '.json')
        if not os.path.exists(src): miss.append(q); continue
        M = json.load(open(mf)) if os.path.exists(mf) else None
        if not M: continue
        if not M.get('ok'): bad.append((q['id'], M.get('why', '?'))); continue
        done += 1
        if M.get('odd'): odd.append((q['id'], M['odd']))
    print('scenery: %d of %d sheets received and cut; %d still missing; %d could not be cut' % (done, len(J['requests']), len(miss), len(bad)))
    if bad:
        print('\nCould not be cut (look at the picture; usually objects touch or the background is not plain):')
        for i, w in bad: print('  ' + i + ': ' + w)
        print('  redo:  node tools/sprites/generate.mjs --set scenery --force --ids ' + ','.join(i for i, _ in bad))
    if odd:
        print('\nCut, but an object came out much wider or narrower than asked (check the contact sheet in sprites/preview/scenery/):')
        for i, o in odd: print('  ' + i + ': ' + ', '.join(o))
    if miss:
        waves = sorted(set(q['wave'] for q in miss)); pil = [q['id'] for q in miss if q.get('pilot')]
        print('\nMissing: ' + ', '.join(q['id'] for q in miss[:12]) + (' … (%d more)' % (len(miss) - 12) if len(miss) > 12 else ''))
        if pil: print('  the pilot:   node tools/sprites/generate.mjs --set scenery --pilot')
        print('  everything:  node tools/sprites/generate.mjs --set scenery --wave ' + ','.join(str(w) for w in waves))

def main():
    if not os.path.exists(REQ): print('sprites/requests/scenery.json is missing — run "node build.mjs" first.'); return 1
    J = load(); force = '--force' in sys.argv; n = ok = 0
    if '--check' not in sys.argv:
        for q in J['requests']:
            if q['id'].startswith(('sc_sb_', 'sc_ss_')): continue      # round 79: story frames feed the video app, not the game (tools/video/storyboards.py); round 112: shot series (series_preview.py)
            src = os.path.join(IN, q['id'] + '.png'); mf = os.path.join(OUT, 'sheets', q['id'] + '.json')
            if not os.path.exists(src): continue
            if not force and os.path.exists(mf):
                M = json.load(open(mf))
                if M.get('ok') and M.get('v') == V and abs(M.get('src_mtime', 0) - os.path.getmtime(src)) < 1: continue      # a sheet that failed is tried again every time
            try: r = process(q, src)
            except Exception as e: r = {'id': q['id'], 'ok': False, 'why': 'error: %s' % e}
            if not r.get('ok'): os.makedirs(os.path.join(OUT, 'sheets'), exist_ok=True); json.dump(dict(r, v=V, src_mtime=os.path.getmtime(src)), open(os.path.join(OUT, 'sheets', q['id'] + '.json'), 'w'))
            n += 1; ok += 1 if r.get('ok') else 0
            print(('✓  ' if r.get('ok') else '✗  ') + q['id'].ljust(22) + (r.get('how') or r.get('why') or ''))
        idx = pack(J); print('%d sheet(s) cut, %d ok; atlas: %d pages, %d objects, %d textures' % (n, ok, len(idx['pages']), len(idx['items']), len(idx['tex'])))
    check(J); return 0

if __name__ == '__main__': sys.exit(main())
