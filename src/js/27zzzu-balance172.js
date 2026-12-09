// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzu-balance172.js — ZB172, round 172: Kris's picks in the Lab's "Round 171b" tab.
// ║ The rebalance (B1–B7), the boss bars (C1–C6) with the skills' damage kinds, and Solmyrk's fight (G1–G7, G9).
// ║  B1 every weapon, armor piece, ring and amulet past the starting set ×0.7 (attack, defence, element; a staff's extra spell power ×0.7)
// ║  B2 levels give half the attack (rounded up) and half the spell power (1.5 % a level)        — edits in 10-scene-world, 12-scene-dungeon, 04j-hit
// ║  B3 rings: two slots, one more for each realm boss (the realm towers), at most six
// ║  B4 cooldown cut from gear capped at 40 %                                                     — edit in 10-scene-world calcPlayerStats
// ║  B5 a boss's plain hit costs at least 12 % of your health (Gildenmark, Fernheim) or 16 % (Cragland on), Shieldbearer +2, Ragnarök +4,
// ║     Hearthside −3; every 25 defence takes a point off, never below 10 % (Hearthside 6 %)
// ║  B6 in a boss fight the familiars' wards take turns (one ready at a time, 8 s between) and their heals are halved
// ║  B7 in a boss fight 2 s between potions (Kris: "2 seconds between, no time to drink")
// ║  C1 the wrong tool on a bar: Ragnarök 0, Shieldbearer 4 %, Wayfarer 8 %, Hearthside 15 % (Kris: "0/4/8/15% from hardest to easiest")
// ║  C2 the right tool bites in full on its bar (Muspelheim's ward ×0.35 and the Sovereign ×2 stop at the bars); bars are their share of the
// ║     form's real health (they were a share of the health before the difficulty's ×2)
// ║  C3 familiars do a quarter to a Ward
// ║  C4 skills count by kind: war stomp, whirlwind, shield bash → Plate (blows); petal step, meteor → Ward (spells); the smoke bomb now looses
// ║     a fan of five shots → Guard (arrows) (Kris: "balance out the type of damage skills do … some skills may need to change")
// ║  C5 every bar plays on every difficulty (Hearthside one a form)
// ║  C6 a first bar in Gildenmark (Grubnash a Guard, Morvane a Ward, at 30 %); from Cragland every arena form two kinds; Cinderheim, the forges
// ║     and Surtharn all three from their third form
// ║  G1 Solmyrk: ❤ Health (blows, arrows, skills) and ✦ Light (only Godsbane); other spells do nothing to him; Health gone first: he kneels
// ║  G2 Light is pips: 5, 5 and 7 Godsbane casts; G3 Godsbane's 20 s stays; G4 a shield-maiden in the beam catches it
// ║  G5 his bars: Guard (form 1), Guard + Plate (form 2), Plate + Guard (form 3); G6 health 4,500 / 5,000 / 7,000, attack 44
// ║  G7 the host: waves from the room's edges every 12 / 9 / 7 s (2–4, up to 6 / 9 / 12), gold threads (−8 % to his Health each, ≤ 60 %),
// ║     motes (a fallen Einherjar rises once unless you step on its mote within 6 s); G9 his whole ranked list on every level
// ═══════════════════════════════════════════════════════════════════════
var ZB172={ on:true, CD_CAP:0.40, SP_LV:0.015, GEAR:0.7, RING0:2, RING_MAX:6, POT_GAP:2000, WARD_GAP:8000,
  STARTER:{wooden_sword:1,short_bow:1,iron_sword:1,hunting_bow:1,leather:1,wood_shield:1,cloth_cap:1,leather_cap:1,ragged_boots:1,leather_boots:1,wool_cloak:1,travel_cloak:1,leather_pants:1,leather_gauntlets:1,bronze_amulet:1,copper_pendant:1},
  LEAK:[0.15,0.08,0.04,0],      // Hearthside, Wayfarer, Shieldbearer, Ragnarök
  FLOOR:{lo:0.12,hi:0.16,dl:[-0.03,0,0.02,0.04],per:25,min:[0.06,0.10,0.10,0.10]},
  PIPS:[5,5,7], HOST:{every:[12,9,7],cap:[6,9,12],ids:['einherjar_shieldmaiden','einherjar_berserker','einherjar_archer'],hp:0.6,thread:0.08,threadMax:0.6,mote:6},
  SKILL:{war_stomp:'melee',whirlwind:'melee',shield_bash:'melee',petal_step:'spell',meteor:'spell',smoke_bomb:'ranged'},
  log:[],
  ps:function(){ try{ var ws=typeof _heroWS==='function'?_heroWS():null; return ws&&ws.playerState; }catch(e){ return null; } },
  lv:function(){ try{ return typeof ZDiff!=='undefined'?ZDiff.lv():1; }catch(e){ return 1; } },
  // B2: half the attack a level, rounded up (level 23: 47, was 80)
  gain:function(L){ var g=1+Math.floor(((L||1)-1)/4); return ZB172.on?Math.ceil(g/2):g; },
  atkAt:function(L){ var a=3; for(var l=2;l<=(L||1);l++)a+=ZB172.gain(l); return a; },
  // B3: ring slots open
  rings:function(ps){ var n=ZB172.RING0; [1,2,3,4].forEach(function(s){ if(((ps&&ps.completedQuests)||[]).indexOf('s'+s+'_tower')>=0)n++; }); return Math.min(ZB172.RING_MAX,n); },
  // a boss fight going on in this scene?
  bossFight:function(scene){ try{ scene=scene||(typeof _activePlayScene==='function'?_activePlayScene(true):null); var L=(scene&&(scene.monsters||scene.worldMonsters))||[];
      return L.some(function(m){ return m&&!m.dead&&(m.isBoss||(m.def&&m.def.boss)); }); }catch(e){ return false; } },
  sol:function(m){ return !!(m&&m.bossKey==='grimnir'&&m.isBoss); },
  say:function(scene,mon,t,c){ try{ var r=(mon.def&&mon.def.r)||12; if(typeof _heroFloat==='function')_heroFloat(scene||mon._scene,mon.x,mon.y-r-34,t,c||'#fff2b0'); }catch(e){} }
};

