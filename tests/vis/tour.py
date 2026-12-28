"""The nightly visual tour (Dec 24; Kris: "visual … things … i keep spotting that aren't coming up" — layers 2 and 3 of the play-test plan,
"Finding what Kris finds"). One module, two drivers: tests/vis/sweep.py (the cloud test browser, software drawing) and the PC's nightly
pass (Zeldara-desktop/playtest/run_pass.py, the real GPU). Only Playwright's page API is used, so either can call run(page, …).

Each view: the hero is placed, the ground is let paint, two frames 0.5 s apart are taken, and the scene is read for:
  cover    the light-blue outline shows with nothing painted over the hero, or the hero is covered with no outline (Bible B7, §W)
  seams    a big painting on the town wall, a hull on land, a land piece in deep water (tests/vis/seams.py's rules)
  labels   a label moving on its own between the frames (the camera's drift subtracted)
  change   the share of pixels that differ from the view's baseline (> 1 % goes to review)
Modes: day, night, and mounted (outside the village). Writes <out>/<mode>/<view>.png, <out>/tour.json and contact sheets."""
import os, json, time
try:
    from PIL import Image, ImageChops, ImageFilter, ImageDraw
except ImportError:      # without Pillow the tour still shoots and reads the scene; the diffs and contact sheets are skipped
    Image = None

CLOSE = "(()=>{ try{ ZDLG._q=[]; for(var i=0;i<6&&ZDLG.open&&ZDLG.cur;i++)ZDLG.cur.close(); }catch(e){} try{ if(typeof _closeAllModals==='function')_closeAllModals(); }catch(e){} try{ if(typeof ZCARD!=='undefined')ZCARD.close(); }catch(e){} try{ document.querySelectorAll('body *').forEach(function(e){ if(e.children.length<3&&/INVINCIBLE . test mode/.test(e.textContent||''))e.style.visibility='hidden'; }); }catch(e){} })()"

# every place worth a look, found from the world itself (so new buildings and sites join the tour by themselves)
LIST = r"""(() => { const ws = game.scene.getScene('World'), wd = ws.wd, T0 = TILE, V = [], seen = {};
  const add = (id, x, y, out) => { if (seen[id] || x == null) return; seen[id] = 1; V.push({ id, x: Math.round(x), y: Math.round(y), out: !!out }); };
  (wd.buildings || []).forEach((b, i) => add('door_' + (b.type || 'b') + (b.name ? '_' + String(b.name).toLowerCase().replace(/[^a-z]+/g, '').slice(0, 10) : '_' + i), b.worldX + b.w * T0 / 2, b.worldY + (b.h + 2) * T0));
  add('green', CENTER_X * T0, (CENTER_Y + 3) * T0);
  const S = wd.smelt178; if (S) { add('smeltery', S.x * T0, (S.y + 4) * T0); add('smelt_wheel', (S.wheel[0] + 1) * T0, (S.wheel[1] + 2) * T0); add('spring', S.head[0] * T0, (S.head[1] + 2) * T0); }
  if (typeof VR_EXTRA !== 'undefined' && VR_EXTRA.pierStart) { const p = VR_EXTRA.pierStart, e = VR_EXTRA.pierEnd || p; add('pier_foot', (CENTER_X + p[0]) * T0, (CENTER_Y + p[1] + 1) * T0); add('pier_end', (CENTER_X + (p[0] + e[0]) / 2) * T0, (CENTER_Y + (p[1] + e[1]) / 2 + 1) * T0); }
  for (let a = 0; a < 8; a++) add('wall_' + a, (CENTER_X + Math.cos(a * Math.PI / 4) * VILLAGE_RADIUS) * T0, (CENTER_Y + Math.sin(a * Math.PI / 4) * VILLAGE_RADIUS) * T0);
  // bridges: one per 60-tile cell that holds bridge tiles
  const cells = {}; for (let y = 0; y < wd.tiles.length; y += 2) { const r = wd.tiles[y]; for (let x = 0; x < r.length; x += 2) if (r[x] === T.BRIDGE) { const k = Math.floor(x / 60) + ',' + Math.floor(y / 60); if (!cells[k]) cells[k] = [x, y]; } }
  Object.values(cells).slice(0, 10).forEach((c, i) => add('bridge_' + i, c[0] * T0, (c[1] + 1) * T0, true));
  // the sites' doors: each realm's tower and dungeon, and a few side sites
  (wd.sites || []).filter(s => /tower|dungeon|harbor/.test(s.type) && !s.bonus).slice(0, 14).forEach(s => add('site_' + s.type + '_' + (s.section || 0) + '_' + (s.tx % 97), (s.tx + 1.5) * T0, (s.ty + 4) * T0, true));
  // the bindstones: two per realm
  try { if (typeof ZSPIRIT !== 'undefined' && ZSPIRIT.shrines) { const L = ZSPIRIT.shrines(ws) || []; const per = {}; L.forEach(s => { const r = s.section || s.realm || 0; per[r] = (per[r] || 0) + 1; if (per[r] <= 2) add('bind_' + r + '_' + per[r], (s.tx || s.x / T0) * T0, ((s.ty || s.y / T0) + 2) * T0, true); }); } } catch (e) {}
  return V; })()"""

