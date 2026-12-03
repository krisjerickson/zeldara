"""Round 152 — the title's live effects and steady animals, the sprint by kind, the wardens rolled per floor, gold cut where it piles up and no
purses in a site cleared twice, the site screen (Tab) with a visit's difficulty and glory at it, the r151 paintings in.   python3 tests/test_round152.py"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(painted=True, w=1280, h=720) as g:
    g.wait(4000)
    r = g.js("""(async()=>{ ZTL150.load(); ZT151.load(); for(var i=0;i<40;i++){ if(ZTL150.base&&ZT151.ok&&ZScn.has('tl_fox_i1'))break; await new Promise(r=>setTimeout(r,300)); } var c=document.createElement('canvas'); c.width=640; c.height=400; var x=c.getContext('2d'), err=null;
      try{ ZTL150.draw(x,640,400); ZTL150.draw(x,640,400); }catch(e){ err=String(e); } var fx=ZTL150.ANIM.fox, k0=ZTL150_BOX.fox[3]/ZTL150.H('tl_fox_i1');
      return {ok:ZT151.ok, layers:!!ZT151.L, falls:ZT151.L?ZT151.L.falls.length:0, err:err, k:+k0.toFixed(3), on:ZTL150.on}; })()""")
    check('the title: masks in, live layers built (water, reflection, aurora, 10 falls), the animals at one scale, still held for Kris', r['ok'] and r['layers'] and r['falls'] == 10 and not r['err'] and r['k'] > 0 and r['on'] is False, r)
    r = g.js("({bat:ZR151.prof({R:{spec:{plan:'bat'}}}), caster:ZR151.prof({R:{spec:{plan:'caster'}}}), quad:ZR151.prof({R:{spec:{plan:'quad'}}})})")
    check('the sprint by kind: bats never winded, casters long winded, beasts run long', r['bat']['wind'] == 0 and r['caster']['wind'] > 2 and r['quad']['st'][1] > r['bat']['st'][1], r)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, g0=ps.gold; var a=ZECO.gold(ps,100,'mon',ws), fake={sys:{settings:{key:'Dungeon'}},_site:{id:'x1',boss:false},worldScene:ws,_initData:{}}; var b=ZECO.gold(ps,100,'mon',fake);
      ps.siteClears={x1:2}; var f2={sys:{settings:{key:'Dungeon'}},_site:{id:'x1'},worldScene:ws,_initData:{}}; var c=ZECO.gold(ps,100,'chest',f2); ps.siteClears={}; ps.gold=g0; return {world:a, side:b, spent:c}; })()""")
    check('gold: world purses half, side-site purses 55 %, nothing from a site cleared twice', 45 <= r['world'] <= 55 and 50 <= r['side'] <= 60 and r['spent'] == 0, r)
    r = g.js("""(async()=>{ var ws=game.scene.getScene('World'), S=ws.wd.sites.find(function(s){ return s.id==='s1_tower'; }); ZSS152._tabAt=Date.now(); ws._enterSite(S); await new Promise(r=>setTimeout(r,400)); var o=document.getElementById('zss152'); var res={open:!!o, opts:o?o.querySelectorAll('.zss-o').length:0, img:!!(o&&o.querySelector('.zss-l img')), back:!!(o&&/gs_back|url\\(/.test(o.querySelector('.zss-p').getAttribute('style')||''))};
      ZSS152.sel(3); ZSS152.go(); await new Promise(r=>setTimeout(r,5000)); res.inside=game.scene.isActive('Dungeon'); res.lv=ZDiff.lv(); res.visit=ws.playerState._visitDiff; return res; })()""")
    check('the site screen: Tab at a site opens it (its map picture, the backdrop, four difficulties); Enter goes in at the one chosen', r['open'] and r['opts'] == 4 and r['img'] and r['back'] and r['inside'] and r['lv'] == 3, r)
    r = g.js("""(()=>{ var d=game.scene.getScene('Dungeon'), ps=d.worldScene.playerState; ps.glory={}; d.isLastFloor=true; try{ d._onBossDefeated({x:d.px,y:d.py,def:{name:'t'},isBoss:true}); }catch(e){} return {g:(ps.glory||{})[d._site.id], clears:(ps.siteClears||{})[d._site.id]}; })()""")
    check('a clear on that visit records glory at Ragnarök and counts the clear', r['g'] and 3 in r['g'] and (r['clears'] or 0) >= 1, r)
    g.js("(()=>{ var d=game.scene.getScene('Dungeon'); d._exitToWorld(null); return 1; })()"); g.wait(3000)
    check('back in the world the visit\'s difficulty ends', g.js("(()=>{ var ps=game.scene.getScene('World').playerState; return ps._visitDiff===undefined&&ZDiff.lv()===ps.difficulty; })()") or g.js("ZDiff.lv()") == 1)
    r = g.js("({sheets:ZSCN.SHEETS.filter(function(s){ return s.wave===151; }).length, marks:['glory_a1','glory_a4','glory_b1','glory_c4','pz_rwinch','pz_mirror_lit','pz_grune_6','dp_skyshaft','tl_birds2_1'].every(function(i){ return ZScn.has(i); })})")
    check('the r151 paintings are in', r['marks'], r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
