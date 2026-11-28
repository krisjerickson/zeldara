// ═══════════════════════════════════════════════════════════════════════
// ║ 27zb-r144.js — round 144: Kris's ✓ on the playability proposals (Lab "Playability, latency & pop-ups") and his note on dying.
// ║  · Full health after every fall, everywhere (Kris: "it should be full health, and implemented throughout the game"): the world's
// ║    revive sets every heart back (and the death screens, lessons and the Phoenix Draught say so).
// ║  · P1 every full screen pauses the game (the recap, letters, fair menus, echo screens, shelf, loom, photo mode, share card, the mage
// ║    scene) — not the fair race (you run in it) nor a realm banner (it passes on its own).
// ║  · P2 one screen at a time: the hearth and a realm banner wait for the dialogue box to close.
// ║  · P3 the ? panel pauses while it is open.
// ║  · T2 long rules and story said by a person: the forge rules (Dunn), the Glimmerhall's arrival (Sólveig), the horse (Hana), the last
// ║    saga's directions (Freya) — in the dialogue box, once each (a game in a fight or a site keeps the top line).
// ║  · F3 nobody walks up to talk while a foe hunts you, or within 20 s of the last conversation (the fair greeter).
// ║ Switch: ZR144.on.
// ═══════════════════════════════════════════════════════════════════════
var ZR144={ on:true, NOPAUSE:{'zfest-race':1,'zbanner':1},
  calmTalk:function(){ try{ if(typeof ZDLG!=='undefined'&&(ZDLG.open||Date.now()-(ZDLG._closedAt||0)<20000))return false; return typeof ZTALK==='undefined'||ZTALK.calm(); }catch(e){ return true; } } };
// ── full health after a fall ──
if(typeof WorldScene!=='undefined'&&WorldScene.prototype._worldPlayerDiedNow){ var _r144d=WorldScene.prototype._worldPlayerDiedNow; WorldScene.prototype._worldPlayerDiedNow=function(){ var r=_r144d.apply(this,arguments); try{ var ps=this.playerState; if(ZR144.on&&ps){ ps.hp=ps.maxHp; if(ps.maxMana)ps.mana=ps.maxMana; if(this._emitUI)this._emitUI(); } }catch(e){} return r; }; }
// ── P1 / P3: pause screens ──
if(typeof Z2!=='undefined'&&Z2.overlay){ var _r144o=Z2.overlay; Z2.overlay=function(cls,html){ var d=_r144o.apply(this,arguments); try{ if(ZR144.on&&d&&!ZR144.NOPAUSE[cls]){ if(!d.id)d.id=cls; if(typeof PAUSE_OVERLAYS!=='undefined'&&PAUSE_OVERLAYS.indexOf(d.id)<0)PAUSE_OVERLAYS.push(d.id); } }catch(e){} return d; }; }
if(typeof ZMSCENE!=='undefined'&&ZMSCENE.show){ var _r144m=ZMSCENE.show; ZMSCENE.show=function(){ var r=_r144m.apply(this,arguments); try{ var d=document.querySelector('.zmage-scene'); if(d&&!d.id){ d.id='zmage-scene'; if(typeof PAUSE_OVERLAYS!=='undefined'&&PAUSE_OVERLAYS.indexOf('zmage-scene')<0)PAUSE_OVERLAYS.push('zmage-scene'); } }catch(e){} return r; }; }
setTimeout(function(){ if(typeof PAUSE_OVERLAYS!=='undefined'&&PAUSE_OVERLAYS.indexOf('zhelp')<0)PAUSE_OVERLAYS.push('zhelp'); },0);
// ── P2: one screen at a time ──
ZR144.later=function(f){ var t0=Date.now(); (function w(){ if(typeof ZDLG==='undefined'||!ZDLG.open||Date.now()-t0>60000){ f(); return; } setTimeout(w,300); })(); };
if(typeof ZHEARTH!=='undefined'){ var _r144h=ZHEARTH.show; ZHEARTH.show=function(){ var a=arguments, self=this; if(ZR144.on&&typeof ZDLG!=='undefined'&&ZDLG.open){ ZR144.later(function(){ _r144h.apply(self,a); }); return; } return _r144h.apply(this,arguments); }; }
if(typeof ZBANNER!=='undefined'&&ZBANNER.show){ var _r144b=ZBANNER.show; ZBANNER.show=function(){ var a=arguments, self=this; if(ZR144.on&&typeof ZDLG!=='undefined'&&ZDLG.open){ ZR144.later(function(){ _r144b.apply(self,a); }); return; } return _r144b.apply(this,arguments); }; }
// ── T2: long rules and story become speech ──
ZR144.SPEAK=[[/^⛓ The Ash Forge|^🌋 The Cinder Forge|^⛏ The Clinker Forge|^⚒ The Ember Forge|^🔒 The way down is sealed with a rune-lock|^🚪 A spirit door — it opens/,'Dunn the Dwarf Forger','zv_dunn'],
  [/A new hall of glass rises on the village green/,'Sólveig the Glasswright',null],
  [/^🐎 The horse is yours/,'Hana the Stable Master',null],
  [/golden doors stand open — the feast hall|go ahead to the rune circle/,'Freya',null]];
