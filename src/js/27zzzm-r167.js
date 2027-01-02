// ╔══════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ║  Round 167 — the painted docks, the guardians in the crypt's windows, the Yule Tree at the top of the rune.
// ║  1 · The village pier is laid with its painted pieces (hb3_*): stone steps at the shore, two-board pier lengths along it, the
// ║      fingers' jetties, and the end platform once the notch is shown. The boards painted in the ground stay underneath.
// ║  2 · Every harbour site's dock is the long painted dock with its longboat moored beside it (dk3_long), from the harbour's
// ║      plaza out over its boards and beyond, longer as the realm is won (Kris: "still need a longer dock and the boat right
// ║      next to the dock"). The old short dock and its separate boat are hidden.
// ║  3 · The crypt's alcoves hold each guardian's own figure, greyed to stone (Kris: "it should be the boss, not the site").
// ║  4 · Winter's Yule Tree stands at 12 o'clock on the World-Tree rune at the town's centre.
// ╚══════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
var ZR167={ on:true, ROUND:167, DEPTH:{pier:-5.5, finger:-5.6, steps:-5.45, end:-5.4, dock:-5.5},
  // a painted piece laid flat: its top edge at (x, y), its long side along the unit vector (ux, uy), lenPx long
  lay:function(sc,id,x,y,ux,uy,lenPx,depth){ var Z=typeof _scn==='function'?_scn():null; if(!Z||!Z.has(id))return null; var it=Z.META.items[id]; if(!it)return null;
    var mult=lenPx/(it[4]*it[7]), im=Z.image(sc,id,x,y,mult,depth,{shadow:false}); if(!im)return null;
    var RS=Z.RES||1; im.setOrigin(0.5,Math.min(0.2,(1.2*RS)/Math.max(1,im.height))); im.setPosition(x,y); im.setRotation(Math.atan2(-ux,uy)); return im; }
};
if(typeof ZR166!=='undefined')ZR166.ROUND=167;

