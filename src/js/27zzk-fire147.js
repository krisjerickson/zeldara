// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzk-fire147.js — round 147e: the feast hall's fire as PAINTED LOOPS (Kris on take 3: "the flames need to have very minor movement, and
// ║ show themselves moving in rich outline"; he chose a painted loop). Six painted frames of the brazier flame (mv_feast_flame_1…6) stand over
// ║ each of the fourteen braziers of the lit hall, and six of a low tongue of flame (mv_feast_tongue_1…6) along the central fire trench; each
// ║ steps through its frames at about five a second, every flame at its own point in the loop, so the hall never pulses as one. The round-146
// ║ whole-picture glimmer stops while they are in. Boxes measured from the painting (tools/world/feast_fires.json). Switch: ZFIRE147.on.
// ║ Round 150 (take 7, Kris on take 6): the boxes measured again (the middle braziers' flames sat off their bowls and too large); the loose
// ║ spark painted into one frame is cut away (it was the "embers"); each frame now cross-fades into the next; the coals of the hearth glimmer again.
// ═══════════════════════════════════════════════════════════════════════
var ZFIRE147={ on:true, FPS:5, N:6, TONGUES:false,      /* round 149 (Kris: "the orbs holding freya and odin look bad now"): the trench tongues lay over the orbs — off */ W:1536, H:1024,
  /* round 150 (Kris on take 6: "the middle of the room braziers don't line up with the fire, and these need to be smaller"): every box measured
     again by hand on the painting, flame tip to bowl rim (the old boxes took in the glow around the middle four and stood up to 40 px too tall) */
  B:[[607,63,26,42],[900,57,27,48],[250,183,30,44],[1260,183,32,44],[557,270,23,37],[950,270,28,38],[515,518,32,40],[987,520,30,38],[110,690,33,45],[1387,687,40,45],[484,692,44,62],[1007,690,43,63],[273,860,50,60],[1213,867,50,60]],
  HEARTH:[690,242,140,398],
  SINK:0.12, FADE:0.3, XF:0.22, GLOW:0.55,      /* round 150: XF the cross-fade between two frames (s); GLOW the coals' glimmer at most */
  // a copy of a flame frame whose lowest FADE of its height fades to nothing (it grows out of the coals, no hard foot)
  fade:function(sc,t){ var k=t.key+'_fd149'; if(!sc.textures.exists(k)){ try{ var src=sc.textures.get(t.key).getSourceImage(), c=document.createElement('canvas'); c.width=src.width; c.height=src.height; var g=c.getContext('2d'); g.drawImage(src,0,0); ZFIRE147.clean(g,c.width,c.height);
        var gr=g.createLinearGradient(0,c.height*(1-ZFIRE147.FADE),0,c.height); gr.addColorStop(0,'rgba(0,0,0,1)'); gr.addColorStop(1,'rgba(0,0,0,0)'); g.globalCompositeOperation='destination-in'; g.fillStyle=gr; g.fillRect(0,0,c.width,c.height); sc.textures.addCanvas(k,c); }catch(e){ return t; } }
    return Object.assign({},t,{key:k}); },
  /* round 150 (Kris: "there are embers flying again"): one painted frame carries a loose spark above the flame, so the random frame jumps threw
     it about like an ember. Each frame keeps only its one flame (the largest joined shape), and the cyan and magenta fringe of the painter's
     outline goes too. */
  clean:function(g,w,h){ var I=g.getImageData(0,0,w,h), d=I.data, n=w*h, lab=new Int32Array(n), best=0, bestN=0, id=0, st=[];
    for(var p=0;p<n;p++){ var q=p*4, r=d[q], gg=d[q+1], b=d[q+2]; if(d[q+3]>0&&(b>gg+18||b>r+6))d[q+3]=0; }
    for(p=0;p<n;p++){ if(lab[p]||d[p*4+3]<24)continue; id++; var cnt=0; st.length=0; st.push(p); lab[p]=id;
      while(st.length){ var v=st.pop(); cnt++; var x=v%w, y=(v-x)/w; for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){ var X=x+dx, Y=y+dy; if(X<0||Y<0||X>=w||Y>=h)continue; var u=Y*w+X; if(!lab[u]&&d[u*4+3]>=24){ lab[u]=id; st.push(u); } } }
      if(cnt>bestN){ bestN=cnt; best=id; } }
    for(p=0;p<n;p++)if(lab[p]!==best&&d[p*4+3]>0){ var near=false; if(d[p*4+3]<24){ var x0=p%w, y0=(p-x0)/w; for(var ey=-2;ey<=2&&!near;ey++)for(var ex=-2;ex<=2;ex++){ var X2=x0+ex, Y2=y0+ey; if(X2>=0&&Y2>=0&&X2<w&&Y2<h&&lab[Y2*w+X2]===best){ near=true; break; } } } if(!near)d[p*4+3]=0; }
    g.putImageData(I,0,0); },
  ready:function(){ if(typeof ZScn==='undefined'||!ZScn.has)return false; for(var i=1;i<=ZFIRE147.N;i++)if(!ZScn.has('mv_feast_flame_'+i)||!ZScn.has('mv_feast_tongue_'+i))return false; return true; },
  // the flame drawn over each brazier: its foot at the foot of the painted flame, as tall as the painted flame and a little more
  mount:function(sc,W,H){ var sx=W/ZFIRE147.W, sy=H/ZFIRE147.H, out=[];
    var mk=function(kind,x,y,h,i,w){ var T=[]; for(var f=1;f<=ZFIRE147.N;f++){ var t=ZScn.texture(sc,'mv_feast_'+kind+'_'+f,0,{shadow:false}); if(!t)return; T.push(ZFIRE147.fade(sc,t)); }
      if(w)h=Math.max(h,w*T[0].h/T[0].w);      /* round 150: tall enough that the moving flame covers the painted one's width (no second flame peeking out beside it) */
      var im=sc.add.image(x,y,T[0].key).setOrigin(0.5,1).setDepth(-9.8), nx=sc.add.image(x,y,T[0].key).setOrigin(0.5,1).setDepth(-9.79).setAlpha(0); im.setScale(T[0].scale*h/T[0].h); nx.setScale(im.scaleX);
      out.push({im:im,nx:nx,T:T,ph:i*1.37}); };
    /* round 150: the flame's foot at the coals, just inside the bowl's front rim; as tall as the painted flame and a little more */
    ZFIRE147.B.forEach(function(b,i){ var h=b[3]*1.08*sy; mk('flame',(b[0]+b[2]/2)*sx,(b[1]+b[3]-3)*sy+h*ZFIRE147.SINK,h,i,b[2]*0.95*sx); });
    var Hh=ZFIRE147.HEARTH; if(ZFIRE147.TONGUES)for(var k=0;k<5;k++){ var y=(Hh[1]+Hh[3]*(0.12+k*0.19))*sy; mk('tongue',(Hh[0]+Hh[2]/2)*sx,y,Hh[2]*0.42*sy,20+k); }
    return out; },
  /* round 149 (Kris: "they move way too fast, would say decrease speed by ~3X, and don't just cycle it, make them flicker and change the pace and
     tempo of flickering sometimes"): each flame holds a frame for its own while (about three times longer than before, 0.35–1.0 s), then jumps to
     another frame (not the next in line); every few seconds each flame's tempo drifts between slow and lively. */
  tick:function(L,t){ L.forEach(function(o){ if(o.nx_t===undefined){ o.nx_t=t+Math.random()*0.8; o.tempo=0.7+Math.random()*0.6; o.tc=t+3+Math.random()*4; o.f=0; }
      if(t>=o.tc){ o.tempo=0.55+Math.random()*0.9; o.tc=t+3+Math.random()*5; }
      /* round 150 (Kris: "blending the different fire images to make a more gradual transition between the frames, as they are currently choppy"):
         the next frame fades in over the one showing (XF s, a little longer when the flame is calm), then takes its place */
      if(o.xf!==undefined){ var u=(t-o.x0)/o.xf; if(u>=1){ o.im.setTexture(o.T[o.f].key); o.nx.setAlpha(0); o.xf=undefined; } else o.nx.setAlpha(u*u*(3-2*u)); }
      else if(t>=o.nx_t){ var f=o.f; while(f===o.f)f=Math.floor(Math.random()*ZFIRE147.N); o.f=f; o.nx.setTexture(o.T[f].key).setAlpha(0); o.x0=t; o.xf=ZFIRE147.XF*(0.8+0.6*o.tempo); o.nx_t=t+(0.35+Math.random()*0.65)*o.tempo+o.xf; } }); },
  /* round 150 (Kris: "we've lost the glow from the center coals"): the coals of the long hearth glimmer again — round 146's painted frames, cut
     down to the hearth alone (feathered), fade in and out slowly; and a low warm light lies along it */
  hearth:function(sc,keys){ var Hh=ZFIRE147.HEARTH; return keys.map(function(k,i){ if(i===0)return k; var hk=k+'_h150'; if(sc.textures.exists(hk))return hk; try{ var src=sc.textures.get(k).getSourceImage(), w=src.width, h=src.height, fx=w/ZFIRE147.W, fy=h/ZFIRE147.H;
      var c=document.createElement('canvas'); c.width=w; c.height=h; var g=c.getContext('2d'); g.drawImage(src,0,0); var m=document.createElement('canvas'); m.width=w; m.height=h; var mg=m.getContext('2d');
      mg.filter='blur('+Math.round(18*fx)+'px)'; mg.fillStyle='#000'; mg.fillRect((Hh[0]+10)*fx,(Hh[1]+14)*fy,(Hh[2]-20)*fx,(Hh[3]-28)*fy); mg.filter='none';
      g.globalCompositeOperation='destination-in'; g.drawImage(m,0,0); sc.textures.addCanvas(hk,c); return hk; }catch(e){ return k; } }); },
  glowOn:function(sc,W,H){ if(typeof CHX==='undefined')return null; CHX.glow(sc); var Hh=ZFIRE147.HEARTH, sx=W/ZFIRE147.W, sy=H/ZFIRE147.H, L=[];
    for(var k=0;k<4;k++){ var y=(Hh[1]+Hh[3]*(0.14+k*0.24))*sy, g=sc.add.image((Hh[0]+Hh[2]/2)*sx,y,'glow').setBlendMode(Phaser.BlendModes.ADD).setTint(0xff9a40).setDepth(-9.85);
      g.setScale(Hh[2]*1.5*sx/128,Hh[3]*0.42*sy/128).setAlpha(0.22); L.push({g:g,ph:k*1.9}); } return L; }
};
(function(){ if(typeof FeastHallScene==='undefined')return; var P=FeastHallScene.prototype, b0=P._bg, u0=P.update;
  P._bg=function(lit){ var r=b0.apply(this,arguments); try{ if(!ZFIRE147.on||!lit||!ZFIRE147.ready())return r; var self=this, W=typeof ZFEAST!=='undefined'?ZFEAST.W:1536, H=typeof ZFEAST!=='undefined'?ZFEAST.H:1024;
      if(self._f147)self._f147.forEach(function(o){ o.im.destroy(); if(o.nx&&o.nx.destroy)o.nx.destroy(); }); self._f147=ZFIRE147.mount(self,W,H); self._f147t=0; (self._f150g||[]).forEach(function(o){ o.g.destroy(); }); self._f150g=ZFIRE147.glowOn(self,W,H)||[]; /* round 149 (Kris: "falling embers throughout the scene … a pixelated fire effect added that needs to be removed"): the drawn flames of round 145 and every ember/mote emitter of the lit hall go */
      (self._r145f||[]).forEach(function(e){ try{ e.o.destroy(); }catch(x){} }); self._r145f=[]; (self.children.list||[]).slice().forEach(function(c){ if(c&&c.type==='ParticleEmitter'&&!c._keep)try{ c.destroy(); }catch(x){} }); }catch(e){ if(typeof console!=='undefined')console.warn('fire147',e&&e.message); } return r; };
  P.update=function(time,dt){ var r=u0?u0.apply(this,arguments):undefined; if(this._f147&&this._f147.length){ this._f147t=(this._f147t||0)+(dt||16)/1000; ZFIRE147.tick(this._f147,this._f147t);
      var S=this._f146s, T=this._f147t; if(S&&S.over&&S.over.active){ if(!S._h150&&ZFIRE147.GLOW>0){ S._h150=1; S.keys=ZFIRE147.hearth(this,S.keys); S.over.setTexture(S.keys[S.i]); }
        S.over.setAlpha(ZFIRE147.GLOW>0?ZFIRE147.GLOW*Math.sin(Math.PI*Math.min(1,S.t/ZFIRE146.PERIOD)):0); }      /* round 150: the coals' glimmer (was 0 since round 147) */
      (this._f150g||[]).forEach(function(o){ o.g.setAlpha(0.17+0.07*Math.sin(T*1.3+o.ph)+0.035*Math.sin(T*3.7+o.ph*2)); }); } return r; }; })();
if(typeof ZFIRE146!=='undefined')ZFIRE146.PERIOD=2.6;      /* round 150: the coals glimmer slowly (one frame in and out over 2.6 s) */
// round 149: with the painted loops in, the drawn flames of round 145 are never made, and the hall's ember motes go once the painted fire is up
(function(){ if(typeof ZR145B!=='undefined'&&ZR145B.fire){ var f0=ZR145B.fire; ZR145B.fire=function(sc){ if(ZFIRE147.on&&ZFIRE147.ready()){ sc._r145f=sc._r145f||[]; return; } return f0.apply(this,arguments); }; }
  if(typeof FeastHallScene!=='undefined'){ var P=FeastHallScene.prototype, c0=P.create; P.create=function(){ var r=c0.apply(this,arguments); try{ if(this._f147&&this._f147.length)(this.children.list||[]).slice().forEach(function(c){ if(c&&c.type==='ParticleEmitter'&&!c._keep)c.destroy(); }); }catch(e){} return r; }; } })();
