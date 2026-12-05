// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzb-r159.js — round 159: Kris's notes on rounds 157–158, and the new paintings.
// ║  · THE TITLE (Kris: "give each animal 6 different movement types … the owl need to move its head only, and more often … should also not
// ║    look straight at you as the default … the fox … make it look around more often … birds need to flap their wings"): three more painted
// ║    movements each (d, e, f, from sc_tl157_*, cut by tools/title/title155_beasts.py), the pose held between movements is now d1 (looking
// ║    away), the owl moves mostly its head (d, e, f) and more often, the fox looks round more often; the new wingbeat for the birds, played
// ║    faster. And the fog in the lower right drifting, the volcano's smoke rising and flowing (both drawn, no new painting).
// ║  · THE VILLAGE LIGHTS (Kris: "the lights are pulsing way too quick, too much, and not diffuse enough, and should have different cadences
// ║    and rhythms"): each light now breathes on its own two slow rhythms (one every 4–12 s, a softer one every 2–5 s), about a fifth as deep as
// ║    before, and its glow is drawn 1.35× wider and a little fainter (more diffuse). Dungeon torches the same, a little livelier.
// ║  · THE AURORA ONLY ON THE WATER (Kris: "let's only have the aurora reflect off water, not at the top of the screen by default at night"):
// ║    the curtains at the top of the screen are gone; the aurora is drawn into the lakes, rivers and sea you can see, rippled, its edges soft.
// ║  · DUNGEONS HALFWAY (Kris: "before is too dark, now is a bit too light. you are also emitting too much light"): the auto-exposure aims at
// ║    29 (was 52), the dark where no light reaches is deeper (the light map 0.76, was 0.6 — this also hides the glow that crept round wall
// ║    corners), and the light you carry is smaller and softer (r 280, i 0.75).
// ═══════════════════════════════════════════════════════════════════════

// ── lights: slower, softer, each its own rhythm ──
var ZL159={ on:true, WIDE:1.35, FAINT:0.82, DEPTH:0.14, WORLD:{lo:0.52, hi:1.55}, DUNGEON:{lo:0.9, hi:2.4},
  h:function(i,k){ var x=Math.sin(i*127.1+k*311.7)*43758.5453; return x-Math.floor(x); },
  flick:function(o,L,i,tt,night,dng){ var R=dng?ZL159.DUNGEON:ZL159.WORLD, r1=R.lo+ZL159.h(i,1)*(R.hi-R.lo)*0.5, r2=R.lo*2.2+ZL159.h(i,2)*(R.hi-R.lo), p1=ZL159.h(i,3)*6.28, p2=ZL159.h(i,4)*6.28;
    if(!o._d159){ o._d159=1; o.setScale(o.scaleX*ZL159.WIDE,o.scaleY*ZL159.WIDE); }
    var d=ZL159.DEPTH*(0.6+0.8*(o._flicker||0.5)), w=0.65*Math.sin(tt*r1+p1)+0.35*Math.sin(tt*r2+p2);
    o.setAlpha(L.a*0.8*ZL159.FAINT*(1-d+d*w)*(1+0.5*night)); }
};

