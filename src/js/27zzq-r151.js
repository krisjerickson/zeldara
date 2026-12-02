// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzq-r151.js — round 151: Kris's round-150 picks, the first part.
// ║  · XP BY REALM (✓ eco_xp): every XP a realm gives × 0.58 / 1.19 / 1.10 / 0.67 (Gildenmark / Wetlands / Highlands / Ashlands, by where
// ║    you earn it), so a story player reaches each realm's cap near its end (the model: 115 %).
// ║  · LESS XP FROM FOES FAR BELOW YOU (✓ eco_falloff), inside sites, forges and Muspelheim: 3+ levels below you, 25 % less per level
// ║    beyond 2 (never under 10 %). The open world keeps its own older, steeper rule (half XP from 1 level below).
// ║  · THE MONSTERS' SPEED (✓ spd_spread, scaled as Kris asked: Ragnarök 1.0 = an average of 186 px/s, the others down from there;
// ║    ✓ spd_wildkeep: only in adventure sites, forges and Muspelheim — the world's monsters stay as they were). Each keeps its place in the
// ║    order (v' = 186·1.045·(v/55.6)^0.6, 90–320 px/s), × 0.564 / 0.773 / 0.909 / 1 by difficulty (averages 105 / 144 / 169 / 186).
// ║  · A SHORT SPRINT, THEN WINDED (✓ spd_sprint): cruising at 75 % of their top speed; within 6 tiles and in sight they sprint 1.2–1.6 s
// ║    at 125 %, then are winded 1.2 s (half speed, a puff over them, +30 % damage taken); 4 s before the next. Slow brutes do not sprint.
// ║  · THEY NOTICE AND CHASE BETTER (✓ spd_notice): in sight within 8 / 10 / 12 / 14 tiles (sites: +2 on the world's 6/8/10/12), or by
// ║    sound (you fighting within 8 tiles); a monster that sees you calls those within 5 tiles; they keep after you 6 / 10 / 14 / 20 s.
// ║  · THE STAIRS (✓ stair_crowd, stair_warden, stair_horn): the chasers run to crowd the stairs (up to 0 / 3 / 5 / all); wardens stand
// ║    at the stairs from the start (0 / 2 / 3 / 3 — Ragnarök as Shieldbearer, Kris); the first time you come in sight of the stairs a warden
// ║    sounds a horn and calls 0 / 2 / 4 / 4 more — with a shout of "Guard the door!" the first three times in a site. The stairs open
// ║    when ≤ 1 warden is left (Wayfarer) or none (Shieldbearer, Ragnarök).
// ║ Switch: ZR151.on (and ZR151.SPD / SPRINT / NOTICE / STAIRS).
// ═══════════════════════════════════════════════════════════════════════
var ZR151={ on:true, SPD:true, SPRINT:true, NOTICE:true, STAIRS:true,
  XPK:[1,0.58,1.19,1.10,0.67],
  DK:[0.564,0.773,0.909,1], TARGET:186, CAL:1.0447, M0:55.6, MIN:90, MAX:320, CAP:380,
  MUL:{chase:1,lumber:0.6,hover:1,drift:0.6,still:0,guard:1,pulse:1.55,zigzag:0.68,flit:0.91,kite:0.9,orbit:1,charge:1.6,burrow:1.1,ambush:1,disguise:1,perch:1.2,blink:1},
  NOTICE_T:[8,10,12,14], GIVEUP:[6,10,14,20], CALL_T:5, SOUND_T:8,
  CROWD:[0,3,5,99], WARD:[0,2,3,3], HORN:[0,2,4,4], WARD_OK:[99,1,0,0], SHOUTS:3,
  lv:function(){ return typeof ZDiff!=='undefined'?ZDiff.lv():1; },
  site:function(sc){ return !!(sc&&sc.sys&&sc.sys.settings&&sc.sys.settings.key==='Dungeon'&&!sc._trialRun); },
  q:function(sc){ try{ if(sc&&sc._site&&sc._site.section)return sc._site.section; if(sc&&sc._labSpec&&sc._labSpec.q)return sc._labSpec.q; if(typeof ZFORGE!=='undefined'){ var F=ZFORGE.of(sc); if(F&&F.q)return F.q; }
      var ws=sc&&(sc.worldScene||(sc.player&&sc)), P=ws&&ws.player; if(P&&typeof getTileSection==='function')return Math.max(1,Math.min(4,getTileSection(Math.floor(P.x/TILE),Math.floor(P.y/TILE))||1)); }catch(e){} return 1; },
  // a monster's speed in a site: today's effective speed → the new one
  eff:function(m){ var k=m.kit&&m.kit.move, base=(k&&k.p&&k.p.spd)||(m.def&&m.def.spd)||55, mv=(k&&k.name)||'chase', mu=ZR151.MUL[mv]; if(mu===undefined)mu=1; return {v:base*mu*((k&&k.p&&k.p.s)||1),mv:mv}; },
  remap:function(v){ return Math.max(ZR151.MIN,Math.min(ZR151.MAX,ZR151.TARGET*ZR151.CAL*Math.pow(v/ZR151.M0,0.6))); }
};
// ── XP: by realm, and the falloff in sites ──
(function(){ if(typeof ZECO==='undefined'||!ZECO.xpGive)return; var x0=ZECO.xpGive; ZECO.xpGive=function(scene,ps,base,o){ try{ if(ZR151.on){ var q=ZR151.q(scene); base*=ZR151.XPK[q]||1;
      var m=ZR151._mon; if(o&&o.kill&&m&&ZR151.site(scene)&&ps){ var d=(ps.level||1)-(m.level||(m.def&&m.def.lv)||ps.level||1); if(d>=3)base*=Math.max(0.1,1-0.25*(d-2)); } } }catch(e){} return x0.call(this,scene,ps,base,o); }; })();
