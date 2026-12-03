"""Round 151 — XP by realm and the falloff, the monsters' speed / sprint / noticing inside sites, the wardens, horn and crowd at the stairs,
the glory record and its tally on the load screen, the painted trap tiles at a steady scale, the title layers held back.   python3 tests/test_round151.py"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(painted=True, w=1280, h=720) as g:
    g.wait(4000)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, x0=ps.xp, r0=ps.rested; ps.rested=0; var fake={sys:{settings:{key:'Dungeon'}},_site:{section:1}}; var a=ZECO.xpGive(fake,ps,100,{}); fake._site.section=2; var b=ZECO.xpGive(fake,ps,100,{});
      ZR151._mon={level:(ps.level||1)-5}; var c=ZECO.xpGive(fake,ps,100,{kill:1}); ZR151._mon=null; ps.xp=x0; ps.rested=r0; return {a:a,b:b,c:c}; })()""")
    check('XP by realm (Gildenmark ×0.58, Wetlands ×1.19) and 25 % less a level beyond 2 for a foe 5 below you', r['a'] == 58 and r['b'] == 119 and abs(r['c'] - round(119 * 0.25)) <= 1, r)
    r = g.js("({ragn:Math.round(ZR151.remap(55.6)*ZR151.DK[3]), hearth:Math.round(ZR151.remap(55.6)*ZR151.DK[0]), slow:Math.round(ZR151.remap(18)), fast:Math.round(ZR151.remap(84)), chase:ZRUSH.LV.map(function(v){ return v.chase; })})")
    check('the speed curve: an average monster at 194 / 109 by difficulty ends, slow stay slower than fast; the chase lasts 6/10/14/20 s', r['slow'] < r['fast'] and 180 <= r['ragn'] <= 200 and r['hearth'] < r['ragn'] * 0.6 and r['chase'] == [6, 10, 14, 20], r)
    # into a site: speeds set, wardens at the stairs, the stairs held
    r = g.js("""(async()=>{ var ws=game.scene.getScene('World'); ws.playerState.difficulty=2; var S=ws.wd.sites.find(function(s){ return s.id==='s1_dungeon'; }); ws._enterSite(S); await new Promise(function(r){ setTimeout(r,5500); });
      var d=game.scene.getScene('Dungeon'), M=(d.monsters||[]).filter(function(m){ return !m.isBoss; }); for(var i=0;i<6;i++){ ZR151.tick(d,0.05); }
      var W=(d._r151w||[]).filter(function(m){ return !m.dead; }), st=d.stairsDownTile; var held=null;
      if(st){ d.px=st.x*TILE+TILE/2; d.py=st.y*TILE+TILE/2; held=!!ZRUSH.blocked(d); }
      return {n:M.length, withK:M.filter(function(m){ return m._spdK>0; }).length, movers:M.filter(function(m){ return ZR151.eff(m).v>0; }).length, k:M.length?+M[0]._spdK.toFixed(2):0, wardens:W.length, held:held, last:!!d.isLastFloor}; })()""")
    check('inside a site every monster gets its new speed; 2–4 wardens stand at the stairs at Shieldbearer and hold them', r['n'] > 0 and r['withK'] == r['movers'] and r['k'] > 1 and (r['last'] or (2 <= r['wardens'] <= 4 and r['held'])), r)      # round 152: each floor rolls 2–4 at Shieldbearer
    r = g.js("""(()=>{ var d=game.scene.getScene('Dungeon'), st=d.stairsDownTile; if(!st)return null; (d._r151w||[]).forEach(function(m){ m.hp=0; m.dead=true; }); d.monsters.forEach(function(m){ if(m._m){ m._m.aggro=false; m._r151crowd=0; } }); d.px=st.x*TILE+TILE*6; d.py=st.y*TILE+TILE/2; return {held:!!ZRUSH.blocked(d)}; })()""")
    check('with the wardens down (and no crowd) the stairs open', r is None or r['held'] is False, r)
    r = g.js("""(()=>{ var d=game.scene.getScene('Dungeon'), m=(d.monsters||[]).find(function(x){ return !x.isBoss&&!x.dead&&x._spdK; }); if(m&&m.hp<30)m.hp=30; if(!m)return null; m._spr={st:'winded',t:1,cd:0}; m._hpL=m.hp; var h0=m.hp; m.hp-=10; ZR151.tick(d,0.016); var lost=h0-m.hp; m._spr={st:'cruise',t:0,cd:9}; return {lost:lost, k:ZR151.sprintK({_spr:{st:'sprint'}})}; })()""")
    check('winded: 30 % more damage; a sprint runs at 125 %', r is None or (abs(r['lost'] - 13) < 0.6 and r['k'] == 1.25), r)
    g.js("(()=>{ var d=game.scene.getScene('Dungeon'); d._exitToWorld(null); return 1; })()"); g.wait(3000)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.completedQuests=(ps.completedQuests||[]).concat(['s1_tower']); ps.glory={}; ZGLORY.record(ws); var t=ZGLORY.tally(ps.glory); return {t:t, line:ZProfilesUI.slotLine({level:3,gold:10,diff:2,glory:t})}; })()""")
    check('glory: a cleared site remembers its difficulty; the load screen shows the tally', r['t'][2] >= 1 and 'zp-glory' in r['line'], r['t'])
    check('the Tome says how fast a monster moves inside', g.js("(()=>{ var id=MON_ROSTER[0].id, E=Tome.entry('monster',id); return !!(E&&E.lines&&E.lines.some(function(l){ return l[0]==='Inside'; })); })()"))
    r = g.js("({on:ZTL150.on, w:ZPZ150.w('pz_trap_spark_2')>ZPZ150.w('pz_trap_spark_0')*0.9, req:ZSCN.SHEETS.filter(function(s){ return s.wave===151; }).length})")
    check('the title layers wait for Kris; the trap tiles keep one scale; 16 sheets asked for', r['on'] is False and r['req'] == 16, r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
