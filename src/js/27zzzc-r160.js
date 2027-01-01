// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzc-r160.js — round 160: Kris's notes on round 159.
// ║  · THE VILLAGE AT NIGHT (Kris: "pulsing is still too much … the entire tree should also glow, as well as the runes around the edge of the
// ║    tree. we also need more street lanterns"): the lights barely breathe now (5 %, on game time); the Runestone Green's world-tree and its
// ║    rune ring glow at night (their own bright teal, breathing over 7 s, shining through the night veil); street lanterns from the picked
// ║    paintings (round 157's lamp posts 1–7 and lanterns 2–7 — not the paper lantern; the moth-winged fairy lantern only by fairy places): a
// ║    lantern by every door and a lamp post at every fourth house (Kris ✓ vl_homes, vl_posts), and posts round the Green.
// ║  · THE LIGHTHOUSE AND THE RIVER LIGHTS (Kris ✓ d_beam, lighthouse): the lighthouse on the shore nearest the village, its beam sweeping at
// ║    night; light posts along the river banks near the village.
// ║  · THE TITLE (Kris on take 6): the birds slower and their wings beating clearly (one bird painted, copied into a flock out of step); the fog
// ║    in the lower right now drifts (two layers of soft cloud scrolling at their own speeds); leaves of light falling from the Tree of Life;
// ║    the top-right mountains held still (the moving sky had been bending them); the in-between pose (both eyes, not straight at you) is the
// ║    resting pose as soon as its paintings are in (asked, r160).
// ═══════════════════════════════════════════════════════════════════════
var ZR160={ on:true };

// ── lights: barely breathing, on game time ──
if(typeof ZL159!=='undefined'){ ZL159.DEPTH=0.05; ZL159.WORLD={lo:0.35, hi:0.9}; ZL159.DUNGEON={lo:0.6, hi:1.6};
  var _fl159=ZL159.flick; ZL159.flick=function(o,L,i,tt,night,dng){ var t=(o.scene&&o.scene.time)?o.scene.time.now/1000:tt; return _fl159.call(this,o,L,i,t,night,dng); }; }

