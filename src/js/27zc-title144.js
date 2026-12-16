// ═══════════════════════════════════════════════════════════════════════
// ║ 27zc-title144.js — round 144: THE NEW TITLE SCREEN (Kris's picks in the Lab, "The new title screen": "single z 01; gilded runestone; mirror
// ║ lake under the aurora; logo and buttons side by side, however, i still like having the flowing aurora in the background, see if we can still
// ║ have this").
// ║  · the backdrop: Mirror Lake under the aurora (title_bg_1), filling the screen;
// ║  · the flowing aurora kept: three soft curtains of light drifting across the sky above the lake (drawn live, added light);
// ║  · the logo: single Z 01 (logoz_01) on the left; the buttons: gilded runestone (btn_01_new / btn_01_ret) stacked on the right, glowing when
// ║    you point at them; on a narrow (phone, upright) screen the logo sits above the buttons.
// ║ Until the paintings are in, today's title shows (and switches over by itself once they arrive). Switch: ZT144.on.
// ═══════════════════════════════════════════════════════════════════════
var ZT144={ on:true, AUR:false, BG:'title_bg_1', PICK:'title2_c',      /* round 146: Kris ✓ take 2 C ("this is great") — used as soon as its painting is in */ LOGO:'logoz_01', NEW:'btn_01_new', RET:'btn_01_ret', LIT:'btn_01_lit',
  ready:function(){ if(ZT144.PICK&&typeof ZScn!=='undefined'&&ZScn.has&&ZScn.has(ZT144.PICK))ZT144.BG=ZT144.PICK; return typeof ZScn!=='undefined'&&ZScn.has&&ZScn.has(ZT144.BG)&&ZScn.has(ZT144.LOGO)&&ZScn.has(ZT144.NEW)&&ZScn.has(ZT144.RET); },
  // where things go: {logo:{cx,cy,w}, btns:[{x,y,w,h}…]}
  layout:function(W,H,n){ var nar=W/H<1.2, L={};
    if(!nar){ var lw=Math.min(W*0.48,H*0.95*1.575); L.logo={cx:W*0.32,cy:H*0.5,w:lw}; var bw=Math.min(W*0.25,H*0.2*2.1), bh=bw/2.11;
      L.btns=(n>1?[0.4,0.62]:[0.5]).map(function(v){ return {x:W*0.765-bw/2,y:H*v-bh/2,w:bw,h:bh}; }); }
    else { var lw2=Math.min(W*0.9,H*0.42*1.575); L.logo={cx:W*0.5,cy:H*0.3,w:lw2}; var bw2=Math.min(W*0.7,H*0.14*2.1), bh2=bw2/2.11;
      L.btns=(n>1?[0.64,0.8]:[0.7]).map(function(v){ return {x:W*0.5-bw2/2,y:H*v-bh2/2,w:bw2,h:bh2}; }); }
    return L; },
  // the flowing aurora: curtains of light, each a band of thin vertical strokes whose height and brightness ripple along it and over time
  aurora:function(c,W,H,t){ var R=[[0.1,'111,227,245',0.17,0.0031,0.21],[0.17,'120,255,180',0.14,0.0024,-0.16],[0.06,'190,140,255',0.11,0.0042,0.12]];
    c.save(); c.globalCompositeOperation='lighter';
    R.forEach(function(r,i){ var base=H*r[0], col=r[1], A=r[2], f=r[3], sp=r[4], step=Math.max(4,Math.round(W/260));
      for(var x=0;x<=W;x+=step){ var ph=x*f+t*sp*3+i*1.7, y=base+Math.sin(ph)*H*0.06+Math.sin(ph*2.3+t*0.4)*H*0.02, h=H*(0.12+0.07*Math.sin(x*f*3.1-t*0.5+i)), a=0.55*A*(0.45+0.55*Math.max(0,Math.sin(x*f*1.7+t*0.33*(i+1)+i*2)));
        if(a<0.01)continue; var g=c.createLinearGradient(0,y-h*0.1,0,y+h); g.addColorStop(0,'rgba('+col+',0)'); g.addColorStop(0.18,'rgba('+col+','+a+')'); g.addColorStop(1,'rgba('+col+',0)'); c.fillStyle=g; c.fillRect(x-step*0.5,y-h*0.1,step*2,h*1.1); } });
    c.restore(); },
  paint:function(sc,c,W,H,t){ var Z=ZScn, it=Z.META.items[ZT144.BG], s=Math.max(W/it[3],H/it[4]);
    c.clearRect(0,0,W,H); c.fillStyle='#05080c'; c.fillRect(0,0,W,H);
    var zb=Z.size(ZT144.BG,it[4]*s); Z.draw(c,ZT144.BG,W/2,H/2-zb.h/2+zb.ay,it[4]*s,{shadow:false});
    if(ZT144.AUR)ZT144.aurora(c,W,H,t);      /* round 145 (Kris: "we need to take out the digital aurora"): off — the moving title comes as painted frames / a Flow clip (r145) */
    var v=c.createRadialGradient(W/2,H/2,H*0.4,W/2,H/2,H*0.95); v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(0,0,0,0.4)'); c.fillStyle=v; c.fillRect(0,0,W,H);
    var L=sc._t144L, lz=Z.META.items[ZT144.LOGO], lh=L.logo.w*lz[4]/lz[3], bob=Math.sin(t*0.8)*H*0.004;
    /* round 162 (Kris: "come up with a way for the zola and zoldor title image to slightly pulse and glow instead of being fully static"): the logo breathes (±0.8 % in size over 5 s), its rune-glow halo swells with it, and a soft light sweeps through it every 9 s (ZT162.logo) */
    var lp=(typeof ZT162!=='undefined'&&ZT162.on)?ZT162.logoK(t):1, lh2=lh*lp;
    /* round 163 (Kris: "when you hover over the logo, it should slightly glow teal blue"): the glow eases up to a teal-blue halo while the pointer is over the logo */
    var p0=sc.input&&sc.input.activePointer, lw=L.logo.w||lh2*1.58, lhov=!!(p0&&Math.abs(p0.x-L.logo.cx)<lw/2&&Math.abs(p0.y-L.logo.cy)<lh2/2); sc._lgh=(sc._lgh||0)+((lhov?1:0)-(sc._lgh||0))*0.12; var gh=sc._lgh;
    var zl=Z.size(ZT144.LOGO,lh2), ga=Math.min(1,((typeof ZT162!=='undefined'&&ZT162.on)?ZT162.logoGlowA(t):0.35)+0.4*gh), ltop=L.logo.cy-lh2/2+bob;
    if(typeof ZR166!=='undefined'&&ZR166.halo){      /* round 166 (Kris: "just have it glow around the edges, it shouldn't glow on the text"): halos made with the logo cut out of them, drawn behind it */
      var hl=function(blur,rgb,a){ var Hh=ZR166.halo(Z,ZT144.LOGO,lh,blur,rgb); if(!Hh||a<0.01)return; var dw=Hh.cv.width*lp, dh=Hh.cv.height*lp; c.save(); c.globalAlpha=Math.min(1,a); c.drawImage(Hh.cv,L.logo.cx-dw/2,ltop-Hh.pad*lp,dw,dh); c.restore(); };
      hl(H*0.04,'111,227,255',ga); if(gh>0.02){ hl(H*0.07,'70,215,255',0.85*gh); hl(H*0.025,'140,240,255',0.6*gh); }
      Z.draw(c,ZT144.LOGO,L.logo.cx,L.logo.cy-lh2/2+zl.ay+bob,lh2,{shadow:false}); }
    else { c.save(); c.shadowColor='rgba(111,227,255,'+ga+')'; c.shadowBlur=H*0.04; Z.draw(c,ZT144.LOGO,L.logo.cx,L.logo.cy-lh2/2+zl.ay+bob,lh2,{shadow:false}); c.restore(); }
    if(typeof ZT162!=='undefined'&&ZT162.on)try{ ZT162.logo(c,Z,ZT144.LOGO,L.logo.cx,L.logo.cy-lh2/2+zl.ay+bob,lh2,t); }catch(e){}
    var p=sc.input&&sc.input.activePointer, ids=[ZT144.NEW,ZT144.RET];
    L.btns.forEach(function(b,i){ var id=ids[i]; if(sc._t144Labels&&sc._t144Labels[i]==='RETURNING PLAYER')id=ZT144.RET; else if(sc._t144Labels)id=ZT144.NEW;
      var hov=p&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h, k=hov?1.04:1, bh=b.h*k, cx=b.x+b.w/2, zq=Z.size(id,bh), by=b.y+b.h/2-bh/2+(zq?zq.ay:bh);
      c.save(); if(hov){ c.shadowColor='rgba(255,226,140,0.85)'; c.shadowBlur=H*0.035; } var bid=(typeof ZT162!=='undefined')?ZT162.btn(c,Z,id,i,b,bh,cx,by,sc):null; if(!bid)Z.draw(c,id,cx,by,bh,{shadow:false}); c.restore();
      if(hov){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.18+0.08*Math.sin(t*6); if(bid)ZT162.btn(c,Z,id,i,b,bh,cx,by,sc,true); else Z.draw(c,id,cx,by,bh,{shadow:false}); c.restore(); } }); } };