(function(){ setTimeout(function(){ if(typeof showNotif!=='function')return; var s0=showNotif; showNotif=function(msg,col){ try{ if(ZR144.on&&typeof ZDLG!=='undefined'&&ZDLG.on){ var m=String(msg);
      for(var i=0;i<ZR144.SPEAK.length;i++){ var S=ZR144.SPEAK[i]; if(S[0].test(m)){ var sc=typeof _activePlayScene==='function'&&_activePlayScene(false), k=sc&&sc.sys.settings.key, fight=typeof ZTALK!=='undefined'&&!ZTALK.calm()&&k==='World';
          if(fight)break; ZDLG.say(S[1],m.replace(/^\s*[^\w\s"“]{1,3}\s*/,''),{id:S[2]}); return; } } } }catch(e){} return s0.apply(this,arguments); }; window.showNotif=showNotif; },50); })();
// ── F3: the fair greeter waits for a calm moment ──
if(typeof ZFAIR!=='undefined'&&ZFAIR.tick){ var _r144f=ZFAIR.tick; ZFAIR.tick=function(ws){ try{ if(ZR144.on&&!ZFAIR.S&&!ZR144.calmTalk())return; }catch(e){} return _r144f.apply(this,arguments); }; }
// ── Godsbane is taught in the library (Kris: "they need to be awake … at the desk showing you the runic book … in the library, not your
// home. Also, villagers should all tell you to go to the library to meet your twin") ──
if(typeof ZLIB!=='undefined'&&ZLIB.where){ var _r144w=ZLIB.where; ZLIB.where=function(){ try{ var ws=ZLIB.ws(), ps=ws&&ws.playerState; if(ZR144.on&&ps&&typeof ZTGB!=='undefined'&&ZTGB.canTeach(ps))return 'library'; }catch(e){} return _r144w.apply(this,arguments); }; }
if(typeof ZTWIN!=='undefined'&&ZTWIN.where){ var _r144tw=ZTWIN.where; ZTWIN.where=function(ps){ try{ if(ZR144.on&&ps&&typeof ZTGB!=='undefined'&&ZTGB.canTeach(ps))return 'library'; }catch(e){} return _r144tw.apply(this,arguments); }; }
ZR144.LIB=['{O} has been up all night in the library with the oldest books. Go — they\'re waiting for you and that staff.',
  'Your twin\'s at the library desk with a runic book open, asking for you every hour. Go on!',
  'The library lamps have been burning since you came back. {O} has found something. Go and see.',
  'Don\'t stand here talking to me — {O} is in the library and says it can\'t wait.',
  'Library. Now. {O} has the oldest saga open on the desk and won\'t let anyone else touch it.'];
if(typeof ZVOICE!=='undefined'&&ZVOICE.line){ var _r144l=ZVOICE.line; ZVOICE.line=function(k,ps,kind){ try{ if(ZR144.on&&ps&&k!=='twin'&&(kind==='talk'||kind==='shop'||!kind)&&typeof ZTGB!=='undefined'&&ZTGB.canTeach(ps)&&typeof ZTWIN!=='undefined'){ var n=ZTWIN.other(ps).name; ZR144._li=((ZR144._li||0)+1)%ZR144.LIB.length; return ZR144.LIB[ZR144._li].replace(/\{O\}/g,n); } }catch(e){} return _r144l.apply(this,arguments); }; }
// ── one Roll slot (Kris: "we got 2 alt roll buttons now, 1 needs to be removed"): the old badge at the end of the bar stays hidden; the slot after Shield is the one ──
if(typeof document!=='undefined')setTimeout(function(){ try{ var st=document.createElement('style'); st.textContent='#roll-badge{display:none!important}'; document.head.appendChild(st); }catch(e){} },0);
if(typeof ZROLL!=='undefined'&&ZROLL._ui){ var _r144ru=ZROLL._ui; ZROLL._ui=function(){ var r=_r144ru.apply(this,arguments); try{ var el=document.getElementById('roll-badge'); if(el)el.style.display='none'; }catch(e){} return r; }; }
// ── the freed spirits all round the village (Kris: "spread all around the village instead of just in the center. this will also help with it not
//    becomming laggy"): each spirit has its own home somewhere in the village (out to the outer lane), wanders near it, and only the spirits near you
//    are drawn (at most 14 at once) ──
if(typeof ZGREEN!=='undefined'){
  ZGREEN.MAXON=14; ZGREEN.NEAR_IN=TILE*24; ZGREEN.NEAR_OUT=TILE*30;
  ZGREEN.homeOf=function(ws,i){ var H=ws.wd._gHomes||(ws.wd._gHomes={}); if(H[i])return H[i]; var wd=ws.wd, a=i*2.39996+0.7, r0=6+((i*7.31)%25);
    for(var k=0;k<40;k++){ var rr=r0+(k%5)*1.3-2.6, aa=a+Math.floor(k/5)*0.21, tx=Math.round(CENTER_X+Math.cos(aa)*rr), ty=Math.round(CENTER_Y+Math.sin(aa)*rr*0.9), t=(wd.tiles[ty]||[])[tx];
      if(t!==undefined&&canPassTile(t)&&(!ws._canGo||ws._canGo(tx*TILE+16,ty*TILE+16,null)))return (H[i]={x:tx*TILE+16,y:ty*TILE+16}); }
    return (H[i]={x:(CENTER_X+Math.cos(a)*5)*TILE,y:(CENTER_Y+Math.sin(a)*5)*TILE}); };
  ZGREEN.near=function(ws,h,Rr){ var wd=ws.wd; for(var k=0;k<10;k++){ var a=Math.random()*Math.PI*2, r=Math.random()*TILE*Rr, x=h.x+Math.cos(a)*r, y=h.y+Math.sin(a)*r*0.8, t=(wd.tiles[Math.floor(y/TILE)]||[])[Math.floor(x/TILE)]; if(t!==undefined&&canPassTile(t))return {x:x,y:y}; } return {x:h.x,y:h.y}; };
  ZGREEN.spotsNear=function(ws){ var S=ws._zg, out=[]; Object.keys(S.sp).forEach(function(k){ var h=S.sp[k].h; if(!out.some(function(q){ return Math.hypot(q.x-h.x,q.y-h.y)<TILE*5; }))out.push({x:h.x,y:h.y}); }); return out; };
  ZGREEN.tick=function(ws){ var ps=ws.playerState, c=ZGREEN.center(), S=ws._zg||(ws._zg={sp:{},groups:[],next:0}), px=ws.player.x, py=ws.player.y;
    if(Math.hypot(px-c.x,py-c.y)>TILE*48||ps.spiritsHome){ ZGREEN.clear(ws); return; }
    var freed=(ps.spiritsFreed||[]).slice(0,40), shr=ZSPIRIT.shrines(ws), now=Date.now()/1000, on=Object.keys(S.sp).length;
    // far ones go (not while in a gathering)
    Object.keys(S.sp).forEach(function(k){ var e=S.sp[k]; if(e.busy)return; if(Math.hypot(e.h.x-px,e.h.y-py)>ZGREEN.NEAR_OUT){ if(e.o&&e.o.destroy)e.o.destroy(); delete S.sp[k]; on--; } });
    // near ones come, nearest first
    var want=freed.map(function(fid,i){ var h=ZGREEN.homeOf(ws,i); return {fid:fid,i:i,h:h,d:Math.hypot(h.x-px,h.y-py)}; }).filter(function(q){ return !S.sp[q.fid]&&q.d<ZGREEN.NEAR_IN; }).sort(function(a,b){ return a.d-b.d; });
    want.forEach(function(q){ if(on>=ZGREEN.MAXON)return; var s=shr.find(function(z){ return z.id===q.fid; }); if(!s)return; var p=ZGREEN.near(ws,q.h,3), id=ZSPIRIT.uniqueId(s,'free'), o=id?ZSPM.make(ws,id,p.x,p.y,'free',{depth:WR_DEPTH(p.y)}):null;
      if(!o)return;      /* their painting is still loading: they come when it is in (never the old drawn ghost) */ o.setAlpha(0); ws.tweens.add({targets:o,alpha:0.95,duration:900}); S.sp[q.fid]={o:o,s:s,busy:false,h:q.h,home:q.i*2.39996,next:now+Math.random()*6}; on++; });
    // wandering near home
    Object.keys(S.sp).forEach(function(k){ var e=S.sp[k]; if(e.busy||now<e.next)return; e.next=now+8+Math.random()*14; var p=ZGREEN.near(ws,e.h,4); if(e.o._m)ZSPM.goTo(e.o,p.x,p.y,10+Math.random()*10); else ws.tweens.add({targets:e.o,x:p.x,y:p.y,duration:6000,ease:'Sine.inOut'}); });
    // a few gather now and then, where they are
    var wantG=Math.min(2,Math.floor(on/5)), spots=ZGREEN.spotsNear(ws);
    S.groups=S.groups.filter(function(G){ if(now<G.until)return true; ZGREEN.part(ws,G); return false; });
    if(S.groups.length<wantG&&now>S.next&&spots.length){ S.next=now+6+Math.random()*8; ZGREEN.form(ws,S,spots,now); }
    S.groups.forEach(function(G){ if(G.stage==='gather'&&(G.who.every(function(e){ return !e.o._m||e.o._m.tx===undefined; })||now>G.t0+14)){ ZGREEN.show(ws,G); G.stage='held'; G.until=now+25+Math.random()*25; } }); };
}
// ── the Norns' golden bridges and loom-walls, painted (Kris: "the yellow squares need to be updated to a painted image here"): the gold-inlaid
//    flagstones of Asgard's roads (tx_asg_road) with a soft gold edge; the loom-wall woven boards with gold threads ──
ZR144.cells=function(sc,cells,F,tex,edge,threads){ if(typeof ZScn==='undefined'||!ZScn.tile)return null; var pat=ZScn.tile(tex,96); if(!pat)return null;
  var xs=cells.map(function(k){ return k%F.w; }), ys=cells.map(function(k){ return (k/F.w)|0; }), x0=Math.min.apply(null,xs), y0=Math.min.apply(null,ys), x1=Math.max.apply(null,xs), y1=Math.max.apply(null,ys);
  var W=(x1-x0+1)*TILE, H=(y1-y0+1)*TILE, cv=document.createElement('canvas'); cv.width=W; cv.height=H; var x=cv.getContext('2d'), has={}; cells.forEach(function(k){ has[k]=1; });
  var P=x.createPattern(pat,'repeat'); cells.forEach(function(k){ var cx=(k%F.w-x0)*TILE, cy=(((k/F.w)|0)-y0)*TILE; x.fillStyle=P; x.fillRect(cx,cy,TILE,TILE); });
  cells.forEach(function(k){ var cx=(k%F.w-x0)*TILE, cy=(((k/F.w)|0)-y0)*TILE; x.fillStyle=edge;
    if(!has[k-F.w])x.fillRect(cx,cy,TILE,3); if(!has[k+F.w])x.fillRect(cx,cy+TILE-3,TILE,3); if(!has[k-1]||k%F.w===0)x.fillRect(cx,cy,3,TILE); if(!has[k+1]||k%F.w===F.w-1)x.fillRect(cx+TILE-3,cy,3,TILE);
    if(threads){ x.strokeStyle='rgba(255,216,96,.75)'; x.lineWidth=1.5; for(var i=0;i<4;i++){ x.beginPath(); x.moveTo(cx+4+i*7,cy); x.lineTo(cx+4+i*7,cy+TILE); x.stroke(); } } });
  var key='r144c_'+(ZR144._ck=(ZR144._ck||0)+1); sc.textures.addCanvas(key,cv); return sc.add.image(x0*TILE,y0*TILE,key).setOrigin(0,0); };
if(typeof ZCIT!=='undefined'&&ZCIT.openSpan){ var _r144os=ZCIT.openSpan; ZCIT.openSpan=function(sc,id,open){ var r=_r144os.apply(this,arguments);
    try{ var C=sc._cit, B=C&&C.bridges[id], F=ZCIT.floorOf(sc); if(ZR144.on&&B&&!B.wall&&open&&B.g&&!B.g._painted){ var im=ZR144.cells(sc,B.cells,F,'tx_asg_road','rgba(255,226,140,.9)',false);
        if(im){ B.g.destroy(); im.setDepth(1.6).setAlpha(0); im._painted=true; B.g=im; sc.tweens.add({targets:im,alpha:1,duration:600}); } } }catch(e){} return r; }; }
if(typeof ZCIT!=='undefined'){ ZR144.walls=function(sc){ try{ var C=sc._cit, F=ZCIT.floorOf(sc); if(!C||!C.bridges||!F)return; Object.keys(C.bridges).forEach(function(id){ var B=C.bridges[id]; if(!B.wall||!B.g||B.g._painted)return;
      var im=ZR144.cells(sc,B.cells,F,'tx_w_boards','rgba(90,60,20,.9)',true); if(!im)return; var vis=B.g.visible; B.g.destroy(); im.setDepth(9.4).setVisible(vis); im._painted=true; B.g=im; }); }catch(e){} };
  setInterval(function(){ try{ if(typeof game==='undefined'||!game.scene)return; var d=game.scene.getScene('Dungeon'); if(d&&d.sys.isActive()&&d._cit)ZR144.walls(d); }catch(e){} },500); }
// ── Asgard's great gate stands open once the Bifröst is up (Kris: "when you enter asgard, this gate needs to be open") — asgA_gate_open, once painted ──
ZR144.GATE_OPEN='asgA_gate_open';
if(typeof ZASG!=='undefined'&&ZASG.dress){ var _r144dr=ZASG.dress; ZASG.dress=function(ws){ var g0=ZASG.GATE; try{ var Z=typeof _scn==='function'?_scn():null; if(ZR144.on&&ws&&ws.playerState&&ws.playerState.bifrost&&Z&&Z.has&&Z.has(ZR144.GATE_OPEN))ZASG.GATE=ZR144.GATE_OPEN; }catch(e){}
    try{ return _r144dr.apply(this,arguments); } finally{ ZASG.GATE=g0; } }; }
// ── rule cards: a game painting for every emoji (Kris: "more emojis that need to be replaced") — ZFT.thumb looks here first ──
if(typeof ZFT!=='undefined')ZFT.EMOPIC={'🪰':'an_dragonfly_1','🗝':'ic_volcano_key_n','🗝️':'ic_volcano_key_n','🌊':'el_water','⚔':'ui_attack','⚔️':'ui_attack','💎':'ic_gem_sapphire','👑':'ic_sov_crown',
  '🌉':'mh_bridge_b','⏳':'mf_hourglass','⌛':'mf_hourglass','💨':'ic_sp_roll','🏃':'ic_sp_roll','📯':'rm_horn','❄':'ed_ice_shards','❄️':'ed_ice_shards','🚪':'asgA_gate','🌋':'en_muspelheim','✦':'ls2_c','🛣':'asgA_gate','🪜':'dg_stairs_up',
  '🔥':'ar_brazier','✂':'ar_thread','✂️':'ar_thread','🌳':'ar_yggbranch','🐉':'ar_grimtooth','🐿':'ar_rat_1','🐿️':'ar_rat_1','👁':'ar_lens','👁️':'ar_lens','🏛':'ar_pillar','🏛️':'ar_pillar','⛓':'mh_lift_a','⛓️':'mh_lift_a','🪨':'mh_raft_a','💧':'fr_quench','⛏':'fr_orevein','⛏️':'fr_orevein'};
// ── the notch takes the Lodestar (Kris: "once talking to your twin and them teaching you godsbane, you still can't put the lodestar on the notch"):
//    a villager standing by the pier's end answered Tab first. Now, at the notch with the word learned and the staff in your pack, Tab sets it — whoever stands near ──
if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('keydown',function(e){ try{ if(e.key!=='Tab'||e.repeat||!ZR144.on||typeof ZASG==='undefined'||typeof game==='undefined'||!game.scene)return; var ws=game.scene.getScene('World'); if(!ws||!ws.sys.isActive()||!ws.player)return;
    var ps=ws.playerState, N=ZASG.notchAt(); if(!ps||!N||!ps.asgardDown||ps.bifrost||!ps.godsbane||!ZASG.hasStaff(ps)||ws._bifBusy)return; if(Math.hypot(ws.player.x-N.x,ws.player.y-N.y)>TILE*1.8)return;
    if((typeof _PAUSE!=='undefined'&&_PAUSE.active)||(typeof _openOverlays==='function'&&_openOverlays().length)||(typeof ZDLG!=='undefined'&&ZDLG.open))return;
    e.preventDefault(); e.stopImmediatePropagation(); if(typeof _heroCastPose==='function')_heroCastPose(ws,'lodestar_set',1.6); ZASG.bifrost(ws); }catch(err){} },true);
// ── Asgard's feast hall (Kris: "fix … where you can and can't move, like right here you are on top of a pillar"): the solid parts traced from the
//    painted hall — the two feasting tables with their benches, the two rows of eagle pillars with their braziers, the fire trench, the dais, the
//    front wall with the open gate. (u, v = fractions of the hall's width and height, at the feet) ──
ZR144.FH_SOLID=[[0,0,1,0.235],[0,0,0.075,1],[0.925,0,1,1],[0.07,0.2,0.305,0.685],[0.695,0.2,0.93,0.685],[0.285,0.235,0.385,0.645],[0.615,0.235,0.715,0.645],
  [0.455,0.235,0.545,0.625],[0,0.665,0.385,1],[0.615,0.665,1,1],[0,0.72,0.405,1],[0.595,0.72,1,1]];
if(typeof FeastHallScene!=='undefined'){ var _r144fc=FeastHallScene.prototype._can; FeastHallScene.prototype._can=function(x,y){ if(!ZR144.on)return _r144fc.apply(this,arguments); var u=x/ZFEAST.W, v=y/ZFEAST.H;
    for(var i=0;i<ZR144.FH_SOLID.length;i++){ var R=ZR144.FH_SOLID[i]; if(u>R[0]&&u<R[2]&&v>R[1]&&v<R[3])return false; }
    if(!this._freed&&Math.hypot((x-this.ox)/1.6,y-this.oy-40)<52)return false; return true; }; }
// ── your twin walks with you in the feast hall (Kris: "your twin doesn't seem to be walking correctly with you, always facing forward"): they follow
//    your steps a little behind, turn the way they walk (front, back, side), and face where you face when you stop ──
if(typeof ZTGB!=='undefined'){ ZTGB.fhTick=function(sc,dt){ var T=sc._twin; if(!T||!T.im.scene)return; var tr=T.trail||(T.trail=[]), last=tr[tr.length-1];
    if(!last||Math.hypot(sc.bx-last[0],sc.by-last[1])>3){ tr.push([sc.bx,sc.by]); if(tr.length>80)tr.shift(); }
    var tgt=null, acc=0; for(var i=tr.length-1;i>0;i--){ acc+=Math.hypot(tr[i][0]-tr[i-1][0],tr[i][1]-tr[i-1][1]); if(acc>=38){ tgt=tr[i-1]; break; } } if(!tgt)tgt=[T.x,T.y];
    var dx=tgt[0]-T.x, dy=tgt[1]-T.y, d=Math.hypot(dx,dy), k=Math.min(1,dt*5), moving=d>2&&!T.cast;
    if(moving){ var mx=dx*k, my=dy*k; if(!sc._can||sc._can(T.x+mx,T.y))T.x+=mx; if(!sc._can||sc._can(T.x,T.y+my))T.y+=my; }
    var dir, flip=false; if(moving&&d>3){ if(Math.abs(dx)>Math.abs(dy)){ dir='s'; flip=dx<0; } else dir=dy<0?'b':'f'; }
    else { var hd=sc.bWalkSt&&sc.bWalkSt.dir; dir=hd==='up'?'b':hd==='down'?'f':'s'; flip=hd==='left'; }
    if(!(ZAtlas.count&&ZAtlas.count(T.ch,'idle',dir)>0))dir='f'; T.dir=dir; T.i++;
    if(!T.cast){ var an=moving&&d>3&&ZAtlas.count(T.ch,'walk',dir)>0?'walk':'idle'; ZAtlas.set(T.im,T.ch,an,dir,Math.floor(T.i/(an==='walk'?5:8))); T.im.setFlipX(dir==='s'&&flip); }
    T.im.setPosition(T.x,T.y+12).setDepth(T.y+12); }; }
// ── the Tome's "How it all fits" (Kris): the compass in the game's own lettering (Eagle Lake for the words, the heading face for the numbers),
//    painted element icons (26d); in Matchups the element row stays at the top as you scroll down ──
if(typeof document!=='undefined')setTimeout(function(){ try{ var st=document.createElement('style'); st.textContent='.zfit-t{font-family:var(--zf-label,Georgia,serif)!important;font-weight:400!important;font-size:13px!important}.zfit-b{font-family:var(--zf-head,Georgia,serif)!important}'+
  '.zfit-grid{overflow:visible!important}.zfit-grid table{border-collapse:separate}.zfit-grid tr:first-child th{position:sticky;top:0;z-index:3;}.zfit-grid tr:first-child th:not(.on){background:#f6eedb;}.zfit-grid tr:first-child th{box-shadow:0 6px 8px -6px rgba(60,40,10,.35)}'; document.head.appendChild(st); }catch(e){} },0);
// ── the Collection tab counts what it holds (Kris: "collection doesn't show the right counter, it just says 0 out of 0"): stickers, secrets and festival ribbons ──
ZR144.bookCount=function(){ var ps=typeof Z2!=='undefined'&&Z2.ps()||{}, S=ps.stickers||{}, got=0, all=0; if(typeof ZBOOK!=='undefined'){ all+=ZBOOK.ST.length; got+=ZBOOK.ST.filter(function(s){ return S[s[0]]; }).length; }
  if(typeof ZSECRET!=='undefined')try{ var C=ZSECRET.count(ps); got+=C.got; all+=C.all; }catch(e){} got+=Object.keys(ps.ribbons||{}).length; all+=5; return [got,all]; };
if(typeof Tome!=='undefined'&&Tome.render){ setTimeout(function(){ var _r144tr=Tome.render; Tome.render=function(){ var r=_r144tr.apply(this,arguments); try{ var bb=document.querySelectorAll('#tome-tabs [data-tcat="book"] > span'), b=bb[bb.length-1]; if(b&&!b.classList.contains('zi')&&!b.querySelector('*')){ var c=ZR144.bookCount(); b.textContent=c[0]+' / '+c[1]; } }catch(e){} return r; }; },50); }
