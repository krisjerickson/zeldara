"""Round 162 — the breathing lights halfway, the Green weighed against its painting, the lanterns by district, Watchman Corr on his round,
the title ready for its Gemini clips (each animal's clips played from the rest and back), the logo breathing, the blank buttons wired.
    python3 tests/test_round162.py  (ZELDARA_ENGINE=4 for v4)"""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(painted=True, w=1280, h=720) as g:
    g.wait(5000); g.js("(()=>{ ZLOOK.watch=function(){}; return 1; })()")
    r = g.js("({d:ZL159.DEPTH, pose:ZT153.pose===ZT162.pose, birds:ZT153.birds===ZT162.birds, w161:ZW161.on, plan:VR_EXTRA.r162, k1:ZT162.logoK(1.25), sheets:ZSCN.SHEETS.filter(function(s){ return s.wave===162; }).length})")
    check('lights halfway (4 %); the title on round 162 (clips, birds); the spirit watchman retired; the plan\'s door lanterns off; the logo breathes; 7 sheets asked', r['d'] == 0.04 and r['pose'] and r['birds'] and r['w161'] is False and r['plan'] and abs(r['k1'] - 1.008) < 1e-6 and r['sheets'] == 7, r)
    r = g.js("""(()=>{ var Q={im:{}}, M={def:true,g:true,vids:{look:48,ears:40}}; ['g','d'].forEach(function(m){ Q.im['fox_'+m]={}; }); Q.im.fox_p={}; Q.im.fox_q={};
      var P=ZT162.plan('fox',[{L:'p',n:48,m:'ears'},{L:'q',n:40,m:'look'}]), seen={}, jumps=0, prev=null; for(var t=0;t<60;t+=1/24){ var p=ZT162.pose('fox',t,M,Q); seen[p.fr[0]]=1; if(p.fr2)seen[p.fr2[0]]=1;
        var rest=p.fr[0]==='g'||p.fr==='p1'; var f=rest?0:+p.fr.slice(1); if(prev!==null&&Math.abs(f-prev)>2&&!rest&&prev!==0)jumps++; prev=f; }      /* round 163: the rest is the clips' own first frame (p1) */ return {n:P.length, seen:Object.keys(seen).sort().join(''), jumps:jumps}; })()""")
    check('the fox plays its clips frame by frame from its rest and back (no jumps)', r['n'] >= 4 and 'p' in r['seen'] and 'q' in r['seen'] and r['jumps'] == 0, r)
    if g.js("ZLOOK.v4()"):
        r = g.js("""(async()=>{ var ws=game.scene.getScene('World'); ws.player.x=ws.wd.spawnX; ws.player.y=ws.wd.spawnY+200; ws._forceNight=1; await new Promise(r=>setTimeout(r,7000)); for(var k=0;k<15&&!(ws._v160&&ws._v160.placed);k++)await new Promise(r=>setTimeout(r,1000)); var Q=ws._v160||{}, W=ws._w162;
          var D={}; (Q.lamps||[]).forEach(function(im){ D[im._d162]=(D[im._d162]||0)+1; });
          var mk=(Q.lamps||[]).filter(function(im){ return im._d162==='market'&&im._v160==='post'; }).every(function(im){ return /lt7_lamps_[13]/.test(im.texture.key); }), hm=(Q.lamps||[]).filter(function(im){ return im._d162==='homes'&&im._v160==='post'; }).every(function(im){ return /lt7_lamps_6/.test(im.texture.key); });
          var x0=W&&W.im?W.im.x:0; await new Promise(r=>setTimeout(r,3000)); var doors=(Q.lamps||[]).filter(function(im){ return im._v160==='door'; }).length, nb=ZD162.buildings(ws).length; return {doors:doors, nb:nb, D:D, mk:mk, hm:hm, watch:!!(W&&W.im&&W.im.visible), who:W&&W.im&&W.im._ch&&W.im._ch.id, moved:W&&W.im?Math.round(Math.abs(W.im.x-x0)+0):0, route:W?W.R.cells.length:0}; })()""")
        check('at night: lanterns by district (iron in the market, ivy wood among the homes, wood and stone round the Green); a lantern at (nearly) every door; Watchman Corr walks his round', r and r['mk'] and r['hm'] and r['doors'] >= r['nb'] - 1 and r['D'].get('market', 0) >= 5 and r['D'].get('civic', 0) >= 5 and r['watch'] and r['who'] == 'vf_guard' and r['route'] > 50, r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