(function(){ if(typeof TitleScene==='undefined')return; var P=TitleScene.prototype, cr0=P.create, pa0=P._paint, up0=P.update;
  P.create=function(){ var self=this; this._t144=false; this._t144wait=false;
    if(ZT144.on&&ZT144.ready()){ var hl=typeof ZBrand!=='undefined'&&ZBrand.homeLayout; this._t144=true;
      var has=true /* round 175h (Kris: "i don't see the button for returning player in the video"): both painted buttons always; with no one saved, Returning player opens New player */, W=this.scale.width, H=this.scale.height; this._t144L=ZT144.layout(W,H,has?2:1); this._t144Labels=has?['NEW PLAYER','RETURNING PLAYER']:['NEW PLAYER'];
      if(hl)ZBrand.homeLayout=function(){ return self._t144L.btns.concat(self._t144L.btns.length<2?[self._t144L.btns[0]]:[]); };
      try{ cr0.apply(this,arguments); } finally{ if(hl)ZBrand.homeLayout=hl; }
      if(!this._brand){ try{ if(this.textures.exists('title_bg'))this.textures.remove('title_bg'); this._tex=this.textures.createCanvas('title_bg',Math.max(2,Math.round(W)),Math.max(2,Math.round(H))); this.add.image(0,0,'title_bg').setOrigin(0).setDepth(-1); this._brand={id:'t144'}; }catch(e){} }
      // the click areas stay invisible (the painting glows instead)
      this.children.list.forEach(function(o){ if(o.type==='Rectangle'&&o.input){ o.on('pointerover',function(){ o.setFillStyle(0x63f2dc,0.001); }); } if(o.type==='Text'&&/THE QUESTS OF/.test(o.text||''))o.setVisible(false); });
      return; }
    /* round 145c (Kris: "with the new starting screen, we see the old start screen first, and then it snaps to the new painted image version. we
       need to completely take away the old starting screen"): until the paintings are in, only the dark sky shows — then the painted title.
       (After 20 s without them, the old screen is the last resort.) */
    if(ZT144.on&&!ZT144._gaveUp){ this._t144wait=true; try{ this.cameras.main.setBackgroundColor('#05080c'); }catch(e){} var t0=Date.now(), ev0=this.time.addEvent({delay:100,loop:true,callback:function(){ if(ZT144.ready()){ ev0.remove(); self.scene.restart(); return; } if(Date.now()-t0>60000){ ev0.remove(); ZT144._gaveUp=true; self.scene.restart(); } }});
      /* round 166 (Kris: "sometimes i've seen the old title screen (with the pixel are world tree) on slower devices"): a quiet rune and a word while the paintings come; the old screen is never shown (after a minute, a plain title) */
      try{ var W0=this.scale.width, H0=this.scale.height, rn=this.add.text(W0/2,H0/2-8,'ᛉ',{fontSize:'44px',color:'#6fe3f5',fontFamily:'serif'}).setOrigin(0.5).setAlpha(0.5), wt=this.add.text(W0/2,H0/2+40,'The runestones are waking…',{fontSize:'16px',color:'#9ff8f0',fontFamily:'"Eagle Lake","Uncial Antiqua",Georgia,serif'}).setOrigin(0.5).setAlpha(0.75);
        this.tweens.add({targets:rn,alpha:1,scale:1.12,duration:1100,yoyo:true,repeat:-1,ease:'Sine.inOut'}); }catch(e){}
      return; }
    var hm=(ZT144.on&&ZT144._gaveUp&&typeof ZBrand!=='undefined')?ZBrand.HOME:null; if(hm)ZBrand.HOME=null;
    try{ cr0.apply(this,arguments); } finally{ if(hm)ZBrand.HOME=hm; }
    // the paintings are still on their way: switch over as soon as they are in (never while a name is being typed)
    if(ZT144.on){ var n=0, ev=this.time.addEvent({delay:400,loop:true,callback:function(){ n++; if(n>40){ ev.remove(); return; } if(!ZT144.ready())return; var dlg=typeof ZProfilesUI!=='undefined'&&ZProfilesUI.el&&ZProfilesUI.el.style.display==='flex'; if(dlg)return; ev.remove(); self.scene.restart(); }}); } };
  P._paint=function(t){ if(this._t144wait)return; if(this._t144&&this._tex){ var T=this._tex; try{ ZT144.paint(this,T.getContext(),T.width,T.height,t); T.refresh(); return; }catch(e){ console.warn('title144',e); this._t144=false; } } return pa0.apply(this,arguments); };
  P.update=function(time){ if(this._t144wait)return; if(this._t144){ if(time-this._lt<33)return; this._lt=time; this._paint(time/1000); return; } return up0.apply(this,arguments); };
})();
