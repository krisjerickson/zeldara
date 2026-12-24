// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzp-r150.js — round 150: Kris's round-149 picks and the quick fixes of this round.
// ║  · The map stamps (Kris: "the new stamps don't seem to match between what stamp you select and how it looks on the map"): the bar showed the
// ║    painted stamp, the map drew the emoji. The map now draws the same painted stamp (stamp_<kind>), the emoji only if it is not painted.
// ║  · The title's picture-alone hold: 1.0 s (Kris: "lets make it for only 1.0 seconds").
// ║  · The side gauges scale down on a smaller screen so they never run over the inventory (Kris's screenshot).
// ║  · When a forge rises (Kris: "we need to have at-least the tower and the dungeon cleared and 1 island explored before the forge rises";
// ║    ✓ B): the realm's tower and dungeon done AND one of its islands explored (its familiar isle or a castle isle) — or, as a safety net, once
// ║    the next realm's builder is freed (its tower), so no forge is left behind for long.
// ║  · The forges' strength (Kris ✓ "0.7, 0.8, 0.9 and 1 per increasing realm"; and "if you try to tackle a mini-volcano while still in the
// ║    grasslands, you should not be able to complete it, it should be too difficult, for both monsters and the boss"): a forge's master is
// ║    0.7 / 0.8 / 0.9 / 1 of its full (Cinderheim) strength by the realm it rose in, and its foes stand at Cinderheim's level scaled the same.
// ║  · 2.5D for the floor pieces too (Kris ✓): mosaics, star-map floors, rune circles, stage floors, pools and daises lie in the same view as
// ║    the rugs.
// ═══════════════════════════════════════════════════════════════════════
// ── the stamps ──
(function(){ if(typeof ZSTAMP==='undefined')return; var IM={}; var pic=function(k){ if(IM[k]!==undefined)return IM[k]; var u=typeof Z2!=='undefined'&&Z2.pic?Z2.pic('stamp_'+k):null; if(!u){ IM[k]=null; return null; } var im=new Image(); im.src=u; IM[k]=im; return im; };
  ZSTAMP.draw=function(ctx,v,cw,ws){ var S=ws.playerState&&ws.playerState.stamps; if(!S||!S.length)return; var sc=cw/v.w, R=Math.max(11,Math.min(20,cw/70)); ctx.save(); ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.font=Math.round(R*1.3)+'px "Segoe UI Emoji",sans-serif';
    S.forEach(function(s){ if(s.x<v.x||s.y<v.y||s.x>v.x+v.w||s.y>v.y+v.h)return; var k=ZSTAMP.of(s.k); if(!k)return; var x=(s.x-v.x)*sc, y=(s.y-v.y)*sc, im=pic(s.k);
      ctx.fillStyle='rgba(20,14,6,.55)'; ctx.beginPath(); ctx.arc(x,y,R,0,Math.PI*2); ctx.fill();
      if(im&&im.complete&&im.naturalWidth){ var w=R*2.1, h=w*im.naturalHeight/im.naturalWidth; if(h>R*2.1){ h=R*2.1; w=h*im.naturalWidth/im.naturalHeight; } ctx.drawImage(im,x-w/2,y-h/2,w,h); }
      else { if(im&&!im._zr){ im._zr=1; im.onload=function(){ try{ renderMinimap(ws.wd,ws.player,ws.playerState.unlockedSections,ws.playerState.exploredGrid,ws._expVer||0,ws.playerState.activeQuest,true); }catch(e){} }; } ctx.fillStyle='#fff'; ctx.fillText(k[1],x,y+1); } });
    ctx.restore(); }; })();
