// ═══════════════════════════════════════════════════════════════════════
// ║ 27zp-fire146.js — round 146: the feast hall's fire, painted and calm (Kris on the painted frames: "the flames moving are way too much. they need
// ║ to flicker slightly"; and: "it both needs to be slower and needs to move less overall. but keep painted ones").
// ║ The lit hall shows its first painted frame; one of the other three fades in over it to at most a quarter, slowly (about 3 s a cycle), then the
// ║ next — so the fire only glimmers. The drawn flames (fire B) step aside while the painted frames are in. Switch: ZFIRE146.on; ZFIRE146.MAX/PERIOD.
// ═══════════════════════════════════════════════════════════════════════
var ZFIRE146={ on:true, MAX:0.9, PERIOD:1.0,      /* round 146, take 3 (Kris: take 2 "way too subtle … like the previous video with flames moving, but they just can't move quite as much"): the flames swap fully and faster, still only inside the flames */ F:['room_feast_hall_lit_f1','room_feast_hall_lit_f2','room_feast_hall_lit_f3','room_feast_hall_lit_f4'],
  /* round 146 (Kris, again: "the flames moving are way too much. they need to flicker slightly"): the four paintings differ a little everywhere,
     so fading whole pictures made the hall shimmer. Now only the flames change: each frame is cut down to where it is both bright and different
     from the first (the torches, the braziers, the hearth), softened at the edge, and only that is faded in and out. */
  masked:function(sc,keys){ var out=[keys[0]]; for(var i=1;i<keys.length;i++){ var mk=keys[i]+'_m'; if(!sc.textures.exists(mk)){ try{ var A=sc.textures.get(keys[0]).getSourceImage(), B=sc.textures.get(keys[i]).getSourceImage(), w=B.width, h=B.height;
          var ca=document.createElement('canvas'); ca.width=w; ca.height=h; var xa=ca.getContext('2d'); xa.drawImage(A,0,0,w,h); var da=xa.getImageData(0,0,w,h).data;
          var cb=document.createElement('canvas'); cb.width=w; cb.height=h; var xb=cb.getContext('2d'); xb.drawImage(B,0,0); var ib=xb.getImageData(0,0,w,h), db=ib.data;
          var cm=document.createElement('canvas'); cm.width=w; cm.height=h; var xm=cm.getContext('2d'), im=xm.createImageData(w,h), dm=im.data;
          for(var p=0;p<db.length;p+=4){ var d=Math.abs(db[p]-da[p])+Math.abs(db[p+1]-da[p+1])+Math.abs(db[p+2]-da[p+2]), l=Math.max(db[p]+db[p+1]+db[p+2],da[p]+da[p+1]+da[p+2])/3, a=Math.max(0,Math.min(1,(d-50)/60))*Math.max(0,Math.min(1,(l-110)/60)); dm[p+3]=a*255; }
          xm.putImageData(im,0,0); var cs=document.createElement('canvas'); cs.width=w; cs.height=h; var xs=cs.getContext('2d'); xs.filter='blur(8px)'; xs.drawImage(cm,0,0); xs.drawImage(cm,0,0); xs.filter='none';
          xb.globalCompositeOperation='destination-in'; xb.drawImage(cs,0,0); sc.textures.addCanvas(mk,cb); }catch(e){ console.warn('fire146 mask',e); mk=keys[i]; } } out.push(mk); } return out; },
  ready:function(){ return typeof ZCUT!=='undefined'&&ZFIRE146.F.every(function(id){ return !!ZCUT.painted(id); }); } };
(function(){ if(typeof FeastHallScene==='undefined')return; var P=FeastHallScene.prototype, b0=P._bg, u0=P.update;
  P._bg=function(lit){ var r=b0.apply(this,arguments); if(!ZFIRE146.on||!lit||!ZFIRE146.ready())return r; var self=this, W=ZFEAST.W, H=ZFEAST.H;
    this._r145f=this._r145f||[];      /* the drawn flames are not made */
    var keys=ZFIRE146.F.map(function(id){ return 'fh146_'+id; }), todo=0;
    ZFIRE146.F.forEach(function(id,i){ if(!self.textures.exists(keys[i])){ todo++; self.load.image(keys[i],ZCUT.painted(id)); } });
    var go=function(){ if(!self.sys||!self.textures.exists(keys[0]))return; if(self._f146)self._f146.forEach(function(o){ o.destroy(); });
      var mk=ZFIRE146.masked(self,keys), base=self.add.image(0,0,keys[0]).setOrigin(0,0).setDisplaySize(W,H).setDepth(-9.95), over=self.add.image(0,0,mk[1]).setOrigin(0,0).setDisplaySize(W,H).setDepth(-9.9).setAlpha(0);
      self._f146=[base,over]; self._f146s={t:0,i:1,keys:mk,over:over}; };
    if(todo){ this.load.once('complete',go); this.load.start(); } else go(); return r; };
  P.update=function(time,dt){ var r=u0?u0.apply(this,arguments):undefined; var S=this._f146s; if(S&&S.over&&S.over.active){ S.t+=(dt||16)/1000; var u=S.t/ZFIRE146.PERIOD;
      if(u>=1){ S.t=0; u=0; S.i=S.i%3+1; S.over.setTexture(S.keys[S.i]); } S.over.setAlpha(ZFIRE146.MAX*Math.sin(Math.PI*u)); } return r; }; })();
