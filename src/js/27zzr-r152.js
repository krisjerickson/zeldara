// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzr-r152.js — round 152: Kris's round-151 notes.
// ║  · THE TITLE IN LAYERS, again (Kris: "the sizes of these change throughout … something is still behind the fox … the animals should do
// ║    something, not just shift around, they need to move around a bit. except for the owl … the windmill needs to end in the same position
// ║    … choppy, needs to be more frames … the waterfalls from the digital effect was good. lets try that again … make the water ripple
// ║    digitally … the aurora looks bad. let's see if we can make this move digitally"):
// ║      – the base: the fox's and the hare's ghosts painted over (tl_base, cloned from the grass and rocks beside them);
// ║      – every animal at one steady scale (each frame at its own painted size × one factor), cross-faded between frames;
// ║      – the hare hops off a few steps and back, the fox trots along the meadow and back, the owl stays on its branch;
// ║      – the sails turn once every 12 s, smoothly, always returning to where they started;
// ║      – drawn live, from masks cut from the base (assets/title/t151, tools/title/title151_masks.py): the lake ripples, the aurora sways and
// ║        shimmers in the sky and in its reflection, and bright streaks run down every waterfall (and the lava fall) — no painted frames.
// ║    Switch: ZTL150.on (still off until Kris ✓ the recording in the Lab).
// ║  · THE SPRINT, BY KIND (Kris: "some sprint for longer, some shorter, some get winded, some don't … thematic to the type of monster").
// ║  · THE WARDENS, LESS SET (Kris: "it shouldn't be so prescriptive. some wardens get more or less monsters to join").
// ║  · GOLD (Kris ✓ "cut where it piles up" and ✓ "cleared sites keep no purses").
// ═══════════════════════════════════════════════════════════════════════
// ── the live title effects ──
var ZT151={ on:true, BASE:'assets/title/t151/', I:null, img:{}, L:null, ok:false,
  load:function(){ if(ZT151._l)return; ZT151._l=1; fetch(ZT151.BASE+'index.json').then(function(r){ return r.ok?r.json():null; }).then(function(J){ if(!J)return; ZT151.I=J; var all=['water','refl','sky'].map(function(k){ return J[k]; }).concat(J.falls), n=all.length;
      all.forEach(function(d){ var im=new Image(); im.onload=function(){ ZT151.img[d.f]=im; if(--n===0)ZT151.ok=true; }; im.onerror=function(){ n--; }; im.src=ZT151.BASE+d.f; }); }).catch(function(){}); },
  // a layer: the base's own pixels under a mask (made once)
  layer:function(base,d){ var c=document.createElement('canvas'); c.width=d.w; c.height=d.h; var g=c.getContext('2d'); g.drawImage(base,d.x,d.y,d.w,d.h,0,0,d.w,d.h); g.globalCompositeOperation='destination-in'; g.drawImage(ZT151.img[d.f],0,0); return c; },
  streaks:function(d){ var w=d.w, h=d.h*2, c=document.createElement('canvas'); c.width=w; c.height=h; var g=c.getContext('2d'), lava=d.k==='lava';
    for(var x=0;x<w;x+=2){ for(var k=0;k<3;k++){ var y=Math.random()*h, len=6+Math.random()*16, gr=g.createLinearGradient(0,y,0,y+len); gr.addColorStop(0,lava?'rgba(255,170,60,0)':'rgba(255,255,255,0)'); gr.addColorStop(0.6,lava?'rgba(255,220,120,0.85)':'rgba(255,255,255,0.8)'); gr.addColorStop(1,lava?'rgba(255,170,60,0)':'rgba(220,245,255,0)'); g.fillStyle=gr; g.fillRect(x,y,1.6,len); } }
    g.drawImage(c,0,-d.h); return c; },
  build:function(base){ var J=ZT151.I; ZT151.L={ water:ZT151.layer(base,J.water), refl:ZT151.layer(base,J.refl), sky:ZT151.layer(base,J.sky), falls:J.falls.map(function(d){ return {d:d,st:ZT151.streaks(d),tmp:document.createElement('canvas')}; }) }; },
  rows:function(c,P,lay,d,step,fx){ var s=P.s; for(var y=0;y<d.h;y+=step){ var dx=fx(d.y+y); c.drawImage(lay,0,y,d.w,Math.min(step,d.h-y),P.dx+(d.x+dx)*s,P.dy+(d.y+y)*s,d.w*s,Math.min(step,d.h-y)*s+0.8); } },
  draw:function(c,P,t){ if(!ZT151.L)return; var L=ZT151.L, J=ZT151.I;
    // the lake ripples (small, slow, two crossing waves)
    ZT151.rows(c,P,L.water,J.water,3,function(y){ return 1.3*Math.sin(y*0.09+t*1.5)+0.7*Math.sin(y*0.23-t*2.2); });
    ZT151.rows(c,P,L.refl,J.refl,2,function(y){ return 2.6*Math.sin(y*0.12+t*1.1)+1.3*Math.sin(y*0.31-t*1.8); });
    // the aurora sways like a curtain, and shimmers
    ZT151.rows(c,P,L.sky,J.sky,3,function(y){ return 5*Math.sin(y*0.05+t*0.5)+2*Math.sin(y*0.13-t*0.9); });
    c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.12+0.1*Math.sin(t*0.7); ZT151.rows(c,P,L.sky,J.sky,3,function(y){ return -4*Math.sin(y*0.04+t*0.37); }); c.restore();
    // bright streaks run down every fall (slower in the lava)
    L.falls.forEach(function(F,i){ var d=F.d, T=F.tmp; if(T.width!==d.w){ T.width=d.w; T.height=d.h; } var g=T.getContext('2d'); g.clearRect(0,0,d.w,d.h); g.globalCompositeOperation='source-over';
      var sp=d.k==='lava'?18:55, o=((t*sp+i*17)%d.h); g.drawImage(F.st,0,o-d.h); g.drawImage(F.st,0,o-2*d.h); g.globalCompositeOperation='destination-in'; g.drawImage(ZT151.img[d.f],0,0);
      c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=d.k==='lava'?0.45:0.55; c.drawImage(T,P.dx+d.x*P.s,P.dy+d.y*P.s,d.w*P.s,d.h*P.s); c.restore(); }); } };
