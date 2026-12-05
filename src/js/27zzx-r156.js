// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzx-r156.js — round 156: Kris's notes on round 155's side-by-sides.
// ║  · THE TITLE, take 5 (Kris: "we need more movements for the animals, though, and not be on a single strict loop. let's create minimum 3
// ║    movements for them, and put them on a more randomized timer … let's build out to a 60 second loop"): one 60 s timetable, drawn by
// ║    lot once (a fixed seed, so every recording is the same) — each animal rests and moves at uneven times (3.5–9.5 s apart), in one of
// ║    its movements, never the same twice running, at its own speed, sometimes holding at the far end; the volcano, the fish and the birds
// ║    the same. Third movement: the painted one when it comes in (tl4_<animal>_c, asked this round); until then a "glance" (the first
// ║    half of a movement, held, and back).
// ║  · THE FEAST HALL, lighter (Kris: "it's a bit dark in the room. let's make it lighter, and i like that the orbs in godot are light up
// ║    and seem to be a light source"; on the hall's lighting: "i like the lighting in the left better"): today's look kept, lifted a
// ║    little, and the orbs made a light: their own bright parts glow and breathe, and a soft pool of their light lies on the floor round
// ║    them. Off in the game (ZFH156.on) until Kris picks it.
// ║  · THE VILLAGE AT NIGHT (Kris: "need way more light sources now!"): on top of round 155's dusk, a lantern at every door, the windows
// ║    lit, lamp posts along the ways out of the green and braziers round it. A Lab prototype (ZV156), off in the game.
// ═══════════════════════════════════════════════════════════════════════
var ZT156={ on:true, LOOP:60, SEED:156,
  rng:function(seed){ var a=seed>>>0; return function(){ a=(a+0x6D2B79F5)>>>0; var t=Math.imul(a^(a>>>15),1|a); t=(t+Math.imul(t^(t>>>7),61|t))^t; return ((t^(t>>>14))>>>0)/4294967296; }; },
  // the timetable of one thing: start times with gaps between lo and hi seconds, each lasting dur(r), all inside the loop
  times:function(seed,first,lo,hi,dur,hold){ var r=ZT156.rng(seed), out=[], t=first+r()*2; while(true){ var d=dur(r), h=hold?hold(r):0; if(t+d+h>ZT156.LOOP-0.4)break; out.push({t0:t,d:d,hold:h,r:r()}); t+=d+h+lo+r()*(hi-lo); } return out; },
  plan:function(){ if(ZT156._p)return ZT156._p; var P=ZT156._p={}, L=ZT156.LOOP;
    ['hare','fox','owl'].forEach(function(k,i){ var r=ZT156.rng(ZT156.SEED*7+i*31), last=null;
      P[k]=ZT156.times(ZT156.SEED+i*101,1+i*1.7,3.5,9.5,function(rr){ return 1.6+rr()*1.2; },function(rr){ return rr()<0.4?0.4+rr()*0.8:0; }).map(function(e){
        var opts=['a','b','c'].filter(function(m){ return m!==last; }), mv=opts[Math.floor(r()*opts.length)]; last=mv;
        return {t0:e.t0,d:e.d,mv:mv,hold:e.hold}; }); });
    P.burst=ZT156.times(ZT156.SEED+500,2,4,10,function(){ return 2.6; });
    P.leap=ZT156.times(ZT156.SEED+600,4,6,14,function(){ return 0.75; });
    var rb=ZT156.rng(ZT156.SEED+700); P.birds=ZT156.times(ZT156.SEED+701,3,4,9,function(rr){ return 9+rr()*4; }).map(function(e,i){ return {t0:e.t0,d:e.d,y:90+rb()*110,dir:i%2?-1:1,k:0.8+rb()*0.35,wob:0.6+rb()*0.6}; });      /* every other flock flies the other way */
    return P; },
  at:function(list,t){ var u=t%ZT156.LOOP; for(var i=list.length-1;i>=0;i--){ var e=list[i]; if(u>=e.t0)return u-e.t0<(e.d+(e.hold||0))?{e:e,i:i,u:u-e.t0}:null; } return null; },
  // the frame for one animal at time t: the rest, or one movement out and back (holding at the far end when hold > 0)
  pose:function(k,t,M,Q){ var A=ZT153.ANIM[k], rest=M.rest, q=ZT156.at(ZT156.plan()[k],t); if(!q)return {fr:rest,fr2:null,fa:0};
    var e=q.e, mv=e.mv, glance=false; if(mv==='c'){ if(M.c&&Q){ if(!Q.im[k+'_c']&&!Q['_c'+k]){ Q['_c'+k]=1; var im=new Image(); im.onload=function(){ Q.im[k+'_c']=im; }; im.src=ZT153.B5+k+'_c.webp'; } if(!Q.im[k+'_c'])mv='a'; } else { mv='a'; glance=true; } }
    var st=mv==='c'?(M.cs||1):A.start[mv], half=e.d/2, u=q.u, x;      // x: 0 (rest end) … 1 (far end)
    if(u<half)x=u/half; else if(u<half+e.hold)x=1; else x=Math.max(0,1-(u-half-e.hold)/half);
    x=x*x*(3-2*x); if(glance)x*=0.5;
    var qf=x*7.999, d=st===1?1:-1, i0=Math.floor(qf), i1=Math.min(7,i0+1); return {fr:mv+(st+d*i0),fr2:mv+(st+d*i1),fa:qf-i0}; },
  burst:function(t){ var q=ZT156.at(ZT156.plan().burst,t); return q?{k:q.i,u:q.u}:null; },
  leap:function(t){ var q=ZT156.at(ZT156.plan().leap,t); return q?{k:q.i,u:q.u}:{k:0,u:99}; },
  birds:function(c,dx,dy,s,t,BJ,BI){ var q=ZT156.at(ZT156.plan().birds,t); if(!q)return; var e=q.e, a=q.u/e.d, kb=70/BJ.ch*e.k, f=Math.floor(t*10*e.wob+q.i*3)%12;
    var bx=e.dir>0?-260+a*(1536+520):1536+260-a*(1536+520), by=e.y+Math.sin(q.u*0.9)*14, w=BJ.cw*kb*s, h=BJ.ch*kb*s;
    c.save(); c.translate(dx+bx*s+(e.dir<0?w:0),dy+by*s); if(e.dir<0)c.scale(-1,1); c.drawImage(BI,f*BJ.cw,0,BJ.cw,BJ.ch,0,0,w,h); c.restore(); }
};
if(ZT156.on&&typeof ZT153!=='undefined'){ ZT153.BSIZE=0.85;      /* round 157 (Kris: "ideally make them a little smaller") */ ZT153.pose=ZT156.pose; ZT153.burst=ZT156.burst; ZT153.leap=ZT156.leap; ZT153.birds=ZT156.birds; }

