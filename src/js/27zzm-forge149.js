// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzm-forge149.js — round 149: the forges and Muspelheim.
// ║  · No key opens a forge any more (Kris: "let's remove the key requirements for the mini-volcanos. you need all 4 keys to get to muspelheim,
// ║    but let's not require certain keys for specific mini-volcanos"). Each forge opens as soon as it has risen; each forge-master still gives
// ║    its forge's key, and the gate of Muspelheim still wants all four.
// ║  · The bound spirits toil ALONE, spread through the forges and Muspelheim's halls (Kris: "get rid of the groups of spirits toiling, and just
// ║    spread out the multiple single toiling spirits to reduce lag"): in place of the two painted gang loops per floor, single bound spirits —
// ║    each one of the forty, as themselves, swinging a pick (ZSPM 'bound') at the rock, well apart and away from the stairs. One shared update
// ║    per scene moves them all, and their dust only flies when they are on screen. Switches: ZF149.nokey, ZF149.solo.
// ═══════════════════════════════════════════════════════════════════════
var ZF149={ nokey:true, solo:true, N:7, H:64, GAP:9,
  // the single toilers: N bound spirits on open floor (ok(x,y) = the floor's own rule), never by the stairs, never near each other
  place:function(sc,ok){ if(!sc.dtiles||typeof ZSPM==='undefined')return []; var L=(typeof ZSPIRIT40!=='undefined'?ZSPIRIT40:[]).map(function(r){ return r[0]; }).filter(Boolean), Z=typeof _scn==='function'?_scn():null; if(!L.length||!Z||!Z.has)return [];
    var R=rngOf(6100+(sc.floor||0)*37+String(sc.siteId||(sc._site&&sc._site.id)||'').length*7), up=sc.stairsUpTile||{x:-99,y:-99}, dn=sc.stairsDownTile||sc.bossChestTile||{x:-99,y:-99}, out=[];
    var busy={}; (sc._forgeSp||[]).concat(sc._mspSp||[]).forEach(function(o){ if(o&&o.x!==undefined)busy[Math.round(o.x/TILE)+','+Math.round(o.y/TILE)]=1; });
    for(var t=0;t<4000&&out.length<ZF149.N;t++){ var x=R.i(3,DW-4), y=R.i(3,DH-4), good=(sc.dtiles[y]||[])[x]===DNG.FLOOR&&(!ok||ok(x,y))&&(!sc._labReach||sc._labReach[y*DW+x]);
      if(!good||Math.hypot(x-up.x,y-up.y)<6||Math.hypot(x-dn.x,y-dn.y)<6||busy[x+','+y]||out.some(function(o){ return Math.hypot(o.tx-x,o.ty-y)<ZF149.GAP; }))continue;
      var id=null; for(var k=0;k<L.length&&!id;k++){ var c='sp_u_'+L[(R.i(0,L.length-1)+k)%L.length]+'_bound'; if(Z.has(c)&&!out.some(function(o){ return o.id===c; }))id=c; } if(!id)break;
      var px=x*TILE+TILE/2, py=y*TILE+TILE-2, C=ZSPM.make(sc,id,px,py,'bound',{h:ZF149.H,depth:py/1e4+5}); if(!C)continue; if(R.f()<0.5&&C._m){ C._m.face=-1; C.scaleX=-1; }
      out.push({tx:x,ty:y,im:C,id:id,k:'solo'}); }
    return out; } };
// 1 · no key per forge
(function(){ if(typeof _forgeNeeds!=='function')return; var n0=_forgeNeeds; _forgeNeeds=function(id){ return ZF149.nokey?null:n0.apply(this,arguments); }; })();
if(typeof ZFT!=='undefined'&&ZFT.RULES&&ZFT.RULES.hearth&&ZFT.RULES.hearth.steps[1])ZFT.RULES.hearth.steps[1][1]=ZFT.RULES.hearth.steps[1][1].replace('Its chest holds the key to the next forge.','Its chest holds the forge\'s key — the gate of Muspelheim wants all four.');
if(typeof ZFORGE!=='undefined'&&ZFORGE.claim){ var _zf149c=ZFORGE.claim; ZFORGE.claim=function(sc){ var s0=window.showNotif, out;
    if(ZF149.nokey)window.showNotif=function(m,c){ return s0.call(this,String(m).replace(/ — the way to the next forge\./,' — one of the four that open the gate of Muspelheim.'),c); };
    try{ out=_zf149c.apply(this,arguments); } finally { window.showNotif=s0; } return out; }; }