// ── 1 · the village pier ───────────────────────────────────────────────────────────────────────────────────────────────────────
ZR167.pier=function(ws){ if(!ZR167.on||!ws||!ws.wd||typeof VR_EXTRA==='undefined')return; var Z=typeof _scn==='function'?_scn():null; if(!Z||!Z.has('hb3_pier_mid'))return;
  /* Jan 1: no street lamp or stone lantern on the painted take-C dock's boards (it has its own lanterns) — one set there is taken away, whenever the lamps are (re)placed */
  if(VR_EXTRA.takeC&&ws._v160&&ws._v160.lamps&&ws._v160._d31!==ws._v160.lamps.length){ var CS=ZR167.cellSet(VR_EXTRA); ws._v160.lamps=ws._v160.lamps.filter(function(o){ var lx=Math.floor(o.x/TILE)-CENTER_X, ly=Math.floor((o.y-4)/TILE)-CENTER_Y, on=false; for(var j=-1;j<=1;j++)for(var i=-1;i<=1;i++)if(CS[(lx+i)+','+(ly+j)])on=true; if(!on)return true; try{ if(o._v160g)o._v160g.destroy(); if(o._v161p)o._v161p.destroy(); o.destroy(); }catch(e){} return false; }); ws._v160._d31=ws._v160.lamps.length; }
  var ps=ws.playerState||{}, ad=!!ps.asgardDown, X=VR_EXTRA, sig=JSON.stringify([X.takeC,X.pierStart,X.pierCells&&X.pierCells.length,X.fingerSet&&X.fingerSet.length,X.pier2&&X.pier2.c.length,ad,ws.wd.villageStage]);
  var Q=ws._r167p; if(Q&&Q.sig===sig&&Q.wd===ws.wd)return; if(Q)Q.list.forEach(function(o){ try{ if(o&&o.scene)o.destroy(); }catch(e){} }); Q=ws._r167p={sig:sig,wd:ws.wd,list:[]};
  var TL=TILE, CX=CENTER_X, CY=CENTER_Y, add=function(o){ if(o)Q.list.push(o); return o; }, D=ZR167.DEPTH;
  /* Jan 1 (Kris, Lab dock1230 ✓): the painted take-C dock, one picture, laid where its boards were set (07l2-dock1231.js) */
  if(X.takeC&&typeof ZDOCK31!=='undefined'&&Z.has(ZDOCK31.ID)){ var T3=X.takeC, im3=add(Z.image(ws,ZDOCK31.ID,(CX+T3.ox)*TL+ZDOCK31.PW/2,(CY+T3.oy)*TL+ZDOCK31.PH-5,1,D.dock)); if(im3){ if(T3.flip)im3.setFlipX(true); im3._zdock31=1; } if(ws._asgNotch&&ws._asgNotch.setAlpha)ws._asgNotch.setAlpha(0); return; }
  var px=function(tx,ty){ return [(CX+tx+0.5)*TL,(CY+ty+0.5)*TL]; };
  var one=function(start,cells,dv,main){ if(!start||!cells||!cells.length||!dv)return; var L=0; cells.forEach(function(c){ var k=(c[0]-start[0])*dv[0]+(c[1]-start[1])*dv[1]; if(k>L)L=k; });
    var ox=-dv[1]/2, oy=dv[0]/2, at=function(k){ return px(start[0]+dv[0]*k+ox,start[1]+dv[1]*k+oy); };
    var endK=L+0.6, hasEnd=main&&ad&&Z.has('hb3_pier_end'), stopK=hasEnd?endK-2.4:endK, W=ZR167.PIER_W, PIECE=W*240/156;      /* a piece's length follows from its width */
    if(main&&Z.has('hb3_steps')){ var s0=at(-1.2); add(ZR167.lay(ws,'hb3_steps',s0[0],s0[1],dv[0],dv[1],TL*2.4,D.steps)); }
    var ks=[]; for(var k=0.3;k<stopK-PIECE+0.6;k+=PIECE-0.3)ks.push(k); if(!ks.length||ks[ks.length-1]+PIECE<stopK)ks.push(Math.max(0.3,stopK-PIECE));      /* the last piece ends at the end, overlapping the one before */
    ks.forEach(function(k){ var p=at(k); add(ZR167.lay(ws,'hb3_pier_mid',p[0],p[1],dv[0],dv[1],TL*PIECE,D.pier)); });
    if(hasEnd){ var e=at(endK-3.4); var im=add(ZR167.lay(ws,'hb3_pier_end',e[0],e[1],dv[0],dv[1],TL*3.6,D.end)); if(im&&ws._asgNotch&&ws._asgNotch.setAlpha)ws._asgNotch.setAlpha(0); } };
  one(X.pierStart,X.pierCells,X.pierDir1||X.pierDir,true);
  if(X.pier2)one(X.pier2.s,X.pier2.c,X.pier2.d,false);
  (X.fingerSet||[]).forEach(function(f){ if(!f.c||!f.c.length||!Z.has('hb3_jetty'))return; var n=f.n, b=f.c[0], base=[b[0]-n[0]*1.6,b[1]-n[1]*1.6], JL=ZR167.JET_W*180/78;
    var L=0; f.c.forEach(function(c){ var k=(c[0]-base[0])*n[0]+(c[1]-base[1])*n[1]; if(k>L)L=k; }); var e=L+0.6;
    [0.7,Math.max(0.7,e-JL)].forEach(function(k){ var p=px(base[0]+n[0]*k,base[1]+n[1]*k); add(ZR167.lay(ws,'hb3_jetty',p[0],p[1],n[0],n[1],TL*JL,D.finger)); }); });
};