# the hero's cover: are painted pixels over him, and is the outline showing?
COVER = r"""(() => { const ws = game.scene.getScene('World') ; const sc = (game.scene.getScenes(true).find(s => s.player && s._zol) || ws); const P = sc.player; if (!P) return null;
  const cont = P.cont || P, Z = sc._zol || {}, front = (Z.front || []).filter(o => o && o.scene && o.visible);
  const hb = { x0: cont.x - 12, x1: cont.x + 12, y0: cont.y - 44, y1: cont.y - 4 }, tm = sc.textures; let covered = 0, n = 0; const by = {};
  const B = front.map(o => { try { return o.texture && o.frame ? [o, o.getBounds()] : null; } catch (e) { return null; } }).filter(Boolean);
  for (let yy = hb.y0; yy <= hb.y1; yy += 8) for (let xx = hb.x0; xx <= hb.x1; xx += 6) { n++; let hit = false;
    for (const [o, b] of B) { if (xx < b.x || xx > b.right || yy < b.y || yy > b.bottom) continue;
      let u = (xx - b.x) / b.width, v = (yy - b.y) / b.height; if (o.flipX) u = 1 - u; if (o.flipY) v = 1 - v;
      const fx = Math.floor(u * o.frame.width), fy = Math.floor(v * o.frame.height); let a = 255; try { a = tm.getPixelAlpha(fx, fy, o.texture.key, o.frame.name); } catch (e) {}
      if (a == null || a > 60) { hit = true; const k = o._zid || (o.texture && o.texture.key) || o.type; by[k] = (by[k] || 0) + 1; } }
    if (hit) covered++; }
  /* the ring as drawn: the outline's render texture is on screen. Phaser 3 cuts it to the covering picture; on Phaser 4 the Dec 28 mask (27zzzzZZf §9, Z.inv4) cuts it too,
     so a ring that is on with nothing painted over him draws nothing (run 7: ten false flags on the GPU tour of e190cc8). cut = the mask ran this frame. */
  const cut = !!(Z.inv4 && typeof ZD28 !== 'undefined' && ZD28.olCut);
  const ring = !!(Z.rt && Z.rt.scene && Z.rt.visible && Z.rt.alpha > 0.05) && !(cut && covered === 0);
  return { front: front.length, covered, sampled: n, ring, v4: !!(typeof ZENG !== 'undefined' && ZENG.v4), heroVis: !!cont.visible, by: Object.keys(by).sort((p, q) => by[q] - by[p]).slice(0, 4), names: front.slice(0, 4).map(o => o._zid || (o.texture && o.texture.key) || o.type) }; })()"""

