// ═══════════════════════════════════════════════════════════════════════
// ║ 27zj-vitals145.js — round 145 (Kris: "instead of being on top of the inventory, let's put health and mana off on the left on the side, as
// ║ well as making it more narrow and long. Then the numbers should be at the top, with the health and mana level looking like a thermometer of
// ║ sorts below it. Come up with 5 different options to consider").
// ║ Health and mana leave the top of the inventory and stand beside it on the left: two tall, narrow gauges, the numbers on top, the level
// ║ rising and falling inside like a thermometer, a heart and a drop in the bulbs at the bottom. Five looks (the Lab shows them all):
// ║   glass  — two glass thermometers in a dark wooden case;
// ║   rune   — two carved runestone pillars, the level glowing in the cut channel;
// ║   roots  — two World Tree roots, the sap rising inside the bark;
// ║   iron   — two forged iron gauges with brass rivets and tick marks;
// ║   banner — two hanging cloth banners, the color filling up from the hem.
// ║ ZVIT.SIDE picks the look (null keeps the bars across the top). The "+12" still rises beside the number when something heals you.
// ═══════════════════════════════════════════════════════════════════════
ZVIT.SIDE='glass';
ZVIT.SIDES=['glass','rune','roots','iron','banner'];
ZVIT.side=function(){ var m=document.getElementById('modal-inventory'); if(!m||m.style.display==='none')return null; var box=m.querySelector('.modal'); if(!box)return null;
  var v=document.getElementById('zvs'); if(!v){ v=document.createElement('div'); v.id='zvs';
    var ic=function(id,em){ var u=typeof ZHUD!=='undefined'&&ZHUD.pic?ZHUD.pic(id):null; return u?'<img src="'+u+'" alt="">':'<span data-zi="'+id+'">'+em+'</span>'; };
    v.innerHTML=['hp','mp'].map(function(k){ return '<div class="zvs-g zvs-'+k+'"><div class="zvs-n"><b></b><small></small></div><div class="zvs-t"><i><u></u></i><s></s></div><div class="zvs-bulb">'+(k==='hp'?ic('ui_heart','❤️'):ic('ui_mana','💧'))+'</div></div>'; }).join('');
    m.appendChild(v); }
  v.className='zvs-'+ZVIT.SIDE;
  // beside the inventory, on its left; the inventory steps right on a narrow screen to make room
  var cw=v.offsetWidth||132; box.style.marginLeft=''; var r=box.getBoundingClientRect(); if(r.left<cw+18){ box.style.marginLeft=(cw+18-r.left+r.left*0)+'px'; r=box.getBoundingClientRect(); }
  var h=Math.min(r.height*0.86,560); v.style.left=Math.max(6,r.left-cw-12)+'px'; v.style.top=(r.top+Math.min(40,r.height*0.06))+'px'; v.style.height=Math.max(260,h)+'px';
  return v; };
(function(){ var t0=ZVIT.tick; ZVIT.tick=function(){ if(!ZVIT.SIDE){ var o=document.getElementById('zvs'); if(o)o.remove(); var z=document.getElementById('zvit'); if(z)z.style.display=''; return t0.apply(ZVIT,arguments); }
    var z0=document.getElementById('zvit'); if(z0)z0.style.display='none';
    var v=ZVIT.side(); if(!v){ ZVIT.last=null; return; } var ps=ZVIT.ps(); if(!ps)return;
    var hp=Math.max(0,Math.round(ps.hp||0)), mh=ps.maxHp||1, mp=Math.floor(ps.mana||0), mm=ZVIT.spell(ps)?(ps.maxMana||0):0, G=v.querySelectorAll('.zvs-g');
    var put=function(g,a,b){ g.querySelector('.zvs-n b').textContent=a; g.querySelector('.zvs-n small').textContent='/ '+b; g.querySelector('.zvs-t u').style.height=Math.max(0,Math.min(100,a/b*100))+'%'; };
    put(G[0],hp,mh); G[1].style.display=mm>0?'':'none'; if(mm>0)put(G[1],mp,mm);
    var L=ZVIT.last; if(L){ if(hp>L.hp)ZVIT.pop(G[0].querySelector('.zvs-n'),hp-L.hp); if(mm>0&&mp>L.mp+1)ZVIT.pop(G[1].querySelector('.zvs-n'),mp-L.mp); } ZVIT.last={hp:hp,mp:mp}; }; })();
