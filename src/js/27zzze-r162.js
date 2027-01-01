// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzze-r162.js — round 162: Kris's notes on round 161.
// ║  · THE BREATHING LIGHTS (Kris: "now the pulsing of light seems to almost be gone. let's go somewhere in between now and previous"): halfway
// ║    between rounds 160 and 161 — depth 4 %, the runestones ±12 %, windows ±5 % over 7.5 s, lanterns ±3.5 %, the Green ±10 % over 11 s.
// ║  · THE GREEN (Kris: "the middle part of the tree seems to still get lighter than the rest"): its glow and the cut through the dark are now
// ║    weighed against the painting's own brightness — the pale centre (the trunk and its diamond) gets least, the dimmer outer lines most —
// ║    so the whole tree reads as one even light.
// ║  · THE LANTERNS BY DISTRICT (Kris: "laterns and village lighting seems to be placed randomly. create thesis around why certain types of
// ║    lanterns and lighting should be in different places … metal around the commercial district, wood and stone in the city district, and the
// ║    more ivy wood in the more homes district"): every building's district by what it is; each district its own lamps and door lanterns, placed
// ║    the same way at every door (to the right of it) and the posts at the street corners, more in the busy market, fewer among the homes;
// ║    the plan's old door lanterns retire (07l).
// ║  · THE NIGHT WATCHMAN (Kris: "this needs to be a person sprite, not a spirit. it also needs to walk slowly within the village, and go
// ║    throughout the village during the night, like it's doing a route"): Watchman Corr himself (the village guard, `vf_guard`), walking a
// ║    slow round past every door in the village, by the streets (a path found round the buildings), stopping now and then to call the hour.
// ║  · THE TITLE: the creatures as Gemini clips (Kris: "remake all of the title screen sprites as gemini videos instead"): when the clips are in
// ║    (tools/title/title_gemini.ps1 → title162_from_video.py), each animal plays its clips (12 frames a second, each frame cross-faded into the
// ║    next) from its resting pose and back; the bird's wingbeat from its clip. The logo breathes and glows (Kris: "slightly pulse and glow");
// ║    the two buttons the same lettering size, the returning one longer (Kris: "the text is much smaller than the new player button"), as soon
// ║    as the blank buttons are painted (r162).
// ═══════════════════════════════════════════════════════════════════════
var ZR162={ on:true };
if(typeof ZL159!=='undefined'){ ZL159.DEPTH=0.04; ZL159.WORLD={lo:0.2, hi:0.55}; ZL159.DUNGEON={lo:0.35, hi:1.0}; }
if(typeof ZL161!=='undefined')ZL161.react=function(i,sc){ var t=sc&&sc.time?sc.time.now/1000:0; return 0.86+0.1*Math.sin(t*0.9+i*0.9); };

