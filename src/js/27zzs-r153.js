// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzs-r153.js — round 153: Kris's round-152 notes, the alphas that hold the keys, and the Glory room.
// ║  · THE TITLE, TAKE 3 (Kris on take 2: "the waterfalls moving are not like previous effects, which were better … the image is wavy
// ║    everywhere, which is bad … the fox and rabbit go in unrealistic loops, and still change size … the owl has a weird branch … the deer
// ║    appears and disappears … not make the animals move much, but have 2 realistic movements … the birds don't have enough frames … the only
// ║    OK thing is the fish jumping"): the picked painting itself (its animals as painted), with round 146's film where Kris liked it ("this is the digital
// ║    waterfall movement that is great! … the world tree things coming off the top … the aurora in the sky and the water"): the falls and lava
// ║    runs, the aurora in the sky and in the lake, the World Tree's motes — plus (his next note) the water round the isle rippling (the gems
// ║    held still), light running out along the roots and the rune-stones pulsing; the windmill's sails cut out and turned smoothly; the
// ║    painted fish's leap. (tools/title/title153_frames.py → assets/title/t153.) No animal loops, no deer, no birds yet. The animals' two small movements each (eating, grooming, a wing
// ║    stretch) are asked for as painted frames held to one size; they join the base only when they are in. Switch: ZT153.on (off until ✓).
// ║  · THE ALPHA KEEPS THE KEY (Kris ✓ hard_alpha): on each floor (not Hearthside) the strongest foe becomes the Keeper — bigger, tougher, a
// ║    name over its head and its guards about it; it carries what the floor locks away (the site's key if the floor has one, else the
// ║    cabinet's key). Beat it and it drops at your feet. Hurt badly, it runs for help.
// ║  · A WRONG STEP WAKES (Kris ✓ hard_wardens: 1 / 2 / 2): the wrong cap, lever or verse wakes that many foes near you.
// ║  · THE GLORY ROOM (Kris ✓, and: "remake the library main room as needed for the trophy room. probably an entry door at the back of the
// ║    library"): a door in the library's back wall; behind it the painted Glory room with its tapestry — every adventure site a roundel of
// ║    its own picture, its marks round it — the pedestal and, after a Ragnarök clear, the dragon trophy. Tab at the tapestry shows it whole.
// ║    The first time after your first cleared site, your twin tells you and walks you in.
// ═══════════════════════════════════════════════════════════════════════
// ── the title, take 3 ──
var ZT153={ on:false, BASE:'assets/title/t153/', idx:null, strips:{}, fish:true, RATE:[3,2.4,4,2,3,4,2.4,2],
  load:function(){ if(ZT153._l)return; ZT153._l=1; var M=ZT153.mill={}; ['bg','sa'].forEach(function(k){ var im=new Image(); im.onload=function(){ M[k]=im; }; im.src=ZT153.BASE+'mill/'+(k==='bg'?'mill_bg':'mill_sails')+'.webp'; }); fetch(ZT153.BASE+'mill/mill.json').then(function(r){ return r.ok?r.json():null; }).then(function(j){ M.j=j; }).catch(function(){}); fetch(ZT153.BASE+'index.json').then(function(r){ return r.ok?r.json():null; }).then(function(J){ if(!J)return; ZT153.idx=J; J.boxes.forEach(function(b){ var s=new Image(); s.onload=function(){ ZT153.strips[b.f]=s; }; s.src=ZT153.BASE+b.f; }); }).catch(function(){}); },
  draw:function(c,W,H,t){ var im=ZT146.img, J=ZT153.idx, IW=1536, IH=1024, s=Math.max(W/IW,H/IH), dx=(W-IW*s)/2, dy=(H-IH*s)*(window.ZTDY!==undefined?window.ZTDY:0.25); c.drawImage(im,dx,dy,IW*s,IH*s); if(!J)return;
    J.boxes.forEach(function(b,bi){ var S=ZT153.strips[b.f]; if(!S)return; var cc=b.c||J.n, X=dx+b.x*s, Y=dy+b.y*s, w=b.w*s, h=b.h*s;
      /* round 155 (Kris: "at the end of the 12 second loop, things pulse in a weird way … different things on different loop timers, and they go at
         different rates"): each part of the picture runs its own loop at its own pace — 2, 2.4, 3 or 4 s for its 20 frames — so nothing pulses
         together; every pace divides 24 s, so the whole title comes round again only after 24 s */
      var R=ZT153.RATE[bi%ZT153.RATE.length], T=t*J.n/R+bi*3.7, f0=Math.floor(T)%J.n, f1=(f0+1)%J.n, a=T-Math.floor(T);
      c.drawImage(S,(f0%cc)*b.w,Math.floor(f0/cc)*b.h,b.w,b.h,X,Y,w,h); c.save(); c.globalAlpha=a; c.drawImage(S,(f1%cc)*b.w,Math.floor(f1/cc)*b.h,b.w,b.h,X,Y,w,h); c.restore(); });
    // the windmill: its sails turn smoothly about the hub (one turn in 12 s), cut from the painting itself
    var Mi=ZT153.mill; if(Mi&&Mi.bg&&Mi.sa&&Mi.j){ var j=Mi.j; c.drawImage(Mi.bg,dx+j.x*s,dy+j.y*s,Mi.bg.width*s,Mi.bg.height*s); c.save(); c.translate(dx+j.hx*s,dy+j.hy*s); c.rotate((t%12)/12*Math.PI*2);      /* round 176c (Kris: "the windmill rotating clockwise"): it turned the other way */ c.drawImage(Mi.sa,(j.x-j.hx)*s,(j.y-j.hy)*s,Mi.sa.width*s,Mi.sa.height*s); c.restore(); }
    ZT153.more(c,dx,dy,s,t);
    // the fish (Kris: "the only OK thing")
    if(ZT153.fish&&typeof ZTL150!=='undefined'&&ZTL150.all&&ZTL150.all('tl_fish2_',6)){ var ft=(t+5)%12, fq=ZT153.leap?ZT153.leap(t):null; if(fq)ft=fq.u; if(ft<0.75){ var spots=[[640,640],[980,330],[470,430],[1080,560]], sp=fq?spots[fq.k%spots.length]:spots[Math.floor((t+5)/12)%spots.length], fid='tl_fish2_'+(Math.min(5,Math.floor(ft*8))+1), k2=36/(ZTL150.H('tl_fish2_3')||36); ZTL150.at(c,fid,dx+sp[0]*s,dy+sp[1]*s,ZTL150.H(fid)*k2*s,false); } } } };