(function(){ if(typeof document==='undefined')return; var st=document.createElement('style'); st.textContent=
  /* the frame shared by all five: two gauges side by side, numbers on top, the tube, the bulb */
  '#zvs{position:fixed;z-index:3;display:flex;gap:10px;padding:10px 10px 12px;width:auto;box-sizing:border-box;pointer-events:none}'+
  '#zvs .zvs-g{position:relative;width:52px;display:flex;flex-direction:column;align-items:center;gap:6px}'+
  '#zvs .zvs-n{position:relative;text-align:center;line-height:1;font-family:"Segoe UI",sans-serif;color:#fff;text-shadow:0 0 3px #000,1px 1px 0 #000,-1px -1px 0 #000,1px -1px 0 #000,-1px 1px 0 #000}'+
  '#zvs .zvs-n b{display:block;font:800 21px "Segoe UI",sans-serif}#zvs .zvs-n small{display:block;font:600 11px "Segoe UI",sans-serif;opacity:.85;margin-top:2px}'+
  '#zvs .zvs-n .zvit-up{position:absolute;right:auto;left:100%;top:0;margin-left:2px}'+
  '#zvs .zvs-t{position:relative;flex:1;width:24px}#zvs .zvs-t i{position:absolute;inset:0;border-radius:12px 12px 0 0;overflow:hidden;background:rgba(0,0,0,.55);box-shadow:inset 0 2px 4px rgba(0,0,0,.8)}'+
  '#zvs .zvs-t u{position:absolute;left:0;right:0;bottom:0;transition:height .35s ease-out}#zvs .zvs-t s{position:absolute;inset:0;pointer-events:none}'+
  '#zvs .zvs-bulb{position:relative;width:44px;height:44px;margin-top:-10px;border-radius:50%;display:flex;align-items:center;justify-content:center}#zvs .zvs-bulb img{width:30px;height:30px;object-fit:contain}#zvs .zvs-bulb span{font-size:22px}'+
  '#zvs .zvs-hp u{background:linear-gradient(90deg,#8e1f17,#e5473a 45%,#ff8a74)}#zvs .zvs-mp u{background:linear-gradient(90deg,#123f8a,#2f8fe0 45%,#7fe9f7)}'+
  /* glass: a wooden case, clear tubes with a shine and tick marks, glass bulbs */
  '#zvs.zvs-glass{background:linear-gradient(180deg,#3a2716,#24170c);border:2px solid #7a5530;border-radius:14px;box-shadow:0 6px 18px rgba(0,0,0,.6),inset 0 0 0 2px rgba(255,214,150,.12)}'+
  '#zvs.zvs-glass .zvs-t i{background:rgba(200,230,255,.08);border:2px solid rgba(220,240,255,.45);border-bottom:0}'+
  '#zvs.zvs-glass .zvs-t s{background:linear-gradient(90deg,transparent 18%,rgba(255,255,255,.35) 26%,transparent 38%),repeating-linear-gradient(180deg,transparent 0 9.5%,rgba(255,255,255,.35) 9.5% 10%);background-size:100% 100%,30% 100%;background-repeat:no-repeat;background-position:0 0,100% 0;border-radius:12px 12px 0 0}'+
  '#zvs.zvs-glass .zvs-bulb{background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.5),rgba(200,230,255,.12) 40%,rgba(0,0,0,.4));border:2px solid rgba(220,240,255,.5)}'+
  '#zvs.zvs-glass .zvs-hp .zvs-bulb{background-color:#a3271c}#zvs.zvs-glass .zvs-mp .zvs-bulb{background-color:#1d5fb4}'+
  /* rune: grey runestone pillars, the level a glowing channel, gold caps */
  '#zvs.zvs-rune{background:transparent}#zvs.zvs-rune .zvs-g{width:60px;padding:8px 0 6px;background:linear-gradient(90deg,#4a4e54,#7d838b 45%,#545a61);border-radius:16px 16px 6px 6px;box-shadow:0 6px 14px rgba(0,0,0,.6),inset 0 2px 0 rgba(255,255,255,.18),inset 0 -3px 0 rgba(0,0,0,.35)}'+
  '#zvs.zvs-rune .zvs-n{padding:4px 6px;border-radius:8px;background:linear-gradient(180deg,#c9a24a,#8a6a24);box-shadow:inset 0 1px 0 rgba(255,240,190,.6)}#zvs.zvs-rune .zvs-n b{font-size:18px}'+
  '#zvs.zvs-rune .zvs-t{width:16px}#zvs.zvs-rune .zvs-t i{border-radius:8px;background:#22252a;box-shadow:inset 0 2px 5px #000}'+
  '#zvs.zvs-rune .zvs-hp u{box-shadow:0 0 10px #ff5a3c}#zvs.zvs-rune .zvs-mp u{box-shadow:0 0 10px #4ff0e0}#zvs.zvs-rune .zvs-mp u{background:linear-gradient(90deg,#0f6a6a,#2fd6c8 45%,#9ff8f0)}'+
  '#zvs.zvs-rune .zvs-t s{background:repeating-linear-gradient(180deg,transparent 0 18%,rgba(201,162,74,.55) 18% 19.5%)}#zvs.zvs-rune .zvs-bulb{width:40px;height:40px;margin-top:-2px;background:radial-gradient(circle,#3b3f45,#22252a);border:2px solid #c9a24a;border-radius:10px;transform:rotate(45deg)}#zvs.zvs-rune .zvs-bulb>*{transform:rotate(-45deg)}'+
  /* roots: bark tubes twisting around the level, moss at the foot, the sap glowing */
  '#zvs.zvs-roots{background:transparent}#zvs.zvs-roots .zvs-t{width:30px}#zvs.zvs-roots .zvs-t i{left:5px;right:5px;border-radius:10px 10px 0 0;background:#1a120a}'+
  '#zvs.zvs-roots .zvs-t s{display:none}#zvs.zvs-roots .zvs-t::before{content:"";position:absolute;inset:-4px -4px 0;border-radius:16px 16px 0 0;border:7px solid #6a4423;border-bottom:0;border-image:repeating-linear-gradient(165deg,#7d532b 0 7px,#4a2e14 7px 10px,#8f6234 10px 15px,#3a240f 15px 18px) 7;filter:drop-shadow(0 3px 4px rgba(0,0,0,.7))}'+
  '#zvs.zvs-roots .zvs-t::after{content:"";position:absolute;left:-10px;top:30%;width:14px;height:10px;border-radius:0 8px 8px 0;background:#6a4423;box-shadow:42px 90px 0 -1px #5a3a1e,0 160px 0 0 #7d532b}'+
  '#zvs.zvs-roots .zvs-hp u{background:linear-gradient(90deg,#7a1a10,#d9452e 45%,#ffb07a)}#zvs.zvs-roots .zvs-mp u{background:linear-gradient(90deg,#0f4a6a,#2fa8d0 45%,#a8f4ff)}'+
  '#zvs.zvs-roots .zvs-bulb{background:radial-gradient(circle at 40% 35%,#6d8a3a,#2f4416);border:3px solid #7a5530;box-shadow:0 4px 10px rgba(0,0,0,.6)}'+
  '#zvs.zvs-roots .zvs-n{padding:4px 5px;border-radius:10px;background:rgba(40,26,12,.85);border:2px solid #7a5530}'+
  /* iron: a dark forged plate with brass rivets, tick marks with long ones every quarter */
  '#zvs.zvs-iron{background:linear-gradient(180deg,#2c3036,#1a1d21);border:3px solid #4a4f57;border-radius:8px;box-shadow:0 6px 18px rgba(0,0,0,.65),inset 0 0 0 1px rgba(255,255,255,.08)}'+
  '#zvs.zvs-iron::before,#zvs.zvs-iron::after{content:"";position:absolute;left:6px;right:6px;height:8px;background:radial-gradient(circle,#d8b25a 0 3px,transparent 3.5px) 0 0/calc(50% - 0px) 8px repeat-x}#zvs.zvs-iron::before{top:4px}#zvs.zvs-iron::after{bottom:4px}'+
  '#zvs.zvs-iron .zvs-n{margin-top:6px}#zvs.zvs-iron .zvs-t{width:20px}#zvs.zvs-iron .zvs-t i{border-radius:3px;border:2px solid #6b717a;background:#0c0e10}'+
  '#zvs.zvs-iron .zvs-t s{left:-9px;right:-9px;background:repeating-linear-gradient(180deg,#c8b07a 0 2px,transparent 2px 25%),repeating-linear-gradient(180deg,rgba(200,176,122,.6) 0 1px,transparent 1px 6.25%);background-size:6px 100%,4px 100%;background-position:0 0,1px 0;background-repeat:no-repeat}'+
  '#zvs.zvs-iron .zvs-bulb{border-radius:6px;background:linear-gradient(180deg,#5a6068,#30353b);border:2px solid #d8b25a;width:40px;height:40px;margin-top:-4px}'+
  /* banner: two hanging cloth banners on a rod, the color filling up from the hem, a gold fringe */
  '#zvs.zvs-banner{background:transparent;padding-top:16px}#zvs.zvs-banner::before{content:"";position:absolute;left:2px;right:2px;top:6px;height:8px;border-radius:4px;background:linear-gradient(180deg,#e0bd6a,#8a6a24);box-shadow:0 2px 4px rgba(0,0,0,.6)}'+
  '#zvs.zvs-banner .zvs-g{width:58px;padding:8px 0 0;background:linear-gradient(90deg,#2a2018,#4a3624 50%,#2a2018);clip-path:polygon(0 0,100% 0,100% 100%,50% calc(100% - 18px),0 100%);box-shadow:inset 0 0 0 2px #c9a24a}'+
  '#zvs.zvs-banner .zvs-t{width:30px;margin-bottom:4px}#zvs.zvs-banner .zvs-t i{border-radius:2px;background:rgba(0,0,0,.45);box-shadow:inset 0 0 0 2px rgba(201,162,74,.6)}'+
  '#zvs.zvs-banner .zvs-t s{background:repeating-linear-gradient(90deg,transparent 0 3px,rgba(255,255,255,.06) 3px 4px)}'+
  '#zvs.zvs-banner .zvs-bulb{width:36px;height:36px;margin:0 0 22px;background:none}'+
  '@media (max-width:760px){#zvs .zvs-g{width:44px}#zvs .zvs-n b{font-size:17px}}';
  document.head.appendChild(st); })();