// ── the animals and the sails: one steady scale, cross-faded, moving about ──
ZTL150.H=function(id){ var it=typeof ZScn!=='undefined'&&ZScn.META&&ZScn.META.items[id]; return it?it[4]:0; };
ZTL150.at=function(c,id,x,foot,h,flip,a){ if(!ZTL150.has(id))return; c.save(); if(a!==undefined)c.globalAlpha*=a; if(flip){ c.translate(x,0); c.scale(-1,1); x=0; } ZScn.draw(c,id,x,foot,h); c.restore(); };
ZTL150.ANIM={      /* home box from ZTL150_BOX; a walk: dx (painting px) and seconds each way; facing: which way the painted action frames face */
  hare:{idle:3.5,go:1.6,dx:-64,rest:2.8,face:-1,fps:8},
  fox:{idle:4.0,go:3.2,dx:-170,rest:2.5,face:-1,fps:8},
  owl:{idle:7.0,go:0,dx:0,rest:0,face:1,fps:8,flap:0.75} };
ZTL150.beast=function(c,P,k,t){ var A=ZTL150.ANIM[k], b=ZTL150_BOX[k]; if(!A||!b||!ZTL150.all('tl_'+k+'_i',4))return; var s=P.s, k0=b[3]/(ZTL150.H('tl_'+k+'_i1')||b[3]), act=ZTL150.all('tl_'+k+'_a',6);
  var hx=b[0]+b[2]/2, foot=b[1]+b[3], per=A.idle+A.go+A.rest+A.go, u=t%per, x=hx, flip=false, id=null, id2=null, f=0;
  var idle=function(){ var T=t*4, i=Math.floor(T)%4, a=T-Math.floor(T); id='tl_'+k+'_i'+(i+1); id2='tl_'+k+'_i'+((i+1)%4+1); f=a; };
  if(!act||A.go===0){ idle(); if(A.flap&&act&&(t%9)<A.flap){ var q=Math.min(5,Math.floor((t%9)/A.flap*6)); id='tl_'+k+'_a'+(q+1); id2=null; } }
  else if(u<A.idle){ idle(); }
  else if(u<A.idle+A.go){ var v=(u-A.idle)/A.go; x=hx+A.dx*v; id='tl_'+k+'_a'+(Math.floor(u*A.fps)%6+1); flip=(A.dx>0)!==(A.face>0); }
  else if(u<A.idle+A.go+A.rest){ x=hx+A.dx; idle(); flip=(A.dx>0)!==(A.face>0); }
  else { var v2=(u-A.idle-A.go-A.rest)/A.go; x=hx+A.dx*(1-v2); id='tl_'+k+'_a'+(Math.floor(u*A.fps)%6+1); flip=(A.dx<0)!==(A.face>0); }
  var X=P.dx+x*s, Y=P.dy+foot*s; ZTL150.at(c,id,X,Y,ZTL150.H(id)*k0*s,flip); if(id2&&f>0.02)ZTL150.at(c,id2,X,Y,ZTL150.H(id2)*k0*s,flip,f); };