// ── the feast hall, lighter, the orbs a light ──
var ZFH156={ on:true,      /* round 157: Kris ✓ r156-feast */ LIFT:1.1, POOL:{r:330, a:0.26, col:0xffe6a8}, ORB:{a:0.75, pulse:0.2, per:4},
  build:function(sc){ if(sc._fh156||!sc._orbIm)return; var o=sc._orbIm, A=Phaser.BlendModes.ADD; ZFX156.tex(sc); var S=sc._fh156={};
    // the room a little brighter (kept today's colours)
    var cam=sc.cameras.main; if(cam.filters){ try{ var cm=cam.filters.internal.addColorMatrix(); cm.colorMatrix.brightness(ZFH156.LIFT); S.cm=cm; }catch(e){} }
    // a pool of the orbs' light on the floor, and their own glow
    S.pool=sc.add.image(o.x,o.y+40,'fx156_dot').setBlendMode(A).setTint(ZFH156.POOL.col).setDisplaySize(ZFH156.POOL.r*2.2,ZFH156.POOL.r*1.2).setAlpha(ZFH156.POOL.a).setDepth(-9);
    S.aura=sc.add.image(o.x,o.y,'fx156_dot').setBlendMode(A).setTint(0xfff4d0).setDisplaySize(ZFH156.POOL.r*1.3,ZFH156.POOL.r*1.0).setAlpha(0.22).setDepth((o.depth||0)-0.5);
    try{ if(o.texture&&o.texture.key){ var c=document.createElement('canvas'), src=o.texture.getSourceImage(), W=src.width, H=src.height; c.width=W; c.height=H; var g=c.getContext('2d'); g.drawImage(src,0,0); var I=g.getImageData(0,0,W,H), d=I.data;
        for(var p=0;p<d.length;p+=4){ var mx=Math.max(d[p],d[p+1],d[p+2]); if(d[p+3]<80||mx<200)d[p+3]=0; }
        g.putImageData(I,0,0); var PD=30, c2=document.createElement('canvas'); c2.width=W+PD*2; c2.height=H+PD*2; var g2=c2.getContext('2d'); g2.filter='blur(12px)'; g2.drawImage(c,PD,PD); g2.drawImage(c,PD,PD); g2.drawImage(c,PD,PD); g2.filter='none'; g2.globalCompositeOperation='destination-out'; g2.drawImage(src,PD,PD); g2.globalCompositeOperation='source-over';      /* the light shines OUT of the orbs: only the halo outside them (a glow over them washed the gods' faces out) */
        if(sc.textures.exists('fh156_orbglow'))sc.textures.remove('fh156_orbglow'); sc.textures.addCanvas('fh156_orbglow',c2);
        S.glow=sc.add.image(o.x,o.y,'fh156_orbglow').setOrigin((o.originX*W+PD)/(W+PD*2),(o.originY*H+PD)/(H+PD*2)).setScale(o.scaleX,o.scaleY).setBlendMode(A).setDepth((o.depth||0)+0.5); } }catch(e){}
    if(sc._orbGlow)sc._orbGlow.setAlpha(0.45); },
  tick:function(sc,t){ var S=sc._fh156; if(!S)return; var o=sc._orbIm; if(!o||!o.scene){ return; } var b=0.5+0.5*Math.sin(t*Math.PI*2/ZFH156.ORB.per), n=ZFX156.fbm(t*0.7);
    if(S.glow){ S.glow.setPosition(o.x,o.y); S.glow.setAlpha(ZFH156.ORB.a+ZFH156.ORB.pulse*(b-0.5)*2); }
    S.aura.setPosition(o.x,o.y).setAlpha(0.18+0.08*b); S.pool.setAlpha(ZFH156.POOL.a*(0.85+0.15*b+0.05*n)); },
  clear:function(sc){ var S=sc._fh156; if(!S)return; ['pool','aura','glow'].forEach(function(k){ if(S[k])S[k].destroy(); }); if(S.cm){ try{ sc.cameras.main.filters.internal.remove(S.cm); }catch(e){} } sc._fh156=null; }
};
(function(){ if(typeof FeastHallScene==='undefined')return; var P=FeastHallScene.prototype, u0=P.update;
  P.update=function(time,ms){ var r=u0.apply(this,arguments); try{ if(ZFH156.on){ if(!this._fh156)ZFH156.build(this); ZFH156.tick(this,time/1000); } }catch(e){} return r; }; })();

