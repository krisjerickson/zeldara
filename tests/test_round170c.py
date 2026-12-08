"""Round 170c — the forges (the door wants the lattice and the tray; no way out after the forge-master until the Heartglass) and the fairies' stepping trials made forgiving.
Round 170b, in its own file: no leaving Muspelheim after Surtharn until the Lodestar is made (Kris); the stair to the throne sealed without the staff and the four
Heartglasses; a save already stranded goes straight back to a quiet throne and its hearth.
    python3 tests/test_round170c.py"""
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
    g.wait(3000)
    g.js("(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; ps.godMode=true; ps.ownedFamiliars=['fam_grass','fam_water','fam_earth','fam_fire']; ps.familiar='fam_grass'; })()")
    # 5 · the forges: the door wants the lattice and the tray; after the forge-master, no way out until the Heartglass
    r = g.js("""(async()=>{ %s var ws=game.scene.getScene('World'), ps=ws.playerState; ps.unlockedSections=[1,2,3,4]; ps.completedQuests=['s1_dungeon','s1_tower']; var site=ws.wd.sites.find(function(s){ return s.type==='volcano_mini'&&ZFORGE.F[s.id]&&ZFORGE.F[s.id].q===1; })||{type:'volcano_mini',id:'volcano_n'};
      ws._enterSite(site); await w(900); var o={shut:!game.scene.isActive('Dungeon')}; var hl=(ZHELP.L||[]).find(function(x){ return /Ember Forge/.test(x.title||''); }); o.card=hl?hl.text:'';
      ps.inventory.push('soulglass_lattice_1','hearth_tray_1'); ZFORGE.enter(ws,'volcano_n',ZFORGE.FLOORS?ZFORGE.FLOORS-1:2); await w(6000); var D=game.scene.getScene('Dungeon'); o.inForge=!!(D&&D._forge);
      if(D){ D._bossDefeated=true; o.pre=[D._playerDead,ps.hp,D.floor,ZM170.forgeKit(ps,1),(ps.inventory||[]).indexOf('heartglass_1')]; D._exitToWorld(null); await w(800); o.st=[D.sys.settings.status, game.scene.getScene('World').sys.settings.status]; o.held=!game.scene.isActive('World')&&!game.scene.isSleeping('Dungeon')&&D.sys.settings.status>=3&&D.sys.settings.status<=6; ps.inventory.push('heartglass_1'); ps.inventory=ps.inventory.filter(function(i){ return i!=='soulglass_lattice_1'&&i!=='hearth_tray_1'; }); D._exitToWorld(null); await w(1500); o.out=!game.scene.isSleeping('World')&&!(D.sys.settings.status>=3&&D.sys.settings.status<=6); }
      return o; })()""" % W)
    check('a forge\'s door wants its lattice and hearth tray (its card says where each comes from); once the forge-master falls, no way out until the Heartglass', r['shut'] and 'Sólveig' in r['card'] and 'Mira' in r['card'] and r['inForge'] and r.get('held') and r.get('out'), {k: r.get(k) for k in ('shut', 'inForge', 'held', 'out', 'pre', 'st')} | {'card': r['card'][:200]})
    check('no page errors (the forge)', not g.errs, g.errs[:3])
with game(new=True) as g:
    g.wait(800)
    g.ws("(()=>{ ps.godMode=false; ps.maxHp=300; ps.hp=300; ps.ownedFamiliars=['fam_grass','fam_water','fam_earth','fam_fire']; ps.familiar='fam_grass'; })()")
    # 6 · the stepping trials: corners and seams are safe, a wrong stone needs a moment or its middle
    tp = g.js("(()=>{ var out={}; [1,2,3,4].forEach(function(q){ for(var i=0;i<5;i++){ var t=_trialPlanOf(q,i).theme; if(!out[t])out[t]=[q,i]; } }); return out; })()")
    q, i = tp['collapse_path']
    g.wait(2500); ok0 = g.js("(()=>{ try{ if(game.scene.isPaused('World'))game.scene.resume('World'); var z=document.getElementById('zfocus'); if(z)z.click(); }catch(e){} return sbTrial(%d,%d); })()" % (q, i))
    for _ in range(60):
        g.wait(400)
        if g.js("!!(game.scene.getScene('Dungeon')&&game.scene.getScene('Dungeon')._tr&&game.scene.getScene('Dungeon')._tr.W&&game.scene.isActive('Dungeon'))"): break
    g.wait(800)
    print('trial:', ok0, g.js("(()=>{ var S=game.scene.getScene('Dungeon'); return S&&S._tr?[S._tr.theme, Object.keys(S._tr).slice(0,12).join(',')]:[!!S, game.scene.isActive('World')]; })()"))
    r = g.js("""(async()=>{ %s var S=game.scene.getScene('Dungeon'), T=S._tr, W=T.W, C=TR_THEME.collapse_path, tk=function(n,dt){ for(var k=0;k<n;k++)C.tick(S,T,dt); }, at=function(x,y){ S.px=x; S.py=y; S.pCont.setPosition(x,y); }, st=function(r,c){ return T.stones.find(function(s){ return s.r===r&&s.c===c; }); };
      S._trialOver=false; var c0=W.path[0], wc=c0>0?c0-1:c0+1, A=st(0,c0), B=st(0,wc); var o={lives0:T.lives, status:S.sys.settings.status};
      at((A.x+B.x)/2,(A.y+B.y)/2); tk(2,0.05); at(A.x,A.y); tk(2,0.05); o.seam=T.lives; o.row=T.row;
      var c1=W.path[1], N=st(1,c1), cx=(c1===c0)?A.x:(A.x+N.x)/2; at(cx,(A.y+N.y)/2); tk(2,0.05); at(N.x,N.y); tk(2,0.05); o.diag=T.lives; o.row2=T.row;
      var wrong=T.stones.find(function(s){ return s.r===2&&s.c!==W.path[2]; }); at(wrong.x,wrong.y); tk(1,0.05); o.deep=T.lives; return o; })()""" % W)
    check('the collapsing path: crossing the seam to a wrong stone, and the corner to the next row, cost nothing; stepping into a wrong stone still drops you', r['seam'] == r['lives0'] and r['diag'] == r['lives0'] and r['row2'] >= 1 and r['deep'] == r['lives0'] - 1, r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(res), len(res)))
