// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzv-town172.js — ZT172, round 172: the town re-laid and funded (Kris: "make sure to also build the updated town layout and progressions and
// ║ seasonal changes").
// ║  · The town at size B by quarter (07l VILLAGE_CORE, rings at 19 / 32, the wall at 44; r164 v_layout ✓, r166 v_b ✓).
// ║  · The roads by stage (r164 v_roads ✓): dirt → gravel → cobbles → dressed setts → grand paving, on the r164 painted textures (07l VR_ROADK).
// ║  · The Masters' Yard (r170 x_castle ✓): a practice ring for each castle master freed (07l special.yard; VR_EXTRA.masters from ps.castlesDone).
// ║  · Hallvard the Town Planner and the Planning Board by the Hall of Deeds (r165 fund ✓): a slate of projects each season, paid in gold; the
// ║    Town Ledger lists every slate. Projects that change the town show at once (roads, the market cross, statues, iron posts, flower boxes, the
// ║    second mill); the rest are kept in the Ledger.
// ═══════════════════════════════════════════════════════════════════════
var ZT172={ on:true, R:2.2,
  SEASONS:[['sp','Spring','Gildenmark'],['su','Summer','Fernheim'],['au','Autumn','Cragland'],['wi','Winter','Cinderheim'],['bl','Bloom','after the end']],
  // [id, name, cost, effect] — the r164 Village Lab's slates (Kris ✓ r165 fund); effect keys feed VR_EXTRA.town (07l)
  SLATES:{
    sp:[['sp_axes','Gravel the four axes',300,{axes:2}],['sp_posts','Iron posts on the market axis',250,{posts:1}],['sp_flowers','Flower boxes on the homes',120,{flowers:1}],['sp_barn','The barn by the fields',200,{}],['sp_fest','The Maypole festival',250,{}]],
    su:[['su_ring','The inner ring cobbled',900,{lanes:3,axes:3}],['su_relic','The Relic Hall\'s display cases',800,{}],['su_slip','The boathouse and the slipway\'s keel',700,{}],['su_bunting','Bunting and signs',400,{}],['su_fest','Midsummer',600,{}],['su_windows','Glass windows',600,{}]],
    au:[['au_bell','The clock tower\'s bell',1200,{}],['au_mill','The second mill',900,{mill2:1}],['au_jetty','The harbour jetties',1400,{}],['au_cross','The market cross',900,{cross:1}],['au_fest','The Harvest Fair',800,{}],['au_crane','The harbour crane',800,{}]],
    wi:[['wi_gates','The wall\'s gatehouses',3000,{}],['wi_setts','Setts inside the walls',3500,{axes:4,lanes:4}],['wi_quay','The quay and the sail loft',2500,{}],['wi_hall','The hall enlarged',2000,{}],['wi_yule','The Twins\' Yule Tree and Yule',1500,{}],['wi_trophy','The trophy hall',1500,{}]],
    bl:[['bl_paving','Grand paving and avenues',6000,{axes:5,lanes:5}],['bl_statues','Fountains and statues',5000,{statues:1}],['bl_light','The lighthouse',3000,{}],['bl_gild','The gilded clock and Relic Hall',3000,{}],['bl_feast','The great feast',3000,{}]] },
  ps:function(){ try{ var ws=game.scene.getScene('World'); return ws&&ws.playerState; }catch(e){ return null; } },
  season:function(ps){ if(ps&&ps.grimnirDown)return 4; var m=Math.max.apply(null,[1].concat((ps&&ps.unlockedSections)||[1])); return Math.max(0,Math.min(3,m-1)); },
  funded:function(ps){ return (ps&&ps.town172)||{}; },
  effects:function(ps){ var F=ZT172.funded(ps), E={}; Object.keys(ZT172.SLATES).forEach(function(k){ ZT172.SLATES[k].forEach(function(P){ if(!F[P[0]])return; Object.keys(P[3]).forEach(function(e){ E[e]=Math.max(E[e]||0,P[3][e]); }); }); }); return E; },
  // the village plan reads these; re-laid when they change
  sync:function(ws,force){ if(typeof VR_EXTRA==='undefined'||!ws||!ws.playerState)return; var ps=ws.playerState, E=ZT172.effects(ps), M=(ps.castlesDone||[]).length, k=JSON.stringify(E)+'|'+M;
    VR_EXTRA.town=E; VR_EXTRA.masters=M; if(ws._t172k===k&&!force)return; var first=ws._t172k===undefined; ws._t172k=k; if(first)return;
    try{ if(typeof villageApply==='function'&&ws.wd&&ws.wd.villageStage)villageApply(ws.wd,ws.wd.villageStage).forEach(function(q){ ws._refreshChunkAt(q[0]*WCH,q[1]*WCH); }); }catch(e){ console.warn('ZT172 sync',e); } },
  // where the board stands: beside the Hall of Deeds' door
  spot:function(){ var b=null; (typeof VILLAGE_CORE!=='undefined'?VILLAGE_CORE:[]).forEach(function(c){ if(c.type==='hall')b=c; }); if(!b)return null;
    return {x:(CENTER_X+b.dx+b.w+1.5)*TILE,y:(CENTER_Y+b.dy+b.h+0.5)*TILE}; },
  draw:function(ws){ if(ws._t172d||typeof Z3==='undefined')return; var S=ZT172.spot(); if(!S)return; ws._t172d={S:S};
    ws._t172d.board=Z3.img(ws,ZT172.done(ws.playerState)?'fd_board_done':'fd_board',S.x,S.y,TILE*2.6); ws._t172d.man=Z3.img(ws,'fd_hallvard',S.x+TILE*1.9,S.y+4,TILE*2.4); },
  done:function(ps){ var s=ZT172.SEASONS[ZT172.season(ps)][0], F=ZT172.funded(ps); return ZT172.SLATES[s].every(function(P){ return F[P[0]]; }); },
  tick:function(){ try{ if(!ZT172.on||typeof game==='undefined')return; var ws=game.scene.getScene('World'); if(!ws||!ws.player||!ws.wd||!ws.sys.isActive())return; ZT172.sync(ws); ZT172.draw(ws);
      var S=ws._t172d&&ws._t172d.S; if(!S)return; var near=Math.hypot(ws.player.x-S.x,ws.player.y-S.y)<TILE*ZT172.R;
      if(near&&!ZT172.isOpen()){ if(!ws._t172p){ ws._t172p=domText(ws,S.x+TILE,S.y-TILE*3.2,'[Tab] Hallvard\'s Planning Board',{fontSize:'10px',color:'#ffe9a8',fontFamily:'Segoe UI',stroke:'#000',strokeThickness:3,align:'center'}).setOrigin(.5,1).setDepth(20); } }
      else if(ws._t172p){ ws._t172p.destroy(); ws._t172p=null; } ZT172._near=near; }catch(e){} },
  isOpen:function(){ var el=document.getElementById('t172'); return !!(el&&el.style.display!=='none'); },
  close:function(){ var el=document.getElementById('t172'); if(el)el.style.display='none'; try{ var ws=game.scene.getScene('World'); if(ws&&ws.sys.isPaused())ws.sys.resume(); }catch(e){} },
  fund:function(id){ var ps=ZT172.ps(); if(!ps)return false; var P=null; Object.keys(ZT172.SLATES).forEach(function(k){ ZT172.SLATES[k].forEach(function(q){ if(q[0]===id)P=q; }); }); if(!P||ZT172.funded(ps)[id])return false;
    if((ps.gold||0)<P[2]){ ZT172.render('Not enough gold for that yet ('+P[2].toLocaleString()+' g).'); return false; } ps.gold-=P[2]; (ps.town172=ps.town172||{})[id]=1;
    var ws=game.scene.getScene('World'); try{ if(ws&&ws._emitUI)ws._emitUI(); }catch(e){} var vis=Object.keys(P[3]).length>0;
    ZT172.render('🏗 '+P[1]+' — funded.'+(vis?' The work shows in the town at once.':' It goes in the Town Ledger.')); if(ws){ ZT172.sync(ws,true); if(ws._t172d){ try{ ws._t172d.board&&ws._t172d.board.destroy(); ws._t172d.man&&ws._t172d.man.destroy(); }catch(e){} ws._t172d=null; } }
    if(typeof ZSAVE!=='undefined')try{ ZSAVE.auto('a town project'); }catch(e){} return true; },
  open:function(){ var ws=game.scene.getScene('World'); if(!ws)return; try{ ws.sys.pause(); }catch(e){} ZT172.tab=ZT172.tab||'slate'; ZT172.render(); },
  render:function(msg){ var ps=ZT172.ps(); if(!ps)return; var el=document.getElementById('t172'); if(!el){ el=document.createElement('div'); el.id='t172';
      el.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(640px,94vw);max-height:84vh;overflow:auto;z-index:4000;background:#151a28;border:2px solid #c8a060;border-radius:12px;color:#ebe6d6;font:14px "Alegreya Sans","Segoe UI",sans-serif;padding:14px 18px;box-shadow:0 10px 40px rgba(0,0,0,.6)';
      (document.getElementById('app')||document.body).appendChild(el); }
    el.style.display='block'; var si=ZT172.season(ps), F=ZT172.funded(ps), Zs=typeof ZScn!=='undefined'?ZScn:null, pic=function(id,h){ try{ return Zs&&Zs.has(id)&&Zs.imgTag?Zs.imgTag(id,h):''; }catch(e){ return ''; } };
    var h='<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">'+pic('fd_hallvard',56)+'<div><div style="font:700 18px Cinzel,Georgia,serif;color:#f2c14e">Hallvard\'s Planning Board</div><div style="color:#9ea6c2;font-size:13px">"Every season the town asks for something. Pay for what you wish; nothing here is needed to finish your saga."</div></div><button onclick="ZT172.close()" style="margin-left:auto;background:#2a3458;border:1px solid #6b7496;color:#ebe6d6;border-radius:6px;padding:3px 10px">✕</button></div>';
    h+='<div style="display:flex;gap:6px;margin-bottom:8px">'+[['slate','This season'],['ledger','📜 The Town Ledger']].map(function(t){ return '<button onclick="ZT172.tab=\''+t[0]+'\';ZT172.render()" style="background:'+(ZT172.tab===t[0]?'#3a4670':'#1a2240')+';border:1px solid #6b7496;color:#ebe6d6;border-radius:6px;padding:3px 10px">'+t[1]+'</button>'; }).join('')+'<span style="margin-left:auto;color:#f2c14e">'+(ps.gold||0).toLocaleString()+' g</span></div>';
    if(msg)h+='<div style="background:#22304a;border-radius:6px;padding:6px 10px;margin-bottom:8px">'+msg+'</div>';
    var row=function(P){ var got=!!F[P[0]], vis=Object.keys(P[3]).length>0; return '<div style="display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid #2a3458"><span style="flex:1">'+(got?'✅ ':'')+P[1]+(vis?' <span style="color:#6fe3f5;font-size:12px">· shows in the town</span>':'')+'</span><span style="color:#f2c14e">'+P[2].toLocaleString()+' g</span>'+(got?'<span style="color:#7fd89a;width:70px;text-align:right">funded</span>':'<button onclick="ZT172.fund(\''+P[0]+'\')" style="width:70px;background:#4a3a18;border:1px solid #c8a060;color:#ffe9a8;border-radius:6px;padding:2px 6px">Fund</button>')+'</div>'; };
    var slate=function(i,open){ var S=ZT172.SEASONS[i], L=ZT172.SLATES[S[0]], tot=L.reduce(function(a,P){ return a+P[2]; },0), n=L.filter(function(P){ return F[P[0]]; }).length;
      return '<div style="margin:8px 0"><b style="color:#ffe9a8">'+S[1]+' · '+S[2]+'</b> <span style="color:#9ea6c2">— '+n+' of '+L.length+' funded · '+tot.toLocaleString()+' g in all</span>'+(open?L.map(row).join(''):'')+'</div>'; };
    if(ZT172.tab==='ledger'){ h+='<div style="color:#9ea6c2;font-size:13px">Every slate so far. Past slates stay open: fund them any time.</div>'; for(var i=0;i<=si;i++)h+=slate(i,true); }
    else h+=slate(si,true)+(si>0?'<div style="color:#9ea6c2;font-size:13px">Earlier slates are in the Ledger.</div>':'');
    el.innerHTML=h; }
};
if(typeof ZScn!=='undefined'&&ZScn.GROUND){ ZScn.GROUND.vrd_dirt='tx_dirt'; ZScn.GROUND.vrd_gravel='vt_gravel'; ZScn.GROUND.vrd_cobble='vt_cobble'; ZScn.GROUND.vrd_setts='vt_setts'; }
if(typeof window!=='undefined'){ setInterval(ZT172.tick,250);
  window.addEventListener('keydown',function(e){ if(!ZT172.on)return; if(e.key==='Escape'&&ZT172.isOpen()){ ZT172.close(); return; }
    if(e.key==='Tab'&&ZT172._near&&!ZT172.isOpen()){ try{ var ws=game.scene.getScene('World'); if(!ws||!ws.sys.isActive()||(typeof _openOverlays==='function'&&_openOverlays().length))return; }catch(err){ return; } e.preventDefault(); ZT172.open(); } },true); }
// the plan always reads the save's projects and masters (the World's first lay-out included)
if(typeof villageApply==='function'){ var _va172=villageApply; villageApply=function(wd,stage){ try{ var ps=ZT172.ps(); if(ps&&typeof VR_EXTRA!=='undefined'){ VR_EXTRA.town=ZT172.effects(ps); VR_EXTRA.masters=(ps.castlesDone||[]).length; } }catch(e){} return _va172.apply(this,arguments); }; }