// ── the title hold ──
if(typeof ZTP149!=='undefined')ZTP149.HOLD=1.0;
// ── the gauges on a smaller screen ──
// When the screen leaves room left of the inventory, the gauges shrink to fit it (down to 0.6); when it does not (a narrow screen, where the
// inventory fills the width), the gauges go down to 0.55 and the inventory steps aside to the right by their width, so they never overlap.
var ZG150={ MIN:0.6, DOCK:0.55, GAP:14 };
(function(){ if(typeof ZVIT==='undefined'||!ZVIT.tick)return; var t0=ZVIT.tick; ZVIT.tick=function(){ var r=t0.apply(ZVIT,arguments); try{ var v=document.getElementById('zvs'), box=document.querySelector('#modal-inventory .modal'); if(!v)return r;
      if(!box||v.style.display==='none'||!box.offsetParent){ if(box){ box.style.removeProperty('margin-left'); box.style.removeProperty('max-width'); } return r; }
      v.style.transform=''; v.style.transformOrigin='top left'; var vr=v.getBoundingClientRect(); if(!vr.width)return r;
      box.style.removeProperty('margin-left'); box.style.removeProperty('max-width'); var br=box.getBoundingClientRect(), room=br.left-ZG150.GAP, W0=vr.width;
      if(room>=W0){ return r; }
      if(room-4>=W0*ZG150.MIN){ var k=(room-4)/W0; v.style.transform='scale('+k.toFixed(3)+')'; v.style.left='4px'; return r; }
      var k2=ZG150.DOCK, need=Math.ceil(W0*k2)+ZG150.GAP+6; v.style.transform='scale('+k2+')'; v.style.left='4px'; v.style.top=Math.round(br.top)+'px';
      box.style.setProperty('margin-left',need+'px','important'); box.style.setProperty('max-width','calc(100vw - '+(need+6)+'px)','important'); }catch(e){} return r; }; })();
// ── when a forge rises ──
var ZR150={ on:true,
  isle:function(ps,q){ var I=(ps.completedIslands||[]).map(Number); if(I.indexOf(q)>=0)return true; var C=ps.castlesDone||[]; if(typeof CASTLE_ISLANDS!=='undefined'&&C.some(function(k){ var c=CASTLE_ISLANDS[k]||CASTLE_ISLANDS[String(k).replace(/^castle_/,'')]; return c&&c.sec===q; }))return true;
    return Object.keys(ps.islFog||{}).some(function(k){ return +String(k).charAt(0)===q; }); },      /* an island you have set foot on (its fog record is keyed by its realm first) */
  risen:function(ps,q){ var C=(ps&&ps.completedQuests)||[]; if(C.indexOf('s'+q+'_tower')>=0&&C.indexOf('s'+q+'_dungeon')>=0&&ZR150.isle(ps,q))return true; return q<4&&C.indexOf('s'+(q+1)+'_tower')>=0; } };
(function(){ if(typeof ZFR146==='undefined')return; var r0=ZFR146.risen; ZFR146.risen=function(ps,id){ if(!ZR150.on||id==='volcano_main'||!ZFR146.on)return r0.apply(this,arguments); var q=ZFR146.Q[id]; if(!q)return false; return ZR150.risen(ps,q); };
  ZFR146.K=[1,0.7,0.8,0.9,1];      /* the master's share of full strength by the realm the forge rose in (Kris ✓) */ })();
// the forge's own foes: at Cinderheim's level, scaled like the master (so a Gildenmark hero cannot clear an early forge)
setTimeout(function(){ if(typeof DungeonScene==='undefined'||typeof ZFORGE==='undefined'||typeof ZFR146==='undefined')return; var P=DungeonScene.prototype, s0=P._spawnMonsters;
  P._spawnMonsters=function(){ var r=s0.apply(this,arguments); try{ var F=ZFORGE.of(this); if(!F||!ZR150.on)return r; var k=ZFR146.K[F.q]||1, ref=null; try{ ref=MX.stats(MON_BY_ID[ZFORGE.MONS.ash[0]]||MON_ROSTER.find(function(R){ return R.q===4; }),4); }catch(e){}
      (this.monsters||[]).forEach(function(m){ if(m.isBoss||m._r150)return; m._r150=1; var lv=ref?ref.lv:24, hp0=m.maxHp||1, want=ref?Math.max(hp0,Math.round(ref.hp*k)):hp0; m.maxHp=want; m.hp=want; if(m._hp!==undefined)m._hp=want;
        if(m.def&&ref){ m.def=Object.assign({},m.def,{atk:Math.max(m.def.atk||1,Math.round(ref.atk*k)),def:Math.max(m.def.def||0,Math.round((ref.def||0)*k)),hp:want}); if(m.monAtk)m.monAtk=Math.max(m.monAtk,Math.round(ref.atk*k)); } m.level=Math.max(m.level||1,Math.round(lv*k)); }); }catch(e){ console.warn('r150 forge foes',e); } return r; }; },0);
