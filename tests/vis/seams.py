"""Seam and scale checks (Dec 24, the play-test deep dive: "visual … things … i keep spotting that aren't coming up").
Kris's visual notes mostly live where two placed things meet, or in one thing's size against its kind. This reads the scene's own
objects and checks them as numbers, at a ring of places round the village and at its landmarks:
  W1  a big painting standing on the town wall (the Smeltery under the walls, R-157)
  W2  a boat or ship whose hull is on land (R-157)
  W3  a land prop standing in deep water
  W4  a building far larger or smaller than the village's others (the lighthouse, R-167)
  W5  a label that moves while nothing moves (the bounce, R-149)
Writes tests/vis/out/seams.json and a screenshot of every place with a finding. Usage: python3 tests/vis/seams.py [--quick]"""
import sys, os, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..'))
import harness
OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
JS = r"""(() => { const ws = game.scene.getScene('World'), wd = ws.wd, TL = TILE, W = WORLD_W;
  const wall = new Set(), addW = o => { const k = o.prop || o.t || o.type || o.kind; if (k !== 'vwall' && k !== 'wall') return; const pts = (o.o && o.o.pts) || o.pts; if (pts) pts.forEach(p => wall.add((o.x + p[0]) + ',' + (o.y + p[1]))); else for (let j = 0; j < (o.h || 1); j++) for (let i = 0; i < (o.w || 1); i++) wall.add((o.x + i) + ',' + (o.y + j)); };
  (wd.props || []).forEach(addW); if (wd.propsByChunk) Object.values(wd.propsByChunk).forEach(L => (L || []).forEach(addW));
  const pier = (typeof ZR167 !== 'undefined' && ZR167.cellSet && typeof VR_EXTRA !== 'undefined') ? ZR167.cellSet(VR_EXTRA) : {};
  const onPier = (x, y) => !!pier[(Math.floor(x / TL) - CENTER_X) + ',' + (Math.floor(y / TL) - CENTER_Y)] || tileAt(x, y) === T.BRIDGE;
  const water = v => v === T.SHALLOW_WATER || v === T.DEEP_WATER || v === T.OCEAN || v === T.REEF || v === T.LILY || v === T.REED;
  const tileAt = (x, y) => { const r = wd.tiles[Math.floor(y / TL)]; return r ? r[Math.floor(x / TL)] : null; };
  const out = [], seen = new Set(), cam = ws.cameras.main.worldView, objs = []; const walk = (L, d) => L.forEach(o => { if (o.list && d < 3) walk(o.list, d + 1); else objs.push(o); }); walk(ws.children.list, 0);
  objs.forEach(o => { if (!o.visible || !o.texture || o.alpha < 0.05 || !o.getBounds) return; const key = o.texture.key || ''; let id = o._zid || (/^zs_(.+)_\d+$/.exec(key) || [])[1]; if (!id) return;
    const b = o.getBounds(); if (b.right < cam.x || b.x > cam.right || b.bottom < cam.y || b.y > cam.bottom) return; const sig = id + '@' + Math.round(b.x) + ',' + Math.round(b.y); if (seen.has(sig)) return; seen.add(sig);
    const foot = { x0: b.x + b.width * 0.15, x1: b.right - b.width * 0.15, y0: b.bottom - Math.max(TL, b.height * 0.18), y1: b.bottom };
    let wc = 0, n = 0, wt = 0; for (let y = foot.y0; y <= foot.y1; y += TL / 2) for (let x = foot.x0; x <= foot.x1; x += TL / 2) { n++; if (wall.has(Math.floor(x / TL) + ',' + Math.floor(y / TL))) wc++; if (water(tileAt(x, y))) wt++; }
    out.push({ id, x: Math.round(b.centerX), y: Math.round(b.bottom), w: Math.round(b.width), h: Math.round(b.height), wall: n ? wc / n : 0, water: n ? wt / n : 0, foot: tileAt(b.centerX, b.bottom - 4), deep: [T.DEEP_WATER, T.OCEAN].indexOf(tileAt(b.centerX, b.bottom - 4)) >= 0 && !onPier(b.centerX, b.bottom - 4), d: Math.round(o.depth * 100) / 100 }); });
  return { walls: wall.size, items: out }; })()"""
