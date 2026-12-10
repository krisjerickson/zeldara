// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzx-pass173.js — round 173: THE REALM PASSES, WIRED (painted rounds 134–145, never placed).
// ║  · Each crossing, once its builder is free, shows its builder's work, painted, over the border: Bram's timber-and-stone bridge over the
// ║    Silverrun, Dunn's iron chain bridge over the Cinder Chasm, Vela's gate carved through the Ember Wall (lm2_*), Mira's lift up the Great Scar.
// ║  · Mira's lift is ridden: step onto it and the cage carries you across (its six painted frames — the hero, the heroine, either on a horse —
// ║    lift_m_1…6 / lift_f_… / lift_m_horse_… ; an empty cage when the pictures for your rider are missing), the great wheel turning above.
// ║  Switch: ZP173.on.
// ═══════════════════════════════════════════════════════════════════════
var ZP173={ on:true, PIC:{bridge:'lm2_bram_bridge',lift:'lm2_mira_lift',iron:'lm2_dunn_bridge',pass:'lm2_vela_pass'}, RIDE_MS:3600,
  Z:function(){ return typeof ZScn!=='undefined'&&!ZScn.off?ZScn:null; },
  span:function(g){ var lo=0, hi=0; (g.cells||[]).forEach(function(c){ var a=g.dir==='v'?((c[0]/WORLD_W)|0)-g.y:(c[0]%WORLD_W)-g.x; if(a<lo)lo=a; if(a>hi)hi=a; }); return {lo:lo,hi:hi}; },
  draw:function(ws,g){ var Q=ws._p173||(ws._p173={}), Zs=ZP173.Z(), id=ZP173.PIC[g.kind]; if(!Zs||!id||!Zs.has(id))return; var have=Q[g.id];
    if(have&&have.open===!!g.open)return; if(have&&have.im){ have.im.destroy(); } Q[g.id]={open:!!g.open}; if(!g.open)return;
    var S=ZP173.span(g), L=(S.hi-S.lo+1+4)*TILE, mid=(S.lo+S.hi)/2, cx=g.x*TILE+TILE/2+(g.dir==='v'?0:mid*TILE), cy=g.y*TILE+TILE/2+(g.dir==='v'?mid*TILE:0);
    var sz=Zs.size(id,0); if(!sz)return; var vert=g.dir==='v', k=vert?L/sz.h:L/sz.w, T=Zs.texture(ws,id,sz.h*k,{shadow:false}); if(!T)return;
    var im=ws.add.image(cx,cy,T.key).setOrigin(0.5,0.5).setDisplaySize(sz.w*k,sz.h*k);
    im.setDepth(g.kind==='pass'?(typeof WR_DEPTH==='function'?WR_DEPTH(cy+sz.h*k*0.25):10):9.6); Q[g.id].im=im; Q[g.id].g=g; try{ var GO=ws._gateObjs&&ws._gateObjs[g.id]; (GO&&GO.parts||[]).forEach(function(o){ if(o&&o.type==='Image')o.setVisible(false); }); }catch(e){}      /* the rune-gate posts give way to the builder's work */
     Q[g.id].box={x0:cx-(vert?TILE*2.6:L/2),x1:cx+(vert?TILE*2.6:L/2),y0:cy-(vert?L/2:TILE*2.6),y1:cy+(vert?L/2:TILE*2.6)}; },
  // Mira's lift: ridden across
  frames:function(ps){ var Zs=ZP173.Z(), who=ps&&ps.hero==='f'?'f':'m', horse=!!(ps&&ps.mount), L=[], pick=function(b){ var A=[]; for(var i=1;i<=6;i++)A.push(b+i); return A.every(function(id){ return Zs&&Zs.has(id); })?A:null; };
    return pick('lift_'+who+(horse?'_horse':'')+'_')||pick('lift_'+who+'_')||pick('lift_empty_')||L; },
  ride:function(ws,g,box){ var ps=ws.playerState, P=ws.player; if(!P||ws._p173ride)return; var vert=g.dir==='v', S=ZP173.span(g), from=vert?(P.y<(box.y0+box.y1)/2?-1:1):(P.x<(box.x0+box.x1)/2?-1:1);
    var a0=(from<0?S.lo-2.5:S.hi+2.5)*TILE, a1=(from<0?S.hi+2.5:S.lo-2.5)*TILE, bx=g.x*TILE+TILE/2, by=g.y*TILE+TILE/2, pos=function(a){ return vert?{x:bx,y:by+a}:{x:bx+a,y:by}; };
    var F=ZP173.frames(ps), Zs=ZP173.Z(), im=null, t0=Date.now(); ws._p173ride=true; P.cont.setVisible(false);
    var put=function(i,p){ if(!F.length||!Zs)return; var T=Zs.texture(ws,F[i],TILE*3.2,{shadow:false}); if(!T)return; if(im)im.destroy(); im=ws.add.image(p.x,p.y,T.key).setOrigin(0.5,0.85).setDepth(typeof WR_DEPTH==='function'?WR_DEPTH(p.y)+0.01:10.5); };
    if(typeof showNotif==='function')showNotif('⚙️ Mira\'s lift carries you across the Great Scar…','#ffe9a8');
    var last=Date.now(), step=function(){ var now=Date.now(); if(!ws.sys||!ws.scene||!ws.sys.isActive()){ t0+=now-last; last=now; if(ws.sys&&ws.scene)setTimeout(step,120); else ws._p173ride=false; return; } last=now;      /* round 173: a pause (a card, the menu) holds the ride instead of leaving the hero hidden */
      var u=Math.min(1,(Date.now()-t0)/ZP173.RIDE_MS), e=u<0.5?2*u*u:1-Math.pow(-2*u+2,2)/2, p=pos(a0+(a1-a0)*e);
      var fi=u<0.12?0:u>0.88?5:1+Math.floor((u-0.12)/0.76*4); put(Math.min(5,fi),p); P.x=p.x; P.y=p.y; P.cont.setPosition(p.x,p.y);
      if(u<1){ setTimeout(step,40); return; } if(im)im.destroy(); var q=pos(a1+(from<0?TILE*1.5:-TILE*1.5)); P.x=q.x; P.y=q.y; P.cont.setPosition(q.x,q.y).setVisible(true); ws._p173cool=Date.now()+1500; ws._p173ride=false; };
    step(); },
  tick:function(){ try{ if(!ZP173.on||typeof game==='undefined')return; var ws=game.scene.getScene('World'); if(!ws||!ws.wd||!ws.wd.gates||!ws.player||!ws.sys.isActive()||ws.wd.islKey)return;
      ws.wd.gates.forEach(function(g){ ZP173.draw(ws,g); });
      if(ws._p173ride||Date.now()<(ws._p173cool||0))return; var Q=ws._p173||{}, P=ws.player;
      Object.keys(Q).forEach(function(k){ var q=Q[k]; if(!q.open||!q.g||q.g.kind!=='lift'||!q.box)return; var b=q.box; if(P.x>b.x0&&P.x<b.x1&&P.y>b.y0&&P.y<b.y1){ var S=ZP173.span(q.g), along=q.g.dir==='v'?P.y/TILE-q.g.y:P.x/TILE-q.g.x; if(along>S.lo-0.5&&along<S.hi+0.5)ZP173.ride(ws,q.g,b); } }); }catch(e){ if(!ZP173._w){ ZP173._w=1; console.warn('ZP173',e); } } }
};
if(typeof setInterval!=='undefined')setInterval(ZP173.tick,200);
