// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzj-title147.js — round 147c: THE TITLE AS A PAINTED SERIES (Kris on the round-146 loop: "this is bad, it needs to be multiple images
// ║ compiled into a video, not just weird moving things").
// ║  · Twelve full paintings of the title he picked (title3_f01…f12, each the same picture a twelfth of a loop further on: the falls, the
// ║    lava, the windmill, the aurora in the sky and the lake, the floes, the animals, a leaping fish, leaves and motes).
// ║  · Played like a film: each frame held about a third of a second and cross-faded into the next, round and round.
// ║  · Used as soon as all twelve are in (until then the round-146 title shows). Switches: ZT147.on, ZT147.FPS.
// ═══════════════════════════════════════════════════════════════════════
var ZT147={ on:true, N:12, FPS:3, imgs:[], ok:false,
  id:function(k){ return 'title3_f'+(k<9?'0':'')+(k+1); },
  load:function(){ if(ZT147._l||!ZT147.on||typeof ZCUT==='undefined'||!ZCUT.painted)return; var urls=[]; for(var k=0;k<ZT147.N;k++){ var u=ZCUT.painted(ZT147.id(k)); if(!u)return; urls.push(u); }
    ZT147._l=1; var n=0; urls.forEach(function(u,k){ var im=new Image(); im.onload=function(){ ZT147.imgs[k]=im; if(++n===ZT147.N)ZT147.ok=true; }; im.src=u; }); },
  draw:function(c,W,H){ var im=ZT147.imgs[0], IW=im.naturalWidth, IH=im.naturalHeight, s=Math.max(W/IW,H/IH), dx=(W-IW*s)/2, dy=(H-IH*s)*(window.ZTDY!==undefined?window.ZTDY:0.25);
    var T=performance.now()/1000*ZT147.FPS, f0=Math.floor(T)%ZT147.N, f1=(f0+1)%ZT147.N, a=T-Math.floor(T); a=a*a*(3-2*a);      /* a soft cross-fade */
    c.drawImage(ZT147.imgs[f0],dx,dy,IW*s,IH*s); c.save(); c.globalAlpha=a; c.drawImage(ZT147.imgs[f1],dx,dy,IW*s,IH*s); c.restore(); }
};
if(typeof ZT146!=='undefined'){ var _zt147d=ZT146.draw; ZT146.draw=function(c,W,H){ ZT147.load(); if(ZT147.on&&ZT147.ok)return ZT147.draw(c,W,H); return _zt147d.apply(this,arguments); }; }