// round 154 (Kris on take 3: "we now have none of the fox, hare, or owl moving. can we request an image with them removed and then add in loops
// with them moving? … the runes on the rune-stones should also be glowing, as well as the runes on the world tree. also great if we can add an
// exploding ember for the volcano"):
//  · the runes glow — a soft light made from the runes' own cyan (tools/title/title154_glow.py), breathing slowly over the six rune-stones, the
//    two on the isle and the Tree's trunk rune;
//  · the volcano bursts every 7 s: a flash in its mouth and ~28 embers thrown up that arc and fall back, cooling from yellow to red;
//  · the animals: once the painting without them (title3_base) and their two small movements each (tl3_<k>_a/b1…8) are in, each patch of the
//    painting where an animal sat is laid over from title3_base, and the animal stands there still, now and then playing one of its two
//    movements (8 frames forward and back, cross-faded). Until then the painted animals stay as they are.
ZT153.GLOW=true; ZT153.EMBER=true;
ZT153.more=function(c,dx,dy,s,t){ var G=ZT153.glowI;
  if(!ZT153._gl){ ZT153._gl=1; var im=new Image(); im.onload=function(){ ZT153.glowI=im; }; im.src=ZT153.BASE+'glow/runes.webp'; fetch(ZT153.BASE+'glow/glow.json').then(function(r){ return r.ok?r.json():null; }).then(function(j){ ZT153.glowJ=j; }).catch(function(){}); }
  var J=ZT153.glowJ;
  if(ZT153.GLOW&&G&&J){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.15+0.09*Math.sin(t*2*Math.PI/6)+0.03*Math.sin(t*2*Math.PI/2);      /* round 155 (Kris: "the runes not glow too much, cut it down some"): about half, breathing over 6 s */ c.drawImage(G,dx+J.runes[0]*s,dy+J.runes[1]*s,G.width*s,G.height*s); c.restore(); }
  if(ZT153.EMBER&&J&&J.mouth)ZT153.ember(c,dx,dy,s,t,J.mouth);
  ZT153.beasts(c,dx,dy,s,t); };
// the volcano's burst: all of it worked out from the time alone, so a recording is the same every time
ZT153.ember=function(c,dx,dy,s,t,M){ var P=8, k=Math.floor(t/P), u=t-k*P; if(ZT153.burst){ var Bq=ZT153.burst(t); if(!Bq)return; k=Bq.k; u=Bq.u; }      /* round 156: the bursts at their own times (ZT156) */ if(u>2.6)return; var mx=dx+M[0]*s, my=dy+M[1]*s;
  var rnd=function(i){ var x=Math.sin((k*97+i)*12.9898)*43758.5453; return x-Math.floor(x); };
  c.save(); c.globalCompositeOperation='lighter';
  if(u<0.6){ var fa=(u<0.12?u/0.12:1-(u-0.12)/0.48), r=26*s*(1+u); var g=c.createRadialGradient(mx,my,0,mx,my,r); g.addColorStop(0,'rgba(255,230,150,'+(0.75*fa)+')'); g.addColorStop(0.4,'rgba(255,140,40,'+(0.45*fa)+')'); g.addColorStop(1,'rgba(255,80,20,0)'); c.fillStyle=g; c.beginPath(); c.arc(mx,my,r,0,Math.PI*2); c.fill(); }
  for(var i=0;i<28;i++){ var t0=rnd(i)*0.35, life=1.3+rnd(i+50)*0.9, a=u-t0; if(a<0||a>life)continue; var ang=-Math.PI/2+(rnd(i+100)-0.5)*1.5, sp=(55+rnd(i+150)*95)*s, gr=95*s;
    var x=mx+Math.cos(ang)*sp*a, y=my+Math.sin(ang)*sp*a+0.5*gr*a*a, q=a/life, rr=(1.1+rnd(i+200)*1.6)*s*(1-q*0.5);
    var col=q<0.35?'255,236,160':q<0.7?'255,150,50':'220,70,30'; c.fillStyle='rgba('+col+','+(0.95*(1-q*q))+')'; c.beginPath(); c.arc(x,y,rr,0,Math.PI*2); c.fill();
    c.fillStyle='rgba(255,120,40,'+(0.25*(1-q))+')'; c.beginPath(); c.arc(x,y,rr*3,0,Math.PI*2); c.fill(); }
  c.restore(); };
