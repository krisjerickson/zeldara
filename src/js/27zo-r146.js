// ═══════════════════════════════════════════════════════════════════════
// ║ 27zo-r146.js — round 146, Kris's list:
// ║  1 the Woodcutter's Axe leaves the shops (dearer than a near-twin); one you own still works.
// ║  9 the forge counts what you are wearing: a piece you have equipped can be forged with, no need to take it off first (it is taken off
// ║    as it goes into the fire).
// ═══════════════════════════════════════════════════════════════════════
(function(){ if(typeof ITEMS!=='undefined'&&ITEMS.axe){ ITEMS.axe.buy=0; ITEMS.axe.noShop=true; } })();
(function(){ if(typeof ZForge==='undefined')return;
  var withEq=function(ps,f){ if(!ps||!ps.equip)return f(); var inv=ps.inventory, add=[]; for(var k in ps.equip)if(ps.equip[k])add.push(ps.equip[k]); ps.inventory=inv.concat(add); try{ return f(); } finally{ ps.inventory=inv; } };
  ['can','detail'].forEach(function(n){ var f0=ZForge[n]; if(f0)ZForge[n]=function(ps){ var a=arguments, self=this; return withEq(ps,function(){ return f0.apply(self,a); }); }; });
  var c0=window._craftItem; if(c0)window._craftItem=function(id){ var ps=ZForge.ps&&ZForge.ps(), r=ZForge.recipe&&ZForge.recipe(id);
    if(ps&&r&&r.needs&&ps.equip){ Object.keys(r.needs).forEach(function(need){ var have=(ps.inventory||[]).filter(function(x){ return x===need; }).length; for(var k in ps.equip){ if(have>=r.needs[need])break; if(ps.equip[k]===need){ ps.equip[k]=null; ps.inventory.push(need); have++; } } }); }
    return c0.apply(this,arguments); }; })();
// 6 (Kris: "Only 1 tab option should show at a time, and should be the one you are closest to") — every "[Tab] …" prompt of a scene is
//   compared each frame and only the nearest to the hero stays; the others hide. (Which one Tab acts on, and the full overlap survey, follow.)
if(typeof _dtxProject==='function'){ var _dtx146=_dtxProject; _dtxProject=function(scene){ _dtx146.apply(this,arguments); try{ var L=scene._dtx; if(!L||!L.length)return; var p=scene.player||(scene.hero&&scene.hero.spr); if(!p)return;
    var best=null, bd=1e9, tabs=[]; for(var i=0;i<L.length;i++){ var t=L[i], el=t._el; if(!el||el.style.display==='none')continue; var tx=String(t.text||el.textContent||''); if(tx.indexOf('[Tab]')!==0)continue; tabs.push(t); var d=Math.hypot(t.x-p.x,t.y-p.y); if(d<bd){ bd=d; best=t; } }
    if(tabs.length>1)tabs.forEach(function(t){ if(t!==best)t._el.style.display='none'; }); }catch(e){} }; }
// 7 (Kris: "Experience should be its own bar in the inventory"): a slim experience bar under the inventory's title — level, XP / needed
setInterval(function(){ try{ var m=document.getElementById('modal-inventory'); if(!m||m.style.display==='none')return; var box=m.querySelector('.modal'); if(!box)return; var ps=game.scene.getScene('World').playerState; if(!ps)return;
  var x=document.getElementById('zxp146'); if(!x){ x=document.createElement('div'); x.id='zxp146'; x.innerHTML='<b></b><i><u></u></i><em></em>'; var hd=box.querySelector('.mhdr'); if(hd&&hd.nextSibling)box.insertBefore(x,hd.nextSibling); else box.insertBefore(x,box.firstChild);
    var st=document.createElement('style'); st.textContent='#zxp146{display:flex;align-items:center;gap:10px;margin:2px 0 8px;font:700 13px "Segoe UI";color:#e8eef6}#zxp146 i{flex:1;height:10px;border-radius:5px;background:rgba(0,0,0,.5);overflow:hidden;box-shadow:inset 0 1px 2px #000}#zxp146 u{display:block;height:100%;background:linear-gradient(90deg,#1e6fd0,#4ff0e0);transition:width .35s}#zxp146 em{font-style:normal;min-width:110px;text-align:right;color:#9ff8f0}'; document.head.appendChild(st); }
  var lv=ps.level||1, need=typeof _xpNeed==='function'?_xpNeed(lv):lv*300, xp=Math.max(0,Math.floor(ps.xp||0)), cap=typeof ZF145!=='undefined'?ZF145.cap(ps):99;
  x.querySelector('b').textContent='Level '+lv; x.querySelector('u').style.width=(lv>=cap?100:Math.min(100,xp/need*100))+'%'; x.querySelector('em').textContent=lv>=cap?'level cap':xp+' / '+need+' XP'; }catch(e){} },300);
