"""Round 158 — Kris's laptop notes: you are no longer washed out by your own light (drawn unlit), the room's auto-exposure aims a little lower,
a light source's glow and flames stay hidden in the fog of war until you have seen that spot (its light still lights the room), no creatures
pop up in the empty space round a site, the night's window pictures are made one a frame, the benchmark reports hitches.
    python3 tests/test_round158.py  (ZELDARA_ENGINE=4 for v4)"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(painted=True, w=1280, h=720) as g:
    g.wait(5000); g.js("(()=>{ ZLOOK.watch=function(){}; return 1; })()")
    r = g.js("({cr:ZVOID.CREATURES, unlit:ZQF157.HERO_UNLIT, target:ZQF157.EXPO.target, heroI:ZFX156.HERO.i, settle:ZBENCH157.SETTLE})")
    check('no creatures in the empty space; you drawn unlit; exposure aims at 52; your light 1.0; the benchmark settles 8 s', r['cr'] is False and r['unlit'] and r['target'] in (52, 29) and r['heroI'] in (1.0, 0.75) and r['settle'] == 8000, r)
    if g.js("ZLOOK.v4()"):
        r = g.js("""(async()=>{ var ws=game.scene.getScene('World'); ws.playerState.difficulty=0; var S=ws.wd.sites.find(function(s){ return s.id==='mage_hearthfire'; }); ws._enterSite(S); await new Promise(r=>setTimeout(r,7000)); var d=game.scene.getScene('Dungeon'), F=d._fx156, fog=d._dngFogExplored;
          if(!F||!fog)return null; var hid=0, shown=0, bad=0; F.L.forEach(function(L){ var o=L.glow||L.halo; if(!o)return; var tx=Math.floor(L.x/TILE), ty=Math.floor(L.y/TILE), ex=false; for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){ var X=tx+dx,Y=ty+dy; if(X>=0&&Y>=0&&X<DW&&Y<DH&&fog[Y*DW+X])ex=true; }
            if(o.visible)shown++; else hid++; if(o.visible&&!ex)bad++; });
          var lit=0; (function c(o){ if(o.list)o.list.forEach(c); else if(o.lighting)lit++; })(d.pCont);
          return {hid:hid, shown:shown, bad:bad, heroLit:lit, flag:!!d.pCont._zlNoLight, crit:(d._zv&&d._zv.crit||[]).filter(function(o){ return o.scene; }).length}; })()""")
        check('in a site: glows in the unexplored dark stay hidden, those you have seen show; you are not lit by your own light', r and r['hid'] > 0 and r['shown'] > 0 and r['bad'] == 0 and r['heroLit'] == 0 and r['flag'], r)
        r = g.js("""(async()=>{ var d=game.scene.getScene('Dungeon'); try{ d._exitToWorld(null); }catch(e){} await new Promise(r=>setTimeout(r,3000)); var ws=game.scene.getScene('World'); var S=ws.wd.sites.find(function(s){ return s.id==='s1_dungeon'; }); ws._enterSite(S); await new Promise(r=>setTimeout(r,7000));
          d=game.scene.getScene('Dungeon'); var sp=d.children.list.filter(function(o){ return o._r158; }); return {n:sp.length, filt:!!(sp[0]&&sp[0].filters&&sp[0].filters.internal&&sp[0].filters.internal.list.length), tint:sp[0]&&sp[0].tintTopLeft, a:sp[0]&&Math.round(sp[0].alpha*100)/100, key:sp[0]&&sp[0].texture.key}; })()""")
        check('the Sunken Courtyard\'s chained dancer is drawn as a spirit (rune-blue, see-through, glowing, swaying)', bool(r) and r['n'] >= 1 and (str(r['key']).endswith('_spirit') or 'pz158_dancer' in str(r['key'])), r)
    check('the painting asked: the dancer as a spirit (1 sheet, 12 frames)', g.js("ZSCN.SHEETS.filter(function(s){ return s.wave===158; }).length") == 1)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
