"""Round 159 — the dancer's painted frames, the title's six movements resting looking away, the aurora only in the water, the dungeon halfway
between dark and light, slower softer village lights, the review-only paintings not loaded, the size ledger.
    python3 tests/test_round159.py  (ZELDARA_ENGINE=4 for v4)"""
import sys, os, subprocess; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(painted=True, w=1280, h=720) as g:
    g.wait(5000); g.js("(()=>{ ZLOOK.watch=function(){}; return 1; })()")
    r = g.js("({t:ZQF157.EXPO.target, amb:ZFX156.AMB, hr:ZFX156.HERO.r, hi:ZFX156.HERO.i, skip:ZScn.SKIPPG.test('logo-0')&&!ZScn.SKIPPG.test('light157-0'), later:ZScn.LATER.test('spirit158-0')&&ZScn.LATER.test('light157-0'), flick:typeof ZL159.flick, aw:ZAW159.on, t159:ZT153.pose===ZT159.pose||(typeof ZT160!=='undefined'&&ZT153.pose===ZT160.pose)||(typeof ZT161!=='undefined'&&ZT153.pose===ZT161.pose)||(typeof ZT162!=='undefined'&&ZT153.pose===ZT162.pose)})")
    check('dungeons halfway (exposure 29, the dark 0.76, your light r 280 i 0.75); the logo takes never loaded, the picked lights and the dancer load later (r160); lights and title hooked', r['t'] == 29 and r['amb'] == 0.76 and r['hr'] == 280 and r['hi'] == 0.75 and r['skip'] and r['later'] and r['flick'] == 'function' and r['aw'] and r['t159'], r)
    # the title: the plan has six movements; the owl's are mostly its head; rest is d1 once d is in
    r = g.js("""(()=>{ var P=ZT159.plan(), c={}; ['hare','fox','owl'].forEach(function(k){ c[k]={}; P[k].forEach(function(e){ c[k][e.mv]=(c[k][e.mv]||0)+1; }); });
      var Q={im:{}}; ['d','a'].forEach(function(m){ Q.im['owl_'+m]={}; }); var M={def:true,c:true,cs:8,rest:'a1'}, q=ZT159.pose('owl',0.01,M,Q); return {c:c, n:{hare:P.hare.length,fox:P.fox.length,owl:P.owl.length}, rest:q.fr}; })()""")
    owlhead = sum(r['c']['owl'].get(m, 0) for m in 'def'); owlall = sum(r['c']['owl'].values())
    check('the title: six movements in the 60 s plan; the owl mostly its head and most often; rests looking away (d1)', len(set().union(*[set(v) for v in r['c'].values()])) == 6 and owlhead > owlall / 2 and r['n']['owl'] >= r['n']['hare'] and r['rest'] == 'd1', r)
    # the village lights: slower and softer
    r = g.js("""(()=>{ var o={_flicker:0.6,scaleX:1,scaleY:1,setScale:function(a,b){ this.scaleX=a; this.scaleY=b; },setAlpha:function(a){ this.alpha=a; }}, L={a:1}, mn=9, mx=0, flips=0, last=null;
      for(var i=0;i<600;i++){ ZL159.flick(o,L,7,i*0.016,0,false); mn=Math.min(mn,o.alpha); mx=Math.max(mx,o.alpha); if(last!==null&&Math.sign(o.alpha-last)!==Math.sign(last-(o._p||last)))flips++; o._p=last; last=o.alpha; }
      return {depth:Math.round((mx-mn)/mx*100), wide:o.scaleX, turns:flips}; })()""")
    check('a village light breathes slowly and gently (under 30 % deep, few turns in 10 s) and is drawn wider', r['depth'] < 30 and r['turns'] < 14 and abs(r['wide'] - 1.35) < 1e-6, r)
    if g.js("ZLOOK.v4()"):
        r = g.js("""(async()=>{ var ws=game.scene.getScene('World'); ws._forceNight=1; await new Promise(r=>setTimeout(r,4500)); var Q=ws._qf157||{}, A=ws._aw159;
          return {aur:(Q.aur||[]).some(function(a){ return a.visible; }), layer:!!A, vis:A&&A.im.visible, depth:A&&A.im.depth}; })()""")
        check('at night no aurora curtains in the sky; the water layer is there', r and not r['aur'] and r['layer'], r)
        r = g.js("""(async()=>{ var ws=game.scene.getScene('World'); ws._forceNight=undefined; var S=ws.wd.sites.find(function(s){ return s.id==='s1_dungeon'; }); ws.playerState.difficulty=0; ws._enterSite(S); await new Promise(r=>setTimeout(r,8000));
          var d=game.scene.getScene('Dungeon'), sp=d.children.list.filter(function(o){ return o._r158; }); return {n:sp.length, key:sp[0]&&sp[0].texture.key}; })()""")
        check('the Sunken Courtyard\'s dancer plays her painted spirit frames', r and r['n'] >= 1 and 'pz158_dancer' in str(r['key']), r)
    check('the paintings asked: 5 sheets, 44 pictures (r159)', g.js("ZSCN.SHEETS.filter(function(s){ return s.wave===159; }).length") == 5)
    check('no page errors', not g.errs, g.errs[:3])
out = subprocess.run([sys.executable, os.path.join(R, 'tools', 'size', 'size_budget.py'), '--json'], capture_output=True, text=True)
try:
    import json; J = json.loads(out.stdout); check('the size ledger: the whole game within the 1.5 GB budget', J['total_mb'] <= J['budget_mb'], round(J['total_mb']))
except Exception as e: check('the size ledger runs', False, e)
print('%d/%d' % (sum(ok_all), len(ok_all)))
