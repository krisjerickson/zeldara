// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzz-r158.js — round 158: Kris's notes from his laptop.
// ║  · The chained dancer of the Sunken Courtyard's "wake" puzzle (Kris: "i also don't like the live woman being shackled, it should be a
// ║    spirit, and it should be moving a bit. we may need sprite images for this"): until her painted spirit frames are in (asked, r158), the
// ║    picture is drawn as a spirit — rune-blue, a little see-through, a soft glow breathing over her — and she sways gently. With the frames
// ║    in (pz158_dancer_1…8), they are wired in to play slowly, to and fro.
// ═══════════════════════════════════════════════════════════════════════
var ZR158={ on:true, SPIRIT:/^pz_wake_sunken_courtyard(_on)?$/, MS:190, FREE_MS:230, TINT:0x8fd8ff, GLOW:0x70d8ff, FR:'pz158_dancer_',
  /* round 159: her painted frames (sc_pz158_dancer) — 8 bound frames played slowly to and fro; when the puzzle is solved, the 4 freed frames
     (the chain breaking, rising) play once and she holds the last, still breathing. Falls back to the recoloured picture until the page is in. */
  frames:function(sc,im,on){ var Z=typeof _scn==='function'?_scn():null; if(!Z||!Z.has||!Z.texture)return false; var ids=[], i;
    if(on){ for(i=1;i<=4;i++)ids.push(ZR158.FR+'free_'+i); } else { for(i=1;i<=8;i++)ids.push(ZR158.FR+i); }
    if(!ids.every(function(id){ return Z.has(id); }))return false;
    var h=(im.displayHeight||96)*1.05, T=ids.map(function(id){ return Z.texture(sc,id,h); }); if(T.some(function(t){ return !t; }))return false;
    im.setTexture(T[0].key).setScale(T[0].scale); if(im.setLighting)try{ im.setLighting(false); }catch(e){} im._zlNoLight=true;
    var gl=sc.add.image(im.x,im.y,T[0].key).setOrigin(im.originX,im.originY).setScale(T[0].scale).setBlendMode(Phaser.BlendModes.ADD).setTint(ZR158.GLOW).setAlpha(0.22).setDepth((im.depth||0)+0.01);
    var n=0, dir=1, play=on&&sc._r158seen, set=function(k){ im.setTexture(T[k].key).setScale(T[k].scale); gl.setTexture(T[k].key).setScale(T[k].scale); };
    if(on&&!play)set(3);
    var ev=sc.time.addEvent({delay:on?ZR158.FREE_MS:ZR158.MS,loop:true,callback:function(){ if(!im.active){ ev.remove(); return; }
      if(on){ if(!play)return; n++; if(n>=4){ play=false; return; } set(n); return; }
      n+=dir; if(n>=7||n<=0)dir=-dir; set(n); }});
    im.once('destroy',function(){ try{ ev.remove(); gl.destroy(); }catch(e){} });
    var y0=im.y; sc.tweens.add({targets:[im,gl],y:y0-(on?4:2),duration:2400,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    sc.tweens.add({targets:gl,alpha:0.34,duration:1800,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    if(!on)sc._r158seen=true; return true; },
  spirit:function(sc,im,on){ if(!im||im._r158)return; if(ZR158.frames(sc,im,on)){ im._r158=1; return; } if(on)return; im._r158=1; var A=Phaser.BlendModes.ADD, y0=im.y;
    // her picture recoloured once into a spirit's: brightness kept, colour turned to pale rune-blue, a little see-through (both engines)
    try{ var src=im.texture.getSourceImage(), key=im.texture.key+'_spirit'; if(!sc.textures.exists(key)&&src&&src.width>1){ var c=document.createElement('canvas'); c.width=src.width; c.height=src.height; var g=c.getContext('2d'); g.drawImage(src,0,0);
        var I=g.getImageData(0,0,c.width,c.height), d=I.data; for(var p=0;p<d.length;p+=4){ if(!d[p+3])continue; var L=0.3*d[p]+0.59*d[p+1]+0.11*d[p+2]; d[p]=Math.min(255,40+L*0.62); d[p+1]=Math.min(255,110+L*0.62); d[p+2]=Math.min(255,170+L*0.42); d[p+3]=Math.round(d[p+3]*0.9); }
        g.putImageData(I,0,0); sc.textures.addCanvas(key,c); }
      if(sc.textures.exists(key))im.setTexture(key); else im.setTint(ZR158.TINT); }catch(e){ im.setTint(ZR158.TINT); }
    if(im.setLighting)try{ im.setLighting(false); }catch(e){} im._zlNoLight=true;      /* a spirit gives its own light: the room's doesn't tint her */
    var gl=sc.add.image(im.x,im.y,im.texture.key,im.frame&&im.frame.name).setOrigin(im.originX,im.originY).setScale(im.scaleX,im.scaleY).setBlendMode(A).setTint(ZR158.GLOW).setAlpha(0.4).setDepth((im.depth||0)+0.01);
    im.once('destroy',function(){ try{ gl.destroy(); }catch(e){} });
    sc.tweens.add({targets:[im,gl],y:y0-3,duration:2400,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    sc.tweens.add({targets:gl,alpha:0.6,duration:1800,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    sc.tweens.add({targets:[im,gl],angle:{from:-1.2,to:1.2},duration:3100,yoyo:true,repeat:-1,ease:'Sine.inOut'}); }
};
(function(){ if(typeof ZS147G==='undefined'||!ZS147G.painted)return; var p0=ZS147G.painted;
  ZS147G.painted=function(sc,ids,x,y,dep){ var im=p0.apply(this,arguments); try{ if(ZR158.on&&im&&ids){ var id=null; for(var i=0;i<ids.length;i++)if(typeof _zsKnown==='function'&&_zsKnown(ids[i])){ id=ids[i]; break; }
        if(id&&ZR158.SPIRIT.test(id))ZR158.spirit(sc,im,/_on$/.test(id)); } }catch(e){} return im; }; })();
