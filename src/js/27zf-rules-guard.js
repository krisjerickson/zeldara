// ═══════════════════════════════════════════════════════════════════════
// ║ 27zf-rules-guard.js — round 145 (Kris: "I am also worried that we are not applying our findings and rules to all the different aspects of
// ║ the game when we update, given all the emojis and other things found"). The page's text was already watched (27z4 ZEMO swaps an emoji in
// ║ the page for its painted icon). The audit (tests/audit_rules.py) found the other ways an emoji still reached the screen: words drawn by
// ║ the game itself — floating combat words, labels over things, markers made of an emoji, the map's little pictures — which the page-watcher
// ║ cannot see. This guard covers them everywhere, now and for anything added later:
// ║  · game text (Phaser) — an emoji inside words is dropped (it was decoration); a text that is only an emoji becomes that emoji's game
// ║    painting (ZFT.EMOPIC, then the painted icon sets), sized and placed like the text, following it; with no painting it is hidden;
// ║  · drawn text (canvas) — the same: in words dropped; alone → the painting drawn in its place, or nothing.
// ║ Typographic marks (✦ ★ ▲ ▽ ● ✓ ✕ …) are lettering, not emoji, and stay. Switch: ZRG.on. ZRG.log counts what it caught (the audit reads it).
// ═══════════════════════════════════════════════════════════════════════
var ZRG={ on:true, log:{txt:{},cv:{},hid:{}},
  RX:/(?:[\u{1F000}-\u{1FAFF}☀-➿⭐⬆⬇⤴⤵⌚⌛⏩-⏺←-⇿](?:️|︎)?(?:‍[\u{1F000}-\u{1FAFF}☀-➿](?:️)?)*)/gu,
  TYPO:'✦✧✓✔✕✖✗✘★☆♥♦♣♠☰▶◀▸▾◆◇●○■□▲▼►◄♛♜⚑⛭',
  isEmo:function(e){ return ZRG.TYPO.indexOf(e.replace(/[️︎]/g,''))<0; },
  // the game painting for an emoji, or null
  pic:function(e){ var b=e.replace(/[️︎]/g,''), c=[e,b,b+'️']; for(var i=0;i<c.length;i++){ var k=(typeof ZFT!=='undefined'&&ZFT.EMOPIC&&ZFT.EMOPIC[c[i]])||null; if(k&&ZScn.has(k))return k; }
    try{ if(typeof ZEMO!=='undefined'){ var z=ZEMO.id(e); if(z&&ZScn.has(z))return z; } }catch(e2){} return null; },
  // split a string: {clean (emoji removed), only (the single emoji if that is all there is)}
  split:function(s){ if(typeof s!=='string'||!s)return null; ZRG.RX.lastIndex=0; if(!ZRG.RX.test(s))return null; ZRG.RX.lastIndex=0; var found=[];
    var clean=s.replace(ZRG.RX,function(m){ if(!ZRG.isEmo(m))return m; found.push(m); return ''; }); if(!found.length)return null;
    var words=/[\p{L}\p{N}]/u.test(clean); return {clean:words?clean.replace(/\s{2,}/g,' ').replace(/^\s+/,''):'',only:words?null:found[0]}; } };
(function(){ if(typeof Phaser==='undefined'||typeof ZScn==='undefined')return;
  // ── game text ──
  var T=Phaser.GameObjects.Text.prototype, st0=T.setText;
  T.setText=function(v){ if(ZRG.on&&typeof v==='string'){ var S=ZRG.split(v); if(S){ ZRG.log.txt[S.only||'in words']=(ZRG.log.txt[S.only||'in words']||0)+1; if(S.only){ var self=this, e=S.only; st0.call(this,''); setTimeout(function(){ ZRG.stand(self,e); },0); return this; } v=S.clean; } } return st0.call(this,v); };
  ZRG.stand=function(t,e){ try{ if(!t||!t.scene||t._zrgIm)return; var k=ZRG.pic(e), sc=t.scene; if(!k){ ZRG.log.hid[e]=(ZRG.log.hid[e]||0)+1; return; }
      var fs=parseFloat((t.style&&t.style.fontSize)||'16')||16, im=ZScn.image(sc,k,t.x,t.y,1,t.depth); if(!im)return; var h=fs*1.35, s=h/Math.max(1,im.height);
      im.setScale(s*(t.scaleX||1),s*(t.scaleY||1)).setOrigin(t.originX,t.originY).setAlpha(t.alpha).setVisible(t.visible).setDepth(t.depth); if(t.scrollFactorX!==undefined)im.setScrollFactor(t.scrollFactorX,t.scrollFactorY);
      if(t.parentContainer){ t.parentContainer.add(im); } t._zrgIm=im;
      var sync=function(){ if(!t.scene||!im.scene){ sc.events.off('postupdate',sync); if(im.scene)im.destroy(); return; } im.x=t.x; im.y=t.y; im.alpha=t.alpha; im.visible=t.visible; im.depth=t.depth; im.rotation=t.rotation; im.setScale(s*(t.scaleX||1),s*(t.scaleY||1)); };
      sc.events.on('postupdate',sync); t.once('destroy',function(){ sc.events.off('postupdate',sync); try{ im.destroy(); }catch(e2){} }); }catch(e3){} };
  // ── drawn text ──
  if(typeof CanvasRenderingContext2D!=='undefined'&&!/lab\.artifact|\/lab\b/.test((typeof location!=='undefined'&&location.pathname)||'')){ var C=CanvasRenderingContext2D.prototype;
    ['fillText','strokeText'].forEach(function(m){ var f0=C[m]; C[m]=function(s,x,y,mw){ if(ZRG.on&&typeof s==='string'&&s.length<400){ var S=ZRG.split(s); if(S){ ZRG.log.cv[S.only||'in words']=(ZRG.log.cv[S.only||'in words']||0)+1;
          if(S.only){ if(m==='strokeText')return; var k=ZRG.pic(S.only); if(!k){ ZRG.log.hid[S.only]=(ZRG.log.hid[S.only]||0)+1; return; } var fs=parseFloat((/(\d+(?:\.\d+)?)px/.exec(this.font)||[0,16])[1])||16, h=fs*1.15, z=ZScn.size(k,h), w=z?z.w:h;
            var cx=this.textAlign==='center'?x:(this.textAlign==='right'||this.textAlign==='end')?x-w/2:x+w/2, mid=this.textBaseline==='middle'?y:this.textBaseline==='top'||this.textBaseline==='hanging'?y+h/2:y-h*0.4;
            try{ ZScn.draw(this,k,cx,mid-h/2+(z?z.ay:h),h,{shadow:false}); }catch(e){} return; }
          s=S.clean; } } return f0.call(this,s,x,y,mw); }; }); }
})();
