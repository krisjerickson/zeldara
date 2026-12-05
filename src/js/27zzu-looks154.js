// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzu-looks154.js — round 154: THE LOOKS PROTOTYPES (Kris: "what are ways we could make zeldara more visually appealing? … from adding in
// ║ shading and more moving sprites all the way to rebuilding it off of the godot engine"). Doc 117 is the deep dive; this file is its
// ║ working proof, on the engine the game already has: Phaser 4 (4.2.1, the build's ?engine=4 switch since round 18) brings real 2D lighting
// ║ (lights + self-shadowing from the painting's own shading, normal maps), and camera filters (colour grade, bloom, vignette, tilt-shift,
// ║ displacement). Phaser 3.60 (today's default) has none of these, so every look here does nothing on 3.60.
// ║ Presets (ZLOOK.P), all OFF until Kris picks in the Lab (ZLOOK.on and ZLOOK.pick):
// ║  · grade   — every outdoor camera: a little more contrast and colour, warmer light, a soft vignette, bloom on the brightest things (lava,
// ║              crystals, the runestone) — the painted world stops looking washed out.
// ║  · hall    — the feast hall lit by its own fires: warm lights on each brazier and the hearth (flickering with the flames), the hall's
// ║              corners and ceiling in shadow, the painting's own relief catching the light (self-shadow).
// ║  · torch   — inside sites: the floor dim, you carrying a warm light, the room's lights glowing; the walls and props catch it.
// ║  · alive   — the procedural life layer (both engines): characters breathe while standing, bob as they walk, trees and grass sway in the wind.
// ═══════════════════════════════════════════════════════════════════════
var ZLOOK={ on:true, pick:{grade:true, hall:false, torch:true, alive:true},      /* round 155: Kris ✓ the grade, the torchlight, light and the life layer — on (Phaser 4); the hall's light is still a "maybe" (a fairer comparison in the Lab) */
  P:{ grade:{con:0.09, sat:0.12, warm:0.03, vig:0.25, bloom:{threshold:0.9, blurRadius:3, blurSteps:4, blendAmount:0.3}},
      hall:{amb:0x8a7a70, lightR:170, lightI:1.25, hearthI:1.0,      /* round 155 (Kris: "hard to tell as the right side is so much darker"): the ambient raised so the lit hall is about as bright overall as today */ col:0xffa040, self:[true,0.55,1/3], grade:{con:0.12, sat:0.08, warm:0.05, vig:0.42}},
      torch:{amb:0x4c566a, heroR:300, heroI:1.55,      /* round 155 (Kris: "its quite a bit darker on the right, but overall looks better"): the room a little lighter, your light wider */ heroCol:0xffd8a0, self:[true,0.6,1/3], grade:{con:0.1, sat:0.05, warm:0.02, vig:0.5}},
      alive:{breathe:0.022, bob:0.06, sway:0.035} },
  v4:function(){ return typeof ZENG!=='undefined'&&ZENG.v4&&typeof game!=='undefined'&&game.renderer&&game.renderer.type===Phaser.WEBGL; },
  // the colour grade, vignette and bloom on one camera
  grade:function(cam,G){ if(!ZLOOK.v4()||!cam||cam._zlg)return null; cam._zlg=1; G=G||ZLOOK.P.grade; var out={};
    try{ var cm=cam.filters.internal.addColorMatrix(); cm.colorMatrix.contrast(G.con||0); cm.colorMatrix.saturate(G.sat||0,true);
      var w=G.warm||0; cm.colorMatrix.multiply([1+w,0,0,0,0, 0,1+w*0.3,0,0,0, 0,0,1-w,0,0, 0,0,0,1,0],true); out.cm=cm;
      if(G.bloom&&Phaser.Actions&&Phaser.Actions.AddEffectBloom)out.bloom=Phaser.Actions.AddEffectBloom(cam,G.bloom)[0];
      if(G.vig)out.vig=cam.filters.external.addVignette(0.5,0.5,0.95,G.vig); }catch(e){ console.warn('zlook grade',e); }
    return out; },
  // every world object of a scene takes light (not the UI above depth 9000, not additive glows)
  litAll:function(sc,self){ var n=0; (sc.children.list||[]).forEach(function lit(o){ if(!o||o._zlNoLight||o.depth>=9000&&!o._zlForce)return;      /* round 158: _zlNoLight — e.g. you, so your own light doesn't wash you out */ if(o.type==='Container'){ (o.list||[]).forEach(lit); return; }
      if(o.blendMode===Phaser.BlendModes.ADD||o.blendMode===1)return; if(o.setLighting){ try{ o.setLighting(true); if(self&&o.setSelfShadow)o.setSelfShadow(self[0],self[1],self[2]); n++; }catch(e){} } }); return n; },
  // the feast hall, lit by its fires
  hall:function(sc){ if(!ZLOOK.v4()||sc._zlh)return; sc._zlh=1; var C=ZLOOK.P.hall, W=ZFEAST.W, H=ZFEAST.H, sx=W/1536, sy=H/1024; sc.lights.enable().setAmbientColor(C.amb);
    var L=sc._zlL=[]; (typeof ZFIRE147!=='undefined'?ZFIRE147.B:[]).forEach(function(b,i){ var l=sc.lights.addLight((b[0]+b[2]/2)*sx,(b[1]+b[3]*0.4)*sy,C.lightR*(0.7+b[2]/60),C.col,C.lightI); l.z=60; L.push({l:l,i:C.lightI,ph:i*1.7}); });
    var Hh=typeof ZFIRE147!=='undefined'?ZFIRE147.HEARTH:[690,242,140,398]; for(var k=0;k<3;k++){ var l2=sc.lights.addLight((Hh[0]+Hh[2]/2)*sx,(Hh[1]+Hh[3]*(0.2+k*0.3))*sy,170,0xff8a30,C.hearthI); l2.z=40; L.push({l:l2,i:C.hearthI,ph:k*2.3}); }
    ZLOOK.litAll(sc,C.self); ZLOOK.grade(sc.cameras.main,C.grade); },
  // inside a site: dim, with you carrying a light
  torch:function(sc){ if(!ZLOOK.v4()||sc._zlt)return; sc._zlt=1; var C=ZLOOK.P.torch; sc.lights.enable().setAmbientColor(C.amb);
    sc._zlHero=sc.lights.addLight(sc.px||0,sc.py||0,C.heroR,C.heroCol,C.heroI); sc._zlHero.z=80; ZLOOK.litAll(sc,C.self); ZLOOK.grade(sc.cameras.main,C.grade); },
  tick:function(sc,t){ if(sc._zlL)sc._zlL.forEach(function(o){ o.l.intensity=o.i*(0.86+0.1*Math.sin(t*5.3+o.ph)+0.05*Math.sin(t*13.1+o.ph*2)); });
    if(sc._zlHero){ sc._zlHero.x=sc.px; sc._zlHero.y=sc.py-10; sc._zlHero.intensity=ZLOOK.P.torch.heroI*(0.95+0.04*Math.sin(t*7.1)); } },
  // the life layer (both engines): a standing character breathes, a walking one bobs, trees and grass lean in the wind
  alive:function(o,t,moving,ph){ var A=ZLOOK.P.alive; if(!o||!o.scene)return; if(o._zlS===undefined){ o._zlS=[o.scaleX,o.scaleY]; }
    var k=moving?A.bob*Math.abs(Math.sin(t*9+ph)):A.breathe*Math.sin(t*2.1+ph); o.scaleY=o._zlS[1]*(1+k); o.scaleX=o._zlS[0]*(1-k*0.45); },
  sway:function(o,t,ph,amt){ if(!o||!o.scene)return; if(o._zlR===undefined)o._zlR=o.rotation||0; var a=(amt||ZLOOK.P.alive.sway); o.rotation=o._zlR+a*(Math.sin(t*1.3+ph)*0.7+Math.sin(t*2.9+ph*1.7)*0.3); }
};
// the hooks: only when switched on (ZLOOK.on) and the look is picked
(function(){ var hook=function(Cls,fn){ if(typeof Cls==='undefined')return; var P=Cls.prototype, u0=P.update; P.update=function(time){ var r=u0?u0.apply(this,arguments):undefined; if(ZLOOK.on){ try{ fn(this,(time||0)/1000); }catch(e){} } return r; }; };
  if(typeof FeastHallScene!=='undefined')hook(FeastHallScene,function(sc,t){ if(ZLOOK.pick.hall)ZLOOK.hall(sc); ZLOOK.tick(sc,t); });
  if(typeof DungeonScene!=='undefined')hook(DungeonScene,function(sc,t){ if(ZLOOK.pick.torch)ZLOOK.torch(sc); ZLOOK.tick(sc,t); });
  if(typeof WorldScene!=='undefined')hook(WorldScene,function(sc,t){ if(ZLOOK.pick.alive)ZLOOK.life(sc,t,sc.player); });      /* the grade: ZLOOK.realm below */
  if(typeof DungeonScene!=='undefined')hook(DungeonScene,function(sc,t){ if(ZLOOK.pick.alive){ ZLOOK.life(sc,t,sc.bCont||sc.playerCont); (sc.monsters||[]).forEach(function(m,i){ if(m&&!m.dead&&m.cont)ZLOOK.alive(m.cont,t,!!(m._m&&m._m.aggro),i*1.3); }); } }); })();