// ── the aurora: only in the water ──
var ZAW159={ on:true, RES:4, EVERY:90, A:{1:0.55, 2:0.6, 3:1, 4:0.2, 5:0.9},
  water:function(t){ return typeof T!=='undefined'&&(t===T.SHALLOW_WATER||t===T.DEEP_WATER||t===T.LILY||t===T.REED||t===T.OCEAN||t===T.REEF); },
  tick:function(ws){ var n=ws._night||0, Q=ws._qf157; if(!Q)return; if(Q.aur)Q.aur.forEach(function(a){ a.setVisible(false); });      /* no curtains in the sky */
    var R=ws._aw159; if(n<0.02||!ws.tiles||!ws.textures.exists('qf157_aur')){ if(R)R.im.setVisible(false); return; }
    var cam=ws.cameras.main, W=Math.ceil(cam.width/ZAW159.RES), H=Math.ceil(cam.height/ZAW159.RES);
    if(!R||R.W!==W||R.H!==H){ if(R){ try{ R.im.destroy(); ws.textures.remove(R.key); }catch(e){} } var key='aw159_'+(++ZAW159._n||(ZAW159._n=1)), ct=ws.textures.createCanvas(key,W,H);
      R=ws._aw159={key:key,ct:ct,W:W,H:H,m:document.createElement('canvas'),last:-1e9}; R.im=ws.add.image(0,0,key).setOrigin(0,0).setScrollFactor(0).setDepth(11.2).setBlendMode(Phaser.BlendModes.ADD).setDisplaySize(cam.width,cam.height); }
    var now=ws.time.now; R.im.setVisible(true); if(now-R.last<ZAW159.EVERY)return; R.last=now;
    var V=cam.worldView, TL=typeof TILE!=='undefined'?TILE:32, tx0=Math.floor(V.x/TL)-1, ty0=Math.floor(V.y/TL)-1, tw=Math.ceil(V.width/TL)+3, th=Math.ceil(V.height/TL)+3, m=R.m;
    if(m.width!==tw||m.height!==th){ m.width=tw; m.height=th; } var mg=m.getContext('2d'), id=mg.createImageData(tw,th), d=id.data, any=false;
    for(var y=0;y<th;y++){ var row=ws.tiles[ty0+y]; if(!row)continue; for(var x=0;x<tw;x++){ if(ZAW159.water(row[tx0+x])){ var p=(y*tw+x)*4; d[p]=d[p+1]=d[p+2]=255; d[p+3]=255; any=true; } } }
    var g=R.ct.getContext(); g.clearRect(0,0,W,H); if(!any){ R.ct.refresh(); return; } mg.putImageData(id,0,0);
    // the aurora, upside down and rippled: strips of the curtain picture, each nudged sideways by a slow wave
    var src=ws.textures.get('qf157_aur').getSourceImage(), sec=ws.currentSection?ws.currentSection():1, s=(ZAW159.A[sec]||0.5)*Math.min(1,n), t=now/1000, k=cam.zoom/ZAW159.RES;
    g.save(); g.globalAlpha=0.7*s*(0.8+0.2*Math.sin(t*0.21)); var hw=src.width/2, off=((t*6+V.x*0.08)%hw+hw)%hw, sh=4;
    for(var yy=0;yy<H;yy+=sh){ var dx=Math.sin(yy*0.35+t*1.3)*2.2, fq=(((yy+V.y*k*0.15)/H)%2+2)%2, sy=(0.72-0.44*(fq<1?fq:2-fq))*src.height; g.drawImage(src,off,Math.max(0,Math.min(src.height-2,sy)),hw,2,dx-2,yy,W+4,sh); }
    g.restore();
    // kept only where there is water (the tile mask, enlarged smoothly so the edges are soft)
    g.save(); g.globalCompositeOperation='destination-in'; g.imageSmoothingEnabled=true; g.drawImage(m,(tx0*TL-V.x)*k,(ty0*TL-V.y)*k,tw*TL*k,th*TL*k); g.restore(); R.ct.refresh(); }
};
(function(){ if(typeof ZQF157==='undefined'||!ZQF157.night)return; var n0=ZQF157.night; ZQF157.night=function(ws){ var r=n0.apply(this,arguments); try{ if(ZAW159.on&&ZQF157.part.aurora)ZAW159.tick(ws); }catch(e){ if(!ZAW159._w){ ZAW159._w=1; console.warn('ZAW159',e); } } return r; }; })();

// ── dungeons: halfway between round 156's dark and round 157's light; you carry less light ──
if(typeof ZQF157!=='undefined'&&ZQF157.EXPO){ ZQF157.EXPO.target=29; ZQF157.EXPO.lo=0x363c4c; }
if(typeof ZFX156!=='undefined'){ ZFX156.AMB=0.76; if(ZFX156.HERO){ ZFX156.HERO.r=280; ZFX156.HERO.i=0.75; } }
if(typeof ZQF157!=='undefined'&&ZQF157.UNDER){ ZQF157.UNDER.heroMin=270; }

