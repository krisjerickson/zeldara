// ═══════════════════════════════════════════════════════════════════════
// ║ 27zr-logo146.js — round 146 (Kris: "The old golded line Z logo needs to be removed in the entire game and replaced by painted image Z logos …
// ║ a variety of the ones i chose with the single Z"; ✓ "a variety by place").
// ║  · every emblem job without its own painting gets one of the other picked single-Z paintings (each job always the same one);
// ║  · until a painting has loaded, nothing shows — the drawn gilded Z never appears;
// ║  · the loading screen at the very start shows the painted single Z 01 instead of the drawn ringed Z.
// ═══════════════════════════════════════════════════════════════════════
(function(){ if(typeof ZLOGOZ==='undefined'||typeof ZLogo==='undefined')return;
  var SPARE=[3,4,10,11,12,14,18,19,21,22,23,30].map(function(n){ return 'logoz_'+(n<10?'0':'')+n; }), h=function(s){ var x=0; for(var i=0;i<s.length;i++)x=(x*31+s.charCodeAt(i))>>>0; return x; };
  var f0=ZLOGOZ.idFor; ZLOGOZ.idFor=function(id){ return f0.apply(this,arguments)||(id?SPARE[h(String(id))%SPARE.length]:null); };
  var BLANK='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
  var u1=ZLogo.url; ZLogo.url=function(id,px){ var k=ZLOGOZ.on&&ZLOGOZ.idFor(id); if(k&&!ZLOGOZ.ready(k))return BLANK; return u1.apply(this,arguments); };
  var t1=ZLogo.tex; ZLogo.tex=function(scene,id){ var k=ZLOGOZ.on&&ZLOGOZ.idFor(id); if(k&&!ZLOGOZ.ready(k)){ if(!scene.textures.exists('zl146_blank')){ var c=document.createElement('canvas'); c.width=c.height=2; scene.textures.addCanvas('zl146_blank',c); } return 'zl146_blank'; } return t1.apply(this,arguments); };
})();
(function(){ if(typeof BootScene==='undefined'||typeof document==='undefined')return; var P=BootScene.prototype, c0=P.create;
  P.create=function(){ var wm=typeof ZBrand!=='undefined'?ZBrand.WORDMARK:null; if(wm)ZBrand.WORDMARK=null; try{ c0.apply(this,arguments); } finally{ if(wm)ZBrand.WORDMARK=wm; }
    try{ this.children.list.forEach(function(o){ if(o.type==='Text'&&/THE QUESTS OF/.test(o.text||''))o.setVisible(false); });
      var im=document.createElement('img'); im.id='zboot146'; im.src=(typeof ZLOGOZ!=='undefined'?ZLOGOZ.BASE:'assets/ui/logoz/')+'logoz_01.webp'; im.alt='';
      im.style.cssText='position:fixed;left:50%;top:calc(50% - 150px);transform:translateX(-50%);width:min(240px,50vw);z-index:5;pointer-events:none;filter:drop-shadow(0 0 18px rgba(79,240,224,.35))';
      (document.getElementById('app')||document.body).appendChild(im); this.events.once('shutdown',function(){ im.remove(); }); }catch(e){} }; })();