// the hero breathes or bobs by whether they moved since the last frame
ZLOOK.life=function(sc,t,o){ if(!o||!o.scene)return; var mv=o._zlx!==undefined&&(Math.abs(o.x-o._zlx)+Math.abs(o.y-o._zly))>0.3; o._zlx=o.x; o._zly=o.y; ZLOOK.alive(o,t,mv,0); };

// ── round 155 ──
// · a grade per realm (Kris ✓ "a colour script per realm"): Gildenmark warm gold, Fernheim misty teal, Cragland cool and crisp, Cinderheim ember,
//   Asgard pale gold; it eases over 2 s when you cross into another realm
ZLOOK.REALM={1:{con:0.09,sat:0.12,r:1.04,g:1.01,b:0.95}, 2:{con:0.07,sat:0.06,r:0.96,g:1.03,b:1.02}, 3:{con:0.11,sat:0.04,r:0.97,g:0.99,b:1.05}, 4:{con:0.12,sat:0.1,r:1.07,g:0.98,b:0.9}, 5:{con:0.06,sat:0.08,r:1.04,g:1.03,b:0.97}};
ZLOOK.setGrade=function(cm,G){ var M=cm.colorMatrix; M.reset(); M.contrast(G.con||0,true); M.saturate(G.sat||0,true); M.multiply([G.r||1,0,0,0,0, 0,G.g||1,0,0,0, 0,0,G.b||1,0,0, 0,0,0,1,0],true); };
ZLOOK.realm=function(ws,dt){ var cam=ws.cameras&&ws.cameras.main; if(!cam||!ZLOOK.v4())return; if(!cam._zlr){ var o=ZLOOK.grade(cam); if(!o||!o.cm)return; cam._zlr={cm:o.cm, cur:Object.assign({},ZLOOK.REALM[1])}; }
  var R=cam._zlr, sec=ws.currentSection?ws.currentSection():1, T=ZLOOK.REALM[sec]||ZLOOK.REALM[1], k=Math.min(1,dt/2), ch=false;
  Object.keys(T).forEach(function(q){ var d=T[q]-R.cur[q]; if(Math.abs(d)>1e-4){ R.cur[q]+=d*Math.max(k,0.02); ch=true; } }); if(ch||!R.set){ R.set=1; ZLOOK.setGrade(R.cm,R.cur); } };