// the animals, when their painting is in: the patch without them, then each still, now and then moving
// round 155: the animals from strips cut straight from the painted sheets (tools/title/title155_beasts.py → assets/title/t155): every frame the
// size and place the painter gave it, so nothing grows, shrinks or slides. The patch of the painting without them (title3_base) is laid where
// each sat; each holds its resting frame, then now and then plays one movement there and back (ping-pong, 8 frames a second, cross-faded).
// The birds cross the sky once every 24 s on their 12-frame wingbeat.
ZT153.ANIM={ hare:{per:8, ph:1.5, start:{a:8,b:1}}, fox:{per:12, ph:4.5, start:{a:8,b:1}}, owl:{per:12, ph:10, start:{a:1,b:8}} };
ZT153.B5='assets/title/t155/';
ZT153.beasts=function(c,dx,dy,s,t){ if(typeof ZTL150_BOX==='undefined')return; var Q=ZT153._b5;
  if(!Q){ Q=ZT153._b5={im:{}}; fetch(ZT153.B5+'beasts.json').then(function(r){ return r.ok?r.json():null; }).then(function(j){ Q.j=j; }).catch(function(){});
    ['hare_a','hare_b','fox_a','fox_b','owl_a','owl_b','birds'].forEach(function(n){ var im=new Image(); im.onload=function(){ Q.im[n]=im; }; im.src=ZT153.B5+n+'.webp'; });
    if(typeof ZCUT!=='undefined'&&ZCUT.painted){ var url=ZCUT.painted('title3_base'); if(url){ var nb=new Image(); nb.onload=function(){ Q.nb=nb; }; nb.src=url; } } return; }
  if(!Q.j||!Q.nb)return; var B=ZTL150_BOX, NB=Q.nb, fxs=NB.width/1536;
  ['hare','fox','owl'].forEach(function(k){ var b=B[k], M=Q.j[k]; if(!b||!M||!Q.im[k+'_a']||!Q.im[k+'_b'])return;
    var pad=14, X=b[0]-pad, Y=b[1]-pad, w=b[2]+pad*2, h=b[3]+pad*2, P=Q.patch=Q.patch||{};
    if(!P[k]){ try{ var cv=document.createElement('canvas'); cv.width=w; cv.height=h; var g=cv.getContext('2d'); g.drawImage(NB,X*fxs,Y*fxs,w*fxs,h*fxs,0,0,w,h);
        var m=g.createRadialGradient(w/2,h/2,Math.min(w,h)*0.32,w/2,h/2,Math.max(w,h)*0.55); m.addColorStop(0,'rgba(0,0,0,1)'); m.addColorStop(1,'rgba(0,0,0,0)'); g.globalCompositeOperation='destination-in'; g.fillStyle=m; g.fillRect(0,0,w,h); P[k]=cv; }catch(e){ P[k]=false; } }
    if(P[k])c.drawImage(P[k],dx+X*s,dy+Y*s,w*s,h*s);
    // which frame: the rest, or a movement there and back (2 s), every per seconds, the two movements in turn
    var A=ZT153.ANIM[k], u=(t+A.ph)%A.per, mv=Math.floor((t+A.ph)/A.per)%2?'b':'a', rest=M.rest, fr=rest, fr2=null, fa=0;
    if(ZT153.pose){ var Po=ZT153.pose(k,t,M,Q); fr=Po.fr; fr2=Po.fr2; fa=Po.fa; }      /* round 156: each animal on its own timetable (ZT156) */
    else if(u<2){ var st=A.start[mv], q=(u<1?u:2-u)*7.999, d=st===1?1:-1, i0=Math.floor(q), i1=Math.min(7,i0+1); fr=mv+(st+d*i0); fr2=mv+(st+d*i1); fa=q-i0; }
    var kk=b[3]/(M.foot-M.top)*(ZT153.BSIZE||1), cw=M.cw*kk*s, ch=M.ch*kk*s, x0=dx+(b[0]+b[2]/2)*s-M.fx*kk*s, y0=dy+(b[1]+b[3])*s-M.foot*kk*s;
    var cell=function(f,al){ var S=Q.im[k+'_'+f[0]], i=+f.slice(1)-1, p=(S&&S._pad)||0, pt=(S&&S._padT)||0, sk=(S&&S._k)||1; c.save(); c.globalAlpha*=al; c.drawImage(S,i*(M.cw+2*p)*sk,0,(M.cw+2*p)*sk,(M.ch+pt)*sk,x0-p*kk*s,y0-pt*kk*s,cw+2*p*kk*s,ch+pt*kk*s); c.restore(); };      /* _k: the strip's own scale (half size, r164) */      /* round 163: a video strip can be wider than the painted cell (_pad each side) */
    cell(fr,1); if(fr2&&fr2!==fr&&fa>0.02)cell(fr2,fa); });
  // the birds: a crossing every 24 s
  var BJ=Q.j.birds, BI=Q.im.birds; if(BJ&&BI&&ZT153.birds){ ZT153.birds(c,dx,dy,s,t,BJ,BI); BJ=null; }      /* round 156: the flocks at their own times (ZT156) */
  if(BJ&&BI){ var bt=(t+14)%24; if(bt<11){ var bx=-260+bt/11*(1536+520), by=120+Math.sin(bt*0.9)*14, f=Math.floor(t*10)%12, kb=70/BJ.ch;
      c.drawImage(BI,f*BJ.cw,0,BJ.cw,BJ.ch,dx+bx*s,dy+by*s,BJ.cw*kb*s,BJ.ch*kb*s); } } };
(function(){ if(typeof ZT146==='undefined')return; var d0=ZT146.draw; ZT146.draw=function(c,W,H){ if(ZT153.on&&ZT146.img){ ZT153.load(); try{ ZT153.draw(c,W,H,(typeof ZT153.clock==='function'?ZT153.clock():performance.now()/1000)); return; }catch(e){} } return d0.apply(this,arguments); }; })();
if(typeof ZTL150!=='undefined')ZTL150.on=false;      /* take 2 retired */

