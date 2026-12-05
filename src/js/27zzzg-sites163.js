// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzg-sites163.js — round 163: the bigger adventure-site floors, the Gildenmark's five first (Kris, round 151: floors 75 % larger and
// ║ more elaborate — "towers ≈ 2,700 walkable tiles, dungeons ≈ 4,700"; round 161: "were these updates made somewhere, or do we still need to
// ║ build them? pick back up where this left off" — r161 sites ✓ "go ahead").
// ║ · Bigger: every floor about 1.32 × as wide and as tall (≈ 1.75 × the ground). The layouts are the round-147 ones (great hall, courtyard
// ║   ring, open cavern), grown, so every element is kept (rooms off the halls, colonnades, fountains, chasm bays, cap rings, gatehouses).
// ║ · Building shapes (the towers): the hall is no longer a plain box — its outline is a building's: a T (a wing off the hall's middle), an
// ║   H (two wings) or an L, the corners cut away to the world outside ("the walls are the world"), and a gallery of pillars along the wings.
// ║ · The deep (the dungeons): mine galleries (timbered tunnels, two wide) run from the great cave to side chambers, and a cliff terrace
// ║   (a ledge of second ground above the cave floor, ramps at its ends) on the lower floors.
// ═══════════════════════════════════════════════════════════════════════
var ZS163={ on:true, K:1.32,
  SIZE:{silverwood:[64,56], elven_library:[66,56], hyrule_keep:[3*19+6,3*15+6], sunken_courtyard:[98,74], mushroom_forest:[90,68]},
  SHAPE:{silverwood:['T','H','T','L'], elven_library:['H','T','L','H']},
  // cut the outline: corner blocks go back to the world outside, and the new edges get walls
  shape:function(c,kind,fi){ var W=c.W, H=c.H, R=c.R, cw=Math.round(W*(0.2+R.f()*0.06)), chh=Math.round(H*(0.24+R.f()*0.06)), cut=[];
    if(kind==='T'){ cut.push([0,H-chh,cw,chh],[W-cw,H-chh,cw,chh]); }
    else if(kind==='H'){ var mw=Math.round(W*0.3), mh=Math.round(H*0.2); cut.push([Math.round(W/2-mw/2),0,mw,mh],[Math.round(W/2-mw/2),H-mh,mw,mh]); }
    else if(kind==='L'){ var lw=Math.round(W*0.36), lh=Math.round(H*0.36); cut.push(fi%2?[W-lw,0,lw,lh]:[0,0,lw,lh]); }
    var inCut=function(x,y){ return cut.some(function(q){ return x>=q[0]&&y>=q[1]&&x<q[0]+q[2]&&y<q[1]+q[3]; }); };
    for(var y=0;y<H;y++)for(var x=0;x<W;x++)if(inCut(x,y))c.g[y*W+x]=0;
    // walls where the floor now meets the outside
    for(var y2=0;y2<H;y2++)for(var x2=0;x2<W;x2++){ var v=c.g[y2*W+x2]; if(v===0||v===2)continue; var edge=x2===0||y2===0||x2===W-1||y2===H-1;
      for(var j=-1;j<=1&&!edge;j++)for(var i=-1;i<=1&&!edge;i++){ var X=x2+i, Y=y2+j; if(X>=0&&Y>=0&&X<W&&Y<H&&c.g[Y*W+X]===0)edge=true; } if(edge)c.g[y2*W+x2]=2; }
    // rooms the cut reached are no longer rooms
    if(c.hints.rooms)c.hints.rooms=c.hints.rooms.filter(function(r){ for(var y3=r.y-1;y3<=r.y+r.h;y3++)for(var x3=r.x-1;x3<=r.x+r.w;x3++)if(inCut(x3,y3))return false; return true; });
    // the gallery: pillars down the wings, a step in from the new walls
    cut.forEach(function(q){ var gx=q[0]===0?q[0]+q[2]+2:q[0]-3, gy=q[1]===0?q[1]+q[3]+2:q[1]-3;
      for(var yy=Math.max(3,q[1]);yy<Math.min(H-3,q[1]+q[3]);yy+=3)if(gx>2&&gx<W-3&&c.get(gx,yy)===1)c.set(gx,yy,6);
      for(var xx=Math.max(3,q[0]);xx<Math.min(W-3,q[0]+q[2]);xx+=3)if(gy>2&&gy<H-3&&c.get(xx,gy)===1)c.set(xx,gy,6); });
    c.hints.shape=kind; c.hints.cut=cut; },
  // the deep: mine galleries from the cave to chambers cut into the rock, timber props along them
  mines:function(c,n){ var W=c.W, H=c.H, R=c.R, cx=W/2, cy=H/2, made=0;
    for(var t=0;t<80&&made<n;t++){ var a=R.f()*Math.PI*2, dx=Math.cos(a), dy=Math.sin(a), x=cx, y=cy, k=0;
      while(k<200){ x+=dx; y+=dy; k++; var v=c.get(Math.round(x),Math.round(y)); if(v===2||v===0)break; }      /* out to the cave's wall */
      var len=R.i(6,10), ok=true, cells=[];
      for(var s=0;s<len;s++){ var X=Math.round(x+dx*s), Y=Math.round(y+dy*s); if(X<3||Y<3||X>W-4||Y>H-4){ ok=false; break; } cells.push([X,Y]); }
      if(!ok||cells.length<6)continue; var ex=cells[cells.length-1], cw=R.i(5,7), ch=R.i(4,5), x0=ex[0]-(cw>>1), y0=ex[1]-(ch>>1);
      if(x0<2||y0<2||x0+cw>W-3||y0+ch>H-3)continue;
      cells.forEach(function(q,i){ c.set(q[0],q[1],1); c.set(q[0]+(Math.abs(dy)>Math.abs(dx)?1:0),q[1]+(Math.abs(dy)>Math.abs(dx)?0:1),1); if(i%3===1)c.set(q[0]-(Math.abs(dy)>Math.abs(dx)?1:0),q[1]-(Math.abs(dy)>Math.abs(dx)?0:1),6); });
      c.rect(x0-1,y0-1,cw+2,ch+2,2); c.rect(x0,y0,cw,ch,1); c.set(ex[0],ex[1],1); c.set(ex[0]+(Math.abs(dy)>Math.abs(dx)?1:0),ex[1]+(Math.abs(dy)>Math.abs(dx)?0:1),1);
      (c.hints.mines=c.hints.mines||[]).push({x:x0,y:y0,w:cw,h:ch}); made++; } },
  // a cliff terrace: a long ledge of second ground (5) along one side of the cave with rock below it and ramps at both ends
  terrace:function(c){ var W=c.W, H=c.H, R=c.R, top=R.chance(0.5), y0=top?Math.round(H*0.2):Math.round(H*0.7), x0=Math.round(W*0.22), x1=Math.round(W*0.78), n=0;
    for(var x=x0;x<=x1;x++){ for(var d=0;d<4;d++){ var y=y0+(top?-d:d); if(c.get(x,y)===1){ c.set(x,y,5); n++; } } var ly=y0+(top?1:-1); if(x>x0+3&&x<x1-3&&c.get(x,ly)===1)c.set(x,ly,6); }
    c.hints.terrace=[x0,y0,x1,top?'top':'bot']; return n; },
  apply:function(){ if(typeof ZSP==='undefined'||!ZSP.T||!ZS163.on)return; var T=ZSP.T;
    Object.keys(ZS163.SIZE).forEach(function(id){ var D=T[id]; if(!D||D._r163)return; var g0=D.gen, S=ZS163.SIZE[id];
      D.s=function(){ return S.slice(); }; D._r163=1; D.arena=D.arena?[Math.round(D.arena[0]*1.15),Math.round(D.arena[1]*1.15)]:D.arena;
      if(id==='hyrule_keep')g0=function(c,fi,nf){ ZS147.L.ring(c,fi,nf,{cw:19,ch:15,rubble:12+fi*3}); };      /* the courtyards themselves bigger (19 × 15, were 14 × 11) */
      D.gen=function(c,fi,nf){ g0.call(this,c,fi,nf);
        if(ZS163.SHAPE[id])ZS163.shape(c,ZS163.SHAPE[id][fi%4],fi);
        if(id==='sunken_courtyard'||id==='mushroom_forest'){ ZS163.mines(c,id==='sunken_courtyard'?3:2); if(fi<nf-1)ZS163.terrace(c); if(c.hints.rim)c.hints.rim(); }
        if(id==='hyrule_keep'){ var R=c.R; for(var k=0;k<6;k++){ var x=R.i(4,c.W-5), y=R.i(4,c.H-5); if(c.get(x,y)===1)c.ell(x,y,R.i(1,2),1,5,1); } }      /* the meadow coming back through the bigger courtyards */
        ZS163.fixHints(c); c.hints.r163=1; }; }); },
  // the way up, the middle and the calm spots must stand on ground after a cut
  fixHints:function(c){ var ok=function(p){ var v=p&&c.get(Math.round(p[0]),Math.round(p[1])); return v===1||v===5; };
    var near=function(p){ if(!p||ok(p))return p; for(var r=1;r<30;r++)for(var j=-r;j<=r;j++)for(var i=-r;i<=r;i++){ if(Math.max(Math.abs(i),Math.abs(j))!==r)continue; var q=[Math.round(p[0])+i,Math.round(p[1])+j]; if(ok(q))return q; } return p; };
    var H=c.hints; if(H.up)H.up=near(H.up); if(H.center)H.center=near(H.center); if(H.calm)H.calm=H.calm.map(near); }
};
ZS163.apply();
// ── the first sequence puzzle of round 151's design: ROPE WINCHES FOR THE DRAWBRIDGE (Kris r151: "winches for one bridge … the order mattering"). On the
//    middle floor of the Silverwood hall and the Pale Keep, the stair down stands behind a raised drawbridge; three rope winches round the floor
//    each carry notches (I, II, III); turned in the order of their notches they lower it, a wrong one lets every rope run out again. Built on the
//    round-147 "in order" machinery (tune), with the painted winches and drawbridge (r151 pz_rwinch, pz_dbridge_up/down). ──
ZS163.BRIDGE={silverwood:1, hyrule_keep:0};      /* the floor (index) that has it */
ZS163.REC={obj:'rwinch', lab:'Turn the rope winch', light:'#ffd890',
  say:{seal:'The stair is beyond a raised drawbridge. Three rope winches hold it up — their notches tell the order', wake:'The rope pays out and the drawbridge creaks lower', done:'The last winch turns — the drawbridge thunders down over the gap', wrong:'The ropes run out and the drawbridge swings back up. Start again from the winch with one notch'}};