// · lights for what comes later (new monsters, drops): every second the scene's newer objects take the light too
ZLOOK.relit=function(sc,t,self){ if(!sc._zlt&&!sc._zlh&&!sc._zld)return; if(t-(sc._zlrl||0)<1)return; sc._zlrl=t; ZLOOK.litAll(sc,self); };
// · the frame-rate watch (Kris: "make sure this doesn't add a bunch of lag"): below 45 fps for 4 s the life layer stops, below 38 the lights and
//   bloom go too; they come back only on a new visit. ?fps=1 shows the frame rate in a corner.
ZLOOK.perf={low:0, off:{}};
ZLOOK.watch=function(dt){ try{ var f=game.loop.actualFps||60, P=ZLOOK.perf; if(f<45)P.low+=dt; else P.low=Math.max(0,P.low-dt*0.5);
    if(P.low>4&&!P.off.alive){ P.off.alive=1; ZLOOK.pick.alive=false; console.info('zlook: life layer off (fps '+Math.round(f)+')'); }
    if(P.low>4&&f<38&&!P.off.light){ P.off.light=1; ZLOOK.pick.torch=false; ZLOOK.pick.hall=false; try{ game.scene.getScenes(true).forEach(function(sc){ if(sc.lights&&sc.lights.active)sc.lights.disable(); var c=sc.cameras&&sc.cameras.main; if(c&&c.filters){ c.filters.internal.clear(); c.filters.external.clear(); } }); }catch(e){} console.info('zlook: lights off (fps '+Math.round(f)+')'); }
    var el=ZLOOK._fpsEl; if(el){ el.textContent=Math.round(f)+' fps · Phaser '+(ZENG&&ZENG.ver)+(ZLOOK.on?' · looks on':''); } }catch(e){} };
