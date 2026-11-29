// ═══════════════════════════════════════════════════════════════════════
// ║ 27zh-r145b.js — round 145: Kris's Lab picks ("Moving fire, clouds & colour") and the Tome brought up to date.
// ║  · The feast hall's fire, B (✓) with his notes on A: EVERY brazier's flames move, placed on its bowl (the two middle ones were above it),
// ║    and the moving flame covers the whole fire in the bowl, not its top 40 %. Flame tongues in the painting's colours lean, stretch and
// ║    flicker over each brazier and along the trench; warm light breathes; sparks rise. C (four painted frames) is asked for to compare.
// ║  · Cloud shadows (✓ "half-way between soft and stronger"): by day, outdoors, one big soft shadow picture drifting over the ground.
// ║  · A look for each realm (✓ Fernheim, Cragland, Cinderheim; Gildenmark "keep as is"): a colour wash on the ground, and only a third of it
// ║    on the figures and buildings ("so they don't get too washed out"), eased in as you cross into the realm.
// ║  · The hearth (Kris: "pulsing ways too much … the light and dark effects need to be extremely minimal … the flames … just mildly
// ║    flicker"): the first frame stays, the others only breathe over it at a third, slowly — and the frames are asked for again.
// ║  · The Tome: the forty freed spirits, the twenty fairies and sixteen mages (each with their own tale), your twin, Godsbane, the places it
// ║    was missing (the Glimmerhall, the crypt of echoes, your hall, Muspelheim, Asgard), and a Trophies page for the eighty Alpha trophies.
// ║ Switch: ZR145B.on.
// ═══════════════════════════════════════════════════════════════════════
var ZR145B={ on:true };
// ── the feast hall's fire ──
ZR145B.FIRE=[ // [u (centre), v top of the flame, v bottom (the bowl), width] — traced from the painting (room_feast_hall_lit)
  [0.405,0.062,0.119,0.03],[0.595,0.067,0.119,0.03],[0.172,0.183,0.236,0.026],[0.83,0.186,0.236,0.026],[0.367,0.262,0.313,0.028],[0.627,0.257,0.306,0.026],
  [0.349,0.479,0.562,0.04],[0.65,0.479,0.562,0.04],[0.334,0.675,0.757,0.034],[0.667,0.662,0.762,0.034],[0.077,0.66,0.738,0.034],[0.92,0.663,0.739,0.036],
  [0.193,0.832,0.913,0.032],[0.807,0.843,0.925,0.034],[0.051,0.016,0.057,0.018],[0.36,0.018,0.072,0.018],[0.634,0.019,0.071,0.018],[0.811,0.029,0.08,0.02]];
ZR145B.TRENCH=[0.483,0.517,0.26,0.585];
ZR145B.flameTex=function(sc){ if(sc.textures.exists('r145_flame_3'))return; for(var v=0;v<4;v++){ var W=64, H=128, c=document.createElement('canvas'); c.width=W; c.height=H; var x=c.getContext('2d');
    [[1,'255,110,25',0.8],[0.7,'255,180,50',0.9],[0.4,'255,244,200',1]].forEach(function(L){ var ww=W*0.9*L[0], hh=H*0.96*L[0], lean=(v-1.5)*0.06, cx=W/2, by=H-2, tx=cx+lean*W;
      x.beginPath(); x.moveTo(cx-ww/2,by); x.bezierCurveTo(cx-ww*0.62,by-hh*0.42,tx-ww*0.16,by-hh*0.74,tx,by-hh); x.bezierCurveTo(tx+ww*0.16,by-hh*0.74,cx+ww*0.62,by-hh*0.42,cx+ww/2,by); x.closePath();
      var g=x.createLinearGradient(0,by,0,by-hh); g.addColorStop(0,'rgba('+L[1]+','+L[2]+')'); g.addColorStop(0.65,'rgba('+L[1]+','+(L[2]*0.7)+')'); g.addColorStop(1,'rgba('+L[1]+',0)'); x.fillStyle=g; x.fill(); });
    sc.textures.addCanvas('r145_flame_'+v,c); }
  if(!sc.textures.exists('r145_glow')){ var c2=document.createElement('canvas'); c2.width=c2.height=64; var y=c2.getContext('2d'), g2=y.createRadialGradient(32,32,0,32,32,32); g2.addColorStop(0,'rgba(255,190,90,0.9)'); g2.addColorStop(1,'rgba(255,190,90,0)'); y.fillStyle=g2; y.fillRect(0,0,64,64); sc.textures.addCanvas('r145_glow',c2); } };