// ── the village at night: the green glows, lanterns everywhere ──
var ZV160={ on:true, GREEN_W:485, GREEN_A:0.45, POST_EVERY:4,
  POSTS:['lt7_lamps_1','lt7_lamps_2','lt7_lamps_3','lt7_lamps_4','lt7_lamps_5','lt7_lamps_6','lt7_lamps_7'],
  DOOR:['lt7_lanterns_2','lt7_lanterns_3','lt7_lanterns_5','lt7_lanterns_6','lt7_lanterns_7'],
  h:function(i){ var x=Math.sin(i*91.7+13.1)*43758.5453; return x-Math.floor(x); },
  Z:function(){ return typeof _scn==='function'?_scn():null; },
  // the Runestone Green's bright teal (the tree, its roots and the rune ring), blurred: a glow that shines through the night veil
  greenTex:function(ws){ var k='g160_green'; if(ws.textures.exists(k))return k; var Z=ZV160.Z(); if(!Z||!Z.has('rn_green'))return null;
    var S=Z.size('rn_green',0,{w:ZV160.GREEN_W}), W=Math.ceil(S.w)+24, H=Math.ceil(S.h)+24, c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d');
    try{ Z.draw(g,'rn_green',12+S.ax,12+S.ay,0,{w:ZV160.GREEN_W}); }catch(e){ return null; }
    var I=g.getImageData(0,0,W,H), d=I.data, n=0; for(var p=0;p<d.length;p+=4){ var r=d[p],gg=d[p+1],b=d[p+2], on=d[p+3]>0&&b>r+30&&gg>r+20&&(gg+b)>230; if(on){ d[p]=120; d[p+1]=255; d[p+2]=236; d[p+3]=Math.min(255,(gg+b-200)*1.4); n++; } else d[p+3]=0; }
    if(n<50)return null; g.putImageData(I,0,0); var c2=document.createElement('canvas'); c2.width=W; c2.height=H; var g2=c2.getContext('2d'); g2.filter='blur(6px)'; g2.drawImage(c,0,0); g2.filter='none'; g2.globalAlpha=0.7; g2.drawImage(c,0,0);
    ws.textures.addCanvas(k,c2); return k; },
  green:function(ws,n){ var Q=ws._v160||(ws._v160={}), wd=ws.wd; if(!wd||wd.spawnX===undefined)return;
    if(Q.green===undefined&&n>0.02){ var k=ZV160.greenTex(ws); Q.green=k?ws.add.image(wd.spawnX,wd.spawnY,k).setBlendMode(Phaser.BlendModes.ADD).setDepth(-4.5).setVisible(false):null; if(Q.green)Q.gmask=ws.make.image({x:0,y:0,key:k,add:false}); }
    if(!Q.green)return; var t=ws.time.now/1000, a=ZV160.GREEN_A*Math.min(1,n)*(0.82+0.18*Math.sin(t*0.9));      /* a slow breath, once every 7 s */
    Q.green.setVisible(n>0.02).setAlpha(a);
    var rt=ws._darkRT; if(rt&&rt.visible&&n>0.02&&Q.gmask){ Q.gmask.setAlpha(Math.min(1,0.8*n)); rt.erase(Q.gmask,wd.spawnX-rt.x,wd.spawnY-rt.y); Q.erased=1; } },
  // lanterns and lamp posts, placed once — round 177g (play-test): as soon as the world is up, by day too (they were placed on the first night, so every post and lantern in the village popped out of nowhere at the first dusk); their glow still lights only at night
  place:function(ws){ var Q=ws._v160||(ws._v160={}); if(Q.placed)return; var Z=ZV160.Z(); if(!Z||!Z.has(ZV160.POSTS[0])||!ws.wd||!ws.wd.buildings)return; Q.placed=1; Q.lamps=[];
    var TL=typeof TILE!=='undefined'?TILE:32, B=ws.wd.buildings.slice().sort(function(a,b){ return a.worldX-b.worldX||a.worldY-b.worldY; });
    var free=function(x,y){ var tx=Math.floor(x/TL), ty=Math.floor(y/TL), row=ws.tiles&&ws.tiles[ty]; if(!row)return false; var t=row[tx]; return !(t===T.BUILDING_WALL||t===T.DEEP_WATER||t===T.SHALLOW_WATER||t===T.TREE||t===T.ROCK||t===T.CLIFF||t===T.OCEAN||t===T.LARGE_BOULDER); };
    var add=function(id,x,y,kind){ if(!Z.has(id)||!free(x,y-4))return; var im=Z.image(ws,id,x,y,kind==='post'?0.95:0.6,typeof WR_DEPTH==='function'?WR_DEPTH(y):5); if(!im)return; im._v160=kind; Q.lamps.push(im); };
    B.forEach(function(b,i){ var dx=b.worldX+Math.floor(b.w/2)*TL+TL/2, dy=b.worldY+b.h*TL;
      add(ZV160.DOOR[Math.floor(ZV160.h(i)*ZV160.DOOR.length)],dx+TL*0.95,dy+6,'door');      /* the householder's lantern by the door */
      if(i%ZV160.POST_EVERY===0)add(ZV160.POSTS[Math.floor(ZV160.h(i+7)*ZV160.POSTS.length)],dx-TL*1.7,dy+TL*0.9,'post'); });      /* a lamp post at every fourth house */
    var wd=ws.wd; if(wd.spawnX!==undefined)for(var k=0;k<8;k++){ var a=k/8*Math.PI*2+0.2; add(ZV160.POSTS[k%ZV160.POSTS.length],wd.spawnX+Math.cos(a)*330,wd.spawnY+Math.sin(a)*300+40,'post'); }      /* round the Green, outside the stone ring */
    // their light: a warm glow over the lantern's head, through the veil
    Q.lamps.forEach(function(im,i){ var hy=im.y-im.displayHeight*(im._v160==='post'?0.78:0.62); im._v160g=ws.add.image(im.x,hy,'qf157_dot').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffc070).setDepth(11.21).setVisible(false); im._v160y=hy; im._v160i=i; }); },
  lamps:function(ws,n){ var Q=ws._v160; if(!Q||!Q.lamps)return; var cam=ws.cameras.main, V=cam.worldView, t=ws.time.now/1000, rt=ws._darkRT, hole=ws._holeImg;
    Q.lamps.forEach(function(im){ var g=im._v160g; if(!g)return; var inV=im.x>V.x-120&&im.x<V.right+120&&im._v160y>V.y-120&&im._v160y<V.bottom+120, on=n>0.02&&inV; g.setVisible(on); if(!on)return;
      var i=im._v160i, br=0.95+0.05*Math.sin(t*(0.4+ZV160.h(i)*0.5)+i), r=im._v160==='post'?150:100; g.setDisplaySize(r,r*0.8).setAlpha(0.55*Math.min(1,n)*br);
      if(rt&&rt.visible&&hole){ hole.setScale(r*0.55/128).setAlpha(0.55*Math.min(1,n)); rt.erase(hole,im.x-rt.x,im._v160y-rt.y); } }); }
};