// ── the Keeper: the alpha holds the floor's key ──
var ZK153={ on:true, GUARDS:[0,2,3,3], HP:1.6, SCALE:1.18, FLEE:0.45,
  /* round 154 (Kris: "this is great, but we need to make sure it scales up per level"): each floor deeper the Keeper grows — +25 % health,
     +10 % hit, a little bigger (to 1.35×), and one more guard every second floor (at most two more) */
  HP_F:0.25, ATK_F:0.10, SCALE_F:0.04, SCALE_MAX:1.35, k:function(f){ f=Math.max(0,f||0); return {hp:ZK153.HP+ZK153.HP_F*f, atk:1+ZK153.ATK_F*f, sc:Math.min(ZK153.SCALE_MAX,ZK153.SCALE+ZK153.SCALE_F*f), g:Math.min(2,Math.floor(f/2))}; },
  init:function(sc){ var L=ZR151.lv(); if(!ZK153.on||L===0||!sc._pzO||!sc.monsters)return; var I=sc._initData||{}, KD=I._k153||(I._k153={}); if(KD[sc.floor]==='got')return;
    var held=null; sc._pzO.forEach(function(O){ if(!held&&O.o.t==='sitekey'&&!O.on)held=O; }); var kind=held?'sitekey':null;
    if(!kind){ var st=ZS147G.st(sc); if(!st.skey&&sc._pzO.some(function(O){ return O.o.t==='cab'&&!O.on; }))kind='cab'; }
    if(!kind)return;
    var M=sc.monsters.filter(function(m){ return m&&!m.dead&&m.hp>0&&!m.isBoss&&!m._r151ward&&!(m._m&&m._m.hidden); }); if(!M.length)return;
    var a=M.find(function(m){ return m.alpha; })||M.slice().sort(function(x,y){ return (y.maxHp||y.hp)-(x.maxHp||x.hp); })[0];
    a._k153=kind; a._k153O=held; var KF=ZK153.k(sc.floor); a.maxHp=Math.round((a.maxHp||a.hp)*KF.hp); a.hp=a.maxHp; if(a._hp!==undefined)a._hp=a.hp; if(a.atk)a.atk=Math.round(a.atk*KF.atk); a._k153k=KF; try{ if(a.cont)a.cont.setScale(a.cont.scaleX*KF.sc,a.cont.scaleY*KF.sc); }catch(e){}
    try{ a._k153t=domText(sc,a.x,a.y-46,'⚜ The Keeper',{fontSize:'9px',color:'#ffe08a',fontFamily:'Segoe UI',fontStyle:'bold',stroke:'#000',strokeThickness:3}).setOrigin(0.5).setDepth(9300); }catch(e){}
    M.filter(function(m){ return m!==a; }).sort(function(x,y){ return Math.hypot(x.x-a.x,x.y-a.y)-Math.hypot(y.x-a.x,y.y-a.y); }).slice(0,ZK153.GUARDS[L]+KF.g).forEach(function(g,i){ var an=i/(ZK153.GUARDS[L]+KF.g)*Math.PI*2; g.spawnX=a.x+Math.cos(an)*TILE*1.6; g.spawnY=a.y+Math.sin(an)*TILE*1.6; g._k153guard=1; });
    if(held){ held._k153held=true; held.on=true;      /* held by the Keeper: not there to take */ try{ if(held.im)held.im.setVisible(false); if(held.gl)held.gl.setVisible(false); }catch(e){} }
    sc._k153=a; KD[sc.floor]='kept';
    if(!sc._k153said){ sc._k153said=1; try{ showNotif('⚜ This floor\'s Keeper carries '+(kind==='sitekey'?(((ZS147G.rec(sc)||{}).key||{}).n||'the key'):'the cabinet\'s key')+'. Find it — it does not walk alone.','#ffe08a'); }catch(e){} } },
  tick:function(sc){ var a=sc._k153; if(!a)return; if(a._k153t){ if(a.dead||a.hp<=0){ a._k153t.destroy(); a._k153t=null; } else a._k153t.setPosition(a.x,a.y-46*(a.cont?Math.abs(a.cont.scaleY):1)); }
    if((a.dead||a.hp<=0)&&!a._k153drop){ a._k153drop=1; ZK153.drop(sc,a); return; }
    // hurt badly: it runs to its guards' far side and calls them
    if(!a._k153fled&&a.hp<a.maxHp*ZK153.FLEE&&a._m){ a._k153fled=1; try{ sc._floatText(a.x,a.y-30,'"To me!"','#ffd0a0'); }catch(e){} (sc.monsters||[]).forEach(function(m){ if(m!==a&&m._m&&!m.dead&&Math.hypot(m.x-a.x,m.y-a.y)<TILE*8){ m._m.aggro=true; m._m._chaseT=10; } });
      var away=Math.atan2(a.y-sc.py,a.x-sc.px); a._r151hold={x:a.x+Math.cos(away)*TILE*5,y:a.y+Math.sin(away)*TILE*5}; sc.time.delayedCall(2600,function(){ a._r151hold=null; }); } },
  drop:function(sc,a){ var I=sc._initData||{}, KD=I._k153||(I._k153={}); KD[sc.floor]='got';
    if(a._k153==='sitekey'&&a._k153O){ var O=a._k153O; O._k153held=false; O.on=false; O.x=a.x; O.y=a.y; try{ if(O.im){ O.im.setPosition(a.x,a.y).setVisible(true); } if(O.gl){ O.gl.setPosition(a.x,a.y-10).setVisible(true); } }catch(e){} try{ showNotif('⚜ The Keeper falls — it drops '+(((ZS147G.rec(sc)||{}).key||{}).n||'the key')+'. Take it.','#ffe08a'); }catch(e){} }
    else { ZS147G.st(sc)._k153akey=1; try{ showNotif('🗝 The Keeper falls — it drops a small key: the cabinet opens now.','#ffe08a'); }catch(e){} } } };
(function(){ if(typeof ZS147G==='undefined')return; var u0=ZS147G.use;
  ZS147G.use=function(sc,O){ try{ if(ZK153.on&&O&&O.o.t==='cab'&&sc._k153&&sc._k153._k153==='cab'&&!ZS147G.st(sc)._k153akey&&!ZS147G.st(sc).skey){ ZS147G.say('🔒 The cabinet is locked. Its key is with the floor\'s Keeper.','#ffb080'); return; }
      // a wrong step wakes foes near you (Wayfarer 1, Shieldbearer and Ragnarök 2)
      var st=ZS147G.st(sc), before=JSON.stringify(st.order||[])+'|'+Object.keys(st.done||{}).length; var r=u0.apply(this,arguments); ZK153.wrong(sc,O,st,before); return r; }catch(e){ return u0.apply(this,arguments); } }; })();
