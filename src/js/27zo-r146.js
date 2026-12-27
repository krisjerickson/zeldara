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
var ZSPAWN146={ legacy:false }, ZWEAP146={ elWeakOnly:true };      // round 146: the old timed overworld respawn is off; the realm-progress rules (proposal, Lab) replace it
// (Kris: "when you enter an adventure site, you need to have no enemies that immediately engage with you"): after a floor's foes are placed,
//   any within 9 tiles of where you arrive is moved away to a free spot beyond 12 tiles (or, if none, left asleep until you come close).
(function(){ if(typeof DungeonScene==='undefined')return; var P=DungeonScene.prototype, s0=P._spawnMonsters; if(!s0)return;
  P._spawnMonsters=function(){ var r=s0.apply(this,arguments); try{ var sc=this, M=sc._lab, T=(M&&M.T)||32, px=sc.player?sc.player.x:(M&&M.spawn&&M.spawn.x), py=sc.player?sc.player.y:(M&&M.spawn&&M.spawn.y); if(px===undefined)return r;
      var free=function(x,y){ var tx=Math.floor(x/T), ty=Math.floor(y/T); return M&&M.solid&&tx>0&&ty>0&&tx<M.w-1&&ty<M.h-1&&!M.solid[ty*M.w+tx]; };
      (sc.monsters||[]).forEach(function(m){ if(!m||m.dead||m.boss)return; if(Math.hypot(m.x-px,m.y-py)>=9*T)return;
        for(var k=0;k<40;k++){ var a=Math.random()*Math.PI*2, d=(12+Math.random()*8)*T, x=px+Math.cos(a)*d, y=py+Math.sin(a)*d; if(free(x,y)){ m.x=x; m.y=y; if(m.cont)m.cont.setPosition(x,y); if(m.spawnX!==undefined){ m.spawnX=x; m.spawnY=y; } return; } }
        m.state='idle'; m.atkTimer=4; }); }catch(e){} return r; }; })();
// 3 (Kris: "the ? with number of notifications should have the number be rune-blue and be painted icons for 1-10, and then any more just shows
//   10+"): the painted badges ui_num_1..10 and ui_num_more, the plain number only until they load.
(function(){ if(typeof ZHELP==='undefined'||!ZHELP.badge)return; var b0=ZHELP.badge; ZHELP.badge=function(){ var r=b0.apply(this,arguments); try{ var i=ZHELP.btn().querySelector('i'), n=ZHELP.unread(); if(!n)return r;
    var id=n>10?'ui_num_more':'ui_num_'+n, u=typeof ZHUD!=='undefined'&&ZHUD.pic?ZHUD.pic(id):null; if(u){ i.textContent=''; i.style.background='url("'+u+'") center/contain no-repeat'; i.style.color='transparent'; i.style.minWidth=i.style.height='22px'; i.style.border='0'; i.style.boxShadow='none'; }
    else { i.textContent=n>10?'10+':String(n); i.style.color='#3fe6f2'; } }catch(e){} return r; }; })();
// Weapons (Kris: "we are able to 1 or 2 shot most enemies in the first realm by getting the overpowered ice sword"): the forged elemental blades
//   wait for their realm — the first tier from the start, the second when Fernheim opens, the third with Cragland, the fourth with Cinderheim.
(function(){ if(typeof ITEMS==='undefined'||typeof ZForge==='undefined')return;
  var T={flame_iron:1,frost_iron:1,thunder_iron:1,inferno_edge:2,glacier_sword:2,storm_blade:2,magma_cleaver:3,permafrost:3,cyclone_blade:3,volcano_lord:4,absolute_zero:4,thunder_god:4,elemental_sovereign:4};
  Object.keys(T).forEach(function(k){ if(ITEMS[k])ITEMS[k].secReq=Math.max(ITEMS[k].secReq||1,T[k]); });
  var c1=ZForge.can; ZForge.can=function(ps,id){ var I=ITEMS[id], m=Math.max.apply(null,(ps&&ps.unlockedSections)||[1]); if(I&&I.secReq&&m<I.secReq)return false; return c1.apply(this,arguments); }; })();
// 6b (the Tab survey, tests/tab_survey.py: Elder Runa stood 0.9 tiles from the Mirrowby waystone — the case Kris met): village folk keep at least
//   4 tiles from every waystone, door and gate; one standing closer is moved out along the same line (and its home spot with it).
setInterval(function(){ try{ var ws=game.scene.getScene('World'); if(!ws||!ws.wd||!ws.sys.isActive())return; var T=TILE, pts=[];
    (ws.wd.waystones||[]).forEach(function(w){ pts.push([(w.x+0.5)*T,(w.y+0.5)*T,1]); }); (ws.wd.gates||[]).forEach(function(g){ pts.push([(g.x+0.5)*T,(g.y+0.5)*T]); });
    (ws.wd.buildings||[]).forEach(function(b){ if(b.worldX!=null)pts.push([b.worldX+(b.w||0)*T/2,b.worldY+(b.h||0)*T]); });
    (ws._villageNPCs||[]).concat(ws._folk||[]).forEach(function(n){ var o=n.spr||n.cont||n.sprite||n, x=o.x!==undefined?o.x:n.x, y=o.y!==undefined?o.y:n.y; if(x==null)return;
      /* Dec 27 (Kris: Elder Runa "goes in an unrealistic loop walking to the left … and then popping over to the right"; "runa is talking about the waystone, but she is not near it"):
         this push moved a walking villager's CURRENT place every second — a 1–4 tile jump (the pop) — while her wander walked her back (the loop). Now only a
         villager's home spot is moved and she walks there herself; one with no home spot (a standing NPC) is still moved. Waystones keep folk 2.6 tiles away
         (out of the stone's Tab reach, near enough to be beside it); doors and gates 4. */
      pts.forEach(function(p){ var R=(p[2]?2.6:4)*T, d=Math.hypot(x-p[0],y-p[1]); if(d<R){ var k=(R-d)+2, ux=(x-p[0])/(d||1), uy=(y-p[1])/(d||1); if(!d){ ux=1; uy=0; }
          var home=typeof n.hx==='number'||typeof n.homeX==='number';
          (home?['hx','homeX']:['x','sx','spawnX','baseX']).forEach(function(f){ if(typeof n[f]==='number')n[f]+=ux*k; }); (home?['hy','homeY']:['y','sy','spawnY','baseY']).forEach(function(f){ if(typeof n[f]==='number')n[f]+=uy*k; });
          if(home){ if(typeof n.tx==='number'){ n.tx=n.hx; n.ty=n.hy; n.wait=0; } return; }
          if(o!==n){ o.x+=ux*k; o.y+=uy*k; } x+=ux*k; y+=uy*k; } }); }); }catch(e){} },1000);