// 2 · the single toilers in place of the gangs
(function(){ if(typeof ZGANG==='undefined')return; var g0=ZGANG.place; ZGANG.place=function(sc,n,ok){ if(!ZF149.solo)return g0.apply(this,arguments); try{ return ZF149.place(sc,ok); }catch(e){ console.warn('toilers149',e); return []; } }; })();
// ═══════════════════════════════════════════════════════════════════════
// ║ round 149 · THE RUGS IN 2.5D (Kris: "we are mimicking a 2.5D look, so there should be a slight vantage applied to these, with the back edge
// ║ being slightly narrower than the front to add some perspective"). Every rug, runner and carpet laid by ZScn.rect (the buildings, the home,
// ║ the adventure sites) is drawn as a gentle trapezoid: its back (top) edge ZPERSP.K of the front's width, row by row, and a touch shorter
// ║ (ZPERSP.FY), so it lies on the floor in the same view as the walls and furniture. Switch: ZPERSP.on; which pieces: ZPERSP.is(id).
// ═══════════════════════════════════════════════════════════════════════
var ZPERSP={ on:true, K:0.86, FY:0.94, RX:/(^|_)(rug|runner|carpet)(_|$)/,
  is:function(id){ return ZPERSP.on&&ZPERSP.RX.test(String(id||'')); },
  // draw src (a canvas, w×h) onto g as a trapezoid in the box (x, y, w, h): the back edge k of the width, rows foreshortened by fy, standing on the box's bottom
  warp:function(g,src,x,y,w,h,k,fy){ k=k||ZPERSP.K; fy=fy||ZPERSP.FY; var H2=h*fy, y0=y+h-H2, n=Math.max(2,Math.round(src.height));
    for(var r=0;r<n;r++){ var u=r/n, s=k+(1-k)*u, dw=w*s, dy=y0+H2*u, dh=H2/n+0.6; g.drawImage(src,0,r*src.height/n,src.width,src.height/n,x+(w-dw)/2,dy,dw,dh); } } };
(function(){ if(typeof ZScn==='undefined'||!ZScn.rect)return; var r0=ZScn.rect;
  ZScn.rect=function(m,id,x,y,w,h,o){ if(!ZPERSP.is(id)||typeof addSprite!=='function'||!ZScn.has(id))return r0.apply(this,arguments); o=o||{};
    var it=ZScn.META.items[id], RS=ZScn.RES, turn=o.turn!==false&&((w>h*1.3&&it[4]>it[3]*1.3)||(h>w*1.3&&it[3]>it[4]*1.3));
    if(o.strict){ var pw=turn?it[4]:it[3], ph=turn?it[3]:it[4], sx=w*RS/pw, sy=h*RS/ph; if(Math.max(sx,sy)/Math.min(sx,sy)>1.34||Math.max(sx,sy)>1.6)return false; }
    addSprite(m,x+w/2,y+h/2,Math.ceil(w*RS),Math.ceil(h*RS),function(g){ var W=Math.ceil(w*RS), H=Math.ceil(h*RS), c=document.createElement('canvas'); c.width=W; c.height=H; var t=c.getContext('2d'); t.imageSmoothingEnabled=true; t.imageSmoothingQuality='high';
      if(turn){ t.translate(W/2,H/2); t.rotate(Math.PI/2); t.drawImage(ZScn.img[it[0]],it[1],it[2],it[3],it[4],-H/2,-W/2,H,W); } else t.drawImage(ZScn.img[it[0]],it[1],it[2],it[3],it[4],0,0,W,H);
      g.imageSmoothingEnabled=true; if(o.alpha!==undefined)g.globalAlpha=o.alpha; ZPERSP.warp(g,c,0,0,W,H); });
    var sp=m.sprites[m.sprites.length-1]; sp.res=RS; sp.ox=0.5; sp.oy=0.5; sp.flat=true; if(o.sp)for(var k in o.sp)sp[k]=o.sp[k]; return true; }; })();