setTimeout(function(){ if(typeof DungeonScene==='undefined')return; var P=DungeonScene.prototype, d0=P._monsterDied; if(d0)P._monsterDied=function(mon){ ZR151._mon=mon; try{ return d0.apply(this,arguments); } finally{ ZR151._mon=null; } }; },0);
// ── speed: set on each monster as a site's floor fills ──
setTimeout(function(){ if(typeof DungeonScene==='undefined')return; var P=DungeonScene.prototype, s0=P._spawnMonsters;
  P._spawnMonsters=function(){ var r=s0.apply(this,arguments); try{ if(!ZR151.on||!ZR151.SPD||!ZR151.site(this))return r; var k=ZR151.DK[ZR151.lv()]||1;
      (this.monsters||[]).forEach(function(m){ if(!m||m.isBoss||m._r151)return; m._r151=1; var E=ZR151.eff(m); if(!(E.v>0))return; m._spdK=ZR151.remap(E.v)*k/E.v; m._r151mv=E.mv; m._r151v=E.v; }); }catch(e){ console.warn('r151 spd',e); } return r; }; },0);
// every step a monster takes: its speed (and its sprint), and — at the stairs — where it holds
(function(){ if(typeof MX==='undefined'||!MX.step)return; var st0=MX.step; MX.step=function(A,mon,ang,spd,dt,fly,noSteer){ if(mon&&mon._spdK&&ZR151.on){ var f=mon._spdK*(ZR151.SPRINT?ZR151.sprintK(mon):1); spd=Math.min(ZR151.CAP,spd*f);
      var H=mon._r151hold; if(H){ var dx=H.x-mon.x, dy=H.y-mon.y, d=Math.hypot(dx,dy); if(d<6)return false; ang=Math.atan2(dy,dx); } }
    return st0.call(this,A,mon,ang,spd,dt,fly,noSteer); }; })();