// ── 2.5D for the floor pieces ──
if(typeof ZPERSP!=='undefined')ZPERSP.RX=/(^|_)(rug|runner|carpet|mosaic|starmap|rune_circle|stage|dais|pool)(_|$)/;
// ── the feast hall (Kris on take 6) ──
// · "the black square that odin and freya are mounted on": it was the soft ground shadow every painted prop gets, laid under the floating orbs and
//   cut flat by the edge of its picture. The orbs float: no shadow.
// · "zola is too close to the entrance door": the two of you start inside the hall, past the gate posts, the twin a step to the side.
var ZFH150={ on:true, V:0.70, DX:22 };
(function(){ if(typeof FeastHallScene==='undefined')return; var P=FeastHallScene.prototype, o0=P._orbs, c0=P.create;
  P._orbs=function(id){ if(!ZFH150.on||typeof ZScn==='undefined')return o0.apply(this,arguments); var i0=ZScn.image; ZScn.image=function(sc,k,x,f,m,d,o){ return i0.call(this,sc,k,x,f,m,d,Object.assign({shadow:false},o||{})); };
    try{ return o0.apply(this,arguments); } finally{ ZScn.image=i0; } };
  P.create=function(){ var r=c0.apply(this,arguments); try{ if(!ZFH150.on||!this.bCont)return r; var W=ZFEAST.W, H=ZFEAST.H, x=W/2+ZFH150.DX, y=H*ZFH150.V; this.bx=x; this.by=y; this.bCont.setPosition(x,y).setDepth(y);
      var T=this._twin; if(T&&T.im){ T.x=x-46; T.y=y+4; T.im.setPosition(T.x,T.y+12).setDepth(T.y+12); } try{ this.cameras.main.centerOn(x,y); }catch(e){} }catch(e){ console.warn('fh150',e); } return r; }; })();
// the Tome says the new rule
if(typeof Tome!=='undefined'&&Tome.entry){ var _r150te=Tome.entry; Tome.entry=function(cat,id){ var E=_r150te.apply(this,arguments); try{ if(E&&E.lines&&cat==='place'&&ZR150.on&&typeof ZFR146!=='undefined'&&ZFR146.Q[id]&&id!=='volcano_main'){ var q=ZFR146.Q[id], nm=WM_REGION_NAMES[q], nx=WM_REGION_NAMES[q+1];
      E.lines=E.lines.filter(function(l){ return l[0]!=='Rises'; }); E.lines.push(['Rises','When the '+nm+'\'s boss tower and dungeon are both done and you have set foot on one of its islands'+(q<4&&nx?' — or at the latest once the '+nx+'\'s tower falls':'')+'.']);
      E.lines.push(['Strength','Its master stands at '+Math.round((ZFR146.K[q]||1)*100)+' % of Cinderheim\'s strength, its foes at Cinderheim\'s level scaled the same — too hard while you are still in the '+(WM_REGION_NAMES[1]||'first realm')+'.']); } }catch(e){} return E; }; }
// ── the monsters' bodies (Kris: "monster movement boxes a bit larger" so you cannot walk through; "a separate, smaller box that the hero
// can't roll through") ──
// · Walking: each monster's oval at its feet is about a quarter wider and deeper than before (0.75 → 0.95 of its radius across, 0.42 → 0.52
//   deep; a boss's 0.55 → 0.68 of its body box).
// · Rolling: a roll still slips past the edge of a monster, but its hard core — the middle 45 % of that oval — stops the roll where it is
//   (you tumble into it and stop, still with the roll's moment of safety). A roll that starts inside a core is never trapped.
(function(){ if(typeof ZMB==='undefined')return; ZMB.K=0.95; ZMB.KY=0.52; ZMB.BOSS=0.68; ZMB.CORE=0.45; ZMB.rollOn=true;
  ZMB.coreDepth=function(sc,x,y){ var L=ZMB.list(sc), best=9; for(var i=0;i<L.length;i++){ var m=L[i]; if(!m||Math.abs(m.x-x)>200||Math.abs(m.y-y)>200||!ZMB.solid(m))continue; var b=ZMB.box(m), k=ZMB.CORE; var d=Math.hypot((x-b.x)/(b.rx*k),(y-b.y)/(b.ry*k)); if(d<best)best=d; } return best; };
  ZMB.rollStop=function(sc,x,y,from){ if(!ZMB.on||!ZMB.rollOn)return false; var dn=ZMB.coreDepth(sc,x,y); if(dn>=1)return false; return !from||dn<ZMB.coreDepth(sc,from[0],from[1])-1e-6; }; })();
