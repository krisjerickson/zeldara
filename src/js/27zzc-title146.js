// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzc-title146.js — round 146: THE TITLE MOVES, IN FRAMES (Kris: "the flow video for the title screen is going poorly. Can we work on
// ║ developing ~10-20 frames for the different movement we are looking for instead?").
// ║  · The title is the painting Kris picked (title2_c, a full painted room picture), cover-fitted to the screen.
// ║  · Over it, only what moves: 20 frames of one loop at 10 a second, cross-faded (tools/title/title_frames.py → title_pack.py →
// ║    assets/title/t146/): the waterfalls (Cinderheim's lava fall too) and the lava rivers, the windmill's sails, the aurora in the sky and
// ║    in the lake, the ice floes bobbing, the hare, fox and owl breathing, the crystals, a small leaping fish, leaves from the willows and
// ║    motes from the World Tree.
// ║  · Until the painting is in, the old title shows. Switch: ZT146.on.
// ═══════════════════════════════════════════════════════════════════════
var ZT146={ on:true, BASE:'assets/title/t146/', img:null, idx:null, strips:{}, ok:false,
  load:function(){ if(ZT146._l||!ZT146.on)return; ZT146._l=1; var u=typeof ZCUT!=='undefined'&&ZCUT.painted&&ZCUT.painted(ZT144.PICK); if(!u)return;
    var im=new Image(); im.onload=function(){ ZT146.img=im; ZT146.ok=true; }; im.src=u;
    if(typeof ZT153!=='undefined'&&ZT153.on)return;      /* round 177g (play-test): the round-153 title draws its own strips (t153), so these 51 (3.6 MB, b00 alone 2.7 MB) were downloaded on every title for nothing */
    fetch(ZT146.BASE+'index.json').then(function(r){ return r.ok?r.json():null; }).then(function(J){ if(!J)return; ZT146.idx=J; J.boxes.forEach(function(b){ var s=new Image(); s.onload=function(){ ZT146.strips[b.f]=s; }; s.src=ZT146.BASE+b.f; }); }).catch(function(){}); },
  draw:function(c,W,H){ var im=ZT146.img, J=ZT146.idx, IW=(J&&J.w)||im.naturalWidth, IH=(J&&J.h)||im.naturalHeight, s=Math.max(W/IW,H/IH), dx=(W-IW*s)/2, dy=(H-IH*s)*(window.ZTDY!==undefined?window.ZTDY:0.25);      /* a little more of the sky (the aurora) than of the foreground */
    c.drawImage(im,dx,dy,IW*s,IH*s); if(!J)return;
    var T=performance.now()/1000*J.fps, f0=Math.floor(T)%J.n, f1=(f0+1)%J.n, a=T-Math.floor(T);
    J.boxes.forEach(function(b){ var S=ZT146.strips[b.f]; if(!S)return; var cc=b.c||J.n, X=dx+b.x*s, Y=dy+b.y*s, w=b.w*s, h=b.h*s;
      c.drawImage(S,(f0%cc)*b.w,Math.floor(f0/cc)*b.h,b.w,b.h,X,Y,w,h); c.save(); c.globalAlpha=a; c.drawImage(S,(f1%cc)*b.w,Math.floor(f1/cc)*b.h,b.w,b.h,X,Y,w,h); c.restore(); }); } };
(function(){ if(typeof ZT144==='undefined'||typeof ZScn==='undefined')return; var p0=ZT144.paint;
  ZT144.paint=function(sc,c,W,H,t){ ZT146.load(); if(!ZT146.on||!ZT146.ok)return p0.apply(this,arguments); var d0=ZScn.draw, bg=ZT144.BG;
    ZScn.draw=function(cx,id){ if(id===bg){ ZT146.draw(cx,W,H); return true; } return d0.apply(ZScn,arguments); };
    try{ return p0.apply(this,arguments); }finally{ ZScn.draw=d0; } }; })();
