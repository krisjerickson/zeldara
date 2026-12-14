// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzi-r166.js — round 166.
// ║ · Asleep in bed, the "behind something" outline no longer hangs in the room (Kris: "while sleeping i had an outline artifact show up (like
// ║   i was behind something) while i rested, that needs to be removed"). The house's update stops while you rest, so the outline's last
// ║   picture stayed on screen; it is now hidden the moment you lie down and whenever the hero is not being moved.
// ═══════════════════════════════════════════════════════════════════════
var ZR166={ on:true,
  olHide:function(sc){ try{ var S=sc&&sc._zol; if(S&&S.rt&&S.rt.visible)S.rt.setVisible(false); }catch(e){} } };
(function(){ if(typeof BuildingScene==='undefined')return; var P=BuildingScene.prototype, u0=P.update, r0=P._rest;
  P.update=function(){ if(this._resting){ ZR166.olHide(this); return; } return u0.apply(this,arguments); };
  if(r0)P._rest=function(){ ZR166.olHide(this); return r0.apply(this,arguments); }; })();
// ── the title (Kris: "The text for new and returning player needs to be centered within the title screen buttons"; "I like the glowing zola
//    and zoldor title logo, but when it glows, just have it glow around the edges, it shouldn't glow on the text") ──
// The lettering is set on the middle of the button's grey field (52.7 % down the painting, measured on btn_02_blank and _long), and centred
// by the letters' own ink (their measured cap height), not by the font's box, which put capitals a few pixels high.
ZR166.FIELD=0.527;
(function(){ if(typeof ZT162==='undefined')return;
  ZT162.btn=function(c,Z,id,i,b,bh,cx,by,sc,glowOnly){ if(!Z.has(ZT162.BLANK))return null; var lab=(sc._t144Labels&&sc._t144Labels[i])||'', long=lab.length>11, bid=long&&Z.has(ZT162.LONG)?ZT162.LONG:ZT162.BLANK;
    var fs=Math.round(bh*0.2), F='900 '+fs+'px Cinzel, "Cinzel Decorative", Georgia, serif'; c.save(); c.font=F; c.textAlign='center'; c.textBaseline='alphabetic'; var M=c.measureText(lab), tw=M.width; c.restore();      /* measured as it is drawn: centred */
    var zs=Z.size(bid,bh), st=zs?Math.max(1,tw/0.66/zs.w):1; Z.draw(c,bid,cx,by,bh,{shadow:false,stretch:st}); if(glowOnly)return bid;
    var top=zs?by-zs.ay:by-bh, hh=zs?zs.h:bh, mid=top+hh*ZR166.FIELD, asc=M.actualBoundingBoxAscent||fs*0.7, dsc=M.actualBoundingBoxDescent||0, base=mid+(asc-dsc)/2;
    var l=(M.actualBoundingBoxLeft!==undefined&&M.actualBoundingBoxRight!==undefined)?(M.actualBoundingBoxRight-M.actualBoundingBoxLeft)/2:0, tx=cx-l;      /* centred by the ink, left to right too */
    c.save(); c.font=F; c.textAlign='center'; c.textBaseline='alphabetic'; c.lineWidth=Math.max(2,fs*0.16); c.strokeStyle='#1c120a'; c.strokeText(lab,tx,base);
    var g=c.createLinearGradient(0,base-asc,0,base+dsc); g.addColorStop(0,'#fff1c2'); g.addColorStop(0.5,'#f2c14e'); g.addColorStop(1,'#b7832a'); c.fillStyle=g; c.fillText(lab,tx,base); c.restore(); return bid; };
  // the logo's glow: only a halo round its outline. The halo is made once per size in a canvas of its own (the logo's blurred shadow with the
  // logo itself cut out of it), so no glow and no sweep of light ever passes over the lettering.
  ZR166.halo=function(Z,id,h,blur,rgb){ var K=id+'|'+Math.round(h)+'|'+Math.round(blur)+'|'+rgb, C=ZR166._hal||(ZR166._hal={}); if(C[K])return C[K]; var ks=Object.keys(C); if(ks.length>8)delete C[ks[0]];
    var zs=Z.size(id,h); if(!zs)return null; var pad=Math.ceil(blur*2.2), w=Math.ceil(zs.w)+2*pad, hh=Math.ceil(h)+2*pad, cv=document.createElement('canvas'); cv.width=w; cv.height=hh; var g=cv.getContext('2d'), OFF=w*4;
    g.shadowColor='rgba('+rgb+',1)'; g.shadowBlur=blur; g.shadowOffsetX=OFF; Z.draw(g,id,w/2-OFF,pad+zs.ay,h,{shadow:false}); g.shadowColor='transparent'; g.shadowBlur=0; g.shadowOffsetX=0;
    g.globalCompositeOperation='destination-out'; Z.draw(g,id,w/2,pad+zs.ay,h,{shadow:false}); Z.draw(g,id,w/2,pad+zs.ay,h,{shadow:false});
    return (C[K]={cv:cv,pad:pad}); };
  ZT162.logo=function(){};      /* the light sweep through the logo is retired: it brightened the letters */
})();
// ── ONE LOAD from the title to the world (Kris: "all the points where a multi-segment load occurs (should always just be one)"; "some part that
//    load and show quickly first before you see your 'last time in the saga' … it pulsed between things"; "hints and tips into the loading
//    screen") ──
// Before: the Boot scene's bar ("The runestones are waking…"), then the World's own curtain ("Preparing Runeheim…"), then the world itself
// for about four seconds, then the "Last time, in your saga…" card over it. Now one screen — the same look as a site's loading screen (the
// painted vista, the turning rune ring, a tip), with one bar for the whole way (pictures, the world, the first screen painted) — stays up
// from the moment you choose your saga until the first screen is ready. If you have been away half an hour or more, the saga card is already
// up when it lifts, so the world appears once, behind it.
ZR166.one={ on:true, up:false, f:0, txt:'', away:null, iv:null,
  tips:function(){ var T=(typeof ZLOADS!=='undefined'&&ZLOADS.TIPS)?ZLOADS.TIPS.slice():[]; return T.concat(ZR166.TIPS); },
  next:function(){ try{ var ws=game.scene.getScene('World'); var t=ws&&ws.playerState&&typeof ZJOUR!=='undefined'&&ZJOUR.target?ZJOUR.target(ws):null; if(t&&t.t)return 'Your road: '+t.t+'.'; }catch(e){} return null; },
  tip:function(){ var L=ZR166.one.tips(); ZR166.one._i=((ZR166.one._i===undefined?Math.floor(Math.random()*L.length):ZR166.one._i)+1)%L.length; return L[ZR166.one._i]; },
  pic:function(){ var P=typeof ZLOADS!=='undefined'?ZLOADS.pic:null; if(!P)return ''; return P('title2_c')||P('title_bg_1')||P('wl_vista_silverrun')||''; },
  show:function(isNew){ if(!ZR166.one.on||typeof document==='undefined'||ZR166.one.up)return; var O=ZR166.one; O.up=true; O.f=0; O.away=null; O.isNew=!!isNew; O.t0=Date.now();
    var el=document.getElementById('zload'); if(!el){ el=document.createElement('div'); el.id='zload'; (document.getElementById('app')||document.body).appendChild(el); }
    var E=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }, bg=O.pic();
    el.innerHTML='<div class="zl-bg" style="background-image:url(\''+bg+'\')"></div><div class="zl-aur"></div><div class="zl-vig"></div>'+
      '<div class="zl-txt"><div class="zl-realm">'+(isNew?'A new saga':'Your saga')+'</div><div class="zl-name">Runeheim</div></div>'+
      '<div class="zl-ring"><span>ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ</span></div><div class="zl-one"><div class="zl-ob"><i></i></div><div class="zl-os">The runestones are waking…</div></div><div class="zl-tip"><b>ᛉ Tip</b> <span>'+E(O.tip())+'</span></div>';
    el.classList.remove('out'); el.style.display='block'; if(typeof ZLOADS!=='undefined'){ clearTimeout(ZLOADS._safe); ZLOADS._key='Boot'; }
    if(!document.getElementById('zr166-one')){ var st=document.createElement('style'); st.id='zr166-one'; st.textContent='#zload .zl-one{position:absolute;left:50%;top:58%;transform:translateX(-50%);width:min(420px,70vw);text-align:center}#zload .zl-ob{height:7px;border-radius:5px;border:1px solid rgba(111,227,245,.6);background:rgba(4,12,18,.6);overflow:hidden}#zload .zl-ob i{display:block;height:100%;width:0;background:linear-gradient(90deg,#3fd9ec,#bff8ff);box-shadow:0 0 10px #4ff0e0;transition:width .3s}#zload .zl-os{margin-top:10px;font:15px "Eagle Lake","Uncial Antiqua",Georgia,serif;color:#9ff8f0;text-shadow:0 0 10px #4ff0e0}'; document.head.appendChild(st); }
    var k=0; clearInterval(O.iv); O.iv=setInterval(function(){ try{ O.tick(++k); }catch(e){} },200); },
  // one bar for the whole way: the pictures 0–45 %, the world 45–55 %, the first screen painted 55–100 %
  tick:function(k){ var O=ZR166.one, el=document.getElementById('zload'); if(!O.up||!el)return; var ws=null; try{ ws=game.scene.getScene('World'); }catch(e){}
    var wOn=ws&&ws.player&&ws.sys&&ws.sys.settings.status>=5, f, txt;      /* the World up (or already asleep under a building or a site) */
    if(wOn){ if(O.away===null&&ws.playerState){ var at=ws.playerState._savedAt||0; O.away=at?Date.now()-at:0; } f=0.55+0.45*(O.wf||0); txt=O.wt?O.wt.charAt(0).toUpperCase()+O.wt.slice(1)+'…':'Painting the land around you…'; if(!ws._warm&&Date.now()-O.t0>600){ O.finish(ws); return; } if(ws.sys.settings.status!==5){ O.ps0=O.ps0||Date.now(); if(Date.now()-O.ps0>3000){ O.finish(ws); return; } } else O.ps0=0; }      /* paused under the screen for 3 s (something else came up): lift it */
    else if(typeof ZScn!=='undefined'&&!ZScn.done&&!ZScn.off){ var pr=ZScn.progress(); f=0.45*(pr[1]?pr[0]/pr[1]:0); txt='Gathering the paintings… '+pr[0]+' / '+pr[1]; }
    else { f=0.5; txt='The spirits are listening…'; }
    O.f=Math.max(O.f,f); var i=el.querySelector('.zl-ob i'), s=el.querySelector('.zl-os'); if(i)i.style.width=Math.round(O.f*100)+'%'; if(s)s.textContent=txt;
    if(k%35===0){ var tp=el.querySelector('.zl-tip span'); if(tp){ var nx=k%70===0?O.next():null; tp.textContent=nx||O.tip(); } }
    if(Date.now()-O.t0>90000)O.finish(ws); },
  finish:function(ws){ var O=ZR166.one; if(!O.up)return; O.up=false; clearInterval(O.iv);
    try{ if(ws&&ws.player&&!O.isNew&&typeof ZRECAP!=='undefined'&&ZRECAP.on&&O.away!==null&&O.away>=ZRECAP.AWAY)ZRECAP.show(ws,O.away); }catch(e){ console.warn('one load recap',e); }
    if(typeof ZLOADS!=='undefined')ZLOADS.hide(); else { var el=document.getElementById('zload'); if(el)el.style.display='none'; } } };