// ── B1: the gear past the starting set ×0.7 ──
ZB172.scaleItems=function(){ if(!ZB172.on||typeof ITEMS==='undefined')return 0; var n=0, F=ZB172.GEAR, done=ZB172._done||(ZB172._done={});
  Object.keys(ITEMS).forEach(function(id){ if(done[id]||ZB172.STARTER[id])return; var it=ITEMS[id]; if(!it||typeof it!=='object')return; var sl=it.slot;
    if(!sl||sl==='use'||sl==='spell'||sl==='special'||it.food)return; done[id]=1; var ch=false;
    ['atk','def','elementDmg'].forEach(function(k){ if(typeof it[k]==='number'&&it[k]>0){ it[k]=Math.max(1,Math.round(it[k]*F)); ch=true; } });
    if(typeof it.spellMult==='number'&&it.spellMult>1){ it.spellMult=Math.round((1+(it.spellMult-1)*F)*100)/100; ch=true; }
    if(ch&&typeof it.desc==='string')it.desc=it.desc.replace(/\+(\d+) (RNG ATK|MAGIC ATK|ATK|DEF)/g,function(_,v,w){ return '+'+Math.max(1,Math.round(+v*F))+' '+w; });
    if(ch)n++; });
  return n; };
ZB172.scaled=ZB172.scaleItems();
setTimeout(function(){ ZB172.scaled+=ZB172.scaleItems(); },0); setTimeout(function(){ ZB172.scaled+=ZB172.scaleItems(); },3000);

// ── B2 for saves made before: the attack from levels follows the new rule ──
ZB172.fixAtk=function(ps){ if(!ps||!ZB172.on||!ps.level)return; var want=ZB172.atkAt(ps.level); if(ps.atk!==want)ps.atk=want; };

// ── B3: ring slots ──
ZB172.ringSweep=function(ps){ if(!ps||!ps.equip||!ZB172.on)return; var open=ZB172.rings(ps), moved=0; for(var r=open+1;r<=10;r++){ var k='ring'+r, id=ps.equip[k]; if(id){ (ps.inventory=ps.inventory||[]).push(id); ps.equip[k]=null; moved++; } }
  if(moved&&typeof showNotif==='function')showNotif('💍 Only '+open+' ring slots are open — '+moved+' ring'+(moved>1?'s':'')+' went back to your pack. Each realm tower you win opens one more (at most '+ZB172.RING_MAX+').','#e8dcc0'); return moved; };
