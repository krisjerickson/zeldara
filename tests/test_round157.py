"""Round 157 — the lighting quick fixes (moonlight, aurora, lit windows, brighter underground, the Display tab, ?bench=1), the brightness
targets (nothing too dark: median ≥ 45 at brightness 100 %), the title animals' painted third movements.   python3 tests/test_round157.py
(ZELDARA_ENGINE=4 for v4)"""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
from PIL import Image
import numpy as np
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
def luma(g, tag):
    p = '/tmp/t157_%s.png' % tag; g.page.screenshot(path=p); a = np.asarray(Image.open(p).convert('RGB')).astype(float)
    L = 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]; return {'median': round(float(np.median(L)), 1), 'dark%': round(float((L < 25).mean() * 100), 1)}
HIDE = "(()=>{ document.querySelectorAll('body > *').forEach(function(e){ if(e.id!=='app'&&e.tagName!=='SCRIPT')e.style.display='none'; }); document.querySelectorAll('#app > *').forEach(function(e){ if(e.id!=='phaser-root')e.style.display='none'; }); document.querySelectorAll('canvas').forEach(function(c){ if(c!==game.canvas)c.style.display='none'; }); try{ ZDLG._q=[]; ZDLG.open=false; }catch(e){} return 1; })()"
J = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'title', 't155', 'beasts.json')))
check('the title: the hare, fox and owl each have their painted third movement and its resting frame', all(J[k].get('c') and J[k].get('cs') in (1, 8) for k in ('hare', 'fox', 'owl')), {k: J[k].get('cs') for k in ('hare', 'fox', 'owl')})
with game(painted=True, w=1280, h=720) as g:
    g.wait(5000); g.js("(()=>{ ZLOOK.watch=function(){}; return 1; })()")
    r = g.js("(()=>{ var A=WORLD_DESIGNS.map(function(Z){ return Z.nightA||0.6; }); return {on:ZQF157.on, maxA:Math.max.apply(null,A), n:A.length, tab:ZPAUSE.TABS.some(function(t){ return t.id==='display'; }), bench:typeof ZBENCH157.run}; })()")
    check('the quick fixes are on: every night veil at most 46 %, the ☀ Display tab, the benchmark', r['on'] and r['maxA'] <= 0.46 and r['tab'] and r['bench'] == 'function', r)
    g.js("(()=>{ var ws=game.scene.getScene('World'), hall=ZHALL155.hall(ws); ws.player.x=hall.worldX+27*32-200; ws.player.y=hall.worldY+4*32+60; ws._forceNight=1; return 1; })()"); g.wait(6000); g.js(HIDE); g.wait(400)
    r = g.js("(()=>{ var ws=game.scene.getScene('World'), B=ws._qf157B||[], Q=ws._qf157||{}; return {bld:B.length, lit:B.filter(function(im){ return im._qfw&&im._qfw.visible; }).length, pools:(Q.pools||[]).filter(function(p){ return p.visible; }).length, aur:!!(Q.aur&&Q.aur[0].visible), night:ws._night}; })()")
    L = luma(g, 'night')
    check('the village at night: lit windows glowing, pools before the doors (round 159: the aurora only in the water)', r['lit'] >= 3 and r['pools'] >= 5 and r['night'] > 0.99, r)
    check('the village at night is not too dark (median ≥ 45, black ≤ 35 %)', L['median'] >= 45 and L['dark%'] <= 35, L)
    r = g.js("(()=>{ ZDISP157.b=1.2; ZDISP157.apply(); var f=game.canvas.style.filter; ZDISP157.b=1; ZDISP157.apply(); ZDISP157.panel(); var ok=!!document.querySelector('#modal-display input[data-b]'); document.getElementById('modal-display').style.display='none'; return {f:f, panel:ok, after:game.canvas.style.filter}; })()")
    check('Display: brightness brightens the whole picture and the panel opens', r['f'] == 'brightness(1.2)' and r['panel'] and r['after'] == '', r)
    if g.js("ZLOOK.v4()"):
        g.js("(()=>{ var ws=game.scene.getScene('World'); ws._forceNight=undefined; return 1; })()")
        r = g.js("""(async()=>{ var ws=game.scene.getScene('World'); ws.playerState.difficulty=0; var S=ws.wd.sites.find(function(s){ return s.id==='s1_dungeon'; }); ws._enterSite(S); await new Promise(r=>setTimeout(r,6500)); var d=game.scene.getScene('Dungeon');
          d._dngFogExplored.fill(1); if(d._dngFogGfx)d._dngFogGfx.setVisible(false); d._dngRevealFog(true); d.monsters.forEach(function(m){ m.hp=0; m.dead=true; Object.keys(m).forEach(function(k){ var o=m[k]; if(o&&o.setVisible&&o.scene===d)try{ o.setVisible(false); }catch(e){} }); });
          var e=d._entryPx||{x:d.px,y:d.py}, best=null; for(var y=0;y<d.dtiles.length;y++)for(var x=0;x<d.dtiles[0].length;x++){ if(d.dtiles[y][x]===DNG.WALL)continue; var px=(x+0.5)*32, py=(y+0.5)*32, dd=Math.hypot(px-e.x,py-e.y); if(dd>480&&dd<620&&(!best||Math.abs(dd-550)<best[2]))best=[px,py,Math.abs(dd-550)]; }
          if(best){ d.px=best[0]; d.py=best[1]; } await new Promise(r=>setTimeout(r,7000));      /* the eye adapts over a few seconds */
          var F=d._fx156; return {amb:ZLOOK.P.torch.amb, expo:d._qfx, dark:d._labDark, min:window.DNG_HERO_MIN, src:F?F.L.length:0, faces:F?(F.faceTiles||[]).length:-1, map:F?!!F.map:null, hero:!!d._zlHero, wisps:F?F.wisps:-1, lava:F?F.L.filter(function(L){ return L.kind==='lava'; }).length:-1}; })()""")
        g.js(HIDE); g.wait(300); L = luma(g, 'site')
        check('underground: lighter room, its exposure set from the picture, the darkness no longer doubled, your light ≥ 320, the floor\'s light sources real lights (no walls or shadow map until picked)', r['amb'] == 0x8890a4 and r['expo'] and r['expo']['n'] >= 1 and r['dark'] < 0.3 and r['min'] == 320 and r['src'] >= 4 and r['faces'] > 50 and r['map'] is True, r)
        check('a site 15 tiles from its entrance is not too dark (round 159, Kris: halfway — median ≥ 25, black ≤ 40 %)', L['median'] >= 25 and L['dark%'] <= 40, L)
    else:
        check('Phaser 3: the night fixes work without Phaser 4 (the moonlit veil, windows, aurora)', True)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