ZR166.TIPS=['Your saga saves itself as you go — on a new floor, when you sleep, when a spirit goes free.',
  'Tab talks, opens doors and reads signs. Stand close and face what you want.',
  'The minimap\'s gold arrow points along your road. Press Q for the journal and choose another.',
  'The Hall of Deeds weaves every place you clear into its tapestry.',
  'Runa\'s board on the Green lists the village\'s work and what it pays.',
  'Night falls in Runeheim and the watchman walks his round; the lamps keep the streets bright.',
  'Each realm\'s tower opens when the four quarters of its sigil stone sit in its door. The journal (Q) says where they are.'];
(function(){ if(typeof BootScene==='undefined')return; var P=BootScene.prototype, c0=P.create;
  P.create=function(){ var r=c0.apply(this,arguments); try{ ZR166.one.show(this._newGame); }catch(e){ console.warn('one load',e); } return r; }; })();
(function(){ if(typeof ZWARM==='undefined')return; var s0=ZWARM.show, b0=ZWARM.bar, h0=ZWARM.hide;
  ZWARM.show=function(){ if(ZR166.one.up)return; return s0.apply(this,arguments); };
  ZWARM.bar=function(f,txt){ ZR166.one.wf=f; if(txt)ZR166.one.wt=txt; return b0.apply(this,arguments); };
  ZWARM.hide=function(){ if(ZR166.one.up){ var ws=null; try{ ws=game.scene.getScene('World'); }catch(e){} ZR166.one.finish(ws); return; } return h0.apply(this,arguments); }; })();