// ── round 149 · the inventory always shows its three gauges (Kris: "we should have 3 bars when going into inventory: mana, health and
// experience"): the mana gauge no longer hides before your first spell — it shows your pool (it grows 3 a level) from the start ──
(function(){ if(typeof ZVIT==='undefined')return; ZVIT.THREE149=false;      /* round 149b (Kris: "go back to only the mana gauge once you get the first spell") */ var s0=ZVIT.spell; ZVIT.spell=function(ps){ return ZVIT.THREE149!==false?true:(s0?s0.apply(ZVIT,arguments):true); }; })();      /* replaces round 140c's "don't show mana until you have a spell" for the inventory gauges; the pool (50 + 3 a level) shows from the start */
// ── round 149 · the Tome says what a sky port gives (Kris kept them as they are: a flying mount each, the Sky Eagle for all four) ──
if(typeof Tome!=='undefined'&&Tome.entry){ (function(){ var e0=Tome.entry; Tome.entry=function(cat,id){ var E=e0.apply(this,arguments); try{ if(E&&E.lines&&cat==='place'&&/^site_s\d_skyport$/.test(id)){ var q=+id.charAt(6), M={1:'sky_glider',2:'storm_drake',3:'ember_phoenix',4:'void_serpent'}[q];
      if(M&&typeof MOUNTS!=='undefined'&&MOUNTS[M]&&!E.lines.some(function(l){ return l[0]==='Its reward'; }))E.lines.push(['Its reward','The '+MOUNTS[M].n+', a flying mount, on the first win — and a pick of a sword or gems. Win all four ports and Captain Vela gives you the Sky Eagle.']); } }catch(e){} return E; }; })(); }
// ── round 149 · a risen forge is ON THE MAP at once (Kris: "when the minivolcanos rise up, they should also appear on the map"): until now a forge
// rose out at sea, past the explored edge, so the map showed only its glow ring in the dark. Every risen forge (and Muspelheim once it wakes)
// is drawn with the painted volcano marker and its name, explored or not, over everything else on the map ──
(function(){ if(typeof _wmDrawView!=='function'||typeof ZFR146==='undefined')return; var d0=_wmDrawView; _wmDrawView=function(ctx,cw,ch,ws,v,o){ var r=d0.apply(this,arguments); try{ if(!ws||!ws.playerState||typeof _volcanoSiteDefs!=='function')return r; var ps=ws.playerState, sc=cw/v.w, Z=typeof _scn==='function'?_scn():null;
      ZFR146.ids(ps).forEach(function(id){ var d=_volcanoSiteDefs().find(function(q){ return q.id===id; }); if(!d)return; var x=(d.tx+1.5-v.x)*sc, y=(d.ty+1.5-v.y)*sc; if(x<-40||y<-40||x>cw+40||y>ch+40)return;
        var big=id==='volcano_main', s=Math.max(18,Math.min(44,sc*(big?7:5))), lit=ZFR146.lit(ps,id); ctx.save();
        if(Z&&Z.has&&Z.has('mk_volcano')){ try{ if(lit)ctx.globalAlpha=0.75; Z.draw(ctx,'mk_volcano',x,y+s*0.5,s,{shadow:false}); }catch(e){} } else { ctx.fillStyle=lit?'#6a5040':'#c8502a'; ctx.beginPath(); ctx.moveTo(x-s/2,y+s/2); ctx.lineTo(x,y-s/2); ctx.lineTo(x+s/2,y+s/2); ctx.closePath(); ctx.fill(); }
        ctx.globalAlpha=1; var nm=(typeof VOLC_NAMES!=='undefined'&&VOLC_NAMES[id])||(big?'Muspelheim':'A forge'); ctx.font='600 '+Math.max(10,Math.round(s*0.32))+'px "Segoe UI",sans-serif'; ctx.textAlign='center'; ctx.lineWidth=3; ctx.strokeStyle='rgba(0,0,0,.85)'; ctx.fillStyle=lit?'#cfc0a8':'#ffb070';
        ctx.strokeText(nm+(lit?' ✓':''),x,y+s*0.5+12); ctx.fillText(nm+(lit?' ✓':''),x,y+s*0.5+12); ctx.restore(); }); }catch(e){} return r; }; })();
