"""Round 169 — the other fifteen realm sites on bigger floors; "Next tip" on the loading screens; the end over Mirror Lake (the tattoo under
the water, the sunken spires, no aurora in the water); no camp on a realm crossing.
    python3 tests/test_round169.py  (ZELDARA_ENGINE=4 for v4)"""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(new=False, painted=True, w=1280, h=720, save=json.dumps({"rescued": [1, 2, 3], "unlockedSections": [1, 2, 3, 4], "gold": 10})) as g:
    g.wait(9000)
    r = g.js("""(()=>{ if(typeof ZS170!=="undefined"){ ZS170.force="A"; ZSP._d={}; }      /* round 171: Kris's picks replace some of these layouts; this checks the round-169 floors themselves */ var out={}; [2,3,4].forEach(function(q){ _rosterSitesFor(q).forEach(function(S){ if(S.mage)return; var n=S.floors, w=[]; for(var f=0;f<n;f++){ var F=_buildSiteFloor(_siteFloorSpec(S,f,n)), c=0; for(var i=0;i<F.w*F.h;i++)if(!F.solid[i])c++; w.push(c); } out[S.id]={type:S.type,walk:w,big:!!(ZSP.T[S.design]&&ZSP.T[S.design]._r169)}; }); }); return {sites:out, done:ZS169.done.length}; })()""")
    S = r['sites']; boss = {k: v for k, v in S.items() if k.endswith('_tower') or k.endswith('_dungeon')}
    check('the fifteen other realm sites are on bigger floors (boss towers ≥ 2,300 walkable a floor, boss dungeons ≥ 4,500)', r['done'] == 15 and all(v['big'] for v in S.values()) and all(min(v['walk']) >= (2300 if v['type'] == 'tower' else 4500) for v in boss.values()), {k: v['walk'] for k, v in boss.items()})
    r = g.js("""(async()=>{ var d=document.createElement('div'); d.className='zl-tip'; d.innerHTML='<b>ᛉ Tip</b> first tip'; document.body.appendChild(d); await new Promise(r=>setTimeout(r,900)); var b=d.querySelector('.zl-next'), t0=d.querySelector('span')&&d.querySelector('span').textContent; if(b)b.click(); var t1=d.querySelector('span')&&d.querySelector('span').textContent; d.remove(); return {btn:!!b, t0:t0, t1:t1}; })()""")
    check('every loading screen tip line has a "Next tip" button that shows another tip', r['btn'] and r['t0'] != r['t1'], r)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), G=ws.wd.gates||[], C=ws._camps||[], near=0; C.forEach(function(c){ G.forEach(function(g){ if(Math.hypot(c.tx-g.x,c.ty-g.y)<9)near++; }); }); return {aurora:(typeof ZAW159!=='undefined'?ZAW159.on:false)||ZQF157.part.aurora, camps:C.length, onCrossing:near, under:ZR167.UNDER.keep}; })()""")
    check('no aurora in the water; no camp on a realm crossing; the tattoo under the water at a third', not r['aurora'] and r['onCrossing'] == 0 and r['camps'] > 100 and r['under'] < 0.5, r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