// ── round 165's notes ──
// The clock's hands on the face's centre (Kris: "the clock hands are not centered on the clock currently"): measured on the hands-free face
// (vb_clock_nh, r165): the face's middle is 50 % across and 57 % down the painting, its ring 20 % of the width.
if(typeof ZC165!=='undefined')ZC165.FACE=[0.5,0.57,0.2];
// ── the inventory's health and mana (Kris: "loading inventory and seeing the old temperature gauge look for health and mana, and then it snaps
//    to the updated painted image ones"): the painted gauge was measured (its slot, ring and plaque) only when the inventory first opened, and
//    until then the old drawn gauge stood in. Now it is measured while the game starts, and if it is somehow not ready the gauges stay hidden
//    for that moment rather than show the old look. ──
(function(){ if(typeof ZVIT==='undefined')return; var pre=function(){ try{ if(ZVIT.PAINT&&typeof ZHUD!=='undefined'&&ZHUD.pic)ZVIT.geo('gauge_'+ZVIT.PAINT); }catch(e){} };
  if(typeof setTimeout!=='undefined'){ setTimeout(pre,1500); setTimeout(pre,6000); }
  var t0=ZVIT.tick; ZVIT.tick=function(){ var r=t0.apply(this,arguments); try{ var v=document.getElementById('zvs'); if(v&&ZVIT.SIDE&&ZVIT.PAINT){ var G=ZVIT._geo&&ZVIT._geo['gauge_'+ZVIT.PAINT]; v.style.visibility=(G===false||G)?'':'hidden'; if(G===undefined)pre(); } }catch(e){} return r; }; })();
