// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzw-fx156.js — round 156: LIGHT SOURCES AND 2.5D WALLS, the Lab's working prototype (Kris: "plan out how to create more visual
// ║ effects from light sources, like these braziers and from glowing runes … moving light effects (things glowing, adding flames) as well as
// ║ what it would look like visually, creating little scenes. Also look into how to make the walls a bit more 2.5D (have some height to them) so
// ║ we can play with shadows"; and on the Godot dungeon: "we need light to follow the hero … we also need to plan out way more light sources
// ║ for the dungeons!!"). Phaser 4 only; off in the game (ZFX156.on) until Kris picks in the Lab.
// ║  · Every light source of a floor is found from its painted pieces and its painted glows, and each kind behaves as its kind:
// ║      fire   (braziers, torches, hearths) — a real light flickering by smooth noise, flame tongues rising from the bowl, sparks
// ║      candle (candles, candelabras)       — small, warm, steadier
// ║      rune   (runes, rune-stones, circles) — breathing slowly in their own colour; they WAKE as you come near: brighter, wider, a ring
// ║                                           pulse and a burst of sparks; they fade back when you leave
// ║      crystal                               — cold, a slow pulse, glints that catch on its edges
// ║      lava / glow                           — wide and warm, rolling slowly; heat sparks
// ║    plus "self-glow": the bright, coloured parts of each painted piece (the runes on an obelisk, a crystal's facets, a brazier's flames)
// ║    copied and blurred into a soft halo that breathes with its light.
// ║  · More light: torches on the walls every few tiles (on the faces below), crystals in the water sites; every painted glow of the floor a
// ║    real light now.
// ║  · You carry a light that follows you (wider than before), and you throw a soft shadow away from the nearest strong light.
// ║  · 2.5D walls: every wall with open floor below it gets a front face (55 % of a tile high: stone courses, lit from the top, darker at the
// ║    foot), a soft shadow where it meets the floor, and narrow shadows at its sides.
// ║  · Shadows: a light map (half screen size) — dark everywhere, each light cuts its glow through the shape it can actually see, so walls throw
// ║    shadows that turn as you walk with your light, and a wall's face is lit only by lights in front of it.
// ═══════════════════════════════════════════════════════════════════════
var ZFX156={ on:true, LM30:!/[?&]lm30=0/.test((typeof location!=="undefined"&&location.search)||""),      /* Dec 26 (run 5, L-P1): the light map at 30 Hz */      /* round 157: Kris ✓ r156-fx_on (all of it) */ pick:{faces:true, shadows:true, sources:true, sconces:true, heroShadow:true, hero:true},
  AMB:0.6,            // how dark the light map is where no light reaches (0–1)
  FACE:0.55,          // a wall face's height, in tiles
  SCONCE_EVERY:8, SCONCE_MAX:14, WISPS:5,     // a wall torch at most this often along a wall (tiles), and at most this many on a floor; only on walls 3+ tiles long
  HERO:{r:320, i:1.0, col:'#ffd8a8'},      /* round 158: 1.3 washed the floor round you out */      /* round 157: a little wider and brighter (Kris: "light to follow the hero")*/
  SOLID:/chest|pillar|column|statue|crate|barrel|cauldron|altar|pedestal|totem|throne|coffin|sarcoph|anvil|boulder|obelisk/,
  KIND:[ ['fire',/brazier|torch|campfire|(^|_)hearth($|_)|soulfire|(^|_)forge|_fire|fire_/], ['candle',/candle|candelabra/], ['rune',/rune|obelisk|glyph|rn_circle|runestone|sl_rune|waystone|pz_stone|pz_rstone|sitekey|_key\b/],
         ['crystal',/crystal|shard|gem|icicle|(^|_)ice($|_)|frost_/], ['lava',/lava|magma|ember/], ['glow',/mushroom|shroom|glow|lantern|lamp|orb|wisp/] ],
  kind:function(id){ id=String(id||''); var pz=/^pz_([a-z]+)_/.exec(id); if(pz)id='pz_'+pz[1];      /* a puzzle piece's name carries its site's: only its kind counts */
    for(var i=0;i<ZFX156.KIND.length;i++)if(ZFX156.KIND[i][1].test(id||''))return ZFX156.KIND[i][0]; return null; },
  PROF:{ fire:{col:'#ffa64d',r:150,i:1.25,z:60}, candle:{col:'#ffd08a',r:80,i:0.9,z:40}, rune:{col:'#6fe3f5',r:110,i:0.75,z:50}, crystal:{col:'#a8e0ff',r:120,i:0.8,z:60},
         lava:{col:'#ff7a30',r:190,i:1.0,z:30}, glow:{col:'#c8ffb0',r:90,i:0.6,z:40} },
  // smooth value noise (0–1) for flicker: never a regular sine
  n1:function(x){ var i=Math.floor(x), f=x-i, h=function(k){ var s=Math.sin(k*127.1+311.7)*43758.5453; return s-Math.floor(s); }, u=f*f*(3-2*f); return h(i)*(1-u)+h(i+1)*u; },
  fbm:function(x){ return 0.55*ZFX156.n1(x)+0.3*ZFX156.n1(x*2.13+5.1)+0.15*ZFX156.n1(x*4.7+11.3); },
  hex:function(c){ return typeof c==='number'?c:parseInt(String(c).replace('#',''),16); },
  // ── the self-glow of a painted piece: its bright, coloured pixels, blurred into a halo ──
  glowTex:function(sc,id,h,warm){ var key='fx156g_'+id+'_'+Math.round(h); if(sc.textures.exists(key))return key; try{ var Z=ZScn.size(id,h); if(!Z)return null; var P=10, W=Math.ceil(Z.w)+P*2, H=Math.ceil(Z.h)+P*2;
      var c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d'); ZScn.draw(g,id,W/2,H-P,h); var I=g.getImageData(0,0,W,H), d=I.data, n=0;
      for(var p=0;p<d.length;p+=4){ var r=d[p],gg=d[p+1],b=d[p+2],a=d[p+3], mx=Math.max(r,gg,b), mn=Math.min(r,gg,b), v=mx/255, s=mx?(mx-mn)/mx:0; var hot=a>80&&v>0.72&&s>0.38&&(warm||!(r>gg&&gg>b&&r-b>90)); if(hot)n++; else d[p+3]=0; }
      if(n<6)return null; g.putImageData(I,0,0); var c2=document.createElement('canvas'); c2.width=W; c2.height=H; var g2=c2.getContext('2d'); g2.filter='blur(5px)'; g2.drawImage(c,0,0); g2.drawImage(c,0,0); g2.filter='blur(1.5px)'; g2.drawImage(c,0,0); g2.filter='none';
      sc.textures.addCanvas(key,c2); sc.textures.get(key)._zfx={ax:W/2,ay:H-P}; return key; }catch(e){ return null; } },
  // ── the shared little textures ──
  tex:function(sc){ if(sc.textures.exists('fx156_ring'))return; var mk=function(k,w,h,f){ var c=document.createElement('canvas'); c.width=w; c.height=h; f(c.getContext('2d'),w,h); sc.textures.addCanvas(k,c); };
    mk('fx156_dot',16,16,function(g){ var gr=g.createRadialGradient(8,8,0,8,8,8); gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(0.4,'rgba(255,255,255,0.6)'); gr.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=gr; g.fillRect(0,0,16,16); });
    mk('fx156_ring',128,128,function(g){ g.strokeStyle='rgba(255,255,255,0.9)'; g.lineWidth=5; g.filter='blur(2px)'; g.beginPath(); g.arc(64,64,54,0,Math.PI*2); g.stroke(); });
    mk('fx156_star',24,24,function(g){ g.fillStyle='#fff'; g.beginPath(); g.moveTo(12,0); g.lineTo(13.5,10.5); g.lineTo(24,12); g.lineTo(13.5,13.5); g.lineTo(12,24); g.lineTo(10.5,13.5); g.lineTo(0,12); g.lineTo(10.5,10.5); g.closePath(); g.fill(); });
    mk('fx156_tear',32,64,function(g){ var gr=g.createLinearGradient(0,64,0,0); gr.addColorStop(0,'rgba(255,200,90,0.95)'); gr.addColorStop(0.5,'rgba(255,140,40,0.7)'); gr.addColorStop(1,'rgba(255,90,20,0)'); g.fillStyle=gr; g.beginPath(); g.moveTo(16,0); g.bezierCurveTo(22,24,30,40,26,54); g.quadraticCurveTo(16,66,6,54); g.bezierCurveTo(2,40,10,24,16,0); g.fill();
      var gi=g.createLinearGradient(0,64,0,20); gi.addColorStop(0,'rgba(255,250,220,0.95)'); gi.addColorStop(1,'rgba(255,240,180,0)'); g.fillStyle=gi; g.beginPath(); g.moveTo(16,22); g.bezierCurveTo(20,36,22,46,20,54); g.quadraticCurveTo(16,60,12,54); g.bezierCurveTo(10,46,12,36,16,22); g.fill(); }); },
  // ── a light source on the floor ──
  add:function(sc,S,kind,x,y,h,id,o){ o=o||{}; var P=ZFX156.PROF[kind], col=ZFX156.hex(o.col||P.col), r=(o.r||P.r)*(o.k||1), A=Phaser.BlendModes.ADD, L={kind:kind,x:x,y:y-(o.lift!==undefined?o.lift:h*0.55),h:h,r:r,i:o.i||P.i,col:col,ph:Math.random()*100,parts:[],awake:0};
    if(ZFX156.v4())try{ L.light=sc.lights.addLight(L.x,L.y,r,col,L.i); L.light.z=P.z; }catch(e){}
    if(id){ var gk=ZFX156.glowTex(sc,id,h,kind==='fire'||kind==='lava'||kind==='candle'); if(gk){ var T=sc.textures.get(gk)._zfx; L.glow=sc.add.image(x,y,gk).setOrigin(T.ax/sc.textures.get(gk).getSourceImage().width,T.ay/sc.textures.get(gk).getSourceImage().height).setBlendMode(A).setDepth(y+0.4); } }
    // a halo on the floor round it (a soft disc, under the pieces)
    L.halo=sc.add.image(L.x,y-2,'fx156_dot').setBlendMode(A).setTint(col).setDepth(-4.5).setDisplaySize(r*1.3,r*0.75).setAlpha(0.25);
    if(kind==='fire'){ var w=Math.max(10,(o.w||h*0.45)); for(var k=0;k<3;k++){ var t=sc.add.image(x+(k-1)*w*0.18,y-h*(o.bowl||0.62),'fx156_tear').setOrigin(0.5,1).setBlendMode(A).setDepth(y+0.5); t.setDisplaySize(w*(k===1?0.62:0.42),h*(k===1?0.62:0.44)); L.parts.push({o:t,sx:t.scaleX,sy:t.scaleY,ph:k*2.1+L.ph,sp:3+k*0.7}); } }
    if(kind!=='candle'){ try{ L.em=sc.add.particles(x,y-h*(kind==='fire'?0.7:0.45),kind==='fire'&&typeof ZPZ!=='undefined'?ZPZ.tex(sc,{kind:'ember',tex:'fx156_dot'}):'fx156_dot',{x:{min:-h*0.12,max:h*0.12},lifespan:{min:700,max:1500},speedY:{min:kind==='fire'?-55:-22,max:kind==='fire'?-25:-8},speedX:{min:-8,max:8},scale:{start:kind==='fire'?0.35:0.28,end:0},alpha:{start:0.9,end:0},tint:kind==='fire'?[0xffe080,0xff9040]:[col],frequency:kind==='fire'?140:kind==='lava'?260:520,blendMode:'ADD'}).setDepth(y+0.6); L.em._keep=1; }catch(e){} }
    S.L.push(L); return L; },
  // round 158 (Kris: "objects that seem to provide light seem to become visible before you've cleared the fog of war … OK to have these add
  // lighting, but we shouldn't see them until you reveal them"): a source's glow, halo, flames, sparks (and a wall torch's own picture, a
  // wisp's core) show only once its tile is explored; its light still lights the room
  fog:function(sc,S){ var F=sc._dngFogExplored; if(!F||typeof DW==='undefined')return; S.L.forEach(function(L){ if(L.seen)return; var tx=Math.floor(L.x/TILE), ty=Math.floor((L.y+(L.lift||0))/TILE), seen=false;
      for(var dy=-1;dy<=1&&!seen;dy++)for(var dx=-1;dx<=1;dx++){ var X=tx+dx, Y=ty+dy; if(X>=0&&Y>=0&&X<DW&&Y<DH&&F[Y*DW+X]){ seen=true; break; } }
      if(seen===L._vis)return; L._vis=seen; if(seen&&!L.orbit)L.seen=true;
      [L.glow,L.halo,L.img].concat(L.parts.map(function(p){ return p.o; })).forEach(function(o){ if(o&&o.setVisible)o.setVisible(seen); }); if(L.em){ try{ L.em.setVisible(seen); if(seen)L.em.start(); else L.em.stop(); }catch(e){} } }); },
  v4:function(){ return typeof ZENG!=='undefined'&&ZENG.v4&&typeof game!=='undefined'&&game.renderer&&game.renderer.type===Phaser.WEBGL; },
  tick:function(sc,S,t,dt){ var hx=sc.px, hy=sc.py; ZFX156.fog(sc,S);
    S.L.forEach(function(L){ var f=1, k=L.kind, n=ZFX156.fbm(t*(k==='fire'?6:k==='candle'?4:1.2)+L.ph);
      if(k==='fire')f=0.78+0.32*n; else if(k==='candle')f=0.9+0.12*n; else if(k==='rune'){ var near=Math.hypot(hx-L.x,hy-L.y)<TILE*3.2; L.awake+=((near?1:0)-L.awake)*Math.min(1,dt*(near?2.2:0.8)); f=(0.45+0.2*Math.sin(t*2*Math.PI/5+L.ph))*(1-L.awake)+(1.25+0.1*Math.sin(t*9+L.ph))*L.awake;
        if(near&&!L.woke){ L.woke=1; ZFX156.wake(sc,L); } if(!near&&L.awake<0.1)L.woke=0; }
      else if(k==='crystal'){ f=0.7+0.3*Math.sin(t*2*Math.PI/4.5+L.ph); if(Math.random()<dt*0.9)ZFX156.glint(sc,L); }
      else if(k==='lava')f=0.75+0.18*Math.sin(t*0.9+L.ph)+0.1*Math.sin(t*2.3+L.ph*2);
      else f=0.75+0.25*Math.sin(t*2*Math.PI/3.5+L.ph);
      L.f=f; var rr=L.r*(k==='rune'?1+0.6*L.awake:1)*(k==='fire'?0.94+0.08*n:1);
      if(L.light){ L.light.intensity=L.i*f; L.light.radius=rr; } L.rNow=rr;
      if(L.glow)L.glow.setAlpha(Math.min(1,0.35+0.5*f)); L.halo.setAlpha(Math.min(0.55,0.16+0.22*f)).setDisplaySize(rr*1.3,rr*0.75);
      L.parts.forEach(function(p){ var q=ZFX156.fbm(t*p.sp+p.ph); p.o.scaleY=p.sy*(0.75+0.45*q); p.o.scaleX=p.sx*(0.9+0.15*ZFX156.n1(t*4+p.ph)); p.o.rotation=0.12*(ZFX156.n1(t*2.2+p.ph)-0.5); p.o.setAlpha(0.6+0.4*q); }); });
    if(S.hero){ S.hero.x=hx; S.hero.y=hy-16; var hf=0.94+0.08*ZFX156.fbm(t*5), near=0; S.L.forEach(function(L){ if(L.kind!=='fire'&&L.kind!=='lava')return; var d=Math.hypot(L.x-hx,L.y-hy); if(d<L.r)near=Math.max(near,1-d/L.r); }); S.hero.intensity=ZFX156.HERO.i*hf*(1-0.55*near);      /* your light gives way beside a fire or lava, so you are not washed white */ S.heroR=ZFX156.HERO.r*(0.97+0.04*hf); }
    if(S.hs)ZFX156.heroShadow(sc,S); if(S.map){ /* Dec 26 (run 5, L-P1, L-v17): the light map redrawn and uploaded at most 30 times a second (it is blurred and a quarter size; a light drawn one frame late cannot be seen). ?lm30=0 for every frame */ if(!(ZFX156.LM30&&S._lmT!=null&&t>=S._lmT&&t-S._lmT<0.03)){ ZFX156.lightMap(sc,S,t); S._lmT=t; } if(sc._darkRT&&sc._darkRT.visible)sc._darkRT.setVisible(false); } },
  wake:function(sc,L){ var r=sc.add.image(L.x,L.y+L.h*0.4,'fx156_ring').setBlendMode(Phaser.BlendModes.ADD).setTint(L.col).setDepth(-4.4).setDisplaySize(20,12).setAlpha(0.9);
    sc.tweens.add({targets:r,displayWidth:L.r*2.4,displayHeight:L.r*1.35,alpha:0,duration:1100,ease:'Cubic.out',onComplete:function(){ r.destroy(); }});
    if(L.em)try{ L.em.explode(18); }catch(e){} },
  glint:function(sc,L){ var s=sc.add.image(L.x+(Math.random()-0.5)*L.h*0.5,L.y+(Math.random()-0.3)*L.h*0.6,'fx156_star').setBlendMode(Phaser.BlendModes.ADD).setTint(0xe8faff).setDepth(L.y+L.h).setScale(0.05).setAlpha(0.95);
    sc.tweens.add({targets:s,scale:0.45,alpha:0,angle:45,duration:520,ease:'Sine.out',onComplete:function(){ s.destroy(); }}); },
  // ── the hero's shadow, thrown away from the nearest strong light ──
  heroShadow:function(sc,S){ var hx=sc.px, hy=sc.py, best=null, bw=0; S.L.forEach(function(L){ if(L.kind==='rune'&&L.awake<0.3)return; var d=Math.hypot(hx-L.x,hy-L.y), w=(L.i*(L.f||1))/(1+d/(L.r*0.8)); if(d<L.r*2.2&&w>bw){ bw=w; best=L; } });
    var o=S.hs; if(!best){ o.setVisible(false); return; } var a=Math.atan2(hy-best.y,hx-best.x), d=Math.hypot(hx-best.x,hy-best.y), len=Math.min(70,18+1800/Math.max(30,d));
    o.setVisible(true).setPosition(hx+Math.cos(a)*len*0.45,hy+2+Math.sin(a)*len*0.45).setRotation(a).setDisplaySize(len,12).setAlpha(Math.min(0.42,0.12+bw*0.3)); },
  // ── 2.5D wall faces: one picture under the pieces ──
  faces:function(sc,S){ var T=sc.dtiles, TL=TILE; if(!T)return; var H=T.length, W=T[0].length, FH=Math.round(TL*ZFX156.FACE), isW=function(x,y){ return x<0||y<0||x>=W||y>=H||T[y][x]===DNG.WALL; };
    var cv=document.createElement('canvas'); cv.width=W*TL; cv.height=H*TL; var g=cv.getContext('2d'), pat=null; try{ var tc=ZScn.tile&&(ZScn.tile('tx_wall_stone',TL*2)||ZScn.tile('tx_w_stone',TL*2)); if(tc)pat=g.createPattern(tc,'repeat'); }catch(e){}
    S.faceTiles=[]; S.occ=[];
    for(var y=0;y<H;y++)for(var x=0;x<W;x++){ if(!isW(x,y))continue; var px=x*TL, py=y*TL, face=!isW(x,y+1);
      if(face){ S.faceTiles.push([x,y]); var fy=py+TL-FH;
        g.save(); g.beginPath(); g.rect(px,fy,TL,FH); g.clip(); if(pat){ g.fillStyle=pat; g.fillRect(px,fy,TL,FH); } else { g.fillStyle='#55555e'; g.fillRect(px,fy,TL,FH); }
        // stone courses across the face, lit from above, darker at the foot
        g.fillStyle='rgba(20,22,30,0.32)'; for(var c=1;c<3;c++)g.fillRect(px,fy+c*FH/3-1,TL,2); g.fillStyle='rgba(20,22,30,0.28)'; for(var c2=0;c2<3;c2++){ var off=(c2%2)*TL/2+(x%2)*TL/4; g.fillRect(px+((off)%TL),fy+c2*FH/3,2,FH/3); }
        var gr=g.createLinearGradient(0,fy,0,fy+FH); gr.addColorStop(0,'rgba(255,245,225,0.12)'); gr.addColorStop(0.25,'rgba(0,0,0,0.12)'); gr.addColorStop(1,'rgba(0,0,0,0.58)'); g.fillStyle=gr; g.fillRect(px,fy,TL,FH);
        g.restore(); g.fillStyle='rgba(255,240,215,0.35)'; g.fillRect(px,fy,TL,1.5); g.fillStyle='rgba(0,0,0,0.6)'; g.fillRect(px,py+TL-1.5,TL,1.5);
        // the shadow where the wall meets the floor
        var ao=g.createLinearGradient(0,py+TL,0,py+TL+TL*0.42); ao.addColorStop(0,'rgba(0,0,0,0.45)'); ao.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=ao; g.fillRect(px,py+TL,TL,TL*0.42);
        S.occ.push([px,py,TL,TL-FH]); }
      else S.occ.push([px,py,TL,TL]);
      // narrow side shadows
      [[-1,0],[1,0]].forEach(function(dd){ if(!isW(x+dd[0],y)){ var sx=dd[0]<0?px:px+TL; var sg=g.createLinearGradient(sx,0,sx+dd[0]*TL*0.22,0); sg.addColorStop(0,'rgba(0,0,0,0.32)'); sg.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=sg; g.fillRect(Math.min(sx,sx+dd[0]*TL*0.22),py+(face?TL-FH:0),TL*0.22,face?FH+TL*0.3:TL); } }); }
    var k='fx156_faces_'+(++ZFX156._n||(ZFX156._n=1)); sc.textures.addCanvas(k,cv); S.facesIm=sc.add.image(0,0,k).setOrigin(0,0).setDepth(-4.9);
    // the occluders, merged along each row (fewer edges for the light map)
    // round 157: chests, and solid painted pieces (pillars, statues, crates…), block light at their foot, so the light moves round them
    for(var y2=0;y2<H;y2++)for(var x2=0;x2<W;x2++){ var tt=T[y2][x2]; if(tt===DNG.CHEST||tt===DNG.BOSS_CHEST)S.occ.push([x2*TL+TL*0.18,y2*TL+TL*0.35,TL*0.64,TL*0.5]); }
    ((sc._lab&&sc._lab.sprites)||[]).forEach(function(sp){ if(!sp||!ZFX156.SOLID.test(sp.zid||''))return; var hh=sp.zh||40, w=Math.min(TL*1.6,Math.max(TL*0.4,hh*0.45)); S.occ.push([sp.x-w/2,sp.y-TL*0.45,w,TL*0.32]); });
    S.seg=ZFX156.segments(S.occ); },
  segments:function(R){ var rows={}; R.forEach(function(r){ var k=r[1]+'|'+r[3]; (rows[k]=rows[k]||[]).push(r); }); var M=[];
    Object.keys(rows).forEach(function(k){ var L=rows[k].sort(function(a,b){ return a[0]-b[0]; }), cur=null; L.forEach(function(r){ if(cur&&Math.abs(cur[0]+cur[2]-r[0])<0.5)cur[2]+=r[2]; else { if(cur)M.push(cur); cur=r.slice(); } }); if(cur)M.push(cur); });
    /* round 157 (Kris: "a weird flashlight effect through a pinhole where the walls meet"): each block grown 1.5 px, so two walls touching only at a
       corner overlap there and no ray slips between them; each edge remembers its block (a light inside a block ignores that block) */
    var S=[], G=1.5; M.forEach(function(r,ri){ var x=r[0]-G,y=r[1]-G,w=r[2]+G*2,h=r[3]+G*2; S.push([x,y,x+w,y,ri],[x+w,y,x+w,y+h,ri],[x+w,y+h,x,y+h,ri],[x,y+h,x,y,ri]); }); S.rects=M.map(function(r){ return [r[0]-G,r[1]-G,r[0]+r[2]+G,r[1]+r[3]+G]; }); return S; },
  // what a light at (lx,ly) can see within radius R: the visibility polygon (rays to every corner of every edge near it, ± a hair)
  vis:function(S,lx,ly,R){ var RC=S.seg.rects||[], inside={}; for(var q=0;q<RC.length;q++){ var rc=RC[q]; if(lx>rc[0]&&lx<rc[2]&&ly>rc[1]&&ly<rc[3])inside[q]=1; }      /* round 157: a light standing on a block is not shut in by it */
    var segs=S.seg.filter(function(s){ if(s[4]!==undefined&&inside[s[4]])return false; var mx=Math.min(s[0],s[2]), Mx=Math.max(s[0],s[2]), my=Math.min(s[1],s[3]), My=Math.max(s[1],s[3]); return Mx>lx-R&&mx<lx+R&&My>ly-R&&my<ly+R; });
    segs.push([lx-R,ly-R,lx+R,ly-R],[lx+R,ly-R,lx+R,ly+R],[lx+R,ly+R,lx-R,ly+R],[lx-R,ly+R,lx-R,ly-R]);
    var ang=[]; segs.forEach(function(s){ [[s[0],s[1]],[s[2],s[3]]].forEach(function(p){ var a=Math.atan2(p[1]-ly,p[0]-lx); ang.push(a-0.0008,a,a+0.0008); }); });
    ang.sort(function(a,b){ return a-b; }); var pts=[];
    ang.forEach(function(a){ var dx=Math.cos(a), dy=Math.sin(a), best=1e9;
      for(var i=0;i<segs.length;i++){ var s=segs[i], sx=s[2]-s[0], sy=s[3]-s[1], den=dx*sy-dy*sx; if(Math.abs(den)<1e-9)continue; var t=((s[0]-lx)*sy-(s[1]-ly)*sx)/den, u=((s[0]-lx)*dy-(s[1]-ly)*dx)/den; if(t>0&&u>=0&&u<=1&&t<best)best=t; }
      if(best<1e9)pts.push(lx+dx*best,ly+dy*best); });
    return pts; },
  // ── the light map: dark everywhere, each light cutting its glow through what it can see ──
  mapInit:function(sc,S){ /* Dec 25 (run 4, L-v13): the light map at a quarter of the screen's width and height, blurred back up (?lmq=2 for the old half size) */
    var q=+((/[?&]lmq=(\d)/.exec(location.search)||[])[1])||4; S.mapQ=q; var w=Math.ceil(sc.scale.width/q), h=Math.ceil(sc.scale.height/q), k='fx156_map_'+(++ZFX156._n||(ZFX156._n=1)); S.mapTex=sc.textures.createCanvas(k,w,h); S.mapCtx=S.mapTex.getContext(); S.mapW=w; S.mapH=h;
    S.map=sc.add.image(0,0,k).setOrigin(0,0).setScrollFactor(0).setDepth(12.45).setDisplaySize(sc.scale.width,sc.scale.height); S.cache={};
    try{ S.map.enableFilters(); S.map.filters.internal.addBlur(1,2,2,1); }catch(e){} },      /* soft shadow edges */
  lightMap:function(sc,S,t){ var g=S.mapCtx, cam=sc.cameras.main, V=cam.worldView, k=cam.zoom/(S.mapQ||2), W=S.mapW, H=S.mapH;
    g.globalCompositeOperation='source-over'; g.clearRect(0,0,W,H); g.fillStyle='rgba(6,8,14,'+(ZFX156.AMB*(S.ambK||1))+')'; g.fillRect(0,0,W,H); g.globalCompositeOperation='destination-out';
    var draw=function(lx,ly,R,inten,key){ if(lx+R<V.x||lx-R>V.right||ly+R<V.y||ly-R>V.bottom)return; var poly=key&&S.cache[key]; if(!poly){ poly=ZFX156.vis(S,lx,ly,R*1.05); if(key)S.cache[key]=poly; }
      g.save(); g.beginPath(); for(var i=0;i<poly.length;i+=2){ var X=(poly[i]-V.x)*k, Y=(poly[i+1]-V.y)*k; if(i)g.lineTo(X,Y); else g.moveTo(X,Y); } g.closePath(); g.clip();
      var cx=(lx-V.x)*k, cy=(ly-V.y)*k, rr=R*k, gr=g.createRadialGradient(cx,cy,0,cx,cy,rr); gr.addColorStop(0,'rgba(0,0,0,'+Math.min(1,inten)+')'); gr.addColorStop(0.55,'rgba(0,0,0,'+Math.min(1,inten*0.6)+')'); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.fillRect(cx-rr,cy-rr,rr*2,rr*2); g.restore(); };
    S.L.forEach(function(L,i){ draw(L.x,L.y,L.rNow*1.15,Math.min(1,0.75*(L.f||1)),'L'+i+'|'+Math.round(L.rNow/12)); });
    if(S.hero)draw(sc.px,sc.py-16,S.heroR||ZFX156.HERO.r,0.95,null);
    S.mapTex.refresh(); },
  // ── on a floor ──
  build:function(sc){ if(sc._fx156)return; var S=sc._fx156={L:[]}, m=sc._lab||{}; ZFX156.tex(sc); var P=ZFX156.pick;
    if(ZFX156.v4()){ try{ sc.lights.enable().setAmbientColor(0x9aa0b0); }catch(e){} }
    if(P.faces)ZFX156.faces(sc,S); else S.seg=ZFX156.segments([]);
    if(P.sources){ (m.sprites||[]).forEach(function(sp){ var kd=ZFX156.kind(sp.zid); if(!kd)return; ZFX156.add(sc,S,kd,sp.x,sp.y,sp.zh||48,sp.zid); });
      // the painted pieces placed straight on the scene (puzzle stones, rune obelisks…): their picture's id is in their texture's name
      sc.children.list.slice().forEach(function(o){ if(o.type!=='Image'||!o.visible||!o.texture)return; var mm=/^zs_(.+?)_\d+n?$/.exec(o.texture.key); if(!mm)return; var id=mm[1], kd=ZFX156.kind(id); if(!kd)return; if(S.L.some(function(L){ return Math.hypot(L.x-o.x,L.y+L.h*0.55-o.y)<TILE; }))return;
        ZFX156.add(sc,S,kd,o.x,o.y,o.displayHeight||48,id); });
      // every painted glow of the floor a real light (skipping the ones already on a piece)
      (m.lights||[]).forEach(function(G){ if(S.L.some(function(L){ return Math.hypot(L.x-G.x,L.y-G.y)<TILE*1.5; }))return; var c=ZFX156.hex(G.col||'#ffd27a'), warm=((c>>16)&255)>(c&255)+30;
        ZFX156.add(sc,S,warm?(G.flicker?'fire':'lava'):'glow',G.x,G.y+20,40,null,{col:G.col,r:Math.max(70,(G.r||60)*1.4),i:0.5+(G.a||0.3),lift:20}); }); }
    // round 157 (Kris: "things like lava should provide a light source"): lava painted into the floor — found from a small copy of the floor
    // picture kept when it went to the graphics card — lights where it pools (at most 12)
    if(P.sources&&sc._fxBase){ var Bs=sc._fxBase, bk=Bs.k, bg=Bs.cv.getContext('2d'), bw=Bs.cv.width, bh=Bs.cv.height, BI=bg.getImageData(0,0,bw,bh).data, cell=Math.max(4,Math.round(TILE*3*bk)), lv=[];
      for(var cy=0;cy<bh;cy+=cell)for(var cx=0;cx<bw;cx+=cell){ var n=0, sx=0, sy=0; for(var yy=cy;yy<Math.min(bh,cy+cell);yy++)for(var xx=cx;xx<Math.min(bw,cx+cell);xx++){ var o=(yy*bw+xx)*4, r=BI[o], gg=BI[o+1], bb=BI[o+2]; if(r>185&&gg>45&&gg<190&&bb<95&&r-bb>120){ n++; sx+=xx; sy+=yy; } }
        if(n>cell*cell*0.2)lv.push([sx/n/bk,sy/n/bk,n]); }
      lv.sort(function(a,b){ return b[2]-a[2]; }).slice(0,12).forEach(function(q){ if(S.L.some(function(L){ return Math.hypot(L.x-q[0],L.y-q[1])<TILE*2.5; }))return; ZFX156.add(sc,S,'lava',q[0],q[1]+10,24,null,{lift:10,k:0.9}); }); }
    if(P.sconces&&S.faceTiles){ var used=[], el=(sc._site&&sc._site.el)||'', cold=/water|ice|frost/.test(el), every=ZFX156.SCONCE_EVERY, FT={}; S.faceTiles.forEach(function(ft){ FT[ft[0]+','+ft[1]]=1; });
      var run=function(x,y){ return FT[(x-1)+','+y]&&FT[(x+1)+','+y]; };
      S.faceTiles.forEach(function(ft){ var x=ft[0], y=ft[1]; if(used.length>=ZFX156.SCONCE_MAX||!run(x,y)||(x+y*3)%3)return; if(used.some(function(u){ return Math.abs(u[0]-x)<every&&Math.abs(u[1]-y)<2; }))return; if(S.L.some(function(L){ return Math.hypot(L.x-(x+0.5)*TILE,L.y-(y+1)*TILE)<TILE*3; }))return;
        used.push([x,y]); var cx=(x+0.5)*TILE, fy=(y+1)*TILE-2, id=cold?'dg_crystal':'cw_torch', hh=cold?26:30;
        var im=typeof ZScn!=='undefined'&&ZScn.has(id)?ZScn.image(sc,id,cx,fy,1,fy+1,{shadow:false}):null; if(im){ var kk=hh/Math.max(1,im.displayHeight); im.setScale(im.scaleX*kk); }
        var Ls=ZFX156.add(sc,S,cold?'crystal':'fire',cx,fy,hh,im?id:null,{k:cold?0.9:0.85,w:12,bowl:0.92}); if(Ls&&im)Ls.img=im; }); }
    // round 157 (Kris on the wisp: "wisps are a great way to add light where its needed"): where a stretch of floor is far from every light, a
    // wisp drifts (at most 5 a floor, 10 tiles apart; its colour by the site's element)
    if(P.sources&&ZFX156.WISPS){ var Tt=sc.dtiles, ws_=[], el2=(sc._site&&sc._site.el)||'', wcol=/fire|lava|ember/.test(el2)?'#ffb070':/water|ice|frost/.test(el2)?'#a8e0ff':'#b8a8ff';
      for(var wy=2;wy<Tt.length-2;wy+=5)for(var wx=2;wx<Tt[0].length-2;wx+=5){ if(ws_.length>=ZFX156.WISPS)break; if(Tt[wy][wx]===DNG.WALL)continue; var cxw=(wx+0.5)*TILE, cyw=(wy+0.5)*TILE;
        if(S.L.some(function(L){ return Math.hypot(L.x-cxw,L.y-cyw)<TILE*7; }))continue; if(ws_.some(function(q){ return Math.hypot(q[0]-cxw,q[1]-cyw)<TILE*10; }))continue; ws_.push([cxw,cyw]); }
      ws_.forEach(function(q){ ZFX156.wisp(sc,q[0],q[1],36,wcol); }); S.wisps=ws_.length; }
    if(P.hero!==false&&sc._zlHero){ try{ sc.lights.removeLight(sc._zlHero); }catch(e){} sc._zlHero=null; }      /* the looks' torch gives way to this one (round 157: unless pick.hero is false — the quick fixes keep it) */
    if(P.hero!==false&&ZFX156.v4()){ try{ S.hero=sc.lights.addLight(sc.px,sc.py,ZFX156.HERO.r,ZFX156.hex(ZFX156.HERO.col),ZFX156.HERO.i); S.hero.z=70; }catch(e){} }
    if(P.heroShadow){ S.hs=sc.add.image(sc.px,sc.py,'fx156_dot').setTint(0x000000).setDepth(-4.3).setOrigin(0.5,0.5); }
    if(P.shadows)ZFX156.mapInit(sc,S);
    // the old darkness picture steps aside (the light map takes its place); the fog of the unexplored floor stays
    if(P.shadows)try{ if(sc._darkRT)sc._darkRT.setVisible(false); sc.children.list.forEach(function(o){ if(o.texture&&/^dngdark/.test(o.texture.key))o.setVisible(false); }); }catch(e){}
    if(typeof ZLOOK!=='undefined'&&ZLOOK.v4()){ try{ ZLOOK.litAll(sc,[true,0.6,1/3]); }catch(e){} } },
  clear:function(sc){ var S=sc._fx156; if(!S)return; try{ S.L.forEach(function(L){ [L.glow,L.halo,L.em].concat(L.parts.map(function(p){ return p.o; })).forEach(function(o){ if(o&&o.destroy)o.destroy(); }); if(L.light)sc.lights.removeLight(L.light); }); if(S.facesIm)S.facesIm.destroy(); if(S.map)S.map.destroy(); if(S.hs)S.hs.destroy(); if(S.hero)sc.lights.removeLight(S.hero); if(S.map){ if(sc._darkRT)sc._darkRT.setVisible(true); sc.children.list.forEach(function(o){ if(o.texture&&/^dngdark/.test(o.texture.key))o.setVisible(true); }); } }catch(e){} sc._fx156=null; }      /* off again: the old darkness back */
};
(function(){ if(typeof DungeonScene==='undefined')return; var P=DungeonScene.prototype, u0=P.update;
  P.update=function(time,ms){ var r=u0?u0.apply(this,arguments):undefined; try{ if(ZFX156.on&&this.dtiles&&this._lab){ var key=(this._site&&this._site.id)+'|'+this.floor; if(this._fx156k!==key||!this._fx156){ ZFX156.clear(this); this._fx156k=key; ZFX156.build(this); }
        ZFX156.tick(this,this._fx156,(time||0)/1000,Math.min(0.1,(ms||16)/1000)); } else if(this._fx156){ ZFX156.clear(this); this._fx156k=null; } }catch(e){ if(!ZFX156._warned){ ZFX156._warned=1; console.warn('fx156',e); } } return r; }; })();