// ═══════════════════════════════════════════════════════════════════════
// ║ round 149 · XP FOR THE NEW FORMAT (the economy recheck, doc 112): the remade sites are 30–45 % shorter, so a story player now reaches only
// ║ 82 % (Fernheim) and 87 % (Cragland) of the XP to the realm's cap (it was 116 % and 101 %; model, tools/economy/eco149.py). The new things
// ║ on every floor now pay, once each, a share of what the hero's current level needs: the stair puzzle 8 %, the hidden room 4 %, stilling
// ║ the trap 2 %. It scales with the level by itself, and past the cap it goes to Valour like all XP. Switch: ZXP149.on.
// ═══════════════════════════════════════════════════════════════════════
var ZXP149={ on:true, K:{puzzle:0.08,room:0.04,trap:0.02}, N:{puzzle:'PUZZLE SOLVED',room:'HIDDEN ROOM',trap:'TRAP STILLED'},
  give:function(sc,kind){ try{ if(!ZXP149.on||!sc||!sc.worldScene||typeof ZECO==='undefined')return 0; var ps=sc.worldScene.playerState; if(!ps)return 0; var D=ps.xp149||(ps.xp149={}), key=(sc.siteId||(sc._site&&sc._site.id)||'site')+'|'+(sc.floor||0)+'|'+kind; if(D[key])return 0; D[key]=1;
      var x=Math.round(_xpNeed(ps.level||1)*ZXP149.K[kind]); if(x<1)return 0; var g=ZECO.xpGive(sc,ps,x,{}); if(sc._floatText)sc._floatText(sc.px,sc.py-48,'+'+g+' XP · '+ZXP149.N[kind],'#9fd8ff'); if(typeof sc._checkLevelUp==='function')try{ sc._checkLevelUp(ps); }catch(e){} return g; }catch(e){ return 0; } } };
(function(){ if(typeof ZS147G!=='undefined'){ var s0=ZS147G.solve; ZS147G.solve=function(sc){ var st=ZS147G.st(sc), was=st&&st.solved, r=s0.apply(this,arguments); if(!was)ZXP149.give(sc,'puzzle'); return r; };
    var u0=ZS147G.use; ZS147G.use=function(sc,O){ var t=O&&O.o&&O.o.t, was=O&&O.on, r=u0.apply(this,arguments); if(t==='rune'&&!was&&O.on)ZXP149.give(sc,'trap'); return r; }; }
  setTimeout(function(){ if(typeof DungeonScene==='undefined')return; var P=DungeonScene.prototype, o0=P._zspOpen; if(!o0)return; P._zspOpen=function(s){ var r=o0.apply(this,arguments); try{ var pz=typeof ZS147G!=='undefined'&&ZS147G.pz?ZS147G.pz(this):null; if(s&&pz&&pz.secret&&pz.secret.x===s.x&&pz.secret.y===s.y)ZXP149.give(this,'room'); }catch(e){} return r; }; },0); })();
// ── round 149 · a gear slot clicked in the inventory shows only what fits THAT slot (Kris: "clicking your ranged weapon slot shows you all
// weapons. update for all item types"): the ranged slot shows bows and crossbows, the melee slot swords and axes, the staff slot staffs, each
// armour and accessory slot its own kind. Choosing a tab or a sub-tab yourself shows the wider list again ──
(function(){ if(typeof ZINV==='undefined')return; var ps0=ZINV.pickSlot, so0=ZINV.subOk, sf0=ZINV.setFilter, ss0=ZINV.setSub;
  var SUBK={lHand:null,rHand:null,mWeapon:'staff',head:'head',body:'body',pants:'pants',feet:'feet',gauntlets:'gauntlets',shield:'shield',neck:'neck',back:'back',ring:'ring'};
  ZINV.only=null;
  ZINV.pickSlot=function(sk){ var base=String(sk).indexOf('ring')===0?'ring':sk; ZINV.only=ZINV.GEAR[base]?base:null; var r=ps0.apply(this,arguments);
    if(ZINV.only&&SUBK[base]!==undefined&&ZINV.filter&&ZINV.SUBS[ZINV.filter]){ ZINV.sub[ZINV.filter]=SUBK[base]||'all'; ZINV.render(); } return r; };
  ZINV.subOk=function(F,k,it){ if(ZINV.only&&ZINV.sel&&ZINV.sel.k==='eq'&&ZINV.GEAR[ZINV.slotOf(it)]&&ZINV.slotOf(it)!==ZINV.only)return false; return so0.apply(this,arguments); };
  ZINV.setFilter=function(){ ZINV.only=null; return sf0.apply(this,arguments); };
  ZINV.setSub=function(){ ZINV.only=null; return ss0.apply(this,arguments); }; })();