// the paint workers get last session's pages as soon as the game's own have arrived
(function(){ if(typeof ZWP==='undefined'||typeof setInterval==='undefined')return; var n=0, iv=setInterval(function(){ if(++n>600){ clearInterval(iv); return; } if(typeof ZScn==='undefined'||!ZScn.done)return; clearInterval(iv); try{ if(ZWP.LAZY)ZWP.pool.forEach(function(w){ if(w._ready)ZWP.warm(w); }); }catch(e){} },200); })();
// ── the ? (Kris: "i also still don't see the runic numbers for the number of notifications i have, it was just a red circle by the question
//    mark. i'd also like a painted image for this question mark"): the count sits on a small rune-stone, in the rune lettering the game uses
//    (Eagle Lake), gold on slate with a teal edge, large enough to read; the button takes its painting (ui_help_q, asked r166) once it is in. ──
(function(){ if(typeof document==='undefined'||typeof ZHELP==='undefined')return;
  var st=document.createElement('style'); st.textContent='#zhelp-btn i{top:-9px!important;right:-12px!important;min-width:24px!important;height:24px!important;padding:0 5px!important;border-radius:7px!important;background:linear-gradient(180deg,#3a4652,#1a222c)!important;border:1.5px solid #6fe3f5!important;color:#ffe08a!important;font:400 15px/22px "Eagle Lake","Uncial Antiqua",Georgia,serif!important;text-shadow:0 0 6px rgba(255,200,80,.7);box-shadow:0 0 8px rgba(111,227,245,.6),0 2px 4px #000!important;transform:rotate(-4deg)}'+
    '#zhelp-btn.zh166p{border:none!important;background:transparent center/contain no-repeat!important;color:transparent!important;width:44px!important;height:44px!important;box-shadow:none!important;filter:drop-shadow(0 2px 4px rgba(0,0,0,.7))}#zhelp-btn.zh166p:hover{filter:drop-shadow(0 0 8px rgba(111,227,245,.9))}';
  document.head.appendChild(st);
  var paint=function(){ try{ var b=document.getElementById('zhelp-btn'); if(!b||b.classList.contains('zh166p'))return; var u=typeof ZHUD!=='undefined'&&ZHUD.pic?ZHUD.pic('ui_help_q'):null; if(!u)return; b.classList.add('zh166p'); b.style.backgroundImage='url("'+u+'")'; }catch(e){} };
  var b0=ZHELP.badge; ZHELP.badge=function(){ var r=b0.apply(this,arguments); paint(); return r; }; if(typeof setTimeout!=='undefined')setTimeout(paint,4000); })();
