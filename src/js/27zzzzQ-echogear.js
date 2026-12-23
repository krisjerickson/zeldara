// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzQ-echogear.js — round 178: THE CRYPT'S ECHOES, GEAR AND A SANDBOX (Kris, Dec 21: "for the crypt and playing echoes of the
// ║ bosses, we should: 1. allow a choice before entering the boss echo for what equipment to use … previous gear (what you had when you
// ║ first defeated the boss); current gear; other setup (… your inventory, with a special button to press for "ready!") 2. echo's should be
// ║ sandboxed — you should be able to use food, potions, ammo and other items as you like during the echo, but they should come back to
// ║ your inventory when complete. Anything you gain during the echo, like gold, experience, etc., should be lost when you are complete").
// ║  1 · FIRST-DEFEAT GEAR: the moment a guardian falls for the first time (the 'boss' event, before its name goes into ps.bossSites),
// ║      everything worn is written to ps.bossGear[site] = {eq:{slot:item…}, lv, at, src:'first'}. A save from before this round has no
// ║      record for guardians already beaten: the next win against that guardian (a rematch at its site, or an echo) sets it
// ║      (src:'later' / 'echo'), and until then "Previous gear" is greyed with a word of why.
// ║  2 · THE CHOICE: every way into an echo (an alcove in the crypt, the rune well's list, a friend's challenge code) now goes through a
// ║      card: 1 · Previous gear · 2 · Current gear · 3 · Other setup (your pack opens with a "⚔ Ready!" bar on top; closing the pack
// ║      without Ready puts your gear back and the echo waits). Keys 1 / 2 / 3, Esc to leave it be.
// ║  3 · THE SANDBOX: just before the gear is changed, the whole playerState is copied into ps._echoSnap (a JSON string, so a save made
// ║      mid-echo carries it). When the echo ends — a win, a fall, or any other way out of its arena — every key is put back as it was,
// ║      and keys the echo made are dropped, except what the echo is for: its rune (medals, medalNames), best time (echoBest), the
// ║      gear records (bossGear) and the time of day (gday). So food, potions, ammo and gear come back; gold, XP, levels, Valour and
// ║      loot won there fade. A better rune still pays its gold bonus (Kris, Dec 21: "Keep the bonus"; ZEG.RUNE_GOLD=false lets it fade too).
// ║      A save made mid-echo (the tab closed in the arena) is put back the same way the next time it loads (_migrateSave).
// ║  4 · The Saga Retold carries ps.bossGear with the runes and bossSites it belongs to.
// ║ Switches: ZEG.on (all), ZEG.gear (the card), ZEG.sandbox (the restore), ZEG.RUNE_GOLD.
// ═══════════════════════════════════════════════════════════════════════
var ZEG={ on:true, gear:true, sandbox:true, RUNE_GOLD:true, phase:null, k:null, t0:0, live:0, runeGold:0, log:[],
  SLOTS:['lHand','rHand','mWeapon','body','shield','head','feet','pants','gauntlets','neck','back','spell','special','ring1','ring2','ring3','ring4','ring5','ring6','ring7','ring8','ring9','ring10'],
  SHOW:['lHand','rHand','mWeapon','body','shield','head','gauntlets','pants','feet','back','neck','spell'],
  KEEP:{medals:1,medalNames:1,echoBest:1,bossGear:1,gday:1,saveVersion:1,_savedAt:1,px:1,py:1,_echoSnap:1},       // what the echo may change for good
  SKIP:{exploredGrid:1,exploredGridArr:1,exploredBits:1,dungeonFog:1,_echoSnap:1,_seaState:1,_famWard:1,_famLastHp:1},   // never copied (big, typed or runtime-only)
  ws:function(){ try{ return game.scene.getScene('World'); }catch(e){ return null; } },
  ps:function(){ var ws=ZEG.ws(); return ws&&ws.playerState||null; },
  esc:function(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); },
  // ── 1 · the gear on the day a guardian first fell ──
  rec:function(ps,site,src){ if(!ps||!site)return; var G=ps.bossGear||(ps.bossGear={}); if(G[site])return; var eq={}, E=ps.equip||{};
    ZEG.SLOTS.forEach(function(s){ eq[s]=E[s]||null; }); G[site]={eq:eq,lv:ps.level||1,at:Date.now(),src:src}; },
  gearOf:function(ps,k){ var G=ps&&ps.bossGear&&ps.bossGear[k]; return G&&G.eq?G:null; },
  sum:function(eq){ var L=[]; ZEG.SHOW.forEach(function(s){ var id=eq&&eq[s], it=id&&typeof ITEMS!=='undefined'?ITEMS[id]:null; if(it)L.push((it.icon?it.icon+' ':'')+it.name); });
    var r=0; for(var i=1;i<=10;i++)if(eq&&eq['ring'+i]&&typeof ITEMS!=='undefined'&&ITEMS[eq['ring'+i]])r++; if(r)L.push('💍 '+r+' ring'+(r>1?'s':''));
    return L.length?L.join(' · '):'Nothing worn'; },
  // ── 3 · the sandbox ──
  snap:function(ps,k){ var o={}, skip=[]; Object.keys(ps).forEach(function(key){ if(ZEG.SKIP[key])return; var v=ps[key];
      if(typeof v==='function'||(v&&typeof ArrayBuffer!=='undefined'&&ArrayBuffer.isView&&ArrayBuffer.isView(v))){ skip.push(key); return; }
      try{ var j=JSON.stringify(v); if(j===undefined){ skip.push(key); return; } o[key]=JSON.parse(j); }catch(e){ skip.push(key); } });
    ps._echoSnap=JSON.stringify({v:1,k:k,at:Date.now(),ps:o,skip:skip}); },
  // put a playerState (live, or a save being loaded) back as the snapshot had it
  undo:function(ps,str){ var S=null; try{ S=JSON.parse(str); }catch(e){} if(!S||!S.ps)return false; var P=S.ps, skip={}; (S.skip||[]).forEach(function(k){ skip[k]=1; });
    Object.keys(P).forEach(function(key){ if(ZEG.KEEP[key])return; var a, b; try{ a=JSON.stringify(ps[key]); b=JSON.stringify(P[key]); }catch(e){} if(a!==b)ps[key]=P[key]; });
    Object.keys(ps).forEach(function(key){ if(key in P||ZEG.KEEP[key]||ZEG.SKIP[key]||skip[key]||key.charAt(0)==='_')return; delete ps[key]; });
    return true; },
  end:function(why){ var ws=ZEG.ws(), ps=ws&&ws.playerState; ZEG.phase=null; ZEG.k=null; ZEG._bar(false); if(!ps||!ps._echoSnap)return;
    if(ZEG.sandbox){ var gold=ZEG.runeGold; ZEG.undo(ps,ps._echoSnap); if(ZEG.RUNE_GOLD&&gold>0)ps.gold=(ps.gold||0)+gold; }
    delete ps._echoSnap; ZEG.runeGold=0; ZEG.log.push([Date.now(),why]);
    try{ if(typeof ZEV!=='undefined'&&ZEV.last)ZEV.last={spirits:(ps.spiritsFreed||[]).length,quests:(ps.completedQuests||[]).length,level:ps.level||1,spells:(ps.spellsLearned||[]).length,sec:Math.max.apply(null,(ps.unlockedSections||[1]).concat([1])),home:!!ps.spiritsHome}; }catch(e){}
    try{ if(ws._emitUI)ws._emitUI(); }catch(e){} try{ if(ws._save&&ws.player)ws._save(); }catch(e){} },
  // ── 2 · the choice ──
  siteOk:function(ws,k){ return !!(((ws&&ws.wd&&ws.wd.sites)||[]).find(function(x){ return x.id===k; })); },
  pick:function(k,go0){ var ws=ZEG.ws(), ps=ws&&ws.playerState; if(!ps)return go0(k);
    if(ps._echoSnap)ZEG.end('stale');      /* a sandbox left open: close it first */
    var old=document.getElementById('zecho-gear'); if(old)old.remove();
    var nm=(ps.bossSites||{})[k]||'the guardian', G=ZEG.gearOf(ps,k), why=G?(G.src==='first'?'What you wore when you first beat it':'What you wore when you last beat it')+(G.lv?' (level '+G.lv+')':'')+'.':'Not kept yet: you beat this guardian before the crypt began keeping gear. Your next win against it will set it.';
    var d=Z2.overlay('zecho-ui','<div class="ze-box zeg-box"><h2>🔔 The echo of '+ZEG.esc(nm)+'</h2><p class="zeg-sub">Choose the gear to face it with.</p>'+
      '<button class="zeg-o" data-c="prev"'+(G?'':' disabled')+'><b>1 · Previous gear</b><small>'+why+'</small>'+(G?'<span class="zeg-g">'+ZEG.esc(ZEG.sum(G.eq))+'</span>':'')+'</button>'+
      '<button class="zeg-o" data-c="cur"><b>2 · Current gear</b><small>What you wear now.</small><span class="zeg-g">'+ZEG.esc(ZEG.sum(ps.equip))+'</span></button>'+
      '<button class="zeg-o" data-c="set"><b>3 · Other setup</b><small>Your pack opens: change your gear, then press Ready!</small></button>'+
      '<p class="zeg-sb">The echo is a sandbox. Food, potions and arrows you use there come back to your pack, and gold, experience and loot you win there fade with it. Your rune and best time are kept.</p>'+
      '<div class="zhh-b"><button class="zeg-x">Leave it be</button></div></div>');
    d.id='zecho-gear';
    var close=function(){ window.removeEventListener('keydown',key,true); d.remove(); };
    var choose=function(c){ if(c==='prev'&&!G)return; close(); ZEG.start(k,c,go0); };
    var key=function(e){ var m={'1':'prev','2':'cur','3':'set'}[e.key]; if(e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); close(); return; } if(m){ e.preventDefault(); e.stopPropagation(); choose(m); } };
    window.addEventListener('keydown',key,true);
    d.querySelectorAll('.zeg-o').forEach(function(b){ b.onclick=function(){ choose(b.dataset.c); }; });
    d.querySelector('.zeg-x').onclick=close; },
  start:function(k,c,go0){ var ws=ZEG.ws(), ps=ws.playerState;
    if(!ZEG.siteOk(ws,k)){ if(typeof showNotif==='function')showNotif('That echo has gone quiet.','#aaa'); return; }
    if(ZEG.sandbox)ZEG.snap(ps,k); ZEG.k=k;
    if(c==='prev'){ var G=ZEG.gearOf(ps,k), E=ps.equip||(ps.equip={}); if(G)ZEG.SLOTS.forEach(function(s){ var id=G.eq[s]; E[s]=id&&typeof ITEMS!=='undefined'&&ITEMS[id]?id:null; }); }
    if(c==='set'){ ZEG.phase='set'; ZEG._go0=go0; ZEG.openPack(); return; }
    ZEG.launch(k,go0); },
  openPack:function(){ var ps=ZEG.ps(); try{ if(typeof updateInventoryModal==='function')updateInventoryModal(ps); var e=document.getElementById('modal-inventory'); if(e&&e.style.display==='none')toggleModal('inventory'); }catch(err){} ZEG._bar(true); },
  _bar:function(on){ var b=document.getElementById('zeg-ready'); if(!on){ if(b)b.remove(); return; } if(b)return; var m=document.querySelector('#modal-inventory .modal'); if(!m)return; var ps=ZEG.ps(), nm=ps&&(ps.bossSites||{})[ZEG.k]||'the guardian';
    b=document.createElement('div'); b.id='zeg-ready'; b.innerHTML='<span>🔔 <b>The echo of '+ZEG.esc(nm)+'</b><small>Change your gear, then press Ready! Close the pack to leave it be.</small></span><button class="zeg-go">⚔ Ready!</button>';
    var h=m.querySelector('.mhdr'); if(h&&h.nextSibling)m.insertBefore(b,h.nextSibling); else m.insertBefore(b,m.firstChild);
    b.querySelector('.zeg-go').onclick=function(ev){ ev.stopPropagation(); ZEG.ready(); }; },
  ready:function(){ if(ZEG.phase!=='set')return; var k=ZEG.k, go0=ZEG._go0; ZEG.phase='go'; ZEG._bar(false); try{ closeModal('inventory'); }catch(e){} ZEG.launch(k,go0); },
  cancel:function(){ ZEG.end('cancel'); if(typeof showNotif==='function')showNotif('🔔 Your gear is as it was. The echo waits in the crypt.','#bff8ff'); },
  launch:function(k,go0){ ZEG.phase='fight'; ZEG.k=k; ZEG.t0=Date.now(); ZEG.live=0;
    try{ if(typeof game!=='undefined'&&game.scene.getScene('CryptRoom')&&(game.scene.isActive('CryptRoom')||game.scene.isPaused('CryptRoom')))game.scene.stop('CryptRoom'); }catch(e){}
    // Dec 23 (merge check): the card and the pack pause the game, and Phaser will not put a paused scene to sleep — the village stayed awake and
    // its signs showed over the arena. So the pause is let go first, and the echo starts once the world runs (or sleeps) again; 2 s at most.
    var n=0, held=function(){ try{ return (typeof _PAUSE!=='undefined'&&_PAUSE.active)||game.scene.isPaused('World'); }catch(e){ return false; } },
      run=function(){ if(ZEG.phase!=='fight'||ZEG.k!==k)return; if(held()&&++n<40){ setTimeout(run,50); return; } ZEG.t0=Date.now(); ZEG._launching=true; try{ go0(k); }finally{ ZEG._launching=false; } };
    if(held()&&typeof _pauseSync==='function')_pauseSync(); run(); },
  // the watch: a pack closed without Ready; an arena left some other way
  tick:function(){ if(!ZEG.on)return; var ws=ZEG.ws(), ps=ws&&ws.playerState; if(!ps)return;
    if(ZEG._recovered&&ws.sys&&ws.sys.isActive()){ ZEG._recovered=false; if(typeof showNotif==='function')showNotif('🔔 An echo was left unfinished. Your pack is as it was before it.','#bff8ff'); }
    if(!ps._echoSnap)return;
    if(ZEG.phase==='set'){ var e=document.getElementById('modal-inventory'); if(!e||e.style.display==='none'){ ZEG.cancel(); return; } ZEG._bar(true); return; }
    if(ZEG.phase==='go')return;
    var D=null; try{ D=game.scene.getScene('Dungeon'); }catch(e2){} var live=D&&D.sys&&(D.sys.isActive()||D.sys.isPaused())&&D._inspect&&D._inspect.from==='echo';
    if(live){ ZEG.live=Date.now(); return; } if(document.querySelector('.zhearth'))return;
    if(Date.now()-Math.max(ZEG.t0||0,ZEG.live||0)>2500)ZEG.end('watch'); }
};
// 1 · the first fall: ahead of the crypt's own listener, so ps.bossSites still says whether it is the first
(function(){ if(typeof ZEV==='undefined')return; (ZEV.L.boss||(ZEV.L.boss=[])).unshift(function(d,ps){ if(!ZEG.on||!d||!d.site||!ps)return;
  if(d.echo){ if(!ZEG.gearOf(ps,d.site))ZEG.rec(ps,d.site,'echo'); return; }
  ZEG.rec(ps,d.site,(ps.bossSites||{})[d.site]?'later':'first'); }); })();