// ── round 145c (Kris: "the health and mana still shows the old pixel art, and not painted art yet"): the painted gauges (r145: five World Tree
// roots, five runic) take over as soon as their paintings are in. Each painting is measured once in the page — the empty slot (where the level
// rises), the plaque above it (the numbers) and the socket below (the heart or the drop) are found from its transparent parts — so any of the
// ten fits without hand-placed numbers. Until they are in, the drawn look stays. ZVIT.PAINT picks the painting; the Lab shows all ten.
ZVIT.PAINTS=['obelisk2_a','obelisk2_b','obelisk2_c','roots_slim','roots_braid','roots_trunk','roots_leaf','roots_old','rune_pillar','rune_obelisk','rune_gilded','rune_knot','rune_crystal'];
ZVIT.PAINT='obelisk2_a';      /* round 146: Kris's favorite (a tighter take is being painted: gauge_obelisk2_a..c) */ ZVIT._geo={};
ZVIT.geo=function(id){ if(ZVIT._geo[id]!==undefined)return ZVIT._geo[id]; var u=typeof ZHUD!=='undefined'&&ZHUD.pic?ZHUD.pic(id):null; if(!u)return null; ZVIT._geo[id]=null;
  var im=new Image(); im.onload=function(){ try{ var W=im.naturalWidth, H=im.naturalHeight, c=document.createElement('canvas'); c.width=W; c.height=H; var x=c.getContext('2d'); x.drawImage(im,0,0); var D=x.getImageData(0,0,W,H).data, A=function(i,j){ return D[(j*W+i)*4+3]; };
      // the painted parts' box
      var x0=W,x1=0,y0=H,y1=0; for(var j=0;j<H;j+=2)for(var i=0;i<W;i+=2)if(A(i,j)>40){ if(i<x0)x0=i; if(i>x1)x1=i; if(j<y0)y0=j; if(j>y1)y1=j; }
      var cx=Math.round((x0+x1)/2), run=[], best=null, cur=null;
      // down the middle: transparent stretches inside the frame (the slot is the longest, the socket the lowest)
      for(var j2=y0;j2<=y1;j2++){ var t=A(cx,j2)<40; if(t){ if(!cur)cur={a:j2,b:j2}; else cur.b=j2; } else if(cur){ run.push(cur); cur=null; } } if(cur)run.push(cur);
      run.forEach(function(r){ if(!best||r.b-r.a>best.b-best.a)best=r; }); if(!best){ ZVIT._geo[id]=false; return; }
      var mid=Math.round((best.a+best.b)/2), l=cx, r2=cx; while(l>x0&&A(l-1,mid)<40)l--; while(r2<x1&&A(r2+1,mid)<40)r2++;
      var sock=run.filter(function(r){ return r.a>best.b+4; }).sort(function(a,b){ return (b.b-b.a)-(a.b-a.a); })[0];
      var bw=x1-x0, bh=y1-y0, f=function(v,o,s){ return (v-o)/s; };
      /* round 146 (Kris: the numbers must not sit on the carving): the plaque is the widest solid band above the slot, not the halfway point — a
         pointed or gem-capped top no longer pulls the numbers up onto the spire */
      var wid=function(j){ var n=0; for(var i=x0;i<=x1;i+=2)if(A(i,j)>40)n++; return n; }, WS=[], mw=0; for(var j3=y0;j3<best.a;j3++){ var w3=wid(j3); WS.push(w3); if(w3>mw)mw=w3; }
      var pb=null, pc=null; WS.forEach(function(w3,k){ if(w3>=mw*0.8){ if(!pc)pc={a:k,b:k}; else pc.b=k; } else if(pc){ if(!pb||pc.b-pc.a>pb.b-pb.a)pb=pc; pc=null; } }); if(pc&&(!pb||pc.b-pc.a>pb.b-pb.a))pb=pc;
      var plq=pb?y0+(pb.a+pb.b)/2:y0+(best.a-y0)/2;
      ZVIT._geo[id]={u:u,ar:bw/bh,crop:[x0/W,y0/H,bw/W,bh/H],slot:[f(l,x0,bw),f(best.a,y0,bh),f(r2+1,x0,bw),f(best.b+1,y0,bh)],sock:sock?[0.5,f((sock.a+sock.b)/2,y0,bh),f(sock.b-sock.a,y0,bh)]:[0.5,0.93,0.07],plaque:[0.5,f(plq,y0,bh)]};
      if(ZVIT._tick)ZVIT._tick(); }catch(e){ ZVIT._geo[id]=false; } };
  im.src=u; return null; };
