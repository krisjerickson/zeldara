"""Round 145 (Kris: "play through the entire game many multiple times and at all the different difficulty levels … make suggestions per difficulty
level"). A playthrough model run INSIDE the game, on the game's own numbers: every foe's stats (MX.stats, MDEFS, BOSS_PHASES), the four
difficulty tables (ZDIFF), the hit formulas (ZHit.pct, ZDiff.hit), the weapons, armour, potions and prices (ITEMS), the level curve (_xpNeed,
the level-up gains, the realm caps), the swing times (ZHit.swing), spells and mana (SPELL_DATA, ZMREGEN). What it cannot read — how well a
person plays — is three skill profiles (novice, average, expert), stated below. Each (difficulty × profile) plays the saga realm by realm,
400 times with dice: every site's packs, every realm boss, Muspelheim's forge-masters and Solmyrk, buying the realm's gear and potions with the
gold it earns.      python tests/sim_playthrough.py      → tests/out/sim.json (and a summary)"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import game
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SIM = r"""(()=>{
  var out={assume:{}, runs:{}, data:{}};
  var PROF={novice:{hit:0.62,avoidMon:0.35,avoidBoss:0.30,potAt:0.40,elem:0.15,spells:0.0,block:0.10},
            average:{hit:0.76,avoidMon:0.55,avoidBoss:0.50,potAt:0.35,elem:0.40,spells:0.35,block:0.30},
            expert:{hit:0.90,avoidMon:0.75,avoidBoss:0.72,potAt:0.30,elem:0.75,spells:0.6,block:0.55}};
  out.assume.profiles=PROF;
  var V=__VARIANT__; var CAP=V?[5,11,17,23,23,23]:[5,10,15,20,20,20], QN=['Gildenmark','Fernheim','Cragland','Cinderheim','Muspelheim','Asgard'];
  // ── the hero at each level (start 30 health, 3 attack; the game's level-up gains) ──
  var hero=function(L){ var hp=30, atk=3; for(var l=2;l<=L;l++){ hp+=5+Math.floor((l-1)/2); atk+=1+Math.floor((l-1)/4); } return {hp:hp,atk:atk}; };
  // ── the realm's gear: the best sword and armour a player can buy or find by then (secReq ≤ realm), and the average one ──
  var gear=function(q){ var sw=[], ar={}; Object.keys(ITEMS).forEach(function(k){ var I=ITEMS[k]; if(!I||k.indexOf('~')>=0||I.trophy)return; var r=I.secReq||1; if(r>Math.min(4,q))return;
      if(!(I.buy>0))return; if(I.slot==='lHand'&&I.atk)sw.push({k:k,atk:I.atk,buy:I.buy||0}); if(['body','shield','head','feet','pants','gauntlets'].indexOf(I.slot)>=0&&I.def){ (ar[I.slot]=ar[I.slot]||[]).push({k:k,def:I.def,buy:I.buy||0}); } });
    sw.sort(function(a,b){ return a.atk-b.atk; }); var pick=function(L,f){ if(!L||!L.length)return null; L=L.slice().sort(function(a,b){ return (a.atk||a.def)-(b.atk||b.def); }); return L[Math.min(L.length-1,Math.floor(L.length*f))]; };
    var best={atk:(pick(sw,0.95)||{atk:0}).atk,def:0,cost:0}, avg={atk:(pick(sw,0.6)||{atk:0}).atk,def:0,cost:(pick(sw,0.6)||{buy:0}).buy};
    Object.keys(ar).forEach(function(s){ var b=pick(ar[s],0.95), a=pick(ar[s],0.6); best.def+=b?b.def:0; avg.def+=a?a.def:0; avg.cost+=a?a.buy:0; }); return {best:best,avg:avg}; };
  // ── the foes of each realm (the main roster; dungeons hit a little harder) ──
  var foes=function(q){ var L=[]; Object.keys(MON_BY_ID).forEach(function(id){ var Rr=MON_BY_ID[id]; if(!Rr||Rr.q!==q||!Rr.spec)return; try{ var s=MX.stats(Rr,q); L.push({id:id,lv:s.lv,hp:s.hp,atk:s.atk,def:s.def,g:(s.gMin+s.gMax)/2,xp:s.xp}); }catch(e){} }); return L; };
  var bossesOf=function(q){ return Object.keys(MDEFS).filter(function(k){ var B=MDEFS[k]; return B&&B.boss&&B.sec===q&&B.hp; }).map(function(k){ var B=MDEFS[k], P=typeof BOSS_PHASES!=='undefined'&&BOSS_PHASES[k], mult=1; if(P&&P.phases)mult=P.phases.reduce(function(s,p){ return s+(p&&p.hp||1); },0)||1; return {id:k,name:B.name,hp:B.hp*mult,atk:B.atk,def:B.def||0,lv:B.lvMin||0,g:((B.gMin||0)+(B.gMax||0))/2}; }); };
  var swingT=0.45; try{ swingT=ZHit.swing().t||0.45; }catch(e){}
  out.assume.swingT=swingT; out.assume.monAtkEvery=2.2; out.assume.bossAtkEvery='1.5 × the difficulty\'s "every"';
  var pot=ITEMS.potion||{heal:25,buy:25}, eli=ITEMS.elixir||{heal:60,buy:60};
  var rnd=function(){ return Math.random(); };
  // one fight: hero vs a foe (or a pack of n at once); returns {t, taken, died, pots}
  var fight=function(H,F,n,boss,P,D,st){ var hp=st.hp, t=0, taken=0, pots=0, elem=rnd()<P.elem?D.el.weak:1, dmg=Math.max(1,ZHit.pct(H.atk,F.def)*elem*(1+((V&&P.spells>0?P.spells+0.15:P.spells)>rnd()?0.25:0)));
      var foesHp=[]; for(var i=0;i<n;i++)foesHp.push(F.hp); var every=boss?1.5*D.every:2.2, nextHit=[]; for(var j=0;j<n;j++)nextHit.push(every*(0.5+rnd()));
      var avoid=boss?Math.min(0.92,P.avoidBoss*Math.sqrt(D.tele)):P.avoidMon, alive=n, atkT=0;
      while(alive>0&&t<600){ t+=0.1; atkT-=0.1; if(atkT<=0){ atkT=swingT; var k=foesHp.findIndex(function(h){ return h>0; }); if(rnd()<P.hit){ foesHp[k]-=dmg; if(foesHp[k]<=0)alive--; } }
        for(var q2=0;q2<n;q2++){ if(foesHp[q2]<=0)continue; nextHit[q2]-=0.1; if(nextHit[q2]<=0){ nextHit[q2]=every*(0.85+rnd()*0.3); if(rnd()>avoid){ var heavy=boss?(rnd()<0.3?1.6:1):1, d=ZDiff.hit(F.atk*heavy,H.def,H.max,boss?heavy:0); if(rnd()<P.block)d*=0.35; hp-=d; taken+=d; } } }
        if(hp<H.max*P.potAt&&st.pots>0){ st.pots--; pots++; hp=Math.min(H.max,hp+(H.max>150&&st.eli>0?(st.eli--,V?Math.max(eli.heal,H.max*0.6):eli.heal):(V?Math.max(pot.heal,H.max*0.3):pot.heal))); }
        if(hp<=0)return {t:t,taken:taken,died:true,pots:pots}; }
      st.hp=hp; return {t:t,taken:taken,died:false,pots:pots}; };
  /* round 149 (BOSS149=1): the proposed harder bosses — guarded 25 % outside the open windows (open 25 % of the fight: damage ×0.4375 on average),
     and per difficulty: boss health / boss damage — Hearthside unchanged */
  var B149=__B149__; if(B149){ var K149={hearthside:[1,1],wayfarer:[1.0,1.0],shieldbearer:[1.0,1.1],ragnarok:[1.0,1.25]}; }
  if(V){ ZDIFF=ZDIFF.map(function(d){ d=Object.assign({},d); if(d.id==='hearthside')d.monDmg=0.65; if(d.id==='shieldbearer')d.bossHp=1.3; if(d.id==='ragnarok'){ d.count=1.35; } return d; }); }
  var DL=ZDIFF.map(function(d,i){ return i; });
  DL.forEach(function(di){ var D=ZDIFF[di]; out.runs[D.id]={};
    Object.keys(PROF).forEach(function(pn){ var P=PROF[pn], res=[];
      for(var q=1;q<=6;q++){ var rq=Math.min(4,q), L=CAP[q-1], h=hero(L), g=gear(rq), G=pn==='expert'?g.best:g.avg, H={atk:h.atk+G.atk,def:G.def,max:h.hp};
        var F=foes(rq), B=q<=4?bossesOf(q):[], sites=0, deaths=0, bossDeaths=0, timeSite=0, gold=0, potsUsed=0, tries=0, ttk=[], bTime=[], bTaken=[], lvGap=0;
        if(q===5)B=Object.keys(MDEFS).filter(function(k){ return MDEFS[k].boss&&/forge|master|surth/.test(k); }).map(function(k){ var M=MDEFS[k]; return {id:k,hp:M.hp*1.2,atk:M.atk,def:M.def||0,lv:M.lvMin||0,g:0}; }).slice(0,5);
        if(q===6)B=MDEFS.grimnir?[{id:'grimnir',hp:MDEFS.grimnir.hp*3.35,atk:MDEFS.grimnir.atk,def:MDEFS.grimnir.def,lv:MDEFS.grimnir.lvMin,g:0}]:[];
        F.forEach(function(f){ lvGap+=f.lv-L; }); lvGap=F.length?lvGap/F.length:0;
        var N=q<=4?120:60;
        for(var run=0;run<N;run++){
          // a site: 3 floors × 6 packs (pack size 1–4 × the difficulty's count), the potions bought with the realm's gold
          var st={hp:H.max,pots:5+(pn==='novice'?3:0),eli:rq>=3?2:0}, siteT=0, died=false;
          for(var p=0;p<18&&!died&&F.length;p++){ var f=F[Math.floor(rnd()*F.length)], n=Math.max(1,Math.round((1+rnd()*2.5)*D.count)), ff={hp:f.hp*D.monHp,atk:f.atk*D.monDmg,def:f.def};
            var r=fight(H,ff,n,false,P,D,st); siteT+=r.t; potsUsed+=r.pots; gold+=f.g*n*(D.reward||1); if(r.died){ died=true; deaths++; } if(st.hp<H.max)st.hp=Math.min(H.max,st.hp+H.max*0.08); }
          timeSite+=siteT; sites++;
          // the bosses of the realm
          B.forEach(function(b){ var st2={hp:H.max,pots:4,eli:rq>=3?2:0}, kk=B149&&D.id!=='hearthside'?K149[D.id]:[1,1], gk=B149&&D.id!=='hearthside'?1/0.4375:1, bb={hp:b.hp*D.bossHp*kk[0]*gk,atk:b.atk*D.bossDmg*kk[1],def:b.def}; var r=fight(H,bb,1,true,P,D,st2); tries++; bTime.push(r.t); bTaken.push(r.taken/H.max); if(r.died)bossDeaths++; potsUsed+=r.pots; });
        }
        var avg=function(a){ return a.length?a.reduce(function(s,x){ return s+x; },0)/a.length:0; };
        res.push({realm:QN[q-1],level:L,heroHp:H.max,heroAtk:H.atk,heroDef:H.def,foeLvGap:+lvGap.toFixed(1),siteDeathRate:+(deaths/sites).toFixed(3),siteMinutes:+(timeSite/sites/60).toFixed(1),
          bossDeathRate:tries?+(bossDeaths/tries).toFixed(3):null,bossSeconds:+avg(bTime).toFixed(0),bossDamageTakenInHealthBars:+avg(bTaken).toFixed(2),potionsPerSite:+(potsUsed/sites).toFixed(1),goldPerSite:Math.round(gold/sites),gearCost:g.avg.cost}); }
      out.runs[D.id][pn]=res; }); });
  // data worth stating
  out.data.levelCaps=CAP; out.data.potion=pot; out.data.elixir=eli; out.data.diff=ZDIFF.map(function(d){ return {id:d.id,monHp:d.monHp,monDmg:d.monDmg,count:d.count,bossHp:d.bossHp,bossDmg:d.bossDmg,tele:d.tele,every:d.every,bossHit:d.bossHit,reward:d.reward}; });
  out.data.foeLevels=[1,2,3,4].map(function(q){ var L=foes(q); return {q:q,min:Math.min.apply(null,L.map(function(f){ return f.lv; })),max:Math.max.apply(null,L.map(function(f){ return f.lv; })),n:L.length}; });
  out.data.bosses=[1,2,3,4].map(function(q){ return bossesOf(q).map(function(b){ return b.id+' lv'+b.lv+' hp'+Math.round(b.hp); }); });
  return out; })()"""
with game(painted=False, w=900, h=600) as g:
    g.wait(3000)
    out = g.js(SIM.replace("__VARIANT__", "1" if os.environ.get("VARIANT") else "0").replace("__B149__", "1" if os.environ.get("BOSS149") else "0"))
os.makedirs(os.path.join(R, 'tests', 'out'), exist_ok=True)
json.dump(out, open(os.path.join(R, 'tests', 'out', ('sim_b149.json' if os.environ.get('BOSS149') else 'sim_v.json') if os.environ.get('VARIANT') else 'sim.json'), 'w'), indent=1)
print(json.dumps(out['data'], indent=0)[:1500])
for d, P in out['runs'].items():
    print('==', d)
    for pn, rows in P.items():
        print('  ', pn, ' | '.join('%s L%d gap%+.0f sD%.2f sMin%.1f bD%s bSec%d pot%.1f g%d' % (r['realm'][:4], r['level'], r['foeLvGap'], r['siteDeathRate'], r['siteMinutes'], r['bossDeathRate'], r['bossSeconds'], r['potionsPerSite'], r['goldPerSite']) for r in rows))