ZK153.WAKE=[0,1,2,2];
ZK153.wrong=function(sc,O,st,before){ var t=O&&O.o&&O.o.t, R=ZS147G.rec(sc)||{}; var wrong=(t==='pick'&&!O.o.right); if(!wrong)return; ZK153.wake(sc); };
ZK153.wake=function(sc){ var n=ZK153.WAKE[ZR151.lv()]||0; if(!n||!sc.monsters)return; var M=sc.monsters.filter(function(m){ return m&&!m.dead&&m.hp>0&&!m.isBoss&&m._m&&!m._m.aggro; }).sort(function(a,b){ return Math.hypot(a.x-sc.px,a.y-sc.py)-Math.hypot(b.x-sc.px,b.y-sc.py); }).slice(0,n);
  M.forEach(function(m){ m._m.aggro=true; m._m._chaseT=8; try{ sc._floatText(m.x,m.y-28,'!','#ff6040'); }catch(e){} }); if(M.length)try{ showNotif('⚠ The wrong one — something stirs nearby.','#ffb080'); }catch(e){} };
// the singing steps: a wrong note wakes them too (27zzg tick resets the order on a wrong step)
(function(){ if(typeof ZS147G==='undefined')return; var t0=ZS147G.tick; ZS147G.tick=function(sc,dt){ var st=ZS147G.pz(sc)?ZS147G.st(sc):null, n0=st&&st.order?st.order.length:0; var r=t0.apply(this,arguments);
    try{ if(st&&n0>0&&st.order&&st.order.length===0&&!st.solved)ZK153.wake(sc); if(ZK153.on&&ZS147G.pz(sc)){ if(sc._k153i!==sc.floor+'|'+(sc._site&&sc._site.id)){ sc._k153i=sc.floor+'|'+(sc._site&&sc._site.id); sc._k153=null; sc._k153said=0; ZK153.init(sc); } ZK153.tick(sc); } }catch(e){} return r; }; })();

// ── THE GLORY ROOM ──
var ZGR153={ on:true, LIBDOOR:false,      /* round 155 (Kris: "now we are going to have a separate hall for the glory items, not a doorway in the back of the library"): the library's back door is gone — the Hall of Deeds (27zzv) opens onto the Glory room */ W:1536, H:1024, TAP:[515,58,1025,240], PED:[767,318], DOOR_Y:0.93,
  // the walls and pillars of the painted room (painting px): where you cannot walk
  SOLID:[[0,0,1536,300],[0,0,210,1024],[1326,0,1536,1024],[255,250,440,590],[255,490,400,860],[1095,250,1280,590],[1136,490,1281,860],[690,240,845,380],[0,900,660,1024],[876,900,1536,1024]],
  has:function(ps){ return !!(ps&&ps.glory&&Object.keys(ps.glory).some(function(k){ return (ps.glory[k]||[]).length; })); },
  twin:function(ps){ return typeof ZTWIN!=='undefined'&&ZTWIN.other?ZTWIN.other(ps):{ch:'hero_f',name:'Zola'}; } };
// the library's back door
ZGR153.door=function(sc){ var m=sc._imap; if(!m)return null; var W=m.w, cx=Math.floor(W/2), best=null;
  [3,-3,2,-2,4,-4,1,-1,0].some(function(d){ var tx=cx+d; for(var ty=0;ty<m.h-2;ty++){ if(!mapSolid(m,tx,ty)){ if(ty>0&&Math.abs(tx*TILE+TILE/2-(sc.npcX||-999))>TILE*1.5){ best={tx:tx,ty:ty,x:tx*TILE+TILE/2,y:ty*TILE}; } return true; } } return false; });
  return best; };
ZGR153.doorTex=function(sc){ if(sc.textures.exists('gr153_door'))return 'gr153_door'; var c=document.createElement('canvas'); c.width=36; c.height=46; var g=c.getContext('2d');
  g.fillStyle='#3a2a1a'; g.beginPath(); g.moveTo(2,46); g.lineTo(2,16); g.quadraticCurveTo(18,-4,34,16); g.lineTo(34,46); g.fill(); g.fillStyle='#7a4a24'; g.beginPath(); g.moveTo(6,46); g.lineTo(6,18); g.quadraticCurveTo(18,2,30,18); g.lineTo(30,46); g.fill();
  g.strokeStyle='#4a2a14'; g.lineWidth=1.5; g.beginPath(); g.moveTo(18,8); g.lineTo(18,46); g.stroke(); g.fillStyle='#ffd86a'; g.beginPath(); for(var i=0;i<10;i++){ var a=-Math.PI/2+i*Math.PI/5, r=i%2?2.6:6; g.lineTo(18+Math.cos(a)*r,22+Math.sin(a)*r); } g.fill(); g.fillStyle='#e8c060'; g.fillRect(13,32,2,3); g.fillRect(21,32,2,3);
  sc.textures.addCanvas('gr153_door',c); return 'gr153_door'; };
