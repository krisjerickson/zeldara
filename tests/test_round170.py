"""Round 170 — the first ten minutes remade (the wolf after the swings, Oswin's three errands through the shop/armory, jeweler and tavern, the goal
card, Runa's stone woken by hand, your twin at the library, the moments of every place), gold by kind of site, Mira's workshop with Mira, the docks
over open water only — and the three layout proposals (A today, B the archetypes, C new) for the twenty realm sites, all connected.
    python3 tests/test_round170.py  (ZELDARA_ENGINE=4 for v4)"""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
ok_all = []
def check(name, cond, info=''):
    ok_all.append(bool(cond)); print(('PASS ' if cond else 'FAIL ') + name + ('  ' + str(info) if info else ''))
CLOSE = "var shut=function(){ for(var q=0;q<30&&ZDLG.cur;q++){ ZDLG.cur.close(); } };"
with game(new=False, painted=True, w=1280, h=720, save=json.dumps({"rescued": [1], "unlockedSections": [1], "gold": 10})) as g:
    g.wait(9000)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState; %s ZWALK.on=true; ZFWIN.on=true; ps.f170={}; ps.firstWin=undefined; ps.equip.shield=null; ps.inventory=(ps.inventory||[]).filter(function(i){ return i!=='wood_shield'; }); ps.oswin=0; ps.tq={camp:0,net:0};
      ps.walk='attack'; ZWALK._hits=3; ZWALK.tick(); shut(); var a={walk:ps.walk, fw:ps.firstWin, n:ps.f170.n};
      ps.firstWin=4; ZF170.tick(); var b={walk:ps.walk};
      ZWALK.unspawn(ws); ps.walk='guild'; ZOSW.talk(ws); shut(); try{ closeModal('quests'); }catch(e){} return new Promise(function(res){ setTimeout(function(){ try{ var ft=document.getElementById('fairy-talk'); if(ft)ft.style.display='none'; if(ws.sys.isPaused())ws.sys.resume(); }catch(e){} var due=ps.f170.goalDue; if(due&&!ps.f170.goal)ZF170.goal(ws); var hl=(typeof ZHELP!=='undefined'?ZHELP.L:[]).find(function(x){ return x.title==='Free the Gildenmark'; }), card=(due?'due · ':'')+(ps.f170.goal?'shown · ':'')+(hl?hl.text:'');
      var c={err:ps.f170.err, camp:ps.tq.camp, net:ps.tq.net, card:card.slice(0,160)};
      var R=ws._villageNPCs.find(function(n){ return n.id==='vf_elder'; }); ZWALK.runa(ws,R); shut(); var d={walk:ps.walk};
      ws.player.x=R.x+20; ws.player.y=R.y+10; var tabbed=ZF170.stoneTab(ws); shut(); d.tab=tabbed; d.after=ps.walk;
      res({a:a,b:b,c:c,d:d}); },900); }); })()""" % CLOSE)
    check('the third swing brings the wolf at once (walk "wolf", the pen); the wolf done, Oswin leads you to the guild', r['a']['walk'] == 'wolf' and r['a']['fw'] == 1 and r['b']['walk'] == 'follow', {'a': r['a'], 'b': r['b']})
    check('Oswin\'s first words give the three errands, and the first goal card names the four quarters', r['c']['err'] == 1 and r['c']['camp'] == 1 and r['c']['net'] == 1 and 'four quarters' in r['c']['card'], r['c'])
    check('Runa: after her words you wake the stone yourself (Tab beside her ends the walk)', r['d']['walk'] == 'stone' and r['d']['tab'] and r['d']['after'] == 'done', r['d'])
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, S=ps.f170; %s var out={};
      ps.inventory.push('iron_sword'); for(var q=0;q<20&&ZDLG.cur;q++)ZDLG.cur.close(); try{ var ft=document.getElementById('fairy-talk'); if(ft)ft.style.display='none'; if(ws.sys.isPaused())ws.sys.resume(); }catch(e){} ZF170.tick(); shut(); out.sw=S.sw; out.tgArm=(ZF170.target(ws)||{}).t;
      ZF170.enter(ws,{type:'armory'}); out.arm=S.arm;
      ZOSW.campDone(ws,{id:ps.tq.campId}); out.gem=S.gem; out.tgJew=(ZF170.target(ws)||{}).t; ZF170.enter(ws,{type:'jeweler'}); out.jew=S.jew; out.emerald=ps.inventory.indexOf('gem_emerald')>=0;
      ps.tq.net=2; ZOSW.nell(ws); out.cup=S.cup; out.tgTav=(ZF170.target(ws)||{}).t; ZF170.enter(ws,{type:'tavern'}); out.tav=S.tav; out.filled=ps.inventory.indexOf('cup_filled')>=0;
      shut(); try{ closeModal('quests'); }catch(e){} return new Promise(function(res){ setTimeout(function(){ shut(); out.busy=[ZF170.busy(ws), _anyModalOpen(), ZSQ.hold(ps), ZCUT.isOpen&&ZCUT.isOpen(), JSON.stringify(ps.sagaQ||[]).slice(0,80)]; ZF170.check(ws); out.twin=S.twin; out.tgLib=(ZF170.target(ws)||{}).t; res(out); },900); }); })()""" % CLOSE)
    check('the errands: the sword → Brask at the armory; the camp\'s gem → Iva (an emerald); Nell\'s net → Rolf\'s free cup; the arrow points at each in turn',
          r['sw'] and r['arm'] and r['jew'] and r['emerald'] and r['tav'] and r['filled'] and 'armory' in (r['tgArm'] or '') and 'jeweler' in (r['tgJew'] or '') and 'tavern' in (r['tgTav'] or ''), r)
    check('all three done: your twin waits at the library (the arrow says so)', r['twin'] == 1 and 'library' in (r['tgLib'] or ''), {k: r[k] for k in ('twin', 'tgLib')})
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, S=ps.f170; %s ws.player.x=CENTER_X*TILE; ws.player.y=CENTER_Y*TILE; var out={};
      S.twin=3; ps.gold=260; ps.ownedMounts=[]; ZF170.moments(ws); shut(); out.stab=S.stab;
      ps.relics=['silverwood']; ZF170.moments(ws); shut(); out.relic=S.relic;
      ps.completedQuests=['s1_dungeon']; ZF170.moments(ws); shut(); out.crypt=S.crypt;
      ps.ownedFamiliars=['fm_glodr']; ZF170.moments(ws); shut(); out.fairy=S.fairy;
      ps.completedQuests.push('s1_tower'); ZF170.moments(ws); shut(); out.hall=S.hall; out.tgBoard=(ZF170.target(ws)||{}).t;
      ps.creditsSeen=1; ps.spiritsFreed=[1,2,3]; ZF170.moments(ws); shut(); out.odin=S.odin; ps.creditsSeen=0;
      var sc={siteSection:2,maxFloors:3}; out.boss=ZECO.prize(sc,'boss',true); out.vault=ZECO.prize(sc,'vault',true); out.mage=ZECO.prize(sc,'mage',true);
      out.miraCastle=ZMIRA.open({castlesDone:['q1_b'],completedQuests:[]}); out.miraFreed=ZMIRA.open({castlesDone:[],completedQuests:['s2_tower']}); return out; })()""" % CLOSE)
    check('each place gets its moment: the stablehand at 200 g, the Relic Hall, the crypt after a guardian, a fairy with a familiar, Hallvard after tower 1 (the arrow to the board), Odin and Freya after the end',
          all(r[k] for k in ('stab', 'relic', 'crypt', 'fairy', 'hall', 'odin')) and 'fund' in (r['tgBoard'] or ''), r)
    check('gold by kind: a boss site pays half again a side site; a mage tower three quarters', abs(r['boss'] / max(1, r['vault']) - 1.5) < 0.08 and abs(r['mage'] / max(1, r['vault']) - 0.75) < 0.12, {k: r[k] for k in ('boss', 'vault', 'mage')})
    check('Mira\'s workshop opens with Mira freed (realm 2\'s tower), not with a castle', r['miraFreed'] and not r['miraCastle'], {k: r[k] for k in ('miraCastle', 'miraFreed')})
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'); ws._h163&&(ws._h163.t=-1e9); ZH163.place(ws); ws._r167d={}; ZR167.docks(ws); var M=ws._r167d, bad=[], n=0;
      Object.keys(M).forEach(function(k){ var A=M[k].at; if(!A)return; n++; var len=A[4];
        for(var q=0;q<=len;q++)for(var w=-1;w<=1;w++){ var x=Math.round(A[0]+A[2]*q+(A[3]?w:0)), y=Math.round(A[1]+A[3]*q+(A[2]?w:0)), t=ws.tiles[y]&&ws.tiles[y][x]; if(!(ZH163.water(ws,x,y)||t===T.BRIDGE)){ bad.push(k); return; } } });
      return {n:n, bad:bad.filter(function(v,i,a){ return a.indexOf(v)===i; })}; })()""")
    check('every harbour\'s long dock lies over open water along its whole width (none over an island)', r['n'] > 0 and not r['bad'], r)
    r = g.js("""(()=>{ var out={}, ids=Object.keys(ZS170.B).filter(function(k){ return !(typeof ZS175!=='undefined'&&ZS175.T[k]); });      /* round 175: the twenty realm sites (the other 33 are tested in test_round175) */ ['B','C'].forEach(function(p){ ids.forEach(function(id){ ZS170.force=p; ZSP._d={}; var D=ZSP.design(id,ZS170.NF[id]||3); ZS170.force=null; ZSP._d={};
        var bad=0, walk=[]; D.floors.forEach(function(F){ var B=ZSP.bfs(F,F.up), n=0, reach=0; for(var k=0;k<F.w*F.h;k++){ var v=F.g[k]; if(v===1||v===4||v===5){ n++; if(B[k]>=0)reach++; } } walk.push(n); var tgt=F.goal||F.down; if(!tgt||B[tgt[1]*F.w+tgt[0]]<0||reach<n*0.97)bad++; });
        out[p+':'+id]={bad:bad, walk:walk, kind:ZS170[p][id]}; }); }); return out; })()""")
    badk = [k for k, v in r.items() if v['bad']]
    check('the B and C proposals for all twenty realm sites: every floor joined, the way on reachable', len(r) == 40 and not badk, badk[:6])
    CAVE = {'sunken_courtyard', 'mushroom_forest', 'lake_ring', 'crystal_grotto', 'root_hollow', 'bone_pit', 'pillared_hall', 'lava_archipelago', 'boulder_field', 'spiral_chasm'}
    off = []
    for k, v in r.items():
        t = 7500 if k.split(':')[1] in CAVE else 3900; lo = 0.5 if v['kind'] in ('G', 'K', 'L', 'R') else 0.75
        if not all(lo * t <= w <= 1.3 * t for w in v['walk']): off.append((k, v['kind'], v['walk']))
    check('the proposals are the size asked (towers ≈ 3,900 walkable a floor, dungeons ≈ 7,500: the closed shapes within −25 % / +30 %, the open-air ones — chasm, sky towers, hub, roots — at least half)', not off, off[:5])
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(ok_all), len(ok_all)))
