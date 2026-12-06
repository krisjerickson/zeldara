"""Round 167 — the painted docks (the village pier laid with its painted pieces, the harbour sites' long docks with the boat beside them),
the guardians in the crypt's windows, the Yule Tree at the top of the rune, and the six load proposals.
    python3 tests/test_round167.py  (ZELDARA_ENGINE=4 for v4)"""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(new=False, painted=True, w=1280, h=720, save=json.dumps({"rescued": [1, 2, 3], "unlockedSections": [1, 2, 3], "gold": 10, "completedQuests": ["s1_tower", "s2_tower", "s3_tower"]})) as g:
    g.wait(9000)
    g.js("(()=>{ var ps=game.scene.getScene('World').playerState; ps.gloryInvite=1; ps.gloryShown=1; try{ ZDLG._q=[]; for(var i=0;i<6&&ZDLG.open&&ZDLG.cur;i++)ZDLG.cur.close(); }catch(e){} })()")
    g.wait(1500)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'); ZR167.tick(); var X=VR_EXTRA, Q=ws._r167p, W=ws.wd.width||ws.wd.w, bad=0, n=0; (X.pierCells||[]).forEach(function(c){ var x=CENTER_X+c[0], y=CENTER_Y+c[1]; n++; if(ws.wd.tiles[y][x]!==T.BRIDGE)bad++; });
      var ids=Q?Q.list.map(function(o){ return o.texture&&o.texture.key; }):[]; return {pieces:Q?Q.list.length:0, mid:ids.filter(function(k){ return /hb3_pier_mid/.test(k); }).length, jet:ids.filter(function(k){ return /hb3_jetty/.test(k); }).length, steps:ids.filter(function(k){ return /hb3_steps/.test(k); }).length, cells:n, notWalk:bad, fingers:(X.fingerSet||[]).length}; })()""")
    check('the village pier is laid with its painted pieces (steps, lengths along it, a jetty pair per finger), still walkable', r['mid'] >= 3 and r['steps'] == 1 and r['jet'] == 2 * r['fingers'] and r['notWalk'] == 0 and r['cells'] > 0, r)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'); ws._h163&&(ws._h163.t=-1e9); ZH163.place(ws); ZR167.docks(ws); var M=ws._r167d||{}, H=(ws._h163||{}).s||{}, ks=Object.keys(H); return {n:ks.length, long:ks.filter(function(k){ return M[k]&&M[k].im&&M[k].im.scene; }).length, oldShown:ks.filter(function(k){ return (H[k].dock&&H[k].dock.visible)||(H[k].boat&&H[k].boat.visible); }).length}; })()""")
    check('every harbour site has the long painted dock with its boat; the old short dock and boat are hidden', r['n'] > 0 and r['long'] == r['n'] and r['oldShown'] == 0, r)
    r = g.js("""(()=>{ var ps=game.scene.getScene('World').playerState, o=[]; for(var s=0;s<5;s++){ var L=ZCRYPT.ALS[s].map(function(a){ return [a[0],a[1]-14,a[2],[0,0]]; }); o.push(L.length); } var A=ZCRYPT.als(ps); return {counts:o, stage:ZCRYPT.stage(ps), floorOk:A.every(function(a){ return ZCRYPT.floor(a[3][0],a[3][1]-20); }), sym:ZCRYPT.ALS.every(function(L){ return Math.abs(L[0][0]+L[7][0]-1536)<=6&&Math.abs(L[3][0]+L[4][0]-1536)<=6; })}; })()""")
    check('the crypt: eight windows measured on each stage\'s painting, mirrored, each with a floor spot in front to wake it', r['counts'] == [8] * 5 and r['floorOk'] and r['sym'], r)
    r = g.js("""(async()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.bossSites={s1_tower:'Granny Greenteeth, the Swamp Witch'}; ps.cryptIn=1; ZCRYPT.enter(ws); var c=null, t0=Date.now(); while(Date.now()-t0<14000){ await new Promise(r=>setTimeout(r,500)); c=game.scene.getScene('CryptRoom'); if(c&&c._al&&c._al.some(function(a){ return a.fig; }))break; }
      var a=c&&c._al?c._al.filter(function(a){ return a.has; })[0]:null, out={on:!!(c&&c.sys.isActive()), fig:a&&a.fig}; if(c)ZCRYPT.leave(c); await new Promise(r=>setTimeout(r,1500)); out.back=game.scene.isActive('World'); return out; })()""")
    check('the crypt\'s window holds the guardian\'s own figure, greyed (not the site\'s picture)', r['on'] and r['fig'] and 'cr167_b_boss_swamp_witch' in r['fig'] and r['back'], r)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), P=ZR166.ssSpot(ws,ZR166.SS.wi[1]); return {wi:ZR166.SS.wi, dx:Math.round(P.x/TILE-CENTER_X-0.5), dy:+(P.y/TILE-CENTER_Y-0.5).toFixed(1)}; })()""")
    check('the Yule Tree stands at 12 o\'clock on the World-Tree rune', r['wi'][1] == 'rune_n' and r['dx'] == 0 and -7.5 < r['dy'] < -6, r)
    r = g.js("""(()=>{ var M=ZScn.META, pg=M.pages||[], inter=pg.filter(function(p){ return /^interior-/.test(p); }), keep=Object.keys(ZScn._keep); return {later:ZScn.LATER.test('interior-0')&&ZScn.LATER.test('glory166-0')&&ZScn.LATER.test('trophies-0')&&!ZScn.LATER.test('harbour166-0'), keep:keep, nInter:inter.length,
      siteNotInterior:!ZR167.siteP('interior-0')&&ZR167.siteP(pg.filter(function(p){ return /^dungeon/.test(p); })[0]||'dungeon-0'), logos:Object.keys(ZLOGOZ.img).length, jobs:Object.keys(ZLOGOZ.JOB).length, sw:!!(navigator.serviceWorker&&navigator.serviceWorker.controller), promote:typeof ZScn.promote, inLater:typeof ZScn.inLater}; })()""")
    check('loads: the rooms\' pictures come in the background (the hero portrait\'s page kept at boot); a site waits only for its own; the logo candidates out; no service worker in tests', r['later'] and len(r['keep']) >= 1 and r['siteNotInterior'] and r['logos'] <= r['jobs'] and not r['sw'] and r['promote'] == 'function', r)
    r = g.js("""(async()=>{ var ws=game.scene.getScene('World'); var b=(ws.wd.buildings||[]).filter(function(b){ return b.type==='guild'; })[0]; if(!b)return {none:1}; ws._enterBuilding(b); var t0=Date.now(), on=false; while(Date.now()-t0<12000){ await new Promise(r=>setTimeout(r,300)); var B=game.scene.getScene('Building'); if(B&&B.sys.settings.status>=5&&B.sys.settings.status<8){ on=B.sys.settings.status; break; } }
      var veil=!!document.getElementById('zr167v');  return {on:on, veil:veil, inter:ZScn.inLater(/^interior-/)}; })()""")
    check('a room opens once its pictures are in (they are moved to the front of the queue); the veil is gone', r.get('on') and not r.get('veil') and r.get('inter'), r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
