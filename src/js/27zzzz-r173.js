// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzz-r173.js — round 173: three of Kris's ✓ from rounds 168–171, built without waiting on more picks.
// ║  1 · Runa's realm card (r171 p_runa ✓: "we also need to add in the ingredients for the soulglasses and everything eventually needed for the
// ║      lodestar"): the first time you step into Fernheim, Cragland or Cinderheim, Runa sends a card of two halves — the realm's four sigil
// ║      quarters (✓ / ✗), and its part of the Lodestar (shards → lattice, metal and soul gem → tray, the forge's hearth → Heartglass), the same
// ║      list Hjalti reads at Muspelheim's gate. It stays in the Help list (?).
// ║  2 · The Relic Hall's blessings (r171 x_relic ✓): 4 relics — a fall in the open world costs no gold; 12 relics — the Last Stand: once a
// ║      floor of a site, a blow that would fell you leaves you at 1 health, untouchable for 3 s. (The 8-relic blessing — waking at the
// ║      floor's stairs — is still to build.)
// ║  3 · Camps → rune-posts → outposts (r171 x_camp ✓): every cleared camp gets a knee-high rune-post where its fire was, its realm's rune
// ║      lit; when every camp of a realm is cleared, the post nearest that realm's heart grows into a waystone (the realm's Outpost) you can
// ║      travel to. The posts are drawn in code until their paintings are in (r173.txt).
// ═══════════════════════════════════════════════════════════════════════
var ZR173={ on:true, RN:['','Gildenmark','Fernheim','Cragland','Cinderheim'], RUNE:['','ᚠ','ᚢ','ᚦ','ᚨ'], COL:[0,0x9fe86f,0x6fe3f5,0xd8c890,0xff9a60],
  ws:function(){ try{ return game.scene.getScene('World'); }catch(e){ return null; } },
  // ── 1 · Runa's realm card ──
  card:function(ws,r){ var ps=ws.playerState, L=['The four sigil quarters (they open '+ZR173.RN[r]+'\'s tower):'];
    if(typeof ZSIG!=='undefined'){ var S=ZSIG.st(ps,r), side=ZSIG.side(ps,ws.wd,r), sn=side&&ZSIG.site(ws.wd,side); ZSIG.Q.forEach(function(q,i){ var nm=i===2&&sn&&S.hint&&Object.keys(S.hint).length?ZSIG.nm(sn):(i===3?ZSIG.isle(r):q); L.push((S.q[i]?'✓ ':'✗ ')+nm.charAt(0).toUpperCase()+nm.slice(1)); }); }
    if(typeof ZM170!=='undefined'){ var line=(ZM170.list(ps).L.filter(function(l){ return l.indexOf(' The '+ZM170.RN[r]+' Heartglass')>=0; })[0]||''); if(line){ L.push(''); L.push('Its part of the Lodestar:'); L.push(line.replace(/^([✓✗]) \S+ /,'$1 ')); } }
    return {who:'Runa',icon:'🗺',title:ZR173.RN[r]+' — what this realm holds',text:L.join('\n'),cls:'zc-hint zc-drill',ms:30000,now:true}; },
  runa:function(ws){ var ps=ws.playerState, r=ws.currentSection?ws.currentSection():1; if(!(r>=2&&r<=4))return; var D=ps.r173runa||(ps.r173runa={}); if(D[r])return; D[r]=1;
    var o=ZR173.card(ws,r), done=function(){ if(typeof ZCARD!=='undefined')ZCARD.show(o); if(typeof ZHELP!=='undefined'&&ZHELP.add)ZHELP.add(o); };
    if(typeof ZF170!=='undefined'&&ZF170.says)ZF170.says('Runa',['Welcome to '+ZR173.RN[r]+'! I\'ve marked what this realm holds for you — the four sigil quarters, and what it gives to the Lodestar. Keep it by you (it\'s in the ? list too).'],{icon:'🗺'},done); else done(); },
  // ── 2 · the Relic Hall's blessings ──
  relics:function(ps){ return ((ps&&ps.relics)||[]).length; },
  // ── 3 · camps: rune-posts and outposts ──
  posts:function(ws){ var ps=ws.playerState, C=ws._camps||[], cl=ps.campsCleared||{}, Q=ws._r173p||(ws._r173p={}), V=ws.cameras.main.worldView;
    C.forEach(function(c){ if(!cl[c.id]||Q[c.id])return; var x=(c.tx+0.5)*TILE, y=(c.ty+0.5)*TILE; if(x<V.x-300||x>V.right+300||y<V.y-300||y>V.bottom+300)return;
      var r=c.sec||1, g=ws.add.graphics().setDepth(typeof WR_DEPTH==='function'?WR_DEPTH(y+6):10); g.fillStyle(0x000000,0.3).fillEllipse(x,y+6,22,8); g.fillStyle(0x6a6a72,1).fillRoundedRect(x-6,y-26,12,32,4); g.fillStyle(0x8a8a94,1).fillRoundedRect(x-5,y-25,6,30,3);
      var t=ws.add.text(x,y-12,ZR173.RUNE[r],{fontSize:'14px',color:'#'+ZR173.COL[r].toString(16).padStart(6,'0'),fontFamily:'serif'}).setOrigin(0.5).setDepth(g.depth+0.0001); ws.tweens.add({targets:t,alpha:{from:0.55,to:1},duration:1400,yoyo:true,repeat:-1});
      var pn=ws.add.graphics().setDepth(g.depth); pn.lineStyle(2,0x5a4a3a,1).lineBetween(x+10,y+4,x+10,y-30); pn.fillStyle(ZR173.COL[r],0.9).fillTriangle(x+10,y-30,x+24,y-25,x+10,y-20); Q[c.id]=[g,t,pn]; }); },
  outposts:function(ws){ var ps=ws.playerState, C=ws._camps||[], cl=ps.campsCleared||{}, wd=ws.wd; if(!C.length||!wd||!wd.waystones)return;
    [1,2,3,4].forEach(function(r){ var mine=C.filter(function(c){ return c.sec===r&&/^c[1-4]_/.test(c.id||''); }); if(!mine.length||mine.some(function(c){ return !cl[c.id]; }))return;
      var id='ws_outpost_'+r; if(wd.waystones.some(function(w){ return w.id===id; }))return;
      var Z=(typeof WMAP_ZONES!=='undefined'?WMAP_ZONES:[]).filter(function(z){ return z.r===r; }), hx=0, hy=0; Z.forEach(function(z){ hx+=z.x; hy+=z.y; }); if(Z.length){ hx/=Z.length; hy/=Z.length; } else { hx=mine[0].tx; hy=mine[0].ty; }
      var far=function(c){ return Math.min.apply(null,wd.waystones.map(function(w){ return Math.hypot(w.x-c.tx,w.y-c.ty); }).concat([1e9])); };
      var best=mine.slice().sort(function(a,b){ return (Math.hypot(a.tx-hx,a.ty-hy)-far(a)*0.5)-(Math.hypot(b.tx-hx,b.ty-hy)-far(b)*0.5); })[0];
      var w={id:id,name:ZR173.RN[r]+' Outpost Waystone',x:best.tx+2,y:best.ty,section:r,outpost:true}; wd.waystones.push(w); try{ if(ws._wsObjs&&ws._drawWaystone)ws._drawWaystone(w); }catch(e){}
      var D=ps.r173out||(ps.r173out={}); if(!D[r]){ D[r]=1; if(typeof showNotif==='function')showNotif('🪨 Every camp in '+ZR173.RN[r]+' is cleared — the rune-post at '+(best.T&&best.T.name||'a camp')+' has grown into a waystone: the '+w.name+'.','#bff6ff'); } }); },
  tick:function(){ try{ if(!ZR173.on||typeof game==='undefined')return; var ws=ZR173.ws(); if(!ws||!ws.player||!ws.wd||!ws.sys.isActive()||ws.wd.islKey)return; if(typeof _openOverlays==='function'&&_openOverlays().length)return;
      ZR173.runa(ws); ZR173.posts(ws); ZR173.outposts(ws); }catch(e){ if(!ZR173._w){ ZR173._w=1; console.warn('ZR173',e); } } }
};
if(typeof setInterval!=='undefined')setInterval(ZR173.tick,1000);
// 4 relics: a fall in the open world costs no gold
setTimeout(function(){ if(typeof ZDeath==='undefined'||!ZDeath.run)return; var r0=ZDeath.run; ZDeath.run=function(scene,info,apply){ var ws=typeof _heroWS==='function'?_heroWS():null, ps=ws&&ws.playerState;
    if(ZR173.on&&ps&&scene&&scene.sys&&scene.sys.settings.key==='World'&&ZR173.relics(ps)>=4){ var a0=apply; apply=function(){ var g0=ps.gold||0, r=a0.apply(this,arguments); if((ps.gold||0)<g0){ ps.gold=g0; ZDeath._lost=0; try{ showNotif('🏺 The Relic Hall\'s blessing: your gold is safe.','#ffe9a8'); }catch(e){} } return r; }; }
    return r0.call(this,scene,info,apply); }; },100);