ZR151.sprintK=function(m){ var S=m._spr; if(!S)return 0.75; return S.st==='sprint'?1.25:S.st==='winded'?0.5:0.75; };
// ── every frame in a site: the sprint, noticing, the stairs ──
ZR151.tick=function(sc,dt){ if(!ZR151.on||!ZR151.site(sc)||!sc.monsters)return; var L=ZR151.lv(), T=TILE, P={x:sc.px,y:sc.py}, A=MX.A?MX.A(sc):null, now=(sc._r151t=(sc._r151t||0)+dt);
  var alive=sc.monsters.filter(function(m){ return m&&!m.dead&&m.hp>0&&!m.isBoss&&m._m; });
  alive.forEach(function(m){ var M=m._m, d=Math.hypot(P.x-m.x,P.y-m.y);
    // winded: +30 % of any damage it takes
    if(m._spr&&m._spr.st==='winded'&&m._hpL!==undefined&&m.hp<m._hpL){ var ex=Math.min((m._hpL-m.hp)*0.3,Math.max(0,m.hp-1)); if(ex>0)m.hp-=ex; } m._hpL=m.hp;
    // noticing: sight within N tiles, sound of a fight within 8, calling those near
    if(ZR151.NOTICE&&A&&!M.hidden&&!M.sub&&!m._calm){ var seen=false; if(!M.aggro&&d<ZR151.NOTICE_T[L]*T){ try{ seen=MX.sees(A,m,P.x,P.y); }catch(e){} if(seen){ M.aggro=true; m._r151call=1; } }
      if(!M.aggro&&sc._r151fight>now&&d<ZR151.SOUND_T*T){ M.aggro=true; }
      if(M.aggro&&d<14*T){ var see=seen; if(!see)try{ see=MX.sees(A,m,P.x,P.y); }catch(e){} if(see)M._chaseT=Math.max(M._chaseT||0,ZR151.GIVEUP[L]); }
      if(m._r151call){ m._r151call=0; alive.forEach(function(o){ if(o!==m&&o._m&&!o._m.aggro&&!o._m.hidden&&Math.hypot(o.x-m.x,o.y-m.y)<ZR151.CALL_T*T){ o._m.aggro=true; o._m._chaseT=Math.max(o._m._chaseT||0,ZR151.GIVEUP[L]); } }); } }
    // the sprint
    if(ZR151.SPRINT&&m._spdK){ var S=m._spr||(m._spr={st:'cruise',t:0,cd:Math.random()*2}); S.t-=dt; S.cd-=dt; var slow=/lumber|still|charge|guard|perch|ambush|disguise/.test(m._r151mv||'')||(m._r151v||55)<40;
      if(S.st==='cruise'){ if(!slow&&S.cd<=0&&M.aggro&&d<6*T&&!m._r151hold){ var sees2=true; try{ sees2=MX.sees(A,m,P.x,P.y); }catch(e){} if(sees2){ S.st='sprint'; S.t=1.2+Math.random()*0.4; } } }
      else if(S.st==='sprint'&&S.t<=0){ S.st='winded'; S.t=1.2; try{ if(sc._floatText)sc._floatText(m.x,m.y-26,'💨','#dfe8f0'); }catch(e){} if(m.cont&&m.cont.setAlpha)try{ sc.tweens.add({targets:m.cont,alpha:0.75,duration:150,yoyo:true,repeat:3}); }catch(e){} }
      else if(S.st==='winded'&&S.t<=0){ S.st='cruise'; S.cd=4; } } });
  if(ZR151.STAIRS)ZR151.stairs(sc,alive,L,now); };