// ── the puzzle pieces, painted (Kris: "we need to make painted images for all of our new puzzle things, like these lightning runes") ──
// Asked for this round (sprites r150): each trap's floor tile in three states (quiet / about to fire / firing) — pz_trap_<kind>_0/1/2 —, the
// pressure plate (up, pressed), the step tile (dark, lit), the portcullis (down) and the stair's seal. Each is used the moment it is painted;
// until then the drawn ones stay.
var ZPZ150={ on:true,
  has:function(id){ return typeof _zsKnown==='function'&&_zsKnown(id)&&typeof ZScn!=='undefined'&&ZScn.has&&ZScn.has(id); },
  flat:function(sc,id,x,y,w,h,dep){ var t=ZScn.texture(sc,id,0,{shadow:false}); if(!t)return null; var im=sc.add.image(x,y,t.key).setOrigin(0.5,0.5).setDepth(dep===undefined?-5.4:dep); im.setDisplaySize(w,h||w); im._bsx=im.scaleX; im._bsy=im.scaleY; var ss=im.setScale; im.setScale=function(a,b){ return ss.call(this,a*this._bsx,(b===undefined?a:b)*this._bsy); }; return im; },      /* setScale stays relative to the tile's size (the singing steps swell to 1.15 and back) */
  w:function(id){ var it=typeof ZScn!=='undefined'&&ZScn.META&&ZScn.META.items[id]; return it?it[3]:64; },
  trapReady:function(kind){ return ZPZ150.has('pz_trap_'+kind+'_0')&&ZPZ150.has('pz_trap_'+kind+'_1')&&ZPZ150.has('pz_trap_'+kind+'_2'); } };