// 12 relics: the Last Stand, once a floor
setTimeout(function(){ if(typeof _heroDied!=='function')return; var d0=_heroDied; _heroDied=function(scene){ try{ var key=scene&&scene.sys&&scene.sys.settings.key, ws=_heroWS(), ps=ws&&ws.playerState;
      if(ZR173.on&&ps&&key&&key!=='World'&&key!=='Island'&&ZR173.relics(ps)>=12){ var run=(scene._site&&scene._site.id||scene.site&&scene.site.id||key)+'|'+(scene._r173run||(scene._r173run=Date.now()));
        if(ps._r173ls!==run){ ps._r173ls=run; ps.hp=1; scene.playerIFrames=Math.max(scene.playerIFrames||0,3); scene.iFrames=Math.max(scene.iFrames||0,3); scene._iFrames=Math.max(scene._iFrames||0,3);
          try{ var c=_heroCtx(scene); _heroFloat(scene,c.x,c.y-50,'🏺 LAST STAND!','#ffe9a8'); scene.cameras.main.flash(300,255,240,200); }catch(e){} if(ws._emitUI)ws._emitUI(); return; } } }catch(e){}
    return d0.apply(this,arguments); }; },100);
(function(){ if(typeof DungeonScene==='undefined')return; var c0=DungeonScene.prototype.create; DungeonScene.prototype.create=function(){ this._r173run=Date.now(); return c0.apply(this,arguments); }; })();