// ── 2 · the harbour sites' long docks ─────────────────────────────────────────────────────────────────────────────────────────
ZR167.PIER_W=3.0; ZR167.JET_W=1.5;      /* the painted pier's width in tiles (its posts reach a little beyond the boards), and a finger jetty's */
// the cells under the painted pier: their ground stays water (05d), so only the painting shows
ZR167.cellSet=function(X){ var o={}, put=function(L){ (L||[]).forEach(function(c){ o[c[0]+','+c[1]]=1; }); }; put(X.pierCells); (X.fingerSet||[]).forEach(function(f){ put(f.c); }); if(X.pier2)put(X.pier2.c); return o; };
ZR167.LEN=[6.5,8,9.5];      /* tiles out from the plaza's edge, by the dock's stage (jetty · dock · landing) */
ZR167.docks=function(ws){ if(!ZR167.on||!ws||!ws.wd||!ws.tiles||typeof ZH163==='undefined')return; var Z=typeof _scn==='function'?_scn():null; if(!Z||!Z.has('dk3_long'))return;
  var Q=ws._h163; if(!Q||!Q.s)return; var M=ws._r167d||(ws._r167d={}), TL=TILE, ps=ws.playerState;
  (ws.wd.sites||[]).forEach(function(S){ if(S.type!=='harbor')return; var H=Q.s[S.id]; if(!H)return; var st=ZH163.stage(ps,S), cur=M[S.id];
    [H.dock,H.boat].forEach(function(o){ if(o&&o.setVisible&&o.visible)o.setVisible(false); });      /* the old short dock and its boat */
    if(cur&&cur.st===st&&cur.im&&cur.im.scene)return; if(cur&&cur.im){ try{ cur.im.destroy(); }catch(e){} }
    var a=S.angle||0, hx=Math.round(Math.cos(a)), hy=Math.round(Math.sin(a)); if(!hx&&!hy)hy=1; var n=Math.hypot(hx,hy), ux=hx/n, uy=hy/n, cx=S.tx+1, cy=S.ty+1;
    var open=function(k){ var x=Math.round(cx+hx*k), y=Math.round(cy+hy*k), t=ws.tiles[y]&&ws.tiles[y][x]; return ZH163.water(ws,x,y)||t===T.BRIDGE||t===T.BEACH; };
    var want=ZR167.LEN[st]||6.5, run=0; for(var k=3;k<=3+want;k++){ if(!open(k))break; run=k-1.5; } var len=Math.max(3.5,Math.min(want,run));
    var x0=(cx+0.5+ux*2.3)*TL, y0=(cy+0.5+uy*2.3)*TL, im=null, L=TL*(len+0.4), dep=ZR167.DEPTH.dock;
    /* the dock painted facing each way (asked r167) when it is in: no turning, so its posts and lantern stand upright; until then the south dock turned */
    if(!hx&&hy<0&&Z.has('dk3_long_n')){ var it=Z.META.items.dk3_long_n; im=Z.image(ws,'dk3_long_n',x0,y0,L/(it[4]*it[7]),dep,{shadow:false}); if(im)im.setOrigin(0.5,1-(5*(Z.RES||1))/im.height).setPosition(x0,y0); }
    else if(hx&&!hy&&Z.has('dk3_long_side')){ var it2=Z.META.items.dk3_long_side, m2=L/(it2[3]*it2[7]); im=Z.image(ws,'dk3_long_side',x0,y0,m2,dep,{shadow:false});
      if(im){ var z2=Z.size('dk3_long_side',it2[4]*it2[7]*m2), RS=Z.RES||1, lx=(im.width/2-z2.ax*RS)/im.width; im.setOrigin(hx>0?lx:1-lx,0.55).setPosition(x0,y0); if(hx<0)im.setFlipX(true); } }
    if(!im)im=ZR167.lay(ws,'dk3_long',x0,y0,ux,uy,L,dep);
    M[S.id]={st:st,im:im}; });
};