setTimeout(function(){ if(typeof BuildingScene==='undefined')return; var P=BuildingScene.prototype, c0=P.create, k0=P._checkBuildingInteraction, s0=P._spawnPlayer;
  P.create=function(){ var r=c0.apply(this,arguments); try{ if(!ZGR153.on||!ZGR153.LIBDOOR||!this.building||this.building.type!=='library')return r; var D=this._gr153=ZGR153.door(this); if(!D)return r;
      var id=null; try{ var Z=_scn(); if(Z&&Z.has('int_glory_door'))id='int_glory_door'; }catch(e){}
      /* the library remade round its new door (Kris: "remake the library main room as needed … an entry door at the back"): the furniture
         standing against the back wall where the door goes (a tall bookshelf) is taken out, and the door stands in the wall, two tiles tall */
      var dh=TILE*2.1, dw=dh*0.78, R0={x:D.x-dw/2,y:D.y-dh,w:dw,h:dh}, self=this; this._gr153hid=[];
      this.children.list.slice().forEach(function(o){ if(o.type!=='Image'||!o.visible||o.depth>=9000||!o.texture||!/^spr_/.test(o.texture.key))return; var b=o.getBounds(); if(b.height>TILE*4||b.width>TILE*4)return;
        var ix=Math.min(b.right,R0.x+R0.w)-Math.max(b.x,R0.x), iy=Math.min(b.bottom,R0.y+R0.h)-Math.max(b.y,R0.y); if(ix>R0.w*0.3&&iy>R0.h*0.3&&b.bottom<=D.y+TILE*0.5){ o.setVisible(false); self._gr153hid.push(o); } });
      this._gr153im=id?_scn().image(this,id,D.x,D.y+2,1,D.y+2,{shadow:false}):this.add.image(D.x,D.y+2,ZGR153.doorTex(this)).setOrigin(0.5,1).setDepth(D.y+2);
      if(this._gr153im){ if(id&&this._gr153im.setDisplaySize){ var k=dh/Math.max(1,this._gr153im.displayHeight); this._gr153im.setScale(this._gr153im.scaleX*k); } else if(!id)this._gr153im.setScale(dh/46); }
      domText(this,D.x,D.y-TILE*2.35,'Glory',{fontSize:'9px',color:'#ffe08a',fontFamily:'Segoe UI',stroke:'#000',strokeThickness:2}).setOrigin(0.5).setDepth(9400);
      // the twin, the first time after the first cleared site
      var ps=this.worldScene.playerState; if(ZGR153.has(ps)&&!ps.gloryShown){ var O=ZGR153.twin(ps); try{ var im=this.add.image(D.x-TILE,D.y+TILE*1.2,'__WHITE').setOrigin(0.5,1); if(typeof ZAtlas!=='undefined'&&ZAtlas.set(im,O.ch,'idle','f',0)){ im.setScale(ZAtlas.heroK()*0.85).setDepth(D.y+TILE*1.2); this._gr153twin=im; } else im.destroy(); }catch(e){}
        var self=this; this.time.delayedCall(700,function(){ try{ (typeof ZDLG!=='undefined'?ZDLG.say(O.name,'There — the new door at the back. They\'ve woven something for us. Come and see!',{id:O.ch}):showNotif('💬 '+O.name+': "There — the new door at the back. They\'ve woven something for us. Come and see!"','#ffe9a8')); }catch(e){} }); } }catch(e){ console.warn('gr153 door',e); } return r; };
  P._spawnPlayer=function(){ var r=s0.apply(this,arguments); try{ var d=this.scene.settings.data||{}; if(d.fromGlory&&this.building&&this.building.type==='library'){ var D=ZGR153.door(this)||null; if(D){ this.bx=D.x; this.by=D.y+TILE*1.2; this.bCont.setPosition(this.bx,this.by); } } }catch(e){} return r; };
  P._checkBuildingInteraction=function(){ var D=this._gr153; if(D&&ZGR153.on){ var near=Math.hypot(this.bx-D.x,this.by-(D.y+TILE*0.6))<TILE*1.3; if(near){ var ps=this.worldScene.playerState, open=ZGR153.has(ps);
        this.interactPrompt.setText(open?'[Tab] The Glory room':'The door is locked — clear an adventure site first').setVisible(true).setPosition(this.bx,this.by-34);
        if(open&&Phaser.Input.Keyboard.JustDown(this.keys.TAB)){ this.scene.launch('GloryRoom',{building:this.building,worldScene:this.worldScene}); this.scene.stop('Building'); } return; } }
    return k0.apply(this,arguments); }; },0);