// ── the thaw (Kris: "we need to take out the snow melt images from gildenheim"): the two snow-melt patches leave the spring set, as the puddle
//    and the mud ruts did in round 142 ──
if(typeof ZSLAND!=='undefined'&&ZSLAND.SET&&ZSLAND.SET.sp)ZSLAND.SET.sp=ZSLAND.SET.sp.filter(function(k){ return k!=='lt_snow_a'&&k!=='lt_snow_b'; });
// ── the first fight (Kris: "when going to battle the wolf at the sheep at the beginning, there is no wolf"): the fight's step is saved, but the
//    wolf itself is not — after a reload (or if the wolf was taken off the map) the step waited for a wolf that never came. Now, whenever the
//    step is "fighting" or "the shield lesson" and no live wolf is near the pen, the lamb and a wolf are brought back as you come near. ──
(function(){ if(typeof ZFWIN==='undefined'||typeof setInterval==='undefined')return;
  setInterval(function(){ try{ if(!ZFWIN.on)return; var ws=ZFWIN.ws(), ps=ws&&ws.playerState; if(!ps||!ws.player||!ws.sys||!ws.sys.isActive())return; var st=ps.firstWin; if(st!==2&&st!==3)return;
      var W=ZFWIN.W, m=W&&W.m, live=!!(m&&!m.dead&&m.cont&&m.cont.scene&&(!ws.worldMonsters||ws.worldMonsters.indexOf(m)>=0)); if(live)return;
      if(W&&m&&m.dead)return;      /* the fight's own code is finishing this one */
      var P=ZFWIN.pen(ws), d=Math.hypot(ws.player.x-P.x,ws.player.y-P.y); if(d>TILE*12)return;
      var L=ZFWIN.lambAt(ws,P.x+TILE*6,P.y+TILE*3); ZFWIN.W={m:ZFWIN.wolf(ws,L.x+70,L.y-10,st===2?3:2),hp0:ps.hp,bites:0,t0:Date.now()};
      if(!ZFWIN.W.m){ ZFWIN.W=null; if(st===2)ZFWIN.won(ws,true); else ZFWIN.done(ws); return; }      /* no wolf could be made: the lesson moves on rather than wait */
      if(!ZR166._fwSaid){ ZR166._fwSaid=1; ZFWIN.card(st===2?'There it is — by the lamb! Swing (Space) when it comes close, roll away (Alt) when it crouches.':'Another one — hold Shift and let it bite the wood, then answer.'); } }catch(e){} },700); })();
// ── rugs (Kris: "rugs are currently oversized, need to be smaller … things shouldn't be placed on top of rugs, unless they are perfectly
//    centered … all the things on the rug should be moved off to the side of the rug"): every room's rug is 70 % of its old size, centred where
//    it was; a piece of furniture that overlapped it is moved off — beside the rug on its own side, or below it if there is no room beside —
//    unless it stands on the rug's centre line (a table set square in the middle stays). ──
ZR166.RUG=0.7;
ZR166.fitRugs=function(){ if(typeof INTERIOR_LAYOUTS==='undefined')return; Object.keys(INTERIOR_LAYOUTS).forEach(function(k){ var L=INTERIOR_LAYOUTS[k]; if(!L||!L.rug||L._r166)return; L._r166=1;
    var R=L.rug, cx=R[0]+R[2]/2, cy=R[1]+R[3]/2, w=Math.max(2,Math.round(R[2]*ZR166.RUG*2)/2), h=Math.max(1.5,Math.round(R[3]*ZR166.RUG*2)/2); L.rug=[cx-w/2,cy-h/2,w,h]; var rx0=cx-w/2, rx1=cx+w/2, ry0=cy-h/2, ry1=cy+h/2, Wd=(typeof INT_W!=='undefined'?INT_W:14);
    var ov=function(p){ var x0=p[1], y0=p[2], pw=p[3]||1, ph=p[4]||1; return x0<rx1&&x0+pw>rx0&&y0<ry1&&y0+ph>ry0; }, set=(L.props||[]).some(function(p){ return /table/.test(p[0])&&ov(p)&&Math.abs(p[1]+(p[3]||1)/2-cx)<0.3; });      /* a table set square in the middle keeps its chairs */
    (L.props||[]).forEach(function(p){ var x0=p[1], y0=p[2], pw=p[3]||1, ph=p[4]||1, pcx=x0+pw/2; if(p[0]==='bed'||(set&&/chair|stool|bench/.test(p[0])))return; var over=x0<rx1&&x0+pw>rx0&&y0<ry1&&y0+ph>ry0; if(!over)return;
      if(Math.abs(pcx-cx)<0.3)return;      /* square on the centre line: it may stand on the rug */
      var left=pcx<cx, nx=left?rx0-pw-0.25:rx1+0.25; if(nx>=1&&nx+pw<=Wd-1){ p[1]=nx; return; } p[2]=ry1+0.25; }); }); };