(function(){ try{ if(/[?&]fps=1/.test(location.search)){ var el=document.createElement('div'); el.style.cssText='position:fixed;left:8px;bottom:8px;z-index:3000;font:12px monospace;color:#9fe8a0;background:rgba(0,0,0,.55);padding:2px 6px;border-radius:4px;pointer-events:none'; document.body.appendChild(el); ZLOOK._fpsEl=el; } }catch(e){}
  var hook=function(Cls,fn){ if(typeof Cls==='undefined')return; var P=Cls.prototype, u0=P.update; P.update=function(time,ms){ var r=u0?u0.apply(this,arguments):undefined; if(ZLOOK.on){ try{ fn(this,(time||0)/1000,Math.min(0.1,(ms||16)/1000)); }catch(e){} } return r; }; };
  if(typeof WorldScene!=='undefined')hook(WorldScene,function(sc,t,dt){ ZLOOK.watch(dt); if(ZLOOK.pick.grade)ZLOOK.realm(sc,dt); });
  if(typeof DungeonScene!=='undefined')hook(DungeonScene,function(sc,t,dt){ ZLOOK.watch(dt); ZLOOK.relit(sc,t,ZLOOK.P.torch.self); });
  if(typeof FeastHallScene!=='undefined')hook(FeastHallScene,function(sc,t,dt){ ZLOOK.relit(sc,t,ZLOOK.P.hall.self); }); })();
// · round 155, for the Lab's side-by-side with Godot: the village at dusk on Phaser 4 (not switched on in the game) — the ambient lowered to
//   dusk blue, every lamp and window glow a real light, the world's pieces lit (and self-shadowed by their own painting)
ZLOOK.dusk=function(ws){ if(!ZLOOK.v4()||ws._zld)return; ws._zld=1; ws.lights.enable().setAmbientColor(0x55608c); var V=ws.cameras.main.worldView, L=ws._zldL=[];
  ws.children.list.forEach(function(o){ if(o.type!=='Image'||!o.texture||o.texture.key!=='glow'||!o.visible)return; if(o.x<V.x-300||o.x>V.right+300||o.y<V.y-300||o.y>V.bottom+300)return;
    var c=o.tintTopLeft||0xffd27a, warm=((c>>16)&255)>(c&255); var l=ws.lights.addLight(o.x,o.y,Math.max(70,o.displayWidth/2*(warm?1.6:1.2)),warm?0xffb866:c,warm?1.3:0.9); l.z=50; L.push({l:l,i:l.intensity,ph:Math.random()*6,w:warm}); });
  ZLOOK.litAll(ws,[true,0.6,1/3]); var cam=ws.cameras.main; if(cam.filters){ var cm=cam.filters.internal.addColorMatrix(); ZLOOK.setGrade(cm,{con:0.08,sat:0.05,r:0.92,g:0.96,b:1.08}); cam.filters.external.addVignette(0.5,0.5,0.95,0.35); } };
ZLOOK.duskTick=function(ws,t){ ZLOOK.relit(ws,t,[true,0.6,1/3]); (ws._zldL||[]).forEach(function(o){ o.l.intensity=o.i*(o.w?(0.88+0.08*Math.sin(t*6.1+o.ph)+0.04*Math.sin(t*15.7+o.ph)):(0.8+0.2*Math.sin(t*1.6+o.ph))); }); };
// · round 155 (Kris on normal maps: "let's try this too in the lab"): a normal map guessed from the painting's own light and dark
//   (tools/godot155/prep_art.py's way: brightness → height → slope) laid under a painted room, so the lights rake across its relief instead
//   of only brightening it. Off in the game; the Lab shows the feast hall with and without it.
ZLOOK.normal=function(sc,imgKey,url){ if(!ZLOOK.v4())return; try{ var T=sc.textures.get(imgKey); if(!T||T._zln)return; T._zln=1; var im=new Image(); im.onload=function(){ try{ T.setDataSource(im); }catch(e){ console.warn('zlook normal',e); } }; im.src=url; }catch(e){} };