LABELS = r"""(() => { const out = {}; document.querySelectorAll('.dtx').forEach((e, i) => { if (e.offsetParent === null) return; const r = e.getBoundingClientRect(); out[(e.textContent || '').slice(0, 40) + '#' + i] = [Math.round(r.left), Math.round(r.top)]; }); const c = game.scene.getScene('World').cameras.main; return { L: out, cam: [c.scrollX, c.scrollY] }; })()"""

def _js(page, expr, arg=None):
    try: return page.evaluate(expr, arg) if arg is not None else page.evaluate(expr)
    except Exception as e: return {'error': str(e)[:200]}

def _painted(page, ms=15000):
    t0 = time.time()
    while (time.time() - t0) * 1000 < ms:
        ok = _js(page, "(()=>{ try{ var ws=game.scene.getScene('World'); if(!ws||!ws._wr)return true; return ws._wrNeeded().filter(n=>n.vis).every(n=>ws._wr.chunks.has(n.key)); }catch(e){ return true; } })()")
        if ok is True: return True
        page.wait_for_timeout(250)
    return False

def _diff(a_path, b_path):
    """share of pixels that changed by more than a little, after a light blur (so dithering and anti-aliasing do not count)"""
    if Image is None: return None
    try:
        a = Image.open(a_path).convert('RGB'); b = Image.open(b_path).convert('RGB')
        if a.size != b.size: return 1.0
        d = ImageChops.difference(a.filter(ImageFilter.BoxBlur(1)), b.filter(ImageFilter.BoxBlur(1))).convert('L').point(lambda v: 255 if v > 28 else 0)
        h = d.histogram(); return round(h[255] / float(a.size[0] * a.size[1]), 4)
    except Exception: return None

