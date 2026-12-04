"""Round 153 — the title take 3 (falls and lava only, the fish), the Keeper holding the floor's key, a wrong step waking foes, the library's back
door and the Glory room with its tapestry.   python3 tests/test_round153.py"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
with game(painted=True, w=1280, h=720) as g:
    g.wait(4000)
    r = g.js("""(async()=>{ ZT153.load(); for(var i=0;i<30;i++){ if(ZT153.idx&&ZT146.img)break; ZT146.load&&ZT146.load(); await new Promise(r=>setTimeout(r,300)); } var c=document.createElement('canvas'); c.width=640; c.height=400; var err=null; try{ ZT153.draw(c.getContext('2d'),640,400,1.5); }catch(e){ err=String(e); } return {idx:!!ZT153.idx, n:ZT153.idx&&ZT153.idx.boxes.length, on:ZT153.on, tl:ZTL150.on, err:err}; })()""")
    check('the title take 3: the falls and lava strips load and draw; held for Kris (take 2 retired)', r['idx'] and r['n'] > 10 and r['on'] is False and r['tl'] is False and not r['err'], r)
    r = g.js("""(async()=>{ var ws=game.scene.getScene('World'); ws.playerState.difficulty=2; var S=ws.wd.sites.find(function(s){ return s.id==='s1_tower'; }); ws._enterSite(S); await new Promise(function(r){ setTimeout(r,6000); });
      var d=game.scene.getScene('Dungeon'), a=d._k153; return {kept:!!a, kind:a&&a._k153, hp:a&&a.maxHp, label:!!(a&&a._k153t), guards:(d.monsters||[]).filter(function(m){ return m._k153guard; }).length}; })()""")
    check('a Keeper holds the floor\'s key, with its guards and its name', r['kept'] and r['kind'] in ('sitekey', 'cab') and r['label'] and r['guards'] >= 2, r)
    r = g.js("""(()=>{ var d=game.scene.getScene('Dungeon'), a=d._k153; if(!a)return null; var O=a._k153O; var before=O?!!O.on:null; var st=ZS147G.st(d); var locked=null;
      if(a._k153==='cab'){ var C=d._pzO.find(function(o){ return o.o.t==='cab'; }); var s0=st.skey; ZS147G.use(d,C); locked=!st.skey; }
      a.hp=0; a.dead=true; ZK153.tick(d); return {kind:a._k153, heldBefore:before, after:O?!O.on:null, locked:locked, akey:!!st._k153akey}; })()""")
    check('the key is out of reach while the Keeper stands, and drops when it falls', r and ((r['kind'] == 'sitekey' and r['heldBefore'] and r['after']) or (r['kind'] == 'cab' and r['locked'] and r['akey'])), r)
    r = g.js("""(()=>{ var d=game.scene.getScene('Dungeon'); d.monsters.forEach(function(m){ if(m._m)m._m.aggro=false; }); ZK153.wake(d); return d.monsters.filter(function(m){ return m._m&&m._m.aggro; }).length; })()""")
    check('a wrong step wakes two foes at Shieldbearer', r == 2, r)
    g.js("(()=>{ var d=game.scene.getScene('Dungeon'); d._exitToWorld(null); return 1; })()"); g.wait(3000)
    r = g.js("""(async()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.glory={s1_tower:[1,3]}; ps.gloryShown=0; var B=ws.wd.buildings.find(function(b){ return b.type==='library'; }); ws.scene.launch('Building',{building:B,worldScene:ws}); ws.scene.sleep('World'); await new Promise(r=>setTimeout(r,2500));
      var b=game.scene.getScene('Building'), res={libdoor:!!b._gr153}; b._exitBuilding(); await new Promise(r=>setTimeout(r,1500));
      var H=ZHALL155.hall(ws); res.hall=!!H; ws._enterBuilding(H); for(var q=0;q<12;q++){ await new Promise(r=>setTimeout(r,500)); try{ ZDLG._q=[]; ZDLG.open=false; var zr=document.getElementById('zdlg'); if(zr)zr.style.display='none'; }catch(e){} }      /* the twin's words are dialogs: close them as a player would */
      var gr=game.scene.getScene('GloryRoom'); res.room=game.scene.isActive('GloryRoom'); res.shown=ps.gloryShown; res.kids=gr.children.list.length; ZGR153.view(ws); res.view=!!document.getElementById('gr153v'); var v=document.getElementById('gr153v'); if(v)v.remove(); return res; })()""")
    check('round 155: no door in the library any more; the Hall of Deeds opens onto the Glory room, the twin speaks once, the tapestry shows whole', (not r['libdoor']) and r['hall'] and r['room'] and r['shown'] == 1 and r['view'] and r['kids'] > 20, r)
    r = g.js("""(async()=>{ var gr=game.scene.getScene('GloryRoom'); gr.by=ZGR153.H*0.95; for(var q=0;q<6;q++){ await new Promise(r=>setTimeout(r,500)); try{ ZDLG._q=[]; ZDLG.open=false; var zr=document.getElementById('zdlg'); if(zr)zr.style.display='none'; }catch(e){} } return {world:game.scene.isActive('World'), gr:game.scene.isActive('GloryRoom')}; })()""")
    check('walking out of the Glory room brings you back out into the village', r['world'] and not r['gr'], r)
    r = g.js("""(async()=>{ var gr=game.scene.getScene('GloryRoom'); if(game.scene.isActive('Building'))game.scene.stop('Building'); var ws=game.scene.getScene('World'); if(!game.scene.isActive('World'))game.scene.wake('World'); await new Promise(r=>setTimeout(r,800));
      ZFIRE153.opt='C'; ZFEAST.enter(ws,'World'); await new Promise(r=>setTimeout(r,4000)); var fh=game.scene.getScene('FeastHall'); ZFIRE153.ambient(); var am=document.getElementById('ambient-layer');
      return {zoom:fh.cameras.main.zoom, leaves:am?am.style.display:'none', nm:ZGR153.nm({type:'harbor',castle:'q1_b',section:1,isle:'b'})}; })()""")
    check('the feast hall: zoomed out to 1.2, the outdoor leaf layer hidden indoors; island castles named on the tapestry', r['zoom'] == 1.2 and r['leaves'] == 'none' and r['nm'] == 'Thornwood Keep', r)
    check('the paintings asked for (5 sheets)', g.js("ZSCN.SHEETS.filter(function(s){ return s.wave===153; }).length") == 5)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
