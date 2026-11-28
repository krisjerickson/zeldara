// ═══════════════════════════════════════════════════════════════════════
// ║ 79n9-c-lab-look144.js — round 144 (Kris: "see if we can make the fire in the feast hall move. make a lab for this", and on vis_cloud / vis_grade:
// ║ "maybe — need it in the lab first"). Live demos on the game's own paintings. Picks: l144-fire (A|B|C via the ✓ on each), l144-cloud-*, l144-grade-*.
// ═══════════════════════════════════════════════════════════════════════
(function(){ if(typeof LAB_TABS==='undefined'||typeof VR144==='undefined')return;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }, P=function(k){ return LabApp.picks[k]||{}; };
  var tag=function(k){ var v=P(k).verdict; return '<span class="wl-seg" data-k="'+k+'">'+[['pick','✓'],['maybe','?'],['cut','✗']].map(function(b){ return '<button class="vbtn wl-sg'+(v===b[0]?' on '+b[0]:'')+'" data-v="'+b[0]+'">'+b[1]+'</button>'; }).join('')+'</span>'; };
  var note=function(k,ph){ return '<input class="tl-n wl-n" data-k="'+k+'" value="'+esc(P(k).notes||'')+'" placeholder="'+(ph||'Note…')+'">'; };
  // the hall's fires, traced on the painting (fractions of its width and height): the braziers' flames and the fire trench down the middle
  var BRZ=[[0.405,0.062],[0.595,0.062],[0.176,0.15],[0.829,0.15],[0.373,0.21],[0.627,0.21],[0.345,0.525],[0.655,0.525],[0.33,0.705],[0.67,0.705],[0.083,0.695],[0.918,0.695],[0.19,0.885],[0.81,0.885]];
  var TR=[0.485,0.515,0.26,0.585];
  var noise=function(t,s){ return 0.5+0.25*Math.sin(t*2.3+s*1.7)+0.15*Math.sin(t*5.1+s*3.3)+0.1*Math.sin(t*11.7+s*7.9); };
  var glow=function(x,cx,cy,r,a,col){ var g=x.createRadialGradient(cx,cy,0,cx,cy,r); g.addColorStop(0,'rgba('+col+','+a+')'); g.addColorStop(1,'rgba('+col+',0)'); x.fillStyle=g; x.beginPath(); x.arc(cx,cy,r,0,7); x.fill(); };
  var tongue=function(x,cx,by,w,h,lean,a){ // one flame tongue: a teardrop of soft painted colour, gold core
    [[1,'255,120,30',0.75],[0.66,'255,190,60',0.85],[0.36,'255,246,200',0.95]].forEach(function(L){ var ww=w*L[0], hh=h*L[0], tx=cx+lean*hh*0.6; x.beginPath(); x.moveTo(cx-ww/2,by); x.bezierCurveTo(cx-ww*0.6,by-hh*0.45,tx-ww*0.15,by-hh*0.75,tx,by-hh); x.bezierCurveTo(tx+ww*0.15,by-hh*0.75,cx+ww*0.6,by-hh*0.45,cx+ww/2,by); x.closePath();
      var g=x.createLinearGradient(0,by,0,by-hh); g.addColorStop(0,'rgba('+L[1]+','+(L[2]*a)+')'); g.addColorStop(1,'rgba('+L[1]+',0)'); x.fillStyle=g; x.fill(); }); };
  var embers={};
  var FIRE=function(mode,cv,img,t,dt){ var x=cv.getContext('2d'), W=cv.width, H=cv.height; x.globalCompositeOperation='source-over'; x.drawImage(img,0,0,W,H); if(mode==='none')return;
    x.globalCompositeOperation='lighter';
    BRZ.forEach(function(b,i){ var n=noise(t,i), cx=b[0]*W, cy=b[1]*H; glow(x,cx,cy+H*0.01,W*(0.035+0.012*n),0.18+0.22*n,'255,170,70');
      if(mode==='B'){ for(var k=0;k<3;k++){ var nk=noise(t*1.6,i*3+k); tongue(x,cx+(k-1)*W*0.006,cy+H*0.016,W*(0.014-0.003*Math.abs(k-1)),H*(0.035+0.03*nk),(noise(t*2,i+k*5)-0.5)*0.6,0.55+0.4*nk); } } });
    // the trench: a row of glows (and tongues) down its length
    for(var j=0;j<10;j++){ var v=TR[2]+(TR[3]-TR[2])*(j+0.5)/10, cx=(TR[0]+TR[1])/2*W, cy=v*H, n=noise(t*1.3,20+j); glow(x,cx,cy,W*(0.022+0.01*n),0.14+0.2*n,'255,150,50');
      if(mode==='B'){ tongue(x,cx+(noise(t,40+j)-0.5)*W*0.01,cy+H*0.012,W*0.016,H*(0.02+0.03*n),(noise(t*2.4,60+j)-0.5)*0.7,0.5+0.45*n); } }
    // embers rising
    var E=embers[mode]||(embers[mode]=[]); if(E.length<90&&Math.random()<0.9){ var s=Math.random()<0.4?[TR[0]+(TR[1]-TR[0])*Math.random(),TR[2]+(TR[3]-TR[2])*Math.random()]:BRZ[(Math.random()*BRZ.length)|0]; E.push({x:s[0]*W,y:s[1]*H,vx:(Math.random()-0.5)*10,vy:-18-Math.random()*26,l:0,L:1.4+Math.random()*1.8}); }
    for(var e=E.length-1;e>=0;e--){ var p=E[e]; p.l+=dt; p.x+=p.vx*dt+Math.sin(t*3+e)*0.3; p.y+=p.vy*dt; if(p.l>p.L){ E.splice(e,1); continue; } var a=1-p.l/p.L; x.fillStyle='rgba(255,'+(170+((e*37)%80))+',90,'+a+')'; x.fillRect(p.x,p.y,2,2); }
    x.globalCompositeOperation='source-over'; };
  // cloud shadows: soft dark blobs drifting across the view (one shared picture in the game)
  var CLOUDS=[]; for(var c=0;c<7;c++)CLOUDS.push({x:Math.random(),y:Math.random(),r:0.12+Math.random()*0.16,sx:1+Math.random()*0.8});
  var CLOUD=function(mode,cv,img,t){ var x=cv.getContext('2d'), W=cv.width, H=cv.height; x.globalCompositeOperation='source-over'; x.drawImage(img,0,0,W,H); if(mode==='none')return; var a=mode==='soft'?0.16:0.3, spd=mode==='soft'?0.012:0.02;
    x.globalCompositeOperation='multiply'; CLOUDS.forEach(function(C,i){ var cx=((C.x+t*spd*C.sx/3)%1.4-0.2)*W, cy=(C.y+t*spd*0.25%1)*H%H; for(var k=0;k<4;k++){ var ox=Math.cos(i*2+k*1.9)*C.r*W*0.4, oy=Math.sin(i*3+k*1.3)*C.r*H*0.25; var g=x.createRadialGradient(cx+ox,cy+oy,0,cx+ox,cy+oy,C.r*W*0.55); g.addColorStop(0,'rgba(40,50,70,'+a+')'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(0,0,W,H); } });
    x.globalCompositeOperation='source-over'; };
  // colour grade per realm: one overlay (soft-light colour + a gentle vignette)
  var GR={gild:['Gildenmark — golden','255,200,110',0.22],fern:['Fernheim — misty green','140,200,170',0.24],crag:['Cragland — cool','130,160,210',0.24],cind:['Cinderheim — ember','255,120,70',0.24]};
  var GRADE=function(mode,cv,img){ var x=cv.getContext('2d'), W=cv.width, H=cv.height; x.globalCompositeOperation='source-over'; x.drawImage(img,0,0,W,H); var G=GR[mode]; if(!G)return;
    x.globalCompositeOperation='soft-light'; x.fillStyle='rgba('+G[1]+','+(G[2]*2.2)+')'; x.fillRect(0,0,W,H); x.globalCompositeOperation='source-over';
    var v=x.createRadialGradient(W/2,H/2,H*0.35,W/2,H/2,H*0.85); v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(10,8,20,0.32)'); x.fillStyle=v; x.fillRect(0,0,W,H); };
  var cards=[]; var loop=function(){ var now=performance.now()/1000; cards.forEach(function(C){ if(!C.cv.isConnected||!C.img.complete)return; var dt=Math.min(0.1,now-(C.t||now)); C.t=now; C.f(C.mode(),C.cv,C.img,now,dt); }); requestAnimationFrame(loop); };
  LAB_TABS.push({ id:'look144', name:'Moving fire, clouds & colour',
    blurb:'<b>Round 144 — see them move, then ✓ the one you want.</b> The feast hall\'s fire (three ways), the cloud shadows and the realm colour grades you marked "need it in the Lab first" — all running live on the game\'s own paintings. Nothing here costs a new download except option C.',
    designs:[{id:'look144',name:'Moving fire, clouds & colour'}],
    render:function(){ var h='';
      h+='<div class="w4-c"><h3>The feast hall\'s fire</h3><div class="l144-btns" data-g="fire">'+[['none','Still (now)'],['A','A · Flicker & embers'],['B','B · Flames that dance']].map(function(b,i){ return '<button class="vbtn'+(i===2?' on':'')+'" data-m="'+b[0]+'">'+b[1]+'</button>'; }).join(' ')+'</div>'+
        '<canvas class="l144-cv" data-k="fire" width="1152" height="768" style="width:100%;border-radius:8px;background:#000"></canvas>'+
        '<p class="w4-p"><b>A · Flicker & embers</b> — every brazier and the trench breathe with warm light (one shared glow picture, added light), sparks rising. Cheapest: ≈ 25 sprites and one pooled spark emitter.</p><div class="w4-a">'+tag('l144-fireA')+note('l144-fireA')+'</div>'+
        '<p class="w4-p"><b>B · Flames that dance</b> — A, plus flame tongues drawn in the painting\'s colours that lean, stretch and flicker over each brazier and along the trench. ≈ 60 small sprites; no new download.</p><div class="w4-a">'+tag('l144-fireB')+note('l144-fireB')+'</div>'+
        '<p class="w4-p"><b>C · The hall painted in four frames</b> — like the hearth: the same painting four times with only the flames different, played as a loop (and A\'s light on top). The finest, but 4 × 1536×1024 paintings to make and ≈ 1.2 MB more to load when you walk in. Not shown here (it needs painting first).</p><div class="w4-a">'+tag('l144-fireC')+note('l144-fireC')+'</div></div>';
      h+='<div class="w4-c"><h3>Cloud shadows (vis_cloud)</h3><div class="l144-btns" data-g="cloud">'+[['none','Off'],['soft','Soft (recommended)'],['strong','Stronger']].map(function(b,i){ return '<button class="vbtn'+(i===1?' on':'')+'" data-m="'+b[0]+'">'+b[1]+'</button>'; }).join(' ')+'</div>'+
        '<canvas class="l144-cv" data-k="cloud" width="1280" height="720" style="width:100%;border-radius:8px;background:#000"></canvas><p class="w4-p">One big soft shadow picture sliding over the ground by day (off indoors, at night and in sites). One sprite.</p><div class="w4-a">'+tag('l144-cloud')+note('l144-cloud','Cloud shadows…')+'</div></div>';
      h+='<div class="w4-c"><h3>A look for each realm (vis_grade)</h3><div class="l144-btns" data-g="grade">'+[['none','None (now)']].concat(Object.keys(GR).map(function(k){ return [k,GR[k][0]]; })).map(function(b,i){ return '<button class="vbtn'+(i===1?' on':'')+'" data-m="'+b[0]+'">'+b[1]+'</button>'; }).join(' ')+'</div>'+
        '<canvas class="l144-cv" data-k="grade" width="1280" height="720" style="width:100%;border-radius:8px;background:#000"></canvas><p class="w4-p">A gentle colour wash and a soft dark edge, eased in as you cross into a realm. One overlay. (The same village shown in each look, so you can compare.)</p>'+
        Object.keys(GR).map(function(k){ return '<div class="w4-a"><b style="min-width:200px;display:inline-block">'+GR[k][0]+'</b>'+tag('l144-grade-'+k)+note('l144-grade-'+k)+'</div>'; }).join('')+'</div>';
      setTimeout(function(){ cards=[]; var mk=function(k,src,f){ var cv=document.querySelector('.l144-cv[data-k="'+k+'"]'); if(!cv)return; var img=new Image(); img.src=src; var g=document.querySelector('.l144-btns[data-g="'+k+'"]');
          cards.push({cv:cv,img:img,f:f,mode:function(){ var b=g&&g.querySelector('.on'); return b?b.getAttribute('data-m'):'none'; }});
          if(g)g.onclick=function(e){ var b=e.target.closest('button'); if(!b)return; [].forEach.call(g.querySelectorAll('button'),function(q){ q.classList.toggle('on',q===b); }); }; };
        mk('fire',VR144.hall,FIRE); mk('cloud',VR144.village,CLOUD); mk('grade',VR144.village,GRADE); if(!window.__l144){ window.__l144=1; requestAnimationFrame(loop); } },0);
      return h; } });
  if(typeof LTODO!=='undefined')LTODO.add({id:'look144',label:'🔥 Feast hall fire (A, B or C), cloud shadows and realm looks: ✓ what you want in the game',where:'Moving fire, clouds & colour tab',done:function(){ return ['fireA','fireB','fireC'].some(function(k){ return P('l144-'+k).verdict==='pick'; })&&!!P('l144-cloud').verdict; },go:function(){ LTODO.goTo('look144',null,0); }});
})();