// the stairs: wardens, the crowd, the horn
ZR151.ring=function(sc,n,i,R){ var S=sc.stairsDownTile, T=TILE, cx=S.x*T+T/2, cy=S.y*T+T/2, a=(i/Math.max(1,n))*Math.PI*2+0.4; for(var k=0;k<8;k++){ var rr=R*(1+k*0.15), x=cx+Math.cos(a)*rr, y=cy+Math.sin(a)*rr; try{ if(!sc._canGoD||sc._canGoD(x,y))return {x:x,y:y}; }catch(e){ return {x:x,y:y}; } a+=0.5; } return {x:cx+Math.cos(a)*R,y:cy+Math.sin(a)*R}; };
ZR151.stairs=function(sc,alive,L,now){ var S=sc.stairsDownTile; if(!S||sc.isLastFloor)return; var T=TILE, cx=S.x*T+T/2, cy=S.y*T+T/2, dP=Math.hypot(sc.px-cx,sc.py-cy);
  // the wardens, chosen once per floor
  if(!sc._r151w){ sc._r151w=[]; var nW=ZR151.WARD[L]||0; if(nW){ var cand=alive.filter(function(m){ return !m._m.hidden; }).sort(function(a,b){ return Math.hypot(a.x-cx,a.y-cy)-Math.hypot(b.x-cx,b.y-cy); }).slice(0,nW);
      cand.forEach(function(m,i){ var h=ZR151.ring(sc,nW,i,T*1.6); m._r151ward=1; m._r151hold=h; m.x=h.x; m.y=h.y; if(m.cont)m.cont.setPosition(h.x,h.y); m.spawnX=h.x; m.spawnY=h.y; sc._r151w.push(m); }); } }
  // a warden leaves its post only for you close by
  sc._r151w.forEach(function(m){ if(m.dead||m.hp<=0)return; var d=Math.hypot(sc.px-m.x,sc.py-m.y); if(d<T*3){ if(m._r151hold){ m._r151h0=m._r151hold; m._r151hold=null; } } else if(!m._r151hold&&m._r151h0&&Math.hypot(sc.px-cx,sc.py-cy)>T*5)m._r151hold=m._r151h0; });
  // the horn, the first time you come in sight of the stairs
  if(!sc._r151horn&&dP<10*T){ var sees=false; try{ sees=MX.sees(MX.A(sc),{x:cx,y:cy,_m:{}},sc.px,sc.py); }catch(e){ sees=dP<6*T; } if(sees||dP<5*T){ sc._r151horn=1; var nH=ZR151.HORN[L]||0, w=sc._r151w.find(function(m){ return !m.dead&&m.hp>0; })||alive.filter(function(m){ return Math.hypot(m.x-cx,m.y-cy)<8*T; })[0];
      if(nH&&w){ var I=sc._initData||{}, sid=(sc._site&&sc._site.id)||I.siteId||'site', ps=sc.worldScene&&sc.worldScene.playerState, Sh=ps?(ps.r151shout||(ps.r151shout={})):{}, n=Sh[sid]||0;
        try{ if(sc._floatText)sc._floatText(w.x,w.y-40,n<ZR151.SHOUTS?'"Guard the door!"':'📯','#ffd0a0'); }catch(e){} if(n<ZR151.SHOUTS){ Sh[sid]=n+1; try{ showNotif('📯 A horn at the stairs — "Guard the door!"','#ffb080'); }catch(e){} }
        try{ if(typeof ZSFX!=='undefined')ZSFX.play('horn'); }catch(e){}
        alive.filter(function(m){ return !m._m.aggro&&!m._r151ward&&!m._m.hidden; }).sort(function(a,b){ return Math.hypot(a.x-cx,a.y-cy)-Math.hypot(b.x-cx,b.y-cy); }).slice(0,nH).forEach(function(m){ m._m.aggro=true; m._m._chaseT=ZR151.GIVEUP[L]; m._r151crowd=1; }); } } }
  // the crowd: chasers make for the stairs while you are near them
  var nC=ZR151.CROWD[L]||0; if(!nC)return; var near=dP<9*T, chasers=alive.filter(function(m){ return !m._r151ward&&(m._m.aggro||m._r151crowd); }).sort(function(a,b){ return Math.hypot(a.x-cx,a.y-cy)-Math.hypot(b.x-cx,b.y-cy); }).slice(0,nC);
  alive.forEach(function(m){ if(m._r151ward)return; var on=near&&chasers.indexOf(m)>=0&&Math.hypot(sc.px-m.x,sc.py-m.y)>T*1.6; if(on){ if(!m._r151cs){ var i=chasers.indexOf(m); m._r151cs=ZR151.ring(sc,chasers.length,i+0.5,T*1.1); } m._r151hold=m._r151cs; } else if(m._r151cs){ m._r151hold=null; m._r151cs=null; } }); };