// ── the village lights by district ──
var ZD162={ on:true,
  KIND:{tavern:'market', shop:'market', merchant:'market', jeweler:'market', apothecary:'market', clothing:'market', armory:'market', forge:'market', stables:'market',
        hall:'civic', library:'civic', guild:'civic', temple:'civic', house:'homes'},
  // the thesis (Lab r162): iron where the trade is (a smith's work, bright and sturdy), carved wood and dressed stone round the old heart of the
  // village (the hall, the library, the Green), ivy-grown timber among the homes (old, lived-in, quiet), ship's lights by the water, and the
  // great stone lamps only out at the gates
  D:{ market:{posts:['lt7_lamps_1','lt7_lamps_3'], door:'lt7_lanterns_2', every:1}, civic:{posts:['lt7_lamps_2'], door:'lt7_lanterns_5', every:2},
      homes:{posts:['lt7_lamps_6'], door:'vl9_lamp_1', every:3}, harbour:{posts:['lt7_lamps_7'], door:'vl9_lamp_5', every:1} },
  SPECIAL:{tavern:'vl9_lamp_2', library:'vl9_lamp_6', hall:'vl9_lamp_6', forge:'vl9_torch_1'},
  district:function(p){ var o=p.o||{}; if(o.pid==='vb_fishing_hut'||p.prop==='boathouse'||p.prop==='stilthouse')return 'harbour'; return ZD162.KIND[o.core||'house']||'homes'; },
  buildings:function(ws){ return (ws.wd.props||[]).filter(function(p){ return p.vill&&(p.prop==='vbuild'||p.prop==='boathouse'||p.prop==='stilthouse'); }); }
};
if(typeof ZV160!=='undefined'){
  ZV160.place=function(ws){ var Q=ws._v160||(ws._v160={}); if(Q.placed)return; var Z=ZV160.Z(); if(!Z||!Z.has('lt7_lamps_1')||!ws.wd||ws.wd.spawnX===undefined)return;
    if(!Z.has('vl9_lamp_1')){ var now=ws.time.now; Q.t162=Q.t162||now; if(now-Q.t162<10000)return; }      /* the village lanterns (light159) load a little after the posts (light157): wait for them (10 s at most) */
    Q.placed=1; Q.lamps=[];
    var TL=typeof TILE!=='undefined'?TILE:32, ox=Math.floor(ws.wd.spawnX/TL), oy=Math.floor(ws.wd.spawnY/TL);
    var free=function(x,y){ var tx=Math.floor(x/TL), ty=Math.floor(y/TL), row=ws.tiles&&ws.tiles[ty]; if(!row)return false; var t=row[tx]; return !(t===T.BUILDING_WALL||t===T.DEEP_WATER||t===T.SHALLOW_WATER||t===T.TREE||t===T.ROCK||t===T.CLIFF||t===T.OCEAN||t===T.LARGE_BOULDER||(t===T.BRIDGE&&typeof VR_EXTRA!=='undefined'&&VR_EXTRA.takeC)); };      /* Jan 1: no street lamp on the painted take-C dock (it has its own lanterns) */
    var add=function(id,x,y,kind,mult,dist,gap){ if(!Z.has(id)||!free(x,y-4))return null; if(Q.lamps.some(function(o){ return Math.hypot(o.x-x,o.y-y)<TL*(gap||1.6); }))return null;
      var im=Z.image(ws,id,x,y,mult||(kind==='post'?0.95:0.6),typeof WR_DEPTH==='function'?WR_DEPTH(y):5); if(!im)return null; im._v160=kind; im._d162=dist; Q.lamps.push(im);
      var hy=im.y-im.displayHeight*(kind==='post'?0.76:0.62); im._v160g=ws.add.image(im.x,hy,'qf157_dot').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffc070).setDepth((typeof WR_DEPTH==='function'?WR_DEPTH(y):5)+0.004).setVisible(false);      /* round 164 (Kris: the light "seems to light him up instead of backlighting him"): the glow sits at its lamp's depth, so anyone walking in front of it is drawn over it, backlit */ im._v160y=hy; im._v160i=Q.lamps.length; return im; };
    var n={market:0, civic:0, homes:0, harbour:0};
    ZD162.buildings(ws).sort(function(a,b){ return a.x-b.x||a.y-b.y; }).forEach(function(p){ var d=ZD162.district(p), DD=ZD162.D[d], o=p.o||{}, dxT=p.x+(o.doorX!==undefined?o.doorX:Math.floor(p.w/2));
      var dx=dxT*TL+TL/2, dy=(p.y+p.h)*TL;
      var did=ZD162.SPECIAL[o.core]||DD.door; [[1.2,6],[-1.2,6],[1.2,TL*0.6],[1.7,6]].some(function(q){ var im=add(did,dx+TL*q[0],dy+q[1],'door',0.38,d,1.1); if(im&&q[0]>0)im.setFlipX(true); return !!im; });      /* round 164 (Kris: "way too big on the buildings … some should be a mirror image to not block the door"): about two thirds the size, set a little further from the door, and turned to face away from it */      /* to the right of the door (or, where something stands there, the nearest free side) */
      if(n[d]++%((ws.wd.villageStage||1)<=2?1:DD.every)===0)add(DD.posts[n[d]%DD.posts.length],p.x*TL-TL*0.6,dy+TL*0.8,'post',0.95,d); });      /* at the building's street corner */
    for(var k=0;k<8;k++){ var a=k/8*Math.PI*2+Math.PI/8; add(k%2?'lt7_lamps_2':'lt7_lanterns_5',ws.wd.spawnX+Math.cos(a)*340,ws.wd.spawnY+Math.sin(a)*310+40,'post',k%2?0.95:0.75,'civic'); }      /* the Green: the old heart — carved wood and stone */
    var S=['lt7_lamps_4','lt7_lamps_5'];
    var OLDT=typeof VILLAGE_RMAX!=='undefined'&&VILLAGE_RMAX<50;      /* round 175e: the round-163 town's gates again */
    (OLDT?[[[-3,-36],[3,-36]],[[-3,35],[3,35]],(VR.f175&&VR.f175.yardWall?[[-50,-2],[-50,4]]:[[-36,-2],[-36,4]]),[[35,-2],[35,4]]]:[[[-3,-45],[3,-45]],[[-3,44],[3,44]],[[-45,-2],[-45,4]],[[44,-2],[44,4]]])      /* round 172: the gates of the town at size B */.forEach(function(G,gi){ G.forEach(function(p,j){ add(S[(gi+j)%2],(ox+p[0])*TL+TL/2,(oy+p[1])*TL+TL,'post',0.95,'gate'); }); });
    (OLDT?[[-6,-33],[5,-33],[-6,32],[5,32]]:[[-7,-42],[6,-42],[-7,41],[6,41]]).forEach(function(p){ add('vl9_lamp_4',(ox+p[0])*TL+TL/2,(oy+p[1])*TL+TL,'post',0.8,'gate'); });
    add('vl9_lamp_7',(ox-11)*TL+TL/2,(oy+4)*TL+TL*0.6,'post',0.8,'civic');
    Q.lamps.forEach(function(im){ var r=im._v160==='post'?TL*4.4:TL*3; im._v161p=ws.add.image(im.x,im.y-4,'qf157_dot').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffb860).setDisplaySize(r,r*0.55).setDepth(-5).setVisible(false); }); };
  var _lamps=ZV160.lamps; ZV160.lamps=function(ws,n){ var Q=ws._v160; if(!Q||!Q.lamps)return; var t=ws.time.now/1000, TL=typeof TILE!=='undefined'?TILE:32, cam=ws.cameras.main, V=cam.worldView, rt=ws._darkRT, hole=ws._holeImg;
    Q.lamps.forEach(function(im){ var g=im._v160g; if(!g)return; var inV=im.x>V.x-160&&im.x<V.right+160&&im.y>V.y-160&&im.y<V.bottom+200, on=n>0.02&&inV; g.setVisible(on); if(im._v161p)im._v161p.setVisible(on); if(!on)return;
      var i=im._v160i, br=0.965+0.035*Math.sin(t*(0.25+ZV160.h(i)*0.35)+i), post=im._v160==='post', r=post?150:100, nn=Math.min(1,n); g.setDisplaySize(r,r*0.8).setAlpha(0.5*nn*br); if(im._v161p)im._v161p.setAlpha(0.42*nn*br);
      if(rt&&rt.visible&&hole){ hole.setScale(r*0.5/128).setAlpha(0.5*nn); rt.erase(hole,im.x-rt.x,im._v160y-rt.y); var pr=post?TL*2.4:TL*1.6; hole.setScale(pr/128,pr*0.6/128).setAlpha(0.62*nn); rt.erase(hole,im.x-rt.x,im.y-6-rt.y); hole.setScale(1); } }); };
  // the Green: glow and the cut through the dark weighed against the painting's own brightness, so the pale centre doesn't outshine the rest
  ZV160.greenTex=function(ws){ var k='g162_green'; if(ws.textures.exists(k))return k; var Z=ZV160.Z(); if(!Z||!Z.has('rn_green'))return null;
    var S=Z.size('rn_green',0,{w:ZV160.GREEN_W}), W=Math.ceil(S.w)+24, H=Math.ceil(S.h)+24, c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d');
    try{ Z.draw(g,'rn_green',12+S.ax,12+S.ay,0,{w:ZV160.GREEN_W}); }catch(e){ return null; }
    var I=g.getImageData(0,0,W,H), d=I.data, n=0; for(var p=0;p<d.length;p+=4){ var r=d[p],gg=d[p+1],b=d[p+2], L=0.3*r+0.59*gg+0.11*b, on=d[p+3]>0&&b>r+30&&gg>r+20&&(gg+b)>230;
      if(on){ d[p]=120; d[p+1]=255; d[p+2]=236; d[p+3]=Math.max(20,Math.min(200,Math.round(230*(1.18-L/215)))); n++; } else d[p+3]=0; }      /* brighter in the painting → less glow */
    if(n<50)return null; g.putImageData(I,0,0); var c2=document.createElement('canvas'); c2.width=W; c2.height=H; var g2=c2.getContext('2d'); g2.filter='blur(5px)'; g2.drawImage(c,0,0); g2.filter='none'; g2.globalAlpha=0.55; g2.drawImage(c,0,0);
    ws.textures.addCanvas(k,c2); return k; };
  ZV160.green=function(ws,n){ var Q=ws._v160||(ws._v160={}), wd=ws.wd; if(!wd||wd.spawnX===undefined)return;
    if(Q.green===undefined&&n>0.02){ var k=ZV160.greenTex(ws); Q.green=k?ws.add.image(wd.spawnX,wd.spawnY,k).setBlendMode(Phaser.BlendModes.ADD).setDepth(-4.5).setVisible(false):null; if(Q.green)Q.gmask=ws.make.image({x:0,y:0,key:k,add:false}); }
    if(!Q.green)return; var t=ws.time.now/1000; Q.green.setVisible(n>0.02).setAlpha(ZV160.GREEN_A*Math.min(1,n)*(0.9+0.1*Math.sin(t*0.55)));
    var rt=ws._darkRT; if(rt&&rt.visible&&n>0.02&&Q.gmask){ Q.gmask.setAlpha(Math.min(1,0.6*n)); rt.erase(Q.gmask,wd.spawnX-rt.x,wd.spawnY-rt.y); } };
}

