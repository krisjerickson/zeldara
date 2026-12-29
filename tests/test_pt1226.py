"""Deep play-test run 5 (Dec 26) — the checks for tonight's fixes (src/js/27zzzzZZ-pt1226.js, 27zzw-fx156.js, 10k-boss-rig.js).
Run after node build.mjs:  python3 tests/test_pt1226.py"""
import os, sys, re
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from harness import game
ROOT = os.path.join(HERE, '..'); res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('  ✓ ' if ok else '  ✗ ') + n + (('  ' + str(info)[:240]) if info != '' else ''), flush=True)
src = lambda p: open(os.path.join(ROOT, 'src', 'js', p), encoding='utf-8').read()
check('the boss card says "Phase 1 of 2", not "Phase I of II" (R-271)', "'Phase '+ph+' of '+n" in src('10k-boss-rig.js') and "'Phase '+BossMoments.ROMAN[ph]" not in src('10k-boss-rig.js'))
check('the light map at 30 Hz in the source, ?lm30=0 for every frame (L-v17)', 'LM30' in src('27zzw-fx156.js') and 'lm30=0' in src('27zzw-fx156.js'))
with game(new=True, painted=True, w=1280, h=720) as g:
    g.wait(3500)
    check('the module is on', g.js("typeof ZPT1226!=='undefined'&&ZPT1226.on"))
    f = g.js("""(()=>{ var ws=game.scene.getScene('World'), wd=ws.wd, p=ws.player, T=TILE, at=function(dx,dy){ p.x=wd.spawnX+dx*T; p.y=wd.spawnY+dy*T; return Math.round(ZPT1226.floorAt(ws)*1000)/1000; };
        var b=ws.buildings.find(b=>b.type==='guild'); var r={green:at(0,2), edge:at(9,0), mid:at(11.5,0), far:at(20,0)}; p.x=b.worldX+b.w*16; p.y=b.worldY+(b.h+3)*32; r.guild=Math.round(ZPT1226.floorAt(ws)*1000)/1000; p.x=wd.spawnX; p.y=wd.spawnY; return r; })()""")
    check("the night veil's floor is 0.34 on the Green (Kris's yes, R-208)", f['green'] == 0.34 and f['edge'] == 0.34, f)
    check('… easing back to the village floor 0.28 by 14 tiles', f['far'] == 0.28 and 0.28 < f['mid'] < 0.34, f)
    check('… the guild (by the Green) between the two, never darker than the Green', 0.28 <= f['guild'] <= 0.34, f)
    # run 8: the queue starts only once the pages are decoded, which the cloud's software browser does slower some nights (L-R12) — wait up to 10 s and report the time
    import time as _t; t0 = _t.time()
    while True:
        g.wait(500)
        c = g.js("(()=>({left:(ZPT1226.critQ||[]).length, made:Object.keys(game.textures.list).filter(k=>/^zs_ed_(butterfly|fish|crow|gull|frog|dragonfly|firefly|crab|wisp|leaf)/.test(k)).length}))()")
        if c['left'] == 0 or _t.time() - t0 > 10: break
    c['sec'] = round(_t.time() - t0, 1)
    check('the critter textures are made ahead, one kind a frame (L-P3)', c['left'] == 0 and c['made'] >= 5, c)
    # floors: the wall-faces and light-map textures go when the floor goes (L-v21)
    g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.godMode=true; var site=ws.wd.sites.find(s=>s.type==='tower'&&s.section===2); var mf=site.floors||4;
        ws.scene.sleep('World'); ws.scene.launch('Dungeon',{site:site,floor:0,maxFloors:mf,worldScene:ws,theme:'tower'}); })()""")
    g.wait(9000)
    cnt = lambda: g.js("(()=>Object.keys(game.textures.list).filter(k=>/^fx156_(faces|map)_/.test(k)).length)()")
    n0 = cnt(); seen = [n0]
    for i in range(3):
        g.js("(()=>{ var d=game.scene.getScene('Dungeon'); var fs=d._initData.floorStates||{}; d.scene.restart(Object.assign({},d._initData,{floor:(d.floor+1)%Math.max(2,d.maxFloors-1),floorStates:fs,arriveAt:null})); })()")
        g.wait(7000); seen.append(cnt())
    check('the lit floors keep only their own two textures as you take the stairs', max(seen) <= 2 and n0 >= 1, seen)
    errs = [e for e in g.errs if 'favicon' not in e and 'GL Driver' not in e]
    check('no page errors', not errs, errs[:3])
print('%d passed, %d failed' % (sum(res), len(res) - sum(res)))
sys.exit(0 if all(res) else 1)
