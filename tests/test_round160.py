"""Round 160 — the village at night (lights barely breathing on game time, the Green's tree and runes glowing, lanterns by doors and posts,
the lighthouse and river lights), the title (the new bird flock, the drifting fog, leaves, the still mountains, the in-between pose ready),
the 2.5 GB size budget, the benchmark naming its build.      python3 tests/test_round160.py  (ZELDARA_ENGINE=4 for v4)"""
import sys, os, subprocess, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(painted=True, w=1280, h=720) as g:
    g.wait(5000); g.js("(()=>{ ZLOOK.watch=function(){}; return 1; })()")
    r = g.js("({d:ZL159.DEPTH, hooked:(ZT153.birds===ZT160.birds||(typeof ZT162!=='undefined'&&ZT153.birds===ZT162.birds))&&(ZT153.pose===ZT160.pose||(typeof ZT161!=='undefined'&&ZT153.pose===ZT161.pose)||(typeof ZT162!=='undefined'&&ZT153.pose===ZT162.pose)), later:ZScn.LATER.test('light157-0')&&ZScn.LATER.test('light159-0')&&!ZScn.SKIPPG.test('light157-0'), sheets:ZSCN.SHEETS.filter(function(s){ return s.wave===160; }).length})")
    check('lights breathe 5 %; the title on its round-160 birds and pose; the picked lights load; 6 sheets asked', r['d'] in (0.05, 0.03, 0.04) and r['hooked'] and r['later'] and r['sheets'] == 6, r)
    r = g.js("""(()=>{ var c=document.createElement('canvas'); c.width=640; c.height=427; var x=c.getContext('2d'), err=null; ZT153.on=true; try{ [2,11,23,47].forEach(function(t){ ZT153.draw(x,640,427,t); ZT160.fog(x,0,0,0.4167,t); ZT160.leaves(x,0,0,0.4167,t); }); }catch(e){ err=String(e); } ZT153.on=false; return {err:err, fog:!!ZT160._fog}; })()""")
    check('the title draws with the fog, the leaves and the birds (no error)', not r['err'] and r['fog'], r)
    if g.js("ZLOOK.v4()"):
        r = g.js("""(async()=>{ var ws=game.scene.getScene('World'); ws.player.x=ws.wd.spawnX; ws.player.y=ws.wd.spawnY+200; ws._forceNight=1; await new Promise(r=>setTimeout(r,6000)); var Q=ws._v160||{}, L=ws._lh160||{};
          return {green:!!(Q.green&&Q.green.visible), depth:Q.green&&Q.green.depth, lamps:(Q.lamps||[]).length, lit:(Q.lamps||[]).filter(function(im){ return im._v160g&&im._v160g.visible; }).length, tower:!!L.tower, posts:(L.posts||[]).filter(Boolean).length}; })()""")
        check('at night: the Green glows (under the walkers), lanterns placed and lit near you, the lighthouse and river posts placed', r and r['green'] and r['depth'] < 0 and r['lamps'] >= 20 and r['lit'] >= 3 and r['tower'] and r['posts'] >= 3, r)
    check('no page errors', not g.errs, g.errs[:3])
out = subprocess.run([sys.executable, os.path.join(R, 'tools', 'size', 'size_budget.py'), '--json'], capture_output=True, text=True)
try: J = json.loads(out.stdout); check('the size ledger: budget 2.5 GB, the game within it', J['budget_mb'] == 2500 and J['total_mb'] <= 2500, round(J['total_mb']))
except Exception as e: check('the size ledger runs', False, e)
check('the benchmark names its build', 'Build: round 160+' in open(os.path.join(R, 'src', 'js', '27zzy-light157.js'), encoding='utf-8').read())
print('%d/%d' % (sum(ok_all), len(ok_all)))
