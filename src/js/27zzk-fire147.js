// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzk-fire147.js — round 147e: the feast hall's fire as PAINTED LOOPS (Kris on take 3: "the flames need to have very minor movement, and
// ║ show themselves moving in rich outline"; he chose a painted loop). Six painted frames of the brazier flame (mv_feast_flame_1…6) stand over
// ║ each of the fourteen braziers of the lit hall, and six of a low tongue of flame (mv_feast_tongue_1…6) along the central fire trench; each
// ║ steps through its frames at about five a second, every flame at its own point in the loop, so the hall never pulses as one. The round-146
// ║ whole-picture glimmer stops while they are in. Boxes measured from the painting (tools/world/feast_fires.json). Switch: ZFIRE147.on.
// ═══════════════════════════════════════════════════════════════════════
var ZFIRE147={ on:true, FPS:5, N:6, W:1536, H:1024,
  B:[[602,63,49,48],[885,58,52,54],[248,184,30,49],[1266,193,23,39],[555,267,34,46],[933,256,48,68],[515,485,60,80],[955,485,68,81],[112,673,40,72],[1381,677,41,68],[481,670,57,98],[994,670,68,99],[270,853,46,80],[1219,866,39,66]],
  HEARTH:[690,242,140,398],
  ready:function(){ if(typeof ZScn==='undefined'||!ZScn.has)return false; for(var i=1;i<=ZFIRE147.N;i++)if(!ZScn.has('mv_feast_flame_'+i)||!ZScn.has('mv_feast_tongue_'+i))return false; return true; },
  // the flame drawn over each brazier: its foot at the foot of the painted flame, as tall as the painted flame and a little more
  mount:function(sc,W,H){ var sx=W/ZFIRE147.W, sy=H/ZFIRE147.H, out=[];
    var mk=function(kind,x,y,h,i){ var T=[]; for(var f=1;f<=ZFIRE147.N;f++){ var t=ZScn.texture(sc,'mv_feast_'+kind+'_'+f,0,{shadow:false}); if(!t)return; T.push(t); }
      var im=sc.add.image(x,y,T[0].key).setOrigin(0.5,1).setDepth(-9.8); im.setScale(T[0].scale*h/T[0].h); out.push({im:im,T:T,ph:i*1.37}); };
    ZFIRE147.B.forEach(function(b,i){ mk('flame',(b[0]+b[2]/2)*sx,(b[1]+b[3])*sy+2*sy,b[3]*1.15*sy,i); });
    var Hh=ZFIRE147.HEARTH; for(var k=0;k<5;k++){ var y=(Hh[1]+Hh[3]*(0.12+k*0.19))*sy; mk('tongue',(Hh[0]+Hh[2]/2)*sx,y,Hh[2]*0.42*sy,20+k); }
    return out; },
  tick:function(L,t){ L.forEach(function(o){ var f=Math.floor(t*ZFIRE147.FPS+o.ph*ZFIRE147.N)%ZFIRE147.N; if(o.f!==f){ o.f=f; o.im.setTexture(o.T[f].key); } }); }
};
(function(){ if(typeof FeastHallScene==='undefined')return; var P=FeastHallScene.prototype, b0=P._bg, u0=P.update;
  P._bg=function(lit){ var r=b0.apply(this,arguments); try{ if(!ZFIRE147.on||!lit||!ZFIRE147.ready())return r; var self=this, W=typeof ZFEAST!=='undefined'?ZFEAST.W:1536, H=typeof ZFEAST!=='undefined'?ZFEAST.H:1024;
      if(self._f147)self._f147.forEach(function(o){ o.im.destroy(); }); self._f147=ZFIRE147.mount(self,W,H); self._f147t=0; }catch(e){ if(typeof console!=='undefined')console.warn('fire147',e&&e.message); } return r; };
  P.update=function(time,dt){ var r=u0?u0.apply(this,arguments):undefined; if(this._f147&&this._f147.length){ this._f147t=(this._f147t||0)+(dt||16)/1000; ZFIRE147.tick(this._f147,this._f147t);
      var S=this._f146s; if(S&&S.over&&S.over.active)S.over.setAlpha(0); } return r; }; })();