if(typeof setTimeout!=='undefined')setTimeout(function(){ try{ ZR166.fitRugs(); }catch(e){ console.warn('rugs',e); } },0);
// ── the flock (Kris: "there is 1 awkward lamb that doesn't move that needs to be removed and somehow the sheep disappear when you pause the
//    game"): the first fight's lamb was a still picture, left standing on the Green for good; it is gone (the flock's own lambs graze and
//    amble). While the game is paused the sheep were not drawn, so the tidy-up that hides unseen pictures took them away; now they are kept
//    on screen, standing still, until play goes on. ──
(function(){ if(typeof ZFWIN==='undefined')return; ZFWIN.lambAt=function(ws,x,y){ if(ZFWIN.lamb&&ZFWIN.lamb._r166)return ZFWIN.lamb; var o={x:x,y:y,active:true,_r166:1,scene:ws,setFlipX:function(){ return o; },setDepth:function(){ return o; },setOrigin:function(){ return o; },destroy:function(){ o.active=false; }}; ZFWIN.lamb=o; return o; };
  setTimeout(function(){ try{ if(ZFWIN.lamb&&!ZFWIN.lamb._r166&&ZFWIN.lamb.destroy)ZFWIN.lamb.destroy(); }catch(e){} ZFWIN.lamb=null; },0); })();
setTimeout(function(){ if(typeof WorldScene==='undefined'||typeof ZSHEEP==='undefined')return; var u0=WorldScene.prototype.update; WorldScene.prototype.update=function(t,ms){ var r=u0.apply(this,arguments);
    try{ if(typeof _gameBlocked==='function'&&_gameBlocked()&&ZSHEEP.live()){ var sc=this; Object.keys(ZSHEEP.L||{}).forEach(function(k){ var a=ZSHEEP.L[k]; if(a&&a._zim&&a._zim.scene)a._zim._zseen=sc.game.loop.frame; }); } }catch(e){} return r; }; },10);
// ── the season's great piece (Kris ✓ r165 "season"): one per season, in its place, painted by day and lit at night (r165 paintings) ──
//    spring the Twins' Maypole and winter the Twins' Yule Tree on the Green's south lawn; summer the Midsummer Fire Ship on the shore by the
//    quay; autumn the Harvest Arch at the Market's way in; bloom the Spirits' Lantern Arch on Clock Square.
ZR166.SS={ sp:['ss_maypole','lawn',170], su:['ss_firewship','quay',150], au:['ss_harvestarch','market',165], wi:['ss_yuletree','lawn',175], bl:['ss_lanternarch','clock',170] };
ZR166.night=function(){ try{ var ws=game.scene.getScene('World'); if(typeof WR_DAY==='undefined'||!ws||ws._dayT===undefined)return false; var f=(ws._dayT%WR_DAY.period)/WR_DAY.period, a=WR_DAY.night[0], b=WR_DAY.night[1]; return a<b?(f>=a&&f<b):(f>=a||f<b); }catch(e){ return false; } };
ZR166.ssSpot=function(ws,where){ var C={x:(typeof CENTER_X!=='undefined'?CENTER_X:690)*TILE+TILE/2,y:(typeof CENTER_Y!=='undefined'?CENTER_Y:520)*TILE+TILE/2}, T;
  var OLD=typeof VILLAGE_RMAX!=='undefined'&&VILLAGE_RMAX<50;
  if(where==='lawn')T={x:C.x,y:C.y+TILE*8.5};
  else if(where==='market')T=OLD?{x:C.x+TILE*21,y:C.y+TILE*1.5}:{x:C.x+TILE*17,y:C.y-TILE*11};      /* round 172: Market Square; round 175f: on the old town, over the east road into the market (at the plaza it stood in the shop's door) */
  else if(where==='clock'){ var p=((ws.wd&&ws.wd.props)||[]).filter(function(q){ return q.o&&q.o.lm==='clock'; })[0]; T=p?{x:(p.x+p.w/2)*TILE,y:(p.y+p.h+2.5)*TILE}:{x:C.x,y:C.y-TILE*9}; }
  else { var pe=typeof VR_EXTRA!=='undefined'&&VR_EXTRA.pierStart?VR_EXTRA.pierStart:null; T=pe?{x:(CENTER_X+pe[0])*TILE+TILE/2,y:(CENTER_Y+pe[1])*TILE-TILE*2}:{x:C.x-TILE*15,y:C.y+TILE*15}; }
  if(typeof Z3==='undefined')return T; for(var r=0;r<7;r++)for(var j=-r;j<=r;j++)for(var i=-r;i<=r;i++){ if(Math.max(Math.abs(i),Math.abs(j))!==r)continue; var x=T.x+i*TILE, y=T.y+j*TILE; if(ZR166.inBld(ws,x,y))continue; if(Z3.free(ws,x,y)&&Z3.free(ws,x-TILE*1.5,y)&&Z3.free(ws,x+TILE*1.5,y))return {x:x,y:y}; }
  return T; };
