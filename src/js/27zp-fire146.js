// ═══════════════════════════════════════════════════════════════════════
// ║ 27zp-fire146.js — round 146: the feast hall's fire, painted and calm (Kris on the painted frames: "the flames moving are way too much. they need
// ║ to flicker slightly"; and: "it both needs to be slower and needs to move less overall. but keep painted ones").
// ║ The lit hall shows its first painted frame; one of the other three fades in over it to at most a quarter, slowly (about 3 s a cycle), then the
// ║ next — so the fire only glimmers. The drawn flames (fire B) step aside while the painted frames are in. Switch: ZFIRE146.on; ZFIRE146.MAX/PERIOD.
// ═══════════════════════════════════════════════════════════════════════
var ZFIRE146={ on:true, MAX:0.25, PERIOD:3.2, F:['room_feast_hall_lit_f1','room_feast_hall_lit_f2','room_feast_hall_lit_f3','room_feast_hall_lit_f4'],
  ready:function(){ return typeof ZCUT!=='undefined'&&ZFIRE146.F.every(function(id){ return !!ZCUT.painted(id); }); } };
(function(){ if(typeof FeastHallScene==='undefined')return; var P=FeastHallScene.prototype, b0=P._bg, u0=P.update;
  P._bg=function(lit){ var r=b0.apply(this,arguments); if(!ZFIRE146.on||!lit||!ZFIRE146.ready())return r; var self=this, W=ZFEAST.W, H=ZFEAST.H;
    this._r145f=this._r145f||[];      /* the drawn flames are not made */
    var keys=ZFIRE146.F.map(function(id){ return 'fh146_'+id; }), todo=0;
    ZFIRE146.F.forEach(function(id,i){ if(!self.textures.exists(keys[i])){ todo++; self.load.image(keys[i],ZCUT.painted(id)); } });
    var go=function(){ if(!self.sys||!self.textures.exists(keys[0]))return; if(self._f146)self._f146.forEach(function(o){ o.destroy(); });
      var base=self.add.image(0,0,keys[0]).setOrigin(0,0).setDisplaySize(W,H).setDepth(-9.95), over=self.add.image(0,0,keys[1]).setOrigin(0,0).setDisplaySize(W,H).setDepth(-9.9).setAlpha(0);
      self._f146=[base,over]; self._f146s={t:0,i:1,keys:keys,over:over}; };
    if(todo){ this.load.once('complete',go); this.load.start(); } else go(); return r; };
  P.update=function(time,dt){ var r=u0?u0.apply(this,arguments):undefined; var S=this._f146s; if(S&&S.over&&S.over.active){ S.t+=(dt||16)/1000; var u=S.t/ZFIRE146.PERIOD;
      if(u>=1){ S.t=0; u=0; S.i=S.i%3+1; S.over.setTexture(S.keys[S.i]); } S.over.setAlpha(ZFIRE146.MAX*Math.sin(Math.PI*u)); } return r; }; })();