// 3 · a save made mid-echo comes back as it was before the echo
if(typeof _migrateSave==='function'){ var _zegMig=_migrateSave; _migrateSave=function(d){ d=_zegMig.apply(this,arguments); try{ if(ZEG.on&&ZEG.sandbox&&d&&d._echoSnap){ if(ZEG.undo(d,d._echoSnap))ZEG._recovered=true; delete d._echoSnap; } }catch(e){ console.warn('echo restore',e); } return d; }; }
if(typeof PAUSE_OVERLAYS!=='undefined'&&PAUSE_OVERLAYS.indexOf('zecho-gear')<0)PAUSE_OVERLAYS.push('zecho-gear');
// the alcove's "Face the echo" no longer puts the crypt away first: the gear card shows over the room, and the room goes when the echo starts
(function(){ if(typeof CryptRoomScene==='undefined')return; var W0=CryptRoomScene.prototype._wake;
  CryptRoomScene.prototype._wake=function(a){ if(!ZEG.on||!ZEG.gear)return W0.apply(this,arguments); var self=this, ps=this.worldScene.playerState, nm=ps.bossSites[a.k], L=ZCRYPT.LINES[(a.k.length+(ps.medals&&ps.medals[a.k]||0))%ZCRYPT.LINES.length];
    if(a.im)this.tweens.add({targets:a.im,alpha:1,duration:300,yoyo:true,repeat:2}); if(typeof ZSFX!=='undefined')try{ ZSFX.play('rune_wake'); }catch(e){}
    var go=function(){ try{ if(typeof ZDLG!=='undefined'&&ZDLG.close)ZDLG.close(); }catch(e){} ZECHO.go(a.k); };
    if(typeof ZDLG!=='undefined'&&ZDLG.on)ZDLG.say('The echo of '+nm,L,{icon:'🔔',extra:[{t:'⚔ Face the echo',f:go},{t:'Leave it be'}]}); else go(); }; })();
