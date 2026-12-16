// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzC-sites175h.js — ZS175H, round 175h: Kris's picks for the 33 sites of round 175 (Lab › Sites, Dec 16). Most stay A ("A is good"),
// ║ some with a change he asked for; two take B or C. The changes are made on each floor after it is laid out, then the floor is checked
// ║ again (the way in still reaches the way on):
// ║   merge  — fewer, larger rooms: thin inner walls between rooms opened (a share of them)
// ║   secrets — more hidden doors (and their small treasure rooms)
// ║   barrier — lava or water flows across the floor, crossed by bridges (always one where the old path went)
// ║   pond   — a lake in the middle of the floor, with bridges over it
// ║   pillars — pillars in the larger rooms
// ║   landings — small platforms with bridges in the open lava / water / chasm
// ║   ends   — a chain of small rooms off each dead end far from the middle (the Scriptorium's star-points)
// ║ Switch: ZS175H.on.
// ═══════════════════════════════════════════════════════════════════════
var ZS175H={ on:true,
  PICK:{ castle_q1_b:'B', mage_ember_observatory:'C' },
  // id: [[op, amount, floors (null = all; [0,1] = the first two)]]
  OPS:{ castle_q2_d:[['landings',5],['barrier',1]],
        castle_q3_b:[['merge',0.25]],
        castle_q4_c:[['merge',0.25],['barrier',2],['landings',3]],
        castle_q4_d:[['barrier',2],['landings',6]],
        ember_cave:[['barrier',2],['landings',5],['merge',0.15]],
        isle_3:[['merge',0.3],['barrier',2]],
        isle_4:[['merge',0.2],['pond',0.08],['barrier',1]],
        mage_astral_spire:[['grow',2],['pillars',1]],
        mage_crimson_spire:[['merge',0.35,[0,1]]],
        mage_ember_observatory:[['landings',5]],
        mage_frozen_belfry:[['pond',0.09]],
        mage_hearthfire:[['secrets',4]],
        mage_lightning_rod:[['secrets',3],['ends',3]],
        mage_scriptorium:[['ends',3]] },
  LIQ:{ castle_q2_d:3, castle_q4_c:3, castle_q4_d:3, ember_cave:3, isle_3:3, isle_4:3, mage_frozen_belfry:3, mage_ember_observatory:3 },
  W:function(v){ return v===1||v===4||v===5; },
  bfs:function(F){ var W=F.w, H=F.h, g=F.g, D=new Int32Array(W*H).fill(-1); if(!F.up)return D; var q=[F.up[1]*W+F.up[0]], h=0; D[q[0]]=0;      /* as ZSP.bfs, but a hidden door (7) counts: it opens when you bump it */
    while(h<q.length){ var k=q[h++], x=k%W; [x<W-1?k+1:-1,x>0?k-1:-1,k+W<W*H?k+W:-1,k-W].forEach(function(n){ if(n<0||D[n]>=0)return; var v=g[n]; if(v===1||v===4||v===5||v===7){ D[n]=D[k]+1; q.push(n); } }); } return D; },
  reach:function(F){ var t=F.goal||F.down; if(!t||!F.up)return true; var D=ZS175H.bfs(F); return D[t[1]*F.w+t[0]]>=0; },
  path:function(F){ var t=F.goal||F.down; if(!t||!F.up)return []; var D=ZS175H.bfs(F), W=F.w, g=F.g, k=t[1]*W+t[0], out=[]; if(D[k]<0)return [];
    for(var n=0;n<5000&&D[k]>0;n++){ out.push(k); var x=k%W, nb=[k+1,k-1,k+W,k-W].filter(function(q){ return q>=0&&q<W*F.h&&D[q]===D[k]-1; }); if(!nb.length)break; k=nb[0]; } out.push(k); return out; },
  pave:function(F,P,liq){ var W=F.w, g=F.g; P.forEach(function(k){ if(g[k]===liq)g[k]=4; }); },
  keep:function(F){ var k={}; [F.up,F.down,F.goal].forEach(function(p){ if(!p)return; for(var j=-2;j<=2;j++)for(var i=-2;i<=2;i++)k[(p[1]+j)*F.w+p[0]+i]=1; }); return k; },
  // fewer, larger rooms: open a share of the thin inner wall runs (a wall cell with walkable on both sides, in runs of 3+)
  merge:function(F,R,p){ var W=F.w, H=F.h, g=F.g, runs=[], seen=new Uint8Array(W*H);
    var thinH=function(k){ return g[k]===2&&ZS175H.W(g[k-W])&&ZS175H.W(g[k+W]); }, thinV=function(k){ return g[k]===2&&ZS175H.W(g[k-1])&&ZS175H.W(g[k+1]); };
    for(var y=2;y<H-2;y++)for(var x=2;x<W-2;x++){ var k=y*W+x; if(seen[k])continue;
      if(thinH(k)){ var L=[]; for(var xx=x;xx<W-2&&thinH(y*W+xx);xx++){ L.push(y*W+xx); seen[y*W+xx]=1; } if(L.length>=3)runs.push(L); }
      else if(thinV(k)){ var L2=[]; for(var yy=y;yy<H-2&&thinV(yy*W+x);yy++){ L2.push(yy*W+x); seen[yy*W+x]=1; } if(L2.length>=3)runs.push(L2); } }
    var n=Math.round(runs.length*p); for(var i=0;i<n&&runs.length;i++){ var r=runs.splice(R.i(0,runs.length-1),1)[0]; r.forEach(function(k){ g[k]=1; }); } return n; },
  secrets:function(F,R,n){ var was=F.secrets||[], tr=F.treasure; ZSP.secrets(F,R,n); F.secrets=was.concat(F.secrets||[]); if(tr&&!F.treasure)F.treasure=tr; },
  // a wavy band of liquid across the floor, then bridges until every walkable cell reached before is reached again
  barrier:function(F,R,n,liq){ var W=F.w, H=F.h, g=F.g, keep=ZS175H.keep(F), D0=ZS175H.bfs(F), P0=ZS175H.path(F);
    for(var b=0;b<n;b++){ var vert=R.chance(0.5), pos=R.i(Math.round((vert?W:H)*0.3),Math.round((vert?W:H)*0.7)), ph=R.f()*6, th=R.i(2,3);
      for(var s=1;s<(vert?H:W)-1;s++){ var c=Math.round(pos+Math.sin(s*0.18+ph)*3); for(var t=0;t<th;t++){ var x=vert?c+t:s, y=vert?s:c+t; if(x<1||y<1||x>=W-1||y>=H-1)continue; var k=y*W+x; if(keep[k])continue; if(g[k]===1||g[k]===5)g[k]=liq; } } }
    ZS175H.bridge(F,R,D0,liq); if(!ZS175H.reach(F)){ ZS175H.pave(F,P0,liq); ZS175H.bridge(F,R,D0,liq); } },
  bridge:function(F,R,D0,liq){ var W=F.w, H=F.h, g=F.g;
    for(var it=0;it<60;it++){ var D=ZS175H.bfs(F), lost=-1; for(var k=0;k<W*H;k++){ if(D0[k]>=0&&D[k]<0&&ZS175H.W(g[k])){ lost=k; break; } } if(lost<0)break;
      // the liquid cell nearest the lost part with reached ground on the other side: bridge straight across
      var best=null, bd=1e9, lx=lost%W, ly=(lost/W)|0;
      for(var y=1;y<H-1;y++)for(var x=1;x<W-1;x++){ var kk=y*W+x; if(g[kk]!==liq)continue; [[1,0],[0,1],[-1,0],[0,-1]].forEach(function(d){ var a=kk-d[0]-d[1]*W; if(!(D[a]>=0))return; var steps=0, bx=x, by=y; while(steps<5&&g[by*W+bx]===liq){ bx+=d[0]; by+=d[1]; steps++; }
          var e=by*W+bx; if(ZS175H.W(g[e])&&D[e]<0&&D0[e]>=0){ var dd=Math.hypot(bx-lx,by-ly); if(dd<bd){ bd=dd; best=[x,y,d[0],d[1],steps]; } } }); }
      if(!best)break; for(var s=0;s<best[4];s++){ var xx=best[0]+best[2]*s, yy=best[1]+best[3]*s; g[yy*W+xx]=4; if(best[2])[-1,1].forEach(function(o){ var q=(yy+o)*W+xx; if(g[q]===liq)g[q]=4; }); else [-1,1].forEach(function(o){ var q=yy*W+xx+o; if(g[q]===liq)g[q]=4; }); } }
    // and a second crossing here and there, so a flow is never a single choke
    for(var y2=2;y2<H-2;y2+=R.i(9,14))for(var x2=2;x2<W-2;x2++){ var k2=y2*W+x2; if(g[k2]===liq&&ZS175H.W(g[k2-1])&&R.chance(0.06)){ var s2=0, xx2=x2; while(s2<5&&g[y2*W+xx2]===liq){ xx2++; s2++; } if(ZS175H.W(g[y2*W+xx2]))for(var z=x2;z<xx2;z++)g[y2*W+z]=4; } } },
  pond:function(F,R,p,liq){ var W=F.w, H=F.h, g=F.g, D0=ZS175H.bfs(F), P0=ZS175H.path(F), keep=ZS175H.keep(F), cx=W/2, cy=H/2, rx=W*Math.sqrt(p)*0.62, ry=H*Math.sqrt(p)*0.62;
    for(var y=1;y<H-1;y++)for(var x=1;x<W-1;x++){ var dx=(x+0.5-cx)/rx, dy=(y+0.5-cy)/ry, k=y*W+x; if(dx*dx+dy*dy<=1&&!keep[k]&&(g[k]===1||g[k]===5||g[k]===6||g[k]===2||g[k]===0))g[k]=liq; }
    ZS175H.bridge(F,R,D0,liq); if(!ZS175H.reach(F)){ ZS175H.pave(F,P0,liq); ZS175H.bridge(F,R,D0,liq); } },
  grow:function(F,R,n){ var W=F.w, H=F.h, g=F.g, keep=ZS175H.keep(F), grown=0;
    for(var it=0;it<n;it++){ var to=[]; for(var y=2;y<H-2;y++)for(var x=2;x<W-2;x++){ var k=y*W+x; if(g[k]!==2)continue; [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){ var a=k-d[0]-d[1]*W, b=k+d[0]+d[1]*W; if((g[a]===1||g[a]===5)&&g[b]===0)to.push([k,b]); }); }
      to.forEach(function(q){ if(g[q[0]]===2){ g[q[0]]=g[q[0]-0]===2?1:g[q[0]]; grown++; } if(g[q[1]]===0)g[q[1]]=2; }); } return grown; },
  pillars:function(F,R){ var W=F.w, H=F.h, g=F.g, keep=ZS175H.keep(F), n=0; for(var y=3;y<H-3;y+=3)for(var x=3;x<W-3;x+=3){ var ok=true; for(var j=-1;j<=1&&ok;j++)for(var i=-1;i<=1;i++){ if(g[(y+j)*W+x+i]!==1){ ok=false; break; } } var k=y*W+x; if(ok&&!keep[k]){ g[k]=6; n++; } }
    if(!ZS175H.reach(F)){ for(var q=0;q<W*H;q++)if(g[q]===6&&!keep[q])g[q]=1; } return n; },
  landings:function(F,R,n,liq){ var W=F.w, H=F.h, g=F.g, made=0, C=[], keep=ZS175H.keep(F);
    // on the bridges: where bridges meet, turn, or halfway along a long span — a stone landing (4–6 across) grows there
    for(var y=3;y<H-3;y++)for(var x=3;x<W-3;x++){ var k=y*W+x; if(g[k]!==4)continue; var nb=0, lq=0; for(var j=-1;j<=1;j++)for(var i=-1;i<=1;i++){ if(!i&&!j)continue; var v=g[k+i+j*W]; if(v===4)nb++; if(v===liq)lq++; } if(lq>=4&&(nb>=3||R.chance(0.05)))C.push([x,y]); }
    for(var t=0;t<C.length*3&&made<n&&C.length;t++){ var c=C.splice(R.i(0,C.length-1),1)[0], sz=R.i(4,6), x0=c[0]-Math.floor(sz/2), y0=c[1]-Math.floor(sz/2), liqN=0;
      for(var j2=0;j2<sz;j2++)for(var i2=0;i2<sz;i2++){ var q=(y0+j2)*W+x0+i2; if(g[q]===liq)liqN++; } if(liqN<sz*sz*0.45)continue;
      if(made&&C.length&&ZS175H._near&&ZS175H._near.some(function(p){ return Math.abs(p[0]-c[0])+Math.abs(p[1]-c[1])<10; }))continue;
      for(var j3=0;j3<sz;j3++)for(var i3=0;i3<sz;i3++){ var q2=(y0+j3)*W+x0+i3; if((g[q2]===liq||g[q2]===4)&&x0+i3>1&&y0+j3>1&&x0+i3<W-2&&y0+j3<H-2)g[q2]=(j3===0||i3===0||j3===sz-1||i3===sz-1)&&g[q2]===liq?liq:1; }
      (ZS175H._near=ZS175H._near||[]).push(c); made++; }
    ZS175H._near=null; return made; },
  ends:function(F,R,n){ var W=F.w, H=F.h, g=F.g, D=ZS175H.bfs(F), cx=W/2, cy=H/2, E=[];
    for(var y=3;y<H-3;y++)for(var x=3;x<W-3;x++){ var k=y*W+x; if(!ZS175H.W(g[k])||D[k]<0)continue; var nb=[[1,0],[-1,0],[0,1],[0,-1]].filter(function(d){ return ZS175H.W(g[k+d[0]+d[1]*W]); }); if(nb.length===1&&Math.hypot(x-cx,y-cy)>Math.min(W,H)*0.3)E.push([x,y,-nb[0][0],-nb[0][1]]); }
    E.sort(function(a,b){ return Math.hypot(b[0]-cx,b[1]-cy)-Math.hypot(a[0]-cx,a[1]-cy); }); var made=0;
    E.slice(0,n*2).forEach(function(e){ if(made>=n)return; var x=e[0], y=e[1], dx=e[2], dy=e[3], rooms=0;
      for(var r=0;r<3;r++){ var w=R.i(4,5), h=R.i(4,5), rx=x+dx*(2+r*6)-(dx?0:Math.floor(w/2)), ry=y+dy*(2+r*6)-(dy?0:Math.floor(h/2)); if(dx<0)rx-=w-1; if(dy<0)ry-=h-1;
        if(rx<2||ry<2||rx+w>=W-2||ry+h>=H-2)break; var free=true; for(var j=-1;j<=h&&free;j++)for(var i=-1;i<=w;i++){ var v=g[(ry+j)*W+rx+i]; if(v!==0&&v!==2){ free=false; break; } } if(!free)break;
        for(var j2=-1;j2<=h;j2++)for(var i2=-1;i2<=w;i2++)g[(ry+j2)*W+rx+i2]=(j2<0||i2<0||j2===h||i2===w)?2:(r===2?5:1);
        var px=x+dx, py=y+dy; while(px!==rx+(dx>0?0:dx<0?w-1:Math.floor(w/2))||py!==ry+(dy>0?0:dy<0?h-1:Math.floor(h/2))){ if(g[py*W+px]===0||g[py*W+px]===2)g[py*W+px]=1; if(dx)px+=dx; else py+=dy; if(Math.abs(px-x)+Math.abs(py-y)>12)break; }
        x=rx+(dx>0?w-1:dx<0?0:Math.floor(w/2)); y=ry+(dy>0?h-1:dy<0?0:Math.floor(h/2)); rooms++; }
      if(rooms)made++; }); return made; },
  run:function(id,D){ var O=ZS175H.OPS[id]; if(!O||!D||!D.floors)return; var liq=ZS175H.LIQ[id]||3;
    D.floors.forEach(function(F,fi){ if(!F||!F.g||F._175h)return; F._175h=1; var R=rngOf(ZSD.seed(id)*97+fi*131+175), g0=F.g.slice(), log=[], ok0=ZS175H.reach(F);
      O.forEach(function(o){ if(o[2]&&o[2].indexOf(fi)<0)return; try{ var r=ZS175H[o[0]](F,R,o[1],liq); log.push(o[0]+(r!==undefined?':'+r:'')); }catch(e){ log.push(o[0]+'!'); } });
      var okA=ZS175H.reach(F); if(ok0&&!okA){ F.g.set(g0); log.push('undone'); } ZSP.check(F); F.h175=log.join(' '); }); }
};
(function(){ if(typeof ZSP==='undefined'||!ZSP.design)return;
  if(typeof ZS170!=='undefined')Object.keys(ZS175H.PICK).forEach(function(id){ if(!ZS170.PICK[id])ZS170.PICK[id]=ZS175H.PICK[id]; });
  var d0=ZSP.design; ZSP.design=function(id,nfl){ var D=d0.apply(this,arguments); try{ if(ZS175H.on&&D&&ZS175H.OPS[id])ZS175H.run(id,D); }catch(e){ if(typeof console!=='undefined')console.warn('ZS175H',id,e&&e.message); } return D; };
})();