JIT = r"""(async () => { const rec = {}; for (let f = 0; f < 40; f++) { document.querySelectorAll('.dtx').forEach((e, i) => { if (e.offsetParent === null) return; const r = e.getBoundingClientRect(); const k = (e.textContent || '').slice(0, 40) + '#' + i; (rec[k] = rec[k] || []).push(r.top); }); await new Promise(r => requestAnimationFrame(r)); }
  const ks = Object.keys(rec).filter(k => rec[k].length === 40); if (!ks.length) return [];
  const med = []; for (let f = 0; f < 40; f++) { const v = ks.map(k => rec[k][f] - rec[k][0]).sort((a, b) => a - b); med.push(v[Math.floor(v.length / 2)]); }      /* the camera's own drift, shared by every label */
  const out = []; ks.forEach(k => { const a = rec[k].map((y, f) => y - rec[k][0] - med[f]); const d = Math.max(...a) - Math.min(...a); if (d > 2) out.push([k, Math.round(d * 10) / 10]); }); return out; })()"""
BOAT = ('boat', 'ship', 'longboat', 'fleet', 'knarr', 'drakkar')
WATERY = ('pier', 'jetty', 'dock', 'lily', 'reed', 'buoy', 'bridge', 'wheel', 'spring', 'flume', 'rapid', 'fall', 'net', 'boat', 'ship', 'lighthouse', 'lh160', 'rock')
def main():
    quick = '--quick' in sys.argv; F = []; allitems = {}
    with harness.game(new=True, painted=True, w=1280, h=720) as g:
        g.wait(2500); g.js("(()=>{ try{ ZDLG._q=[]; for(var i=0;i<6&&ZDLG.open&&ZDLG.cur;i++)ZDLG.cur.close(); }catch(e){} })()")
        P = g.js("""(() => { const ws = game.scene.getScene('World'), R = VILLAGE_RADIUS, C = [CENTER_X, CENTER_Y], L = [['center', C[0], C[1]]];
          for (let a = 0; a < 8; a++) L.push(['ring' + a, Math.round(C[0] + Math.cos(a * Math.PI / 4) * (R + 2)), Math.round(C[1] + Math.sin(a * Math.PI / 4) * (R + 2))]);
          const S = ws.wd.smelt178; if (S) L.push(['smeltery', S.x, S.y + 3]); if (typeof VR_EXTRA !== 'undefined' && VR_EXTRA.pierStart) L.push(['harbor', C[0] + VR_EXTRA.pierStart[0], C[1] + VR_EXTRA.pierStart[1]]);
          return L; })()""")
        if quick: P = P[:4]
        for name, tx, ty in P:
            g.js("(([x,y])=>{ var ws=game.scene.getScene('World'); ws.player.x=x*TILE; ws.player.y=y*TILE; })", [tx, ty]); g.wait(2200); g.chunks(); g.wait(600)
            r = g.js(JS); items = r['items']; allitems[name] = items; here = []
            for it in items:
                if it['h'] >= 120 and it['wall'] > 0.15: here.append(('W1', it['id'], 'stands on the town wall (%d%% of its foot)' % (it['wall'] * 100)))
                if any(k in it['id'] for k in BOAT) and it['water'] < 0.5: here.append(('W2', it['id'], 'hull on land (%d%% of its foot in water)' % (it['water'] * 100)))
                if it['deep'] and not any(k in it['id'] for k in WATERY): here.append(('W3', it['id'], 'a land piece standing in deep water'))
            jit = g.js(JIT)
            for k, d in jit: here.append(('W5', k, 'moved %.1f px while standing still' % d))
            if here:
                shot = os.path.join(OUT, 'seam_%s.png' % name); g.shot(shot)
                for h in here: F.append({'rule': h[0], 'where': name, 'what': h[1], 'why': h[2], 'shot': shot})
            print(name, len(items), 'pieces', len(here), 'findings', flush=True)
        # W4: buildings against the village's own sizes
        # the size ledger (Bible M4): tavern 197 px, Smeltery 300, Relic Hall 397 — no standing building above 400 or a lighthouse above 1.6 x the tavern
        LED = {'tavern': 197}; seenB = {}
        for L in allitems.values():
            for it in L:
                i = it['id']
                if (i.startswith('vb_') or 'tower' in i or 'lighthouse' in i) and i not in seenB:
                    seenB[i] = it
                    lim = 1.6 * LED['tavern'] if ('lighthouse' in i or 'lh9_tower' in i) else 400
                    if it['h'] > lim: F.append({'rule': 'W4', 'where': 'village', 'what': i, 'why': '%d px tall; the ledger allows %d' % (it['h'], lim)})
        print('errors', g.errs[:5])
    json.dump({'findings': F, 'items': allitems}, open(os.path.join(OUT, 'seams.json'), 'w'), indent=1)
    for f in F: print(f['rule'], f['where'], f['what'], '—', f['why'])
    print(len(F), 'findings')
main()