ZVIT.paintGauge=function(v,id){ var G=ZVIT.geo('gauge_'+id); if(!G)return false; v.className='zvs-pt'; var H=parseFloat(v.style.height)||400, h=H-24, w=h*G.ar;
  [].forEach.call(v.querySelectorAll('.zvs-g'),function(g){ g.style.width=w+'px'; g.style.height=h+'px';
    g.style.backgroundImage='url("'+G.u+'")'; g.style.backgroundSize=(100/G.crop[2])+'% '+(100/G.crop[3])+'%'; g.style.backgroundPosition=(G.crop[2]<1?G.crop[0]/(1-G.crop[2])*100:0)+'% '+(G.crop[3]<1?G.crop[1]/(1-G.crop[3])*100:0)+'%';
    var t=g.querySelector('.zvs-t'); t.style.left=(G.slot[0]*100)+'%'; t.style.top=(G.slot[1]*100)+'%'; t.style.width=((G.slot[2]-G.slot[0])*100)+'%'; t.style.height=((G.slot[3]-G.slot[1])*100)+'%';
    var n=g.querySelector('.zvs-n'); n.style.top=(G.plaque[1]*100)+'%';
    var b=g.querySelector('.zvs-bulb'); b.style.top=(G.sock[1]*100)+'%'; b.style.width=b.style.height=Math.max(18,G.sock[2]*h*0.9)+'px'; });
  return true; };
