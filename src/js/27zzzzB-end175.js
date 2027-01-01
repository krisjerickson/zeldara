// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzB-end175.js — ZEND175, round 175h: THE WORLD TREE RISES, DUNN'S LONGBOAT AND THE OPEN SEA (Kris, Lab End: "let's build all this!";
// ║ planned in round 104: "we need the world tree to rise up at the end of the game after you free all 40 spirits and to have a way to take a
// ║ boat out to see it … this boat should also be able to take you out to the ocean. a nice little perk of completing the game").
// ║  1. The rising: after the World Tree's light settles under Mirror Lake (all forty spirits free, 16u), the next time you are in the village
// ║     the three "rising" panels play and Dunn's gift (pn_wt_rise_1–3, pn_wt_gift, painted round 146): an isle rises in the lake's middle
// ║     with the World Tree on it (wt_isle; wt_glow by night).
// ║  2. Dunn's longboat waits at the end of the village pier: Tab to sail. On the water the boat goes where water is (lake, river, marsh
// ║     pools, the sea) and nowhere else; Tab beside land to step ashore. The boat is drawn in eight directions (boat_*, painted round 146).
// ║  3. The isle: sail up to it and Tab — a last word from Odin, Freya and your twin under the tree, and you are healed in full.
// ║  4. The open sea: past the lake's outlet the boat reaches the ocean round Runeheim, where only it can go: the lighthouse islet, the seal
// ║     rocks, a grassy islet, a whale, and a shipwreck with one last chest (oc_*, painted round 146).
// ║ ps: wtRise, wtBoat, wtVisit, wreck.  Switch: ZEND175.on.
// ═══════════════════════════════════════════════════════════════════════
var ZEND175={ on:true, ISLE_R:5.5, WATER:null,
  ws:function(){ try{ return game.scene.getScene('World'); }catch(e){ return null; } },
  has:function(id){ return typeof ZScn!=='undefined'&&ZScn.has&&ZScn.has(id); },
  water:function(t){ if(!ZEND175.WATER)ZEND175.WATER=[T.DEEP_WATER,T.SHALLOW_WATER,T.REEF,T.LILY,T.OCEAN,T.REED]; return ZEND175.WATER.indexOf(t)>=0; },
  lake:function(){ var L=(typeof ZASG!=='undefined'&&ZASG.LAKE)||{x:600,y:600}; return {x:(L.x+0.5)*TILE,y:(L.y+0.5)*TILE}; },
  pier:function(){ var e=typeof VR_EXTRA!=='undefined'&&VR_EXTRA.pierEnd, d=VR_EXTRA&&VR_EXTRA.pierDir||[-0.7,0.7]; if(!e)return null; var B=VR_EXTRA.takeC&&VR_EXTRA.takeC.boat;      /* Jan 1: at the painted take-C dock the longboat waits off the landing's open side */
    return {x:(CENTER_X+e[0]+0.5)*TILE,y:(CENTER_Y+e[1]+0.5)*TILE,wx:(CENTER_X+(B?B[0]:e[0]+d[0]*1.6)+0.5)*TILE,wy:(CENTER_Y+(B?B[1]:e[1]+d[1]*1.6)+0.5)*TILE}; },
  // the sea spots: the nearest ocean to the lake that the boat can reach, found once per world (a walk over water)
  sea:function(ws){ if(ws._end175s&&ws._end175s.wd===ws.wd)return ws._end175s.p; var L=ZEND175.lake(), W=WORLD_W, H=WORLD_H, x0=Math.floor(L.x/TILE), y0=Math.floor(L.y/TILE), seen=new Uint8Array(W*H), q=[y0*W+x0], hit=null; seen[q[0]]=1;
    for(var i=0;i<q.length&&!hit&&i<600000;i++){ var c=q[i], cx=c%W, cy=(c/W)|0, t=ws.tiles[cy]&&ws.tiles[cy][cx]; if(t===T.OCEAN){ hit=[cx,cy]; break; }
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){ var nx=cx+d[0], ny=cy+d[1]; if(nx<0||ny<0||nx>=W||ny>=H)return; var k=ny*W+nx; if(seen[k])return; var tt=ws.tiles[ny]&&ws.tiles[ny][nx]; if(!ZEND175.water(tt)&&tt!==T.BRIDGE)return; seen[k]=1; q.push(k); }); }
    var gate=null;
    if(!hit){ // the lake does not reach the sea over water: its outlet is the lake's water nearest the sea, and the boat is carried down the fjord (a fade)
      var oc=null, od=1e9; for(var y=0;y<H;y+=2)for(var x=0;x<W;x+=2){ if(ws.tiles[y]&&ws.tiles[y][x]===T.OCEAN){ var d=Math.hypot(x-x0,y-y0); if(d<od){ od=d; oc=[x,y]; } } }
      if(!oc){ ws._end175s={wd:ws.wd,p:null}; return null; }
      var best=null, bd=1e9; for(var k2=0;k2<q.length;k2++){ var c2=q[k2], cx2=c2%W, cy2=(c2/W)|0, d2=Math.hypot(cx2-oc[0],cy2-oc[1]); if(d2<bd){ bd=d2; best=[cx2,cy2]; } }
      // arrival: the ocean a few tiles off that coast
      var ux0=oc[0]-x0, uy0=oc[1]-y0, l0=Math.hypot(ux0,uy0)||1, ar=null; for(var r=0;r<30&&!ar;r++){ var ax=Math.round(oc[0]+ux0/l0*r), ay=Math.round(oc[1]+uy0/l0*r); if(ws.tiles[ay]&&ws.tiles[ay][ax]===T.OCEAN&&ws.tiles[ay+1]&&ws.tiles[ay+1][ax]===T.OCEAN&&ws.tiles[ay][ax+1]===T.OCEAN)ar=[ax,ay]; }
      hit=ar||oc; gate={out:[(best[0]+0.5)*TILE,(best[1]+0.5)*TILE],sea:[(hit[0]+0.5)*TILE,(hit[1]+0.5)*TILE]}; }
    var ox=hit[0]-x0, oy=hit[1]-y0, l=Math.hypot(ox,oy)||1, ux=ox/l, uy=oy/l, at=function(a,r){ var c=Math.cos(a), s2=Math.sin(a), vx=ux*c-uy*s2, vy=ux*s2+uy*c; return [(hit[0]+vx*r+0.5)*TILE,(hit[1]+vy*r+0.5)*TILE]; };
    var p={mouth:[(hit[0]+0.5)*TILE,(hit[1]+0.5)*TILE], gate:gate, lighthouse:at(0,26), seals:at(0.7,20), islet:at(-0.7,22), wreck:at(0.25,40), whale:at(-0.3,34)};
    ws._end175s={wd:ws.wd,p:p}; return p; },
  // ── 1 · the rising ──
  tick:function(){ try{ if(!ZEND175.on)return; var ws=ZEND175.ws(); if(!ws||!ws.player||!ws.playerState||!ws.sys||!ws.sys.isActive()||ws.wd&&ws.wd.islKey)return; var ps=ws.playerState;
      if(ps.worldTree&&!ps.wtRise&&typeof ZF170!=='undefined'&&ZF170.inVillage(ws)&&!ZF170.busy(ws)&&typeof ZSAGA!=='undefined'&&ZSAGA.play){ ps.wtRise=1; ps.wtBoat=1; ZSAGA.play(ps,'wtrise');
        setTimeout(function(){ showNotif('⛵ Dunn\'s longboat waits at the end of the village pier — Tab there to sail.','#9fe8ff'); },1500); }
      if(ps.wtRise)ZEND175.draw(ws); if(ws._sail)ZEND175.sailTick(ws); else ZEND175.prompts(ws); }catch(e){ if(!ZEND175._err){ ZEND175._err=1; console.warn('ZEND175',e); } } },
  draw:function(ws){ var D=ws._end175||(ws._end175={}); if(D.wd!==ws.wd){ ['isle','glow','moor','sea'].forEach(function(k){ var o=D[k]; (Array.isArray(o)?o:[o]).forEach(function(x){ try{ if(x&&x.destroy)x.destroy(); }catch(e){} }); }); D={wd:ws.wd}; ws._end175=D; }
    var L=ZEND175.lake();
    if(!D.isle&&ZEND175.has('wt_isle')){ D.isle=Z3.img(ws,'wt_isle',L.x,L.y+TILE*3.5,TILE*11); if(ZEND175.has('wt_glow'))D.glow=Z3.img(ws,'wt_glow',L.x,L.y+TILE*3.5,TILE*11); }
    /* the old under-lake light (fx_lake_tree, 110 tiles wide) fades once the tree itself stands on the isle */
    if(ws._wTree&&ws._wTree.scene&&!ws._wTree._e175){ ws._wTree._e175=1; try{ ws.tweens.killTweensOf(ws._wTree); }catch(e){} ws._wTree.setAlpha(0.16); }
    if(D.glow){ var n=typeof ZR166!=='undefined'&&ZR166.night&&ZR166.night(); D.glow.setVisible(!!n); }
    var P=ZEND175.pier(); if(ws.playerState.wtBoat&&P&&!ws._sail){ var nt=typeof ZR166!=='undefined'&&ZR166.night&&ZR166.night(), lk=ZEND175.has('bo4_worldtree')&&!(typeof ZA176!=='undefined'&&!ZA176.boat)?(nt&&ZEND175.has('bo4_worldtree_lit')?'bo4_worldtree_lit':'bo4_worldtree'):'boat_sw';      /* round 176: the World-Tree longship (r174), lit by night */
      if(D.moor&&D.moor.scene&&D.moorK!==lk){ try{ D.moor.destroy(); }catch(e){} D.moor=null; } if(!D.moor||!D.moor.scene){ D.moorK=lk; D.moor=ZEND175.has(lk)?Z3.img(ws,lk,P.wx,P.wy+TILE*0.6,lk==='boat_sw'?TILE*2.4:TILE*3.4):null; } }
    else if(D.moor){ try{ D.moor.destroy(); }catch(e){} D.moor=null; }
    if(!D.sea){ var S=ZEND175.sea(ws); D.sea=[]; if(S)[['oc_lighthouse','lighthouse',TILE*6],['oc_isle_b','seals',TILE*4],['oc_isle_a','islet',TILE*5],['oc_wreck','wreck',TILE*4],['oc_whale','whale',TILE*3]].forEach(function(o){ var p=S[o[1]]; if(!p||!ZEND175.has(o[0]))return; var im=Z3.img(ws,o[0],p[0],p[1],o[2]); if(im){ im._k=o[1]; D.sea.push(im); } }); }
    (D.sea||[]).forEach(function(im){ if(im._k==='whale'&&im.scene){ var t=Date.now()/1000; im.y=im._y0===undefined?(im._y0=im.y):im._y0+Math.sin(t*0.6)*6; im.x=im._x0===undefined?(im._x0=im.x):im._x0+Math.sin(t*0.13)*TILE*3; } }); },
  // the [Tab] words
  prompts:function(ws){ var ps=ws.playerState, P=ZEND175.pier(), near=ps.wtBoat&&P&&Math.hypot(ws.player.x-P.x,ws.player.y-P.y)<TILE*2.2;
    if(near){ Z3.prompt(ws,'end175',P.x,P.y-TILE*1.6,'[Tab] Sail Dunn\'s longboat'); } else if(ws._z3p&&ws._z3p.end175)ws._z3p.end175.setVisible(false); ZEND175._near=near; },
  // ── 2 · sailing ──
  board:function(ws){ var P=ZEND175.pier(); if(!P)return; var x=P.wx, y=P.wy; ws._sail={dir:'sw',im:null,lx:x,ly:y}; if(ws.playerState.mount){ ws.playerState.mount=null; try{ if(ws.calcPlayerStats)ws.calcPlayerStats(); if(ws._emitUI)ws._emitUI(); }catch(e){} } ws.player.x=x; ws.player.y=y; if(ws.player.cont)ws.player.cont.setPosition(x,y);
    if(ws._z3p&&ws._z3p.end175)ws._z3p.end175.setVisible(false); showNotif('⛵ You take the tiller. Water only — Tab beside land to step ashore.','#9fe8ff'); },
  sailTick:function(ws){ var S=ws._sail, p=ws.player, dx=p.x-S.lx, dy=p.y-S.ly; if(Math.hypot(dx,dy)>0.8){ var a=Math.atan2(dy,dx), D=['e','se','s','sw','w','nw','n','ne'][((Math.round(a/(Math.PI/4))%8)+8)%8]; if(D!==S.dir){ S.dir=D; if(S.im){ try{ S.im.destroy(); }catch(e){} S.im=null; } } }
    S.lx=p.x; S.ly=p.y; if(!S.im||!S.im.scene)S.im=ZEND175.has('boat_'+S.dir)?Z3.img(ws,'boat_'+S.dir,p.x,p.y+TILE*0.7,TILE*2.4):null;
    if(S.im){ S.im.setPosition(p.x,p.y+TILE*0.7); S.im.setDepth((p.cont&&p.cont.depth?p.cont.depth:WR_DEPTH(p.y))-0.01); }
    var L=ZEND175.lake(), isle=ws.playerState.wtRise&&Math.hypot(p.x-L.x,p.y-L.y)<TILE*(ZEND175.ISLE_R+2.5), land=ZEND175.landNear(ws), sea=ZEND175.sea(ws), wreck=sea&&!ws.playerState.wreck&&Math.hypot(p.x-sea.wreck[0],p.y-sea.wreck[1])<TILE*4;
    var G=sea&&sea.gate, out=G&&Math.hypot(p.x-G.out[0],p.y-G.out[1])<TILE*3.5, home=G&&Math.hypot(p.x-G.sea[0],p.y-G.sea[1])<TILE*4;
    var txt=isle?'[Tab] Step ashore under the World Tree':wreck?'[Tab] Search the wreck':out?'[Tab] Sail down the fjord to the open sea':home?'[Tab] Sail home to Mirror Lake':land?'[Tab] Step ashore':null;
    if(txt)Z3.prompt(ws,'end175s',p.x,p.y-TILE*1.8,txt).setText(txt).setPosition(p.x,p.y-TILE*1.8); else if(ws._z3p&&ws._z3p.end175s)ws._z3p.end175s.setVisible(false); S.act=isle?'isle':wreck?'wreck':out?'out':home?'home':land?'land':null; },
  landNear:function(ws){ var p=ws.player, best=null, bd=1e9; for(var j=-2;j<=2;j++)for(var i=-2;i<=2;i++){ var tx=Math.floor(p.x/TILE)+i, ty=Math.floor(p.y/TILE)+j, t=ws.tiles[ty]&&ws.tiles[ty][tx];
      if(t===undefined||ZEND175.water(t)||!canPassTile(t,null))continue; var x=(tx+0.5)*TILE, y=(ty+0.5)*TILE; if(!(ZEND175.cb0||ws._canGoBox).call(ws,x,y,null,0))continue; var d=Math.hypot(x-p.x,y-p.y); if(d<bd){ bd=d; best={x:x,y:y}; } } return best; },
  act:function(ws){ var S=ws._sail, ps=ws.playerState; if(!S)return false;
    if(S.act==='isle')return ZEND175.isle(ws),true;
    if(S.act==='wreck'){ ps.wreck=1; var g=2500; ps.gold=(ps.gold||0)+g; ps.inventory=ps.inventory||[]; var gem=typeof ZLoot!=='undefined'&&ZLoot.realmGem?ZLoot.realmGem(4):null; if(gem)ps.inventory.push(gem); if(ws._emitUI)ws._emitUI();
      showNotif('🧰 The last chest of the wreck: '+g+' gold'+(gem&&ITEMS[gem]?' and '+ITEMS[gem].name:'')+'.','#ffe9a8'); return true; }
    if(S.act==='out'||S.act==='home'){ var G=ZEND175.sea(ws).gate, to=S.act==='out'?G.sea:[G.out[0],G.out[1]], cam=ws.cameras&&ws.cameras.main;
      var go=function(){ ws.player.x=to[0]; ws.player.y=to[1]; if(ws.player.cont)ws.player.cont.setPosition(to[0],to[1]); S.lx=to[0]; S.ly=to[1]; if(S.act==='out'&&!ps.seaSeen){ ps.seaSeen=1; showNotif('🌊 The open sea. Only Dunn\'s longboat goes here — the lighthouse, the seal rocks, a whale, and somewhere a wreck.','#9fe8ff'); } };
      if(cam&&cam.fadeOut){ cam.fadeOut(400,0,0,0); setTimeout(function(){ go(); cam.fadeIn(500,0,0,0); },450); } else go(); return true; }
    if(S.act==='land'){ var L=ZEND175.landNear(ws); if(!L)return false; try{ if(S.im)S.im.destroy(); }catch(e){} ws._sail=null; ws.player.x=L.x; ws.player.y=L.y; if(ws.player.cont)ws.player.cont.setPosition(L.x,L.y); if(ws._z3p&&ws._z3p.end175s)ws._z3p.end175s.setVisible(false);
      ps.wtBoat=1; showNotif('You step ashore. Dunn\'s longboat sails itself home to the village pier.','#9fe8ff'); return true; }
    return false; },
  // ── 3 · the isle ──
  isle:function(ws){ var ps=ws.playerState, O=typeof ZF170!=='undefined'?ZF170.twinName(ps):{name:'Your twin',ch:null}; ps.hp=ps.maxHp; if(ps.maxMana)ps.mana=ps.maxMana; if(ws._emitUI)ws._emitUI();
    var L=ps.wtVisit?[['Freya','Rest here whenever you like. The tree remembers you.']]:[['Odin','Under this tree the nine worlds were bound together. Forty spirits came home along its roots — because of you.'],
      ['Freya','Every spring from now on is yours. Rest here whenever you like; the tree remembers its friends.'],[O.name,'We were found in a basket on this very lake. And now look at it. …Race you back to the pier?']];
    ps.wtVisit=1; var i=0, nx=function(){ if(i>=L.length){ showNotif('🌳 Under the World Tree: fully healed.','#8fe8a0'); return; } var l=L[i++]; if(typeof ZDLG!=='undefined'&&ZDLG.on)ZDLG.say(l[0],l[1],{done:nx}); else { showNotif(l[0]+': '+l[1],'#ffe9a8'); nx(); } }; nx(); }
};
(function(){
  if(typeof ZSAGA_SETS!=='undefined'&&!ZSAGA_SETS.wtrise)ZSAGA_SETS.wtrise=[['pn_wt_rise_1','Then Mirror Lake stirred. Where the light of the tree shone deepest, the water began to rise.'],
    ['pn_wt_rise_2','Out of the lake came an isle, and on it the World Tree itself, growing as you watched.'],['pn_wt_rise_3','Its branches filled the sky over the village — and stayed.'],
    ['pn_wt_gift','At the pier, Dunn was waiting with a longboat of his own making: "Every lake has another shore. Go and see it."']];
  // the boat goes on water only, and never through the isle
  if(typeof WorldScene!=='undefined'){ var cb0=WorldScene.prototype._canGoBox; ZEND175.cb0=cb0; WorldScene.prototype._canGoBox=function(nx,ny,mount,off){ if(!this._sail||!ZEND175.on)return cb0.apply(this,arguments);
      var hw=8, hh=6, C=[[nx-hw,ny-hh],[nx+hw,ny-hh],[nx-hw,ny+hh],[nx+hw,ny+hh],[nx,ny]]; for(var i=0;i<C.length;i++){ var tx=Math.floor(C[i][0]/TILE), ty=Math.floor(C[i][1]/TILE); if(tx<0||ty<0||tx>=WORLD_W||ty>=WORLD_H)return false; var t=this.tiles[ty]&&this.tiles[ty][tx]; if(!ZEND175.water(t))return false; }
      if(this.playerState&&this.playerState.wtRise){ var L=ZEND175.lake(); if(Math.hypot(nx-L.x,ny-L.y)<TILE*ZEND175.ISLE_R)return false; } return true; }; }
  document.addEventListener('keydown',function(e){ if(e.key!=='Tab'||!ZEND175.on)return; if(typeof _anyModalOpen==='function'&&_anyModalOpen())return; if(typeof ZDLG!=='undefined'&&ZDLG.open)return; var ws=ZEND175.ws(); if(!ws||!ws.player||!ws.sys.isActive())return;
    if(ws._sail){ if(ZEND175.act(ws)){ e.preventDefault(); e.stopImmediatePropagation(); } return; }
    if(ZEND175._near&&ws.playerState.wtBoat){ ZEND175.board(ws); e.preventDefault(); e.stopImmediatePropagation(); } },true);
  if(typeof setInterval!=='undefined')setInterval(ZEND175.tick,250);
  /* the boat image follows the hero every frame, not only each tick */
  if(typeof _heroStatusTick==='function'){ var hs0=_heroStatusTick; _heroStatusTick=function(sc,dt){ hs0(sc,dt); try{ if(sc._sail&&sc._sail.im&&sc.player){ sc._sail.im.setPosition(sc.player.x,sc.player.y+TILE*0.7); } }catch(e){} }; }
})();