setTimeout(function(){
  if(typeof window!=='undefined'&&typeof window._equipItem==='function'){ var eq0=window._equipItem; window._equipItem=function(idx,slot){ var ws=game&&game.scene?game.scene.getScene('World'):null, ps=ws&&ws.playerState;
      if(ZB172.on&&ps&&slot&&String(slot).indexOf('ring')===0){ var open=ZB172.rings(ps), want=null;
        if(slot==='ring'){ for(var r=1;r<=open;r++){ if(!ps.equip['ring'+r]){ want='ring'+r; break; } } if(!want){ showNotif('💍 Your '+open+' ring slots are full — take one off first. Each realm tower you win opens one more.','#e8dcc0'); return; } return eq0.call(this,idx,want); }
        var n=parseInt(String(slot).slice(4),10); if(n>open){ showNotif('💍 That ring slot is still locked ('+open+' open). Each realm tower you win opens one more.','#e8dcc0'); return; } }
      return eq0.apply(this,arguments); }; }
  if(typeof ZINV!=='undefined'&&ZINV.slot){ var sl0=ZINV.slot; ZINV.slot=function(ps,sk,small){ if(ZB172.on&&ps&&String(sk).indexOf('ring')===0){ var n=parseInt(String(sk).slice(4),10); if(n>ZB172.rings(ps))return '<div class="zv-slot'+(small?' sm':'')+'" data-tip="Ring '+n+' — locked: each realm tower you win opens one more" style="opacity:.38;display:flex;align-items:center;justify-content:center">🔒</div>'; } return sl0.apply(this,arguments); }; }
},60);

// ── B5: a boss's plain hit ──
if(typeof MX!=='undefined'&&MX.striker){ var _st0=MX.striker; MX.striker=function(A){ var s=_st0.apply(this,arguments); ZB172._src=s; ZB172._srcT=Date.now(); return s; }; }
ZB172.realmOf=function(){ var s=(Date.now()-(ZB172._srcT||0)<60)?ZB172._src:null, q=s&&((s.def&&s.def.sec)||s.q||(s._q));
  if(!q){ try{ var D=game.scene.getScene('Dungeon'); if(D&&D.sys.isActive()){ var st=D._site||D.site; q=st&&st.section; } }catch(e){} } return q||4; };
ZB172.floorShare=function(def){ var F=ZB172.FLOOR, L=ZB172.lv(), base=(ZB172.realmOf()>=3?F.hi:F.lo)+F.dl[L]; return Math.max(F.min[L],base-Math.max(0,def||0)/F.per/100); };
if(typeof ZDiff!=='undefined'&&ZDiff.hit){ var _hit0=ZDiff.hit; ZDiff.hit=function(raw,def,maxHp,bossM){ if(!ZB172.on||!(bossM>0)||!(maxHp>0))return _hit0.apply(this,arguments);
    var D0=ZDiff.cur(), d=ZDiff.armor(raw,def,D0.armorK); d=Math.max(d,maxHp*ZB172.floorShare(def)*Math.min(2.5,bossM)); return Math.max(1,Math.round(d)); }; }

// ── B6: familiars in a boss fight ──
setTimeout(function(){
  if(typeof _famCast==='function'){ var fc0=_famCast; _famCast=function(scene,fid,S,v,c,ps,mult,E){ if(ZB172.on&&S&&S.kind==='ward'&&ps&&ZB172.bossFight(scene)){ var st=ps._famWard||{}, other=Object.keys(st).some(function(k){ return k!==fid&&st[k]&&st[k].ready; });
        if(other||Date.now()-(ps._b172wardT||0)<ZB172.WARD_GAP)return false; } return fc0.apply(this,arguments); }; }
  if(typeof _famWardTick==='function'){ var wt0=_famWardTick; _famWardTick=function(scene,c,ps,dt){ var st=ps&&ps._famWard, before=st?Object.keys(st).filter(function(k){ return st[k]&&st[k].ready; }).length:0; var r=wt0.apply(this,arguments);
      var after=st?Object.keys(st).filter(function(k){ return st[k]&&st[k].ready; }).length:0; if(after<before&&ps)ps._b172wardT=Date.now(); return r; }; }
  if(typeof _famHeal==='function'){ var fh0=_famHeal; _famHeal=function(scene,c,ps,pct){ if(ZB172.on&&ZB172.bossFight(scene))pct=(pct||0)*0.5; return fh0.call(this,scene,c,ps,pct); }; }
},80);