// ── the lighthouse on the shore nearest the village, and light posts along the river banks ──
var ZLH160={ on:true, TOWER:'lh9_tower_a', DAY:'lh9_tower_day', POSTS:['lh9_post_1','lh9_post_2','lh9_post_3','lh9_post_4','lh9_post_5'], N_POSTS:8, BEAM:620,
  find:function(ws){ var wd=ws.wd, T0=ws.tiles; if(!wd||!T0||wd.spawnX===undefined)return null; var TL=typeof TILE!=='undefined'?TILE:32, sx=Math.floor(wd.spawnX/TL), sy=Math.floor(wd.spawnY/TL), H=T0.length, W=T0[0].length, best=null, river=[];
    for(var y=2;y<H-2;y+=2)for(var x=2;x<W-2;x+=2){ if(Math.abs(y-sy)>400||Math.abs(x-sx)>400)continue; var t=T0[y][x]; if(t===T.OCEAN||t===T.DEEP_WATER||t===T.SHALLOW_WATER||t===T.CLIFF||t===T.BUILDING_WALL||t===T.TREE)continue;
      var ocean=T0[y][x+2]===T.OCEAN||T0[y][x-2]===T.OCEAN||(T0[y+2]&&T0[y+2][x]===T.OCEAN)||(T0[y-2]&&T0[y-2][x]===T.OCEAN), d=Math.hypot(x-sx,y-sy);
      if(wd.islKey&&(t===T.BRIDGE||Math.abs(x-sx)<7))ocean=false;      /* Dec 27 (R-274): on an isle you start on the dock, so the nearest shore was the dock itself — the lighthouse stood on it, over you and the harbor master. It keeps to the shore beside the dock */
      if(ocean&&(!best||d<best[2]))best=[x,y,d];
      var riv=(T0[y][x+1]===T.DEEP_WATER||T0[y][x-1]===T.DEEP_WATER||T0[y][x+1]===T.SHALLOW_WATER||T0[y][x-1]===T.SHALLOW_WATER); var below=T0[y+1]&&T0[y+1][x]; if(below===T.DEEP_WATER||below===T.SHALLOW_WATER||below===T.OCEAN||t===T.BRIDGE)riv=false;      /* run 11 (seams, R-W3 lh9_post_2): a post's foot is its tile's lower edge — the tile below must be ground too, or it stands in the water */ if(riv&&d>14&&d<70)river.push([x,y,d]); }
    var posts=[]; river.sort(function(a,b){ return a[2]-b[2]; }).forEach(function(p){ if(posts.length>=ZLH160.N_POSTS)return; if(posts.every(function(q){ return Math.hypot(q[0]-p[0],q[1]-p[1])>9; }))posts.push(p); });
    return {tower:best, posts:posts}; },
  place:function(ws){ var Q=ws._lh160||(ws._lh160={}); if(Q.done)return; var Z=ZV160.Z(); if(!Z||!Z.has(ZLH160.TOWER))return; Q.done=1; var F=ZLH160.find(ws); if(!F)return; var TL=typeof TILE!=='undefined'?TILE:32;
    if(F.tower){ var x=F.tower[0]*TL+TL/2, y=F.tower[1]*TL+TL; Q.tower=Z.image(ws,ZLH160.TOWER,x,y,0.95,typeof WR_DEPTH==='function'?WR_DEPTH(y):5); if(Q.tower){ Q.head=[x,y-Q.tower.displayHeight*0.84];
        Q.beam=ws.add.image(Q.head[0],Q.head[1],ZLH160.beamTex(ws)).setOrigin(0,0.5).setBlendMode(Phaser.BlendModes.ADD).setDepth(11.23).setVisible(false); Q.glow=ws.add.image(Q.head[0],Q.head[1],'qf157_dot').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffd890).setDepth(11.23).setDisplaySize(220,220).setVisible(false); } }
    Q.posts=F.posts.map(function(p,i){ var x=p[0]*TL+TL/2, y=p[1]*TL+TL; var im=Z.image(ws,ZLH160.POSTS[i%ZLH160.POSTS.length],x,y,0.9,typeof WR_DEPTH==='function'?WR_DEPTH(y):5); if(im){ im._v160='post'; im._v160g=ws.add.image(x,y-im.displayHeight*0.75,'qf157_dot').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffc070).setDepth(11.21).setVisible(false); im._v160y=y-im.displayHeight*0.75; im._v160i=100+i; var VQ=ws._v160||(ws._v160={}); (VQ.lamps=VQ.lamps||[]).push(im); } return im; }); },
  beamTex:function(ws){ var k='lh160_beam'; if(ws.textures.exists(k))return k; var L=ZLH160.BEAM, c=document.createElement('canvas'); c.width=L; c.height=200; var g=c.getContext('2d');
    var gr=g.createLinearGradient(0,0,L,0); gr.addColorStop(0,'rgba(255,236,170,0.85)'); gr.addColorStop(0.5,'rgba(255,226,150,0.25)'); gr.addColorStop(1,'rgba(255,220,140,0)'); g.fillStyle=gr; g.beginPath(); g.moveTo(0,96); g.lineTo(L,0); g.lineTo(L,200); g.lineTo(0,104); g.closePath(); g.fill();
    ws.textures.addCanvas(k,c); return k; },
  tick:function(ws,n){ var Q=ws._lh160; if(!Q||!Q.beam)return; var on=n>0.05; Q.beam.setVisible(on); Q.glow.setVisible(on); if(!on)return; var t=ws.time.now/1000;
    Q.beam.setRotation(t*0.45).setAlpha(0.5*Math.min(1,n)); Q.glow.setAlpha(0.7*Math.min(1,n));      /* one sweep every 14 s */
    var rt=ws._darkRT, hole=ws._holeImg; if(rt&&rt.visible&&hole){ hole.setScale(2.2).setAlpha(0.8*Math.min(1,n)); rt.erase(hole,Q.head[0]-rt.x,Q.head[1]-rt.y); } }
};
(function(){ if(typeof ZQF157==='undefined'||!ZQF157.night)return; var n0=ZQF157.night; ZQF157.night=function(ws){ var r=n0.apply(this,arguments);
  try{ if(ZR160.on){ var n=ws._night||0; if(ZV160.on){ ZV160.place(ws); ZV160.green(ws,n); ZV160.lamps(ws,n); } if(ZLH160.on){ ZLH160.place(ws); ZLH160.tick(ws,n); } var rt=ws._darkRT; if(rt&&rt.visible&&n>0.02&&typeof ZENG!=='undefined')ZENG.rtDone(rt); } }catch(e){ if(!ZR160._w){ ZR160._w=1; console.warn('ZR160',e); } } return r; }; })();