(function(){ if(typeof ZS147==='undefined'||!ZS147.P||!ZS147.P.place)return; var p0=ZS147.P.place;
  ZS147.P.place=function(F,R,fi,nf,id){ var REC=ZS147.REC[id], bf=ZS163.BRIDGE[id];
    if(!ZS163.on||!REC||bf===undefined||fi!==bf||fi===nf-1)return p0.apply(this,arguments);
    var keep={main:REC.main,n:REC.n,obj:REC.obj}; REC.main='tune'; REC.n=3; REC.obj='rwinch';
    try{ p0.apply(this,arguments); } finally{ REC.main=keep.main; REC.n=keep.n; REC.obj=keep.obj; }
    if(F.pz){ F.pz.rec163=Object.assign({},REC,ZS163.REC,{main:'tune',n:3,key:null});      /* the winches need no key */ F.pz.bridge=1; } }; })();
(function(){ if(typeof ZS147G==='undefined')return; var r0=ZS147G.rec, m0=ZS147G.mount, s0=ZS147G.solve;
  ZS147G.rec=function(sc){ var p=ZS147G.pz(sc); return p&&p.rec163?p.rec163:r0.apply(this,arguments); };
  ZS147G.mount=function(sc){ m0.apply(this,arguments); var p=ZS147G.pz(sc); if(!p||!p.bridge||!sc._pzO)return; var T=ZS147G.T(), st=ZS147G.st(sc);
    sc._pzO.forEach(function(O){ if(O.o.t!=='tune')return; var n=O.o.i+1; O.notch=sc.add.text(O.x,O.y-T*1.25,['I','II','III','IV'][n-1]||String(n),{fontFamily:'Georgia,serif',fontSize:'15px',color:'#ffe9b0',stroke:'#1a1208',strokeThickness:4}).setOrigin(0.5,1).setDepth(11.5); });
    var d=sc.stairsDownTile; if(d){ var x=d.x*T+T/2, y=d.y*T+T*1.6; sc._pzBridge=ZS147G.painted(sc,[st.solved?'pz_dbridge_down':'pz_dbridge_up'],x,y,sc._ld?sc._ld(y):5); } };
  ZS147G.solve=function(sc){ var p=ZS147G.pz(sc), had=ZS147G.st(sc).solved; s0.apply(this,arguments);
    if(p&&p.bridge&&!had&&sc._pzBridge){ var T=ZS147G.T(), d=sc.stairsDownTile, b=sc._pzBridge; try{ var nb=ZS147G.painted(sc,['pz_dbridge_down'],b.x,b.y,b.depth); if(nb){ nb.setAlpha(0); sc.tweens.add({targets:nb,alpha:1,duration:900}); sc.tweens.add({targets:b,alpha:0,duration:900,onComplete:function(){ b.destroy(); }}); sc._pzBridge=nb; } }catch(e){} try{ sc.cameras.main.shake(260,0.004); }catch(e){} } };
})();
