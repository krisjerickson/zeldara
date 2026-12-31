// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzz3-tale173.js — round 173: THE GLASSWRIGHTS' TALE (Kris on who tells you what the forges and Muspelheim need: "let's plan for
// ║ Solveig to teach you this, told as a tale, and we probably want to make a cut-scene to help describe it all. it can be told as ancient
// ║ lore that has been passed down by glasswrights throughout the ages").
// ║  · The night the first forge rises, Sólveig sends word: come to the Glimmerhall. Step near its door and she tells the tale, page by page:
// ║    the first glasswrights, the Heartglass (lattice + tray + a forge's hearth), the gate that wants all four, the song passed down on a
// ║    pane of glass, and "now it is passed to you". Then the five painted panels play as a cut-scene (ZSAGA set 'glasswright') once they
// ║    are painted (sprites\requests\r173.txt); until then the tale is the dialog alone.
// ║  · Ask her again any time at the Glimmerhall (Tab): "Tell me the tale again". The chain stays in the Help list (?) and Hjalti still
// ║    keeps Muspelheim's gate with the checklist (round 170).
// ═══════════════════════════════════════════════════════════════════════
if(typeof ZSAGA_SETS!=='undefined')ZSAGA_SETS.glasswright=[
  ['pn_gt173_1','Long ago, before the Binders, the first glasswrights of Runeheim learned to catch a living flame in glass.'],
  ['pn_gt173_2','Each realm has a heart of fire in a forge of its own, risen from the sea off its coast. Into that hearth go a lattice of soulglass and a tray of star-metal — and out comes a Heartglass.'],
  ['pn_gt173_3','Four Heartglasses, four forge keys and a staff of the four stones: only all of them together open the fire-gate of Muspelheim.'],
  ['pn_gt173_4','The glasswrights never wrote it in a book. Master to apprentice, they etched it as a song on a pane of glass, and sang it at the furnace.'],
  ['pn_gt173_5','The last pane came down to Sólveig. And now, at her bench in the Glimmerhall, she passes the song to you.']];
