// ═══════════════════════════════════════════════════════════════════════
// ║ 27zv-tab146.js — round 146: TAB DOES WHAT THE SHOWN PROMPT SAYS (Kris: "Only 1 tab option should show at a time, and should be the one you
// ║ are closest to"). 27zo shows only the nearest "[Tab] …" prompt; this makes Tab act only for that one. Each place that offers a Tab action
// ║ shows its prompt and then asks the key; a place whose prompt is hidden this frame is told "not pressed", and the key is left for the one shown.
// ║ Switch: ZTAB146.on.
// ═══════════════════════════════════════════════════════════════════════
var ZTAB146={ on:true, last:null, win:null, frame:function(){ try{ return game.loop.frame; }catch(e){ return 0; } } };
(function(){ if(typeof domText!=='function')return; var d0=domText;
  domText=function(){ var t=d0.apply(this,arguments); try{ var sv=t.setVisible, st=t.setText;
      t.setVisible=function(v){ var r=sv.apply(this,arguments); if(v&&/^\[Tab\]/.test(String(this.text||''))){ ZTAB146.last=this; this._f146=ZTAB146.frame(); } return r; };
      t.setText=function(s){ var r=st.apply(this,arguments); if(/^\[Tab\]/.test(String(s||''))&&this.visible!==false){ ZTAB146.last=this; this._f146=ZTAB146.frame(); } return r; }; }catch(e){} return t; }; })();
(function(){ if(typeof _dtxProject!=='function')return; var p0=_dtxProject;
  _dtxProject=function(scene){ var r=p0.apply(this,arguments); try{ var L=scene._dtx, w=null; if(L)for(var i=0;i<L.length;i++){ var t=L[i], el=t._el; if(el&&el.style.display!=='none'&&t.visible!==false&&/^\[Tab\]/.test(String(t.text||''))){ w=t; break; } } ZTAB146.win=w; }catch(e){} return r; }; })();
(function(){ if(typeof Phaser==='undefined'||!Phaser.Input||!Phaser.Input.Keyboard)return; var K=Phaser.Input.Keyboard, j0=K.JustDown;
  K.JustDown=function(key){ try{ if(ZTAB146.on&&key&&key.keyCode===9&&key._justDown){ var L=ZTAB146.last, W=ZTAB146.win; if(L&&W&&L!==W&&L._f146===ZTAB146.frame()&&W._el&&W._el.isConnected)return false; } }catch(e){} return j0.apply(this,arguments); }; })();