ZR145B.fire=function(sc){ try{ if(!ZR145B.on||sc._r145f)return; ZR145B.flameTex(sc); var W=ZFEAST.W, H=ZFEAST.H, L=sc._r145f=[];
    var add=function(cx,top,bot,w,big){ var h=(bot-top)*H, n=big?2:3, base=bot*H-h*0.06;
      var gl=sc.add.image(cx*W,base-h*0.4,'r145_glow').setBlendMode(Phaser.BlendModes.ADD).setDepth(9050); gl.setDisplaySize(w*W*4.2,h*2.6); L.push({o:gl,k:'g',a:0.5,ph:Math.random()*6});
      for(var i=0;i<n;i++){ var o=sc.add.image(cx*W+(i-(n-1)/2)*w*W*0.22,base,'r145_flame_'+(i%4)).setOrigin(0.5,1).setBlendMode(Phaser.BlendModes.ADD).setDepth(9060); var bw=w*W*(1.05-0.15*Math.abs(i-(n-1)/2)), bh=h*1.18;
        o.setDisplaySize(bw,bh); L.push({o:o,k:'f',sx:o.scaleX,sy:o.scaleY,ph:Math.random()*6,sp:3+Math.random()*2.5}); } };
    ZR145B.FIRE.forEach(function(f){ add(f[0],f[1],f[2],f[3],false); });
    var T=ZR145B.TRENCH; for(var j=0;j<9;j++){ var v=T[2]+(T[3]-T[2])*(j+0.5)/9; add((T[0]+T[1])/2,v-0.05,v+0.012,0.03,true); }
    sc.add.particles(0,0,'dot',{x:{min:W*0.47,max:W*0.53},y:{min:H*0.27,max:H*0.58},lifespan:{min:1200,max:2600},speedY:{min:-40,max:-16},speedX:{min:-6,max:6},scale:{start:0.32,end:0},alpha:{start:0.9,end:0},tint:[0xffd060,0xff9030],frequency:70,blendMode:'ADD'}).setDepth(9070);
    sc.events.on('update',function(t){ var s=t/1000; L.forEach(function(e){ if(!e.o.scene)return; if(e.k==='g'){ e.o.setAlpha(e.a*(0.75+0.18*Math.sin(s*2.1+e.ph)+0.07*Math.sin(s*7.3+e.ph))); return; }
      var n=0.5+0.25*Math.sin(s*e.sp+e.ph)+0.15*Math.sin(s*e.sp*2.3+e.ph*1.7)+0.1*Math.sin(s*11+e.ph); e.o.scaleY=e.sy*(0.82+0.32*n); e.o.scaleX=e.sx*(0.9+0.14*Math.sin(s*e.sp*1.4+e.ph)); e.o.rotation=0.07*Math.sin(s*e.sp*0.8+e.ph); e.o.setAlpha(0.72+0.28*n); }); }); }catch(e){ console.warn('fire145',e); } };