(function(){ if(typeof ZS147G==='undefined')return; var i0=ZS147G.img, t0=ZS147G.tick, m0=ZS147G.mount;
  // plates, steps and the portcullis
  ZS147G.img=function(sc,o,on){ if(!ZPZ150.on)return i0.apply(this,arguments); var T=ZS147G.T();
    try{ if(o.t==='plate'){ var id=on?'pz_plate_on':'pz_plate'; if(ZPZ150.has(id))return ZPZ150.flat(sc,id,o.x*T+T/2,o.y*T+T/2,T*1.05,T*1.05,-5.5); }
      if(o.t==='step'){ var id2=on?'pz_step_on':'pz_step'; if(ZPZ150.has(id2)){ var im=ZPZ150.flat(sc,id2,o.x*T+T/2,o.y*T+T/2,T*1.05,T*1.05,-5.5); if(im&&!on){ var mk=sc.add.graphics().setDepth(-5.45); mk.fillStyle(0xffffff,0.9); for(var k=0;k<=o.i;k++)mk.fillCircle(o.x*T+T/2-6+k*6,o.y*T+T/2,2.4); var d0=im.destroy.bind(im); im.destroy=function(){ try{ mk.destroy(); }catch(e){} d0(); }; } return im; } }
      if(o.t==='gate'&&!on&&ZPZ150.has('pz_portcullis')){ var C=sc.add.container(0,0); o.cells.forEach(function(c){ var t=ZScn.texture(sc,'pz_portcullis',0,{shadow:false}); if(!t)return; var im2=sc.add.image(c[0]*T+T/2,c[1]*T+T,t.key).setOrigin(0.5,1); im2.setDisplaySize(T*1.02,T*1.5); C.add(im2); });
        var ys=o.cells.map(function(c){ return c[1]; }); C.setDepth(sc._ld?sc._ld((Math.max.apply(null,ys)+1)*T):5); return C; } }catch(e){ console.warn('pz150 img',e); }
    return i0.apply(this,arguments); };
  // the traps: a painted tile on every cell of the run, its state from the trap's own beat; the drawn marks only for kinds not painted
  ZS147G.tick=function(sc,dt){ var r=t0.apply(this,arguments); try{ var p=ZS147G.pz(sc); if(!ZPZ150.on||!p||!p.traps||!sc._pzTrapG)return r; var st=ZS147G.st(sc), T=ZS147G.T(), any=false, all=true;
      sc._pz150=sc._pz150||{}; p.traps.forEach(function(Tr,ti){ if(!ZPZ150.trapReady(Tr.kind)){ all=false; return; } any=true; var L=sc._pz150[ti];
        if(!L){ L=sc._pz150[ti]=Tr.cells.map(function(c){ return ZPZ150.flat(sc,'pz_trap_'+Tr.kind+'_0',c[0]*T+T/2,c[1]*T+T/2,T*1.04,T*1.04,-5.4); }); L.s=0; L.k=T*1.04/Math.max(1,ZPZ150.w('pz_trap_'+Tr.kind+'_0')); }
        var off=!!st.trapOff[ti], ph=((sc._pzT+ti*0.9)%ZS147G.PERIOD)/ZS147G.PERIOD, s=off?0:ph>0.62&&ph<0.9?2:ph>0.42?1:0;
        if(L.s!==s||L.off!==off){ L.s=s; L.off=off; var id='pz_trap_'+Tr.kind+'_'+s, t=ZScn.texture(sc,id,0,{shadow:false}), it=ZScn.META.items[id]; L.forEach(function(im){ if(!im||!t||!it)return; im.setTexture(t.key).setDisplaySize(it[3]*L.k,it[4]*L.k).setAlpha(off?0.45:1); }); } });      /* each state at the same scale as the quiet tile (a firing tile reaches past its frame) */
      if(any&&all)sc._pzTrapG.clear(); }catch(e){} return r; };
  // the stair's seal, painted
  ZS147G.mount=function(sc){ var r=m0.apply(this,arguments); try{ if(ZPZ150.on&&sc._pzSeal&&ZPZ150.has('pz_seal')&&sc.stairsDownTile){ var T=ZS147G.T(), S=sc.stairsDownTile, im=ZPZ150.flat(sc,'pz_seal',S.x*T+T/2,S.y*T+T/2,T*2.2,T*2.2,-4.5); if(im){ sc._pzSeal.setVisible(false); var g0=sc._pzSeal, d0=g0.destroy.bind(g0); g0.destroy=function(){ try{ im.destroy(); }catch(e){} d0(); }; sc.tweens.add({targets:im,alpha:0.7,duration:1100,yoyo:true,repeat:-1}); } } }catch(e){} return r; }; })();