def _label_moves(f0, f1):
    if not f0 or not f1 or 'L' not in f0 or 'L' not in f1: return []
    ks = [k for k in f0['L'] if k in f1['L']]
    if len(ks) < 2: return []
    dy = sorted(f1['L'][k][1] - f0['L'][k][1] for k in ks)[len(ks) // 2]; dx = sorted(f1['L'][k][0] - f0['L'][k][0] for k in ks)[len(ks) // 2]
    return [[k, f1['L'][k][0] - f0['L'][k][0] - dx, f1['L'][k][1] - f0['L'][k][1] - dy] for k in ks if abs(f1['L'][k][1] - f0['L'][k][1] - dy) > 2 or abs(f1['L'][k][0] - f0['L'][k][0] - dx) > 2]

def capture(page, out_dir, base_dir, view, mode, budget):
    """place the hero, wait, two frames, read the scene; returns the view's record"""
    if budget['left'] <= 0: return None
    # Dec 24 (the first review): the tour must not make faults of its own — the hero is put on the nearest ground he could walk on
    # (never in the lake), healed every view (a fjord walk once ended in "Defeated — back to village"), and a view whose world was not
    # painted in time is marked, not judged as art
    _js(page, """(([x,y])=>{ var ws=game.scene.getScene('World'), T0=(typeof TILE!=='undefined'?TILE:32), wd=ws.wd, tx=Math.floor(x/T0), ty=Math.floor(y/T0);
      var ok=function(a,b){ try{ var t=wd.tiles[b]&&wd.tiles[b][a]; return t!==undefined&&canPassTile(t); }catch(e){ return true; } };
      if(!ok(tx,ty)){ outer: for(var r=1;r<=8;r++) for(var dy=-r;dy<=r;dy++) for(var dx=-r;dx<=r;dx++){ if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue; if(ok(tx+dx,ty+dy)){ x=(tx+dx+0.5)*T0; y=(ty+dy+0.5)*T0; break outer; } } }
      ws.player.x=x; ws.player.y=y; if(ws.player.cont){ ws.player.cont.x=x; ws.player.cont.y=y; }
      var ps=ws.playerState; if(ps){ ps.hp=ps.maxHp; ps.godMode=true; } })""", [view['x'], view['y']])
    page.wait_for_timeout(900); painted = _painted(page)
    if not painted: page.wait_for_timeout(4000); painted = _painted(page, 6000)
    page.wait_for_timeout(700); _js(page, CLOSE); page.wait_for_timeout(250)
    os.makedirs(os.path.join(out_dir, mode), exist_ok=True)
    p0 = os.path.join(out_dir, mode, view['id'] + '.png'); l0 = _js(page, LABELS); page.screenshot(path=p0)
    page.wait_for_timeout(500); l1 = _js(page, LABELS); cov = _js(page, COVER)
    budget['left'] -= 1
    rec = {'id': view['id'], 'mode': mode, 'shot': p0, 'cover': cov, 'labels': _label_moves(l0, l1), 'flags': [], 'painted': painted}
    if not painted: rec['flags'].append('the world was still not painted 25 s after arriving (slow chunk loading; judge the art elsewhere)')
    if isinstance(cov, dict) and 'front' in cov:
        if cov['ring'] and not cov['covered']: rec['flags'].append('outline shows with nothing painted over the hero (%s)' % ', '.join(map(str, cov['names'])))
        if cov['covered'] >= max(4, cov['sampled'] * 0.4) and not cov['ring'] and cov.get('heroVis', True): rec['flags'].append('hero covered by %s with no outline' % ', '.join(map(str, cov['by'])))
    for k, dx, dy in rec['labels']: rec['flags'].append('label "%s" moved %d,%d px on its own' % (k.split('#')[0], dx, dy))
    b = os.path.join(base_dir, mode, view['id'] + '.png')
    rec['change'] = _diff(b, p0) if os.path.isfile(b) else None
    return rec

def contact(records, path, cols=6, w=320):
    """one picture of many views, each with its name (for the Lab and a quick human look)"""
    R = [r for r in records if r and os.path.isfile(r['shot'])]
    if not R or Image is None: return None
    h = int(w * 9 / 16) + 18; rows = (len(R) + cols - 1) // cols; sheet = Image.new('RGB', (cols * w, rows * h), (16, 18, 24)); d = ImageDraw.Draw(sheet)
    for i, r in enumerate(R):
        im = Image.open(r['shot']).convert('RGB'); im.thumbnail((w, h - 18)); x, y = (i % cols) * w, (i // cols) * h; sheet.paste(im, (x, y + 18))
        tag = r['id'][:34] + ('  ⚑' if r['flags'] else '') + ('  Δ%.1f%%' % (r['change'] * 100) if r.get('change') else '')
        d.text((x + 4, y + 3), tag, fill=(255, 210, 90) if r['flags'] else (220, 220, 220))
    sheet.save(path, quality=82); return path

def run(page, out_dir, base_dir, modes=('day', 'night', 'mounted'), max_shots=180, isles=True, log=print):
    """the whole tour on an open game page (World running). Returns the records; writes tour.json and contact sheets."""
    os.makedirs(out_dir, exist_ok=True); budget = {'left': max_shots}; recs = []
    _js(page, CLOSE); views = _js(page, LIST) or []
    if isinstance(views, dict): log('tour: no views', views); views = []
    log('tour: %d views' % len(views))
    for mode in modes:
        if mode == 'night': _js(page, "(()=>{ var ws=game.scene.getScene('World'); ws._forceNight=1; })()"); page.wait_for_timeout(4000)
        if mode == 'day': _js(page, "(()=>{ var ws=game.scene.getScene('World'); ws._forceNight=0; })()")
        if mode == 'mounted': _js(page, "(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ws._forceNight=0; ps.ownedMounts=ps.ownedMounts||[]; if(ps.ownedMounts.indexOf('horse')<0)ps.ownedMounts.push('horse'); ps.mount='horse'; ps.activeMount='horse'; })()")
        for v in views:
            if mode == 'mounted' and not v['out']: continue
            r = capture(page, out_dir, base_dir, v, mode, budget)
            if r: recs.append(r); log('  %-8s %-34s %s%s' % (mode, v['id'], ('Δ%.2f%% ' % (r['change'] * 100)) if r.get('change') is not None else '', ' | '.join(r['flags'])))
        if mode == 'mounted': _js(page, "(()=>{ var ps=game.scene.getScene('World').playerState; ps.mount=null; })()")
    # the four fjords: the landing and the mine's mouth (day)
    if isles and budget['left'] > 0:
        for q in (1, 2, 3, 4):
            try:
                _js(page, "q=>{ if(typeof ZFJ!=='undefined')ZFJ.sb(q,'fjord'); }", q)
                for _ in range(120):
                    page.wait_for_timeout(500)
                    if _js(page, "(()=>{ var I=game.scene.getScene('Island'); return !!(I&&game.scene.isActive('Island')&&I.player&&I._zmine); })()") is True: break
                page.wait_for_timeout(2500); _js(page, CLOSE)
                for nm, anchor, dy in (('landing', 'village', 4), ('mine', 'adv', 5)):
                    # Dec 24: the mine view stands below the mine's mouth (the fjord's first site), and waits for the island's ground to be painted
                    # (in the software browser it took ~10 s after arriving: the first run showed navy "void" where the mountain was not yet drawn)
                    _js(page, "([a,dy])=>{ var I=game.scene.getScene('Island'), S=(a==='adv'&&I.sites&&I.sites[0])?{x:I.sites[0].tx+1.5,y:I.sites[0].ty}:_islAt(ISL_ANCH[a]); I.player.x=S.x*TILE; I.player.y=(S.y+dy)*TILE; var ps=I.playerState||game.scene.getScene('World').playerState; if(ps){ ps.hp=ps.maxHp; ps.godMode=true; } }", [anchor, dy]); page.wait_for_timeout(12000 if nm == 'landing' else 6000); _js(page, CLOSE)
                    os.makedirs(os.path.join(out_dir, 'day'), exist_ok=True); p0 = os.path.join(out_dir, 'day', 'fjord%d_%s.png' % (q, nm)); page.screenshot(path=p0); budget['left'] -= 1
                    b = os.path.join(base_dir, 'day', 'fjord%d_%s.png' % (q, nm)); cov = _js(page, COVER)
                    r = {'id': 'fjord%d_%s' % (q, nm), 'mode': 'day', 'shot': p0, 'cover': cov, 'labels': [], 'flags': [], 'change': _diff(b, p0) if os.path.isfile(b) else None}
                    if isinstance(cov, dict) and cov.get('ring') and not cov.get('covered'): r['flags'].append('outline shows with nothing painted over the hero')
                    recs.append(r); log('  day      %-34s %s' % (r['id'], ' | '.join(r['flags'])))
                _js(page, "(()=>{ try{ game.scene.stop('Island'); if(game.scene.isSleeping('World'))game.scene.wake('World'); document.getElementById('hud').style.display=''; }catch(e){} })()"); page.wait_for_timeout(1500)
            except Exception as e: log('  fjord %d: %s' % (q, str(e)[:120]))
    json.dump(recs, open(os.path.join(out_dir, 'tour.json'), 'w'), indent=1)
    for mode in set(r['mode'] for r in recs): contact([r for r in recs if r['mode'] == mode], os.path.join(out_dir, 'sheet_%s.jpg' % mode))
    contact([r for r in recs if r['flags'] or (r.get('change') or 0) > 0.01], os.path.join(out_dir, 'sheet_review.jpg'))
    return recs

def accept(recs, base_dir, ids=None):
    """make this run's pictures the baselines (all of them, or the ids the review passed)"""
    import shutil
    for r in recs:
        if ids is not None and r['id'] not in ids: continue
        d = os.path.join(base_dir, r['mode']); os.makedirs(d, exist_ok=True); shutil.copyfile(r['shot'], os.path.join(d, r['id'] + '.png'))
