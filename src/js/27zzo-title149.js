// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzo-title149.js — round 149: THE TITLE PICTURE, ALONE FOR A MOMENT (Kris: "have a split second when you first begin the game that you see
// ║ the full intro image before the logo comes up as well as the new and returning player buttons. also have a split second where you see it
// ║ before the loading screen starts. this way you can appreciate the full image").
// ║  · At the start: the picture alone (its painted film playing) for ZTP149.HOLD s, then the logo, the buttons and the notes fade in over
// ║    ZTP149.FADE s. The buttons answer only once they are there. (Arriving from the home page's buttons skips the wait.)
// ║  · On the way in: once a game is chosen, the logo and buttons fade back out and the picture stands alone for ZTP149.OUT s before the
// ║    loading screen. Switch: ZTP149.on.
// ═══════════════════════════════════════════════════════════════════════
var ZTP149={ on:true, HOLD:1.3, FADE:0.7, OUT:1.0 };
(function(){ if(typeof TitleScene==='undefined'||typeof ZT146==='undefined')return; var P=TitleScene.prototype, c0=P.create, p0=P._paint;
  P.create=function(){ var self=this; this._tp={t0:null,out:null}; var quick=false; try{ quick=!!(new URLSearchParams(location.search).get('start')||sessionStorage.getItem('qoz_start')||sessionStorage.getItem('qoz_resume')); }catch(e){}
    var r=c0.apply(this,arguments); if(!ZTP149.on||!this._brand||quick)return r;
    // the Phaser-side pieces (hit areas, the hidden labels, the notes) wait for the reveal
    var items=this.children.list.filter(function(o){ return o.type==='Text'||(o.input&&o.input.enabled); }); this._tp.items=items;
    items.forEach(function(o){ o._tpA=o.alpha; if(o.type==='Text')o.setAlpha(0); if(o.input)o.disableInteractive(); });
    this._tp.t0=null; this._tp.armed=true;
    // the way in: wrap scene.start('Boot') so the picture stands alone first
    var ss=this.scene.start.bind(this.scene); this.scene.start=function(key,data){ if(key!=='Boot'||!ZTP149.on||self._tp.out!==null)return ss(key,data); self._tp.out=self.time.now/1000; try{ if(typeof ZProfilesUI!=='undefined')ZProfilesUI.close(); }catch(e){}
      (self._tp.items||[]).forEach(function(o){ if(o.input)o.disableInteractive(); self.tweens.add({targets:o,alpha:0,duration:ZTP149.FADE*600}); }); self.time.delayedCall((ZTP149.FADE*0.6+ZTP149.OUT)*1000,function(){ ss(key,data); }); };
    return r; };
  // the painting: picture only, then the full page faded over it, and back again on the way in
  P._paint=function(t){ var T=this._tex, tp=this._tp; if(!ZTP149.on||!tp||(!tp.armed&&tp.out===null))return p0.apply(this,arguments);
    if(tp.t0===null)tp.t0=t; var a=1, dt=t-tp.t0; if(tp.armed){ a=Math.max(0,Math.min(1,(dt-ZTP149.HOLD)/ZTP149.FADE)); if(a>=1){ tp.armed=false; var self=this; (tp.items||[]).forEach(function(o){ if(o.type==='Text')self.tweens.add({targets:o,alpha:o._tpA===undefined?1:o._tpA,duration:200}); if(o.input||o._tpHit)o.setInteractive({useHandCursor:true}); }); } }
    if(tp.out!==null)a=Math.max(0,1-(t-tp.out)/ZTP149.FADE);
    var ctx=T.getContext(), W=T.width, H=T.height;
    if(a>=1)return p0.apply(this,arguments);
    if(a>0){ p0.apply(this,arguments); var b=this._tpB||(this._tpB=document.createElement('canvas')); b.width=W; b.height=H; var bx=b.getContext('2d'); bx.clearRect(0,0,W,H); try{ ZT146.draw(bx,W,H); }catch(e){} ctx.save(); ctx.globalAlpha=1-a; ctx.drawImage(b,0,0); ctx.restore(); T.refresh(); return; }
    ctx.clearRect(0,0,W,H); try{ ZT146.draw(ctx,W,H); }catch(e){ return p0.apply(this,arguments); } T.refresh(); };
  // the hit areas were made with setInteractive({useHandCursor:true}) in _mkBtn: mark them so they come back the same way
  var mk=P._mkBtn; P._mkBtn=function(){ var b=mk.apply(this,arguments); b._tpHit=1; return b; }; })();
// ── round 149b (Kris: "12 painted frames is really bad. there are way too many changes between them"): the title is the still painting again —
// no twelve-frame film (ZT147 off) and none of round 146's moved strips — until the layered loops (the Lab's proposal) are painted ──
var ZTS149={ still:true };
if(typeof ZT147!=='undefined')ZT147.on=false;
(function(){ if(typeof ZT146==='undefined')return; var d0=ZT146.draw; ZT146.draw=function(c,W,H){ if(!ZTS149.still)return d0.apply(this,arguments); var im=ZT146.img; if(!im)return; var J=ZT146.idx, IW=(J&&J.w)||im.naturalWidth, IH=(J&&J.h)||im.naturalHeight, s=Math.max(W/IW,H/IH), dx=(W-IW*s)/2, dy=(H-IH*s)*(window.ZTDY!==undefined?window.ZTDY:0.25); c.drawImage(im,dx,dy,IW*s,IH*s); }; })();