// ── 3 · the crypt: each guardian's own figure, greyed ──────────────────────────────────────────────────────────────────────────
if(typeof ZCRYPT!=='undefined'){
  /* each stage's chamber painting, its eight windows: [x, the window's sill (the figure stands on it), the figure's size]; measured on crypt_room_0…4 */
  ZCRYPT.ALS=[[[45,560,96],[225,395,88],[355,195,74],[520,215,70],[1016,215,70],[1181,195,74],[1311,395,88],[1491,560,96]],
    [[55,615,90],[235,395,90],[370,285,84],[556,230,72],[980,230,72],[1166,285,84],[1301,395,90],[1481,615,90]],
    [[160,610,96],[160,420,92],[330,535,92],[330,345,84],[1206,345,84],[1206,535,92],[1376,420,92],[1376,610,96]],
    [[70,590,96],[60,395,92],[240,440,92],[380,370,84],[1156,370,84],[1296,440,92],[1476,395,92],[1466,590,96]],
    [[90,470,100],[240,400,96],[393,340,90],[550,312,84],[986,312,84],[1143,340,90],[1296,400,96],[1446,470,100]]];
  /* → [x, y (the figure's foot is y+14, as before), size, the spot on the floor in front of it where Tab wakes it] */
  ZCRYPT.als=function(ps){ var L=ZCRYPT.ALS[ZCRYPT.stage(ps)]||ZCRYPT.ALS[4]; return L.map(function(a){ var x=a[0], y=a[1]+60, i;
      for(i=0;i<40&&!ZCRYPT.floor(x,y);i++){ x+=(768-x)*0.08; y+=(600-y)*0.08; } return [a[0],a[1]-14,a[2],[x,y+20]]; }); };
  ZCRYPT.boss=function(sc,o,p,name,u){ var id=(typeof CHAR_BOSS_BY_NAME!=='undefined'&&name)?CHAR_BOSS_BY_NAME[String(name).toUpperCase()]:null, t0=Date.now();
    var alive=function(){ return !!(sc.sys&&sc.sys.settings&&sc.sys.settings.status>=3&&sc.sys.settings.status<8); };      /* paused counts: a dialogue may be up */
    var put=function(key,box){ if(!alive()||!sc.textures.exists(key))return; if(box>70&&o.box)box=o.box; var im=sc.add.image(p[0],p[1]+14,key).setOrigin(0.5,1).setDepth(p[1]+2); im.setScale(box/Math.max(im.width,im.height)).setAlpha(0.95); o.im=im; o.fig=key; };
    var grey=function(src,w,h,f){ var c=document.createElement('canvas'); c.width=w; c.height=h; var g=c.getContext('2d'); g.filter=f||'grayscale(1) brightness(1.02) contrast(1.12)'; g.drawImage(src,0,0); return c; };
    var site=function(){ if(!u)return; var tk='cr166_e_'+o.k; if(sc.textures.exists(tk))return put(tk,64); var img=new Image(); img.onload=function(){ try{ if(!alive())return; if(!sc.textures.exists(tk))sc.textures.addCanvas(tk,grey(img,img.width,img.height)); put(tk,64); }catch(e){} }; img.src=u; };
    if(!id||typeof ZAtlas==='undefined'||!ZAtlas.has(id))return site(); var tk='cr167_b_'+id; if(sc.textures.exists(tk))return put(tk,104);
    var tick=function(){ if(!alive())return; try{ if(ZAtlas.state(id)==='ok'){ var c=document.createElement('canvas'); c.width=c.height=208; var x=c.getContext('2d');
          if(ZAtlas.drawTo(x,id,['idle','still','float','walk','move'],'f',0,4,4,200,200)){ if(!sc.textures.exists(tk))sc.textures.addCanvas(tk,grey(c,208,208)); return put(tk,104); } } }catch(e){}
      if(Date.now()-t0>9000)return site(); setTimeout(tick,250); };
    tick(); };
}

// ── 4 · the Yule Tree at 12 o'clock on the World-Tree rune ─────────────────────────────────────────────────────────────────────
if(typeof ZR166!=='undefined'&&ZR166.SS){ ZR166.SS.wi=['ss_yuletree','rune_n',175];
  var _ss0=ZR166.ssSpot; ZR166.ssSpot=function(ws,where){ if(where!=='rune_n')return _ss0.apply(this,arguments); var C={x:CENTER_X*TILE+TILE/2,y:CENTER_Y*TILE+TILE/2}; return {x:C.x,y:C.y-TILE*ZR167.YULE_R}; };
}
ZR167.YULE_R=6.9;      /* the rune ring is 7.4 tiles out (07l runecircle grow 2.12); the tree's foot stands just inside its top */

ZR167.tick=function(){ try{ var ws=game.scene.getScene('World'); if(!ws||!ws.player||!ws.wd||ws.wd.islKey||!game.scene.isActive('World'))return; ZR167.pier(ws); ZR167.docks(ws); }catch(e){ if(!ZR167._w){ ZR167._w=1; console.warn('ZR167',e); } } };
if(typeof setInterval!=='undefined')setInterval(ZR167.tick,1500);