// after round 170b's own wrappers (500 ms), so these sit outside them: the card before the arena, the restore after the way out
setTimeout(function(){ if(typeof ZECHO==='undefined')return;
  var go0=ZECHO.go; ZECHO.go=function(k){ if(!ZEG.on||!ZEG.gear||ZEG._launching)return go0.apply(this,arguments); ZEG.pick(k,function(kk){ return go0.call(ZECHO,kk); }); };
  var lv0=ZECHO.leave; ZECHO.leave=function(){ try{ return lv0.apply(this,arguments); }finally{ ZEG.end('leave'); } };
  var dn0=ZECHO.done; ZECHO.done=function(d){ var ps=ZEG.ps(), g0=ps&&ps.gold||0, r=dn0.apply(this,arguments);
    try{ if(ps&&ps._echoSnap){ ZEG.runeGold=Math.max(0,(ps.gold||0)-g0); var T=document.querySelector('.zhearth .zh-box table'); if(T){
        if(!ZEG.RUNE_GOLD)[].forEach.call(T.querySelectorAll('tr'),function(tr){ if(/🪙/.test(tr.textContent))tr.remove(); });
        var tr=document.createElement('tr'); tr.innerHTML='<td>🔔</td><td>Your pack is as it was: what you used comes back, and what you won fades'+(ZEG.runeGold?(ZEG.RUNE_GOLD?', but the rune\'s gold is yours':' (the rune\'s gold too)'):'')+'.</td>'; T.appendChild(tr); } } }catch(e){}
    return r; };
},800);
setInterval(ZEG.tick,600);
// the Saga Retold keeps the gear records with the runes they belong to
setTimeout(function(){ if(typeof ZNGP==='undefined')return;
  var b0=ZNGP.begin; ZNGP.begin=function(){ var ps=ZEG.ps(), r=b0.apply(this,arguments); try{ var P=JSON.parse(localStorage.getItem(ZNGP.KEY)||'null'); if(P&&P.carry&&ps&&ps.bossGear){ P.carry.bossGear=ps.bossGear; localStorage.setItem(ZNGP.KEY,JSON.stringify(P)); } }catch(e){} return r; };
  var a0=ZNGP.apply; ZNGP.apply=function(ps){ var P=null; try{ P=JSON.parse(localStorage.getItem(ZNGP.KEY)||'null'); }catch(e){} var had=ps&&ps.ngp, r=a0.apply(this,arguments);
    try{ if(P&&P.carry&&P.carry.bossGear&&ps&&!had&&ps.ngp)ps.bossGear=P.carry.bossGear; }catch(e){} return r; };
},0);
if(typeof document!=='undefined')setTimeout(function(){ var st=document.createElement('style'); st.textContent=
  '.zeg-box{padding-top:16px!important}.zeg-sub{margin:0 0 8px;color:#cfe6ee}'+
  '.zeg-o{display:block;width:100%;text-align:left;margin:8px 0;padding:10px 12px;border-radius:10px;border:1px solid #3a3a5a;background:#181a2a;color:#e8eef6;cursor:pointer;font:inherit}'+
  '.zeg-o:hover:not(:disabled),.zeg-o:focus-visible{border-color:#6fe3f5;background:#1c2232}.zeg-o b{color:#ffe27a;font-size:16px}.zeg-o small{display:block;color:#b9c4d4;font-size:13px;margin-top:2px}'+
  '.zeg-g{display:block;font-size:13px;color:#cfe6ee;margin-top:4px}.zeg-o:disabled{opacity:.55;cursor:default}.zeg-sb{font-size:13px;color:#bff8ff;margin:10px 0 4px}'+
  '#zeg-ready{display:flex;gap:12px;align-items:center;justify-content:space-between;margin:0 0 10px;padding:10px 14px;border-radius:10px;background:linear-gradient(90deg,#14303a,#101c26);border:1px solid #6fe3f5;color:#e8eef6;font:14px/1.4 Georgia,serif}'+
  '#zeg-ready small{display:block;font-size:13px;color:#b9c4d4}#zeg-ready b{color:#bff8ff}'+
  '#zeg-ready .zeg-go{flex:none;font:bold 18px Georgia,serif;padding:9px 24px;border-radius:10px;border:2px solid #ffe27a;background:linear-gradient(180deg,#5a4410,#3a2a08);color:#ffe27a;cursor:pointer;animation:zegPulse 1.6s ease-in-out infinite}'+
  '@keyframes zegPulse{0%,100%{box-shadow:0 0 0 rgba(255,226,122,0)}50%{box-shadow:0 0 14px rgba(255,226,122,.55)}}';
  document.head.appendChild(st); },0);
