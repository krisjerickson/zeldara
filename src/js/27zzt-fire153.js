// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzt-fire153.js — round 153: the feast hall's fire, four new options from Kris's notes on takes 1–7.
// ║  For every option (and the hall as it plays now):
// ║  · "falling embers need to be removed": they were never the fire's — the realm's theme layer (the falling autumn leaves, a page overlay
// ║    over the whole game) showed through indoors. It is hidden while you are in the feast hall, a building or the Glory room.
// ║  · "the orbs oscillate too fast": they drift 3 px over 4 s (was 6 px over 1.8 s).
// ║  · "i also like being able to see even more of the hall like this zoom out": the camera at 1.2 (was 1.5).
// ║  · "the glowing coals look great": take 7's coals stay in every option.
// ║  The options (ZFIRE153.opt; Kris ✓ C in round 154 — null would bring back take 7):
// ║  · A — the painted hall, calm (take 3, "very well positioned … but the flames just move too far right and left"): each brazier blends
// ║    the hall's own four painted flames continuously, every brazier on its own time, each frame shifted so its flame stands on the same
// ║    spot (no lean side to side); the big frame (f3) only ever half in.
// ║  · B — the painted loops, sunk and smooth (takes 6/7: "too high off the braziers", "more images in between"): the six-frame loops set
// ║    down into the bowls and always mid-blend (no holds), a little shorter.
// ║  · C — the drawn fire, reshaped (take 1, "closest to being good"): each flame grows from a semicircle sitting in its bowl, 0.85 of the
// ║    bowl wide; the glow round it tight; the rising embers kept but only over the coal bed.
// ║  · D — A's painted flames with C's semicircle of light at each bowl and the embers over the coals.
// ═══════════════════════════════════════════════════════════════════════
var ZFIRE153={ opt:'C',      /* round 154: Kris ✓ C (the drawn fire, reshaped) — the hall's fire now; A, B and D stay switchable */ ZOOM:1.2, ORB_DY:3, ORB_MS:4000, BOWL:1.25, CUP:0.85, F3MAX:0.4, AMAX:0.85,
  COALS:[748,300,24,250],      /* the coal bed of the long hearth (on the 1536 × 1024 painting), measured: the embers rise only from here */
  INDOOR:['FeastHall','Building','GloryRoom'],
  // the realm's theme layer (falling leaves, sand, spores) is an outdoor thing
  ambient:function(){ try{ var el=document.getElementById('ambient-layer'); if(!el||typeof game==='undefined'||!game.scene)return; var inside=ZFIRE153.INDOOR.some(function(k){ return game.scene.isActive(k); });
      var want=inside?'none':''; if(el.style.display!==want)el.style.display=want; }catch(e){} },
  B:function(){ return (typeof ZFIRE147!=='undefined'&&ZFIRE147.B)||[]; },
  // A / D: one brazier's crop of painted frame k, its flame moved to stand where frame 1's does
  crops:function(sc,keys){ var self=ZFIRE153, out=[], src=keys.map(function(k){ return sc.textures.get(k).getSourceImage(); }), fx=src[0].width/1536, fy=src[0].height/1024;
    var cent=function(im,x0,y0,w,h){ var c=document.createElement('canvas'); c.width=w; c.height=h; var g=c.getContext('2d'); g.drawImage(im,x0,y0,w,h,0,0,w,h); var d=g.getImageData(0,0,w,h).data, sx=0, n=0;
      for(var p=0;p<d.length;p+=4){ var R=d[p], G=d[p+1], Bb=d[p+2]; if(R>200&&G>90&&Bb<140&&R-Bb>80){ sx+=(p/4)%w; n++; } } return n?sx/n:w/2; };
    self.B().forEach(function(b,i){ var cx=b[0]+b[2]/2, rim=b[1]+b[3], cw=b[2]*2.2, top=b[1]-b[3]*0.7, ch=rim-top+b[3]*0.08;
      var X0=Math.round((cx-cw/2)*fx), Y0=Math.round(top*fy), Wc=Math.round(cw*fx), Hc=Math.round(ch*fy), c0=cent(src[0],X0,Y0,Wc,Hc), L=[];
      for(var k=1;k<keys.length;k++){ var key='f153c_'+i+'_'+k; if(!sc.textures.exists(key)){ var dx=Math.round(cent(src[k],X0,Y0,Wc,Hc)-c0), c=document.createElement('canvas'); c.width=Wc; c.height=Hc; var g=c.getContext('2d');
          g.drawImage(src[k],X0+dx,Y0,Wc,Hc,0,0,Wc,Hc);
          // soft oval round the flame; its foot fades out just above the rim so the bowl itself never moves
          var m=document.createElement('canvas'); m.width=Wc; m.height=Hc; var mg=m.getContext('2d'), gr=mg.createRadialGradient(Wc/2,Hc*0.62,0,Wc/2,Hc*0.62,Wc*0.5); gr.addColorStop(0,'rgba(0,0,0,1)'); gr.addColorStop(0.62,'rgba(0,0,0,1)'); gr.addColorStop(1,'rgba(0,0,0,0)');
          mg.fillStyle=gr; mg.fillRect(0,0,Wc,Hc);
          var lg=mg.createLinearGradient(0,Hc-b[3]*0.16*fy,0,Hc); lg.addColorStop(0,'rgba(0,0,0,1)'); lg.addColorStop(1,'rgba(0,0,0,0)'); mg.globalCompositeOperation='destination-in'; mg.fillStyle=lg; mg.fillRect(0,0,Wc,Hc);
          g.globalCompositeOperation='destination-in'; g.drawImage(m,0,0); sc.textures.addCanvas(key,c); }
        L.push(key); }
      out.push({b:b,keys:L,ph:[i*1.7,i*2.9+1,i*0.6+2],x:cx,top:top,w:cw,h:ch}); });
    return out; },
  mountA:function(sc){ var self=ZFIRE153, W=ZFEAST.W, H=ZFEAST.H, sx=W/1536, sy=H/1024, keys=[1,2,3,4].map(function(n){ return 'fh146_room_feast_hall_lit_f'+n; });
    if(!keys.every(function(k){ return sc.textures.exists(k); }))return null; var C=self.crops(sc,keys), L=[];
    C.forEach(function(o){ var ims=o.keys.map(function(k){ return sc.add.image(o.x*sx,o.top*sy,k).setOrigin(0.5,0).setDisplaySize(o.w*sx,o.h*sy).setDepth(-9.78).setAlpha(0); }); L.push({o:o,ims:ims}); });
    return L; },
  tickA:function(L,t){ var self=ZFIRE153, W=[1.31,0.97,1.73]; L.forEach(function(e){ var a=e.ims.map(function(im,j){ var s=Math.sin(t*W[j]*0.9+e.o.ph[j])*0.6+Math.sin(t*W[j]*0.37+e.o.ph[j]*1.9)*0.4; s=Math.max(0,s); return s*s*(j===1?self.F3MAX:1); });
      var sum=a.reduce(function(p,q){ return p+q; },0); if(sum>self.AMAX)a=a.map(function(v){ return v*self.AMAX/sum; }); e.ims.forEach(function(im,j){ im.setAlpha(a[j]); }); }); },
  // C / D: the flame that grows from a semicircle in the bowl
  tex:function(sc){ if(typeof ZR145B!=='undefined'&&ZR145B.flameTex)try{ ZR145B.flameTex(sc); }catch(e){} if(sc.textures.exists('f153_tear_3'))return; for(var v=0;v<4;v++){ var Wt=64, Ht=160, c=document.createElement('canvas'); c.width=Wt; c.height=Ht; var x=c.getContext('2d'), r=Wt*0.46, cy=Ht-r*0.62, cx=Wt/2;
      [[1,'255,120,30',0.75],[0.72,'255,186,60',0.85],[0.42,'255,244,205',0.95]].forEach(function(Ly){ var rr=r*Ly[0], hh=(Ht-r)*Ly[0]*1.02, lean=(v-1.5)*0.05*Wt, tx=cx+lean;
        x.beginPath(); x.moveTo(cx-rr,cy); x.bezierCurveTo(cx-rr,cy-hh*0.45,tx-rr*0.25,cy-hh*0.75,tx,cy-hh); x.bezierCurveTo(tx+rr*0.25,cy-hh*0.75,cx+rr,cy-hh*0.45,cx+rr,cy);
        x.ellipse(cx,cy,rr,rr*0.62,0,0,Math.PI,false); x.closePath();
        var g=x.createLinearGradient(0,cy+rr*0.62,0,cy-hh); g.addColorStop(0,'rgba('+Ly[1]+','+Ly[2]+')'); g.addColorStop(0.6,'rgba('+Ly[1]+','+(Ly[2]*0.7)+')'); g.addColorStop(1,'rgba('+Ly[1]+',0)'); x.fillStyle=g; x.fill(); });
      sc.textures.addCanvas('f153_tear_'+v,c); }
    if(!sc.textures.exists('f153_cup')){ var c2=document.createElement('canvas'); c2.width=128; c2.height=64; var y=c2.getContext('2d'); y.save(); y.translate(64,0); y.scale(1,0.62); var g2=y.createRadialGradient(0,0,0,0,0,64); g2.addColorStop(0,'rgba(255,200,110,0.95)'); g2.addColorStop(0.55,'rgba(255,150,60,0.55)'); g2.addColorStop(1,'rgba(255,120,40,0)');
      y.beginPath(); y.moveTo(-64,0); y.arc(0,0,64,0,Math.PI,false); y.closePath(); y.fillStyle=g2; y.fill(); y.restore(); sc.textures.addCanvas('f153_cup',c2); }
    if(!sc.textures.exists('dot')){ var dc=document.createElement('canvas'); dc.width=dc.height=8; var dx=dc.getContext('2d'); dx.fillStyle='#fff'; dx.beginPath(); dx.arc(4,4,4,0,Math.PI*2); dx.fill(); sc.textures.addCanvas('dot',dc); } },
  mountC:function(sc,flames){ var self=ZFIRE153, W=ZFEAST.W, H=ZFEAST.H, sx=W/1536, sy=H/1024, L=[]; self.tex(sc);
    self.B().forEach(function(b,i){ var cx=(b[0]+b[2]/2)*sx, rim=(b[1]+b[3])*sy, D=b[2]*self.BOWL*sx, w=D*self.CUP;
      // the semicircle of light in the bowl: its flat side along the rim, as wide as the flame's foot
      var cup=sc.add.image(cx,rim-1,'f153_cup').setOrigin(0.5,0).setBlendMode(Phaser.BlendModes.ADD).setDepth(-9.76).setDisplaySize(w,w*0.31); L.push({o:cup,k:'c',a:flames?0.55:0.7,ph:i*1.3});
      var gl=sc.add.image(cx,rim-b[3]*sy*0.35,'r145_glow').setBlendMode(Phaser.BlendModes.ADD).setDepth(-9.77); if(sc.textures.exists('r145_glow')){ gl.setDisplaySize(D*1.5,b[3]*sy*1.1); L.push({o:gl,k:'g',a:flames?0.22:0.32,ph:i*2.1}); } else gl.destroy();
      if(!flames)return;
      for(var n=0;n<2;n++){ var o=sc.add.image(cx+(n-0.5)*w*0.16,rim+w*0.18,'f153_tear_'+((i+n)%4)).setOrigin(0.5,1).setBlendMode(Phaser.BlendModes.ADD).setDepth(-9.75);
        o.setDisplaySize(w*(n?0.86:1),b[3]*sy*1.12+w*0.18); L.push({o:o,k:'f',sx:o.scaleX,sy:o.scaleY,ph:i*1.9+n*2.4,sp:2.2+((i*7+n*3)%5)*0.35}); } });
    return L; },
  tickC:function(L,t){ L.forEach(function(e){ if(!e.o.scene)return; if(e.k!=='f'){ e.o.setAlpha(e.a*(0.8+0.14*Math.sin(t*1.7+e.ph)+0.06*Math.sin(t*5.3+e.ph))); return; }
      var n=0.5+0.25*Math.sin(t*e.sp+e.ph)+0.15*Math.sin(t*e.sp*2.1+e.ph*1.7)+0.1*Math.sin(t*7.7+e.ph); e.o.scaleY=e.sy*(0.86+0.24*n); e.o.scaleX=e.sx*(0.94+0.08*Math.sin(t*e.sp*1.3+e.ph)); e.o.rotation=0.035*Math.sin(t*e.sp*0.7+e.ph); e.o.setAlpha(0.7+0.25*n); }); },
  embers:function(sc){ var W=ZFEAST.W, H=ZFEAST.H, sx=W/1536, sy=H/1024, C=ZFIRE153.COALS;
    var em=sc.add.particles(0,0,typeof ZPZ!=='undefined'?ZPZ.tex(sc,{kind:'ember'}):'dot',{x:{min:C[0]*sx,max:(C[0]+C[2])*sx},y:{min:C[1]*sy,max:(C[1]+C[3])*sy},lifespan:{min:900,max:1900},speedY:{min:-28,max:-12},speedX:{min:-4,max:4},scale:{start:0.28,end:0},alpha:{start:0.85,end:0},tint:[0xffd060,0xff9030],frequency:90,blendMode:'ADD'}).setDepth(-9.7);
    em._keep=1; return em; },
  // set the chosen option up in the lit hall (after the painted loops and the coals are in)
  apply:function(sc){ var self=ZFIRE153, o=self.opt; if(sc._f153o===o&&sc._f153f===sc._f147)return; sc._f153o=o; sc._f153f=sc._f147;
    (sc._f153L||[]).forEach(function(e){ (e.ims||[e.o]).forEach(function(im){ try{ im.destroy(); }catch(x){} }); }); sc._f153L=null; sc._f153A=null; if(sc._f153em){ try{ sc._f153em.destroy(); }catch(x){} sc._f153em=null; }
    var loops=sc._f147||[]; loops.forEach(function(e){ e.im.setVisible(!o||o==='B'); if(e.nx)e.nx.setVisible(!o||o==='B'); });
    if(o==='B')self.sink(sc);
    if(o==='C'||o==='D'){ sc._f153L=self.mountC(sc,o==='C'); sc._f153em=self.embers(sc); }
    if(o==='A'||o==='D')sc._f153A='wait'; },
  // B: the loops set down into their bowls and a little shorter
  SINK_B:0.3, H_B:0.96,
  sink:function(sc){ var sy=ZFEAST.H/1024; (sc._f147||[]).forEach(function(e,i){ var b=ZFIRE153.B()[i]; if(!b||e._sunk)return; e._sunk=1; var h0=e.im.displayHeight, h=h0*ZFIRE153.H_B;
      e.im.setScale(e.im.scaleX*ZFIRE153.H_B); if(e.nx)e.nx.setScale(e.im.scaleX); var y=e.im.y+h*(ZFIRE153.SINK_B-0.12); e.im.y=y; if(e.nx)e.nx.y=y; }); } };