// ── 5 · loading (Kris ✓ all six round-166 proposals) ───────────────────────────────────────────────────────────────────────────
// l_site: a site's loading screen waits only for the background pages a site uses (not the rooms', the end's, the feast's …), and those
// are moved to the front of the background queue the moment you step in
ZR167.siteP=function(p){ return typeof ZScn!=='undefined'&&ZScn.LATER.test(p)&&!(ZScn.SITEX&&ZScn.SITEX.test(p)); };
if(typeof ZLOADS!=='undefined'){ ZLOADS.wait=function(k,self,f0,args){ try{ if(k&&ZLOADS.KEYS[k]&&typeof ZScn!=='undefined'&&ZScn.LATER&&ZScn._started&&!ZScn.off&&!ZScn.doneLater&&ZScn.inLater){
      ZScn.promote(ZR167.siteP); if(ZScn.inLater(ZR167.siteP))return false; var t0=Date.now(); (function w(){ if(ZScn.inLater(ZR167.siteP)||Date.now()-t0>15000){ f0.apply(self,args); return; } setTimeout(w,100); })(); return true; } }catch(e){} return false; }; }
// l_area: the rooms' pictures come in the background; a room waits for its own (a moment at most, and only in the first seconds of play)
ZR167.NEED={ Building:/^(interior|trophies)-/, GloryRoom:/^(interior|trophies|glory166)-/, CryptRoom:/^interior-/, FeastHall:/^(interior|mhall_|ghearth_|feast)/ };
ZR167.veil=function(on){ var d=document.getElementById('zr167v'); if(!on){ if(d)d.remove(); return; } if(d)return; d=document.createElement('div'); d.id='zr167v';
  d.style.cssText='position:fixed;inset:0;z-index:9000;background:#05080c;display:flex;align-items:center;justify-content:center;color:#bff8ff;font:16px "Segoe UI",sans-serif;letter-spacing:.06em';
  d.innerHTML='<span style="font-size:28px;margin-right:12px;color:#6fe3f5">ᛉ</span> The door opens…'; document.body.appendChild(d); };
(function(){ if(typeof Phaser==='undefined'||!Phaser.Scenes||!Phaser.Scenes.ScenePlugin)return; var SP=Phaser.Scenes.ScenePlugin.prototype, l0=SP.launch;
  SP.launch=function(key,data){ var re=typeof key==='string'&&ZR167.NEED[key], self=this, args=arguments;
    if(re&&typeof ZScn!=='undefined'&&ZScn.inLater&&ZScn._started&&!ZScn.off&&!ZScn.inLater(re)){ ZScn.promote(re); ZR167.veil(true); var t0=Date.now();
      (function w(){ if(ZScn.inLater(re)||Date.now()-t0>8000){ ZR167.veil(false); l0.apply(self,args); return; } setTimeout(w,80); })(); return this; }
    return l0.apply(this,arguments); }; })();
// l_cache: on the hosted game, pictures, sounds' indexes and the world are kept by the browser between visits (dist/play/sw.js, made by
// build.mjs with the assets' version in its name: a new build's pictures replace the old ones; nothing changes for local play)
(function(){ try{ if(typeof navigator==='undefined'||!navigator.serviceWorker||navigator.webdriver||location.protocol!=='https:'||!/^\/play\/?/.test(location.pathname)||/[?&]nocache/.test(location.search))return;
  window.addEventListener('load',function(){ navigator.serviceWorker.register('/play/sw.js',{scope:'/play/'}).catch(function(){}); }); }catch(e){} })();

// ── 6 · the ? rune-stone: its painting (in since round 166's paintings came) and the glowing one while there is something unread ──────
(function(){ if(typeof document==='undefined'||typeof ZHELP==='undefined')return;
  var paint=function(){ try{ var b=document.getElementById('zhelp-btn'); if(!b||typeof ZHUD==='undefined'||!ZHUD.pic)return; var n=ZHELP.unread&&ZHELP.unread(), id=n&&ZHUD.pic('ui_help_q_lit')?'ui_help_q_lit':'ui_help_q', u=ZHUD.pic(id); if(!u||b._z167===id)return;
      b._z167=id; b.classList.add('zh166p'); b.style.setProperty('background-image','url("'+u+'")','important'); }catch(e){} };      /* the class's background shorthand (!important) had blanked the plain inline picture */
  var b0=ZHELP.badge; ZHELP.badge=function(){ var r=b0.apply(this,arguments); paint(); return r; }; if(typeof setInterval!=='undefined')setInterval(paint,3000); })();

