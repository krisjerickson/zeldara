// ═══════════════════════════════════════════════════════════════════════
// ║ 10o-outline.js — the hero's outline where something stands in front of him (round 45, redone in round 46).
// ║ Round 45 (Kris): "hero outline through the roof is great, and anytime the hero is behind or partially behind something, like a tree, you
// ║ should also do this outline approach".
// ║ Round 46 (Kris): "Best would be to only hide the portion of you behind the object, instead of your entire sprite turning color" → card:
// ║ "Hidden + thin outline" — the covered part is hidden like real depth and only that part shows a thin outline of the hero.
// ║ How: the hero is depth-sorted as before (what stands in front hides him). When a standing picture in front overlaps him, a small
// ║ render texture above the scenery draws a thin teal ring of his shape (his pictures tint-filled at four 1.5 px offsets, his own shape
// ║ erased from the middle), masked by the pictures in front — so the ring shows only where he is covered. All on the GPU: the round 45
// ║ version read every picture's pixels back once (getImageData), which was a long frame the first time he passed behind a big picture.
// ║ Used by the World (10-scene-world), the adventure sites (12-scene-dungeon) and the houses (11-scene-building).
// ║ ZOL.keep / ZOL.mask only mark a picture as one that can stand in front (im._zcv). Switch: ZOL.on (Dev: ZOL.on=false).
// ═══════════════════════════════════════════════════════════════════════
var ZOL={ on:true, COL:0x7ff5e6, A:0.95, W:1.5, PAD:6,
  /* round 155 (Phaser 4): a render texture there buffers its draws until render() and draws each object as it is THEN — the one stamp moved
     between draws would all land in its last place — so on Phaser 4 each draw is rendered at once */
  _d:function(t,o,x,y){ if(x===undefined)t.draw(o); else t.draw(o,x,y); if(ZENG.v4&&t.render)t.render(); }, _e:function(t,o,x,y){ if(x===undefined)t.erase(o); else t.erase(o,x,y); if(ZENG.v4&&t.render)t.render(); },
  mask:function(cv){ if(!cv)return null; cv._zm=true; return true; },          // marks a picture that can stand in front (the callers then set im._zcv); nothing is read back any more
  keep:function(im,cv,res,lazy){ if(!im||!cv)return; var h=(cv.height||0)/(res||1); if(cv.width>1&&h<30)return; im._zcv=true; },
  _parts:function(cont){ var L=[]; (cont.list||[]).forEach(function(c){ if(c.type==='Image'&&c.visible&&c.alpha>0.05&&c.texture&&c.texture.key!=='__DEFAULT'&&c.texture.key!=='__MISSING'&&!c._zolSkip)L.push(c); }); return L; },
  // the hero's box in world space
  _box:function(cont,parts){ var b=null; parts.forEach(function(c){ var r=c.getBounds(); if(r.width<4||r.height<6)return; if(!b)b={x:r.x,y:r.y,r:r.right,bt:r.bottom}; else { b.x=Math.min(b.x,r.x); b.y=Math.min(b.y,r.y); b.r=Math.max(b.r,r.right); b.bt=Math.max(b.bt,r.bottom); } }); return b; },
  // the standing pictures in front of the hero whose box overlaps his
  _front:function(scene,cont,b){ var d0=cont.depth, L=scene.children.list, out=[];
    for(var i=0;i<L.length;i++){ var o=L[i]; if(o===cont||o.depth<=d0||!o.visible||o.alpha<0.35||!o._zcv||o.blendMode!==0||(o.scrollFactorX!==undefined&&o.scrollFactorX!==1))continue;
      if(o.cameraFilter&&scene.cameras&&(o.cameraFilter&scene.cameras.main.id))continue;
      if(ZENG.v4&&o.texture&&/^dngdark/.test(o.texture.key))continue;      /* round 156: on Phaser 4 the ring is not cut to shape, so the room's darkness must not count as standing in front */
      var dw=o.displayWidth, dh=o.displayHeight, ox=o.x-o.originX*dw, oy=o.y-o.originY*dh; if(ox+dw<b.x||ox>b.r||oy+dh<b.y||oy>b.bt)continue; out.push(o); }
    if(ZOL.mons)ZOL._monFront(scene,cont,b,d0,out);
    return out; },
  // round 64d (Kris: "when you are fighting a boss and you are behind it, you can get lost. we need to make the outline like we do for when you
  // are behind objects and buildings"): a monster or boss standing in front of the hero counts too — its pictures (inside its container) mask
  // the ring like any standing picture
  mons:true,
  _monFront:function(scene,cont,b,d0,out){ var L=(scene.sys&&scene.sys.settings.key==='Dungeon')?scene.monsters:(scene.worldMonsters||scene.monsters); if(!L)return;
    for(var i=0;i<L.length;i++){ var m=L[i], c=m&&m.cont; if(!c||m.dead||!c.scene||!c.visible||c.alpha<0.35||c.depth<=d0||m._lazyVis)continue; if(Math.abs(m.x-cont.x)>420||Math.abs(m.y-cont.y)>420)continue;
      var r; try{ r=c.getBounds(); }catch(e){ continue; } if(r.right<b.x||r.x>b.r||r.bottom<b.y||r.y>b.bt)continue;
      (function walk(L2){ L2.forEach(function(o){ if(o.type==='Container'){ if(o.visible&&o.list)walk(o.list); return; } if(o.type!=='Image'&&o.type!=='Sprite')return; if(!o.visible||o.alpha<0.35||o.blendMode!==0||!o.texture||o.texture.key==='__DEFAULT'||o.texture.key==='__MISSING')return;
        if(o.width*Math.abs(o.scaleX)<6)return; o._zolPart=true; out.push(o); }); })(c.list||[]); } },
  /* round 177c (Kris: "some weird effect has come up in the game with poor image of the hero" — the hero pale, glowing, blurry beside a
     berry bush): on Phaser 4 the ring is not cut to the covering picture, so ANY picture in front — a bush at his feet — drew his whole
     stamped shape over him, and on some graphics cards that stamp came out as a pale, low-resolution copy. On Phaser 4 only a picture that
     really hides him counts now: one taller than he is that covers a third of his box (a tree, a house, a wall — not a bush). */
  _covers:function(o,b){ try{ if(o._zolPart)return true; var dw=o.displayWidth, dh=o.displayHeight, ox=o.x-o.originX*dw, oy=o.y-o.originY*dh, hh=b.bt-b.y, hw=b.r-b.x;
      if(dh<hh*1.2)return false; var ix=Math.max(0,Math.min(ox+dw,b.r)-Math.max(ox,b.x)), iy=Math.max(0,Math.min(oy+dh,b.bt)-Math.max(oy,b.y)); return ix*iy>=hw*hh*0.33; }catch(e){ return false; } },
  tick:function(scene,cont,depth){ if(!scene||!cont||!cont.scene)return; var S=scene._zol||(scene._zol={n:0,front:[]});
    S.n++; var parts=ZOL._parts(cont), b=(ZOL.on&&cont.visible&&parts.length)?ZOL._box(cont,parts):null;
    if(S.n%2===0||!b)S.front=b?ZOL._front(scene,cont,b):[]; else S.front=S.front.filter(function(o){ return o.scene&&o.visible; });      // a chunk can be parked or dropped between two looks
    if(b&&S.front.length&&ZENG.v4)S.front=S.front.filter(function(o){ return ZOL._covers(o,b); });      /* round 177c: see ZOL._covers */
    if(!b||!S.front.length){ if(S.rt)S.rt.setVisible(false); return; }
    try{ ZOL._draw(scene,cont,parts,b,S,depth); }catch(e){ if(S.rt)S.rt.setVisible(false); ZOL._err=(ZOL._err||0)+1; if(ZOL._err>30)ZOL.on=false; if(typeof console!=='undefined')console.warn('outline:',e&&e.message); } },
  _draw:function(scene,cont,parts,b,S,depth){ var P=ZOL.PAD, x0=Math.floor(b.x-P), y0=Math.floor(b.y-P), w=Math.ceil(b.r-b.x+2*P), h=Math.ceil(b.bt-b.y+2*P);
    if(!S.rt||!S.rt.scene){ S.rt=scene.add.renderTexture(0,0,w,h).setOrigin(0,0); S.rt._zolSkip=true; S.mrt=ZENG.v4?scene.add.renderTexture(0,0,w,h).setOrigin(0,0).setVisible(false):scene.make.renderTexture({x:0,y:0,width:w,height:h,add:false}).setOrigin(0,0); if(ZENG.v4)S.mrt._zolSkip=true;      /* round 155: Phaser 4 — a render texture made off the display list was never drawn into */
      S.stamp=scene.make.image({x:0,y:0,key:parts[0].texture.key,add:false}); S.useMask=!ZENG.v4&&!!(S.rt.setMask&&S.mrt.createBitmapMask); S.manual=!ZENG.v4&&!!(scene.cameras&&scene.cameras.main&&Math.abs(scene.cameras.main.zoom-1)>0.001);      /* round 155: on Phaser 4 the ring is not cut to the covering picture yet (its masks draw nothing here): the whole ring shows while something stands in front — to finish in the Phaser 4 sweep */ if(!ZENG.v4&&S.useMask&&!S.manual){ S.bmask=S.mrt.createBitmapMask(); S.rt.setMask(S.bmask); S.masked=true; } }      /* round 140 (Kris: "on the mobile version the outline is always offset a bit"): a phone's camera is zoomed (0.82), and a bitmap mask does not follow a zoomed camera — there the covered part is cut by drawing instead (S.manual) */
    if(S.rt.width<w||S.rt.height<h){ S.rt.resize(Math.max(w,S.rt.width),Math.max(h,S.rt.height)); S.mrt.resize(Math.max(w,S.mrt.width),Math.max(h,S.mrt.height)); }
    S.rt.setPosition(x0,y0).setDepth(depth).setVisible(true).setAlpha(ZOL.A); S.mrt.setPosition(x0,y0);
    var rt=S.rt, st=S.stamp, sx=cont.scaleX, sy=cont.scaleY, W=ZOL.W;
    var place=function(c,dx,dy){ if(st.texture.key!==c.texture.key||st.frame.name!==c.frame.name)st.setTexture(c.texture.key,c.frame.name);
      st.setOrigin(c.originX,c.originY).setScale(c.scaleX*sx,c.scaleY*sy).setFlip(c.flipX,c.flipY).setAngle(c.angle).setPosition(cont.x+c.x*sx-x0+dx,cont.y+c.y*sy-y0+dy); };
    rt.clear();
    // round 49 (lag): each draw into a render texture is its own render pass, so the pieces go in batches — one pass for the ring, one for the
    // cut-out, one for the mask — instead of one per piece (was about 15 passes a frame whenever something stood in front of him)
    var T=rt.texture, B=!ZENG.v4&&T&&T.beginDraw&&T.batchDraw&&T.endDraw;
    // the ring: his shape filled at four small offsets, his own shape taken out of the middle
    ZENG.tintFill(st,ZOL.COL).setAlpha(1);
    if(B){ T.beginDraw(); parts.forEach(function(c){ [[W,0],[-W,0],[0,W],[0,-W]].forEach(function(o){ place(c,o[0],o[1]); T.batchDraw(st); }); }); T.endDraw(); }
    else parts.forEach(function(c){ [[W,0],[-W,0],[0,W],[0,-W]].forEach(function(o){ place(c,o[0],o[1]); ZOL._d(rt,st); }); });
    if(B){ T._eraseMode=true; T.beginDraw(); parts.forEach(function(c){ place(c,0,0); T.batchDraw(st); }); T.endDraw(true); T._eraseMode=false; }
    else parts.forEach(function(c){ place(c,0,0); ZOL._e(rt,st); });
    st.clearTint();
    // round 66 (Kris: "the outline shows up elsewhere on the screen, and you still can't see yourself behind the boss"): behind a monster or
    // boss the whole ring shows (no mask to line up with a moving, flipping, scaled boss), with a see-through copy of the hero inside it
    var monFront=S.front.some(function(o){ return o._zolPart; });
    if(monFront){ if(S.useMask){ S.mrt.clear(); S.mrt.fill(0xffffff,1); }      /* round 66c: the mask is filled whole instead of being taken off and put back */ st.setAlpha(0.6); if(B){ T.beginDraw(); parts.forEach(function(c){ place(c,0,0); T.batchDraw(st); }); T.endDraw(); } else parts.forEach(function(c){ place(c,0,0); ZOL._d(rt,st); }); st.setAlpha(1); S.rt.setDepth(Math.max(depth,13.2)); return; }
    // only where he is covered: the mask is the pictures in front of him
    if(S.useMask){ var m=S.mrt, MT=m.texture, flat=S.front.filter(function(o){ return !o._zolPart; }), parts2=S.front.filter(function(o){ return o._zolPart; }); m.clear(); if(B&&MT&&MT.beginDraw){ MT.beginDraw(); flat.forEach(function(o){ MT.batchDraw(o,o.x-x0,o.y-y0); }); MT.endDraw(); } else flat.forEach(function(o){ ZOL._d(m,o,o.x-x0,o.y-y0); });
      // a monster's pictures sit inside its container: each is stamped where it stands in the world
      if(parts2.length){ if(!S.stamp2||!S.stamp2.scene)S.stamp2=scene.make.image({x:0,y:0,key:parts2[0].texture.key,add:false}); var s2=S.stamp2, Mx=S._mx||(S._mx=new Phaser.GameObjects.Components.TransformMatrix());
        parts2.forEach(function(o){ try{ var w=o.getWorldTransformMatrix(Mx), d=w.decomposeMatrix(); if(s2.texture.key!==o.texture.key||s2.frame.name!==o.frame.name)s2.setTexture(o.texture.key,o.frame.name);
          s2.setOrigin(o.originX,o.originY).setScale(d.scaleX,d.scaleY).setRotation(d.rotation).setFlip(o.flipX,o.flipY).setAlpha(1).setPosition(d.translateX-x0,d.translateY-y0); ZOL._d(m,s2); }catch(e){} }); }
      if(S.manual){ var inv=S.inv; if(!inv||!inv.scene||inv.width<m.width||inv.height<m.height){ try{ if(inv)inv.destroy(); }catch(e){} inv=S.inv=scene.make.renderTexture({x:0,y:0,width:m.width,height:m.height,add:false}).setOrigin(0,0); }
        inv.clear(); inv.fill(0xffffff,1); ZOL._e(inv,m,0,0); ZOL._e(rt,inv,0,0); } }
  }
};
// round 86c (Kris: "in the mobile version, i notice the outlines when you are behind things is offset, slightly above and right compared to
// what it should be … it also went away after some playing"): the outline's mask is drawn in a buffer the size of the screen when it is
// made; a phone resizes the game after it starts (the address bar slides away, the phone turns), and the mask stayed at the old size —
// shifted — until the scene was rebuilt. On every resize the outline's buffers are dropped and made again at the new size.
ZOL.reset=function(){ try{ (game.scene.scenes||[]).forEach(function(sc){ var S=sc._zol; if(!S||!S.rt)return; try{ if(S.rt.clearMask)S.rt.clearMask(true); }catch(e){} try{ S.rt.destroy(); }catch(e){} try{ S.mrt.destroy(); }catch(e){} try{ S.stamp.destroy(); }catch(e){} try{ if(S.inv)S.inv.destroy(); }catch(e){} S.inv=null; S.rt=null; S.mrt=null; S.stamp=null; S.bmask=null; S.masked=false; }); }catch(e){} };
(function hook(){ if(typeof game==='undefined'||!game||!game.scale||!game.scale.on){ setTimeout(hook,500); return; } var t=null; game.scale.on('resize',function(){ clearTimeout(t); t=setTimeout(ZOL.reset,120); }); })();