// ── B7: potions in a boss fight ──
setTimeout(function(){ if(typeof window==='undefined'||typeof window._useItem!=='function')return; var u0=window._useItem; window._useItem=function(idx){ try{ var ws=game.scene.getScene('World'), ps=ws&&ws.playerState, id=ps&&ps.inventory&&ps.inventory[idx], it=id&&ITEMS[id];
    if(ZB172.on&&it&&(it.heal||(it.pot&&it.pot.k==='heal'))&&ZB172.bossFight()){ var left=ZB172.POT_GAP-(Date.now()-(ps._b172potT||0)); if(left>0){ showNotif('🧪 Not yet — '+(left/1000).toFixed(1)+' s','#c8bfa0'); return; } ps._b172potT=Date.now(); } }catch(e){} return u0.apply(this,arguments); }; },120);

// ── C2 helper: what Muspelheim's ward did to the last hit, so a bar can take it back off ──
if(typeof ZHit!=='undefined'){ var _zd0=ZHit.dmg; ZHit.dmg=function(scene,mon,raw,kind,o){ var f=1; try{ if(ZB172.on&&mon&&typeof ZEL!=='undefined'&&ZEL.warded&&ZEL.warded(mon)){ var H=ZHit.hero(kind==='skill'?'melee':kind,o||{}), sov=!!H.sov&&(kind==='melee'||kind==='ranged'||kind==='skill'); f=sov?ZEL.SOV.m:ZEL.SOV.ward; } }catch(e){}
    var d=_zd0.apply(this,arguments); ZB172.lh={mon:mon,f:f,t:Date.now(),gb:!!ZHit._gb}; return d; }; }

// ── C4: the skills' kinds (the adventure sites' skills hit through _heroHitMonster as 'skill'; the overworld's already say melee / spell) ──
setTimeout(function(){
  if(typeof ZSKILL!=='undefined'&&ZSKILL.use){ var su0=ZSKILL.use; ZSKILL.use=function(scene){ var ws=typeof _heroWS==='function'?_heroWS():null, ps=ws&&ws.playerState, id0=ps&&ps.equip&&ps.equip.special, it=id0&&ITEMS[id0], cd0=ZSKILL.cdUntil;
      ZB172._sk=it&&it.skillId; ZB172._skT=Date.now(); var r=su0.apply(this,arguments); if(ZSKILL.cdUntil!==cd0&&ZB172._sk==='smoke_bomb')ZB172.volley(scene); return r; }; }
  if(typeof WorldScene!=='undefined'&&WorldScene.prototype._useSpecial){ var us0=WorldScene.prototype._useSpecial; WorldScene.prototype._useSpecial=function(){ var ps=this.playerState, id0=ps&&ps.equip&&ps.equip.special, it=id0&&ITEMS[id0], cd0=this._specialCd;
      ZB172._sk=it&&it.skillId; ZB172._skT=Date.now(); var r=us0.apply(this,arguments); if(this._specialCd!==cd0&&ZB172._sk==='smoke_bomb')ZB172.volley(this); return r; }; }
  if(typeof _heroHitMonster==='function'){ var hh0=_heroHitMonster; _heroHitMonster=function(scene,m,dmg,opts){ opts=opts||{}; if(ZB172.on&&opts.src==='skill'&&!opts.mxSrc){ if(typeof ZHit!=='undefined'&&ZHit._gb)opts=Object.assign({},opts,{mxSrc:'godsbane'});
        else if(ZB172._sk&&Date.now()-(ZB172._skT||0)<3000&&ZB172.SKILL[ZB172._sk])opts=Object.assign({},opts,{mxSrc:ZB172.SKILL[ZB172._sk]}); } return hh0.call(this,scene,m,dmg,opts); }; }
},40);
// the smoke bomb's fan: five shots at the foes in front (your bow's strength × 0.8 each, arrows on a Guard)
ZB172.volley=function(scene){ try{ var c=_heroCtx(scene), ps=ZB172.ps(); if(!c||!ps)return 0; var ang=_heroDirAngle(c.dir), b=ITEMS[(ps.equip||{}).rHand]||ITEMS.short_bow||{atk:6}, raw=Math.round(((b.atk||6)+0.2*(ps.atk||3))*0.8);
    var L=(c.monsters||[]).filter(function(m){ if(!m||m.dead)return false; var dx=m.x-c.x, dy=m.y-c.y, d=Math.hypot(dx,dy); if(d>TILE*8)return false; var a=Math.atan2(dy,dx)-ang; a=Math.atan2(Math.sin(a),Math.cos(a)); return Math.abs(a)<0.6; })
      .sort(function(a,b2){ return Math.hypot(a.x-c.x,a.y-c.y)-Math.hypot(b2.x-c.x,b2.y-c.y); }), n=0;
    for(var i=0;i<5&&L.length;i++){ var m=L[i%L.length]; if(m.dead)continue; _heroHitMonster(scene,m,raw,{src:'ranged',mxSrc:'ranged'}); n++; }
    if(n&&typeof _heroFloat==='function')_heroFloat(scene,c.x,c.y-46,'➶ volley ×'+n,'#ffd060'); return n; }catch(e){ return 0; } };