// ── Watchman Corr, on his round through the village at night ──
var ZW162={ on:true, WHO:'vf_guard', SPEED:26, STOP:2.2, CALL_EVERY:3, CALL:3.2,
  HOURS:['Ten of the clock, and all is well!','Eleven of the clock — mind your fires!','Midnight, and all is well!','One of the clock — sleep sound, Runeheim!','Two of the clock, and all is well!','Three of the clock — the night is quiet!'],
  walk:function(ws,tx,ty){ var t=ws.tiles[ty]&&ws.tiles[ty][tx]; return t!==undefined&&!(t===T.BUILDING_WALL||t===T.DEEP_WATER||t===T.SHALLOW_WATER||t===T.TREE||t===T.ROCK||t===T.CLIFF||t===T.OCEAN||t===T.LARGE_BOULDER||t===T.SMALL_BOULDER); },
  path:function(ws,a,b,av){ var key=function(x,y){ return x+','+y; }, prev={}, q=[a], seen={}; seen[key(a[0],a[1])]=1; var lim=6000;
    while(q.length&&lim-->0){ var c=q.shift(); if(c[0]===b[0]&&c[1]===b[1])break; [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){ var x=c[0]+d[0], y=c[1]+d[1], k=key(x,y); if(seen[k]||!ZW162.walk(ws,x,y)||(av&&av[k]))return; if(Math.abs(x-a[0])>60||Math.abs(y-a[1])>60)return; seen[k]=1; prev[k]=c; q.push([x,y]); }); }
    var out=[], c2=b, g=0; if(!prev[key(b[0],b[1])])return av?ZW162.path(ws,a,b):[a,b]; while(c2&&g++<4000){ out.unshift(c2); if(c2[0]===a[0]&&c2[1]===a[1])break; c2=prev[key(c2[0],c2[1])]; } return out; },
  route:function(ws){ var TL=typeof TILE!=='undefined'?TILE:32, sx=ws.wd.spawnX/TL, sy=ws.wd.spawnY/TL;
    var stops=ZD162.buildings(ws).map(function(p){ var o=p.o||{}; return [p.x+(o.doorX!==undefined?o.doorX:Math.floor(p.w/2)), p.y+p.h+1]; }).filter(function(s){ return ZW162.walk(ws,s[0],s[1]); });
    /* round 162: keep out of the strip just behind each building (its painted roof hangs over it, and he would vanish there) when the street allows */
    var av={}; ZD162.buildings(ws).forEach(function(p){ for(var y=p.y-3;y<p.y;y++)for(var x=p.x-1;x<=p.x+p.w;x++)av[x+','+y]=1; });
    stops.sort(function(a,b){ return Math.atan2(a[1]-sy,a[0]-sx)-Math.atan2(b[1]-sy,b[0]-sx); });      /* round the village, door by door */
    var pts=[], cells=[]; for(var i=0;i<stops.length;i++){ var seg=ZW162.path(ws,stops[i],stops[(i+1)%stops.length],av); seg.forEach(function(c,j){ if(j===0&&cells.length)return; cells.push(c); }); pts.push(cells.length-1); }
    // smooth a little: keep every corner, drop the straight runs
    return {cells:cells.map(function(c){ return [c[0]*TL+TL/2,c[1]*TL+TL*0.8]; }), stops:pts}; },
  start:function(ws){ var Q=ws._w162; if(Q)return Q; if(typeof CHX==='undefined'||!ws.wd||ws.wd.spawnX===undefined)return null; var R=ZW162.route(ws); if(!R||R.cells.length<4)return null;
    var im=CHX.sprite(ws,ZW162.WHO,R.cells[0][0],R.cells[0][1],1.45,{act:false,face:true}); if(!im)return null; im.setVisible(false);
    Q=ws._w162={im:im,R:R,i:0,u:0,wait:0,stopN:0,hour:0,last:ws.time.now}; Q.glow=ws.add.image(0,0,'qf157_dot').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffc070).setDepth(11.21).setVisible(false);
    Q.pool=ws.add.image(0,0,'qf157_dot').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffb860).setDepth(-5).setVisible(false);
    var Zs=typeof ZV160!=='undefined'&&ZV160.Z(); if(Zs&&Zs.has('lt7_lanterns_2')){ Q.lant=Zs.image(ws,'lt7_lanterns_2',0,0,1); if(Q.lant){ Q.lant.setScale(Q.lant.scaleX*22/Math.max(1,Q.lant.displayHeight)).setOrigin(0.5,0.08).setVisible(false); } }      /* round 163 (Kris: "the night watchman is supposed to also carry a lantern"): an iron lantern in his hand */
    Q.txt=ws.add.text(0,0,'',{fontFamily:'Georgia,serif',fontSize:'13px',color:'#ffe9b0',stroke:'#1a1208',strokeThickness:3}).setOrigin(0.5,1).setDepth(12).setVisible(false); return Q; },
  tick:function(ws,n){ if(!ZW162.on)return; var Q=ws._w162||(n>0.3?ZW162.start(ws):null); if(!Q)return; var now=ws.time.now, s=Math.min(0.1,Math.max(0,(now-Q.last)/1000)); Q.last=now;
    var on=n>0.3; Q.im.setVisible(on); Q.glow.setVisible(on); Q.pool.setVisible(on); if(Q.lant)Q.lant.setVisible(on); if(!on){ Q.txt.setVisible(false); ZW162.folk(ws,Q,false); return; }
    var C=Q.R.cells, im=Q.im;
    if(Q.wait>0){ Q.wait-=s; Q.txt.setVisible(Q.call&&Q.wait>0.4).setPosition(im.x,im.y-58); }
    else { Q.txt.setVisible(false); var a=C[Q.i], b=C[(Q.i+1)%C.length], L=Math.max(1,Math.hypot(b[0]-a[0],b[1]-a[1])); Q.u+=ZW162.SPEED*s/L;
      while(Q.u>=1){ Q.u-=1; Q.i=(Q.i+1)%C.length; if(Q.R.stops.indexOf(Q.i)>=0){ Q.stopN++; Q.call=Q.stopN%ZW162.CALL_EVERY===0; Q.wait=Q.call?ZW162.CALL:ZW162.STOP; if(Q.call)Q.txt.setText(ZW162.HOURS[Q.hour++%ZW162.HOURS.length]); Q.u=0; break; }
        a=C[Q.i]; b=C[(Q.i+1)%C.length]; L=Math.max(1,Math.hypot(b[0]-a[0],b[1]-a[1])); }
      im.setPosition(a[0]+(b[0]-a[0])*Q.u,a[1]+(b[1]-a[1])*Q.u); }
    im.setDepth(typeof WR_DEPTH==='function'?WR_DEPTH(im.y):5); var TL=typeof TILE!=='undefined'?TILE:32, nn=Math.min(1,n), lx=im.x+(im.flipX?-1:1)*14, ly=im.y-34;
    if(Q.lant){ var sw=Q.wait>0?0:Math.sin(now/1000*3.2)*0.14; Q.lant.setPosition(lx,im.y-42).setRotation(sw).setDepth(im.depth+0.01); ly=im.y-31; }      /* held out at his side, swinging a little as he walks; hung from the top so it swings from the hand */
    Q.glow.setPosition(lx,ly).setDisplaySize(150,120).setAlpha(0.62*nn).setDepth(im.depth+0.02); Q.pool.setPosition(im.x,im.y-2).setDisplaySize(TL*5,TL*2.7).setAlpha(0.44*nn);
    var rt=ws._darkRT, hole=ws._holeImg; if(rt&&rt.visible&&hole){ hole.setScale(0.62).setAlpha(0.6*nn); rt.erase(hole,lx-rt.x,ly-rt.y); hole.setScale(1.35,0.8).setAlpha(0.7*nn); rt.erase(hole,im.x-rt.x,im.y-6-rt.y); hole.setScale(1); } ZW162.folk(ws,Q,true); },
  // by day Corr stands at the gate (10g, from stage 3); at night that one steps away and you talk to him on his round
  folk:function(ws,Q,on){ var F=(ws._folk||[]).find(function(f){ return f.F.id===ZW162.WHO; }); if(!F)return; F.im.setVisible(!on); if(on){ F.wait=9; F.npc.x=Q.im.x; F.npc.y=Q.im.y; } else if(Q._fOn){ F.npc.x=F.x; F.npc.y=F.y; } Q._fOn=on; }
};
if(typeof ZW161!=='undefined')ZW161.on=false;      /* the spirit watchman retires */
(function(){ if(typeof ZQF157==='undefined'||!ZQF157.night)return; var n0=ZQF157.night; ZQF157.night=function(ws){ var r=n0.apply(this,arguments);
  try{ if(ZR162.on){ var n=ws._night||0; ZW162.tick(ws,n); var rt=ws._darkRT; if(rt&&rt.visible&&n>0.02&&typeof ZENG!=='undefined')ZENG.rtDone(rt); } }catch(e){ if(!ZR162._w){ ZR162._w=1; console.warn('ZR162',e); } } return r; }; })();

