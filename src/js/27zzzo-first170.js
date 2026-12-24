// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzo-first170.js — round 170: THE FIRST TEN MINUTES, REMADE (Kris, Lab r168: "i liked all the first 10 minutes proposals, let's go for them").
// ║  A new game now runs:
// ║   1. Master Oswin on the Green: walk, three swings (as before) — and, the moment the third swing lands, the WOLF at the sheep pen (≈2:30,
// ║      it was ≈4:30, after the guild). The lamb, the wood shield, the second wolf, as before (21v2).
// ║   2. Oswin walks you from the pen to his guild. Inside: his words, the THREE ERRANDS, each through a building, and a FIRST GOAL CARD
// ║      ("Free the Gildenmark — its sigil stone has four quarters", with the four places).
// ║   3. Elder Runa at the Runestone: her words, then YOU wake the stone (Tab at it).
// ║   4. The errands (any order): the iron sword at the shop → Tilda sends you next door → Brask at the ARMORY (the sword combo and the
// ║      perfect block, 21t r_sword / r_parry); Oswin's purse at the east camp → a gem in a goblin's crude ring → Iva the JEWELER prises it
// ║      out (an emerald, yours); Old Nell's net → "Rolf owes me a cup" → the TAVERN (a filled cup, free).
// ║   5. All three done (or 25 minutes on): your twin waits at the LIBRARY — the Tome and the Saga — then walks you to the Hall of Deeds.
// ║   6. Leaving the village: Tumbler PIA waves from her meadow on the north road.
// ║   And, for every save, each place gets its moment the first time it matters: the STABLEHAND at 200 gold, the WATCHMAN on the first
// ║   night, the RELIC HALL keeper with your first relic, your twin at the CRYPT door after your first guardian, a FAIRY at the village
// ║   Runestone with your first familiar, HALLVARD the steward with the first slate of the village fund when realm 1's tower falls.
// ║  Also this round: the gold by kind of site (Kris ✓ p_gold), Mira's workshop opens when Mira is freed (Kris: "let's just have mira's
// ║  workshop open after you free mira"), Odin and Freya name the souls still bound after the end (Kris on p_dragon), and a harbour's long
// ║  dock that would run over land or an island turns to face the open water to the right, down the coast (Kris on r168 docks).
// ║ ps.f170 = {n: new-game flow, sw, arm, gem, jew, cup, tav, twin, pia, stab, watch, relic, crypt, fairy, hall, odin, t0}.  Switch: ZF170.on.
// ═══════════════════════════════════════════════════════════════════════
var ZF170={ on:true, TWIN_MS:25*60*1000, VILLAGE_R:26,
  ws:function(){ try{ return game.scene.getScene('World'); }catch(e){ return null; } },
  st:function(ps){ return ps.f170||(ps.f170={}); },
  say:function(who,t,o,done){ o=o||{}; if(typeof ZDLG!=='undefined'&&ZDLG.on){ ZDLG.say(who,t,{id:o.id,icon:o.icon,done:done}); return; } if(typeof showNotif==='function')showNotif((o.icon||'💬')+' '+who+': "'+t+'"','#ffe9a8'); if(done)setTimeout(done,0); },
  says:function(who,L,o,done){ var i=0, nx=function(){ if(i>=L.length){ if(done)done(); return; } ZF170.say(who,L[i++],o,nx); }; nx(); },
  inVillage:function(ws){ return ws&&ws.player&&Math.hypot(ws.player.x/TILE-CENTER_X,ws.player.y/TILE-CENTER_Y)<ZF170.VILLAGE_R; },
  busy:function(ws){ if(typeof ZDLG!=='undefined'&&ZDLG.open)return true; if(typeof _anyModalOpen==='function'&&_anyModalOpen())return true; if(typeof ZCUT!=='undefined'&&ZCUT.isOpen&&ZCUT.isOpen())return true; var ps=ws.playerState; if(typeof ZSQ!=='undefined'&&ZSQ.hold&&ZSQ.hold(ps))return true; return false; },
  has:function(ps,id){ return (ps.inventory||[]).indexOf(id)>=0||!!(ps.equip&&Object.keys(ps.equip).some(function(k){ return ps.equip[k]===id; })); },
  bld:function(ws,type){ return ((ws.wd&&ws.wd.buildings)||[]).find(function(b){ return b.type===type; }); },
  door:function(b){ return b?{x:b.worldX+Math.floor(b.w/2)*TILE+TILE/2,y:b.worldY+b.h*TILE+TILE/2}:null; },
  twinName:function(ps){ return typeof ZTWIN!=='undefined'&&ZTWIN.other?ZTWIN.other(ps):{name:'your twin',ch:null}; },
  // ── 1 · the wolf right after the three swings ──
  wolfNow:function(ws){ var ps=ws.playerState, S=ZF170.st(ps); if(typeof ZFWIN==='undefined'||!ZFWIN.on)return false; S.n=1; ps.walk='wolf'; ps.firstWin=1; if(typeof ZWALK!=='undefined')ZWALK._fsaid=1;
    if(typeof ZLES!=='undefined')ZLES.teach('map',true); if(typeof ZWALK!=='undefined')ZWALK.unspawn(ws);
    ZF170.say(ZOSW_NAME(),'Ha! A fine arm — but listen… the sheep pen, east of the Green — a wolf at the lambs! Go! I am right behind you. (B opens your map any time; the gold arrow on your little map points the way.)',{id:'npc_guild',icon:'📜'}); return true; },
  // ── 2 · Oswin's first words at the guild, the errands and the goal card ──
  first:function(ws){ var ps=ws.playerState, T=ZOSW.tq(ps), S=ZF170.st(ps); ps.oswin=(ps.oswin||0)+1; if(typeof ZLES!=='undefined')ZLES.teach('guild',true); ZOSW.give(ws); S.err=1; S.t0=Date.now();
    var C=ZOSW.camp(ws), cn=C?'the '+C.T.name+', a camp on the road east of the village':'a camp on the road east of the village';
    var L=['Sit, sit — my knees have done their walking for today. Every road out of this village is shut by something — a tower, a dungeon, a thing in the dark. I keep the list. You will clear it. But first, three small jobs, and each one will show you a part of this village.',
      'One: '+cn+' — its guards took my purse, fifty gold, and something else besides. Beat every guard, then Tab at the chest. Keep the gold. Take whatever else is in there to Iva the jeweler.',      /* round 175f play-test: you have 6 gold after the wolf, so the purse comes before the sword */
      'Two: with that gold, buy the iron sword at the village shop — '+((typeof ITEMS!=='undefined'&&ITEMS.iron_sword&&ITEMS.iron_sword.buy)||35)+' gold. Then cross the Green to Brask at the armory. He will show you how a blade is really swung, and how a shield turns a blow.',
      'Three: Old Nell at the pier lost her net to the lake\'s far shore. Two skeletons stand over it. Bring it back to her — she pays, and she has friends.',
      'And before you go far: Tumbler Pia keeps her meadow just up the north road. Learn her roll — a quick tumble out of harm\'s way. Out there it will save your skin more often than any sword.',      /* round 175e (Kris: "master oswin should just tell you about tumbler pia during his first dialogues with you in the quest hall") */
      'When you feel at home with your blade and your kit, your true quests begin. Each realm\'s Tower is sealed, and only that realm\'s sigil stone opens it. No one will hand you one: the stone lies broken in four, and each quarter is won by the realm\'s other challenges. Find them, and the Tower is yours.',      /* round 175: round 174's line (21u ZOSW.talk) never reached a NEW game — this first talk replaces that one */
      'It is all in your journal. And before anything — Elder Runa wants you at the Runestone on the Green.'];
    ZF170.says(ZOSW.NAME,L,{id:ZOSW.ID,icon:'📜'},function(){ S.goalDue=1; ZOSW.journal(ws); }); },
  goal:function(ws){ var ps=ws.playerState, S=ZF170.st(ps); if(S.goal)return; S.goal=1; if(typeof ZCARD==='undefined')return;
    var o={who:'Your first goal',icon:'🗿',title:'Free the Gildenmark',cls:'zc-hint zc-drill',ms:26000,now:true,
      text:'The Gildenmark\'s sigil stone has four quarters. Win each one: the boss dungeon (its guardian gives the realm\'s mount), one mage tower, one side site, and the familiar isle across the harbor. With all four the realm\'s tower opens — and the builder held inside it.',
      keys:'Q · the journal shows each quarter as you win it'}; ZCARD.show(o); if(typeof ZHELP!=='undefined'&&ZHELP.add)ZHELP.add(o); },      /* shown on screen (a drill-style card skips the Help list), and kept in the Help list (?) too */
  // ── 3 · Runa: you wake the stone yourself ──
  runa:function(ws,R){ var ps=ws.playerState, H=ps.hero==='f'?'Zola':'Zoldor';
    var L=['There you are, '+H+'. The Runestone woke for you and your twin the night the lake gave you to us. No one else has ever made it hum.',
      'Out in the land stand smaller stones cut the same way: waystones. Wake one and you can travel to it from any other you have woken — this village stone is always awake.',
      'Go on — put your hand on it. Tab, right here beside me.'];
    ZF170.says('Elder Runa',L,{id:'vf_elder'},function(){ R.talk=null; R._walk=0; ps.walk='stone'; ZF170._stone={x:R.x,y:R.y}; }); },
  stoneTab:function(ws){ var ps=ws.playerState; if(ps.walk!=='stone')return false; var R=(ws._villageNPCs||[]).find(function(n){ return n.id==='vf_elder'; }), P=R?{x:R.x,y:R.y}:ZF170._stone; if(!P||Math.hypot(ws.player.x-P.x,ws.player.y-P.y)>TILE*3.2)return false;
    if(ws._floatText)ws._floatText(ws.player.x,ws.player.y-40,'ᛟ The Runestone hums under your hand','#b8fff2'); if(typeof ZSFX!=='undefined')try{ ZSFX.play('sfx_waystone'); }catch(e){}
    if(typeof ZLES!=='undefined')ZLES.teach('waystone',true); if(typeof ZWALK!=='undefined'){ ZWALK.done(ps); ZWALK.go(ws,'done'); }
    setTimeout(function(){ ZF170.say('Elder Runa','There — it knows your hand. Now go: Oswin\'s errands are in your journal, and the stones will always bring you home.',{id:'vf_elder'}); },400); return true; },
  // ── 4 · the errands, building by building ──
  enter:function(ws,b){ var ps=ws&&ws.playerState; if(!ps||!b)return; var S=ZF170.st(ps), t=b.type, T=ZOSW.tq(ps);
    if(t==='shop'&&S.err&&!S.sw&&!ZF170.has(ps,'iron_sword'))S.inShop=1;
    if(t==='armory'&&S.err&&!S.arm&&(S.sw||ZF170.has(ps,'iron_sword'))){ S.arm=1; S.sw=1; setTimeout(function(){ ZF170.says('Brask the Armorer',['So Oswin sent you. Let me see you hold that iron — no, from the shoulder. Swing, and when the blade comes back a ring of runes shines round you: strike on that ring and the blows chain into a combo.',
      'And the shield — anyone can hide behind one. Raise it at the very last moment, just as the blow lands, and it turns the blow back into them: a perfect block. Practice on the next wolf you meet.'],{id:'npc_armory'},function(){ ZF170.check(ws); }); },300); }
    if(t==='jeweler'&&S.gem===1){ S.gem=2; S.jew=1; ps.inventory=ps.inventory||[]; ps.inventory.push('gem_emerald'); if(ws._emitUI)ws._emitUI();
      setTimeout(function(){ ZF170.says('Iva the Jeweler',['A goblin\'s ring? Bent tin and spit. But the stone… hold still.','There — an emerald, set free. Keep it: the blacksmith works gems into blades, and I cut and sell them here. Every realm has its own stones; elites and Alphas carry them, and sites give them for their first clear.'],{id:'npc_jeweler'},function(){ showNotif('🟢 Iva gives you the Emerald (worth 120 g — or the start of a lightning blade at the forge)','#9fe8a0'); ZF170.check(ws); }); },300); }
    if(t==='tavern'&&S.cup===1){ S.cup=2; S.tav=1; ps.inventory=ps.inventory||[]; ps.inventory.push('cup_filled'); ps.hp=ps.maxHp; if(ws._emitUI)ws._emitUI();
      setTimeout(function(){ ZF170.says('Rolf the Innkeeper',['Nell sent you? Then the cup\'s on the house — she\'s fed this village for twenty years.','Drink here and you\'re mended and stronger for a while; or fill a cup and carry it — drink it in a tight spot. Rest here for ten gold and your next fights teach you double.'],{id:'npc_tavern'},function(){ showNotif('🍶 Rolf gives you a filled cup — drink it any time (I) for health and strength','#44ddff'); ZF170.check(ws); }); },300); }
    if(t==='library'&&S.twin===1)S.libIn=1; },
  tick:function(){ try{ if(!ZF170.on)return; var ws=ZF170.ws(); if(!ws||!ws.player||!ws.playerState||!ws.sys||!ws.sys.isActive()||ws.wd&&ws.wd.islKey)return; var ps=ws.playerState, S=ZF170.st(ps), T=ZOSW.tq(ps);
    // a new game's flow (the skipped lessons too); the stone step never waits for ever (walk away or four minutes: Runa's lesson as a note)
    if(S.n===undefined&&ws._newGame&&['hi','move','attack','follow'].indexOf(ps.walk)>=0)S.n=1;
    if(ps.walk==='stone'&&!(S.b===1&&typeof ZST1223!=='undefined'&&ZST1223.on)){ if(!S.stoneT)S.stoneT=Date.now(); if(Math.hypot(ws.player.x/TILE-CENTER_X,ws.player.y/TILE-CENTER_Y)>40||Date.now()-S.stoneT>240000){ if(typeof ZLES!=='undefined')ZLES.teach('waystone',true); showNotif('ᛟ Elder Runa\'s lesson: lay your hand on a waystone (Tab) to wake it — from any waystone you can travel to every one you have woken.','#b8fff2'); if(typeof ZWALK!=='undefined'){ ZWALK.done(ps); ZWALK.go(ws,'done'); } } }
    // the wolf done → Oswin walks you from the pen to the guild
    if(ps.walk==='wolf'&&(ps.firstWin||0)>=4&&!ZF170.busy(ws)){ ps.walk='follow'; if(typeof ZWALK!=='undefined'){ ZWALK._fsaid=1; ZWALK.spawn(ws); setTimeout(function(){ try{ ZWALK.lead(ws); }catch(e){} },300); } }
    // the sword bought (in the shop: Tilda sends you next door)
    if(S.err&&!S.sw&&ZF170.has(ps,'iron_sword')){ S.sw=1; ZF170.say('Tilda the Shopkeeper','A fine first blade! Now cross the Green — Brask at the armory, on the west side, will teach you to swing it properly.',{id:'npc_shop'}); }
    if(S.err&&T.camp===3&&!S.gem){ S.gem=1; }
    if(S.err&&T.net===3&&!S.cup){ S.cup=1; }
    ZF170.check(ws);
    if(S.goalDue&&!S.goal&&!(typeof ZDLG!=='undefined'&&ZDLG.open)){ var mq=document.getElementById('modal-quests'); if(!mq||mq.style.display==='none')ZF170.goal(ws); }      /* the goal card once the journal is closed (opening a window closes a card) */
    if(ZF170.busy(ws))return;
    ZF170.moments(ws); }catch(e){ if(!ZF170._err){ ZF170._err=1; console.warn('first170',e); } } },
  // all three errands (or 25 minutes) → your twin at the library
  check:function(ws){ var ps=ws.playerState, S=ZF170.st(ps); if(!S.err||S.twin)return; var all=S.arm&&S.jew&&S.tav, late=S.t0&&Date.now()-S.t0>ZF170.TWIN_MS;
    if(!(all||late))return; if(typeof ZDLG!=='undefined'&&ZDLG.open)return; S.twin=1; var O=ZF170.twinName(ps);
    if(typeof ZCARD!=='undefined'){ var o={who:O.name,icon:'📚',title:'Your twin',text:'"'+(all?'All three of Oswin\'s errands? Already? ':'')+'Come to the library — there are two things you need before you go out there. Across from our house!"',cls:'zc-hint zc-drill',ms:16000,now:true}; ZCARD.show(o); if(typeof ZHELP!=='undefined'&&ZHELP.add)ZHELP.add(o); } },
  twinTalk:function(ws){ var ps=ws.playerState, S=ZF170.st(ps), O=ZF170.twinName(ps); S.twin=2;
    var L=['Finally! Sit. Two things, and then you can go and get yourself eaten.','This is the Tome — Esc, then the Tome. Every monster you meet, every place, every element and what beats what: it writes itself as you go. If something keeps killing you, read its page.',
      'And this is the Saga — your journal, Q. The story in order, and where you are in it. The gold arrow on your little map follows whatever you pick there.',
      'Now come on — I want to show you the Hall of Deeds. It\'s empty. It won\'t be for long.'];
    ZF170.says(O.name,L,{id:O.ch},function(){ try{ if(typeof Tome!=='undefined'&&Tome.open)Tome.open(); }catch(e){} S.hallGo=1; }); },
  hallWalk:function(ws){ var ps=ws.playerState, S=ZF170.st(ps); if(S.hallGo!==1||typeof ZHALL155==='undefined'||ws._h155t)return; if(!ZF170.inVillage(ws))return; S.hallGo=2;
    var d0=ZDLG.say; if(typeof ZDLG!=='undefined')ZDLG.say=function(n,t,o){ ZDLG.say=d0; return d0.call(ZDLG,n,'This way — the Hall of Deeds! Every place we clear gets woven into its tapestry. Come on!',o); };
    try{ ZHALL155.walk(ws); } finally{ if(typeof ZDLG!=='undefined')ZDLG.say=d0; } S.twin=3; },
  // ── the moments ──
  moments:function(ws){ var ps=ws.playerState, S=ZF170.st(ps), V=ZF170.inVillage(ws), O=ZF170.twinName(ps);
    if(S.hallGo===1&&!(typeof _anyModalOpen==='function'&&_anyModalOpen()))ZF170.hallWalk(ws);
    // Pia, as you leave for the first time after the errands began
    if(!S.pia&&(S.err||S.twin>=2||!S.n)&&ps.walk==='done'&&!ps.canRoll&&!(ps.rollQ>0)&&typeof ZROLL!=='undefined'&&ZROLL.npc){ var far=Math.hypot(ws.player.x/TILE-CENTER_X,ws.player.y/TILE-CENTER_Y);
      if(far>ZF170.VILLAGE_R-4&&Math.hypot(ws.player.x-ZROLL.npc.x,ws.player.y-ZROLL.npc.y)<TILE*30){ S.pia=1; S.piaT=Date.now();
        if(ws._floatText)ws._floatText(ZROLL.npc.x,ZROLL.npc.y-60,'👋','#ffd8a0');
        ZF170.say('Tumbler Pia','Hoi! You there — Oswin\'s new adventurer? Over here, on the meadow! Before you go anywhere, I can teach you something that keeps you alive out there.',{id:ZROLL.NPC}); } }
    if(S.pia===1&&(ps.rollQ>0||Date.now()-S.piaT>180000))S.pia=2;
    // the stablehand at 200 gold
    if(!S.stab&&V&&(ps.gold||0)>=200&&!((ps.ownedMounts||[]).indexOf('horse')>=0)){ S.stab=1; S.stabT=Date.now();
      ZF170.say('Hana the Stablehand','Two hundred gold jingling in that purse? I have a horse with your name on it! Come to the stables — M gets you on and off, and you will cross the Gildenmark at twice the pace.',{id:'npc_stables'}); }
    if(S.stab===1&&((ps.ownedMounts||[]).indexOf('horse')>=0||Date.now()-S.stabT>150000))S.stab=2;
    // the watchman, the first night
    if(!S.watch&&V&&ws._w162&&ws._w162.im&&ws._w162.im.visible){ S.watch=1; S.watchT=Date.now();
      ZF170.say('Corr the Watchman','Evening! I walk the lamps and call the hours. Night\'s when the wild things come bolder and the spirits of the bound walk. Your bed — Tab at it, in your house — sleeps you to morning. And listen for the bell: the clock tower rings my hours.',{id:'vf_guard'}); }
    // the Relic Hall keeper, your first relic, back in the village
    if(!S.relic&&V&&(ps.relics||[]).length>0&&ZF170.place(ws,'relic')){ S.relic=1; S.relicT=Date.now();
      ZF170.say('The Relic Keeper','Is that — a relic? From a site\'s vault! Bring it in, bring it in: every one you find goes on a stand in the Relic Hall, and every one makes you hardier — three more hearts\' worth of health each.',{id:'vf_keeper'}); }
    // your twin at the crypt door, after your first guardian
    if(!S.crypt&&V&&ZF170.guardian(ps)&&typeof ZECHO!=='undefined'&&ZECHO.spot){ S.crypt=1; S.cryptT=Date.now();
      ZF170.say(O.name,'You beat a guardian! Then come and see the crypt of echoes — the old door south-west of the Green. Its windows wake the guardians you\'ve beaten as echoes: fight them again for bronze, silver and gold runes. Just for the glory — and the practice.',{id:O.ch}); }
    // a fairy at the Runestone, your first familiar
    if(!S.fairy&&V&&(ps.ownedFamiliars||[]).length>0){ S.fairy=1; S.fairyT=Date.now(); var R=(ws._villageNPCs||[]).find(function(n){ return n.id==='vf_elder'; });
      if(R&&ws._floatText)ws._floatText(R.x+30,R.y-50,'✨','#cfe8ff');
      ZF170.say('A village fairy','Psst — down here! You have a familiar now! N chooses who fights beside you. We fairies wait by the waystones out in the realms: talk to us and we will set your familiar a trial — win it, and it learns a new trick.',{icon:'🧚'}); }
    // Hallvard and the first slate, once realm 1's tower falls
    if(!S.hall&&V&&(ps.completedQuests||[]).indexOf('s1_tower')>=0){ S.hall=1; S.hallT=Date.now();
      ZF170.says('Hallvard the Steward',['Hallvard, steward of Runeheim — the builder you freed asked me to find you. With the Gildenmark open, the traders will come, and the village can grow — if someone pays for it.',
        'I keep the village fund on Runa\'s board on the Green. The first slate is a barn for a thousand gold — more come with every realm you open. Every coin shows: the town grows round you.'],{icon:'🏛'}); }
    // Odin and Freya, after the end: the souls still bound
    if(ps.creditsSeen&&!S.odin&&V){ var fr=(ps.spiritsFreed||[]).length, cq=ps.completedQuests||[], left=(typeof ALL_MAIN_QUESTS!=='undefined'?ALL_MAIN_QUESTS:[]).filter(function(q){ return cq.indexOf(q)<0; }).length;
      if(fr<40||left>0){ S.odin=1; ZF170.says('Odin',['The spirits came home, and the lake is quiet. And yet — Freya, do you feel it?'],{icon:'👁'},function(){
        ZF170.says('Freya',[(fr<40?'Yes. '+(40-fr)+' souls still labor at the bindstones — the Binders who are left still hold them. ':'')+(left?'And '+left+' of the realms\' great deeds are still undone. ':'')+'Free them all, finish every deed — and the World Tree\'s own dragon will come to you. We will see to it.'],{icon:'🌸'}); }); } } },
  place:function(ws,lm){ return ((ws.wd&&ws.wd.props)||[]).some(function(p){ return p.o&&p.o.lm===lm; }); },
  guardian:function(ps){ return !!((ps.zst||{}).boss)||(ps.completedQuests||[]).some(function(q){ return /^s\d_/.test(q); }); },
  // the arrow: the next errand, then the original
  target:function(ws){ var ps=ws&&ws.playerState; if(!ps)return null; var S=ZF170.st(ps), b, now=Date.now();
    if(S.twin===1){ b=ZF170.bld(ws,'library'); if(b)return {x:ZF170.door(b).x,y:ZF170.door(b).y,t:'Your twin, at the library'}; }
    if(S.err&&!S.twin){ var T=ZOSW.tq(ps);
      if(S.sw&&!S.arm){ b=ZF170.bld(ws,'armory'); if(b)return {x:ZF170.door(b).x,y:ZF170.door(b).y,t:'Brask, at the armory'}; }
      if(S.gem===1){ b=ZF170.bld(ws,'jeweler'); if(b)return {x:ZF170.door(b).x,y:ZF170.door(b).y,t:'The gem — to Iva the jeweler'}; }
      if(S.cup===1){ b=ZF170.bld(ws,'tavern'); if(b)return {x:ZF170.door(b).x,y:ZF170.door(b).y,t:'Rolf\'s cup — the tavern'}; }
      if(!S.sw&&!ZF170.has(ps,'iron_sword')&&T.camp!==1&&T.net!==1&&T.net!==2){ b=ZF170.bld(ws,'shop'); if(b)return {x:ZF170.door(b).x,y:ZF170.door(b).y,t:'The iron sword — the village shop'}; } }
    var C=[];
    if(S.pia===1&&typeof ZROLL!=='undefined'&&ZROLL.npc)C.push([S.piaT||0,{x:ZROLL.npc.x,y:ZROLL.npc.y,t:'Tumbler Pia, on her meadow'}]);
    if(S.stab===1){ b=ZF170.bld(ws,'stables'); if(b)C.push([S.stabT||0,{x:ZF170.door(b).x,y:ZF170.door(b).y,t:'Hana, at the stables'}]); }
    if(S.crypt===1&&now-S.cryptT<120000&&typeof ZECHO!=='undefined'){ var P=ZECHO.spot(ws); if(P)C.push([S.cryptT,{x:P.x,y:P.y,t:'The crypt of echoes'}]); }
    if(S.relic===1&&now-S.relicT<120000){ var Rl=((ws.wd&&ws.wd.props)||[]).find(function(p){ return p.o&&p.o.lm==='relic'; }); if(Rl)C.push([S.relicT,{x:(Rl.x+Rl.w/2)*TILE,y:(Rl.y+Rl.h+1.5)*TILE,t:'The Relic Hall'}]); }
    if(S.hall===1&&now-S.hallT<150000&&typeof ZECO!=='undefined'&&ZECO.boardSpot){ var Bp=ZECO.boardSpot(); C.push([S.hallT,{x:Bp.x,y:Bp.y,t:'The village fund, on Runa\'s board'}]); }
    if(C.length){ C.sort(function(a,b){ return b[0]-a[0]; }); return C[0][1]; }
    return null; }
};
setTimeout(function(){ if(!ZF170.on)return;
  // the three swings now bring the wolf (new games on the full walk only)
  if(typeof ZWALK!=='undefined'){ var wt0=ZWALK.tick; ZWALK.tick=function(){ try{ var ws=ZWALK.ws(), ps=ws&&ws.playerState; if(ps&&ps.walk==='attack'&&(ZWALK._hits||0)>=3&&!ps.lessonsOff&&!ZFWIN.hasShield(ps)){ if(typeof ZLES!=='undefined')ZLES.teach('move',true); ZWALK._hits=0; if(ZF170.wolfNow(ws))return; } if(ps&&(ps.walk==='wolf'||ps.walk==='stone'))return; }catch(e){} return wt0.apply(this,arguments); };
    var wl0=ZWALK.line; ZWALK.line=function(ws){ var ps=ws&&ws.playerState; if(ps&&ps.walk==='stone')return 'Tab at the Runestone beside Elder Runa — wake it'; return wl0.apply(ZWALK,arguments); };
    var wr0=ZWALK.runa; ZWALK.runa=function(ws,R){ if(ZF170.st(ws.playerState).n)return ZF170.runa(ws,R); return wr0.apply(this,arguments); };
    var wg0=ZWALK.go; ZWALK.go=function(ws,step){ if(step==='runa'&&ws&&ws.playerState&&ZF170.st(ws.playerState).n)ZF170.st(ws.playerState).n=2; return wg0.apply(this,arguments); }; }
  // the line under the little map while the wolf is on (21v2 covers firstWin 1–3); the stone step's arrow
  if(typeof ZJOUR!=='undefined'&&ZJOUR.target){ var jt0=ZJOUR.target; ZJOUR.target=function(ws){ ws=ws||ZF170.ws(); try{ var ps=ws&&ws.playerState; if(ps&&ps.walk==='stone'){ var R=(ws._villageNPCs||[]).find(function(n){ return n.id==='vf_elder'; }); if(R)return {x:R.x,y:R.y,t:'The Runestone'}; }
      if(ps&&!(ps.firstWin>=1&&ps.firstWin<=3)){ var t=ZF170.target(ws); if(t)return t; } }catch(e){} return jt0.apply(ZJOUR,arguments); }; }
  // Oswin's first words (the new game's flow)
  if(typeof ZOSW!=='undefined'){ var ot0=ZOSW.talk; ZOSW.talk=function(ws){ var ps=ws.playerState, T=ZOSW.tq(ps); if(ZF170.st(ps).n&&!ps.oswin&&!T.camp&&!T.net)return ZF170.first(ws); return ot0.apply(this,arguments); };
    var on0=ZOSW.nell; ZOSW.nell=function(ws){ var ps=ws.playerState, T=ZOSW.tq(ps), was=T.net, S=ZF170.st(ps); if(S.err&&was===2){ T.net=3; ps.gold=(ps.gold||0)+ZOSW.PAY; if(ws._emitUI)ws._emitUI(); S.cup=1;
        ZF170.says('Old Nell the Fisher',['My net! Twenty years it\'s fed this village, and I thought it gone. Here — fifty gold, and don\'t argue.','And go and tell Rolf at the tavern that Nell sent you. He owes me a cup, and you\'ve earned it.'],{id:'vf_fisher'}); return; } return on0.apply(this,arguments); };
    var cd0=ZOSW.campDone; ZOSW.campDone=function(ws,C){ var ps=ws.playerState, T=ZOSW.tq(ps), was=T.camp; var r=cd0.apply(this,arguments); try{ var S=ZF170.st(ps); if(S.err&&was===1&&T.camp===3){ S.gem=1; setTimeout(function(){ showNotif('💍 …and under the purse, a goblin\'s crude ring with a green stone jammed in it. Iva the jeweler will know what to do with it.','#9fe8a0'); },1600); } }catch(e){} return r; }; }
  // into a building: the errands
  if(typeof WorldScene!=='undefined'){ var P=WorldScene.prototype, eb0=P._enterBuilding; P._enterBuilding=function(b){ try{ ZF170.enter(this,b); }catch(e){} return eb0.apply(this,arguments); }; }
  // the library: your twin's two things
  if(typeof BuildingScene!=='undefined'){ var B=BuildingScene.prototype, ni0=B._npcInteract; B._npcInteract=function(){ try{ var ws=this.worldScene, ps=ws&&ws.playerState; if(this.building&&this.building.type==='library'&&ps&&ZF170.st(ps).twin===1&&this._imap&&this._imap.twinHere&&!(typeof ZTGB!=='undefined'&&ZTGB.canTeach(ps)))return ZF170.twinTalk(ws); }catch(e){} return ni0.apply(this,arguments); }; }
  // Tab at the Runestone
  document.addEventListener('keydown',function(e){ if(e.key!=='Tab'||!ZF170.on)return; if(typeof _anyModalOpen==='function'&&_anyModalOpen())return; if(typeof ZDLG!=='undefined'&&ZDLG.open)return; var ws=ZF170.ws(); if(ws&&ws.player&&ws.sys.isActive()&&ZF170.stoneTab(ws)){ e.preventDefault(); e.stopImmediatePropagation(); } },true);
  // gold by kind of site (Kris ✓ p_gold): the boss sites half again, the mage towers and castles three quarters (≈ the same total, estimate)
  if(typeof ZECO!=='undefined'&&ZECO.prize){ var pz0=ZECO.prize; ZECO.KIND170={boss:1.5,vault:1,island:1,castle:0.75,mage:0.75}; ZECO.prize=function(scene,kind,first){ var g=pz0.apply(this,arguments); var k=ZECO.KIND170[kind]; return k?Math.round(g*k/5)*5:g; }; }
  // Mira's workshop opens when Mira is freed (realm 2's tower); a save that already used it keeps it
  if(typeof ZMIRA!=='undefined'&&ZMIRA.open){ var mo0=ZMIRA.open; ZMIRA.freed=function(ps){ return (ps&&ps.completedQuests||[]).indexOf('s2_tower')>=0; };
    ZMIRA.open=function(ps){ if(!ps)return false; if(ZMIRA.freed(ps))return true; return mo0.apply(this,arguments)&&!!Object.keys(ps.traysMade||{}).length; }; }
},300);
setInterval(ZF170.tick,500);
// the docks (Kris, r168: "2nd one is terrible as the dock goes over an island. put it off to the right at 0 degrees … it doesn't need to be touching the
// harbor, and can be slightly clockwise down the coast"): a harbour's dock is laid only where its whole width runs over open water; when the straight
// way out is not clear, it faces right (0°) from the first spot down the coast where it is.
if(typeof ZR167!=='undefined'&&ZR167.docks){ ZR167.docks=function(ws){ if(!ZR167.on||!ws||!ws.wd||!ws.tiles||typeof ZH163==='undefined')return; var Z=typeof _scn==='function'?_scn():null; if(!Z||!Z.has('dk3_long'))return;
  var Q=ws._h163; if(!Q||!Q.s)return; var M=ws._r167d||(ws._r167d={}), TL=TILE, ps=ws.playerState;
  var wet=function(x,y){ var t=ws.tiles[y]&&ws.tiles[y][x]; return ZH163.water(ws,x,y)||t===T.BRIDGE; };
  var clear=function(x0,y0,hx,hy,len){ for(var k=0;k<=len;k++)for(var w=-1;w<=1;w++){ var x=Math.round(x0+hx*k+(hy?w:0)), y=Math.round(y0+hy*k+(hx?w:0)); if(!wet(x,y))return false; } return true; };
  (ws.wd.sites||[]).forEach(function(S){ if(S.type!=='harbor')return; var H=Q.s[S.id]; if(!H)return; var st=ZH163.stage(ps,S), cur=M[S.id];
    [H.dock,H.boat].forEach(function(o){ if(o&&o.setVisible&&o.visible)o.setVisible(false); });
    if(cur&&cur.st===st&&cur.im&&cur.im.scene)return; if(cur&&cur.im){ try{ cur.im.destroy(); }catch(e){} }
    var a=S.angle||0, hx=Math.round(Math.cos(a)), hy=Math.round(Math.sin(a)); if(!hx&&!hy)hy=1; var cx=S.tx+1, cy=S.ty+1, want=ZR167.LEN[st]||6.5, len=Math.ceil(want);
    var bx=cx+hx*3, by=cy+hy*3, ok=clear(bx,by,hx,hy,len);
    if(!ok){ var found=null, D4=[[1,0],[0,1],[-1,0],[0,-1]];
      for(var di=0;di<4&&!found;di++){ var dx=D4[di][0], dy=D4[di][1]; for(var r=0;r<=18&&!found;r++)for(var j=-r;j<=r&&!found;j++)for(var i=-r;i<=r&&!found;i++){ if(Math.max(Math.abs(i),Math.abs(j))!==r)continue; var x=cx+i, y=cy+j; if(!wet(x,y)&&wet(x+dx,y+dy)&&clear(x+dx,y+dy,dx,dy,len))found=[x+dx,y+dy,dx,dy]; } }
      if(found){ bx=found[0]; by=found[1]; hx=found[2]; hy=found[3]; ok=true; } }
    var used=len;
    var n=Math.hypot(hx,hy), ux=hx/n, uy=hy/n, x0=(bx+0.5-ux*0.7)*TL, y0=(by+0.5-uy*0.7)*TL, im=null, L=TL*(want+0.4), dep=ZR167.DEPTH.dock;
    if(!ok){ var run=0; for(var k=0;k<=want;k++){ if(!clear(cx+hx*3,cy+hy*3,hx,hy,k))break; run=k; } used=run; L=TL*(Math.max(3.5,run)+0.4); }
    if(!hx&&hy<0&&Z.has('dk3_long_n')){ var it=Z.META.items.dk3_long_n; im=Z.image(ws,'dk3_long_n',x0,y0,L/(it[4]*it[7]),dep,{shadow:false}); if(im)im.setOrigin(0.5,1-(5*(Z.RES||1))/im.height).setPosition(x0,y0); }
    else if(hx&&!hy&&Z.has('dk3_long_side')){ var it2=Z.META.items.dk3_long_side, m2=L/(it2[3]*it2[7]); im=Z.image(ws,'dk3_long_side',x0,y0,m2,dep,{shadow:false});
      if(im){ var z2=Z.size('dk3_long_side',it2[4]*it2[7]*m2), RS=Z.RES||1, lx=(im.width/2-z2.ax*RS)/im.width; im.setOrigin(hx>0?lx:1-lx,0.55).setPosition(x0,y0); if(hx<0)im.setFlipX(true); } }
    if(!im)im=ZR167.lay(ws,'dk3_long',x0,y0,ux,uy,L,dep);
    M[S.id]={st:st,im:im,at:[bx,by,hx,hy,used]}; }); }; }