// ── C5 + C6 + G9: the bars the boss plan keeps ──
setTimeout(function(){ if(typeof BP2==='undefined'||!BP2.keep)return; var k0=BP2.keep; BP2.keep=function(E){ var r=k0.apply(this,arguments); if(!ZB172.on||!E||!E.r)return r;
    if(E.b==='grim')return E.r.slice().concat([0,1,2,3,4,5].map(function(i){ return ['b',i]; }));      /* G9: Solmyrk plays his whole list */
    var hs=ZB172.lv()===0, hasB=r.some(function(e){ return e[0]==='b'; }); r=r.slice();
    if(hs){ if(!hasB)r.push(['b',0]); return r; }
    for(var i=0;i<6;i++)if(!r.some(function(e){ return e[0]==='b'&&e[1]===i; }))r.push(['b',i]); return r; };
  try{ ['grim_1','grim_2','grim_3'].forEach(function(k){ var E=BP2D.slots[k]; if(E&&E.kd)E.kd=E.kd.filter(function(t){ return !/^beam/.test(t); }); }); }catch(e){}
},20);
// C6: more bars, and G5 Solmyrk's
ZB172.KN={ward:1,guard:1,plate:1};
ZB172.addBars=function(){ if(typeof BOSS_PHASES==='undefined')return; var BP=BOSS_PHASES, AT=[1,0.6,0.3];
  var lesson={goblin_king:'guard',dark_warlock:'ward'}; Object.keys(lesson).forEach(function(k){ var P=BP[k]&&BP[k].phases[BP[k].phases.length-1]; if(P&&!P.bars)P.bars=[{k:lesson[k],f:0.2,at:0.3}]; });
  var q3=['rock_dragon','iron_sentinel'], q4=['lava_titan','shadow_lord','forge_glodr','forge_eisa','forge_gjallr','forge_eimyrja','surtharn'];
  var fill=function(P,want){ var B=(P.bars||[]).slice(), have={}; B.forEach(function(b){ have[b.k]=1; }); var kinds=['plate','guard','ward'].filter(function(k){ return !have[k]; });
    while(B.length<want&&kinds.length){ var used={}; B.forEach(function(b){ used[b.at]=1; }); var at=AT.find(function(a){ return !used[a]; }); if(at===undefined)break; B.push({k:kinds.shift(),f:0.22,at:at}); }
    B.sort(function(a,b){ return b.at-a.at; }); P.bars=B; };
  q3.forEach(function(k){ if(!BP[k])return; BP[k].phases.forEach(function(P,i){ if(P&&i>=1)fill(P,2); }); });
  q4.forEach(function(k){ if(!BP[k])return; var first=BP[k].phases[0]===null?1:0; BP[k].phases.forEach(function(P,i){ if(!P||i<first)return; var form=i-first+1; if(k.indexOf('forge_')===0||k==='surtharn'){ if(form>=2)fill(P,form>=3?3:2); } else fill(P,i>=2?3:2); }); });
  if(BP.grimnir){ var G=[[{k:'guard',f:0.25,at:0.6}],[{k:'guard',f:0.25,at:1},{k:'plate',f:0.25,at:0.5}],[{k:'plate',f:0.25,at:1},{k:'guard',f:0.25,at:0.5}]]; BP.grimnir.phases.forEach(function(P,i){ if(P)P.bars=G[i]; }); } };