// · a wisp: a small magic light drifting round a point — its light moves, so every shadow it throws turns (the Lab's "wisp in the dark")
ZFX156.wisp=function(sc,cx,cy,R,col){ var S=sc._fx156; if(!S)return null; col=col||'#b8a8ff'; var L=ZFX156.add(sc,S,'glow',cx,cy,30,null,{col:col,r:170,i:1.1,lift:16});
  var core=sc.add.image(cx,cy,'fx156_dot').setBlendMode(Phaser.BlendModes.ADD).setTint(ZFX156.hex(col)).setScale(1.6).setDepth(9000); L.parts.push({o:core,sx:1.6,sy:1.6,ph:0,sp:5});
  L.orbit={cx:cx,cy:cy,R:R,t0:Math.random()*6}; S.cache={}; return L; };
(function(){ var t0=ZFX156.tick; ZFX156.tick=function(sc,S,t,dt){ S.L.forEach(function(L,i){ if(!L.orbit)return; var a=L.orbit.t0+t*0.7, x=L.orbit.cx+Math.cos(a)*L.orbit.R, y=L.orbit.cy+Math.sin(a*1.3)*L.orbit.R*0.6; L.x=x; L.y=y-16; L.halo.setPosition(x,y); if(L.em)L.em.setPosition(x,y-16); L.parts.forEach(function(p){ p.o.setPosition(x,y-16); });
    Object.keys(S.cache||{}).forEach(function(k){ if(k.indexOf('L'+i+'|')===0)delete S.cache[k]; }); }); return t0.apply(this,arguments); }; })();

// round 157: a small copy (⅛ size) of a site's floor picture, kept before the game empties it on the graphics card — for finding painted lava
(function(){ if(typeof gpuTex!=='function')return; var g0=gpuTex; gpuTex=function(scene,key,cv){ try{ if(/^base_dl/.test(key)&&cv&&cv.width>8){ var k=1/8, c=document.createElement('canvas'); c.width=Math.ceil(cv.width*k); c.height=Math.ceil(cv.height*k); c.getContext('2d').drawImage(cv,0,0,c.width,c.height); scene._fxBase={cv:c,k:k}; } }catch(e){} return g0.apply(this,arguments); }; })();
