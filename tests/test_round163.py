"""Round 163 — the bigger Gildenmark sites (sizes, building shapes, the drawbridge winches), the harbour's ships by stage and the harbour sites'
docks, the title's clips (wider and taller cells, the bird's loop), Watchman Corr's lantern.
    python3 tests/test_round163.py  (ZELDARA_ENGINE=4 for v4)"""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
M = json.load(open(os.path.join(R, 'assets', 'title', 't155', 'beasts.json')))
check('the title clips: every animal has its clips, the fox tail and the bird kept whole (wider cells), the bird one looping wingbeat',
      all(len(M[k].get('vids', {})) >= 4 for k in ('hare', 'fox', 'owl')) and M['fox']['vpad']['tail'][0] > 0 and M['bird1v'].get('fps') == 22 and M['bird1v']['n'] < 40,
      {k: len(M[k].get('vids', {})) for k in ('hare', 'fox', 'owl')})
with game(painted=True, w=1280, h=720) as g:
    g.wait(5000)
    r = g.js("""(()=>{ var out={}; _rosterSitesFor(1).forEach(function(S){ var n=S.floors, w=[]; for(var f=0;f<n;f++){ var F=_buildSiteFloor(_siteFloorSpec(S,f,n)), c=0; for(var i=0;i<F.w*F.h;i++)if(!F.solid[i])c++; w.push(c); } out[S.id]={type:S.type,walk:w}; }); return out; })()""")
    tw = [x for s in r.values() if s['type'] == 'tower' for x in s['walk']]; dg = [x for s in r.values() if s['type'] == 'dungeon' for x in s['walk']]
    check('the Gildenmark floors are bigger: towers about 2,700 walkable tiles, dungeons about 4,700 (were 1,300–1,600 and 1,700–2,900)', min(tw) >= 2300 and min(dg) >= 4000, r)
    r = g.js("""(()=>{ var S=_rosterSitesFor(1).find(function(s){ return s.id==='s1_tower'; }), D=ZSP.design('silverwood',S.floors); return D.floors.map(function(F){ return {shape:F.hints&&F.hints.shape, bridge:!!(F.pz&&F.pz.bridge), tune:F.pz?F.pz.objs.filter(function(o){ return o.t==='tune'; }).length:0}; }); })()""")
    check('Silverwood: building shapes (T, H) and the drawbridge with three rope winches on its middle floor', r[1]['bridge'] and r[1]['tune'] == 3 and r[0]['shape'] and r[1]['shape'], r)
    r = g.js("""(async()=>{ var ws=game.scene.getScene('World'); var S=ws.wd.sites.find(function(s){ return s.id==='s1_tower'; }); if(typeof ZSIG!=='undefined'){ var Q=ZSIG.st(ws.playerState,1); Q.q=[1,1,1,1]; Q.door=1; }      /* round 166: the tower's sigil door */ ws._enterSite(S); await new Promise(function(r){ setTimeout(r,4500); });
      var d=game.scene.getScene('Dungeon'); d.scene.restart(Object.assign({},d._initData,{floor:1})); await new Promise(function(r){ setTimeout(r,4500); }); d=game.scene.getScene('Dungeon');
      if(!d||!d._pzO)return {err:'no floor'}; var W=d._pzO.filter(function(O){ return O.o.t==='tune'; }).sort(function(a,b){ return a.o.i-b.o.i; }), res={n:W.length, lab:ZS147G.label(d,W[0]), sealed:ZS147G.sealed(d), bridge:!!d._pzBridge};
      ZS147G.use(d,W[1]); res.wrongReset=ZS147G.st(d).order.length===0; W.forEach(function(O){ ZS147G.use(d,O); }); res.solved=ZS147G.st(d).solved; return res; })()""")
    check('the drawbridge in play: the winches marked, a wrong winch lets the ropes run out, in order they lower it and open the stair', r and r.get('n') == 3 and r.get('sealed') and r.get('wrongReset') and r.get('solved') and 'winch' in (r.get('lab') or ''), r)
    check('no page errors', not g.errs, g.errs[:3])
with game(new=False, painted=True, w=1280, h=720, save=json.dumps({"rescued": [1, 2, 3, 4], "unlockedSections": [1, 2, 3, 4], "gold": 10})) as g:
    g.wait(9000)
    r = g.js("""(async()=>{ var ws=game.scene.getScene('World'), P=ws.wd.props||[], ids={}, piers=[], far=0; (ws.wd.vplan&&ws.wd.vplan.walk||[]).forEach(function(c){ piers.push(c); }); P.forEach(function(p){ if(p.prop==='boat163'||p.prop==='ship163'){ var k=p.o.id; ids[k]=(ids[k]||0)+1; } });
      ws._h163=null; ZH163.place(ws); var Q=ws._h163||{s:{}}, k=Object.keys(Q.s); ws._forceNight=1; await new Promise(r=>setTimeout(r,6000)); var W=ws._w162;
      var jet=VR_EXTRA._fingers||0, Hh=VR_EXTRA._H; P.forEach(function(p){ if(p.prop!=='boat163'||!Hh)return; var bx=p.x+p.w/2-CENTER_X, by=p.y-CENTER_Y, d=Math.min.apply(null,Hh.pier1.cells.map(function(c){ return Math.hypot(c[0]-bx,c[1]-by); })); if(d>9)far++; }); return {stage:ws.wd.villageStage, jetty:jet, far:far, ids:ids, docks:k.filter(function(i){ return Q.s[i].dock; }).length, boats:k.filter(function(i){ return Q.s[i].boat; }).length, lant:!!(W&&W.lant&&W.lant.visible)}; })()""")
    check('the harbour at stage 5: the World-Tree longship at a berth, jetties grown off the pier, every ship beside a pier or jetty, the slipway\'s finished ship, the sail loft', r['stage'] == 5 and all(k in r['ids'] for k in ('bo2_worldtree', 'sl2_slip_4', 'hb2_loft')) and r['jetty'] >= 2 and r['far'] == 0, r)      # round 164: ships only at berths
    check('every harbour site has its dock and its realm\'s longboat (most of the sixteen)', r['docks'] >= 12 and r['boats'] >= 12, r)
    check('Watchman Corr carries his lantern at night', r['lant'], r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
