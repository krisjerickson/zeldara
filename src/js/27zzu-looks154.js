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
var ZLOOK={ on:false, pick:{grade:true, hall:true, torch:true, alive:true},
  P:{ grade:{con:0.09, sat:0.12, warm:0.03, vig:0.25, bloom:{threshold:0.9, blurRadius:3, blurSteps:4, blendAmount:0.3}},
      hall:{amb:0x5a4c48, lightR:150, lightI:1.5, hearthI:1.2, col:0xffa040, self:[true,0.55,1/3], grade:{con:0.12, sat:0.08, warm:0.05, vig:0.42}},
      torch:{amb:0x3a4252, heroR:260, heroI:1.6, heroCol:0xffd8a0, self:[true,0.6,1/3], grade:{con:0.1, sat:0.05, warm:0.02, vig:0.5}},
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
  litAll:function(sc,self){ var n=0; (sc.children.list||[]).forEach(function lit(o){ if(!o||o.depth>=9000&&!o._zlForce)return; if(o.type==='Container'){ (o.list||[]).forEach(lit); return; }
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
  if(typeof WorldScene!=='undefined')hook(WorldScene,function(sc,t){ if(ZLOOK.pick.grade)ZLOOK.grade(sc.cameras.main); if(ZLOOK.pick.alive)ZLOOK.life(sc,t,sc.player); });
  if(typeof DungeonScene!=='undefined')hook(DungeonScene,function(sc,t){ if(ZLOOK.pick.alive){ ZLOOK.life(sc,t,sc.bCont||sc.playerCont); (sc.monsters||[]).forEach(function(m,i){ if(m&&!m.dead&&m.cont)ZLOOK.alive(m.cont,t,!!(m._m&&m._m.aggro),i*1.3); }); } }); })();
// the hero breathes or bobs by whether they moved since the last frame
ZLOOK.life=function(sc,t,o){ if(!o||!o.scene)return; var mv=o._zlx!==undefined&&(Math.abs(o.x-o._zlx)+Math.abs(o.y-o._zly))>0.3; o._zlx=o.x; o._zly=o.y; ZLOOK.alive(o,t,mv,0); };
