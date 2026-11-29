// ═══════════════════════════════════════════════════════════════════════
// ║ 27zk-quickuse145.js — round 145 (Kris: "let's simplify the buttons to press by taking potions and eating out of the main interface. these
// ║ now can be done in the inventory effectively, and it pauses the game for you to decide what to use. Consider remapping buttons now that
// ║ these are freed up, if helpful").
// ║  · The potion and food slots leave the action bar; O no longer eats, P and Shift+P no longer drink. You drink and eat in your pack (I),
// ║    where the world waits while you choose (double-click a potion or food).
// ║  · P keeps one job: it throws your readied flask (fire, frost, smoke, thunder) — a tap or a hold.
// ║  · The pack's quick-use row keeps the ammo and the flask choices only.
// ║  · A gamepad's D-pad ↓ (was food) now opens your quests; LB (was the potion) throws the flask (21z1-keys-pad.js).
// ║  · The first time you press O or P with nothing to throw, one line says where potions and food are now — once, never again.
// ║ Switch: ZQ145.on.
// ═══════════════════════════════════════════════════════════════════════
var ZQ145={ on:true,
  ps:function(){ try{ return game.scene.getScene('World').playerState; }catch(e){ return null; } },
  hint:function(){ var ps=ZQ145.ps(); if(!ps||ps._q145hint)return; ps._q145hint=1; try{ showNotif('Potions and food are in your pack (I) — the world waits while you choose','#9fe8ff'); }catch(e){} } };
(function(){ if(typeof ZQUICK==='undefined')return;
  var u0=ZQUICK.use; ZQUICK.use=function(kind){ if(!ZQ145.on)return u0.apply(this,arguments); var ps=ZQ145.ps();
    if(kind==='potion'&&ps&&typeof ZPOT!=='undefined'&&ZPOT.curFlask(ps)){ var sc=typeof _activePlayScene==='function'?_activePlayScene(false):null; if(sc&&ZPOT.throwFlask(sc)!==false){ return; } }
    ZQ145.hint(); };
  if(typeof ZPOT!=='undefined'){ var m0=ZPOT.manaKey; ZPOT.manaKey=function(){ if(!ZQ145.on)return m0&&m0.apply(this,arguments); ZQ145.hint(); }; var h0=ZPOT.manaHint; ZPOT.manaHint=function(){ if(!ZQ145.on&&h0)return h0.apply(this,arguments); }; }
  // the pack's quick-use row: ammo and the flask only
  var p0=ZQUICK.panel; ZQUICK.panel=function(ps){ var h=p0.apply(this,arguments); if(!ZQ145.on||typeof document==='undefined')return h;
    var d=document.createElement('div'); d.innerHTML=h; var row=d.firstElementChild; if(!row)return h;
    [].slice.call(row.querySelectorAll('label')).forEach(function(l){ var sel=l.querySelector('select'), oc=sel&&sel.getAttribute('onchange')||''; if(/'food'|'potion'/.test(oc))l.remove(); });
    if(!row.querySelector('select'))return ''; var b=row.querySelector('b'); if(b)b.textContent='Ready'; return row.outerHTML; }; })();
(function(){ if(typeof document==='undefined')return; var st=document.createElement('style');
  st.textContent='body:not(.zq145-off) #action-icon-bar .aib-slot[title="Use potion"],body:not(.zq145-off) #action-icon-bar .aib-slot[title="Eat food"]{display:none!important}';
  document.head.appendChild(st);
  setInterval(function(){ document.body.classList.toggle('zq145-off',!ZQ145.on); },1000); })();