// the whole picture, drawn again
ZTL150.draw=function(c,W,H){ var im=ZTL150.base, IW=1536, IH=1024, s=Math.max(W/IW,H/IH), P={s:s,dx:(W-IW*s)/2,dy:(H-IH*s)*(window.ZTDY!==undefined?window.ZTDY:0.25)}, B=ZTL150_BOX, t=(typeof ZTL150.clock==='function'?ZTL150.clock():performance.now()/1000); if(ZTL150.t0===null)ZTL150.t0=t; t-=ZTL150.t0;
  c.drawImage(im,P.dx,P.dy,IW*s,IH*s);
  ZT151.load(); if(ZT151.on&&ZT151.ok){ if(!ZT151.L||ZT151._for!==im){ ZT151._for=im; ZT151.build(im); } try{ ZT151.draw(c,P,t); }catch(e){} }
  if(ZTL150.has('tl_mill_sails')){ var m=B.mill, cx=P.dx+(m[0]+m[2]/2)*s, cy=P.dy+(m[1]+m[3]/2)*s; c.save(); c.translate(cx,cy); c.rotate(((t%12)/12)*Math.PI*2); ZScn.draw(c,'tl_mill_sails',0,m[3]*s/2,m[3]*s); c.restore(); }
  ['hare','fox','owl'].forEach(function(k){ try{ ZTL150.beast(c,P,k,t); }catch(e){} });
  if(ZTL150.LIFE.birds&&ZTL150.all(ZTL150.LIFE.birds,6)){ var bt=t%30; if(bt<12){ var bx=-120+bt/12*(IW+240), k1=50/(ZTL150.H(ZTL150.LIFE.birds+'1')||50); var bid=ZTL150.LIFE.birds+(Math.floor(t*8)%6+1); ZTL150.at(c,bid,P.dx+bx*s,P.dy+(150+Math.sin(bt)*10)*s,ZTL150.H(bid)*k1*s,false); } }
  if(ZTL150.LIFE.fish&&ZTL150.all(ZTL150.LIFE.fish,6)){ var ft=t%14; if(ft<0.75){ var spots=[[640,640],[980,330],[470,430],[1080,560]], sp=spots[Math.floor(t/14)%spots.length], fid=ZTL150.LIFE.fish+(Math.min(5,Math.floor(ft*8))+1), k2=36/(ZTL150.H(ZTL150.LIFE.fish+'3')||36); ZTL150.at(c,fid,P.dx+sp[0]*s,P.dy+sp[1]*s,ZTL150.H(fid)*k2*s,false); } }
  if(ZTL150.all('tl_deer_',6)){ var dt2=t%26; if(dt2<6){ var did='tl_deer_'+(Math.min(5,Math.floor(dt2))+1), k3=64/(ZTL150.H('tl_deer_1')||64); ZTL150.at(c,did,P.dx+992*s,P.dy+864*s,ZTL150.H(did)*k3*s,false); } } };