if(typeof FeastHallScene!=='undefined'){ var _r145fc=FeastHallScene.prototype.create; FeastHallScene.prototype.create=function(){ var r=_r145fc.apply(this,arguments); ZR145B.fire(this); return r; }; }
// ── cloud shadows and the realms' looks (the World only, by day) ──
ZR145B.CLOUD={a:0.23,spd:0.016};
ZR145B.GRADE={2:[0x8cc8aa,0.24],3:[0x82a0d2,0.24],4:[0xff7846,0.22]};      // Fernheim misty green, Cragland cool, Cinderheim ember; Gildenmark none (Kris: "keep as is")
ZR145B.cloudTex=function(sc){ if(sc.textures.exists('r145_cloud'))return; var S=512, c=document.createElement('canvas'); c.width=c.height=S; var x=c.getContext('2d');
  for(var i=0;i<9;i++){ var cx=S*(0.2+Math.random()*0.6), cy=S*(0.25+Math.random()*0.5), r=S*(0.14+Math.random()*0.16), g=x.createRadialGradient(cx,cy,0,cx,cy,r); g.addColorStop(0,'rgba(20,28,44,0.55)'); g.addColorStop(1,'rgba(20,28,44,0)'); x.fillStyle=g; x.fillRect(0,0,S,S); }
  sc.textures.addCanvas('r145_cloud',c); };
ZR145B.sky=function(ws){ try{ if(!ZR145B.on||!ws||!ws.player||!ws.cameras)return; var cam=ws.cameras.main, wv=cam.worldView, S=ws._r145s;
    if(!S){ ZR145B.cloudTex(ws); S=ws._r145s={cl:[],gr:null,gs:null,t0:Date.now(),a:0}; for(var i=0;i<3;i++){ var o=ws.add.image(0,0,'r145_cloud').setDepth(9.2).setScrollFactor(1); S.cl.push({o:o,ox:Math.random()*2000,oy:Math.random()*1400,k:1.6+i*0.5}); }
      S.gr=ws.add.rectangle(0,0,10,10,0xffffff,0).setOrigin(0,0).setDepth(9.3).setScrollFactor(0).setBlendMode(Phaser.BlendModes.MULTIPLY); S.gs=ws.add.rectangle(0,0,10,10,0xffffff,0).setOrigin(0,0).setDepth(8900).setScrollFactor(0).setBlendMode(Phaser.BlendModes.MULTIPLY); }
    var night=(ws._night||0), day=Math.max(0,1-night*1.6), t=(Date.now()-S.t0)/1000;
    /* round 145c (Kris: "make sure this added color is not adding lag"): two cloud layers (was three), and a light mode — if the game runs
       under 42 frames a second for 4 s, the cloud shadows and the sprites' tint step aside (the ground tint stays: one rectangle, no texture) */
    var L=ZR145B._lite=ZR145B._lite||{t:Date.now(),n:0,f:0,on:false}; L.n++; L.f+=(game.loop&&game.loop.actualFps)||60; if(Date.now()-L.t>4000){ var avg=L.f/L.n; if(!L.on&&avg<42)L.on=true; else if(L.on&&avg>55)L.on=false; L.t=Date.now(); L.n=L.f=0; }
    S.cl.forEach(function(C,i){ if(i>=2||L.on){ C.o.setVisible(false); return; } var span=Math.max(wv.width,wv.height)*C.k, px=wv.x-span*0.3+((C.ox+t*ZR145B.CLOUD.spd*60*(1+i*0.25))%(wv.width+span*1.3))-span*0.5, py=wv.y+((C.oy+t*ZR145B.CLOUD.spd*14)%(wv.height+span))-span*0.4;
      C.o.setPosition(px+span/2,py+span/2).setDisplaySize(span,span*0.8).setAlpha(ZR145B.CLOUD.a*day*1.6).setVisible(day>0.05); });
    var sec=ws.currentSection?ws.currentSection():1, G=ZR145B.GRADE[sec], want=G?G[1]:0; S.a+=(want-S.a)*0.03; var col=G?G[0]:(S.col||0xffffff); if(G)S.col=G[0];
    [S.gr,S.gs].forEach(function(r,i){ r.setOrigin(0.5,0.5); r.setSize(cam.width*2/Math.min(1,cam.zoom)+400,cam.height*2/Math.min(1,cam.zoom)+400); r.setPosition(cam.width/2,cam.height/2);      /* round 145c (Kris: "a weird rectangle of different color"): centered and oversized so it covers the whole view at any zoom or screen size — the part off screen costs nothing */ r.setFillStyle(col,1); r.setAlpha(S.a*(i?0.33:1)*1.4); r.setVisible(S.a>0.01&&!(i&&L.on)); }); }catch(e){ if(!ZR145B._e){ ZR145B._e=1; console.warn('sky145',e); } } };