// ── the title in layers (Kris ✓ the base, the animals, the sails, the floes, the falls, the aurora and the new life; painted as r150) ──
// One still base painting (tl_base: the picked title without the animals and the sails) and, laid exactly where they belong (ZTL150_BOX, in
// the painting's own pixels), only the living things: the hare, the fox and the owl (an idle loop; now and then their movement), the sails
// turning once in 12 s, the falls (6-frame strips), the aurora and its reflection (4 frames, each faded into the next over 3 s), the birds
// crossing, a fish leaping, a deer stepping out. Each piece joins only when all its frames are painted; until the base is in, the still
// picked painting shows (the animals are in it). Nothing else moves, so nothing shimmers. The floes wait for their places to be measured
// on the painted pieces. Switch: ZTL150.on.
var ZTL150={ on:true, base:null, _b:0, t0:null, TREE:[770,372,215,170], LIFE:{birds:'tl_birds2_',fish:'tl_fish2_'},      /* the World Tree's crown and isle (painting px: centre, radii); the birds and fish wait for a clean sheet */
  has:function(id){ return typeof ZScn!=='undefined'&&ZScn.has&&ZScn.has(id); },
  all:function(pre,n){ for(var i=1;i<=n;i++)if(!ZTL150.has(pre+i))return false; return true; },
  load:function(){ if(ZTL150._b)return; var u=typeof ZCUT!=='undefined'&&ZCUT.painted&&ZCUT.painted('tl_base'); if(!u)return; ZTL150._b=1; var im=new Image(); im.onload=function(){ ZTL150.base=im; }; im.src=u; },
  ready:function(){ if(!ZTL150.on||typeof ZTL150_BOX==='undefined')return false; ZTL150.load(); return !!ZTL150.base; },
  // a piece in its box: x, y, w, h in the painting; (ox, oy) and s place the painting on the screen
  put:function(c,id,b,P,a){ if(!ZTL150.has(id))return; c.save(); if(a!==undefined)c.globalAlpha=a; ZScn.draw(c,id,P.dx+(b[0]+b[2]/2)*P.s,P.dy+(b[1]+b[3])*P.s,b[3]*P.s); c.restore(); },
  draw:function(c,W,H){ var im=ZTL150.base, IW=1536, IH=1024, s=Math.max(W/IW,H/IH), P={s:s,dx:(W-IW*s)/2,dy:(H-IH*s)*(window.ZTDY!==undefined?window.ZTDY:0.25)}, B=ZTL150_BOX, t=performance.now()/1000; if(ZTL150.t0===null)ZTL150.t0=t; t-=ZTL150.t0;
    c.drawImage(im,P.dx,P.dy,IW*s,IH*s);
    // the aurora and its reflection: four frames, each faded into the next
    [['tl_aurora_',B.aurora],['tl_aurora_r',B.aurora_r]].forEach(function(A){ if(!ZTL150.all(A[0],4))return; var u=t/3, i=Math.floor(u)%4, f=u-Math.floor(u);
      c.save(); if(A[0]==='tl_aurora_r'){ var T=ZTL150.TREE; c.beginPath(); c.rect(0,0,W,H); c.ellipse(P.dx+T[0]*s,P.dy+T[1]*s,T[2]*s,T[3]*s,0,0,Math.PI*2); c.clip('evenodd'); }      /* the reflection lies on the water, never over the World Tree */
      ZTL150.put(c,A[0]+(i+1),A[1],P,0.85); ZTL150.put(c,A[0]+((i+1)%4+1),A[1],P,0.85*f); c.restore(); });
    // the falls: 6-frame strips at about 8 a second, each out of step
    ['fall_1','fall_2','fall_3','fall_4','fall_5','fall_6','fall_7','lava'].forEach(function(k,j){ if(!ZTL150.all('tl_'+k+'_',6))return; ZTL150.put(c,'tl_'+k+'_'+(Math.floor(t*8+j*2)%6+1),B[k],P); });
    // the sails, turning about the hub
    if(ZTL150.has('tl_mill_sails')){ var m=B.mill, cx=P.dx+(m[0]+m[2]/2)*s, cy=P.dy+(m[1]+m[3]/2)*s; c.save(); c.translate(cx,cy); c.rotate(t/12*Math.PI*2); ZScn.draw(c,'tl_mill_sails',0,m[3]*s/2,m[3]*s); c.restore(); }
    // the animals: an idle loop at 4 a second; every 9–15 s their movement once (6 frames at 8 a second)
    ['hare','fox','owl'].forEach(function(k,j){ if(!ZTL150.all('tl_'+k+'_i',4))return; var per=9+j*3, ph=t%per, b=B[k], act=ZTL150.all('tl_'+k+'_a',6)&&ph>per-0.75;
      if(act){ var f=Math.min(5,Math.floor((ph-(per-0.75))*8)); var bw=k==='owl'?[b[0]-b[2]/2,b[1],b[2]*2,b[3]]:b; ZTL150.put(c,'tl_'+k+'_a'+(f+1),bw,P); } else ZTL150.put(c,'tl_'+k+'_i'+(Math.floor(t*4+j)%4+1),b,P); });
    // the birds cross the sky every 30 s; a fish leaps every 14 s; the deer steps out every 26 s
    if(ZTL150.LIFE.birds&&ZTL150.all(ZTL150.LIFE.birds,6)){ var bt=t%30; if(bt<12){ var bx=-120+bt/12*(IW+240); ZTL150.put(c,ZTL150.LIFE.birds+(Math.floor(t*8)%6+1),[bx,120+Math.sin(bt)*10,120,50],P); } }
    if(ZTL150.LIFE.fish&&ZTL150.all(ZTL150.LIFE.fish,6)){ var ft=t%14; if(ft<0.75){ var spots=[[640,640],[980,330],[470,430],[1080,560]], sp=spots[Math.floor(t/14)%spots.length]; ZTL150.put(c,ZTL150.LIFE.fish+(Math.min(5,Math.floor(ft*8))+1),[sp[0],sp[1],48,48],P); } }
    if(ZTL150.all('tl_deer_',6)){ var dt2=t%26; if(dt2<6){ ZTL150.put(c,'tl_deer_'+(Math.min(5,Math.floor(dt2))+1),[960,800,64,64],P); } } } };
