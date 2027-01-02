// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzz8-r175g.js — ZB175, round 175g: the first ten minutes as Proposal B, "ready in the village, then out" (Kris, Lab First 10:
// ║ "keep proposal B … don't change how and where brask, pia and corr do their first lessons"; on the play-test: "if the wolf comes after
// ║ oswin teaching you to swing, we need to make sure oswin leads you to the wolf before leading you to the guild hall; if elder runa's
// ║ runestones come after the guild hall, we should have as one of the first tasks, before the 3 quests, and show the marker on the map";
// ║ P1, P2, P3 "yes"; the sword's gold: "bigger wolf reward").
// ║  1. Oswin on the Green: walk, three swings — then HE LEADS YOU to the sheep pen (he walks ahead, waits for you) and stands by for the
// ║     wolf. The shepherd pays 40 gold for the lamb.
// ║  2. Oswin walks you to his guild. His first talk: "ready your kit" — three in the village will teach you, in any order:
// ║     ① the iron sword (the shepherd's gold pays for it) → Brask: the combo and the perfect block;
// ║     ② Tumbler Pia: her pins, the roll and the roll-counter;
// ║     ③ your twin at the library: the Tome and the Saga → the Hall of Deeds.
// ║     Elder Runa comes first: the first row of the journal, the gold arrow and a pin on the map.
// ║  3. All three done: "come back to me". Oswin's second talk sends you BEYOND THE WALL — his purse at the camp (→ Iva) and Nell's net
// ║     (→ Rolf) — with the sigil-stone line, then the first goal card.
// ║  The journal shows "Ready in the village" (5 rows) and "Beyond the wall" (2). Old saves keep their flow. Switch: ZB175.on.
// ║  P1: Oswin's camp is placed on purpose ≈ 46 tiles out on the east road (the Overturned Merchant Cart, c1_osw) — it was 144.
// ║  P2: after the village the arrow takes the nearest open sigil quarter of the realm, the boss dungeon last.
// ║  P3: Pia stands at a fixed spot past the north end of the village on the old town (her spot used the window's height).
// ═══════════════════════════════════════════════════════════════════════
var ZB175={ on:true, SHEP:40, TWIN_MS:12*60*1000,
  st:function(ps){ return ZF170.st(ps); },
  isB:function(ps){ return ZB175.on&&ps&&ZF170.st(ps).b===1; },
  price:function(){ return (typeof ITEMS!=='undefined'&&ITEMS.iron_sword&&ITEMS.iron_sword.buy)||35; },
  runa:function(ws){ return (ws._villageNPCs||[]).find(function(n){ return n.id==='vf_elder'; }); },
  ready:function(ps){ var S=ZF170.st(ps); return {runa:ps.walk==='done', arm:!!S.arm, roll:!!ps.canRoll, twin:(S.twin||0)>=2}; },
  allReady:function(ps){ var r=ZB175.ready(ps); return r.runa&&r.arm&&r.roll&&r.twin; },
  door:function(ws,t){ var b=ZF170.bld(ws,t), d=b&&ZF170.door(b); return d; },
  // ── 1 · Oswin leads you to the wolf ──
  wolfNow:function(ws){ var ps=ws.playerState, S=ZF170.st(ps); if(typeof ZFWIN==='undefined'||!ZFWIN.on)return false; S.n=1; ps.walk='wolf'; ps.firstWin=1; ZWALK._fsaid=1;
    if(typeof ZLES!=='undefined')ZLES.teach('map',true);
    var O=ZWALK.spawn(ws), P=ZFWIN.pen(ws); if(O){ O.path=ZWALK.route(ws,{x:O.x,y:O.y},{x:P.x+TILE*2,y:P.y+TILE*3}); O.i=0; O.wait=false; }
    ZF170.say(ZOSW_NAME(),'Ha! A fine arm — but listen… the sheep! A wolf at the lambs, by the pen east of the Green. Follow me — quick!',{id:'npc_guild',icon:'📜'}); return true; },
  stepWolf:function(ws,dt){ var O=ZWALK._ow; if(!O||O.ws!==ws||!O.im||!O.im.active)return; var P=ws.player, dP=Math.hypot(P.x-O.x,P.y-O.y), moving=false, busy=typeof _anyModalOpen==='function'&&_anyModalOpen();
    /* Jan 1 (Kris: "oswin didn't come close to the shepard and sheep this time like he did before. he needs to come close like he did before when
       battling the wolf"): he stopped dead wherever he was the moment the fight began (firstWin 2) - a player who ran ahead left him on the Green.
       Now he keeps coming once the wolf is fought, faster, no waiting, all the way to his place by the pen */
    var fight=(ws.playerState.firstWin||0)>=2;
    if(O.path&&!busy){ if(fight)O.wait=false; else if(dP>TILE*7)O.wait=true; else if(dP<TILE*3)O.wait=false;
      if(O.wait){ O.t+=dt; if(O.t>6){ O.t=0; showNotif('Master Oswin waits for you — follow him to the sheep pen','#ffe9a8'); } }
      else { var tg=O.path[O.i]; if(tg){ var dx=tg.x-O.x, dy=tg.y-O.y, L=Math.hypot(dx,dy), s=ZWALK.SPD*(fight?1.7:1.15)*dt; if(L<=s){ O.x=tg.x; O.y=tg.y; O.i++; } else { O.x+=dx/L*s; O.y+=dy/L*s; O.im.setFlipX(dx<0); } moving=true; } else O.path=null; } }
    else if(dP<TILE*8)O.im.setFlipX(P.x<O.x);
    var bob=moving?Math.abs(Math.sin(Date.now()/110))*2:0; O.im.setPosition(O.x,O.y+12-bob).setDepth(WR_DEPTH(O.y)); if(O.tag)O.tag.setPosition(O.x,O.y-44-bob); O.npc.x=O.x; O.npc.y=O.y; },
  // ── 2 · the first talk: ready your kit ──
  first:function(ws){ var ps=ws.playerState, S=ZF170.st(ps); ps.oswin=(ps.oswin||0)+1; if(typeof ZLES!=='undefined')ZLES.teach('guild',true); S.err=1; S.b=1; S.t0=Date.now();
    var L=['Sit, sit — my knees have done their walking for today. Every road out of this village is shut by something — a tower, a dungeon, a thing in the dark. I keep the list, and you will clear it. But not today, and not as you are.',
      'Before you set foot past the wall, ready your kit. Three in this village will teach you — go to them in any order.',
      'One: the iron sword at the village shop — '+ZB175.price()+' gold; the shepherd\'s purse will cover it. Then cross the Green to Brask at the armory. He will show you how a blade is really swung, and how a shield turns a blow.',
      'Two: Tumbler Pia keeps her meadow just up the north road. Learn her roll — a quick tumble out of harm\'s way. Out there it will save your skin more often than any sword.',
      'Three: your twin is at the library with two things you will need out there — the Tome and the Saga.',
      'When all three are done, come back to me, and your true quests begin. But before anything — Elder Runa wants you at the Runestone on the Green.'];
    ZF170.says(ZOSW.NAME,L,{id:ZOSW.ID,icon:'📜'},function(){ ZOSW.journal(ws); }); },
  // ── 3 · back to Oswin: beyond the wall ──
  second:function(ws){ var ps=ws.playerState, S=ZF170.st(ps); ps.oswin=(ps.oswin||0)+1; ZOSW.give(ws); S.out=1; S.back=2;
    var C=ZOSW.camp(ws), cn=C?'the '+C.T.name+', a camp on the road east of the village':'a camp on the road east of the village';
    var L=['There — that is a fighter standing in my hall. Now: two small jobs beyond the wall, and each one ends back in this village.',
      'One: '+cn+' — its guards took my purse, fifty gold, and something else besides. Beat every guard, then Tab at the chest. Keep the gold. Take whatever else is in there to Iva the jeweler.',
      'Two: Old Nell at the pier lost her net to the lake\'s far shore. Two skeletons stand over it. Bring it back to her — she pays, and she has friends.',
      'And after that, your true quests. Each realm\'s Tower is sealed, and only that realm\'s sigil stone opens it. No one will hand you one: the stone lies broken in four, and each quarter is won by the realm\'s other challenges. Find them, and the Tower is yours.',
      'It is all in your journal. Go.'];
    ZF170.says(ZOSW.NAME,L,{id:ZOSW.ID,icon:'📜'},function(){ S.goalDue=1; ZOSW.journal(ws); }); },
  remind:function(ws){ var ps=ws.playerState, r=ZB175.ready(ps), a=[]; if(!r.runa)a.push('Elder Runa is waiting for you at the Runestone');
    if(!r.arm)a.push(ZF170.st(ps).sw||ZF170.has(ps,'iron_sword')?'Brask at the armory has not seen that sword of yours yet':'the iron sword at the shop, then Brask at the armory');
    if(!r.roll)a.push('Tumbler Pia, up the north road, has her roll to teach you'); if(!r.twin)a.push('your twin is waiting at the library');
    ZF170.says(ZOSW.NAME,['Not yet. '+a.join('; ').replace(/^./,function(c){ return c.toUpperCase(); })+'. Then come back to me.'],{id:ZOSW.ID,icon:'📜'}); },
  // ── each half second ──
  tick:function(){ try{ if(!ZB175.on||typeof ZF170==='undefined')return; var ws=ZF170.ws(); if(!ws||!ws.player||!ws.playerState||!ws.sys||!ws.sys.isActive()||ws.wd&&ws.wd.islKey)return; var ps=ws.playerState, S=ZF170.st(ps);
    // the shepherd pays for the lamb (a new game's flow)
    if(S.n&&!S.shep&&(ps.firstWin||0)>=4){ S.shep=1; ps.gold=(ps.gold||0)+ZB175.SHEP; if(ws._emitUI)ws._emitUI(); setTimeout(function(){ showNotif('🐑 The shepherd runs up and presses '+ZB175.SHEP+' gold into your hand: "For my lamb — bless you!"','#ffe9a8'); },2200); }
    if(!ZB175.isB(ps)||S.out)return;
    if(!S.twin&&ps.walk==='done')S.twin=1;      /* the library is open from the start of the errands; the card comes later */
    if(S.twin===1&&!S.twinCard&&ps.walk==='done'&&((S.arm&&ps.canRoll)||Date.now()-S.t0>ZB175.TWIN_MS)&&!ZF170.busy(ws)){ S.twinCard=1; var O=ZF170.twinName(ps);
      if(typeof ZCARD!=='undefined'){ var o={who:O.name,icon:'📚',title:'Your twin',text:'"Brask\'s blade and Pia\'s roll already? Then come to the library — there are two things you need before you go out there. Across from our house!"',cls:'zc-hint zc-drill',ms:16000,now:true}; ZCARD.show(o); if(typeof ZHELP!=='undefined'&&ZHELP.add)ZHELP.add(o); } }
    if(!S.back&&ZB175.allReady(ps)&&S.hallGo!==1&&!ZF170.busy(ws)){ S.back=1;
      if(typeof ZCARD!=='undefined')ZCARD.show({who:ZOSW_NAME(),icon:'📜',title:'Ready',text:'"Brask, Pia and your twin all tell me the same thing: you are ready. Come back to my guild — your true quests begin."',cls:'zc-hint zc-drill',ms:16000,now:true}); }
  }catch(e){ if(!ZB175._err){ ZB175._err=1; console.warn('ZB175',e); } } },
  // ── the gold arrow before you go out ──
  target:function(ws){ var ps=ws.playerState, S=ZF170.st(ps), d;
    if(ps.walk==='runa'){ var R=ZB175.runa(ws); if(R)return {x:R.x,y:R.y,t:'Elder Runa, by the Runestone'}; }
    if(!ZB175.isB(ps)||S.out||ps.walk!=='done'||(ps.completedQuests||[]).length)return null;      /* once a site is done you are past the first steps, whatever the flags say */
    if(S.back===1){ d=ZB175.door(ws,'guild'); if(d)return {x:d.x,y:d.y,t:'Master Oswin, at the guild — your true quests'}; }
    if(!S.sw&&!ZF170.has(ps,'iron_sword')){ d=ZB175.door(ws,'shop'); if(d)return {x:d.x,y:d.y,t:'The iron sword — the village shop'}; }
    if(!S.arm){ d=ZB175.door(ws,'armory'); if(d)return {x:d.x,y:d.y,t:'Brask, at the armory'}; }
    if(!ps.canRoll&&typeof ZROLL!=='undefined'){ if(ps.rollQ===1){ var L=(ZROLL.pins||[]).filter(function(p){ return !p.got; }); if(L.length){ var P=ws.player, n=L.slice().sort(function(a,b){ return Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y); })[0]; return {x:n.x,y:n.y,t:'Pia\'s juggling pins ('+L.length+' left)'}; } }
      var N=ZROLL.npc||(ZROLL.spot&&ZROLL.spot(ws)); if(N)return {x:N.x,y:N.y,t:'Tumbler Pia, on her meadow'}; }
    if(S.twin===1){ d=ZB175.door(ws,'library'); if(d)return {x:d.x,y:d.y,t:'Your twin, at the library'}; }
    return null; },
  // ── the journal: ready in the village, then beyond the wall ──
  rows:function(ws){ var ps=ws.playerState, S=ZF170.st(ps), r=ZB175.ready(ps);
    var L=[{id:'b_runa',t:'Elder Runa at the Runestone',sub:'on the Green — wake the stone with her',done:r.runa},
      {id:'b_sword',t:'The iron sword, then Brask at the armory',sub:S.sw||ZF170.has(ps,'iron_sword')?'Brask, across the Green: the combo and the perfect block':'the village shop, '+ZB175.price()+' gold — then Brask',done:r.arm},
      {id:'b_roll',t:'Tumbler Pia\'s roll',sub:ps.canRoll?'the roll (Alt) is yours':ps.rollQ===1?'her three juggling pins, on the meadow':'her meadow, just up the north road',done:r.roll,trk:'roll'},
      {id:'b_twin',t:'Your twin at the library',sub:'the Tome and the Saga',done:r.twin}];
    if(!S.out)L.push({id:'b_back',t:'Back to Master Oswin',sub:S.back?'at his guild — your true quests begin':'when the four above are done',done:false});
    return L; }
};
setTimeout(function(){ if(typeof ZF170==='undefined')return;
  // 1 · the wolf: Oswin leads you
  var wn0=ZF170.wolfNow; ZF170.wolfNow=function(ws){ if(ZB175.on)return ZB175.wolfNow(ws); return wn0.apply(this,arguments); };
  if(typeof ZWALK!=='undefined'){ var sp0=ZWALK.step; ZWALK.step=function(ws,dt){ var ps=ws&&ws.playerState; if(ZB175.on&&ps&&ps.walk==='wolf')return ZB175.stepWolf(ws,dt); return sp0.apply(this,arguments); }; }
  // 2–3 · his two talks, and what he says between them
  var f0=ZF170.first; ZF170.firstA=f0; ZF170.first=function(ws){ if(ZB175.on)return ZB175.first(ws); return f0.apply(this,arguments); };
  if(typeof ZOSW!=='undefined'){ var ot0=ZOSW.talk; ZOSW.talk=function(ws){ var ps=ws.playerState, S=ZF170.st(ps); if(ZB175.isB(ps)&&!S.out&&ps.oswin){ if(ZB175.allReady(ps))return ZB175.second(ws); return ZB175.remind(ws); } return ot0.apply(this,arguments); }; }
  // the old "all three errands → your twin" step is Proposal A's; B has its own (ZB175.tick)
  var ck0=ZF170.check; ZF170.check=function(ws){ var ps=ws&&ws.playerState; if(ps&&ZB175.isB(ps))return; return ck0.apply(this,arguments); };
  // the arrow
  if(typeof ZJOUR!=='undefined'&&ZJOUR.target){ var jtb=ZJOUR.target; ZJOUR.target=function(ws){ ws=ws||ZF170.ws(); try{ var ps=ws&&ws.playerState; if(ZB175.on&&ps&&ws._newGame&&(ps.walk===undefined||ps.walk==='hi'||ps.walk==='wolf')){ var O=ZWALK._ow;
        if(ps.walk==='wolf'&&(ps.firstWin||0)>=2&&typeof ZFWIN!=='undefined'){ var Pp=ZFWIN.pen(ws); return {x:Pp.x+TILE*6,y:Pp.y+TILE*3,t:'Help the lamb at the sheep pen'}; }
        return O?{x:O.x,y:O.y,t:'Master Oswin'}:{x:(CENTER_X+0.5)*TILE,y:(CENTER_Y+0.5)*TILE,t:'The Green'}; } }catch(e){} return jtb.apply(ZJOUR,arguments); }; }      /* round 175g: no far sigil quarter on the arrow before the first walk, nor during the wolf */
  var tg0=ZF170.target; ZF170.target=function(ws){ var t=null; try{ t=ZB175.target(ws); }catch(e){} return t||tg0.apply(this,arguments); };
  if(typeof ZJOUR!=='undefined'){
    // Runa's step before any tracked quest (it was outranked by Oswin's purse)
    var sd0=ZJOUR.sideT; ZJOUR.sideT=function(ws){ ws=ws||ZJOUR.ws(); var ps=ws&&ws.playerState; if(ps&&ps.walk==='runa'){ var R=ZB175.runa(ws); if(R)return {x:R.x,y:R.y,t:'Elder Runa, by the Runestone'}; } return sd0.apply(this,arguments); };
    var sj0=ZJOUR.side; ZJOUR.side=function(ws){ var G=sj0.apply(this,arguments); try{ var ps=ws.playerState; if(!ZB175.isB(ps))return G;
        G.forEach(function(g){ if(g.n==='Oswin\'s first tasks'){ g.n='Beyond the wall'; g.L=g.L.filter(function(x){ return x.id!=='roll'; }); } }); G=G.filter(function(g){ return g.L.length; });
        G.unshift({n:'Ready in the village',L:ZB175.rows(ws)}); }catch(e){} return G; };
    // P2: the nearest open quarter of the realm first, its boss dungeon last
    var st0=ZJOUR.steps; ZJOUR.steps=function(ws){ var out=st0.apply(this,arguments); try{ var i=out.findIndex(function(s){ return !s.done; }); if(i<0||!/^sig\d_/.test(out[i].id))return out; var r=out[i].id.slice(3,4), j=i;
        while(j<out.length&&out[j].id.indexOf('sig'+r+'_')===0)j++; var P={x:(CENTER_X+0.5)*TILE,y:(CENTER_Y+0.5)*TILE};      /* measured from the village, so the order holds still as you walk */
        var blk=out.slice(i,j), open=blk.filter(function(s){ return !s.done; }), dist=function(s){ return s.S?Math.hypot((s.S.tx+1.5)*TILE-P.x,(s.S.ty+1.5)*TILE-P.y):1e12; };
        open.sort(function(a,b){ var da=a.id==='sig'+r+'_1'?1:0, db=b.id==='sig'+r+'_1'?1:0; return da-db||dist(a)-dist(b); });
        var nb=blk.filter(function(s){ return s.done; }).concat(open); out=out.slice(0,i).concat(nb,out.slice(j));
        var cur=out.findIndex(function(s){ return !s.done; }); out.forEach(function(s,k){ s.n=k+1; s.cur=k===cur; s.state=s.done?'done':k===cur?'cur':(cur>=0&&k<=cur+2?'next':'later'); }); }catch(e){} return out; }; }
  // the map's pins: Runa, and the next step of getting ready
  if(typeof ZCURQ!=='undefined'&&ZCURQ.side){ var cs0=ZCURQ.side; ZCURQ.side=function(ws){ var out=cs0.apply(this,arguments); try{ var ps=ws.playerState;
      if(ps.walk==='runa'||ps.walk==='stone'){ var R=ZB175.runa(ws); if(R)out.unshift({id:'b_runa',x:R.x,y:R.y,ic:'ᛟ',title:'Elder Runa',sub:'the Runestone on the Green — before anything'}); }
      else if(ZB175.isB(ps)&&!ZF170.st(ps).out){ var t=ZB175.target(ws); if(t&&!(/Pia/.test(t.t)&&out.some(function(q){ return q.id==='roll'; })))out.unshift({id:'b_next',x:t.x,y:t.y,ic:'🎒',title:'Ready in the village',sub:t.t}); } }catch(e){} return out; }; }
},700);
(function(){
  // P3: Pia at a fixed spot past the north end of the old town (not "a screen north" of the Green)
  if(typeof ZROLL!=='undefined'&&ZROLL.spot){ var rs0=ZROLL.spot; ZROLL.spot=function(ws){ if(!ZB175.on||typeof VILLAGE_RMAX==='undefined'||VILLAGE_RMAX>=50||!ws||!ws.wd)return rs0.apply(this,arguments);
      var x=(CENTER_X+3)*TILE, y=(CENTER_Y-29)*TILE; for(var r=0;r<7;r++)for(var a=0;a<8;a++){ var nx=x+Math.round(Math.cos(a*0.785)*r)*TILE, ny=y+Math.round(Math.sin(a*0.785)*r)*TILE; if(ws._canGo(nx,ny,null))return {x:nx,y:ny}; } return {x:x,y:y}; }; }
  // P1: Oswin's camp on the east road, ≈ 46 tiles out (the nearest first-realm chest camp east of the village, so ZOSW.camp picks it)
  if(typeof WorldScene!=='undefined'&&WorldScene.prototype._initCamps){ var ic0=WorldScene.prototype._initCamps; WorldScene.prototype._initCamps=function(rng){ var g=ic0.apply(this,arguments);
      try{ if(ZB175.on&&typeof CAMP_TYPES!=='undefined'){ var self=this, T0=(CAMP_TYPES[1]||[]).filter(function(T){ return T.id==='overturned_cart'; })[0]||(CAMP_TYPES[1]||[]).filter(function(T){ return T.r&&T.r.k==='chest'; })[0], spot=null;
          var ok=function(tx,ty){ for(var yy=-2;yy<=2;yy++)for(var xx=-2;xx<=2;xx++){ var t=self.tiles[ty+yy]&&self.tiles[ty+yy][tx+xx]; if(t===undefined||ALWAYS_BLOCKED.has(t)||!self._canGo((tx+xx+0.5)*TILE,(ty+yy+0.5)*TILE,null))return false; } return !self._camps.some(function(c){ return Math.hypot(c.tx-tx,c.ty-ty)<12; }); };
          for(var r=0;r<10&&!spot;r++)for(var dy=-r;dy<=r&&!spot;dy++)for(var dx=-r;dx<=r;dx++){ if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue; var tx=CENTER_X+46+dx, ty=CENTER_Y-3+dy; if(ok(tx,ty)){ spot=[tx,ty]; break; } }
          if(T0&&spot){ var DZ=typeof ZDiff!=='undefined'&&ZDiff.cur(), aa=DZ&&DZ.alphaAt; if(DZ)DZ.alphaAt=99;      /* the first camp: no Alpha among its guards */
            try{ this._makeCamp(1,spot[0],spot[1],T0,'c1_osw',new PRNG(WORLD_SEED+175),g||{1:0,2:0,3:0,4:0}); } finally{ if(DZ)DZ.alphaAt=aa; } } } }catch(e){ console.warn('ZB175 camp',e); }
      return g; }; }
})();
setInterval(ZB175.tick,500);
// ── G1 (Kris, Lab Fixes: "go for G1 directly"): each side site has a guardian of its own ──────────────────────────────────────────────────────
// Its name, more health (×1.6) and more reward than the elite it replaces; the elite's figure stands in until its painting is in (r175g.txt,
// sc_sg175_1–6: the twelve guardians, two forms each). Switch: ZG175.on.
var ZG175={ on:true, HP:1.6, G:{"s1_b_elven_library": ["s1g5_elven_library", "Quillmoth, the Page Warden"], "s1_b_pale_keep": ["s1g5_pale_keep", "Sir Hollowhelm, the Pale Warden"], "s1_b_mushroom_forest": ["s1g5_mushroom_forest", "Mother Mireshroom"], "s2_b_moonglass": ["s2g5_moonglass", "Lunara, the Glass Heron"], "s2_b_crystal_grotto": ["s2g5_crystal_grotto", "Gemback, the Crystal Crab"], "s2_b_root_hollow": ["s2g5_root_hollow", "Gnarlroot, the Hollow King"], "s3_b_sky_cloister": ["s3g5_sky_cloister", "Galewing, the Cloister Griffin"], "s3_b_rivendell": ["s3g5_rivendell", "The Dusk Herald"], "s3_b_pillared_hall": ["s3g5_pillared_hall", "Pillarbane, the Stone Colossus"], "s4_b_reflecting_hall": ["s4g5_reflecting_hall", "Ashmirror, the Still Wraith"], "s4_b_boulder_field": ["s4g5_boulder_field", "Rumblehide, the Boulder Tortoise"], "s4_b_spiral_chasm": ["s4g5_spiral_chasm", "Coilmaw, the Ember Wyrm"]},
  key:function(siteId,sec){ var g=ZG175.G[siteId]; if(!g||typeof _bonusMiniBossKey!=='function')return null; var k='sg_'+siteId; if(typeof MDEFS==='undefined')return null; if(MDEFS[k])return k;
    var ek=_bonusMiniBossKey(sec); if(!ek||!MDEFS[ek])return null; var e=MDEFS[ek];
    MDEFS[k]=Object.assign({},e,{name:g[1],hp:Math.round(e.hp*ZG175.HP),xp:Math.round((e.xp||0)*1.5),gMin:Math.round((e.gMin||0)*1.5),gMax:Math.round((e.gMax||0)*1.5),boss:true,elite:true,sideGuardian:g[0]});
    try{ if(typeof BA!=='undefined'&&typeof BOSS_ART!=='undefined'&&BA.of(ek)&&!BOSS_ART[k])BOSS_ART[k]=BA.of(ek); }catch(e){}      /* the elite's painted figure stands in */
    return k; } };
(function(){ if(typeof DungeonScene==='undefined')return; var gb0=DungeonScene.prototype._getBossKey; DungeonScene.prototype._getBossKey=function(){ try{ if(ZG175.on&&this._isBonus&&!this._isIsland){ var k=ZG175.key(this.siteId,this.siteSection); if(k)return k; } }catch(e){} return gb0.apply(this,arguments); }; })();