// ── 7 · the Tome: the crypt's entry names the guardians standing in its windows ─────────────────────────────────────────────────────
(function(){ if(typeof Tome==='undefined'||!Tome.entry)return; var e0=Tome.entry;
  Tome.entry=function(cat,id){ var r=e0.apply(this,arguments); try{ if(cat==='place'&&id==='pl_crypt'&&r&&typeof r==='object'){ var ps=(Tome.ps&&Tome.ps())||{}, B=ps.bossSites||{}, ks=Object.keys(B);
        r=Object.assign({},r); r.lines=(r.lines||[]).concat([['In its windows',ks.length?ks.length+' of 8 guardians, grayed to stone: '+ks.map(function(k){ return String(B[k]).split(',')[0]; }).join(', '):'none yet — each guardian you beat takes a window']]); } }catch(e){} return r; }; })();

// ── 8 · round 168 (Kris: "let's make sure that only the main dungeon is required to get the mount for the area") ────────────────────
// The mount was already the boss dungeon's own prize (BOSS_REWARDS s{r}_dungeon, no other gate: ZS147 opens the dungeon, the sigil
// gate is the tower's only). Two places still said otherwise or said nothing:
//  · the first-site lesson still told the old rule ("the boss tower and boss dungeon stay sealed until its three treasure sites are
//    cleared") — now the sigil rule, and that the dungeon is open from the start and gives the mount;
//  · the Saga's quarter-1 step did not name the mount — now it does ("… — it wins the alligator, for Fernheim's water").
(function(){ if(typeof ZLES==='undefined'||!ZLES.L)return; ZLES.L.forEach(function(l){ if(l[0]==='sites'){ l[1]='Adventure sites, the sigil stone and the mount';
    l[5]='Each realm\'s boss dungeon is open from the start, and beating its guardian wins the realm\'s mount at once — nothing else needed. Its tower stays shut until you hold the four quarters of the realm\'s sigil stone: the dungeon, a mage tower, one side site and the familiar isle. Your journal lists them.'; } }); })();
(function(){ if(typeof ZSIG==='undefined'||typeof ZJOUR==='undefined'||!ZJOUR.steps)return; var s0=ZJOUR.steps;
  ZJOUR.steps=function(ws){ var L=s0.apply(this,arguments); try{ L.forEach(function(s){ var m=/^sig(\d)_1$/.exec(s.id||''); if(!m||/wins the/.test(s.t))return; var r=+m[1], rw=typeof BOSS_REWARDS!=='undefined'&&BOSS_REWARDS['s'+r+'_dungeon'], mt=rw&&rw.mount&&typeof MOUNTS!=='undefined'&&MOUNTS[rw.mount];
      var nx=['','Fernheim\'s water and marsh','Cragland\'s boulders','Cinderheim\'s lava crust','every realm\'s ground'][r]; if(mt)s.t+=' — it wins the '+mt.n.toLowerCase()+', for '+nx; }); }catch(e){} return L; }; })();

