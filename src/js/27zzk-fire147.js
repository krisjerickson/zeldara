// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzk-fire147.js — round 147e: the feast hall's fire as PAINTED LOOPS (Kris on take 3: "the flames need to have very minor movement, and
// ║ show themselves moving in rich outline"; he chose a painted loop). Six painted frames of the brazier flame (mv_feast_flame_1…6) stand over
// ║ each of the fourteen braziers of the lit hall, and six of a low tongue of flame (mv_feast_tongue_1…6) along the central fire trench; each
// ║ steps through its frames at about five a second, every flame at its own point in the loop, so the hall never pulses as one. The round-146
// ║ whole-picture glimmer stops while they are in. Boxes measured from the painting (tools/world/feast_fires.json). Switch: ZFIRE147.on.
// ═══════════════════════════════════════════════════════════════════════
var ZFIRE147={ on:true, FPS:5, N:6, TONGUES:false,      /* round 149 (Kris: "the orbs holding freya and odin look bad now"): the trench tongues lay over the orbs — off */ W:1536, H:1024,
  B:[[602,63,49,48],[885,58,52,54],[248,184,30,49],[1266,193,23,39],[555,267,34,46],[933,256,48,68],[515,485,60,80],[955,485,68,81],[112,673,40,72],[1381,677,41,68],[481,670,57,98],[994,670,68,99],[270,853,46,80],[1219,866,39,66]],
  HEARTH:[690,242,140,398],
  SINK:0.2, FADE:0.28,
  // a copy of a flame frame whose lowest FADE of its height fades to nothing (it grows out of the coals, no hard foot)
  fade:function(sc,t){ var k=t.key+'_fd149'; if(!sc.textures.exists(k)){ try{ var src=sc.textures.get(t.key).getSourceImage(), c=document.createElement('canvas'); c.width=src.width; c.height=src.height; var g=c.getContext('2d'); g.drawImage(src,0,0);
        var gr=g.createLinearGradient(0,c.height*(1-ZFIRE147.FADE),0,c.height); gr.addColorStop(0,'rgba(0,0,0,1)'); gr.addColorStop(1,'rgba(0,0,0,0)'); g.globalCompositeOperation='destination-in'; g.fillStyle=gr; g.fillRect(0,0,c.width,c.height); sc.textures.addCanvas(k,c); }catch(e){ return t; } }
    return Object.assign({},t,{key:k}); },
  ready:function(){ if(typeof ZScn==='undefined'||!ZScn.has)return false; for(var i=1;i<=ZFIRE147.N;i++)if(!ZScn.has('mv_feast_flame_'+i)||!ZScn.has('mv_feast_tongue_'+i))return false; return true; },
  // the flame drawn over each brazier: its foot at the foot of the painted flame, as tall as the painted flame and a little more
  mount:function(sc,W,H){ var sx=W/ZFIRE147.W, sy=H/ZFIRE147.H, out=[];
    var mk=function(kind,x,y,h,i){ var T=[]; for(var f=1;f<=ZFIRE147.N;f++){ var t=ZScn.texture(sc,'mv_feast_'+kind+'_'+f,0,{shadow:false}); if(!t)return; T.push(ZFIRE147.fade(sc,t)); }
      var im=sc.add.image(x,y,T[0].key).setOrigin(0.5,1).setDepth(-9.8); im.setScale(T[0].scale*h/T[0].h); out.push({im:im,T:T,ph:i*1.37}); };
    ZFIRE147.B.forEach(function(b,i){ var h=b[3]*1.15*sy; mk('flame',(b[0]+b[2]/2)*sx,(b[1]+b[3])*sy+h*ZFIRE147.SINK,h,i); });      /* round 149b (Kris: "fires now hover awkwardly above the braziers"): the flame's foot sinks into the bowl (SINK of its height) and fades out there, so it rises from the coals */
    var Hh=ZFIRE147.HEARTH; if(ZFIRE147.TONGUES)for(var k=0;k<5;k++){ var y=(Hh[1]+Hh[3]*(0.12+k*0.19))*sy; mk('tongue',(Hh[0]+Hh[2]/2)*sx,y,Hh[2]*0.42*sy,20+k); }
    return out; },
  /* round 149 (Kris: "they move way too fast, would say decrease speed by ~3X, and don't just cycle it, make them flicker and change the pace and
     tempo of flickering sometimes"): each flame holds a frame for its own while (about three times longer than before, 0.35–1.0 s), then jumps to
     another frame (not the next in line); every few seconds each flame's tempo drifts between slow and lively. */
  tick:function(L,t){ L.forEach(function(o){ if(o.nx===undefined){ o.nx=t+Math.random()*0.8; o.tempo=0.7+Math.random()*0.6; o.tc=t+3+Math.random()*4; o.f=0; }
      if(t>=o.tc){ o.tempo=0.55+Math.random()*0.9; o.tc=t+3+Math.random()*5; }
      if(t>=o.nx){ var f=o.f; while(f===o.f)f=Math.floor(Math.random()*ZFIRE147.N); o.f=f; o.im.setTexture(o.T[f].key); o.nx=t+(0.35+Math.random()*0.65)*o.tempo; } }); }
};
(function(){ if(typeof FeastHallScene==='undefined')return; var P=FeastHallScene.prototype, b0=P._bg, u0=P.update;
  P._bg=function(lit){ var r=b0.apply(this,arguments); try{ if(!ZFIRE147.on||!lit||!ZFIRE147.ready())return r; var self=this, W=typeof ZFEAST!=='undefined'?ZFEAST.W:1536, H=typeof ZFEAST!=='undefined'?ZFEAST.H:1024;
      if(self._f147)self._f147.forEach(function(o){ o.im.destroy(); }); self._f147=ZFIRE147.mount(self,W,H); self._f147t=0; /* round 149 (Kris: "falling embers throughout the scene … a pixelated fire effect added that needs to be removed"): the drawn flames of round 145 and every ember/mote emitter of the lit hall go */
      (self._r145f||[]).forEach(function(e){ try{ e.o.destroy(); }catch(x){} }); self._r145f=[]; (self.children.list||[]).slice().forEach(function(c){ if(c&&c.type==='ParticleEmitter'&&!c._keep)try{ c.destroy(); }catch(x){} }); }catch(e){ if(typeof console!=='undefined')console.warn('fire147',e&&e.message); } return r; };
  P.update=function(time,dt){ var r=u0?u0.apply(this,arguments):undefined; if(this._f147&&this._f147.length){ this._f147t=(this._f147t||0)+(dt||16)/1000; ZFIRE147.tick(this._f147,this._f147t);
      var S=this._f146s; if(S&&S.over&&S.over.active)S.over.setAlpha(0); } return r; }; })();
// round 149: with the painted loops in, the drawn flames of round 145 are never made, and the hall's ember motes go once the painted fire is up
(function(){ if(typeof ZR145B!=='undefined'&&ZR145B.fire){ var f0=ZR145B.fire; ZR145B.fire=function(sc){ if(ZFIRE147.on&&ZFIRE147.ready()){ sc._r145f=sc._r145f||[]; return; } return f0.apply(this,arguments); }; }
  if(typeof FeastHallScene!=='undefined'){ var P=FeastHallScene.prototype, c0=P.create; P.create=function(){ var r=c0.apply(this,arguments); try{ if(this._f147&&this._f147.length)(this.children.list||[]).slice().forEach(function(c){ if(c&&c.type==='ParticleEmitter'&&!c._keep)c.destroy(); }); }catch(e){} return r; }; } })();