// the room itself
class GloryRoomScene extends Phaser.Scene{
  constructor(){ super('GloryRoom'); }
  init(d){ this.building=d.building; this.worldScene=d.worldScene; }
  create(){ var self=this, W=ZGR153.W, H=ZGR153.H, ps=this.worldScene.playerState, cam=this.cameras.main; cam.setBackgroundColor('#06080c'); cam.setBounds(0,0,W,H);
    var fit=Math.min(this.scale.width/W,this.scale.height/H); cam.setZoom(Math.max(fit,0.55)*1.35);
    var src=typeof ZCUT!=='undefined'&&ZCUT.painted&&ZCUT.painted('room_glory'); if(src){ if(this.textures.exists('gr153_bg'))this.add.image(0,0,'gr153_bg').setOrigin(0,0).setDepth(-10); else { this.load.image('gr153_bg',src); this.load.once('complete',function(){ self.add.image(0,0,'gr153_bg').setOrigin(0,0).setDepth(-10); }); this.load.start(); } }
    this._tapestry(); this._pedestal();
    var x=W/2, y=H*0.86, cont=this.add.container(x,y).setDepth(y); cont.add(this.add.ellipse(0,11,16,5,0x000000,.3)); this.bSprite=_heroAddSprite(this,cont,12); cont.setScale(1.9); this.bWalkSt=_heroNewState('up'); this.bCont=cont; this.bx=x; this.by=y;
    cam.startFollow(cont,true,0.12,0.12);
    this.keys=this.input.keyboard.addKeys({UP:'UP',DOWN:'DOWN',LEFT:'LEFT',RIGHT:'RIGHT',W:'W',A:'A',S:'S',D:'D',TAB:Phaser.Input.Keyboard.KeyCodes.TAB}); this.input.keyboard.on('keydown-TAB',function(e){ e.preventDefault(); });
    this.prompt=domText(this,x,y,'',{fontSize:'12px',color:'#ffff88',fontFamily:'Segoe UI',stroke:'#000',strokeThickness:3}).setOrigin(0.5).setDepth(9500);
    domText(this,W/2,H*0.985,(this.building&&this.building.type==='hall')?'▼ Out to the village':'▼ Back to the library',{fontSize:'12px',color:'#ffd890',fontFamily:'Segoe UI',stroke:'#000',strokeThickness:3}).setOrigin(0.5,1).setDepth(9300);
    document.getElementById('hud').style.display='';
    if(!ps.gloryShown){ ps.gloryShown=1; var O=ZGR153.twin(ps); try{ var im=this.add.image(W/2-90,H*0.5,'__WHITE').setOrigin(0.5,1); if(typeof ZAtlas!=='undefined'&&ZAtlas.set(im,O.ch,'idle','b',0)){ im.setScale(ZAtlas.heroK()*1.9).setDepth(H*0.5); } else im.destroy(); }catch(e){}
      [['Look — the tapestry. They wove our first quest into it!',600],['Every place we clear goes up here, and the harder the way we take, the brighter its marks.',4200],['One day, if we ever beat a place at Ragnarök… the dragon cup goes on that pedestal.',7800]].forEach(function(L){ self.time.delayedCall(600,function(){ try{ if(typeof ZDLG!=='undefined')ZDLG.say(O.name,L[0],{id:O.ch}); else (typeof ZDLG!=='undefined'?ZDLG.say(O.name,''+L[0]+'',{id:O.ch}):showNotif('💬 '+O.name+': "'+L[0]+'"','#ffe9a8')); }catch(e){} }); }); } }      /* round 166 (Kris: "it should be the standard dialogue banner at the bottom of the screen … showing the NPC talking to you"): the twin's three lines in the dialogue box, one after another */
  _sites(){ var wd=this.worldScene.wd; return (typeof ZGLORY!=='undefined'?ZGLORY.sites(wd):[]).slice().sort(function(a,b){ return (a.section||1)-(b.section||1); }); }
  _tapestry(){ var self=this, S=this._sites(), T=ZGR153.TAP, n=Math.max(1,S.length), cols=Math.ceil(Math.sqrt(n*(T[2]-T[0])/(T[3]-T[1]))), rows=Math.ceil(n/cols), cw=(T[2]-T[0])/cols, ch=(T[3]-T[1])/rows, r=Math.min(cw,ch)*0.36, ps=this.worldScene.playerState, G=ps.glory||{};
    var Z=typeof _scn==='function'?_scn():null;
    S.forEach(function(s,i){ var cx=T[0]+cw*(i%cols+0.5), cy=T[1]+ch*(Math.floor(i/cols)+0.5), marks=G[s.id]||[];
      if(marks.length){ var key='gr153_s_'+s.id; if(!self.textures.exists(key)){ var u=ZSS152.pic(self.worldScene,s); if(u){ var im=new Image(); im.onload=function(){ var c=document.createElement('canvas'), D=64; c.width=D; c.height=D; var g=c.getContext('2d'); g.beginPath(); g.arc(D/2,D/2,D/2,0,Math.PI*2); g.clip(); g.fillStyle='#2a1a28'; g.fillRect(0,0,D,D); var k=Math.min(D/im.width,D/im.height)*0.95; g.drawImage(im,(D-im.width*k)/2,(D-im.height*k)/2+2,im.width*k,im.height*k); if(!self.textures.exists(key))self.textures.addCanvas(key,c); if(self.sys)self.add.image(cx,cy,key).setDisplaySize(r*2,r*2).setDepth(-9); }; im.src=u; } } else self.add.image(cx,cy,key).setDisplaySize(r*2,r*2).setDepth(-9); }
      if(Z&&Z.has(marks.length?'gl_roundel':'gl_roundel_dim')){ var fr=Z.image(self,marks.length?'gl_roundel':'gl_roundel_dim',cx,cy+r*1.12,1,-8.9,{shadow:false}); if(fr){ var k=(r*2.3)/(fr._zw||fr.displayWidth); fr.setScale(fr.scaleX*k); fr.y=cy+fr.displayHeight/2; } }
      else self.add.circle(cx,cy,r,0x000000,0).setStrokeStyle(2,marks.length?0xe8c878:0x6a5a5a).setDepth(-8.9);
      marks.slice().sort().forEach(function(d,j){ var a=-Math.PI/2+(j-(marks.length-1)/2)*0.7, mx=cx+Math.cos(a)*r*1.25, my=cy+Math.sin(a)*r*1.25, id='glory_a'+(d+1); if(Z&&Z.has(id)){ var mi=Z.image(self,id,mx,my+r*0.22,1,-8.8,{shadow:false}); if(mi){ var kk=(r*0.62)/(mi._zw||mi.displayWidth); mi.setScale(mi.scaleX*kk); mi.y=my+mi.displayHeight/2; } } }); }); }
  _pedestal(){ var Z=typeof _scn==='function'?_scn():null, ps=this.worldScene.playerState, G=ps.glory||{}, rag=Object.keys(G).some(function(k){ return (G[k]||[]).indexOf(3)>=0; }), P=ZGR153.PED;
    if(rag&&Z&&Z.has('gl_trophy')){ var t=Z.image(this,'gl_trophy',P[0],P[1]-6,1,P[1],{shadow:false}); if(t){ t.setScale(t.scaleX*1.6); this.tweens.add({targets:t,y:t.y-4,duration:1800,yoyo:true,repeat:-1,ease:'Sine.inOut'}); } }
    var n=[0,0,0,0]; Object.keys(G).forEach(function(k){ (G[k]||[]).forEach(function(d){ n[d]++; }); });
    domText(this,P[0],P[1]+70,n.map(function(c,i){ return ZGLORY.EMO[i]+' '+c; }).join('   '),{fontSize:'14px',color:'#ffe9a8',fontFamily:'Segoe UI',stroke:'#000',strokeThickness:3}).setOrigin(0.5).setDepth(9400); }
  _solid(x,y){ var S=ZGR153.SOLID; for(var i=0;i<S.length;i++){ var R=S[i]; if(x>R[0]&&x<R[2]&&y>R[1]&&y<R[3])return true; } return false; }
  update(_,ms){ var dt=Math.min(0.05,ms/1000), k=this.keys, spd=190, vx=0, vy=0; if(k.LEFT.isDown||k.A.isDown)vx=-spd; if(k.RIGHT.isDown||k.D.isDown)vx=spd; if(k.UP.isDown||k.W.isDown)vy=-spd; if(k.DOWN.isDown||k.S.isDown)vy=spd; if(vx&&vy){ vx*=.707; vy*=.707; }
    var nx=this.bx+vx*dt, ny=this.by+vy*dt, doorX=Math.abs(nx-ZGR153.W/2)<100; if(!this._solid(nx,this.by)||(doorX&&this.by>880))this.bx=nx; if(!this._solid(this.bx,ny)||(Math.abs(this.bx-ZGR153.W/2)<100&&ny>880))this.by=ny;
    this.bCont.setPosition(this.bx,this.by).setDepth(this.by); if(this.bWalkSt){ this.bWalkSt.dir=_heroDirFromVel(vx,vy,this.bWalkSt.dir); _heroAnimate(this,this.bSprite,this.bWalkSt,vx,vy,dt,0,0); }
    var nearT=this.by<400&&this.bx>460&&this.bx<1080; this.prompt.setText(nearT?'[Tab] Look at the tapestry':'').setPosition(this.bx,this.by-70).setVisible(nearT);
    if(nearT&&Phaser.Input.Keyboard.JustDown(k.TAB))ZGR153.view(this.worldScene);
    if(this.by>ZGR153.H*ZGR153.DOOR_Y&&!this._out){ this._out=1; if(this.building&&this.building.type==='hall'){ ZHALL155.leave(this); return; } this.scene.launch('Building',{building:this.building,worldScene:this.worldScene,fromGlory:true}); this.scene.stop('GloryRoom'); } } }