// ── the village at night: many more lights ──
var ZV156={ on:false, DOOR:{r:110,i:1.1,col:'#ffc070'}, WIN:{r:70,i:0.7,col:'#ffd890'}, POST_EVERY:3, RING:{n:0,R:9.5}, CLEAR:10, RUNE:{i:1.8,r:1.4},      /* round 157 (Kris: "i like all the lights from the buildings, but let's make the runes glow enough to not need the braziers, or add more street lamps. i dont' like the outside braziers"): no braziers, a lamp post every 3 tiles (was 5), the rune-stones' light ×1.8 and 1.4× wider */      /* no posts on the green's rune circle (about 8 tiles across) */
  inB:function(B,x,y,m){ m=m||0; return B.some(function(b){ return x>b.worldX-m&&x<b.worldX+b.w*TILE+m&&y>b.worldY-m&&y<b.worldY+b.h*TILE+m; }); },
  build:function(ws){ if(ws._v156||typeof ZFX156==='undefined'||!ZFX156.v4())return; var S=ws._v156={L:[]}; ZFX156.tex(ws); if(typeof ZLOOK!=='undefined'&&ZLOOK.dusk)ZLOOK.dusk(ws); (ws._zldL||[]).forEach(function(o){ if(o.w||!o.l)return; o.i*=ZV156.RUNE.i; o.l.radius*=ZV156.RUNE.r; });
    var B=(ws.wd&&ws.wd.buildings)||[], A=Phaser.BlendModes.ADD, Zs=typeof _scn==='function'?_scn():null, hall=B.find(function(b){ return b.type==='hall'; });
    var vx=hall?hall.worldX+27*TILE:ws.player.x, vy=hall?hall.worldY+4*TILE:ws.player.y;
    // no new Phaser lights (a camera draws at most 16, and the dusk's own lamps and rune-stones need theirs): every new light is drawn
    // light: a soft pool on the ground and a glow round the flame, flickering — as many as wanted, almost free
    var light=function(x,y,o,halo,depth){ var L={x:x,y:y,i:o.i,ph:Math.random()*50,fire:!!o.fire}; if(o.real){ try{ L.l=ws.lights.addLight(x,y,o.r,ZFX156.hex(o.col),o.i); L.l.z=50; }catch(e){} }
      L.pool=ws.add.image(x,y+o.r*0.35,'fx156_dot').setBlendMode(A).setTint(ZFX156.hex(o.col)).setDisplaySize(o.r*2.0,o.r*1.1).setAlpha(0.3*o.i).setDepth(-5); L.pa=0.3*o.i;
      if(halo){ L.h=ws.add.image(x,y,'fx156_dot').setBlendMode(A).setTint(ZFX156.hex(o.col)).setDisplaySize(o.r*0.7,o.r*0.7).setAlpha(0.5).setDepth(depth||y+1); } S.L.push(L); return L; };
    B.forEach(function(b){ var dx=b.worldX+Math.floor(b.w/2)*TILE+TILE/2, dy=b.worldY+b.h*TILE;
      // a lantern by the door
      light(dx+TILE*0.9,dy-TILE*1.1,ZV156.DOOR,true);
      // the windows lit: a warm square of light on the front, either side of the door
      [0.22,0.78].forEach(function(f){ if(b.w<4)return; var wx=b.worldX+b.w*TILE*f, wy=dy-TILE*1.6; var w=ws.add.rectangle(wx,wy,TILE*0.4,TILE*0.45,0xffcf7a,0.32).setBlendMode(A).setDepth(dy+0.5); S.L.push({o:w,ph:Math.random()*50}); light(wx,wy+TILE*0.6,ZV156.WIN,false); }); });
    // lamp posts on the ways from the green to each door, and braziers round the green
    var post=function(x,y){ if(ZV156.inB(B,x,y,TILE*0.6))return; var im=Zs&&Zs.has('vp_lamppost')?Zs.image(ws,'vp_lamppost',x,y,1,y):null; S.L.push({o:im}); light(x,y-76*(Zs?Zs.K:1),{r:120,i:1.0,col:'#ffd27a'},true,y+1); };
    B.forEach(function(b){ var tx=b.worldX+Math.floor(b.w/2)*TILE+TILE/2, ty=b.worldY+b.h*TILE+TILE, d=Math.hypot(tx-vx,ty-vy), n=Math.floor(d/(TILE*ZV156.POST_EVERY));
      for(var i=1;i<n;i++){ if(d*i/n<TILE*ZV156.CLEAR)continue; var f=i/n, x=vx+(tx-vx)*f, y=vy+(ty-vy)*f, px=-(ty-vy)/d*TILE*1.4, py=(tx-vx)/d*TILE*1.4; post(x+px*(i%2?1:-1),y+py*(i%2?1:-1)); } });
    for(var k=0;k<ZV156.RING.n;k++){ var a=k/ZV156.RING.n*Math.PI*2+0.2, x=vx+Math.cos(a)*ZV156.RING.R*TILE, y=vy+Math.sin(a)*ZV156.RING.R*TILE*0.8; if(ZV156.inB(B,x,y,TILE))continue;
      var bid=['brazier','cf_brazier','pz_brazier_on','fd_night_brazier'].find(function(i){ return Zs&&Zs.has(i); }), bz=bid?Zs.image(ws,bid,x,y,1,y):null; S.L.push({o:bz});
      var L=light(x,y-TILE*0.9,{r:170,i:1.3,col:'#ffa64d',fire:true},true,y+1); L.fire=true;
      if(bz){ var fy=y-bz.displayHeight*0.78; L.fl=[0,1,2].map(function(q){ var tg=ws.add.image(x+(q-1)*5,fy,'fx156_tear').setOrigin(0.5,1).setBlendMode(A).setDepth(y+0.5).setDisplaySize(q===1?13:9,q===1?24:16); return {o:tg,sx:tg.scaleX,sy:tg.scaleY,ph:q*2.1+L.ph}; }); try{ L.em=ws.add.particles(x,y-TILE*1.1,'fx156_dot',{x:{min:-6,max:6},lifespan:{min:600,max:1300},speedY:{min:-55,max:-25},speedX:{min:-8,max:8},scale:{start:0.35,end:0},alpha:{start:0.9,end:0},tint:[0xffe080,0xff9040],frequency:150,blendMode:'ADD'}).setDepth(y+0.6); }catch(e){} } }
    if(typeof ZLOOK!=='undefined'&&ZLOOK.litAll)ZLOOK.litAll(ws,[true,0.6,1/3]); },
  tick:function(ws,t){ var S=ws._v156; if(!S)return; S.L.forEach(function(L){ if(L.i===undefined)return; var n=ZFX156.fbm(t*(L.fire?3.1:1.3)+L.ph), f=L.fire?0.78+0.32*n:0.9+0.12*n; if(L.l)L.l.intensity=L.i*f; if(L.pool)L.pool.setAlpha(L.pa*f); if(L.h)L.h.setAlpha(0.35+0.25*n); (L.fl||[]).forEach(function(p){ var m=ZFX156.fbm(t*3.3+p.ph); p.o.setScale(p.sx*(0.85+0.3*m),p.sy*(0.8+0.45*m)); p.o.rotation=(m-0.5)*0.25; }); }); }
};
(function(){ if(typeof WorldScene==='undefined')return; var P=WorldScene.prototype, u0=P.update;
  P.update=function(time,ms){ var r=u0.apply(this,arguments); try{ if(ZV156.on&&this.player){ if(!this._v156)ZV156.build(this); ZV156.tick(this,time/1000); } }catch(e){} return r; }; })();