// ── the sprint, by kind ──
// st: sprint seconds [min,max] · wind: winded seconds (0 = never winded) · cd: seconds between sprints · k: sprint speed (× top) · cr: cruising (× top)
ZR151.SPRINT_BY={
  small:{st:[0.5,0.9],wind:0,cd:1.6,k:1.3,cr:0.8},        bat:{st:[0.6,1.0],wind:0,cd:1.4,k:1.35,cr:0.85},      insect:{st:[0.4,0.8],wind:0,cd:1.2,k:1.4,cr:0.8},
  swarm:{st:[0.8,1.4],wind:0,cd:2.0,k:1.2,cr:0.85},       bird:{st:[1.0,1.6],wind:0.6,cd:3.0,k:1.35,cr:0.8},    spider:{st:[0.5,0.9],wind:0.8,cd:2.2,k:1.45,cr:0.7},
  quad:{st:[1.6,2.6],wind:1.2,cd:4.0,k:1.3,cr:0.75},      drake:{st:[1.4,2.2],wind:1.6,cd:4.5,k:1.3,cr:0.75},   biped:{st:[1.0,1.8],wind:1.2,cd:4.0,k:1.25,cr:0.75},
  frog:{st:[0.4,0.6],wind:0.6,cd:1.8,k:1.5,cr:0.7},       crab:{st:[0.8,1.2],wind:1.0,cd:3.0,k:1.25,cr:0.7},    serpent:{st:[2.0,3.0],wind:0.8,cd:4.0,k:1.2,cr:0.8},
  eel:{st:[2.0,3.0],wind:0.8,cd:4.0,k:1.25,cr:0.8},       wraith:{st:[1.6,2.4],wind:0,cd:5.0,k:1.2,cr:0.85},    wisp:{st:[1.0,1.6],wind:0,cd:3.0,k:1.3,cr:0.85},
  caster:{st:[0.8,1.2],wind:2.2,cd:6.0,k:1.15,cr:0.7},    book:{st:[0.8,1.2],wind:0,cd:3.0,k:1.25,cr:0.8},      blob:{st:[1.0,1.6],wind:2.0,cd:5.0,k:1.2,cr:0.65},
  eye:{st:[0.8,1.2],wind:0,cd:4.0,k:1.2,cr:0.8},          orb:{st:[0.8,1.2],wind:0,cd:4.0,k:1.2,cr:0.8},        turtle:{st:[1.2,1.8],wind:2.4,cd:7.0,k:1.15,cr:0.6},
  _:{st:[1.2,1.6],wind:1.2,cd:4.0,k:1.25,cr:0.75} };      /* brutes, golems, constructs, chess pieces, plants and trees never sprint (as before) */
ZR151.prof=function(m){ var pl=(m&&m.R&&m.R.spec&&m.R.spec.plan)||(m&&m.def&&m.def.plan)||''; return ZR151.SPRINT_BY[pl]||ZR151.SPRINT_BY._; };
ZR151.sprintK=function(m){ var S=m._spr, Pf=ZR151.prof(m); if(!S)return Pf.cr; return S.st==='sprint'?Pf.k:S.st==='winded'?0.5:Pf.cr; };
(function(){ var t0=ZR151.tick; ZR151.tick=function(sc,dt){ try{ if(ZR151.on&&ZR151.SPRINT&&sc&&sc.monsters)sc.monsters.forEach(function(m){ var S=m&&m._spr; if(!S||m._r152)return; m._r152=1; S.prof=ZR151.prof(m); }); }catch(e){}
    // the sprint's own timings, by kind: run the shared tick, then re-time any state it just started
    var before=sc&&sc.monsters?sc.monsters.map(function(m){ return m&&m._spr?m._spr.st:null; }):[]; var r=t0.apply(this,arguments);
    try{ if(sc&&sc.monsters)sc.monsters.forEach(function(m,i){ var S=m&&m._spr; if(!S||S.st===before[i])return; var Pf=ZR151.prof(m);
        if(S.st==='sprint')S.t=Pf.st[0]+Math.random()*(Pf.st[1]-Pf.st[0]);
        else if(S.st==='winded'){ if(!Pf.wind){ S.st='cruise'; S.cd=Pf.cd*(0.7+Math.random()*0.6); } else S.t=Pf.wind*(0.8+Math.random()*0.4); }
        else if(S.st==='cruise')S.cd=Pf.cd*(0.7+Math.random()*0.6); }); }catch(e){} return r; }; })();