// ── the title: the Gemini clips, the logo, the buttons ──
var ZT162={ on:true, FPS:12, XF:4, LET:'pqrstuvwxyzPQRSTUVWXYZ',
  // each animal's clips as one-letter strips (the title's cell drawer reads a strip by one letter)
  MAXV:6,      /* round 164: at most six clips per animal are loaded in a session (a random six), to keep the title light */
  vids:function(k,M,Q){ if(!M||!M.vids)return null; var all=Object.keys(M.vids).sort(), out=[]; if(!Q['_pick'+k]){ var r=all.slice(); for(var i=r.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), t0=r[i]; r[i]=r[j]; r[j]=t0; } Q['_pick'+k]=r.slice(0,ZT162.MAXV).sort(); } var mv=Q['_pick'+k];
    mv.forEach(function(m,j){ var L=ZT162.LET[j], key=k+'_'+L; if(!Q.im[key]&&!Q['_v'+key]){ Q['_v'+key]=1; var im=new Image(); im.onload=function(){ var P=(M.vpad&&M.vpad[m])||0; im._pad=+(P[0]!==undefined?P[0]:P)||0; im._padT=+(P[1]||0); im._k=+(P[2]||1); Q.im[key]=im; }; im.src=ZT153.B5+k+'_v'+m+'.webp'; } if(Q.im[key])out.push({L:L,n:M.vids[m],m:m}); });
    return out.length?out:null; },
  plans:{}, GAP:{hare:[4,8], fox:[3,6.5], owl:[2.5,5.5]},
  plan:function(k,V){ var id=k+V.map(function(v){ return v.L+v.n; }).join(''); if(ZT162.plans[id])return ZT162.plans[id]; var r=ZT156.rng(16200+k.length*7), G=ZT162.GAP[k]||[3,7], t=0.8+r()*2, out=[], last=null;
    while(true){ var opts=V.filter(function(v){ return v.L!==last; }), v=opts[Math.floor(r()*opts.length)]||V[0], d=v.n/ZT162.FPS; if(t+d>ZT156.LOOP-0.4)break; out.push({t0:t,d:d,v:v,hold:0}); last=v.L; t+=d+G[0]+r()*(G[1]-G[0]); }
    return (ZT162.plans[id]=out); },
  pose:function(k,t,M,Q){ var V=ZT162.vids(k,M,Q); if(!V)return ZT161.pose(k,t,M,Q); var rest=V[0].L+'1', q=ZT156.at(ZT162.plan(k,V),t);      /* round 163: the rest is the clips' own first frame (the same pose, and the hare's whole ear) */
    if(!q)return {fr:rest,fr2:null,fa:0}; var v=q.e.v, x=q.u*ZT162.FPS, i0=Math.min(v.n-1,Math.floor(x)), i1=Math.min(v.n-1,i0+1), fa=x-Math.floor(x);
    if(i0<ZT162.XF){ var a=(i0+fa)/ZT162.XF; return {fr:rest,fr2:v.L+(i0+1),fa:a}; }      /* from the painted rest into the clip */
    if(i0>=v.n-ZT162.XF){ var b=(v.n-1-i0-fa+1)/ZT162.XF; return {fr:rest,fr2:v.L+(i0+1),fa:Math.max(0,Math.min(1,b))}; }      /* and back */
    return {fr:v.L+(i0+1),fr2:v.L+(i1+1),fa:fa}; },
  birds:function(c,dx,dy,s,t,BJ,BI){ var Q=ZT153._b5, J=Q&&Q.j&&Q.j.bird1v; if(!J)return ZT160.birds(c,dx,dy,s,t,BJ,BI);
    if(!Q.im.bird1v){ if(!Q._lbv){ Q._lbv=1; var im=new Image(); im.onload=function(){ Q.im.bird1v=im; }; im.src=ZT153.B5+'bird1v.webp'; } return ZT160.birds(c,dx,dy,s,t,BJ,BI); }
    var q=ZT156.at(ZT160.plan(),t); if(!q)return; var e=q.e, a=q.u/e.d, BIM=Q.im.bird1v, kb=34/J.ch*e.k, w=J.cw*kb*s, h=J.ch*kb*s;
    var bx=e.dir>0?-300+a*(1536+600):1536+300-a*(1536+600), by=e.y+Math.sin(q.u*0.5)*10;
    ZT160.FLOCK.forEach(function(F,j){ var f=Math.floor(t*(J.fps||ZT162.FPS)*(0.92+j*0.04)+j*7)%J.n, ww=w*F[2], hh=h*F[2];
      c.save(); c.translate(dx+(bx+F[0]*e.dir)*s+(e.dir<0?ww:0),dy+(by+F[1])*s); if(e.dir<0)c.scale(-1,1); c.drawImage(BIM,f*J.cw,0,J.cw,J.ch,0,0,ww,hh); c.restore(); }); },
  // the logo: a slow breath, its glow swelling with it, and a soft light sweeping through it every 9 s
  logoK:function(t){ return 1+0.008*Math.sin(t*Math.PI*2/5); },
  logoGlowA:function(t){ return 0.32+0.14*Math.sin(t*Math.PI*2/5); },
  logo:function(c,Z,id,cx,footY,h,t){ var u=(t%9)/9; if(u>0.4)return; var w=h*1.58, x0=cx-w/2, p=u/0.4, bx=x0-w*0.3+p*w*1.6, a=Math.sin(p*Math.PI)*0.32;
    c.save(); c.beginPath(); c.moveTo(bx,footY-h*1.05); c.lineTo(bx+w*0.16,footY-h*1.05); c.lineTo(bx-w*0.06,footY+5); c.lineTo(bx-w*0.22,footY+5); c.closePath(); c.clip();
    c.globalCompositeOperation='lighter'; c.globalAlpha=a; Z.draw(c,id,cx,footY,h,{shadow:false}); c.restore(); },
  // the buttons: the blank painted button (round 162) with the lettering set the same size on both; the returning one longer
  BLANK:'btn_02_blank', LONG:'btn_02_blank_long',
  btn:function(c,Z,id,i,b,bh,cx,by,sc,glowOnly){ if(!Z.has(ZT162.BLANK))return null; var lab=(sc._t144Labels&&sc._t144Labels[i])||'', long=lab.length>11, bid=long&&Z.has(ZT162.LONG)?ZT162.LONG:ZT162.BLANK;
    var fs=Math.round(bh*0.2), ty=by-bh*0.5; c.save(); c.font='900 '+fs+'px Cinzel, "Cinzel Decorative", Georgia, serif'; var tw=c.measureText(lab).width; c.restore();
    var zs=Z.size(bid,bh), st=zs?Math.max(1,tw/0.66/zs.w):1;      /* round 163: the lettering keeps its size; a long label stretches the button's middle instead (it sat on the gold knots) */
    Z.draw(c,bid,cx,by,bh,{shadow:false,stretch:st}); if(glowOnly)return bid;
    c.save(); c.font='900 '+fs+'px Cinzel, "Cinzel Decorative", Georgia, serif'; c.textAlign='center'; c.textBaseline='middle';
    c.lineWidth=Math.max(2,fs*0.16); c.strokeStyle='#1c120a'; c.strokeText(lab,cx,ty); var g=c.createLinearGradient(0,ty-fs/2,0,ty+fs/2); g.addColorStop(0,'#fff1c2'); g.addColorStop(0.5,'#f2c14e'); g.addColorStop(1,'#b7832a'); c.fillStyle=g; c.fillText(lab,cx,ty); c.restore(); return bid; }
};
(function(){ if(typeof ZT153==='undefined'||typeof ZT161==='undefined'||!ZT162.on)return; ZT153.pose=ZT162.pose; ZT153.birds=ZT162.birds; })();