(function(){ if(typeof ZT146==='undefined')return; var d0=ZT146.draw; ZT146.draw=function(c,W,H){ try{ if(ZTL150.ready()){ ZTL150.draw(c,W,H); return; } }catch(e){} return d0.apply(this,arguments); }; })();
// the Tome: the roll and a monster's body
if(typeof Tome!=='undefined'&&Tome.entry){ var _r150te2=Tome.entry; Tome.entry=function(cat,id){ var E=_r150te2.apply(this,arguments); try{ if(E&&E.lines&&cat==='item'&&(id==='sp_roll'||id==='sp_petalstep')&&typeof ZMB!=='undefined'&&ZMB.rollOn)E.lines.push(['Through a crowd','A roll slips past a monster\'s edge, but not through the middle of its body — you tumble into it and stop.']); }catch(e){} return E; }; }
// the Tome: each forge (and Muspelheim) gets its own place entry — round 146's "Rises" line was added to an entry the Tome never made
if(typeof Tome!=='undefined'&&Tome.list&&Tome.entry&&typeof VOLC_NAMES!=='undefined'){ (function(){ var l0=Tome.list, e0=Tome.entry;
  Tome.list=function(cat){ var out=l0.apply(this,arguments); if(cat==='place'&&Array.isArray(out))['volcano_n','volcano_e','volcano_s','volcano_w','volcano_main'].forEach(function(k){ if(out.indexOf(k)<0)out.push(k); }); return out; };
  Tome.entry=function(cat,id){ if(cat==='place'&&VOLC_NAMES[id]){ var E=null; try{ E=e0.apply(this,arguments); }catch(e){} if(E&&E.lines)return E;
      var q=typeof ZFR146!=='undefined'?ZFR146.Q[id]:0, main=id==='volcano_main', R=typeof WM_REGION_NAMES!=='undefined'?WM_REGION_NAMES:{};
      E={name:VOLC_NAMES[id],icon:'🌋',sub:main?'The fire giants\' realm':'A fire giant\'s forge · off the '+(R[q]||'')+' coast',hint:main?'Its gate wants all four forge keys':'A forge that rises from the sea',
        lines:[['About',main?'Muspelheim: the fire giant Surtharn\'s realm under the volcano, where the bound spirits toil. Its gate opens with the four forge keys.':'One of Surtharn\'s four forges, risen from the sea on a glowing causeway. Its forge-master keeps one of the four keys to Muspelheim; the bound spirits toil inside.']]};
      // (the round-146 and earlier round-150 wrappers only add to an entry that exists, so the lines are written here)
      if(!main&&q){ var nx=R[q+1]; E.lines.push(['Rises','When the '+R[q]+'\'s boss tower and dungeon are both done and you have set foot on one of its islands'+(q<4&&nx?' — or at the latest once the '+nx+'\'s tower falls':'')+'.']);
        E.lines.push(['Strength','Its master stands at '+Math.round(((typeof ZFR146!=='undefined'&&ZFR146.K[q])||1)*100)+' % of Cinderheim\'s strength, its foes at Cinderheim\'s level scaled the same — too hard while you are still in the '+(R[1]||'first realm')+'.']); }
      return E; }
    return e0.apply(this,arguments); }; })(); }