// a fight makes noise
setTimeout(function(){ if(typeof _heroHitMonster==='function'){ var h0=_heroHitMonster; _heroHitMonster=function(scene){ try{ if(scene&&ZR151.site(scene))scene._r151fight=(scene._r151t||0)+1.5; }catch(e){} return h0.apply(this,arguments); }; }
  if(typeof DungeonScene==='undefined')return; var P=DungeonScene.prototype, u0=P.update; P.update=function(t,dt){ var r=u0.apply(this,arguments); try{ ZR151.tick(this,Math.min(0.1,(dt||16)/1000)); }catch(e){ if(!ZR151._warned){ ZR151._warned=1; console.warn('r151 tick',e); } } return r; }; },0);
// the stairs stay shut while the wardens hold them (Wayfarer: down to one; Shieldbearer and Ragnarök: none)
if(typeof ZRUSH!=='undefined'){ (function(){ var b0=ZRUSH.blocked; ZRUSH.blocked=function(sc){ var r=b0.apply(this,arguments); if(r||!ZR151.on||!ZR151.STAIRS)return r; var L=ZR151.lv(), W=(sc._r151w||[]).filter(function(m){ return m&&!m.dead&&m.hp>0; }); if(W.length>(ZR151.WARD_OK[L]===undefined?99:ZR151.WARD_OK[L]))return W; return null; };
  ZRUSH.LV.forEach(function(v,i){ v.chase=ZR151.GIVEUP[i]; v.boost=1; }); })(); }      /* the chase lasts 6/10/14/20 s; the old bursts give way to the sprint */
// the new-format stairs (walk onto them, 27zzg) heed the crowd and the wardens too — they did not ask ZRUSH before
(function(){ if(typeof ZS147G==='undefined'||!ZS147G.stairs||typeof ZRUSH==='undefined')return; var s0=ZS147G.stairs; ZS147G.stairs=function(sc){ try{ if(ZR151.on&&ZR151.STAIRS&&sc._pzArm&&!sc._pzGo&&!sc.isLastFloor&&sc.stairsDownTile&&!(ZS147G.sealed&&ZS147G.sealed(sc))){ var T=ZS147G.T(), d=sc.stairsDownTile;
      if(Math.abs(sc.px-(d.x*T+T/2))<T*0.5&&Math.abs(sc.py-(d.y*T+T/2))<T*0.55){ var B=ZRUSH.blocked(sc); if(B){ if(!sc._r151said||Date.now()-sc._r151said>3500){ sc._r151said=Date.now(); var W=(sc._r151w||[]).filter(function(m){ return m&&!m.dead&&m.hp>0; }).length;
            showNotif(W&&B.some(function(m){ return m._r151ward; })?'🛡 The wardens hold the stairs — '+W+' still stand. Beat them'+(ZR151.WARD_OK[ZR151.lv()]?' (all but one)':'')+' to go down.':'⚔ The monsters crowd the stairs — '+B.length+' are on you here. Thin them out (or lose them) to push through.','#ff9a70'); } return; } } } }catch(e){} return s0.apply(this,arguments); }; })();
// the Tome: what changed for the monsters inside
if(typeof Tome!=='undefined'&&Tome.entry){ var _r151te=Tome.entry; Tome.entry=function(cat,id){ var E=_r151te.apply(this,arguments); try{ if(E&&E.lines&&cat==='monster'&&!/^boss_/.test(id)&&ZR151.on&&ZR151.SPD&&typeof MON_BY_ID!=='undefined'&&MON_BY_ID[id]){ var R=MON_BY_ID[id], m={kit:MX.kit(id),def:{spd:MX.stats(R).spd}}, E2=ZR151.eff(m);
      if(E2.v>0)E.lines.push(['Inside','In adventure sites, forges and Muspelheim it moves at about '+Math.round(ZR151.remap(E2.v)*(ZR151.DK[ZR151.lv()]||1))+' (you walk at 150). '+(/lumber|still|charge|guard|perch|ambush|disguise/.test(E2.mv)||E2.v<40?'It does not sprint.':'Close by it sprints, then stands winded a moment — that is when it takes 30 % more.')]); } }catch(e){} return E; }; }