// the floating 💨 only for those that do get winded (the shared tick shows it on every sprint's end; it is undone here for the others)
(function(){ if(typeof DungeonScene==='undefined')return; setTimeout(function(){ var P=DungeonScene.prototype, f0=P._floatText; if(!f0)return; P._floatText=function(x,y,txt){ if(txt==='💨'&&ZR151._noPuff)return; return f0.apply(this,arguments); }; },0); })();
(function(){ var t1=ZR151.tick; ZR151.tick=function(sc,dt){ ZR151._noPuff=false; try{ if(sc&&sc.monsters){ var any=sc.monsters.some(function(m){ var S=m&&m._spr; return S&&S.st==='sprint'&&S.t-dt<=0&&!ZR151.prof(m).wind; }); ZR151._noPuff=any; } }catch(e){} try{ return t1.apply(this,arguments); } finally{ ZR151._noPuff=false; } }; })();
// ── the wardens and the horn, less set: each floor rolls its own numbers around the difficulty's ──
ZR151.WARD_R=[[0,0],[1,3],[2,4],[2,4]]; ZR151.HORN_R=[[0,0],[1,3],[2,5],[3,6]]; ZR151.CROWD_R=[[0,0],[2,4],[3,6],[5,99]];
(function(){ var s0=ZR151.stairs; ZR151.stairs=function(sc,alive,L,now){ if(!sc._r152n){ var rr=function(R){ return R[0]+Math.floor(Math.random()*(R[1]-R[0]+1)); }; sc._r152n={w:rr(ZR151.WARD_R[L]||[0,0]),h:rr(ZR151.HORN_R[L]||[0,0]),c:rr(ZR151.CROWD_R[L]||[0,0])}; }
    var W=ZR151.WARD[L], Hn=ZR151.HORN[L], C=ZR151.CROWD[L]; ZR151.WARD[L]=sc._r152n.w; ZR151.HORN[L]=sc._r152n.h; ZR151.CROWD[L]=sc._r152n.c; try{ return s0.apply(this,arguments); } finally{ ZR151.WARD[L]=W; ZR151.HORN[L]=Hn; ZR151.CROWD[L]=C; } }; })();
// ── gold: cut where it piles up (✓ eco151-purse), and cleared sites keep no purses (✓ eco151-rep_purse) ──
var ZG152={ on:true, PURSE:{world:0.5,side:0.55,castle:0.7,mage:0.7,island:0.7}, CLEARED:2, XPK:0.1,
  where:function(sc){ var k=sc&&sc.sys&&sc.sys.settings&&sc.sys.settings.key; if(k==='World')return 'world'; if(k==='Island')return 'island'; var S=sc&&sc._site; if(!S)return null; if(S.castle)return 'castle'; if(S.mage)return 'mage'; if(S.boss)return null; return 'side'; },
  clears:function(ps,sc){ var S=sc&&sc._site; return S&&ps&&ps.siteClears?(ps.siteClears[S.id]||0):0; },
  spent:function(sc){ var ws=sc&&sc.worldScene, ps=ws&&ws.playerState, I=sc&&sc._initData; if(I&&I._r152spent!==undefined)return I._r152spent; var v=ZG152.clears(ps,sc)>=ZG152.CLEARED; if(I)I._r152spent=v; return v; } };      /* decided as you come in (the visit that makes the second clear still pays) */
(function(){ if(typeof ZECO==='undefined')return; var g0=ZECO.gold; ZECO.gold=function(ps,n,src,scene){ try{ if(ZG152.on&&scene){ if(ZG152.spent(scene)&&src!=='legend')return 0; if(src==='mon'||src==='alpha'){ var w=ZG152.where(scene); if(w&&ZG152.PURSE[w])n*=ZG152.PURSE[w]; } } }catch(e){} return g0.call(this,ps,n,src,scene); };
  var x0=ZECO.xpGive; ZECO.xpGive=function(scene,ps,base,o){ try{ if(ZG152.on&&o&&o.kill&&scene&&scene._site&&ZG152.spent(scene))base*=ZG152.XPK; }catch(e){} return x0.call(this,scene,ps,base,o); }; })();