// G6: Solmyrk's numbers (after the difficulty's ×2: 4,500 / 5,000 / 7,000 on Wayfarer)
if(typeof MDEFS!=='undefined'&&MDEFS.grimnir){ MDEFS.grimnir.hp=2250; MDEFS.grimnir.atk=44; }
setTimeout(function(){ ZB172.addBars(); try{ var P=BOSS_PHASES.grimnir.phases; if(P[0])P[0].hp=1; if(P[1])P[1].hp=1.111; if(P[2])P[2].hp=1.556; }catch(e){} },30);

// the spawn: bars are their share of the form's real health; Solmyrk gets ✦ Light; the host starts
setTimeout(function(){ if(typeof BossPhases==='undefined')return; var sp0=BossPhases.spawn; BossPhases.spawn=function(scene,key,phase,x,y,mult){ var L=sp0.apply(this,arguments), boss=L&&L[0];
    try{ var P=BOSS_PHASES[key]&&BOSS_PHASES[key].phases[phase-1]; if(ZB172.on&&boss&&boss.bars&&P&&P.bars){ boss.bars.forEach(function(b){ var s=P.bars.find(function(x){ return x.k===b.k&&x.at===b.at; }); if(s){ b.max=b.hp=Math.max(1,Math.round(boss.maxHp*s.f)); } }); boss.bars.sort(function(a,b){ return b.at-a.at; }); }
      if(ZB172.on&&boss&&key==='grimnir'){ var n=ZB172.PIPS[Math.min(2,phase-1)]; boss.bars=boss.bars||[]; boss.bars.unshift({k:'light',n:'Light',ic:'✦',col:'#fff2b0',only:['godsbane'],hint:'Godsbane (V)!',at:1,max:n,hp:n}); boss._b172ph=phase; ZB172.hostStart(scene,phase); } }catch(e){ ZB172.log.push('spawn '+e); }
    return L; }; },40);

// ── the bars (C1–C4) and Solmyrk's two healths (G1, G2, G4, G7) ──
ZB172.barHit=function(mon,d,kind,say){ var lh=ZB172.lh, f=(lh&&lh.mon===mon&&Date.now()-lh.t<200)?lh.f:1, gb=!!(lh&&lh.mon===mon&&lh.gb&&Date.now()-lh.t<200)||kind==='godsbane';
  if(ZB172.sol(mon))return ZB172.solHit(mon,d,kind,say,f,gb);
  var pct=mon._hp/mon.maxHp, B=null; for(var i=0;i<mon.bars.length;i++){ var b=mon.bars[i]; if(b.k!=='light'&&b.hp>0&&pct<=b.at){ B=b; break; } } if(!B)return d;
  var d0=d/(f||1), ok=B.only.indexOf(kind)>=0, dd;
  if(kind==='familiar')dd=B.k==='ward'?d0*0.25:d0*ZB172.LEAK[ZB172.lv()]; else dd=ok?d0:d0*ZB172.LEAK[ZB172.lv()];
  B.hp=Math.max(0,B.hp-dd); if(!ok&&kind!=='familiar')say(B.hint+(dd>0?' (resisted)':' (no effect)'),'#ffe080'); else if(dd>=1)say(B.ic+' -'+Math.round(dd),B.col);
  if(B.hp<=0){ say(B.n+' broken!','#ffffff'); MX.ev(mon,'bar_break'); if(mon._scene&&mon._scene.cameras)mon._scene.cameras.main.flash(160,255,255,255); }
  return 0; };
