// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzg-sitepz147.js — round 147: the remade sites in play (the placer is 27zzf).
// ║  · Stairs: walk onto them, no key (doc 103 ✓) — every site floor; you have to step off the stairs you arrived by first. The floor fades.
// ║  · A sealed stair you can see, opened by the floor's puzzle: wake (birches, the court's dancers), verses, winches, singing caps in order.
// ║  · The site's key object (the moth-lantern, the goblin's iron bar, a fairy's light), on the first floor; the main puzzle may need it.
// ║  · Secret walls with a trick (Kris: "like a key in a chest or cabinet or other object in the room"): a cabinet close by, or a pressure plate
// ║    and a block you push onto it (the new pushing: walk into a block for a moment; Tab beside it puts it back where it started).
// ║  · Gates (the Pale Keep's portcullises) whose winch is on the far side; thematic traps with a switch; a hidden chest past each trap.
// ║  · Puzzle rooms are kept free of the floor's foes (they still follow you in); fights are out in the open.
// ═══════════════════════════════════════════════════════════════════════
var ZS147G={ on:true, PERIOD:2.6,
  st:function(sc){ var d=sc._initData||{}; d._pz147=d._pz147||{}; return d._pz147[sc.floor]||(d._pz147[sc.floor]={done:{},trapOff:{},blocks:{},gates:{},order:[],solved:false,skey:false,plate:false}); },
  keys:function(sc){ var d=sc._initData||{}; return d._pzKey||(d._pzKey={}); },
  pz:function(sc){ return sc&&sc._lab&&sc._lab.site&&sc._lab.site.pz||null; },
  rec:function(sc){ var p=ZS147G.pz(sc); return p?ZS147.REC[p.id]:null; },
  sealed:function(sc){ var p=ZS147G.pz(sc); return !!(p&&p.seal&&!ZS147G.st(sc).solved); },
  T:function(){ return typeof TILE!=='undefined'?TILE:32; },
  // ── pictures: painted pieces when they are in (pz_<what>_<site>, pz_<what>), drawn ones until then ──
  tex:function(sc,key,w,h,draw){ if(!sc.textures.exists(key)){ var cv=mkCanvas(w,h), g=cv.getContext('2d'); draw(g,w,h); sc.textures.addCanvas(key,cv); } return key; },
  painted:function(sc,ids,x,y,dep){ try{ var Z=typeof _scn==='function'?_scn():null; if(!Z||!Z.has||!Z.image)return null; for(var i=0;i<ids.length;i++)if(_zsKnown(ids[i]))return Z.image(sc,ids[i],x,y,Z.K,dep,{shadow:true}); }catch(e){} return null; },
  draw:{
    sitekey:function(g,w,h,o,c){ g.fillStyle='#3a3630'; g.fillRect(w/2-9,h-14,18,12); g.fillStyle='#5a544a'; g.fillRect(w/2-11,h-16,22,4); var gr=g.createRadialGradient(w/2,h-24,1,w/2,h-24,12); gr.addColorStop(0,'#ffffff'); gr.addColorStop(0.4,c); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.beginPath(); g.arc(w/2,h-24,12,0,7); g.fill(); },
    birch:function(g,w,h,o,c,on){ var x=w/2; g.fillStyle=on?'#eef2f8':'#9a98a8'; g.fillRect(x-4,h-46,8,44); g.fillStyle=on?'#2a2a34':'#3a3446'; for(var i=0;i<6;i++)g.fillRect(x-4+(i%2?4:0),h-40+i*6,4,2);
      g.fillStyle=on?'rgba(200,240,170,0.95)':'rgba(70,50,90,0.85)'; [[0,-52,13],[-9,-44,9],[9,-44,9]].forEach(function(p){ g.beginPath(); g.arc(x+p[0],h+p[1],p[2],0,7); g.fill(); });
      if(!on){ g.fillStyle='rgba(60,20,90,0.35)'; g.beginPath(); g.ellipse(x,h-3,16,5,0,0,7); g.fill(); } },
    dancer:function(g,w,h,o,c,on){ var x=w/2; g.fillStyle='#4a4038'; g.fillRect(x-3,h-34,6,32); g.strokeStyle=on?'#8a8478':'#2a2420'; g.lineWidth=2; g.beginPath(); g.arc(x+7,h-20,4,0,on?3.6:7); g.stroke();
      if(!on){ g.fillStyle='#e8d8c8'; g.beginPath(); g.arc(x+12,h-30,4,0,7); g.fill(); g.fillStyle='#c86a8a'; g.beginPath(); g.moveTo(x+12,h-26); g.lineTo(x+6,h-8); g.lineTo(x+18,h-8); g.fill(); }
      else { g.fillStyle='rgba(255,230,160,0.8)'; for(var i=0;i<5;i++){ g.beginPath(); g.arc(x-8+i*5,h-34+((i*7)%9),1.6,0,7); g.fill(); } } },
    verse:function(g,w,h,o,c,on){ var x=w/2; g.fillStyle='#5a3e26'; g.fillRect(x-3,h-18,6,16); g.fillStyle='#7a5434'; g.beginPath(); g.moveTo(x-12,h-26); g.lineTo(x+12,h-26); g.lineTo(x+8,h-18); g.lineTo(x-8,h-18); g.fill();
      if(!on){ g.fillStyle='#9ad870'; g.beginPath(); g.ellipse(x,h-30,8,5,-0.3,0,7); g.fill(); g.strokeStyle='#4a7a30'; g.lineWidth=1; g.beginPath(); g.moveTo(x-7,h-28); g.lineTo(x+7,h-32); g.stroke(); } },
    lever:function(g,w,h,o,c,on){ var x=w/2; g.fillStyle='#4a4a52'; g.fillRect(x-8,h-12,16,10); g.strokeStyle='#8a6a3a'; g.lineWidth=4; g.beginPath(); g.moveTo(x,h-10); g.lineTo(x+(on?10:-10),h-28); g.stroke(); g.fillStyle='#c8a050'; g.beginPath(); g.arc(x+(on?10:-10),h-28,4,0,7); g.fill(); },
    winch:function(g,w,h,o,c,on){ var x=w/2, y=h-16; g.fillStyle='#4a4a52'; g.fillRect(x-12,h-8,24,6); g.strokeStyle='#7a5a32'; g.lineWidth=3; g.beginPath(); g.arc(x,y,9,0,7); g.stroke(); for(var i=0;i<4;i++){ var a=i*Math.PI/2+(on?0.7:0); g.beginPath(); g.moveTo(x,y); g.lineTo(x+Math.cos(a)*12,y+Math.sin(a)*12); g.stroke(); } },
    step:function(g,w,h,o,c,on){ var x=w/2, y=h/2; g.fillStyle=o.i%2?'#ff70c8':'#40e0c0'; g.globalAlpha=on?1:0.75; g.beginPath(); g.ellipse(x,y,14,9,0,0,7); g.fill(); g.globalAlpha=1; g.fillStyle='rgba(255,255,255,0.85)'; for(var i=0;i<=o.i;i++){ g.beginPath(); g.arc(x-6+i*6,y,2,0,7); g.fill(); } },
    cab:function(g,w,h,o,c,on){ var x=w/2; g.fillStyle='#5a3a22'; g.fillRect(x-11,h-34,22,32); g.fillStyle='#3a2414'; g.fillRect(x-9,h-32,9,28); g.fillRect(x+1,h-32,8,28); if(on){ g.fillStyle='#120a06'; g.fillRect(x-9,h-32,18,28); } g.fillStyle='#c8a050'; g.fillRect(x-2,h-20,4,3); },
    plate:function(g,w,h,o,c,on){ g.fillStyle=on?'#9a8a5a':'#5a5450'; g.fillRect(3,3,w-6,h-6); g.strokeStyle=on?'#ffe08a':'#2a2624'; g.lineWidth=2; g.strokeRect(4,4,w-8,h-8); g.strokeStyle=on?'#fff4c0':'#8a847a'; g.beginPath(); g.moveTo(w/2,8); g.lineTo(w/2,h-8); g.moveTo(10,h/2); g.lineTo(w-10,h/2); g.stroke(); },
    block:function(g,w,h,o,c){ g.fillStyle='#6a6258'; g.fillRect(2,6,w-4,h-8); g.fillStyle='#8a8276'; g.fillRect(2,2,w-4,8); g.strokeStyle='#2a2622'; g.lineWidth=2; g.strokeRect(2,2,w-4,h-4); g.fillStyle='rgba(0,0,0,0.25)'; g.fillRect(6,14,w-12,3); },
    rune:function(g,w,h,o,c,on){ var x=w/2; g.fillStyle='#4a4650'; g.beginPath(); g.moveTo(x-8,h-2); g.lineTo(x-6,h-26); g.lineTo(x+6,h-28); g.lineTo(x+8,h-2); g.fill(); g.strokeStyle=on?'#6a6470':c; g.lineWidth=2; g.beginPath(); g.moveTo(x,h-24); g.lineTo(x,h-8); g.moveTo(x,h-20); g.lineTo(x+4,h-15); g.moveTo(x,h-14); g.lineTo(x-4,h-10); g.stroke(); },
    bell:function(g,w,h,o,c,on){ var x=w/2; g.fillStyle='#4a3a2a'; g.fillRect(x-14,h-50,4,48); g.fillRect(x+10,h-50,4,48); g.fillRect(x-14,h-52,28,4); var gr=g.createLinearGradient(x-10,0,x+10,0); gr.addColorStop(0,'#7a8a9a'); gr.addColorStop(0.5,on?'#f0f8ff':'#b8c8d8'); gr.addColorStop(1,'#5a6a7a'); g.fillStyle=gr; g.beginPath(); g.moveTo(x-5,h-46); g.quadraticCurveTo(x-11,h-30,x-12,h-22); g.lineTo(x+12,h-22); g.quadraticCurveTo(x+11,h-30,x+5,h-46); g.fill(); if(on){ g.strokeStyle=c; g.lineWidth=1.5; g.beginPath(); g.arc(x,h-32,17,-2.6,-0.5); g.stroke(); } },
    mirror:function(g,w,h,o,c,on){ var x=w/2; g.fillStyle='#5a5060'; g.fillRect(x-12,h-50,24,46); g.fillStyle=on&&!o.right?'#2a2630':'#a8b4c8'; g.fillRect(x-9,h-47,18,38); if(o.right){ var gr=g.createRadialGradient(x,h-28,1,x,h-28,12); gr.addColorStop(0,c); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.fillRect(x-9,h-47,18,38); } else if(!on){ g.fillStyle='rgba(240,220,200,0.6)'; g.beginPath(); g.ellipse(x,h-30,5,7,0,0,7); g.fill(); } },
    crystal:function(g,w,h,o,c,on){ var x=w/2; g.fillStyle=on?'#e8ffff':'#6ad0e8'; g.beginPath(); g.moveTo(x,h-50); g.lineTo(x+8,h-30); g.lineTo(x+5,h-4); g.lineTo(x-5,h-4); g.lineTo(x-8,h-30); g.closePath(); g.fill(); g.fillStyle='rgba(255,255,255,0.4)'; g.beginPath(); g.moveTo(x,h-50); g.lineTo(x-3,h-30); g.lineTo(x-2,h-6); g.lineTo(x-5,h-4); g.lineTo(x-8,h-30); g.fill(); },
    root:function(g,w,h,o,c,on){ g.fillStyle='#6a4a2a'; g.beginPath(); g.ellipse(w/2,h-12,18,9,0,0,7); g.fill(); g.fillStyle=on?'#ffd080':'#2a1a0a'; for(var i=0;i<4;i++){ g.fillRect(w/2-10+i*6,h-16+(i%2)*4,3,5); } if(on){ g.fillStyle='rgba(255,208,128,0.5)'; g.beginPath(); g.ellipse(w/2,h-12,12,5,0,0,7); g.fill(); } },
    lens:function(g,w,h,o,c,on){ var x=w/2; g.fillStyle='#7a5a2a'; g.fillRect(x-3,h-30,6,28); g.fillRect(x-10,h-6,20,4); g.strokeStyle='#c8a050'; g.lineWidth=3; g.beginPath(); g.ellipse(x,h-38,11,on?11:5,on?0:0.7,0,7); g.stroke(); g.fillStyle=on?'rgba(255,240,170,0.8)':'rgba(120,160,200,0.5)'; g.beginPath(); g.ellipse(x,h-38,8,on?8:3,on?0:0.7,0,7); g.fill(); },
    bone:function(g,w,h,o,c,on){ var x=w/2; g.fillStyle='#4a4038'; g.fillRect(x-12,h-12,24,10); if(!on){ g.fillStyle='#e8dcc8'; g.fillRect(x-10,h-22,20,5); g.beginPath(); g.arc(x-10,h-22,3.5,0,7); g.arc(x-10,h-17,3.5,0,7); g.arc(x+10,h-22,3.5,0,7); g.arc(x+10,h-17,3.5,0,7); g.fill(); } },
    pillar:function(g,w,h,o,c,on){ var x=w/2; g.fillStyle='rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(x+(o.right?-12:12),h-4,12,4,0,0,7); g.fill(); g.fillStyle='#8a8070'; g.fillRect(x-8,h-52,16,50); g.fillStyle='#a89e8c'; g.fillRect(x-10,h-54,20,5); g.fillStyle='#5a5244'; for(var i=0;i<4;i++)g.fillRect(x-6,h-44+i*10,12,2); if(on&&!o.right){ g.fillStyle='rgba(0,0,0,0.3)'; g.fillRect(x-8,h-52,16,50); } },
    brazier:function(g,w,h,o,c,on){ var x=w/2; g.fillStyle='#2a2428'; g.fillRect(x-3,h-22,6,20); g.fillRect(x-9,h-4,18,3); g.fillStyle='#3a3238'; g.beginPath(); g.moveTo(x-12,h-30); g.lineTo(x+12,h-30); g.lineTo(x+8,h-22); g.lineTo(x-8,h-22); g.fill(); if(on){ var gr=g.createRadialGradient(x,h-36,1,x,h-36,12); gr.addColorStop(0,'#fff4c0'); gr.addColorStop(0.5,'#ff9a30'); gr.addColorStop(1,'rgba(255,80,0,0)'); g.fillStyle=gr; g.beginPath(); g.arc(x,h-36,12,0,7); g.fill(); } },
    vent:function(g,w,h,o,c,on){ var x=w/2; g.fillStyle='#2a2222'; g.beginPath(); g.ellipse(x,h-10,16,8,0,0,7); g.fill(); g.fillStyle=on?'#3a3a42':'#ff6a20'; g.beginPath(); g.ellipse(x,h-11,10,5,0,0,7); g.fill(); g.strokeStyle='#7a6a5a'; g.lineWidth=3; g.beginPath(); g.moveTo(x+12,h-12); g.lineTo(x+12,h-30); g.stroke(); g.beginPath(); g.arc(x+12,h-32,5,0,7); g.stroke(); },
    ward:function(g,w,h,o,c,on){ var x=w/2; g.fillStyle='#3a3448'; g.beginPath(); g.moveTo(x-7,h-2); g.lineTo(x-5,h-40); g.lineTo(x,h-48); g.lineTo(x+5,h-40); g.lineTo(x+7,h-2); g.fill(); if(!on){ g.strokeStyle=c; g.lineWidth=2; g.beginPath(); g.moveTo(x,h-38); g.lineTo(x,h-14); g.moveTo(x-4,h-30); g.lineTo(x+4,h-22); g.stroke(); var gr=g.createRadialGradient(x,h-26,1,x,h-26,14); gr.addColorStop(0,c); gr.addColorStop(1,'rgba(0,0,0,0)'); g.globalAlpha=0.5; g.fillStyle=gr; g.fillRect(x-14,h-40,28,28); g.globalAlpha=1; } },
    gate:function(g,w,h){ g.fillStyle='rgba(20,18,16,0.35)'; g.fillRect(0,0,w,h); g.strokeStyle='#3a3a40'; g.lineWidth=3; for(var x=4;x<w;x+=7){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,h); g.stroke(); } for(var y=6;y<h;y+=10){ g.beginPath(); g.moveTo(0,y); g.lineTo(w,y); g.stroke(); } g.fillStyle='#5a5a62'; for(var x2=4;x2<w;x2+=7){ g.beginPath(); g.moveTo(x2-2,h); g.lineTo(x2,h+0.5); g.lineTo(x2+2,h); g.fill(); } }
  },
  ALIAS:{sluice:'winch',windbell:'bell',beacon:'brazier'},
  img:function(sc,o,on){ var p=ZS147G.pz(sc), R=ZS147G.rec(sc)||{}, T=ZS147G.T(), t=o.t, flat=t==='plate'||t==='step';
    if(t==='gate'){ var xs=o.cells.map(function(c){ return c[0]; }), ys=o.cells.map(function(c){ return c[1]; }), x0=Math.min.apply(null,xs), x1=Math.max.apply(null,xs), y0=Math.min.apply(null,ys), y1=Math.max.apply(null,ys), gw=(x1-x0+1)*T, gh=(y1-y0+1)*T, gk='zpz_gate_'+gw+'x'+gh;
      ZS147G.tex(sc,gk,gw,gh,function(g,W,H){ ZS147G.draw.gate(g,W,H); }); return sc.add.image((x0+x1+1)/2*T,(y0+y1+1)/2*T,gk).setDepth(sc._ld?sc._ld((y1+1)*T):5); }
    var ob=R.obj&&(ZS147G.ALIAS[R.obj]||R.obj), dk=(ZS147G.MAIN[t]&&ob&&ZS147G.draw[ob])?ob:t, w=flat?T:40, h=flat?T:56, key='zpz_'+dk+'_'+(t==='step'||t==='tune'?o.i:o.right?'r':0)+'_'+(on?1:0)+'_'+(p?p.id:'');
    ZS147G.tex(sc,key,w,h,function(g,W,H){ (ZS147G.draw[dk]||ZS147G.draw.rune)(g,W,H,o,R.light||'#ffe08a',on); if(t==='tune'&&!on){ g.fillStyle='rgba(255,255,255,0.9)'; for(var i=0;i<=o.i;i++){ g.beginPath(); g.arc(W/2-6+i*6,8,2.2,0,7); g.fill(); } } });
    var x=o.x*T+T/2, y=flat?o.y*T+T/2:o.y*T+T-1;
    var suf=on?'_on':'', ids=flat?[]:['pz_'+t+'_'+(p?p.id:'')+suf].concat(ZS147G.MAIN[t]&&R.obj?['pz_'+R.obj+suf]:[],['pz_'+t+suf],t==='lever'||t==='winch'?['pz_winch'+suf]:[]), pim=ZS147G.painted(sc,ids,x,y,sc._ld?sc._ld(y):5);      /* the painted pieces when they are in */
    if(pim&&(t==='tune'||(t==='pick'&&o.right))&&!on){ var mk=sc.add.graphics(); if(t==='tune'){ mk.fillStyle(0xffffff,0.95); for(var i2=0;i2<=o.i;i2++)mk.fillCircle(-6+i2*6,0,2.6); mk.setPosition(x,y-(pim.displayHeight||48)-6); } else { mk.fillStyle(hexNum(R.light||'#ffe08a'),0.35).fillCircle(0,0,10); mk.setPosition(x,y-(pim.displayHeight||48)*0.55).setBlendMode(Phaser.BlendModes.ADD); }
      mk.setDepth((pim.depth||5)+0.001); var d0=pim.destroy.bind(pim); pim.destroy=function(){ try{ mk.destroy(); }catch(e){} d0(); }; return pim; }
    if(pim)return pim;
    return sc.add.image(x,y,key).setOrigin(0.5,flat?0.5:1).setDepth(flat?-5.5:(sc._ld?sc._ld(y):5)); },
  glow:function(sc,x,y,r,col,a){ try{ if(!sc.textures.exists('glow'))return null; return sc.add.image(x,y,'glow').setBlendMode(Phaser.BlendModes.ADD).setTint(hexNum(col)).setAlpha(a).setScale(r/64).setDepth(-4); }catch(e){ return null; } },
  say:function(t,c){ try{ showNotif(t,c||'#fff0c8'); }catch(e){} },
  // ── the floor's solid things, before the foes come (gates shut, blocks standing, a hidden chest) ──
  solids:function(sc){ var p=ZS147G.pz(sc); if(!p)return; var st=ZS147G.st(sc), DWx=sc.dtiles[0].length, set=function(x,y,v){ if(sc.dtiles[y])sc.dtiles[y][x]=v; if(sc._lab&&sc._lab.solid)sc._lab.solid[y*DWx+x]=v===DNG.WALL?1:0; };
    p.objs.forEach(function(o,i){ if(o.t==='gate'&&!st.gates[o.g])o.cells.forEach(function(c){ set(c[0],c[1],DNG.WALL); });
      if(o.t==='block'){ var b=st.blocks[i]||[o.x,o.y]; set(b[0],b[1],DNG.WALL); } });
    p.objs.forEach(function(o){ if(o.t!=='gate'&&o.t!=='block'&&sc.dtiles[o.y]&&sc.dtiles[o.y][o.x]===DNG.CHEST)sc.dtiles[o.y][o.x]=DNG.FLOOR; });
    if(sc.isLastFloor&&p.treasure&&sc.dtiles[p.treasure[1]]&&sc.dtiles[p.treasure[1]][p.treasure[0]]===DNG.FLOOR)sc.dtiles[p.treasure[1]][p.treasure[0]]=DNG.CHEST;
    if(p.chest&&sc.dtiles[p.chest[1]]&&sc.dtiles[p.chest[1]][p.chest[0]]===DNG.FLOOR)sc.dtiles[p.chest[1]][p.chest[0]]=DNG.CHEST; },
  // ── everything you see and touch, once the floor is up ──
  mount:function(sc){ var p=ZS147G.pz(sc); if(!p)return; var st=ZS147G.st(sc), R=ZS147G.rec(sc)||{}, T=ZS147G.T(), K=ZS147G.keys(sc);
    sc._pzO=p.objs.map(function(o,i){ var on=o.t==='sitekey'?!!K[o.key]:o.t==='gate'?!!st.gates[o.g]:o.t==='winch'?!!st.gates[o.g]:o.t==='rune'?!!st.trapOff[o.trap]:o.t==='cab'?!!st.skey:o.t==='plate'?(o.main?!!(st.mp&&st.mp[i]):!!st.plate):o.t==='step'?st.solved:!!st.done[i];
      var O={o:o,i:i,on:on,x:o.x*T+T/2,y:o.y*T+T/2}; if(o.t==='block'){ var b=st.blocks[i]||[o.x,o.y]; O.bx=b[0]; O.by=b[1]; O.x=b[0]*T+T/2; O.y=b[1]*T+T/2; }
      if(o.t==='gate'&&on)return O; if(o.t==='sitekey'&&on)return O;
      var oo=Object.assign({},o); if(o.t==='block'){ oo.x=O.bx; oo.y=O.by; } O.im=ZS147G.img(sc,oo,on);
      if(!on&&(o.t==='wake'||o.t==='sitekey'||o.t==='verse'))O.gl=ZS147G.glow(sc,O.x,O.y-10,o.t==='sitekey'?60:46,R.light||'#fff0c8',0.35);
      if(on&&(o.t==='wake'))O.gl=ZS147G.glow(sc,O.x,O.y-18,90,R.light||'#fff0c8',0.55);
      return O; });
    // the sealed stair
    if(p.seal&&!st.solved&&sc.stairsDownTile){ var sx=sc.stairsDownTile.x*T+T/2, sy=sc.stairsDownTile.y*T+T/2, g=sc.add.graphics().setDepth(-4.5); g.lineStyle(3,hexNum(R.light||'#ffe08a'),0.9); g.strokeCircle(sx,sy,T*0.9); g.lineStyle(1.5,hexNum(R.light||'#ffe08a'),0.7);
      for(var k=0;k<8;k++){ var a=k/8*Math.PI*2; g.beginPath(); g.moveTo(sx+Math.cos(a)*T*0.6,sy+Math.sin(a)*T*0.6); g.lineTo(sx+Math.cos(a)*T*1.1,sy+Math.sin(a)*T*1.1); g.strokePath(); }
      g.fillStyle(0x000000,0.35).fillCircle(sx,sy,T*0.75); sc._pzSeal=g; sc.tweens.add({targets:g,alpha:0.55,duration:1100,yoyo:true,repeat:-1}); }
    // the traps
    sc._pzTrapG=sc.add.graphics().setDepth(-5); sc._pzT=0;
    // the hidden door's lock
    var S=p.secret; if(S&&S.lock&&sc._zspSecrets)sc._zspSecrets.forEach(function(s){ s._lock=S.lock; });      /* every cracked wall on the floor answers the same trick */
    // outside the walls: the abyss's fungus light (teal and pink, far below) and the earth's buried things
    try{ var m=sc._lab, V=m.zvoid, clr=m._zclr, W=m.w; if(V&&V.glow&&clr){ var Rr=rngOf((sc._labSpec&&sc._labSpec.seed||1)*7+3), n=0; for(var t=0;t<400&&n<14;t++){ var k2=Rr.i(0,clr.length-1); if(!clr[k2])continue; var gx=(k2%W)*T, gy=((k2/W)|0)*T, im=sc.add.image(gx,gy,'glow').setBlendMode(Phaser.BlendModes.ADD).setTint(hexNum(V.glow[n%V.glow.length])).setAlpha(0.22).setScale(3+Rr.f()*3).setDepth(-10.8); sc.tweens.add({targets:im,alpha:0.08,duration:2400+n*190,yoyo:true,repeat:-1,ease:'Sine.inOut'}); n++; } } }catch(e){}
    sc._pzArm=false; },
  // the nearest thing you can use
  MAIN:{wake:1,verse:1,lever:1,pick:1,tune:1},
  LAB:{birch:'Wake the silver birch',dancer:'Free the dancer',verse:'Take the lost verse',lever:'Turn the winch',bell:'Ring the bell',sluice:'Turn the sluice',mirror:'Look into the mirror',crystal:'Tune the crystal',root:'Bind the gnawed root',lens:'Turn the star lens',bone:'Take up the lost bone',windbell:'Ring the wind-bell',pillar:'Read the pillar',brazier:'Light the brazier',vent:'Close the vent',beacon:'Light the beacon',ward:'Break the rune-ward'},
  near:function(sc){ if(!sc._pzO)return null; var best=null, bd=ZS147G.T()*1.6; sc._pzO.forEach(function(O){ var t=O.o.t; if(t==='plate'||t==='step'||t==='gate')return; if(O.on&&t!=='block')return; if(t==='block'&&!(O.bx!==O.o.x||O.by!==O.o.y))return; var d=Math.hypot(sc.px-O.x,sc.py-O.y); if(d<bd){ bd=d; best=O; } }); return best; },
  label:function(sc,O){ var R=ZS147G.rec(sc)||{}, t=O.o.t;
    if(t==='sitekey')return 'Take '+(R.key?R.key.n:'it');
    if(ZS147G.MAIN[t])return R.lab||ZS147G.LAB[R.obj]||'Use it'; if(t==='winch')return 'Turn the winch — raise the gate';
    if(t==='cab')return 'Search the cabinet'; if(t==='rune')return 'Still the trap'; if(t==='block')return 'Put the block back'; return 'Use'; },
  use:function(sc,O){ var p=ZS147G.pz(sc), st=ZS147G.st(sc), R=ZS147G.rec(sc)||{}, K=ZS147G.keys(sc), t=O.o.t, T=ZS147G.T(), sayR=R.say||{};
    var flip=function(){ O.on=true; if(O.im){ O.im.destroy(); O.im=ZS147G.img(sc,O.o,true); } if(O.gl){ O.gl.destroy(); O.gl=null; } };
    if(t==='sitekey'){ K[O.o.key]=1; if(O.im)O.im.destroy(); if(O.gl)O.gl.destroy(); O.on=true; ZS147G.say('✨ '+(sayR.key||'You take it'),'#ffe08a'); return; }
    if(ZS147G.MAIN[t]&&R.key&&R.key.need&&!K[R.key.id]){ ZS147G.say(sayR.need||'You need '+R.key.n,'#ffb080'); return; }
    if(t==='pick'){ if(O.o.right){ st.done[O.i]=1; flip(); ZS147G.solve(sc); } else { st.done[O.i]=1; flip(); ZS147G.say(sayR.wrong||'Not this one','#ffb080'); } return; }
    if(t==='tune'){ if(O.o.i===st.order.length){ st.order.push(O.o.i); st.done[O.i]=1; flip(); if(st.order.length>=p.need)ZS147G.solve(sc); else ZS147G.say((sayR.wake||'It answers')+' ('+st.order.length+' / '+p.need+')',R.light||'#fff0c8'); }
      else { st.order=[]; sc._pzO.forEach(function(Q){ if(Q.o.t==='tune'&&Q.on){ st.done[Q.i]=0; Q.on=false; if(Q.im){ Q.im.destroy(); Q.im=ZS147G.img(sc,Q.o,false); } } }); ZS147G.say(sayR.wrong||'A wrong note — start again from the one with one mark','#ffb080'); } return; }
    if(ZS147G.MAIN[t]){ st.done[O.i]=1; flip(); if(t==='wake')O.gl=ZS147G.glow(sc,O.x,O.y-18,90,R.light||'#fff0c8',0.55); var n=0; sc._pzO.forEach(function(Q){ if(Q.o.t===t&&st.done[Q.i])n++; });
      if(n>=p.need)ZS147G.solve(sc); else ZS147G.say((sayR.wake||'Done')+' ('+n+' / '+p.need+')',R.light||'#fff0c8'); return; }
    if(t==='winch'){ st.gates[O.o.g]=1; flip(); var G=sc._pzO.filter(function(Q){ return Q.o.t==='gate'&&Q.o.g===O.o.g; })[0]; if(G){ G.on=true; G.o.cells.forEach(function(c){ sc.dtiles[c[1]][c[0]]=DNG.FLOOR; if(sc._lab&&sc._lab.solid)sc._lab.solid[c[1]*sc.dtiles[0].length+c[0]]=0; }); if(G.im)sc.tweens.add({targets:G.im,y:G.im.y-T*0.8,alpha:0,duration:700,onComplete:function(){ G.im.destroy(); }}); }
      ZS147G.say('The winch turns. The portcullis rises — a shorter way back','#fff0c8'); return; }
    if(t==='cab'){ st.skey=1; flip(); ZS147G.say('🗝 A small iron key. The cracked wall close by has a keyhole in it','#ffe08a'); return; }
    if(t==='rune'){ st.trapOff[O.o.trap]=1; flip(); ZS147G.say('The trap falls still','#c8f0ff'); return; }
    if(t==='block'){ var o=O.o; if(ZS147G.onPlate(sc,O))return; if(Math.floor(sc.px/T)===o.x&&Math.floor(sc.py/T)===o.y)return; ZS147G.moveBlock(sc,O,o.x,o.y,true); ZS147G.say('The block is back where it started','#d8d0c0'); return; } },
  solve:function(sc){ var p=ZS147G.pz(sc), st=ZS147G.st(sc), R=ZS147G.rec(sc)||{}, sayR=R.say||{}; if(st.solved)return; st.solved=true;
    if(sc._pzSeal){ var g=sc._pzSeal; sc.tweens.killTweensOf(g); sc.tweens.add({targets:g,alpha:0,duration:900,onComplete:function(){ g.destroy(); }}); sc._pzSeal=null; if(sc.stairsDownTile)ZS147G.glow(sc,sc.stairsDownTile.x*ZS147G.T()+16,sc.stairsDownTile.y*ZS147G.T()+16,120,R.light||'#ffe08a',0.6); }
    if(p.last&&p.secret&&p.secret.lock==='main')ZS147G.say((sayR.done||'Solved')+' — and somewhere a hidden door gives','#ffe08a'); else ZS147G.say(sayR.done||'The way on is open','#ffe08a');
    try{ if(typeof ZAUD!=='undefined'&&ZAUD.sfx)ZAUD.sfx('chime'); }catch(e){} },
  unlocked:function(sc,s){ if(!s._lock)return true; var st=ZS147G.st(sc); return s._lock==='main'?st.solved:s._lock==='cab'?!!st.skey:s._lock==='plate'?!!st.plate:true; },
  onPlate:function(sc,O){ return sc._pzO.some(function(Q){ return Q.o.t==='plate'&&Q.on&&Q.o.x===O.bx&&Q.o.y===O.by; }); },
  moveBlock:function(sc,O,nx,ny,quick){ var T=ZS147G.T(), DWx=sc.dtiles[0].length, st=ZS147G.st(sc), p=ZS147G.pz(sc), R=ZS147G.rec(sc)||{}; sc.dtiles[O.by][O.bx]=DNG.FLOOR; if(sc._lab&&sc._lab.solid)sc._lab.solid[O.by*DWx+O.bx]=0; O.bx=nx; O.by=ny; sc.dtiles[ny][nx]=DNG.WALL; if(sc._lab&&sc._lab.solid)sc._lab.solid[ny*DWx+nx]=1; st.blocks[O.i]=[nx,ny];
    O.x=nx*T+T/2; O.y=ny*T+T/2; if(O.im)sc.tweens.add({targets:O.im,x:O.x,y:ny*T+T-1,duration:quick?120:240,onUpdate:function(){ if(sc._ld)O.im.setDepth(sc._ld(O.im.y)); }});
    st.mp=st.mp||{}; sc._pzO.forEach(function(P){ if(P.o.t!=='plate'||P.on||P.o.x!==nx||P.o.y!==ny)return; P.on=true; if(P.im){ P.im.destroy(); P.im=ZS147G.img(sc,P.o,true); }
      if(P.o.main){ st.mp[P.i]=1; var n=Object.keys(st.mp).length; if(n>=p.need)ZS147G.solve(sc); else ZS147G.say(((R.say&&R.say.wake)||'The plate sinks under the stone')+' ('+n+' / '+p.need+')',R.light||'#ffe08a'); }
      else { st.plate=true; ZS147G.say('The plate sinks under the block. Stone grinds — the cracked wall close by is loose now','#ffe08a'); } }); },
  TRAPS:{shade:{s:'pool',c:0x3a1a5a,c2:0x8a4ac8,m:'The warlock\'s shade bites. Its rune-stone stands near'},bog:{s:'pool',c:0x3a4218,c2:0x8a9a3a,m:'The bog sucks at your feet. A rune-stone close by stills it'},
    spikes:{s:'spikes',m:'Spikes! Somewhere close there is a rune-stone that stills them'},rubble:{s:'fall',c:0x7a6a52,m:'Rubble falls from the roof. A rune-stone holds it — find it'},icicles:{s:'fall',c:0xd8f0ff,m:'Icicles fall! A rune-stone close by stills them'},
    spark:{s:'zap',c:0x6ad0ff,m:'Lightning runes! A rune-stone close by stills them'},spores:{s:'puff',c:0xff70c8,c2:0x70ff9a,m:'Dream spores! A rune-stone near the cloud stills them'},flame:{s:'puff',c:0xff6a20,c2:0xffc040,m:'Fire vents! A rune-stone close by stills them'}},
  // ── every frame ──
  tick:function(sc,dt){ var p=ZS147G.pz(sc); if(!p||!sc._pzO)return; var st=ZS147G.st(sc), T=ZS147G.T(), tx=Math.floor(sc.px/T), ty=Math.floor(sc.py/T);
    // the caps sing in order
    sc._pzO.forEach(function(O){ if(O.o.t!=='step'||st.solved)return; var on=tx===O.o.x&&ty===O.o.y; if(on&&!O._in){ O._in=true; if(st.order.indexOf(O.o.i)>=0)return; if(O.o.i===st.order.length){ st.order.push(O.o.i); if(O.im)O.im.setAlpha(1).setScale(1.15); ZS147G.say(((ZS147G.rec(sc)||{}).say||{}).wake?(((ZS147G.rec(sc)||{}).say.wake)+' ('+st.order.length+' / 3)'):'It rings ('+st.order.length+' / 3)','#a0fff0'); if(st.order.length>=3)ZS147G.solve(sc); }
        else { st.order=[]; sc._pzO.forEach(function(Q){ if(Q.o.t==='step'&&Q.im)Q.im.setScale(1); }); ZS147G.say((((ZS147G.rec(sc)||{}).say||{}).wrong)||'A wrong note — start again from the one with one mark','#ffb080'); } } if(!on)O._in=false; });
    // pushing a block: walk into it for a moment
    var k=sc.keys, dx=0, dy=0; if(k){ if(k.LEFT.isDown||k.A.isDown)dx=-1; else if(k.RIGHT.isDown||k.D.isDown)dx=1; if(k.UP.isDown||k.W.isDown)dy=-1; else if(k.DOWN.isDown||k.S.isDown)dy=1; } if(dx&&dy){ dx=0; dy=0; }
    var pushing=false; if(dx||dy)sc._pzO.forEach(function(O){ if(O.o.t!=='block'||ZS147G.onPlate(sc,O))return; var bx=O.bx*T+T/2, by=O.by*T+T/2; if(dx&&Math.abs(sc.py-by)<T*0.55&&(bx-sc.px)*dx>0&&Math.abs(bx-sc.px)<T*1.05||dy&&Math.abs(sc.px-bx)<T*0.55&&(by-sc.py)*dy>0&&Math.abs(by-sc.py)<T*1.15){ pushing=true; sc._pzPush=(sc._pzPush||0)+dt;
        if(sc._pzPush>0.28){ sc._pzPush=-0.1; var nx=O.bx+dx, ny=O.by+dy; if(sc.dtiles[ny]&&sc.dtiles[ny][nx]===DNG.FLOOR&&!(sc.stairsDownTile&&sc.stairsDownTile.x===nx&&sc.stairsDownTile.y===ny))ZS147G.moveBlock(sc,O,nx,ny); } } });
    if(!pushing)sc._pzPush=0;
    // the traps
    var g=sc._pzTrapG; sc._pzT+=dt; if(g){ g.clear(); var ps=sc.worldScene&&sc.worldScene.playerState;
      p.traps.forEach(function(Tr,ti){ if(st.trapOff[ti])return; var K=ZS147G.TRAPS[Tr.kind]||ZS147G.TRAPS.spikes, ph=((sc._pzT+ti*0.9)%ZS147G.PERIOD)/ZS147G.PERIOD, act=ph>0.62&&ph<0.9, warn=ph>0.42&&ph<=0.62, hit=false;
        Tr.cells.forEach(function(c,ci){ var x=c[0]*T, y=c[1]*T, cx=x+T/2, cy=y+T/2; if(tx===c[0]&&ty===c[1])hit=true;
          if(K.s==='pool'){ g.fillStyle(K.c,act?0.55:warn?0.32:0.18).fillEllipse(cx,cy,T*1.1,T*0.8); if(act)g.fillStyle(K.c2,0.35).fillEllipse(cx,cy-4,T*0.5,T*0.4); }
          else if(K.s==='spikes'){ g.fillStyle(0x2a2624,0.5); for(var s=0;s<4;s++)g.fillCircle(x+8+(s%2)*16,y+8+(s>>1)*16,2.2); if(act){ g.fillStyle(0xc8c4bc,0.95); for(var s2=0;s2<4;s2++){ var sx=x+8+(s2%2)*16, sy=y+8+(s2>>1)*16; g.fillTriangle(sx-3,sy+3,sx+3,sy+3,sx,sy-7); } } }
          else if(K.s==='fall'){ if(warn||act)g.fillStyle(0x000000,warn?0.15+0.3*(ph-0.42)/0.2:0.4).fillEllipse(cx,cy,T*0.8,T*0.5); if(act&&ci%2===0){ g.fillStyle(K.c,0.95).fillCircle(cx-4,cy-2,5).fillCircle(cx+5,cy+3,4); } }
          else if(K.s==='zap'){ g.lineStyle(1.5,K.c,act?0.95:0.25).strokeCircle(cx,cy,T*0.32); if(act){ g.lineStyle(2,0xe8f8ff,0.9); g.beginPath(); g.moveTo(cx-8,cy-8); g.lineTo(cx,cy-1); g.lineTo(cx-3,cy+2); g.lineTo(cx+8,cy+9); g.strokePath(); } }
          else { g.fillStyle(ci%2?K.c:K.c2,act?0.42:warn?0.2:0.08).fillCircle(cx+Math.sin(sc._pzT*2+ci)*3,cy,T*(act?0.55:0.35)); } });
        if(act&&hit&&ps&&!ps.godMode&&!(sc.playerIFrames>0)){ var dmg=Math.max(2,Math.round((ps.maxHp||100)*0.07)); ps.hp=Math.max(0,ps.hp-dmg); sc.playerIFrames=0.9; try{ sc._floatText(sc.px,sc.py-20,'-'+dmg,'#ff6a6a'); }catch(e){} if(!sc._pzTrapSaid){ sc._pzTrapSaid=1; ZS147G.say(K.m,'#ffb080'); } if(ps.hp<=0)sc._playerDied(); } }); }
    // the stairs: walk onto them (step off the ones you came by first)
    ZS147G.stairs(sc); },
  stairs:function(sc){ if(!ZS147G.on||sc._trialRun||sc._pzGo||sc._playerDead)return; var T=ZS147G.T(), u=sc.stairsUpTile, d=sc.isLastFloor?null:sc.stairsDownTile, on=function(t){ return t&&Math.abs(sc.px-(t.x*T+T/2))<T*0.5&&Math.abs(sc.py-(t.y*T+T/2))<T*0.55; }, dist=function(t){ return t?Math.hypot(sc.px-(t.x*T+T/2),sc.py-(t.y*T+T/2)):1e9; };
    if(!sc._pzArm){ if(dist(u)>T*1.8&&dist(d)>T*1.8)sc._pzArm=true; return; }
    var go=on(d)?'down':on(u)?'up':null; if(!go)return;
    if(go==='down'&&ZS147G.sealed(sc)){ if(!sc._pzSealSaid||Date.now()-sc._pzSealSaid>4000){ sc._pzSealSaid=Date.now(); var R=ZS147G.rec(sc)||{}; ZS147G.say('🔒 '+((R.say&&R.say.seal)||'The stair is sealed'),'#ffb080'); } return; }
    sc._pzGo=1;
    var fire=function(){ try{ ZS147G.take(sc,go); }catch(e){ sc._pzGo=0; } };
    try{ sc.cameras.main.fadeOut(220,0,0,0); sc.time.delayedCall(230,fire); }catch(e){ fire(); } },
  take:function(sc,go){ var I=sc._initData||{};
    if(go==='up'){ if(sc.floor===0){ sc._exitToWorld(null); return; } var fs=I.floorStates||{}; fs[sc.floor]=sc._saveFloorState(); sc.scene.restart(Object.assign({},I,{floor:sc.floor-1,floorStates:fs,arriveAt:'exit'})); return; }
    var fs2=I.floorStates||{}; fs2[sc.floor]=sc._saveFloorState(); if(typeof ZSAVE!=='undefined')ZSAVE.auto('down to floor '+(sc.floor+2)); sc.scene.restart(Object.assign({},I,{floor:sc.floor+1,floorStates:fs2,arriveAt:null})); }
};
if(typeof DungeonScene!=='undefined'){ var DP=DungeonScene.prototype;
  var _pzBL=DP._buildLabFloor; DP._buildLabFloor=function(spec){ var r=_pzBL.apply(this,arguments); try{ if(ZS147G.on)ZS147G.solids(this); }catch(e){ if(typeof console!=='undefined')console.warn('pz solids',e&&e.message); } return r; };
  // the puzzle rooms are kept free of the floor's own foes
  var _pzSM=DP._spawnMonstersLab; DP._spawnMonstersLab=function(){ var p=ZS147G.pz(this), keep=null, DWx=this.dtiles&&this.dtiles[0]?this.dtiles[0].length:0;
    try{ if(p&&p.rooms&&p.rooms.length&&this._labReach){ keep=this._labReach; var c=new Uint8Array(keep); p.rooms.forEach(function(r){ for(var y=r[1]-1;y<=r[1]+r[3];y++)for(var x=r[0]-1;x<=r[0]+r[2];x++)if(x>=0&&y>=0)c[y*DWx+x]=0; }); (p.traps||[]).forEach(function(t){ t.cells.forEach(function(q){ c[q[1]*DWx+q[0]]=0; }); }); this._labReach=c; } }catch(e){}
    try{ return _pzSM.apply(this,arguments); } finally { if(keep)this._labReach=keep; } };
  var _pzCr=DP.create; DP.create=function(){ var r=_pzCr.apply(this,arguments); try{ this._pzGo=0; this._pzO=null; if(ZS147G.on&&ZS147G.pz(this))ZS147G.mount(this); else this._pzArm=false; }catch(e){ if(typeof console!=='undefined')console.warn('pz mount',e&&e.message); } return r; };
  var _pzUp=DP.update; DP.update=function(t,ms){ var r=_pzUp.apply(this,arguments); try{ if(ZS147G.on&&this._lab&&!this._paused){ var dt=Math.min(0.05,(ms||16)/1000); if(this._pzO)ZS147G.tick(this,dt); else ZS147G.stairs(this); } }catch(e){} return r; };
  var _pzIn=DP._interact; DP._interact=function(){ var self=this, O=ZS147G.near(this), I=(this.interactables||[]).find(function(i){ return !i.opened&&Math.hypot(self.px-i.x,self.py-i.y)<ZS147G.T()*1.8; });
    if(O&&(!I||Math.hypot(this.px-O.x,this.py-O.y)<=Math.hypot(this.px-I.x,this.py-I.y))){ ZS147G.use(this,O); return; }
    if(I&&I.type==='stairs_down'&&ZS147G.sealed(this)){ var R=ZS147G.rec(this)||{}; ZS147G.say('🔒 '+((R.say&&R.say.seal)||'The stair is sealed'),'#ffb080'); return; }
    return _pzIn.apply(this,arguments); };
  var _pzPr=DP._updateInteractPrompt; DP._updateInteractPrompt=function(){ var r=_pzPr.apply(this,arguments); try{ var O=ZS147G.near(this), self=this, I=(this.interactables||[]).find(function(i){ return !i.opened&&Math.hypot(self.px-i.x,self.py-i.y)<ZS147G.T()*1.8; });
      if(O&&this.interactPrompt&&(!I||Math.hypot(this.px-O.x,this.py-O.y)<=Math.hypot(this.px-I.x,this.py-I.y)))this.interactPrompt.setText('[Tab] '+ZS147G.label(this,O)).setPosition(this.px,this.py-52).setVisible(true);
      else if(I&&I.type==='stairs_down'&&ZS147G.sealed(this)&&this.interactPrompt)this.interactPrompt.setText('🔒 Sealed — '+(((ZS147G.rec(this)||{}).say||{}).seal||'')).setPosition(this.px,this.py-52).setVisible(true);
      else if(I&&(I.type==='stairs_down'||I.type==='stairs_up')&&this.interactPrompt&&this.interactPrompt.visible&&ZS147G.on&&!this._trialRun)this.interactPrompt.setText(this.interactPrompt.text.replace('[Tab] ','[walk on] '));
    }catch(e){} return r; };
  // a locked hidden door does not give to a bump until its trick is done
  if(DP._zspOpen){ var _pzOp=DP._zspOpen; DP._zspOpen=function(s){ if(s&&s._lock&&!ZS147G.unlocked(this,s)){ if(!this._pzLockSaid||Date.now()-this._pzLockSaid>5000){ this._pzLockSaid=Date.now(); ZS147G.say(s._lock==='cab'?'The cracked wall has a keyhole. A cabinet close by may hold its key':s._lock==='plate'?'The cracked wall will not move. A pressure plate close by is not pressed':'The cracked wall will not move — not until this floor\'s puzzle is done','#ffb080'); } return; } return _pzOp.apply(this,arguments); }; }
}