ZR166.inBld=function(ws,x,y){ var tx=x/TILE, ty=y/TILE, wd=ws.wd||{}, hit=function(bx,by,w,h){ return tx>bx-2.5&&tx<bx+w+2.5&&ty>by-2&&ty<by+h+3; };      /* round 175f: Z3.free sees a point, not the buildings round it — keep the set piece out of a building, its roof and its doorstep */
  return (wd.buildings||[]).some(function(b){ return hit(b.worldX/TILE,b.worldY/TILE,b.w||4,b.h||3); })||(wd.props||[]).some(function(p){ return /^(vbuild|windmill|tower|lighthouse|boathouse|stilthouse|fountain|well|statue|vegplot)$/.test(p.prop)&&hit(p.x,p.y,p.w,p.h); }); };
ZR166.ssTick=function(){ try{ var ws=game.scene.getScene('World'); if(!ws||!ws.player||!ws.wd||!game.scene.isActive('World')||ws.wd.islKey)return; var s=typeof ZSEASON!=='undefined'&&ZSEASON.on?ZSEASON.cur:'su', D=ZR166.SS[s], Q=ws._ss166;
    if(s==='wi'){ var ps=ws.playerState; if(!((ps.unlockedSections||[1]).indexOf(4)>=0||ps.spiritsHome))D=null; }      /* the Yule Tree from the first real winter: Cinderheim's */
    if(Q&&(Q.s!==s||Q.wd!==ws.wd||!Q.day||!Q.day.scene)){ [Q.day,Q.lit].forEach(function(o){ try{ if(o&&o.scene)o.destroy(); }catch(e){} }); Q=ws._ss166=null; }
    if(!D)return; if(!Q){ var P=ZR166.ssSpot(ws,D[1]), day=Z3.img(ws,D[0],P.x,P.y,D[2]), lit=Z3.img(ws,D[0]+'_lit',P.x,P.y,D[2]); if(!day&&!lit)return; Q=ws._ss166={s:s,wd:ws.wd,day:day||lit,lit:lit,P:P}; }
    var n=ZR166.night(); if(Q.lit&&Q.lit!==Q.day){ Q.lit.setVisible(n); Q.day.setVisible(!n); } }catch(e){ if(!ZR166._ssw){ ZR166._ssw=1; console.warn('season piece',e); } } };
