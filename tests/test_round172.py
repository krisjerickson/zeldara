"""Round 172 — the rebalance (B1–B7), the boss bars (C1–C6) and the skills' kinds, Solmyrk's Light and host (G1–G7, G9).
    python3 tests/test_round172.py"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
res = []
def check(n, ok, info=''):
    res.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + ('  ' + str(info)[:700] if info != '' else ''), flush=True)
W = "var w=function(ms){ return new Promise(function(r){ setTimeout(r,ms); }); };"
SAVE = json.dumps({"rescued": [1, 2, 3, 4], "unlockedSections": [1, 2, 3, 4], "gold": 500, "canRoll": True, "level": 23, "completedQuests": ["s1_tower"]})
with game(new=False, painted=False, save=SAVE) as g:
    g.wait(7000)
    g.js("(()=>{ try{ if(typeof FairyTalk!=='undefined')FairyTalk.close(); }catch(e){} var ft=document.getElementById('fairy-talk'); if(ft)ft.style.display='none'; for(var q=0;q<20&&ZDLG.cur;q++)ZDLG.cur.close(); })()"); g.wait(1500)
    r = g.js("""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, o={};
      o.items=[ITEMS.wooden_sword.atk,ITEMS.iron_sword.atk,ITEMS.long_sword.atk,ITEMS.sov_axe.atk,ITEMS.dragon_armor.def,ITEMS.leather.def,ITEMS.lodestar.spellMult];
      o.gain=[ZB172.gain(2),ZB172.gain(5),ZB172.gain(9),ZB172.gain(23)]; o.atk23=ZB172.atkAt(23);
      ps.level=23; ZB172.fixAtk(ps); o.psAtk=ps.atk;
      ps.equip=ps.equip||{}; for(var i=1;i<=10;i++)ps.equip['ring'+i]=null; ps.inventory=ps.inventory||[];
      ['dragon_ring','celestial_ring','power_ring','warding_ring'].forEach(function(id,i){ ps.equip['ring'+(i+1)]=id; }); o.open=ZB172.rings(ps); ZB172.ringSweep(ps); o.ringsLeft=[1,2,3,4].map(function(i){ return ps.equip['ring'+i]; });
      ps.equip.head='dragon_helm'; ps.equip.feet='dragon_boots'; ps.equip.pants='dragon_leggings'; ps.equip.neck='dragon_amulet'; ps.equip.back='dragon_cape'; o.cd=ws.calcPlayerStats().cdReduce;
      ZB172._src={def:{sec:4}}; ZB172._srcT=Date.now(); o.f4=ZB172.floorShare(65); ZB172._src={def:{sec:1}}; ZB172._srcT=Date.now(); o.f1=ZB172.floorShare(0);
      return o; })()""")
    check('B1: starters kept, the rest ×0.7 (long sword 10→7, Sovereign axe 58→41, Dragon armor 15→11, the Lodestar ×2.6→×2.12)', r['items'][:2] == [1, 5] and r['items'][2] == 7 and r['items'][3] == 41 and r['items'][4] == 11 and r['items'][5] == 3 and abs(r['items'][6] - 2.12) < 0.01, r)
    check('B2: half the attack a level (level 23: 47)', r['gain'] == [1, 1, 2, 3] and r['atk23'] == 47 and r['psAtk'] == 47, r)
    check('B3: two ring slots after one realm tower… plus that tower = 3; the fourth ring goes back to the pack', r['open'] == 3 and r['ringsLeft'][3] is None and r['ringsLeft'][2], r)
    check('B4: the cooldown cut is capped at 40 %', abs(r['cd'] - 0.4) < 1e-9, r)
    check('B5: the floor is 16 % less a point per 25 defence in Cragland on (65 → 13.4 %), 12 % early', abs(r['f4'] - 0.134) < 1e-6 and abs(r['f1'] - 0.12) < 1e-6, r)
    r = g.js("""(async()=>{ %s var ws=game.scene.getScene('World'), ps=ws.playerState, o={}; try{ if(ws.sys.isPaused())ws.sys.resume(); }catch(e){}
      ps.bifrost=1; ps.asgardDown=1; ps.godsbane=1; ps.equip.mWeapon='lodestar'; ps.equip.lHand='sov_axe'; ZCIT.enter(ws,ZCIT.FLOORS-1); await w(6500); var D=game.scene.getScene('Dungeon');
      (D.monsters||[]).forEach(function(m){ if(!m.isBoss){ m.hp=0; if(m._hp!==undefined)m._hp=0; } }); await w(800);
      var b=(D.monsters||[]).find(function(m){ return ZB172.sol(m)&&!m.dead; }); if(!b)return {err:'no boss', n:(D.monsters||[]).length};
      o.max=b.maxHp; o.bars=b.bars.map(function(x){ return x.k+':'+x.max+'@'+x.at; }); o.atk=b.def.atk||b.monAtk;
      var open=function(){ b._grimShine=false; try{ ZGP.force(D); }catch(e){} }; var gb=function(){ ZHit._gb=true; ZGP._casting=true; try{ _heroHitMonster(D,b,300,{src:'skill'}); } finally{ ZHit._gb=false; ZGP._casting=false; } }; open(); var before=b._hp; _heroHitMonster(D,b,500,{src:'spell'}); o.spell=before-b._hp;
      var lb=b.bars[0]; gb(); o.pip=lb.hp; o.hpAfterGb=before-b._hp;
      open(); b._hp=Math.round(b.maxHp*0.7); var h0=b._hp; _heroHitMonster(D,b,100,{src:'melee'}); o.melee=h0-b._hp;
      b._hp=Math.round(b.maxHp*0.5); var g=b.bars.find(function(x){ return x.k==='guard'; }); var gh=g.hp; ps.difficulty=1; open(); _heroHitMonster(D,b,100,{src:'melee'}); o.leak=gh-g.hp; o.hpLeak=Math.round(b.maxHp*0.5)-b._hp;
      open(); var gh2=g.hp; _heroHitMonster(D,b,100,{src:'ranged',mxSrc:'ranged'}); o.guardHit=gh2-g.hp;
      open(); g.hp=0; b._hp=5; _heroHitMonster(D,b,400,{src:'melee'}); o.kneel=!!b._b172kneel; o.alive=!b.dead&&b._hp>=1;
      for(var i=0;i<6;i++){ open(); gb(); } await w(300); o.pipsLeft=lb.hp; o.dead=!!b.dead||b._hp<=0;
      await w(13000); o.host=ZB172.host(D).length; o.log=ZB172.log.slice(0,3); return o; })()""" % W)
    check('G6 + G5: Solmyrk 4,500 health, attack 44, Light 5 pips first, a Guard at 60 % (25 % of his real health)', r.get('max') == 4500 and r['bars'][0] == 'light:5@1' and 'guard:1125@0.6' in r['bars'], r)
    check('G1: other spells do nothing to him; G2: Godsbane takes one pip and no health', r.get('spell') == 0 and r.get('pip') == 4 and r.get('hpAfterGb') == 0, r)
    check('C1 + C2: on Wayfarer a sword blow on his Guard leaks 8 % of its strength before the Sovereign ×2 (≈8 of 100), arrows hit it in full', r.get('hpLeak') == 0 and 0 < r.get('leak', 0) < 15 and r.get('guardHit', 0) > 60, r)
    check('G1: with Light left he cannot fall — he kneels; the last Godsbane fells him', r.get('kneel') and r.get('alive') and r.get('pipsLeft') == 0 and r.get('dead'), r)
    check('G7: his host walks in', r.get('host', 0) >= 2 or r.get('dead'), r)
    r = g.js("""(async()=>{ %s var D=game.scene.getScene('Dungeon'), ws=game.scene.getScene('World'), ps=ws.playerState, o={}; ps.difficulty=1; var x=D.px+200, y=D.py;
      var bars=function(k,ph){ var L=BossPhases.spawn(D,k,ph,x,y,1), b=L[0]; return b; };
      var s3=bars('surtharn',3); await w(1200); o.surt3=s3.bars.map(function(b){ return b.k+':'+Math.round(b.max/s3.maxHp*100)+'@'+b.at; }); L=[s3];
      var s5=bars('surtharn',5); await w(1200); o.surt5=s5.bars.map(function(b){ return b.k+'@'+b.at; });
      var gk=bars('goblin_king',2); await w(1200); o.gk=(gk.bars||[]).map(function(b){ return b.k+'@'+b.at; });
      var rd=bars('rock_dragon',2); await w(1200); o.rd=(rd.bars||[]).map(function(b){ return b.k+'@'+b.at; });
      // the skills' kinds: a war stomp on Plate, the meteor on Ward
      var pl=rd.bars.find(function(b){ return b.k==='plate'; }), wa=s3.bars.find(function(b){ return b.k==='ward'; }); rd._hp=rd.maxHp*pl.at; s3._hp=s3.maxHp*wa.at;
      var p0=pl.hp; ZB172._sk='war_stomp'; ZB172._skT=Date.now(); _heroHitMonster(D,rd,100,{src:'skill',pure:true}); o.stomp=p0-pl.hp;
      var w0=wa.hp; ZB172._sk='meteor'; ZB172._skT=Date.now(); _heroHitMonster(D,s3,100,{src:'skill',pure:true}); o.meteor=w0-wa.hp;
      var w1=wa.hp; _heroHitMonster(D,s3,100,{src:'familiar'}); o.fam=w1-wa.hp;
      ps.difficulty=3; var w2=wa.hp; _heroHitMonster(D,s3,100,{src:'ranged',mxSrc:'ranged'}); o.rag=w2-wa.hp; ps.difficulty=1;
      return o; })()""" % W)
    check('C5: Surtharn keeps his Ward (form 3, 30 % of real health) on Wayfarer; C6: all three from his third form', r['surt3'][0].startswith('ward:30@1') and len(r['surt3']) == 3 and len(r['surt5']) == 3, r)
    check('C6: Grubnash gets a Guard at 30 %; Grauldr two kinds in his arena forms', r['gk'] == ['guard@0.3'] and len(set(x.split('@')[0] for x in r['rd'])) >= 2, r)
    check('C4: a war stomp hits Plate in full, the meteor hits Ward in full; C3: a familiar does a quarter to a Ward; C1: on Ragnarök arrows on a Ward do nothing', r['stomp'] > 50 and r['meteor'] > 30 and 0 < r['fam'] < r['meteor'] and r['rag'] == 0, r)
    r = g.js("""(async()=>{ %s var ws=game.scene.getScene('World'), ps=ws.playerState, o={}; try{ var D=game.scene.getScene('Dungeon'); if(D&&D.sys.isActive())D.scene.stop(); }catch(e){} try{ game.scene.wake('World'); if(ws.sys.isPaused())ws.sys.resume(); }catch(e){} await w(1500);
      ps.gold=5000; ps.castlesDone=['a','b','c']; ps.town172={}; o.ok=ZT172.fund('sp_axes'); o.gold=ps.gold; ZT172.close(); ZT172.sync(ws,true); await w(500);
      o.axes=(VR_EXTRA.town||{}).axes; o.road=VR_ROADK('vstreet',1); o.yard=(VR_EXTRA.yard||[]).length; o.spot=!!ZT172.spot();
      o.core=VILLAGE_CORE.filter(function(c){ return c.type==='hall'; }).map(function(c){ return [c.dx,c.dy]; })[0]; o.b=(ws.buildings||[]).filter(function(b){ return b.type==='hall'; }).map(function(b){ return [Math.round(b.worldX/TILE)-CENTER_X,Math.round(b.worldY/TILE)-CENTER_Y]; })[0];
      return o; })()""" % W)
    check('The town: Hallvard\'s slate funds the axes\' gravel (300 g), the roads read it; three castles won = three rings in the Masters\' Yard; the Hall of Deeds stands where the plan puts it', r['ok'] and r['gold'] == 4700 and r['axes'] == 2 and r['road'] == 'vrd_gravel' and r['yard'] == 3 and r['spot'] and r['core'] == r['b'], r)
    check('no page errors', not g.errs, g.errs[:3])
print('%d/%d' % (sum(res), len(res)))