// ── the title, take 7 ──
var ZT160={ on:true, B6:'assets/title/t160/',
  // the birds: one painted bird, a flock of five out of step, crossing slowly
  FLOCK:[[0,0,1],[-70,-26,0.86],[-70,30,0.9],[-140,-50,0.78],[-140,54,0.8]],
  plan:function(){ if(ZT160._p)return ZT160._p; var rb=ZT156.rng(16001); ZT160._p=ZT156.times(16002,3,5,12,function(rr){ return 19+rr()*7; }).map(function(e,i){ return {t0:e.t0,d:e.d,y:80+rb()*120,dir:i%2?-1:1,k:0.75+rb()*0.3}; }); return ZT160._p; },
  birds:function(c,dx,dy,s,t,BJ,BI){ var Q=ZT153._b5, J=Q&&Q.j&&Q.j.bird1; if(!J)return ZT159.birds(c,dx,dy,s,t,BJ,BI);
    if(!Q.im.bird1){ if(!Q._lb1){ Q._lb1=1; var im=new Image(); im.onload=function(){ Q.im.bird1=im; }; im.src=ZT153.B5+'bird1.webp'; } return; }
    var q=ZT156.at(ZT160.plan(),t); if(!q)return; var e=q.e, a=q.u/e.d, BIM=Q.im.bird1, kb=34/J.ch*e.k, w=J.cw*kb*s, h=J.ch*kb*s;
    var bx=e.dir>0?-300+a*(1536+600):1536+300-a*(1536+600), by=e.y+Math.sin(q.u*0.5)*10;
    ZT160.FLOCK.forEach(function(F,j){ var f=Math.floor(t*10*(0.9+j*0.05)+j*3.7)%12, ox=F[0]*e.dir, oy=F[1], ww=w*F[2], hh=h*F[2], bob=Math.sin((t*10*(0.9+j*0.05)+j*3.7)/12*Math.PI*2)*2;
      c.save(); c.translate(dx+(bx+ox)*s+(e.dir<0?ww:0),dy+(by+oy+bob)*s); if(e.dir<0)c.scale(-1,1); c.drawImage(BIM,f*J.cw,0,J.cw,J.ch,0,0,ww,hh); c.restore(); }); },
  // the fog in the lower right: two layers of soft cloud scrolling left at their own speeds, held to the lower right
  fogTex:function(){ if(ZT160._fog)return ZT160._fog; var c=document.createElement('canvas'); c.width=640; c.height=220; var g=c.getContext('2d'), r=ZT156.rng(16010);
    for(var i=0;i<70;i++){ var x=r()*640, y=60+r()*110, rr=30+r()*70; for(var k=-1;k<=1;k++){ var gr=g.createRadialGradient(x+k*640,y,0,x+k*640,y,rr); gr.addColorStop(0,'rgba(214,224,242,0.16)'); gr.addColorStop(1,'rgba(214,224,242,0)'); g.fillStyle=gr; g.fillRect(x+k*640-rr,y-rr,rr*2,rr*2); } }
    ZT160._fog=c; return c; },
  fog:function(c,dx,dy,s,t){ var F=ZT160.fogTex(), off=ZT160._off||(ZT160._off=document.createElement('canvas')), X0=900, Y0=800, W=636, H=224;
    off.width=W; off.height=H; var g=off.getContext('2d'); g.clearRect(0,0,W,H);
    [[11,1,0],[6.5,0.8,-28]].forEach(function(L){ var sh=((t*L[0])%640+640)%640; g.globalAlpha=L[1]; g.drawImage(F,-sh,L[2]); g.drawImage(F,640-sh,L[2]); });
    g.globalAlpha=1; g.globalCompositeOperation='destination-in'; var m=g.createRadialGradient(W*0.62,H*0.62,10,W*0.62,H*0.62,W*0.56); m.addColorStop(0,'rgba(0,0,0,1)'); m.addColorStop(0.6,'rgba(0,0,0,0.8)'); m.addColorStop(1,'rgba(0,0,0,0)');
    g.save(); g.scale(1,0.55); g.fillStyle=m; g.fillRect(0,0,W,H/0.55); g.restore(); g.globalCompositeOperation='source-over';
    c.save(); c.globalAlpha=0.9+0.1*Math.sin(t*0.3); c.drawImage(off,dx+X0*s,dy+Y0*s,W*s,H*s); c.restore(); },
  // leaves of light falling from the Tree of Life
  LEAVES:16, CANOPY:[600,250,300,140],
  leaves:function(c,dx,dy,s,t){ var C=ZT160.CANOPY; c.save(); c.globalCompositeOperation='lighter';
    for(var i=0;i<ZT160.LEAVES;i++){ var r=function(k){ var x=Math.sin((i*13+k)*12.9898)*43758.5453; return x-Math.floor(x); }, life=6+r(1)*4, u=((t+r(2)*life)%life)/life, cyc=Math.floor((t+r(2)*life)/life);
      var rr=function(k){ var x=Math.sin((i*13+k+cyc*7)*78.233)*43758.5453; return x-Math.floor(x); }, x0=C[0]+rr(3)*C[2], y0=C[1]+rr(4)*C[3], fall=120+rr(5)*90;
      var x=x0+Math.sin(u*Math.PI*3+i)*14+u*20, y=y0+u*fall, a=Math.min(1,u*5)*(1-u)*0.9, rot=Math.sin(u*Math.PI*4+i)*1.1;
      c.save(); c.translate(dx+x*s,dy+y*s); c.rotate(rot); c.fillStyle='rgba(120,255,232,'+(a*0.25)+')'; c.beginPath(); c.ellipse(0,0,6*s,4*s,0,0,Math.PI*2); c.fill();
      c.fillStyle='rgba(170,255,240,'+a+')'; c.beginPath(); c.ellipse(0,0,2.6*s,1.3*s,0,0,Math.PI*2); c.fill(); c.restore(); }
    c.restore(); },
  // the mountains in the top right, held still over the moving sky (tools/title/title160_hills.py)
  hills:function(c,dx,dy,s){ var Q=ZT160; if(!Q._hl){ Q._hl=1; var im=new Image(); im.onload=function(){ Q.hI=im; }; im.src=Q.B6+'hills.webp'; fetch(Q.B6+'hills.json').then(function(r){ return r.ok?r.json():null; }).then(function(j){ Q.hJ=j; }).catch(function(){}); }
    if(Q.hI&&Q.hJ)c.drawImage(Q.hI,dx+Q.hJ.x*s,dy+Q.hJ.y*s,Q.hJ.w*s,Q.hJ.h*s); },
  // the resting pose: the in-between one (g1) when its paintings are in, else d1
  pose:function(k,t,M,Q){ if(!M||!M.g||!ZT159.need(k,'g',Q))return ZT159.pose(k,t,M,Q); var P=ZT159.pose(k,t,M,Q), rest='g1';
    if(!P.fr2&&(P.fr==='d1'))return {fr:rest,fr2:null,fa:0};
    var mv=P.fr.charAt(0); if(mv==='g')return P; var q=ZT156.at(ZT159.plan()[k],t); if(!q)return {fr:rest,fr2:null,fa:0};
    var e=q.e, half=e.d/2, u=q.u, x=u<half?u/half:u<half+e.hold?1:Math.max(0,1-(u-half-e.hold)/half);      /* from the in-between pose into every movement, and back */
    if(x<ZT159.FADE)return {fr:rest,fr2:P.fr,fa:x/ZT159.FADE}; return P; }
};
(function(){ if(typeof ZT153==='undefined'||typeof ZT159==='undefined'||!ZT160.on)return; ZT153.birds=ZT160.birds; ZT153.pose=ZT160.pose; ZT159.fog=function(){};      /* the round-159 fog banks retire */
  var m0=ZT153.more; ZT153.more=function(c,dx,dy,s,t){ try{ ZT160.hills(c,dx,dy,s); }catch(e){} m0.apply(this,arguments); try{ ZT160.leaves(c,dx,dy,s,t); }catch(e){} };
  var b0=ZT153.beasts; if(b0)ZT153.beasts=function(c,dx,dy,s,t){ try{ ZT160.fog(c,dx,dy,s,t); }catch(e){} return b0.apply(this,arguments); }; })();