if(typeof WorldScene!=='undefined'){ var _r145wu=WorldScene.prototype.update; WorldScene.prototype.update=function(t,dt){ var r=_r145wu.apply(this,arguments); ZR145B.sky(this); return r; }; }
// ── the hearth: calm ──
if(typeof document!=='undefined')setTimeout(function(){ try{ if(typeof ZHEARTH!=='undefined')ZHEARTH.MS=1100; var st=document.createElement('style'); st.textContent='.zhh-fr img{transition:opacity 1.1s ease-in-out!important}.zhh-fr img:first-child{opacity:1!important}.zhh-fr img.on:not(:first-child){opacity:.34!important}'; document.head.appendChild(st); }catch(e){} },0);
// ── the Tome, brought up to date ──
(function(){ if(typeof Tome==='undefined'||typeof TOME_CATS==='undefined')return; var GL={spirits:'Freed spirit',fairies:'Fairy',mages:'Mage'}, QN=['','Gildenmark','Fernheim','Cragland','Cinderheim'];
  var l0=Tome.list, e0=Tome.entry, p0=Tome.pic, q0=Tome.qOf;
  var PL={pl_glimmerhall:['The Glimmerhall','vb_glimmerhall','Sólveig\'s hall of glass on the green, where six shards of a realm become its Soulglass lattice.','A hall on the village green',function(ps){ return !!(ps.forgesDone&&ps.forgesDone.length)||!!ps.glimmer; }],
    pl_crypt:['The crypt of echoes','crypt_door','Every guardian you beat waits below the green as an echo — face one again for its rune, bronze, silver or gold.','By the green, once a guardian has fallen',function(ps){ return Object.keys(ps.bossSites||{}).length>0; }],
    pl_hall:['Your hall','iw_trophy','The second room of your home: the Alpha trophies on the wall, the artifacts you keep on its broad tables, the trophy shelf by the hearth.','Through the doorway in your home',function(ps){ return true; }],
    pl_muspelheim:['Muspelheim','en_muspelheim','The fire realm under the volcano, its forges and its great hearth — where the Heartglasses and the Sovereign staff became the Lodestar.','Beyond Cinderheim',function(ps){ return !!ps.muspEsc||!!(ps.forgesDone&&ps.forgesDone.length>=4); }],
    pl_asgard:['Asgard','asg_keep_a','The city of white stone and gold that came down onto Mirror Lake, its citadel and its feast hall.','On Mirror Lake, once it comes down',function(ps){ return !!ps.asgardDown; }]};
  var npcs=function(){ return typeof ZNPC==='undefined'?[]:Object.keys(ZNPC).map(function(k){ return 'z_'+k; }); };
  Tome.list=function(cat){ var L=l0.apply(this,arguments); if(!ZR145B.on)return L;
    if(cat==='character')return L.concat(['z_twin']).concat(npcs());
    if(cat==='place')return L.concat(Object.keys(PL));
    if(cat==='spell')return L.indexOf('godsbane')<0?L.concat(['godsbane']):L;
    if(cat==='trophy')return Object.keys(ITEMS).filter(function(k){ return ITEMS[k].trophy; });
    return L; };
  if(!TOME_CATS.some(function(c){ return c.k==='trophy'; }))TOME_CATS.push({k:'trophy',n:'Trophies',i:'🏆'});
  Tome.entry=function(cat,id){ if(ZR145B.on){ var ps=Tome.ps()||{};
      if(cat==='character'&&id==='z_twin'){ var O=typeof ZTWIN!=='undefined'?ZTWIN.other(ps):{name:'Your twin'}; return {name:O.name,sub:'Your twin',hint:'At home — always',lines:[['Who',O.name+' — your twin. Found with you in the storm-basket on Mirror Lake; raised in the village like you.'],['Where','The library by day, asleep in the second bed at night. Wake them and they walk your home with you and tell you about everything in it.'],['Does','Reads the oldest sagas — and found the word that wakes the Lodestar: Godsbane.']]}; }
      if(cat==='character'&&/^z_/.test(id)){ var k=id.slice(2), N=typeof ZNPC!=='undefined'&&ZNPC[k]; if(!N)return null; var T=(N.lines&&(N.lines.tale||N.lines.life||N.lines.before))||[];
        return {name:N.who,sub:(GL[N.group]||'')+' · '+(QN[N.realm]||''),hint:N.group==='spirits'?'Chained at a bindstone in '+(QN[N.realm]||'the realms')+' — beat the Binder and set them free':N.group==='fairies'?'One of the fairies of '+(QN[N.realm]||'the realms'):'The master of a mage tower in '+(QN[N.realm]||'the realms'),
          lines:[['Tale',T.slice(0,2).join(' ')]].concat(N.spirits&&N.spirits.length?[['Keeps watch over',N.spirits.join(', ')]]:[])}; }
      if(cat==='place'&&PL[id]){ var P=PL[id]; return {name:P[0],sub:'Place',hint:P[3],lines:[['About',P[2]]]}; }
      if(cat==='spell'&&id==='godsbane')return {name:'Godsbane',sub:'Spell · the Lodestar\'s word',hint:'Your twin finds the word in the oldest saga, once you carry the Lodestar',lines:[['Effect','V with the Lodestar in hand: a beam of light that breaks what the golden mask made — the lenses of the watch, the wards of Asgard, his shield of light.'],['Taught by','Your twin, in the library.']]};
      if(cat==='trophy'){ var I=ITEMS[id]; if(!I)return null; var R=typeof MON_BY_ID!=='undefined'&&MON_BY_ID[id.slice(3)]||{}; return {name:I.name,sub:'Alpha trophy · '+(QN[R.q]||''),hint:'Beat the Alpha of the '+(R.name||'').toLowerCase()+'s — the leader of a pack, bigger, with a gold ring',lines:[['From','The Alpha of the '+(R.name||'?')+(R.look?' — '+R.look:'')],['Where','Hangs on the wall of your hall (your home, room two).']]}; } }
    return e0.apply(this,arguments); };
  Tome.pic=function(cat,id,e,em){ if(ZR145B.on){ var Zs=typeof _scn==='function'?_scn():null, img=function(pid){ var u=typeof ZHUD!=='undefined'&&ZHUD.pic?ZHUD.pic(pid):null; return u?'<img src="'+u+'" alt="" style="width:'+(em*1.9)+'em;height:'+(em*1.9)+'em;object-fit:contain">':null; };
      if(cat==='character'&&/^z_/.test(id)){ var A=ZR145B.npcArt(id.slice(2)); if(A&&A.pic){ var h=img(A.pic); if(h)return h; } }
      if(cat==='place'&&PL[id]&&Zs&&Zs.has(PL[id][1])){ var h2=img(PL[id][1]); if(h2)return h2; }
      if(cat==='trophy'){ var w='tr_wall_'+id.slice(3); if(Zs&&Zs.has(w)){ var h3=img(w); if(h3)return h3; } if(Zs&&Zs.has('iw_trophy')){ var h4=img('iw_trophy'); if(h4)return h4; } }
      if(cat==='spell'&&id==='godsbane'&&Zs&&Zs.has('ls2_c')){ var h5=img('ls2_c'); if(h5)return h5; } }
    return p0.apply(this,arguments); };
  Tome.qOf=function(cat,id,e){ if(ZR145B.on){ if(cat==='character'&&/^z_/.test(id)){ var N=typeof ZNPC!=='undefined'&&ZNPC[id.slice(2)]; return N&&N.realm||0; } if(cat==='trophy'){ var R=typeof MON_BY_ID!=='undefined'&&MON_BY_ID[id.slice(3)]; return R&&R.q||0; } if(cat==='place'&&PL[id])return 0; if(id==='z_twin')return 0; } return q0?q0.apply(this,arguments):0; };
  // what is found: spirits freed or met, fairies and mages met (their words in the dialogue box), the places by their own marks, the trophies won
  var mark=function(cat,id){ try{ var b=Tome.book(); if(b){ b[cat]=b[cat]||{}; if(!b[cat][id])b[cat][id]=Date.now(); } }catch(e){} };
  setInterval(function(){ try{ if(!ZR145B.on)return; var ps=Tome.ps(); if(!ps)return; mark('character','z_twin');
      Object.keys(PL).forEach(function(k){ try{ if(PL[k][4](ps))mark('place',k); }catch(e){} });
      if(ps.godsbane)mark('spell','godsbane'); Object.keys(ps.trophies||{}).forEach(function(r){ if(ITEMS['tr_'+r])mark('trophy','tr_'+r); });
      var F=ps.spiritsFreed||[]; if(F.length&&typeof ZSPIRIT!=='undefined'&&ZSPIRIT.shrines){ var ws=Z2.ws(); if(ws)ZSPIRIT.shrines(ws).forEach(function(s){ if(F.indexOf(s.id)>=0&&s.spirit)mark('character','z_sp_'+String(s.spirit).toLowerCase()); }); }
      Object.keys(ps.npcHeard||{}).forEach(function(k){ if(typeof ZNPC!=='undefined'&&ZNPC[k])mark('character','z_'+k); }); }catch(e){} },4000);
  if(typeof ZDLG!=='undefined'){ var d0=ZDLG.say; ZDLG.say=function(n){ try{ if(ZR145B.on&&typeof ZNPC!=='undefined'){ var nm=String(n||''); for(var k in ZNPC){ if(ZNPC[k].who===nm){ mark('character','z_'+k); break; } } } }catch(e){} return d0.apply(this,arguments); }; }
})();