ZB172.host=function(sc){ return ((sc&&sc.monsters)||[]).filter(function(m){ return m&&!m.dead&&m._b172host; }); };
ZB172.solHit=function(mon,d,kind,say,f,gb){ var sc=mon._scene, Lb=null; (mon.bars||[]).forEach(function(b){ if(b.k==='light')Lb=b; });
  if(gb){ if(!Lb||Lb.hp<=0)return 0;
    try{ var c=_heroCtx(sc), wall=ZB172.host(sc).filter(function(m){ return m.rid==='einherjar_shieldmaiden'||(m.def&&/shield/i.test(m.def.name||'')); }).find(function(m){ var vx=mon.x-c.x, vy=mon.y-c.y, L2=vx*vx+vy*vy||1, t=((m.x-c.x)*vx+(m.y-c.y)*vy)/L2; if(t<=0||t>=1)return false; var px=c.x+vx*t, py=c.y+vy*t; return Math.hypot(m.x-px,m.y-py)<34; });
      if(wall){ wall._hp=0; wall.hp=0; ZB172.say(sc,wall,'🛡 she catches the light!','#fff2b0'); say('the beam was blocked','#c8bfa0'); return 0; } }catch(e){}
    Lb.hp=Math.max(0,Lb.hp-1); mon._m&&(mon._m.stunT=Math.max(mon._m.stunT||0,1)); try{ sc.cameras.main.flash(260,255,245,200); }catch(e){} say('✦ Light '+Lb.hp+' / '+Lb.max,'#fff2b0');
    if(Lb.hp<=0){ say('✦ His light is broken!','#ffffff'); if(mon._b172kneel||mon._hp<=1.5)return Math.max(1,mon._hp); } return 0; }
  if(kind==='spell'){ say('the Black Sun drinks the spell','#9aa4b4'); return 0; }
  // his other bars (Guard, Plate)
  var pct=mon._hp/mon.maxHp, B=null; for(var i=0;i<mon.bars.length;i++){ var b=mon.bars[i]; if(b.k!=='light'&&b.hp>0&&pct<=b.at){ B=b; break; } }
  if(B){ var d0=d/(f||1), ok=B.only.indexOf(kind)>=0, dd=kind==='familiar'?d0*ZB172.LEAK[ZB172.lv()]:(ok?d0:d0*ZB172.LEAK[ZB172.lv()]); B.hp=Math.max(0,B.hp-dd);
    if(!ok)say(B.hint+(dd>0?' (resisted)':' (no effect)'),'#ffe080'); else if(dd>=1)say(B.ic+' -'+Math.round(dd),B.col); if(B.hp<=0){ say(B.n+' broken!','#ffffff'); MX.ev(mon,'bar_break'); } return 0; }
  // ❤ Health: the host's threads shield him; with Light left he cannot fall — he kneels
  var n=ZB172.host(sc).length; if(n)d*=Math.max(1-ZB172.HOST.threadMax,1-ZB172.HOST.thread*n);
  if(Lb&&Lb.hp>0&&mon._hp-d<1){ d=Math.max(0,mon._hp-1); if(!mon._b172kneel){ mon._b172kneel=true; say('he kneels, wreathed in light — only Godsbane now','#fff2b0'); } if(mon._m)mon._m.stunT=9999; }
  return d; };
setTimeout(function(){ if(typeof MX==='undefined')return; var b0=MX._barHit; MX._barHit=function(mon,d,kind,say){ if(!ZB172.on)return b0?b0.apply(this,arguments):d; try{ return ZB172.barHit(mon,d,kind,say); }catch(e){ ZB172.log.push('bar '+e); return b0?b0.apply(this,arguments):d; } }; },50);
// G1: spells do nothing to Solmyrk even without a bar woken; Godsbane takes a pip (the hurt path above); his form-3 ×3 is gone
if(typeof ZHit!=='undefined'){ var _zd1=ZHit.dmg; ZHit.dmg=function(scene,mon,raw,kind,o){ var d=_zd1.apply(this,arguments); if(ZB172.on&&ZB172.sol(mon)&&kind==='spell'&&!ZHit._gb){ return 0; } return d; }; }
setInterval(function(){ try{ if(!ZB172.on||typeof game==='undefined')return; var D=game.scene.getScene('Dungeon'); if(!D||!D.sys||!D.sys.isActive()||!D._asgc)return; (D.monsters||[]).forEach(function(m){ if(ZB172.sol(m))m.godsbaneWeak=false; }); }catch(e){} },500);