// ── 9 · round 168 (Kris: "i thought we got rid of the forges needing the previous forge"): we did, in round 149 (ZF149.nokey) — each forge
// opens as soon as it has risen, in any order. The forges lesson still said "four in all, each opening the next"; now it says so.
(function(){ if(typeof ZLES==='undefined'||!ZLES.L)return; ZLES.L.forEach(function(l){ if(l[0]==='forges')l[5]='A realm\'s forge rises off its coast once its tower and dungeon bosses fall — four in all, open in any order. Heat climbs as you go down — cool it at the troughs. At each forge\'s hearth, the realm\'s lattice in its tray becomes its Heartglass, and its forge-master\'s chest holds the forge\'s key: the gate of Muspelheim wants all four.'; }); })();
// the Sovereign staff has two roads (Kris asked where else it comes from): the journal's step and the great-hearth lesson named only the apothecary's
(function(){ if(typeof ZLES!=='undefined'&&ZLES.L)ZLES.L.forEach(function(l){ if(l[0]==='hearth')l[5]='At Muspelheim\'s great hearth you will need the Sovereign staff and all four Heartglasses — together they make the Lodestar. The staff is yours when all sixteen mage-tower masters are beaten; or, once the forges rise, the apothecary works an Arcane staff up into one (6,000 gold, two rubies, two sapphires, two emeralds and a skystone).'; });
  if(typeof ZJOUR==='undefined'||!ZJOUR.steps)return; var s0=ZJOUR.steps; ZJOUR.steps=function(ws){ var L=s0.apply(this,arguments); try{ L.forEach(function(s){ if(s.id==='sov')s.t='The Sovereign staff: beat all sixteen mage towers — or the apothecary works an Arcane staff up into one once the forges rise (6,000 gold and gems)'; }); }catch(e){} return L; }; })();

// ── 10 · round 169 (Kris, the end over Mirror Lake: "i like the idea of the world tree being below the water, let's keep this, but make it more
// subtle and seeming below the water … an old piece of asgard … if this is the planned tops of the buildings … they need to seem more like
// they are below the water"):
//  · the World-Tree tattoo where it crosses water is laid UNDER the water: its light there is cut to about a third and washed with the lake's
//    blue (on land it stays as it is — the paths of grass and stone after the end);
//  · Asgard's sunken spires (16t ZAFTER.spires — the planned tops of the citadel's crown and four wall towers) sit lower in the water,
//    paler, tinted by the lake and half see-through, with the water's band over their foot — drowned, not standing on the lake.
ZR167.UNDER={ keep:0.32, tint:'rgba(20,70,110,0.55)' };
(function(){ if(typeof ZSL==='undefined'||!ZSL.paint)return; var p0=ZSL.paint;
  ZSL.paint=function(ctx,D,V,o){ var r=p0.apply(this,arguments); try{ var ws=game.scene.getScene('World'); if(!ws||!ws.tiles||!V||!(V.k>0))return r; var k=V.k, N=WCH, wt={}; [T.DEEP_WATER,T.SHALLOW_WATER,T.OCEAN].forEach(function(t){ if(t!==undefined)wt[t]=1; });
      var any=false; for(var j=0;j<N&&!any;j++)for(var i=0;i<N;i++){ var row=ws.tiles[V.y0+j]; if(row&&wt[row[V.x0+i]]){ any=true; break; } } if(!any)return r;
      ctx.save(); for(var y=0;y<N;y++){ var row2=ws.tiles[V.y0+y]; if(!row2)continue; for(var x=0;x<N;x++){ if(!wt[row2[V.x0+x]])continue;
          ctx.globalCompositeOperation='destination-out'; ctx.fillStyle='rgba(0,0,0,'+(1-ZR167.UNDER.keep)+')'; ctx.fillRect(x*k,y*k,k,k);
          ctx.globalCompositeOperation='source-atop'; ctx.fillStyle=ZR167.UNDER.tint; ctx.fillRect(x*k,y*k,k,k); } } ctx.restore(); }catch(e){} return r; }; })();
(function(){ if(typeof ZAFTER==='undefined'||!ZAFTER.spires)return; var s0=ZAFTER.spires;
  ZAFTER.spires=function(ws){ var r=s0.apply(this,arguments); try{ (ws._zaSp||[]).forEach(function(o){ if(!o||!o.scene)return;
        if(o.type==='Image'&&o.setCrop&&o.texture&&o.texture.key!=='__WHITE'){ var f=0.3, H=o.height; o.setCrop(0,0,o.width,H*f); o.y=o.y+o.displayHeight*0.12; o.setTint(0x7fa6bf); o.setAlpha(0.55); }
        else if(o.type==='Graphics'){ o.setAlpha(0.45); }
        else if(o.type==='Ellipse'){ o.setFillStyle(0x0d3a52,0.55); o.setScale(1.25,1.4); } }); }catch(e){} return r; }; })();

