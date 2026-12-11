// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzz4-r174.js — round 174: Kris's notes on the round-173 pictures, the parts built in code.
// ║  1 · The crypt (Kris: "the bosses need to look like they are behind a bright blue window … how the incubating [clones] look in [a film's]
// ║      [dark-throne lab]"): each guardian in its window now hangs inside a tall tank of bright rune-blue light — lit from behind and below,
// ║      the figure a darker silhouette floating in it, a glass sheen across the front, slow bubbles rising, a dark frame and a glowing base.
// ║      The six plinth spirits stay as they are. Switch: ZR174.tank.
// ║  2 · The windmills: every windmill stands inside the town wall, and one that a wall crosses is drawn in front of it (07l plan + depth).
// ═══════════════════════════════════════════════════════════════════════
var ZR174={ on:true, tank:true, FLUID:0x6fe3f5, DEEP:0x1d5f86,
  // a tank round the window figure o (its image o.im, origin bottom-centre)
  glass:function(sc,o){ if(!ZR174.on||!ZR174.tank||!o||!o.im||o._r174||o.plinth)return; var im=o.im; o._r174=1;
    var w=Math.max(40,im.displayWidth*0.92), h=Math.max(60,im.displayHeight*1.12), cx=im.x, bot=im.y+6, top=bot-h, d=im.depth;
    var back=sc.add.graphics().setDepth(d-0.03);      /* the light behind: bright at the bottom, a little dimmer up top */
    for(var i=0;i<12;i++){ var f=i/11; back.fillStyle(ZR174.FLUID,0.18+0.42*f).fillRect(cx-w/2,top+h*(i/12),w,h/12+1); }
    back.fillStyle(0xffffff,0.25).fillEllipse(cx,bot-6,w*0.8,12);
    var halo=sc.add.graphics().setDepth(d-0.04).setBlendMode(Phaser.BlendModes.ADD); halo.fillStyle(ZR174.FLUID,0.22).fillRoundedRect(cx-w/2-8,top-8,w+16,h+16,10);
    im.setTint(ZR174.DEEP).setAlpha(0.92); if(o.glow){ try{ o.glow.setVisible(false); }catch(e){} }      /* the figure a silhouette in the light */
    var front=sc.add.graphics().setDepth(d+0.02);
    front.fillStyle(0xffffff,0.10).fillRect(cx-w/2+w*0.12,top+4,w*0.10,h-8); front.fillStyle(0xffffff,0.06).fillRect(cx-w/2+w*0.28,top+4,w*0.05,h-8);      /* the glass's sheen */
    front.lineStyle(3,0x0c1a24,0.95).strokeRect(cx-w/2,top,w,h); front.lineStyle(1,0xbff6ff,0.7).strokeRect(cx-w/2+2,top+2,w-4,h-4);
    front.fillStyle(0x0c1a24,1).fillRect(cx-w/2-4,top-6,w+8,7).fillRect(cx-w/2-4,bot-2,w+8,8); front.fillStyle(ZR174.FLUID,0.9).fillRect(cx-w/2,bot-1,w,2);
    var B=[]; for(var b=0;b<5;b++)(function(b){ var c=sc.add.circle(cx-w/2+8+Math.random()*(w-16),bot-8,1.5+Math.random()*2,0xe8ffff,0.7).setDepth(d+0.01);
      var rise=function(){ if(!c.scene)return; c.setPosition(cx-w/2+8+Math.random()*(w-16),bot-8).setAlpha(0.7); sc.tweens.add({targets:c,y:top+10,alpha:0.1,duration:2600+Math.random()*2200,delay:Math.random()*1800,onComplete:rise}); }; rise(); B.push(c); })(b);
    sc.tweens.add({targets:halo,alpha:{from:0.75,to:1},duration:1700,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    o.tank=[back,halo,front].concat(B); },
  wrap:function(){ if(typeof ZR172==='undefined'||ZR172._r174)return; ZR172._r174=1; var s0=ZR172.spirit, l0=ZR172.later, inLater=false;
    ZR172.later=function(){ inLater=true; try{ return l0.apply(this,arguments); }finally{ inLater=false; } };
    ZR172.spirit=function(sc,o){ if(inLater&&o)o.plinth=1; var r=s0.apply(this,arguments); if(!o||o.plinth)return r; var t0=Date.now();
      (function w(){ try{ if(!sc.sys||!sc.sys.settings||sc.sys.settings.status>=8)return; if(!o.im||!o.im._r172){ if(Date.now()-t0<12000)setTimeout(w,200); return; } ZR174.glass(sc,o); }catch(e){} })(); return r; }; }
};
ZR174.wrap();
// ── 3 · The title (Kris's round-172 picks): only the takes he kept play (34 of 48), and the birds that cross the sky are his greylag geese and
//      common cranes (both ✓), painted (tl_goose_* / tl_crane_*), in turn: a V of five geese, then a line of three cranes, wings beating. ──
var ZT174={ on:true, KEEP:{hare:['ears','ears4','groom','groom2','groom4','look','look3','look4','nose3','nose4'],fox:['ears','ears2','ears3','look','look2','look4','tail','tail3','yawn','yawn3','yawn4'],
    owl:['blink','blink2','blink3','blink4','ruffle','ruffle2','ruffle4','tilt2','tilt4','turn','turn2','turn3','turn4']},
  GEESE:[[0,0,1],[-54,26,0.94],[-54,-26,0.94],[-108,52,0.88],[-108,-52,0.88]], CRANES:[[0,0,1],[-90,10,0.96],[-180,20,0.92]],
  birds:function(c,dx,dy,s,t){ if(typeof ZScn==='undefined'||typeof ZT156==='undefined'||typeof ZT160==='undefined')return false; var q=ZT156.at(ZT160.plan(),t); if(!q)return true;
    var e=q.e, kind=q.i%2?'crane':'goose', up='tl_'+kind+'_up', dn='tl_'+kind+'_down'; if(!ZScn.has(up)||!ZScn.has(dn)){ if(!ZT174._pro&&ZScn.promote){ ZT174._pro=1; try{ ZScn.promote(/^title164/); }catch(er){} } return false; }
    var a=q.u/e.d, bx=e.dir>0?-300+a*(1536+600):1536+300-a*(1536+600), by=e.y+Math.sin(q.u*0.5)*10, H=(kind==='crane'?46:36)*e.k*s, L=kind==='crane'?ZT174.CRANES:ZT174.GEESE, rate=kind==='crane'?1.6:2.4;
    L.forEach(function(F,j){ var ph=(t*rate+j*0.37)%1, id=ph<0.5?up:dn, x=dx+(bx+F[0]*e.dir)*s, y=dy+(by+F[1])*s+H;
      c.save(); if(e.dir<0){ c.translate(x,0); c.scale(-1,1); x=0; } try{ ZScn.draw(c,id,x,y,H*F[2]); }catch(er){} c.restore(); }); return true; }
};
(function(){ if(typeof ZT162==='undefined'||!ZT162.vids)return; var v0=ZT162.vids;
  ZT162.vids=function(k,M,Q){ if(ZT174.on&&M&&M.vids&&ZT174.KEEP[k]){ var V={}; ZT174.KEEP[k].forEach(function(n){ if(M.vids[n]!=null)V[n]=M.vids[n]; }); if(Object.keys(V).length)M=Object.assign({},M,{vids:V}); } return v0.call(this,k,M,Q); };
  if(typeof ZT153!=='undefined'&&ZT153.birds){ var b0=ZT153.birds; ZT153.birds=function(c,dx,dy,s,t){ if(ZT174.on&&ZT174.birds(c,dx,dy,s,t))return; return b0.apply(this,arguments); }; } })();
// ── 4 · The new-player box (Kris: "reduce the height of the box over our heros selection to make the selection screen shorter and fit onto the
//      screen without scrolling"): each hero's picture is cut to the hero (the empty sky above them goes), and the cards' padding is tighter. ──
(function(){ if(typeof document==='undefined'||typeof ZProfilesUI==='undefined'||!ZProfilesUI.pickHero)return;
  var st=document.createElement('style'); st.textContent='.zp-heroes{margin:8px 0 4px!important}.zp-hero{padding:8px 12px 10px!important;gap:2px!important}.zp-hero canvas{max-height:150px;width:auto;height:auto}';
  document.head.appendChild(st);
  var trim=function(cv){ try{ if(cv._r174)return true; var c=cv.getContext('2d'), W=cv.width, H=cv.height, d=c.getImageData(0,0,W,H).data, top=-1;
      for(var y=0;y<H&&top<0;y++)for(var x=0;x<W;x++)if(d[(y*W+x)*4+3]>8){ top=y; break; }
      if(top<0)return false; top=Math.max(0,top-4); if(top<6){ cv._r174=1; return true; }
      var tmp=document.createElement('canvas'); tmp.width=W; tmp.height=H-top; tmp.getContext('2d').drawImage(cv,0,top,W,H-top,0,0,W,H-top);
      cv.height=H-top; c=cv.getContext('2d'); c.drawImage(tmp,0,0); cv._r174=1; return true; }catch(e){ return true; } };
  var p0=ZProfilesUI.pickHero; ZProfilesUI.pickHero=function(){ var r=p0.apply(this,arguments), t0=Date.now();
    (function w(){ var C=document.querySelectorAll('.zp-hero canvas'), done=0; C.forEach(function(cv){ if(cv.dataset.painted==='1'||Date.now()-t0>2500){ if(trim(cv))done++; } });
      if(done<C.length&&Date.now()-t0<6000)setTimeout(w,150); })(); return r; }; })();
// ── 5 · The journal (Kris): "i can't click on the different side quests here to put them as my current quest" — the side column sits at the
//      right of the screen, under the corner pieces that float over the game (the cards, the forge banner, the little map). The journal now
//      lies over all of them while it is open, so every "☆ Make current" takes the click. The Dragon's line counts the twelve great quests.
//      Oswin readies you for the sigil stones; the third quarter's line is vaguer (Kris's words). ──
(function(){ if(typeof document==='undefined')return; var st=document.createElement('style');
  st.textContent='#modal-quests{z-index:9500!important}#modal-quests .zj-trk{position:relative;z-index:2}'; document.head.appendChild(st);
  if(typeof ZJOUR!=='undefined'&&ZJOUR.html){ var h0=ZJOUR.html; ZJOUR.html=function(ws){ var h=String(h0.apply(this,arguments)); var n=typeof ALL_MAIN_QUESTS!=='undefined'?ALL_MAIN_QUESTS.length:16;
      return h.replace(/Every tower, dungeon, island and sky port \((\d+) \/ 16\)/,function(m,d){ return 'Every boss tower, boss dungeon and isle ('+d+' / '+n+')'; }); }; } })();
// ── 6 · The title in the game (Kris: "the title video did not come out right. nothing we worked on previously was shown, and no animated animals
//      showed up"): the living title (rounds 153–172: the glowing runes, the volcano's bursts, the fish, the animals at rest and playing your
//      kept Gemini takes, the birds) was still switched off in the game and showed only in the Lab's recordings. It is on now. ──
if(typeof ZT153!=='undefined')ZT153.on=true;