setTimeout(function(){ if(typeof DungeonScene==='undefined')return; var P=DungeonScene.prototype, b0=P._onBossDefeated, c0=P._openChest;
  if(b0)P._onBossDefeated=function(mon){ var r=b0.apply(this,arguments); try{ var S=this._site, ps=this.worldScene&&this.worldScene.playerState; var I=this._initData||{}; if(S&&ps&&!I._r152counted&&this._bossDefeated){ I._r152counted=1;      /* Dec 27 (R-402): the first of a boss's phases counted as a clear — two tries that ended in phase 2 and the site "had given all it had" */ var C=ps.siteClears||(ps.siteClears={}); C[S.id]=(C[S.id]||0)+1; } }catch(e){} return r; };
  if(c0)P._openChest=function(){ var ps=this.worldScene&&this.worldScene.playerState, g=ps?ps.gold:0; var r=c0.apply(this,arguments); try{ if(ZG152.on&&ps&&ZG152.spent(this)&&ps.gold>g){ ps.gold=g; showNotif('The chest is empty — this place has given all it had (you have cleared it twice).','#c8b8a0'); } }catch(e){} return r; }; },0);
// a site's floors reuse one scene: the stairs' and the sprint's per-floor state starts fresh on every floor (round 151 kept the first floor's)
setTimeout(function(){ if(typeof DungeonScene==='undefined')return; var P=DungeonScene.prototype, c0=P.create; P.create=function(){ ['_r151w','_r151horn','_r151t','_r151fight','_r151said','_r152n'].forEach(function(k){ this[k]=undefined; },this); return c0.apply(this,arguments); }; },0);
// ── THE SITE SCREEN (Kris: the site's own big map picture, painted scenery behind it, the painted marks; Tab at a site's door) ──
// Tab at an adventure site's door opens it: the site as it stands on the map, over its realm's painted backdrop; its name, realm, kind,
// floors and its saga line; your marks there; the four difficulties with your game's already chosen — pick another for this visit only.
// A site you have cleared opens again from here (for glory). Clears at each difficulty are kept (the Glory tally and the room count them);
// gold follows the rule you picked: a site cleared twice keeps no purses.
var ZSS152={ on:true, ws:null, site:null, pick:1,
  adv:function(s){ return s&&(s.type==='tower'||s.type==='dungeon'); },
  pic:function(ws,s){ try{ var o=(ws.siteObjs||[]).find(function(x){ return x.s===s; }), im=o&&o.ico; if(!im||!im.texture)return null; var src=im.texture.getSourceImage(), fr=im.frame, c=document.createElement('canvas'); c.width=fr.cutWidth; c.height=fr.cutHeight; c.getContext('2d').drawImage(src,fr.cutX,fr.cutY,fr.cutWidth,fr.cutHeight,0,0,fr.cutWidth,fr.cutHeight); return c.toDataURL(); }catch(e){ return null; } },
  line:function(s){ try{ var E=Tome.entry('place','site_'+s.id); var L=E&&E.lines&&(E.lines.find(function(l){ return l[0]==='About'||l[0]==='The place'; })||E.lines[0]); return L?L[1]:''; }catch(e){ return ''; } },
  open:function(ws,s){ var ps=ws.playerState; ZSS152.ws=ws; ZSS152.site=s; ZSS152.pick=ZR151.lv(); var G=(ps.glory||{})[s.id]||[], C=(ps.siteClears||{})[s.id]||0, done=(ps.lockedSites||[]).indexOf(s.id)>=0||(typeof ZJOUR!=='undefined'&&ZJOUR.siteDone&&ZJOUR.siteDone(ps,s));
    var q=s.section||1, back=typeof ZCUT!=='undefined'&&ZCUT.painted&&ZCUT.painted('gs_back_'+q), img=ZSS152.pic(ws,s), RN=typeof WM_REGION_NAMES!=='undefined'?WM_REGION_NAMES:{};
    var nf=1; try{ nf=typeof ZS147!=='undefined'&&ZS147.floors?ZS147.floors(s):(s.floors||1); }catch(e){}
    var kind=s.mage?'mage tower':s.castle?'castle':s.bonus?'side '+s.type:(s.boss?'the realm\'s '+s.type:s.type);
    var rew=C>=ZG152.CLEARED?'<span style="color:#c8b8a0">Cleared twice — glory only (no purses, little XP)</span>':C===1?'<span style="color:#ffd890">Cleared once — rewards once more</span>':'<span style="color:#9fe8a0">Full rewards</span>';
    if(typeof ZScn!=='undefined')['glory_a1','glory_a2','glory_a3','glory_a4'].forEach(function(id){ try{ ZHUD.pic(id); }catch(e){} });
    var o=document.getElementById('zss152'); if(o)o.remove(); o=document.createElement('div'); o.id='zss152';
    o.innerHTML='<div class="zss-p" style="'+(back?'background-image:linear-gradient(rgba(8,10,16,.55),rgba(8,10,16,.85)),url('+back+');':'')+'"><div class="zss-l">'+(img?'<img src="'+img+'" alt="">':'')+'</div><div class="zss-r"><div class="zss-n">'+esc152(s.name||s.id)+'</div><div class="zss-s">'+esc152((RN[q]||'')+' · '+kind+' · '+nf+' floor'+(nf>1?'s':''))+'</div>'+
      '<p class="zss-t">'+esc152(ZSS152.line(s))+'</p><div class="zss-g">Your marks here: '+(G.length?G.slice().sort().map(function(d){ return ZGLORY.mark(d+1,26); }).join(' '):'<i>none yet</i>')+' · '+rew+'</div>'+
      '<div class="zss-d">'+ZDIFF.map(function(D,i){ var had=G.indexOf(i)>=0; return '<label class="zss-o'+(i===ZSS152.pick?' on':'')+'" data-i="'+i+'"><input type="radio" name="zss" '+(i===ZSS152.pick?'checked':'')+'> '+ZGLORY.mark(i+1,24)+' <b>'+D.name+(i===ZR151.lv()?' <small>(your game\'s)</small>':'')+'</b><span>'+esc152(D.tag||'')+'</span><em>'+(had?'✓ done':'')+'</em></label>'; }).join('')+'</div>'+
      '<div class="zss-b"><button data-a="go">'+(done?'Enter again (for glory)':'Enter')+'</button><button data-a="x">Not now</button><small>↑ ↓ to choose · Enter · Esc</small></div></div></div>';
    document.body.appendChild(o); try{ ws.scene.pause(); }catch(e){}
    o.addEventListener('click',function(e){ var l=e.target.closest('.zss-o'); if(l){ ZSS152.sel(+l.dataset.i); return; } var b=e.target.closest('[data-a]'); if(!b)return; if(b.dataset.a==='go')ZSS152.go(); else ZSS152.close(); });
    document.addEventListener('keydown',ZSS152._k=function(e){ if(!document.getElementById('zss152'))return; if(e.key==='Escape'){ e.preventDefault(); ZSS152.close(); } else if(e.key==='Enter'){ e.preventDefault(); ZSS152.go(); } else if(e.key==='ArrowUp'||e.key==='ArrowDown'){ e.preventDefault(); ZSS152.sel((ZSS152.pick+(e.key==='ArrowUp'?3:1))%4); } },true); },
  sel:function(i){ ZSS152.pick=i; [].forEach.call(document.querySelectorAll('#zss152 .zss-o'),function(l){ var on=+l.dataset.i===i; l.classList.toggle('on',on); l.querySelector('input').checked=on; }); },
  close:function(){ var o=document.getElementById('zss152'); if(o)o.remove(); document.removeEventListener('keydown',ZSS152._k,true); try{ ZSS152.ws.scene.resume(); }catch(e){} },
  go:function(){ var ws=ZSS152.ws, s=ZSS152.site, ps=ws.playerState; ZSS152.close(); ps._visitDiff=ZSS152.pick; ps._visitSite=s.id; var L=ps.lockedSites||[], i=L.indexOf(s.id), was=i>=0; if(was)L.splice(i,1);
    ZSS152._through=true; try{ ws._enterSite(s); } finally{ ZSS152._through=false; if(was&&L.indexOf(s.id)<0&&!game.scene.isActive('Dungeon'))L.push(s.id); } } };