if(typeof setInterval!=='undefined')setInterval(function(){ ZR166.ssTick(); },1000);      /* round 175f: through the name, so 27zzzz7 can wrap it */
// the World-Tree longship, repainted (asked r166: the dragon at the prow, the five gems on its chest) — used as soon as it is in
(function(){ if(typeof WPROP==='undefined'||!WPROP.boat163)return; var b0=WPROP.boat163; WPROP.boat163=function(c,ctx,x,y,w,h,o,P){ var Zs=typeof _scn==='function'?_scn():null; if(o&&o.id==='bo2_worldtree'&&Zs&&Zs.has('bo3_worldtree'))o=Object.assign({},o,{id:'bo3_worldtree'}); return b0.call(this,c,ctx,x,y,w,h,o,P); }; })();
// the windmill in the thaw (Kris: "we need to get rid of the snow melt on the windmill blades, it looks weird"): the thaw keeps the summer
// windmill and sails; its snowy thaw paintings (vb_windmill_th, vb_windmill_sails_th) are not used
(function(){ if(typeof ZSEASON==='undefined'||!ZSEASON.item)return; var i0=ZSEASON.item; ZSEASON.item=function(id){ if(ZSEASON.cur==='sp'&&/^vb_windmill(_sails)?$/.test(id||''))return null; return i0.apply(this,arguments); }; })();
// the old blue rune lines across the land (Kris: "we need to get rid of these old blue rune lines"): the ley lines are no longer painted on
// the ground (they stay in the world's data for the story)
var ZLEY_OFF=true;
// ── the journal's "Make current" (Kris: "i also can't click and select a new quest or side quest currently"): the dialogue box's layer covers
//    the whole screen and caught every click, even while a menu was open over the game. It now takes clicks only on the box itself and its
//    buttons; everywhere else clicks go through to what is under them. ──
(function(){ if(typeof document==='undefined')return; var st=document.createElement('style'); st.textContent='#zdlg{pointer-events:none!important}#zdlg .zd-box,#zdlg .zd-extra,#zdlg button,#zdlg .zd-next{pointer-events:auto!important}'; document.head.appendChild(st); })();
// ── the benchmark (Kris's last one: 2 frames of 31–112 s each — the tab was not in front, so the browser drew nothing until it was): a part
//    measured while the tab is hidden starts again once it is in front, and the report names the round it was built in ──
ZR166.ROUND=166;
(function(){ if(typeof ZBENCH157==='undefined')return;
  ZBENCH157.run=function(){ var out=[], i=0, ws=game.scene.getScene('World'); if(!ws||!ws.player||(typeof ZR166!=='undefined'&&ZR166.one&&ZR166.one.up))return setTimeout(ZBENCH157.run,1000);
    var note=function(t){ var n=document.getElementById('zbench-note'); if(!n){ n=document.createElement('div'); n.id='zbench-note'; n.style.cssText='position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:99999;background:#10141c;color:#ffd890;border:1px solid #ffb070;border-radius:8px;padding:6px 12px;font:12px system-ui'; document.body.appendChild(n); } n.textContent=t; if(!t)n.remove(); };
    var step=function(){ if(i>=ZBENCH157.STEPS.length){ note(''); return ZBENCH157.show(out); } var S=ZBENCH157.STEPS[i]; note('Benchmark: '+S[0]+' — keep this tab in front'); try{ S[1](ws); }catch(e){} setTimeout(function(){ var ts=[], last=performance.now(), end=last+ZBENCH157.SEC*1000, hid=false;
        (function f(){ if(document.hidden){ hid=true; } var now=performance.now(); if(hid){ note('Benchmark paused: the tab was hidden — '+S[0]+' starts again'); var w=function(){ if(document.hidden)return setTimeout(w,500); step(); }; return w(); }
          ts.push(now-last); last=now; if(now<end)requestAnimationFrame(f); else { ts.shift(); ts.sort(function(a,b){ return a-b; }); var avg=ts.reduce(function(a,b){ return a+b; },0)/Math.max(1,ts.length), p95=ts[Math.floor(ts.length*0.95)], med=ts[ts.length>>1], p99=ts[Math.floor(ts.length*0.99)], hitch=ts.filter(function(x){ return x>34; }).length;
            out.push([S[0],Math.round(1000/avg),Math.round(p95*10)/10,Math.round(med*10)/10,Math.round(p99*10)/10,hitch,ts.length]); i++; step(); } })(); },ZBENCH157.SETTLE); };
    step(); };
 })();
// nothing speaks under the one loading screen: a line that comes while it is up waits until it lifts (a dialogue pauses the game, and the
// first screen cannot finish painting while the game is paused)
(function(){ if(typeof ZDLG==='undefined'||!ZDLG.say)return; var s0=ZDLG.say; ZDLG.say=function(){ var a=arguments; if(ZR166.one&&ZR166.one.up){ setTimeout(function(){ ZDLG.say.apply(ZDLG,a); },400); return true; } return s0.apply(this,a); }; })();
// the journal's "✓ done" banner stays quiet for a sigil quarter (its own pop-up says it)
(function(){ if(typeof ZJOUR==='undefined'||!ZJOUR.banner)return; var b0=ZJOUR.banner; ZJOUR.banner=function(a){ if(/^✓ (Sigil stone, quarter|Quarter \d)/.test(String(a||'')))return; return b0.apply(this,arguments); }; })();
// the saga card's own timer (2.6 s after the world opens) must not put the card up under the loading screen: it pauses the game, and the
// first screen then never finishes painting — the one load shows the card itself as it lifts
(function(){ if(typeof ZRECAP==='undefined'||!ZRECAP.show)return; var s0=ZRECAP.show; ZRECAP.show=function(ws,away){ if(ZR166.one&&ZR166.one.up){ ZR166.one.away=Math.max(ZR166.one.away||0,away||0); return; } return s0.apply(this,arguments); }; })();