// ── GLORY (✓ glory_load): each adventure site cleared remembers the difficulties it was cleared at (ps.glory[siteId] = [0..3]); the
// load-game screen shows the tally beside each saved game. (Clearing a site again at another difficulty comes with the site screen.)
var ZGLORY={ on:true, EMO:['⭐','🌟','🛡️','🐉'],
  pic:function(n){ var ids=['glory_a'+n]; for(var i=0;i<ids.length;i++){ try{ var u=typeof Z2!=='undefined'&&Z2.pic&&Z2.pic(ids[i]); if(u)return u; }catch(e){} } return null; },
  mark:function(n,px){ var u=ZGLORY.pic(n); return u?'<img src="'+u+'" alt="" style="width:'+px+'px;height:'+px+'px;vertical-align:middle">':'<span style="font-size:'+Math.round(px*0.8)+'px;vertical-align:middle">'+ZGLORY.EMO[n-1]+'</span>'; },
  sites:function(wd){ return ((wd&&wd.sites)||[]).filter(function(S){ return S.type==='tower'||S.type==='dungeon'||S.mage||S.castle||S.bonus; }); },
  record:function(ws){ var ps=ws&&ws.playerState, wd=ws&&ws.wd; if(!ZGLORY.on||!ps||!wd||typeof ZJOUR==='undefined'||!ZJOUR.siteDone)return; var G=ps.glory||(ps.glory={}), L=ZR151.lv();
    ZGLORY.sites(wd).forEach(function(S){ var id=S.id; if(G[id]&&G[id].length)return; try{ if(ZJOUR.siteDone(ps,S))G[id]=[L]; }catch(e){} }); },
  tally:function(G){ var n=[0,0,0,0]; Object.keys(G||{}).forEach(function(k){ (G[k]||[]).forEach(function(d){ if(d>=0&&d<4)n[d]++; }); }); return n; } };
setTimeout(function(){ if(typeof WorldScene==='undefined')return; var P=WorldScene.prototype, u0=P.update; P.update=function(t,dt){ var r=u0.apply(this,arguments); try{ this._glT=(this._glT||0)+(dt||16); if(this._glT>2000){ this._glT=0; ZGLORY.record(this); } }catch(e){} return r; }; },0);
if(typeof ZSave!=='undefined'&&ZSave.info){ (function(){ var i0=ZSave.info; ZSave.info=function(id,slot){ var I=i0.apply(this,arguments); try{ if(I&&!I.broken){ var raw=ZSave.store.get(ZSave.slotKey(id,slot)), s=raw&&JSON.parse(raw); I.glory=ZGLORY.tally(s&&s.glory); } }catch(e){} return I; }; })(); }
if(typeof ZProfilesUI!=='undefined'&&ZProfilesUI.slotLine){ (function(){ var s0=ZProfilesUI.slotLine; ZProfilesUI.slotLine=function(I){ var h=s0.apply(this,arguments); try{ if(ZGLORY.on&&I&&!I.broken&&I.glory&&I.glory.some(function(x){ return x>0; }))h+='<span class="zp-glory" title="Adventure sites cleared at each difficulty: Hearthside, Wayfarer, Shieldbearer, Ragnarök" style="display:inline-flex;gap:8px;margin-left:8px;align-items:center">'+I.glory.map(function(c,i){ return '<span style="opacity:'+(c?1:0.35)+'">'+ZGLORY.mark(i+1,18)+' '+c+'</span>'; }).join('')+'</span>'; }catch(e){} return h; }; })(); }
if(typeof ZTL150!=='undefined')ZTL150.on=false;      /* round 151: the title in layers waits for Kris's ✓ (the base repaint left a ghost of the fox and turned the mill into a tower) — the still painting shows */