function esc152(t){ return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
(function(){ var st=document.createElement('style'); st.textContent='#zss152{position:fixed;inset:0;z-index:2000;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;font-family:"Segoe UI",sans-serif}'+
  '#zss152 .zss-p{display:flex;gap:18px;flex-wrap:wrap;max-width:min(880px,94vw);max-height:92vh;overflow:auto;background:#10151e center/cover no-repeat;border:2px solid #c8a050;border-radius:16px;padding:18px;box-shadow:0 10px 40px #000}'+
  '#zss152 .zss-l{flex:0 0 260px;max-width:100%;display:flex;align-items:flex-end;justify-content:center}#zss152 .zss-l img{max-width:100%;max-height:340px;filter:drop-shadow(0 6px 12px rgba(0,0,0,.7))}'+
  '#zss152 .zss-r{flex:1 1 320px;min-width:0;color:#e8e4d8}#zss152 .zss-n{font:600 24px Georgia,serif;color:#ffe9a8}#zss152 .zss-s{color:#c8b8ff;font-size:13px}#zss152 .zss-t{font-size:13.5px;line-height:1.45;margin:8px 0}#zss152 .zss-g{font-size:13px;margin:6px 0 10px}'+
  '#zss152 .zss-o{display:flex;align-items:center;gap:8px;padding:6px 9px;margin:4px 0;border:1px solid #3a4250;border-radius:9px;cursor:pointer;background:rgba(10,14,20,.6)}#zss152 .zss-o.on{border-color:#ffe08a;background:rgba(255,224,138,.10)}#zss152 .zss-o b{min-width:120px;color:#fff}#zss152 .zss-o span{flex:1;color:#aab;font-size:12px}#zss152 .zss-o em{color:#9fe8a0;font-style:normal;font-size:12px}'+
  '#zss152 .zss-b{display:flex;gap:10px;align-items:center;margin-top:12px}#zss152 .zss-b button{background:#2a5a3a;color:#fff;border:1px solid #9fe8a0;border-radius:9px;padding:8px 16px;font-size:14px;cursor:pointer}#zss152 .zss-b button[data-a=x]{background:#2a2f3a;border-color:#556}#zss152 .zss-b small{color:#889}'; document.head.appendChild(st); })();
// Tab at the door opens the screen (the screen's own Enter goes through)
document.addEventListener('keydown',function(e){ if(e.key==='Tab')ZSS152._tabAt=Date.now(); },true);
setTimeout(function(){ if(typeof WorldScene==='undefined')return; var P=WorldScene.prototype, e0=P._enterSite; P._enterSite=function(site){ if(ZSS152.on&&!ZSS152._through&&ZSS152.adv(site)&&!site.camp&&Date.now()-(ZSS152._tabAt||0)<400){      /* only from the Tab key (the other ways in — touch, the tests — go straight in) */  try{ ZSS152.open(this,site); return; }catch(e){ console.warn('zss152',e); } } return e0.apply(this,arguments); };
  // the visit's difficulty, while inside that site
  if(typeof ZDiff!=='undefined'){ var l0=ZDiff.lv; ZDiff.lv=function(ps){ ps=ps||ZDiff.ps(); try{ if(ps&&ps._visitDiff!==undefined&&ps._visitSite&&game.scene.isActive('Dungeon')){ var d=game.scene.getScene('Dungeon'); if(d&&d._site&&d._site.id===ps._visitSite)return ps._visitDiff; } }catch(e){} return l0.call(this,ps); }; }
  // glory at the visit's difficulty, on the site's clear
  if(typeof DungeonScene!=='undefined'){ var D=DungeonScene.prototype, b0=D._onBossDefeated; if(b0)D._onBossDefeated=function(mon){ var r=b0.apply(this,arguments); try{ var S=this._site, ps=this.worldScene&&this.worldScene.playerState; if(S&&ps&&this.isLastFloor!==false&&this._bossDefeated){ var G=ps.glory||(ps.glory={}), L=ZDiff.lv(ps), A=G[S.id]||(G[S.id]=[]); if(A.indexOf(L)<0){ A.push(L); try{ showNotif(ZGLORY.EMO[L]+' Glory: '+(S.name||'the site')+' cleared at '+ZDIFF[L].name+'!','#ffe08a'); }catch(e){} } } }catch(e){} return r; }; }
  // back in the world: the visit's difficulty ends
  var u0=P.update; P.update=function(){ var r=u0.apply(this,arguments); try{ var ps=this.playerState; if(ps&&ps._visitDiff!==undefined&&!game.scene.isActive('Dungeon')&&!game.scene.isPaused('Dungeon')){ ps._visitDiff=undefined; ps._visitSite=undefined; } }catch(e){} return r; }; },0);
// the glory marks: the painted set A when it is in
if(typeof ZGLORY!=='undefined'){ ZGLORY.pic=function(n){ try{ var u=typeof ZHUD!=='undefined'&&ZHUD.pic&&ZHUD.pic('glory_a'+n); if(u)return u; }catch(e){} return null; }; }