setInterval(ZFIRE153.ambient,250);
(function(){ if(typeof FeastHallScene==='undefined')return; var P=FeastHallScene.prototype, c0=P.create, o0=P._orbs, u0=P.update;
  P.create=function(){ var r=c0.apply(this,arguments); try{ this.cameras.main.setZoom(ZFIRE153.ZOOM); ZFIRE153.ambient(); this._f153o=undefined; }catch(e){ console.warn('fire153',e); } return r; };
  P._orbs=function(id){ var r=o0.apply(this,arguments); try{ var im=this._orbIm; if(im){ this.tweens.killTweensOf(im); this.tweens.add({targets:im,y:'-='+ZFIRE153.ORB_DY,duration:ZFIRE153.ORB_MS,yoyo:true,repeat:-1,ease:'Sine.inOut'}); } }catch(e){} return r; };
  P.update=function(time,dt){ var r=u0?u0.apply(this,arguments):undefined; try{ if(this._f147&&this._f147.length){ ZFIRE153.apply(this); var T=this._f147t||0;
      if(this._f153A==='wait'){ var A=ZFIRE153.mountA(this); if(A)this._f153A=A; }
      if(this._f153A&&this._f153A.length)ZFIRE153.tickA(this._f153A,T);
      if(this._f153L)ZFIRE153.tickC(this._f153L,T); } }catch(e){ console.warn('fire153 u',e); } return r; }; })();
// B: the loops always mid-blend — a short hold, a long cross-fade
(function(){ if(typeof ZFIRE147==='undefined')return; var t0=ZFIRE147.tick; ZFIRE147.tick=function(L,t){ if(ZFIRE153.opt!=='B')return t0.apply(this,arguments);
    L.forEach(function(o){ if(o.nx_t===undefined){ o.nx_t=t+Math.random()*0.5; o.f=0; }
      if(o.xf!==undefined){ var u=(t-o.x0)/o.xf; if(u>=1){ o.im.setTexture(o.T[o.f].key); o.nx.setAlpha(0); o.xf=undefined; } else o.nx.setAlpha(u*u*(3-2*u)); }
      else if(t>=o.nx_t){ var f=o.f; while(f===o.f)f=Math.floor(Math.random()*ZFIRE147.N); o.f=f; o.nx.setTexture(o.T[f].key).setAlpha(0); o.x0=t; o.xf=0.55+Math.random()*0.35; o.nx_t=t+o.xf+0.05+Math.random()*0.2; } }); }; })();