// ── 11 · round 169 (Kris: "you should also be able to click on 'next tip' while loading to see another tip"): every loading screen's tip line
// gets a "Next tip ›" button; it shows another tip at once (and the screen's own 7-second turn carries on from there).
// Jan 1 (Kris: "remove the 'next tip' button from the loading screen"): taken away again; the tips turn on their own every 7 seconds.
(function(){ if(typeof document==='undefined'||true)return; var st=document.createElement('style');
  st.textContent='.zl-tip{pointer-events:auto}.zl-next{margin-left:10px;background:rgba(20,30,48,.85);border:1px solid #6fe3f5;color:#dffaff;border-radius:7px;padding:2px 10px;font:12px "Segoe UI",sans-serif;cursor:pointer;vertical-align:1px}.zl-next:hover{background:#1d3550}';
  document.head.appendChild(st);
  var next=function(){ try{ if(typeof ZR166!=='undefined'&&ZR166.one&&ZR166.one.tip)return ZR166.one.tip(); return typeof ZLOADS!=='undefined'&&ZLOADS.tip?ZLOADS.tip():null; }catch(e){ return null; } };
  var dress=function(){ var L=document.querySelectorAll('.zl-tip'); for(var i=0;i<L.length;i++){ var el=L[i]; if(el.querySelector('.zl-next'))continue;
      var sp=el.querySelector('span'); if(!sp){ sp=document.createElement('span'); var n=el.firstChild; var move=[]; while(n){ if(!(n.nodeType===1&&n.tagName==='B'))move.push(n); n=n.nextSibling; } move.forEach(function(m){ sp.appendChild(m); }); el.appendChild(sp); }
      var b=document.createElement('button'); b.type='button'; b.className='zl-next'; b.textContent='Next tip ›'; b.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); var s=this.parentNode.querySelector('span'), t=next(); if(s&&t)s.textContent=' '+t; }); el.appendChild(b); } };
  setInterval(dress,400); })();

// ── 12 · round 169 (Kris: "there shouldn't be other structures on top of passageways between realms"): no camp (or anything that asks
// _nearSafeSpot) is set within 9 tiles of a border crossing — the bridges, lifts and passes stay clear. (A camp that stood on one moves
// elsewhere; the rest keep their places.)
(function(){ if(typeof WorldScene==='undefined')return; var P=WorldScene.prototype, n0=P._nearSafeSpot; if(!n0)return;
  P._nearSafeSpot=function(tx,ty,r){ if(n0.apply(this,arguments))return true; var G=(this.wd&&this.wd.gates)||[];
    for(var i=0;i<G.length;i++){ var g=G[i]; if(Math.hypot(tx-g.x,ty-g.y)<(g.dir==='v'?9:9)+((g.cells&&g.cells.length)?Math.min(14,g.cells.length/10):6))return true; } return false; }; })();

// ── 13 · round 169 (Kris: "the effect i'm seeing also could be from the aurora reflecting on the water … this is weird, and not adding value.
// let's remove the aurora reflecting feature"): the aurora is no longer drawn in the water (round 159's ZAW159) — and there is none in the sky
// either since round 159, so night skies are plain.
if(typeof ZAW159!=='undefined')ZAW159.on=false;
if(typeof ZQF157!=='undefined'&&ZQF157.part)ZQF157.part.aurora=false;

// ── 14 · the loading tips brought up to date (found while adding "Next tip"): the old seal rule, and three more things worth knowing
if(typeof ZLOADS!=='undefined'&&ZLOADS.TIPS){ ZLOADS.TIPS=ZLOADS.TIPS.map(function(t){ return /Treasure sites unseal/.test(t)?'Each realm\'s boss dungeon is open from the start and wins its mount. Its tower wants the four quarters of the sigil stone — your journal lists them.':t; });
  ZLOADS.TIPS.push('The forges rise one by one as each realm\'s tower and dungeon fall — go in any order. Muspelheim\'s gate wants all four forge keys.',
    'The Sovereign staff: beat all sixteen mage-tower masters — or have the apothecary work an Arcane staff up into one once the forges rise.',
    'Gems come from chests and camps (each realm its own), a guardian\'s first defeat, elites and Alphas — and the jeweler, for gold and Dungeon Coins.'); }