// round 145: the painting for a villager of the tales (spirits, fairies, mages, the twin) — read straight from the indexes, no guessing
ZR145B.npcArt=function(k){ var I=typeof ZScn!=='undefined'&&ZScn.META&&ZScn.META.items||{}, N=typeof ZNPC!=='undefined'&&ZNPC[k];
  if(k==='twin'){ var ps=null; try{ ps=game.scene.getScene('World').playerState; }catch(e){} var tw=(typeof ZTWIN!=='undefined'&&ZTWIN.other)?ZTWIN.other(ps).ch:'hero_f'; return {atlas:tw}; }
  var c=['sp_u_'+k.replace(/^sp_/,'')+'_free','np_'+k]; for(var i=0;i<c.length;i++)if(I[c[i]])return {pic:c[i]};
  if(N&&N.fairy!=null&&typeof FAIRY_PICK!=='undefined'){ var L=FAIRY_PICK[N.realm]||FAIRY_PICK[String(N.realm)]||[], fid=L[N.fairy]; if(fid)return {atlas:'fairy_'+fid}; }
  if(N&&N.group==='mages'){ var tb=k.replace(/^mg_/,''); try{ var D=typeof BP2D!=='undefined'?BP2D.slots:null; if(D)for(var c in D){ if(/^mg_/.test(c)&&D[c]&&D[c].b===tb&&typeof ZAtlas!=='undefined'&&ZAtlas.has(c))return {atlas:c}; } }catch(e){} if(I['pn_'+k])return {pic:'pn_'+k}; }
  return null; };
(function(){ if(typeof Tome==='undefined'||!Tome.zch)return; var z0=Tome.zch; Tome.zch=function(cat,id,e){ if(cat==='character'&&/^z_/.test(id)){ var A=ZR145B.npcArt(id.slice(2)); if(A&&A.atlas&&typeof ZAtlas!=='undefined'&&ZAtlas.has(A.atlas))return A.atlas; } return z0.apply(this,arguments); }; })();