// Tab at the tapestry: the whole of it, every site with its marks (and the ones still to weave)
// a site's name for the tapestry (the island castles have none of their own on the world's list)
ZGR153.nm=function(s){ if(s.name)return s.name; try{ var C=typeof CASTLE_ISLANDS!=='undefined'&&s.castle&&CASTLE_ISLANDS[s.castle]; if(C)return C.castleName||(C.castle?String(C.castle).split('_').map(function(w){ return w.charAt(0).toUpperCase()+w.slice(1); }).join(' '):String(C.name).replace(' Isle','')+' Castle'); if(s.type==='harbor'&&typeof _islName==='function')return _islName(s.section+(s.isle||'a')); }catch(e){} return (typeof MAIN_QUEST_DEFS!=='undefined'&&MAIN_QUEST_DEFS[s.type]&&MAIN_QUEST_DEFS[s.type].title)||'A site'; };
ZGR153.view=function(ws){ var ps=ws.playerState, G=ps.glory||{}, S=ZGLORY.sites(ws.wd), RN=typeof WM_REGION_NAMES!=='undefined'?WM_REGION_NAMES:{}; var o=document.createElement('div'); o.id='gr153v';
  o.style.cssText='position:fixed;inset:0;z-index:2000;background:rgba(10,6,10,.92);overflow:auto;padding:24px;font-family:Segoe UI,sans-serif;color:#eee';
  var by={}; S.forEach(function(s){ (by[s.section||1]=by[s.section||1]||[]).push(s); });
  o.innerHTML='<div style="max-width:980px;margin:0 auto"><h2 style="font-family:Georgia;color:#ffe9a8;margin:0 0 4px">The Tapestry of the Quests</h2><div style="color:#aab;margin-bottom:12px">Each place you have cleared, and the marks of the ways you have beaten it. Esc to close.</div>'+
    Object.keys(by).map(function(q){ return '<h3 style="color:#c8b8ff;margin:14px 0 6px">'+(RN[q]||('Realm '+q))+'</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">'+by[q].map(function(s){ var m=G[s.id]||[], u=m.length?ZSS152.pic(ws,s):null;
      return '<div style="text-align:center;background:#1a1218;border:1px solid '+(m.length?'#c8a050':'#3a3038')+';border-radius:10px;padding:8px;opacity:'+(m.length?1:0.45)+'"><div style="height:80px;display:flex;align-items:center;justify-content:center">'+(u?'<img src="'+u+'" style="max-height:80px;max-width:120px">':'<span style="color:#665">not yet woven</span>')+'</div><div style="font-size:12px;margin:4px 0">'+ZGR153.nm(s)+'</div><div>'+m.slice().sort().map(function(d){ return ZGLORY.mark(d+1,22); }).join(' ')+'</div></div>'; }).join('')+'</div>'; }).join('')+'</div>';
  document.body.appendChild(o); var k=function(e){ if(e.key==='Escape'||e.key==='Tab'){ e.preventDefault(); o.remove(); document.removeEventListener('keydown',k,true); } }; document.addEventListener('keydown',k,true); o.addEventListener('click',function(){ o.remove(); document.removeEventListener('keydown',k,true); }); };
// add the scene to the running game; the twin's word the first time a site is cleared
setTimeout(function(){ try{ if(typeof game!=='undefined'&&game.scene&&!game.scene.getScene('GloryRoom'))game.scene.add('GloryRoom',GloryRoomScene,false); }catch(e){ console.warn('gr153 scene',e); } },0);
setTimeout(function(){ if(typeof WorldScene==='undefined')return; var P=WorldScene.prototype, u0=P.update; P.update=function(){ var r=u0.apply(this,arguments); try{ var ps=this.playerState; if(ps&&!ps.gloryInvite&&ZGR153.has(ps)&&!game.scene.isActive('Dungeon')){ ps.gloryInvite=1; var O=ZGR153.twin(ps); (typeof ZDLG!=='undefined'?ZDLG.say(O.name,'Our first place cleared! The elders have woven it into the tapestry in the Hall of Deeds — let\'s go and see when we\'re back in the village!',{id:O.ch}):showNotif('💬 '+O.name+': "Our first place cleared! The elders have woven it into the tapestry in the Hall of Deeds — let\'s go and see when we\'re back in the village!"','#ffe9a8')); } }catch(e){} return r; }; },0);