var ZGT173={ on:true, R:4.5,
  PAGES:[
    'Sit, {H}. The forges have woken — I felt it in every pane of this hall. Before you go to them, you must hear what the glasswrights hear, the night they take up the pipe. It is old, and it is ours.',
    'Long ago, before the Binders, the first glasswrights learned to catch a living flame in glass. Not fire — <b>heart</b>. The warmth of a whole realm, held still and clear.',
    'Each realm\'s heart burns in a <b>forge</b> of its own, risen from the sea off its coast. Bring the forge three things: a <b>lattice of soulglass</b> (I fuse it from the shards your freed spirits leave), a <b>tray of star-metal</b> to carry it through the heat (Mira makes it, from the old mountain metal and a soul gem — the fjord mine\'s metal, or the isle trader\'s while a mine still sleeps), and the forge\'s own <b>hearth</b>, lit. What comes out is a <b>Heartglass</b>.',
    'Four Heartglasses. The four <b>forge keys</b> their keepers hold. And a staff set with the four stones — the <b>Sovereign staff</b>. Only all of them together open the fire-gate of <b>Muspelheim</b>, and only past that gate lies the <b>Lodestar</b>.',
    'We never wrote it in a book — books burn. Master to apprentice, we etched it as a song on a pane of glass and sang it at the furnace. My master\'s master cut the last pane. It came down to me.',
    'And now it is passed to you. Carry it the way we did: one forge at a time. When you hold a Heartglass, hold it up to the light — you will hear me in it.'],
  ps:function(){ try{ var ws=game.scene.getScene('World'); return ws&&ws.playerState; }catch(e){ return null; } },
  ready:function(ps){ try{ return !!ps&&typeof ZFR146!=='undefined'&&ZFR146.ids(ps).length>0; }catch(e){ return false; } },
  door:function(){ var G=typeof VR_EXTRA!=='undefined'&&VR_EXTRA.glimmerAt; if(!G||!VR_EXTRA.glimmer)return null; return {x:(CENTER_X+G[0]+G[2]/2)*TILE,y:(CENTER_Y+G[1]+G[3]+0.5)*TILE}; },
  page:function(ws,i,again){ var ps=ws.playerState, P=ZGT173.PAGES, last=i>=P.length-1, H=typeof heroName==='function'?heroName(ps):'traveller';
    ZSPIRIT.talk('Sólveig the Glasswright — the Glasswrights\' Tale','#9fe8ff',P[i].replace('{H}',H)+((typeof ZDLG!=='undefined'&&ZDLG.on)?'':'<div style="margin-top:8px;font-size:10px;opacity:.7">'+(i+1)+' / '+P.length+'</div>')      /* run 10: the talk box counts its own pages — the old counter read as "ours.1 / 6" */,
      last?[{t:'I will carry it',f:function(){ ZGT173.end(ws,again); }}]:[{t:'Go on',f:function(){ ZGT173.page(ws,i+1,again); }},{t:'Later',f:function(){ ZGT173._snooze=Date.now(); }}],ZSPIRIT._drawSolveig()); },
  end:function(ws,again){ var ps=ws.playerState; ps.gt173=2; ZGT173._snooze=0;
    try{ if(typeof ZHELP!=='undefined'&&ZHELP.add)ZHELP.add({icon:'🔮',title:'The Glasswrights\' Tale',text:'Each forge: a soulglass lattice (Sólveig) + a star-metal tray (Mira) + the forge\'s hearth lit → that realm\'s Heartglass. All four Heartglasses + the four forge keys + the Sovereign staff → Muspelheim\'s gate → the Lodestar.'}); }catch(e){}
    try{ if(typeof ZSAVE!=='undefined')ZSAVE.auto('the glasswrights\' tale'); }catch(e){}
    if(typeof ZSAGA!=='undefined')setTimeout(function(){ ZSAGA.play(ps,'glasswright'); },600); },
  tick:function(){ try{ if(!ZGT173.on||typeof game==='undefined'||typeof ZSPIRIT==='undefined')return; var ws=game.scene.getScene('World'); if(!ws||!ws.player||!ws.playerState||!ws.sys.isActive())return; var ps=ws.playerState;
      if(!ps.gt173&&ZGT173.ready(ps)){ ps.gt173=1; showNotif('✉ Sólveig sends word: "The forges have woken. Come to the Glimmerhall — there is something you must hear."','#9fe8ff'); }
      if(ps.gt173!==1)return; var D=ZGT173.door(); if(!D)return; var el=document.getElementById('fairy-talk'); if(el&&el.style.display!=='none')return;
      if(ZGT173._snooze&&Date.now()-ZGT173._snooze<20000)return;
      if(Math.hypot(ws.player.x-D.x,ws.player.y-D.y)<TILE*ZGT173.R)ZGT173.page(ws,0,false); }catch(e){} }
};
setInterval(ZGT173.tick,700);
// her Tab talk gets "Tell me the tale again" once it has been told
if(typeof ZSPIRIT!=='undefined'&&ZSPIRIT.solveig&&!ZSPIRIT._gt173){ (function(){ var s0=ZSPIRIT.solveig, t0=ZSPIRIT.talk; ZSPIRIT.solveig=function(ws){ var ps=ws&&ws.playerState;
    if(!ps||ps.gt173!==2)return s0.apply(this,arguments); var self=this, A=arguments; ZSPIRIT.talk=function(n,c,h,b,d){ ZSPIRIT.talk=t0; b=(b||[]).slice(); b.splice(Math.max(0,b.length-1),0,{t:'Tell me the tale again',f:function(){ ZGT173.page(ws,0,true); }}); return t0.call(ZSPIRIT,n,c,h,b,d); };
    try{ return s0.apply(self,A); }finally{ ZSPIRIT.talk=t0; } }; ZSPIRIT._gt173=1; })(); }
