"""Round 170b — no leaving Muspelheim after Surtharn until the Lodestar is made (Kris); the stair to the throne sealed without the staff and the four
Heartglasses; a save already stranded goes straight back to a quiet throne and its hearth.
    python3 tests/test_round170b.py"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('  ' + str(info)[:600] if info != '' else ''), flush=True)
W = "var w=function(ms){ return new Promise(function(r){ setTimeout(r,ms); }); };"
SETUP = """var ws=game.scene.getScene('World'), ps=ws.playerState; ps.godMode=true; ps.soulGems={1:1,2:1,3:1,4:1};
  ps.completedQuests=['s1_dungeon','s2_dungeon','s3_dungeon','s4_dungeon','s1_tower','s2_tower','s3_tower','s4_tower']; ps.rescued=[1,2,3,4]; ps.unlockedSections=[1,2,3,4];
  ['volcano_key_n','volcano_key_e','volcano_key_s','volcano_key_w'].forEach(function(k){ if(ps.inventory.indexOf(k)<0)ps.inventory.push(k); }); var KIT=['sov_staff','heartglass_1','heartglass_2','heartglass_3','heartglass_4'];"""
with game(new=True, painted=False) as g:
    g.wait(4000)
    # 1 · the stair to the throne is sealed without the staff and the four Heartglasses
    r = g.js("""(async()=>{ %s %s ZMUSP.enter(ws,3); await w(5500); var D=game.scene.getScene('Dungeon'); D._muspGuard=false; var s=D.interactables.find(function(i){ return i.type==='stairs_down'; }); D.px=s.x; D.py=s.y; D._interact(); await w(1500);
      var o={sealed:game.scene.getScene('Dungeon').floor===3}; KIT.forEach(function(k){ ps.inventory.push(k); }); D=game.scene.getScene('Dungeon'); D._muspGuard=false; (D.monsters||[]).forEach(function(m){ m.dead=true; m.hp=0; try{ if(m.cont)m.cont.destroy(); }catch(e){} }); s=D.interactables.find(function(i){ return i.type==='stairs_down'; }); D.px=s.x; D.py=s.y; D._interact(); for(var k=0;k<30;k++){ await w(500); var D3=game.scene.getScene('Dungeon'); if(D3&&D3.floor===4&&D3._bossGroup&&D3._bossGroup.length)break; }
      o.opened=game.scene.getScene('Dungeon').floor===4; return o; })()""" % (W, SETUP))
    check("the stair to Surtharn's throne stays sealed without the staff and the four Heartglasses, and opens with them", r['sealed'] and r['opened'], r)
    # 2 · Surtharn beaten: no way out until the Lodestar; then the mountain falls
    r = g.js("""(async()=>{ %s var ws=game.scene.getScene('World'), ps=ws.playerState, D=game.scene.getScene('Dungeon'), o={};
      for(var k=0;k<6;k++){ var b=D._bossGroup[0]; if(!b)break; b.hp=0; D._monsterDied(b); await w(2400); } o.def=!!D._bossDefeated; o.flag=ps.surtBeat;
      D._exitToWorld(null); await w(800); o.held1=game.scene.isActive('Dungeon')&&!game.scene.isActive('World');
      try{ window._dngExit(); }catch(e){} await w(800); o.held2=game.scene.isActive('Dungeon')&&!game.scene.isActive('World');
      var H=D._muspHearth; D.px=H.x; D.py=H.y; D._interact(); o.lode=ps.inventory.indexOf('lodestar')>=0; await w(6000); var D2=game.scene.getScene('Dungeon'); o.escape=!!(D2&&D2._escRun)||!!ps.muspEsc; return o; })()""" % W)
    check('Surtharn beaten: the way out is shut (the Leave button and leaving the floor do nothing) until the Lodestar is made; then the escape begins', r['def'] and r['flag'] and r['held1'] and r['held2'] and r['lode'] and r['escape'], r)
with game(new=True, painted=False) as g:
    g.wait(4000)
    # 3 · a save stranded before this round: back through the gate to a quiet throne
    r = g.js("""(async()=>{ %s %s ps.completedQuests.push('muspelheim','volcano_lord'); KIT.forEach(function(k){ ps.inventory.push(k); }); _wgApplyGates(ws.wd,ps); await w(1500);
      var site=ws.wd.sites.find(function(s){ return s.type==='volcano_main'; }); ws._enterSite(site); await w(6500); var D=game.scene.getScene('Dungeon'), o={floor:D&&D.floor, quiet:!!(D&&D._bossDefeated), alive:D?D.monsters.filter(function(m){ return !m.dead&&/surtharn/i.test((m.def&&m.def.name)||''); }).length:-1, hearth:!!(D&&D._muspHearth), heldF:ZM170.held(ps), kit:ZM170.kit(ps), musp:!!(D&&D._musp), esc:ps.muspEsc, sunk:ps.muspSunk, dead:D&&D._playerDead, hp:ps.hp, dz:typeof ZDeath!=='undefined'&&ZDeath.busy, res:D&&D._m170resume};
      if(!D||!D._muspHearth)return o; D._exitToWorld(null); await w(800); o.held=!game.scene.isActive('World')&&D.sys.settings.status>=5&&D.sys.settings.status<=6; var H=D._muspHearth; D.px=H.x; D.py=H.y; D._interact(); o.lode=ps.inventory.indexOf('lodestar')>=0; return o; })()""" % (W, SETUP))
    check('a save stranded with Surtharn beaten and no Lodestar: the gate leads straight to the quiet throne, the hearth makes the Lodestar', r['floor'] == 4 and r['quiet'] and r['alive'] == 0 and r['hearth'] and r['held'] and r['lode'], {k: r.get(k) for k in ('floor','quiet','alive','hearth','held','lode','res')})
    # 4 · the gate: shut without the Heartglasses and the staff, Hjalti says what is missing and where it comes from; open with them
    r = g.js("""(async()=>{ %s var ws=game.scene.getScene('World'), ps=ws.playerState; await w(4000);      /* the Lodestar made in the last check starts the escape: let it start, then end it */ try{ game.scene.stop('Dungeon'); }catch(e){} if(!game.scene.isActive('World')){ game.scene.wake('World'); } await w(1500);
      ps.completedQuests=ps.completedQuests.filter(function(q){ return q!=='muspelheim'&&q!=='volcano_lord'; }); ps.surtBeat=0; ps.muspEsc=0; ps.muspSunk=0; ps.inventory=ps.inventory.filter(function(i){ return !/^(lodestar|sov_staff|heartglass_)/.test(i); }); ps.inventory.push('heartglass_1','soulglass_2','soulglass_2');
      var site=ws.wd.sites.find(function(s){ return s.type==='volcano_main'; }); ws._enterSite(site); await w(800); var D0=game.scene.getScene('Dungeon'), o={shut:!(D0&&D0.sys.settings.status>=3&&D0.sys.settings.status<=6), who:ZDLG.cur?'dlg':'', list:ZM170.list(ps)};
      for(var q=0;q<12;q++){ if(ZDLG.cur)ZDLG.cur.close(); await w(150); } var hl=(ZHELP.L||[]).find(function(x){ return x.title==='What the great hearth needs'; }); o.card=hl?hl.text:'';
      ps.inventory.push('sov_staff','heartglass_2','heartglass_3','heartglass_4'); ws._enterSite(site); var D=null; for(var k=0;k<24;k++){ await w(500); D=game.scene.getScene('Dungeon'); if(D&&D._musp&&D.floor===0&&D.sys.settings.status>=5)break; } o.inside=!!(D&&D._musp&&D.floor===0&&D.sys.settings.status>=5&&D.sys.settings.status<=6&&!D._m170resume); return o; })()""" % W)
    check('the gate stays shut without the Heartglasses and the staff; Hjalti lists what is missing and where each comes from; with them it opens', r['shut'] and r['list']['miss'] == 4 and 'Sólveig' in r['card'] and 'Mira' in r['card'] and 'apothecary' in r['card'] and '✓' in r['card'] and r['inside'], {k: r[k] for k in ('shut', 'inside')} | {'miss': r['list']['miss'], 'card': r['card'][:300]})
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(res), len(res)))