// ── the title: six movements each, resting looking away; drawn fog and smoke ──
var ZT159={ on:true, MV:['a','b','c','d','e','f'],
  // how often, and which movements (the owl mostly its head: d, e, f)
  GAP:{hare:[3.5,8], fox:[2.2,5.5], owl:[1.8,4.5]}, DUR:{hare:[1.6,1.2], fox:[1.5,1.1], owl:[1.2,0.8]}, W:{hare:[1,1,1,1,1,1], fox:[1,1,1,1.4,1.4,1.2], owl:[0.25,0.25,0.4,1.6,1.6,1.4]},
  FADE:0.14, BIRD_FPS:15,
  plan:function(){ if(ZT159._p)return ZT159._p; var P=ZT159._p={}, Z=ZT156;
    ['hare','fox','owl'].forEach(function(k,i){ var r=Z.rng(159*7+i*31), last=null, G=ZT159.GAP[k], D=ZT159.DUR[k], Wt=ZT159.W[k];
      P[k]=Z.times(159+i*101,0.8+i*1.3,G[0],G[1],function(rr){ return D[0]+rr()*D[1]; },function(rr){ return rr()<0.35?0.4+rr()*0.8:0; }).map(function(e){
        var tot=0, opts=[]; ZT159.MV.forEach(function(m,j){ if(m!==last){ opts.push([m,Wt[j]]); tot+=Wt[j]; } }); var x=r()*tot, mv=opts[0][0]; for(var q=0;q<opts.length;q++){ x-=opts[q][1]; if(x<=0){ mv=opts[q][0]; break; } } last=mv;
        return {t0:e.t0,d:e.d,mv:mv,hold:e.hold}; }); });
    return P; },
  need:function(k,m,Q){ var n=k+'_'+m; if(Q.im[n])return true; if(!Q['_l'+n]){ Q['_l'+n]=1; var im=new Image(); im.onload=function(){ Q.im[n]=im; }; im.src=ZT153.B5+n+'.webp'; } return false; },
  pose:function(k,t,M,Q){ if(!M||!M.def)return ZT156.pose(k,t,M,Q); var rest='d1';
    if(!ZT159.need(k,'d',Q))return ZT156.pose(k,t,M,Q);      /* until d is in, the round-156 timetable */
    var q=ZT156.at(ZT159.plan()[k],t); if(!q)return {fr:rest,fr2:null,fa:0};
    var e=q.e, mv=e.mv; if(mv==='c'&&!M.c)mv='a'; if(!ZT159.need(k,mv,Q))return {fr:rest,fr2:null,fa:0};
    var A=ZT153.ANIM[k], st=mv==='c'?(M.cs||1):(mv==='a'||mv==='b')?A.start[mv]:1, half=e.d/2, u=q.u, x;
    if(u<half)x=u/half; else if(u<half+e.hold)x=1; else x=Math.max(0,1-(u-half-e.hold)/half);
    x=x*x*(3-2*x); var d=st===1?1:-1;
    // a, b and c rest in another pose: they fade in from d1 (and back to it) over the first and last bit of the movement
    if(mv<'d'&&x<ZT159.FADE)return {fr:rest,fr2:mv+st,fa:x/ZT159.FADE};
    var xx=mv<'d'?(x-ZT159.FADE)/(1-ZT159.FADE):x, qf=xx*7.999, i0=Math.floor(qf), i1=Math.min(7,i0+1); return {fr:mv+(st+d*i0),fr2:mv+(st+d*i1),fa:qf-i0}; },
  birds:function(c,dx,dy,s,t,BJ,BI){ var q=ZT156.at(ZT156.plan().birds,t); if(!q)return; var e=q.e, a=q.u/e.d, kb=70/BJ.ch*e.k*0.9, f=Math.floor(t*ZT159.BIRD_FPS*(0.85+e.wob*0.3)+q.i*5)%12;
    var bx=e.dir>0?-260+a*(1536+520):1536+260-a*(1536+520), by=e.y+Math.sin(q.u*0.9)*14, w=BJ.cw*kb*s, h=BJ.ch*kb*s;
    c.save(); c.translate(dx+bx*s+(e.dir<0?w:0),dy+by*s); if(e.dir<0)c.scale(-1,1); c.drawImage(BI,f*BJ.cw,0,BJ.cw,BJ.ch,0,0,w,h); c.restore(); },
  // the fog in the lower right: wide soft banks drifting slowly to the left and back, thinning and thickening
  FOG:[[1180,930,300,70,0.16,0.0],[1380,980,340,60,0.14,2.1],[1020,990,260,50,0.12,4.2],[1460,880,220,55,0.1,1.3]],
  fog:function(c,dx,dy,s,t){ c.save(); ZT159.FOG.forEach(function(F,i){ var x=F[0]+Math.sin(t*0.07+F[5])*60, y=F[1]+Math.sin(t*0.11+F[5]*1.7)*6, a=F[4]*(0.75+0.25*Math.sin(t*0.19+F[5]));
      var X=dx+x*s, Y=dy+y*s, rx=F[2]*s, ry=F[3]*s, g=c.createRadialGradient(X,Y,0,X,Y,rx); g.addColorStop(0,'rgba(200,214,236,'+a+')'); g.addColorStop(0.55,'rgba(190,204,230,'+(a*0.55)+')'); g.addColorStop(1,'rgba(180,196,224,0)');
      c.fillStyle=g; c.save(); c.translate(X,Y); c.scale(1,ry/rx); c.translate(-X,-Y); c.beginPath(); c.arc(X,Y,rx,0,Math.PI*2); c.fill(); c.restore(); }); c.restore(); },
  // the volcano's smoke: a steady column of soft puffs rising from the mouth, drifting with the wind, widening and thinning — flowing like the falls
  SMOKE:{n:18, life:9, rise:46, drift:22, r0:7, r1:38, a:0.26},
  smoke:function(c,dx,dy,s,t,M){ var S=ZT159.SMOKE, mx=dx+M[0]*s, my=dy+(M[1]-4)*s; c.save();
    for(var i=0;i<S.n;i++){ var age=((t+i*S.life/S.n)%S.life), q=age/S.life, sd=Math.sin(i*12.9898)*43758.5453, rr=sd-Math.floor(sd);
      var x=mx+(S.drift*q*q*1.6+Math.sin(age*0.8+i)*4*q+(rr-0.5)*6)*s, y=my-S.rise*age*s*(1-q*0.35), r=(S.r0+(S.r1-S.r0)*Math.sqrt(q))*s, a=S.a*Math.min(1,q*6)*(1-q)*(1-q);
      var g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,'rgba(92,80,82,'+a+')'); g.addColorStop(0.6,'rgba(84,74,78,'+(a*0.5)+')'); g.addColorStop(1,'rgba(80,70,74,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); }
    c.restore(); }
};
(function(){ if(typeof ZT153==='undefined'||typeof ZT156==='undefined'||!ZT159.on)return; ZT153.pose=ZT159.pose; ZT153.birds=ZT159.birds;
  var m0=ZT153.more; ZT153.more=function(c,dx,dy,s,t){ var J=ZT153.glowJ; try{ if(J&&J.mouth)ZT159.smoke(c,dx,dy,s,t,J.mouth); }catch(e){} m0.apply(this,arguments); };
  var b0=ZT153.beasts; if(b0)ZT153.beasts=function(c,dx,dy,s,t){ try{ ZT159.fog(c,dx,dy,s,t); }catch(e){} return b0.apply(this,arguments); }; })();      /* the fog behind the animals */
