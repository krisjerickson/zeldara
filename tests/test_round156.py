"""Round 156 — the light plan (ZFX156: kinds, lights, wall faces, the light map, the hero's light) in a site, the title's 60 s timetable (three
movements, uneven times, the same every run), the feast hall's orb light and the village's night lights (Phaser 4 only, off in the game), the
outline not counting the room's darkness, room for 16 lights, the paintings asked.   python3 tests/test_round156.py  (ZELDARA_ENGINE=4 for v4)"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(painted=True, w=1280, h=720) as g:
    g.wait(4000)
    r = g.js("({fx:ZFX156.on, fh:ZFH156.on, v:ZV156.on, k:[ZFX156.kind('brazier'),ZFX156.kind('pz_rune_mage_hearthfire'),ZFX156.kind('dg_crystal'),ZFX156.kind('candelabra_tall'),ZFX156.kind('lava_pool'),ZFX156.kind('cw_torch')], ml:game.config.maxLights})")
    check('round 157: the light plan and the lighter feast hall on (Kris ✓), the village at night still a prototype; the kinds are right (a rune named after its site is still a rune); 16 lights', r['fx'] is True and r['fh'] is True and r['v'] is False and r['k'] == ['fire', 'rune', 'crystal', 'candle', 'lava', 'fire'] and r['ml'] == 16, r)
    r = g.js("""(()=>{ var P=ZT156.plan(), Q=JSON.stringify(P); ZT156._p=null; var same=JSON.stringify(ZT156.plan())===Q, out={same:same};
      ['hare','fox','owl'].forEach(function(k){ var E=P[k], gaps=[], mv={}, rep=0; E.forEach(function(e,i){ mv[e.mv]=1; if(i){ gaps.push(Math.round((e.t0-E[i-1].t0-E[i-1].d-E[i-1].hold)*10)/10); if(e.mv===E[i-1].mv)rep++; } if(e.t0+e.d+e.hold>60)rep+=100; });
        out[k]={n:E.length, moves:Object.keys(mv).sort().join(''), rep:rep, gmin:Math.min.apply(null,gaps), gmax:Math.max.apply(null,gaps)}; });
      out.burst=P.burst.length; out.leap=P.leap.length; out.birds=P.birds.length; out.dirs=P.birds.map(function(b){ return b.dir; }).join(',');
      out.loop=JSON.stringify(ZT156.pose('fox',7.25,{rest:'a8'}))===JSON.stringify(ZT156.pose('fox',67.25,{rest:'a8'})); return out; })()""")
    an = all(r[k]['moves'] == 'abc' and r[k]['rep'] == 0 and r[k]['n'] >= 5 and r[k]['gmin'] >= 3.4 for k in ('hare', 'fox', 'owl'))
    check('the title: one 60 s timetable, the same every run; each animal moves 5+ times in three movements, never the same twice running, 3.5 s+ apart; bursts, leaps and flocks at uneven times', r['same'] and r['loop'] and an and r['burst'] >= 4 and r['leap'] >= 3 and r['birds'] >= 3 and '-1' in r['dirs'], r)
    r = g.js("""(async()=>{ ZT153.on=true; ZT153.load(); for(var i=0;i<40;i++){ if(ZT153.idx&&ZT146.img&&ZT153._b5&&ZT153._b5.j&&ZT153._b5.nb)break; ZT146.load&&ZT146.load(); var c0=document.createElement('canvas'); c0.width=64; c0.height=40; try{ ZT153.draw(c0.getContext('2d'),64,40,1); }catch(e){} await new Promise(r=>setTimeout(r,300)); }
      var c=document.createElement('canvas'); c.width=640; c.height=400; var x=c.getContext('2d'), err=null; try{ [3.1,17.7,41.2,59.9].forEach(function(t){ ZT153.draw(x,640,400,t); }); }catch(e){ err=String(e); } ZT153.on=false; return {err:err, hooked:(ZT153.pose===ZT156.pose||(typeof ZT159!=='undefined'&&ZT153.pose===ZT159.pose))&&(ZT153.birds===ZT156.birds||(typeof ZT159!=='undefined'&&ZT153.birds===ZT159.birds))}; })()""")
    check('the title draws on the new timetable (four moments, no error)', not r['err'] and r['hooked'], r)
    v4 = g.js("ZFX156.v4()")
    if v4:
        r = g.js("""(async()=>{ var ws=game.scene.getScene('World'); ws.playerState.difficulty=0; var S=ws.wd.sites.find(function(s){ return s.id==='mage_hearthfire'; }); ws._enterSite(S); await new Promise(r=>setTimeout(r,6500));
          var d=game.scene.getScene('Dungeon'); ZFX156.on=true; await new Promise(r=>setTimeout(r,1500)); var F=d._fx156; if(!F)return null;
          var k={}; F.L.forEach(function(L){ k[L.kind]=(k[L.kind]||0)+1; });
          var out={L:F.L.length, kinds:k, faces:(F.faceTiles||[]).length, seg:(F.seg||[]).length, hero:!!F.hero, map:!!F.map, dark:(d.children.list.filter(function(o){ return o.texture&&/^dngdark/.test(o.texture.key)&&o.visible; }).length)};
          var hx=d.px, hy=d.py; await new Promise(r=>setTimeout(r,600)); out.follow=Math.hypot(F.hero.x-d.px,F.hero.y-(d.py-16))<2;
          ZFX156.on=false; ZFX156.clear(d); out.cleared=!d._fx156; return out; })()""")
        check('Phaser 4: a site lit by the plan — fire and rune sources, wall torches, wall faces, the light map in place of the darkness, your light following you, then cleared', r and r['L'] >= 10 and r['kinds'].get('fire', 0) >= 4 and r['kinds'].get('rune', 0) >= 1 and r['faces'] > 50 and r['seg'] > 100 and r['hero'] and r['map'] and r['dark'] == 0 and r['follow'] and r['cleared'], r)
        r = g.js("(()=>{ var d=game.scene.getScene('Dungeon'), dk=d.children.list.filter(function(o){ return o.texture&&/^dngdark/.test(o.texture.key); })[0]; if(!dk||!ZOL||!ZOL._front)return 'none'; var c=d.player||d.children.list[0]; var b={x:d.px-40,y:d.py-60,r:d.px+40,bt:d.py+10}; var f=ZOL._front(d,{depth:0},b); return f.indexOf(dk)<0; })()")
        check('Phaser 4: the room\'s darkness never counts as standing in front of you (no needless ring)', r is True or r == 'none', r)
    else:
        check('Phaser 3: the light plan does nothing', g.js("ZFX156.v4()") is False)
    check('the paintings asked for (3 sheets: the hare, fox and owl\'s third movement)', g.js("ZSCN.SHEETS.filter(function(s){ return s.wave===156; }).length") == 3)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
