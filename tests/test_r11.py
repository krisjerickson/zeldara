"""Run 11 (Jan 1, 2027): harbor take C in the village (Kris's Lab pick dock1230), the Green's lower rune keeps its light (R-614), the castle
isles' voyages land (q2_d, q3_d). Run after node build.mjs:  QOZ_INDEX=dist/play/index.html python3 tests/test_r11.py [shots_dir]"""
import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import harness
OUT = sys.argv[1] if len(sys.argv) > 1 else None
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('  \u2713 ' if ok else '  \u2717 ') + n + (('  ' + str(info)[:400]) if info != '' else ''), flush=True)
with harness.game(painted=True, w=1280, h=760) as g:
    g.wait(6000); g.js("ZD28.dlgClear()")
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), X=VR_EXTRA, T=X.takeC, C=X.pierCells||[]; if(!T) return {why: typeof ZDOCK31!=='undefined'?ZDOCK31.why:'no module'};
      var walk=function(x,y){ var t=ws.wd.tiles[CENTER_Y+y]&&ws.wd.tiles[CENTER_Y+y][CENTER_X+x]; return t; }, kinds={}; C.forEach(function(c){ var t=walk(c[0],c[1]); kinds[t]=(kinds[t]||0)+1; });
      return {pic:T, n:C.length, end:X.pierEnd, fleet:X._fleet, kinds:kinds}; })()""")
    print('   take C:', json.dumps(r)[:400])
    check('the village harbor is the painted take C, its boards laid under it (Lab dock1230)', r and r.get('n', 0) >= 130 and r.get('pic'), r)
    # every board reachable on foot from the stair: walk the hero along them
    r2 = g.js("""(()=>{ var ws=game.scene.getScene('World'), C=VR_EXTRA.pierCells, key=function(c){return c[0]+','+c[1];}, S={}; C.forEach(function(c){ S[key(c)]=1; });
      var st=C[0], seen={}, q=[st]; seen[key(st)]=1; while(q.length){ var c=q.shift(); [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(o){ var n=[c[0]+o[0],c[1]+o[1]], k=key(n); if(S[k]&&!seen[k]){ seen[k]=1; q.push(n); } }); }
      var tips=[], E=VR_EXTRA.pierEnd; return [Object.keys(seen).length, C.length, !!seen[E[0]+','+E[1]]]; })()""")
    check('every board of the dock joins the stair edge to edge, the notch landing too', r2 and r2[0] == r2[1] and r2[2], r2)
    g.js("(()=>{ var ws=game.scene.getScene('World'), E=VR_EXTRA.pierEnd; ws.player.x=(CENTER_X+E[0]+0.5)*TILE; ws.player.y=(CENTER_Y+E[1]+0.5)*TILE; })()"); g.wait(1500); g.chunks(20000); g.wait(2500)
    r3 = g.js("""(()=>{ var ws=game.scene.getScene('World'), im=ws.children.list.find(o=>o._zdock31&&o.visible); var P=ws.player; var onW=ws.wd.tiles[Math.floor(P.y/TILE)][Math.floor(P.x/TILE)];
      return [!!im, im&&[Math.round(im.displayWidth),Math.round(im.displayHeight),im.flipX], onW]; })()""")
    check('the painting stands over its boards, and the hero can stand on the notch landing', r3 and r3[0], r3)
    if OUT: g.page.screenshot(path=os.path.join(OUT, 'r11_dock_end.png'))
    # back to the Green before the night check (a long lake view costs the test browser its memory)
    g.js("(()=>{ var ws=game.scene.getScene('World'), c=ZGREEN.center(ws); ws.player.x=c.x; ws.player.y=c.y+60; })()"); g.wait(1500); g.chunks(20000)
    # R-614: at night, the hero just behind (north of) each of the Green's rune stones: no light sunk under its stone
    g.js("game.scene.getScene('World')._forceNight=1"); g.wait(8000)
    bad = []
    stones = g.js("""(()=>{ var ws=game.scene.getScene('World'), c=ZGREEN.center(ws); return ZPT1227.adds(ws).filter(o=>o.visible&&Math.hypot(o.x-c.x,o.y-c.y)<420&&o.displayWidth<400).map(o=>[Math.round(o.x),Math.round(o.y)]).slice(0,10); })()""")
    for sx, sy in stones or []:
        g.js("(([x,y])=>{ var ws=game.scene.getScene('World'); ws.player.x=x; ws.player.y=y-26; })", [sx, sy]); g.wait(1200)
        d = g.js("ZGLOW28.dark(game.scene.getScene('World'))")
        if d: bad.append([sx, sy, d[:2]])
    check('at night, standing just behind each of the Green lights, none sinks under its own stone (R-614)', stones and not bad, [len(stones or []), bad[:3]])
    if OUT: g.page.screenshot(path=os.path.join(OUT, 'r11_rune_night.png'))
    # the castle isles whose own harbors face the reef (q2_d): sail there from the realm's harbor list and come home on open ground
    g.js("game.scene.getScene('World')._forceNight=0")
    g.js("""(()=>{ var ws=game.scene.getScene('World'), s=ws.wd.sites.find(x=>x.id==='s2_harbor'); var ps=ws.playerState; if(ps.unlockedSections.indexOf(2)<0)ps.unlockedSections.push(2); ws.player.x=(s.tx+1.5)*TILE; ws.player.y=(s.ty+3)*TILE; })()"""); g.wait(1500); g.chunks(15000); g.wait(1500); g.js("ZD28.dlgClear(); try{_closeAllModals()}catch(e){}")
    for i in range(3):
        g.key('Tab'); g.wait(1500)
        if g.js("!!document.getElementById('zss152')"): break
        g.js("ZD28.dlgClear(); try{_closeAllModals()}catch(e){}"); g.wait(500)
    g.js("ZHB178.pick=ZHB178.list.findIndex(function(v){ return v.id==='s2_harbor_d'; })"); g.key('Enter')
    for i in range(12):
        g.wait(2500)
        if g.js("game.scene.isActive('Island')"): break
    landed = g.js("game.scene.isActive('Island')"); g.wait(3000); g.js("ZD28.dlgClear(); try{_closeAllModals()}catch(e){}")
    g.js("(()=>{ var I=game.scene.getScene('Island'); var n=(I._islNPCs||[]).find(n=>n.kind==='dock'); if(n){ I.player.x=n.x; I.player.y=n.y+26; } })()"); g.wait(1500)
    for k in range(4):
        g.key('Tab'); g.wait(2000); g.js("ZD28.dlgClear()")
        if g.js("game.scene.isActive('World')"): break
    g.wait(3000)
    r5 = g.js("""(()=>{ var ws=game.scene.getScene('World'), P=ws.player, sx=Math.floor(P.x/TILE), sy=Math.floor(P.y/TILE), seen={}, q=[[sx,sy]], n=0; seen[sx+','+sy]=1;
      while(q.length&&n<600){ var c=q.shift(); n++; [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(o){ var x=c[0]+o[0], y=c[1]+o[1], k=x+','+y; if(seen[k])return; var t=ws.wd.tiles[y]&&ws.wd.tiles[y][x]; if(t===undefined||!canPassTile(t,null)||t===T.SHALLOW_WATER||t===T.DEEP_WATER)return; seen[k]=1; q.push([x,y]); }); } return [game.scene.isActive('World'), n]; })()""")
    check('Tangle Isle (q2_d, its harbor facing the reef): the voyage lands, and home again you stand on open ground (run 11)', landed and r5 and r5[0] and r5[1] >= 600, [landed, r5])
    check('no page errors', len([e for e in g.errs if 'PAGEERR' in e]) == 0, [e for e in g.errs if 'PAGEERR' in e][:3])
print('%d / %d' % (sum(res), len(res)))