// ── G7: the host of the Black Sun ──
ZB172.hostStart=function(sc,phase){ if(!sc)return; sc._b172host={phase:phase,t:2.5,motes:[]}; if(!sc._b172sd){ sc._b172sd=true; sc.events.on('shutdown',function(){ sc._b172host=null; sc._b172g=null; }); } if(!sc._b172hostTick){ sc._b172hostTick=true; sc.events.on('update',function(time,delta){ try{ ZB172.hostTick(sc,delta/1000); }catch(e){ ZB172.log.push('host '+e); } }); } };
ZB172.hostTick=function(sc,dt){ var H=sc._b172host; if(!ZB172.on||!H||!sc.monsters)return; var boss=sc.monsters.find(function(m){ return ZB172.sol(m)&&!m.dead; }); if(!boss){ return; }
  var ph=Math.min(3,Math.max(1,boss._b172ph||H.phase)), live=ZB172.host(sc), cap=ZB172.HOST.cap[ph-1];
  // the gold threads
  var g=sc._b172g||(sc._b172g=sc.add.graphics().setDepth(14).setBlendMode(Phaser.BlendModes.ADD)); g.clear(); live.forEach(function(m){ g.lineStyle(2,0xffe890,0.45).lineBetween(m.x,m.y-12,boss.x,boss.y-30); });
  // the waves
  H.t-=dt*(boss._b172kneel?1.5:1); if(H.t<=0){ H.t=ZB172.HOST.every[ph-1]; var n=Math.min(cap-live.length,2+Math.floor(Math.random()*3)); for(var i=0;i<n;i++)ZB172.hostOne(sc,boss,ZB172.HOST.ids[Math.floor(Math.random()*ZB172.HOST.ids.length)]); }
  // the motes of the fallen
  (sc.monsters||[]).forEach(function(m){ if(m&&m.dead&&m._b172host&&!m._b172mote&&!m._b172risen){ m._b172mote=true; var c=sc.add.circle(m.x,m.y,9,0xffe890,0.85).setDepth(13).setBlendMode(Phaser.BlendModes.ADD); sc.tweens.add({targets:c,scale:{from:0.8,to:1.4},alpha:{from:0.5,to:1},duration:500,yoyo:true,repeat:-1}); H.motes.push({x:m.x,y:m.y,id:m.rid,t:ZB172.HOST.mote,c:c}); } });
  var p=_heroCtx(sc); H.motes=H.motes.filter(function(M){ M.t-=dt; var gone=false; if(Math.hypot(p.x-M.x,p.y-M.y)<26){ gone=true; ZB172.say(sc,{x:M.x,y:M.y,def:{r:6}},'✦ the mote fades','#fff2b0'); }
      else if(M.t<=0){ gone=true; var r=ZB172.hostOne(sc,boss,M.id,M.x,M.y,1.5); if(r){ r._b172risen=true; ZB172.say(sc,r,'it rises again — a Light-draugr!','#ffe890'); } }
      if(gone){ sc.tweens.killTweensOf(M.c); M.c.destroy(); } return !gone; }); };
ZB172.hostOne=function(sc,boss,id,x,y,hpk){ if(typeof ZCIT==='undefined'||!MON_BY_ID[id])return null; if(x===undefined){ for(var tries=0;tries<30;tries++){ var a=Math.random()*Math.PI*2, d=TILE*(7+Math.random()*4), tx=Math.floor((boss.x+Math.cos(a)*d)/TILE), ty=Math.floor((boss.y+Math.sin(a)*d)/TILE);
      if((sc.dtiles[ty]||[])[tx]===DNG.FLOOR){ x=tx*TILE+TILE/2; y=ty*TILE+TILE/2; break; } } if(x===undefined)return null; }
  var m=ZCIT.spawn(sc,id,x,y); if(!m)return null; var k=ZB172.HOST.hp*(hpk||1); m.maxHp=Math.max(1,Math.round(m.maxHp*k)); m.hp=m.maxHp; if(m._hp!==undefined)m._hp=m.maxHp; m._b172host=true; if(m._m)m._m.aggro=true; return m; };

// the sweep: old saves' attack, ring slots, Solmyrk's notice
setInterval(function(){ try{ if(!ZB172.on||typeof game==='undefined')return; var ws=game.scene.getScene('World'), ps=ws&&ws.playerState; if(!ps)return; ZB172.fixAtk(ps); ZB172.ringSweep(ps); }catch(e){} },1500);
