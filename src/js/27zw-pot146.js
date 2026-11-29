// ═══════════════════════════════════════════════════════════════════════
// ║ 27zw-pot146.js — round 146: POTIONS, Kris's ✓ b and c (Fit & finish, pot145).
// ║  · b — finds match the realm: every healing potion in a camp's chest is that realm's tier (Minor in the Gildenmark, Healing in Fernheim,
// ║    Greater in Cragland, Superior in Cinderheim and beyond). Site drops already were (12-scene-dungeon _dropItem).
// ║  · c — brewing at the Apothecary: three of a tier and a few coins make one of the next (Minor → Healing → Greater → Superior; Mana Draught
// ║    → Greater Mana Draught), once you have reached the realm of the stronger one. Your old potions keep their worth.
// ║ Switch: ZPOT146.on.
// ═══════════════════════════════════════════════════════════════════════
var ZPOT146={ on:true, BREW:[['pot_heal1','pot_heal2',10],['pot_heal2','pot_heal3',20],['pot_heal3','pot_heal4',35],['pot_mana','pot_mana2',15]],
  tier:function(sec){ return 'pot_heal'+Math.max(1,Math.min(4,sec|0||1)); },
  n:function(ps,id){ return (ps.inventory||[]).filter(function(x){ return x===id; }).length; },
  open:function(ps,B){ var it=ITEMS[B[1]], mx=Math.max.apply(null,ps.unlockedSections||[1]); return !!(it&&ITEMS[B[0]]&&(it.secReq||0)<=mx); },
  html:function(ps){ var rows=ZPOT146.BREW.filter(function(B){ return ZPOT146.open(ps,B); }); if(!rows.length)return '';
    return '<div style="margin-top:14px;border-top:1px solid rgba(255,255,255,.12);padding-top:10px"><div style="font-weight:700;color:#ffb0b0;font-size:13px">⚗ Brewing — three of a kind make one stronger</div><div style="font-size:11px;color:#9aa0b4;margin:2px 0 6px">Bring three potions of a tier and a few coins; the apothecary brews one of the next tier.</div>'+
      rows.map(function(B,i){ var h=ZPOT146.n(ps,B[0]), ok=h>=3&&(ps.gold||0)>=B[2], j=ZPOT146.BREW.indexOf(B);
        return '<div style="display:flex;align-items:center;gap:8px;margin:4px 0;font-size:12px"><span style="flex:1">3 × '+ITEMS[B[0]].name+' <span style="color:#9aa0b4">(you have '+h+')</span> + '+B[2]+' g → <b>'+ITEMS[B[1]].name+'</b></span><button class="si-buy" '+(ok?'':'disabled ')+'onclick="ZPOT146.brew('+j+')">'+(ok?'Brew':'Not enough')+'</button></div>'; }).join('')+'</div>'; },
  brew:function(j){ var ws=game.scene.getScene('World'), ps=ws&&ws.playerState, B=ZPOT146.BREW[j]; if(!ps||!B||ZPOT146.n(ps,B[0])<3||(ps.gold||0)<B[2])return; var inv=ps.inventory;
    for(var c=0;c<3;c++){ var k=inv.indexOf(B[0]); if(k>=0)inv.splice(k,1); } ps.gold-=B[2]; inv.push(B[1]); if(typeof Tome!=='undefined'&&Tome.see)try{ Tome.see('item',B[1]); }catch(e){}
    if(typeof ZSFX!=='undefined')try{ ZSFX.play('levelup'); }catch(e){} showNotif('⚗ The apothecary brews a '+ITEMS[B[1]].name+'.','#ffb0b0'); if(ws._emitUI)ws._emitUI();
    if(typeof openBuildingShop==='function')openBuildingShop('apothecary',ps,ws); } };
(function(){ if(!ZPOT146.on)return;
  // b: the camps' chests
  try{ if(typeof CAMP_TYPES!=='undefined')Object.keys(CAMP_TYPES).forEach(function(q){ (CAMP_TYPES[q]||[]).forEach(function(C){ var r=C.r; if(r&&r.items)r.items=r.items.map(function(id){ return /^pot_heal[1-4]$/.test(id)?ZPOT146.tier(+q):id; }); }); }); }catch(e){ console.warn('pot146',e); }
  // c: the brewing panel in the Apothecary
  if(typeof openBuildingShop==='function'){ var o0=openBuildingShop; openBuildingShop=function(btype,ps,ws){ var r=o0.apply(this,arguments); if(btype!=='apothecary')return r; try{ var el=document.getElementById('camp-content'), add=ZPOT146.html(ps); if(el&&add){ var ps2=el.querySelectorAll('p'), last=ps2[ps2.length-1], d=document.createElement('div'); d.innerHTML=add; if(last)el.insertBefore(d,last); else el.appendChild(d); } }catch(e){ console.warn('pot146',e); } return r; }; } })();
// the Tome, made current: brewing on the potions' pages; the fleeing on the six bosses' pages
if(typeof Tome!=='undefined'&&Tome.entry){ var _p146te=Tome.entry; Tome.entry=function(cat,id){ var E=_p146te.apply(this,arguments); try{ if(!E||!E.lines)return E;
    if(cat==='item'&&ZPOT146.on){ var B=ZPOT146.BREW.filter(function(b){ return b[0]===id; })[0], F=ZPOT146.BREW.filter(function(b){ return b[1]===id; })[0];
      if(B&&ITEMS[B[1]])E.lines.push(['Brewing','Three of these and '+B[2]+' gold make one '+ITEMS[B[1]].name+' at the Apothecary.']);
      if(F&&ITEMS[F[0]])E.lines.push(['Brewed from','Three '+ITEMS[F[0]].name+' and '+F[2]+' gold, at the Apothecary.']); }
    if(cat==='monster'&&typeof ZCHASE!=='undefined'&&ZCHASE.on&&ZCHASE.B.indexOf(String(id).replace(/^boss_/,''))>=0)E.lines.push(['Between arenas','Beaten in one arena, it crawls away to the next — and you go after it.']);
  }catch(e){} return E; }; }