(function(){ var t1=ZVIT.tick; ZVIT._tick=function(){ try{ ZVIT.tick(); }catch(e){} }; ZVIT.tick=function(){ t1.apply(ZVIT,arguments); var v=document.getElementById('zvs'); if(!v||!ZVIT.SIDE||!ZVIT.PAINT)return; if(!ZVIT.paintGauge(v,ZVIT.PAINT)){ if(v.className==='zvs-pt')v.className='zvs-'+ZVIT.SIDE; } }; })();
(function(){ if(typeof document==='undefined')return; var st=document.createElement('style'); st.textContent=
  '#zvs.zvs-pt{background:none;border:0;box-shadow:none;gap:6px;padding:4px}#zvs.zvs-pt .zvs-g{display:block;position:relative;background-repeat:no-repeat;padding:0;clip-path:none;box-shadow:none;filter:drop-shadow(0 4px 8px rgba(0,0,0,.6))}'+
  '#zvs.zvs-pt .zvs-t{position:absolute;flex:none}#zvs.zvs-pt .zvs-t i{border-radius:3px;background:rgba(0,0,0,.35);box-shadow:none;border:0}#zvs.zvs-pt .zvs-t s{display:none}#zvs.zvs-pt .zvs-t::before,#zvs.zvs-pt .zvs-t::after{display:none}'+
  '#zvs.zvs-pt .zvs-n{position:absolute;left:50%;transform:translate(-50%,-50%);padding:0;background:none;border:0;white-space:nowrap}#zvs.zvs-pt .zvs-n b{font-size:19px}'+
  '#zvs.zvs-pt .zvs-bulb{position:absolute;left:50%;transform:translate(-50%,-50%);margin:0;background:none;border:0;box-shadow:none}#zvs.zvs-pt .zvs-bulb img{width:72%;height:72%}';
  document.head.appendChild(st); })();
