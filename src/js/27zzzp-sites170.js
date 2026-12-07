// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzp-sites170.js — round 170: THREE LAYOUTS FOR EVERY REALM SITE (Kris: "new adventure site layouts need to be remade with three total proposals.
// ║ the current ones all just look like a slightly bigger version of the previous … the 2nd ones should go back and see the additional ideas we had
// ║ of making more complex and interesting shapes, hallways to connect entire wings of a building to another, dungeon hallways that open up entirely
// ║ separate cavern rooms, raised hills and walkways elevated above to give multiple layers to a single level … come up with more ideas").
// ║  · A — today's floors (rounds 163/169: the r147 layouts, 1.32 × bigger, cut to building outlines, mine galleries, a terrace).
// ║  · B — the eight archetypes of round 164 (doc 127), each site the one the table gave it, at the size agreed then (towers ≈ 3,900 walkable
// ║    tiles a floor, dungeons ≈ 7,500): A wings and long halls · B galleries and raised walkways · C keep and courtyards · D tower round a shaft ·
// ║    E ant-hill warren · F hill in the cave · G chasm and bridges · H flooded halls.
// ║  · C — new shapes, the same sizes: I the ruin fallen into the earth · J the spiral descent · K towers and sky-bridges · L hub, spokes and the
// ║    loop back · M the underground river · N the mirrored halves · O terraces and switchbacks · P sinkholes and the far caverns · Q the stacks
// ║    (aisles, plazas, reading rooms) · R the root web.
// ║  Tiles as ZSP: 1 floor · 2 wall · 3 water / lava / chasm / sky · 4 bridge or raised walkway · 5 the other ground (raised gallery, terrace,
// ║  courtyard, carpet) · 6 pillar / rock / shelf · 7 hidden door. The stairs, the arena, the secrets and the puzzles are laid by ZSP as on every site.
// ║  Which one each site uses: ZS170.PICK (all A until Kris picks in the Lab, tab "Round 170"). ZS170.force ('B'/'C') lets the Lab and the tests draw one.
// ═══════════════════════════════════════════════════════════════════════
var ZS170={ on:true, force:null, PICK:{},
  B:{silverwood:'A',sunken_courtyard:'E',elven_library:'B',hyrule_keep:'C',mushroom_forest:'F',frost_cathedral:'B',lake_ring:'H',moonglass:'D',crystal_grotto:'E',root_hollow:'F',
     observatory:'D',bone_pit:'G',sky_cloister:'A',rivendell:'C',pillared_hall:'B',dawn_sanctum:'A',lava_archipelago:'G',reflecting_hall:'H',boulder_field:'F',spiral_chasm:'G'},
  C:{silverwood:'L',sunken_courtyard:'I',elven_library:'Q',hyrule_keep:'O',mushroom_forest:'J',frost_cathedral:'N',lake_ring:'M',moonglass:'K',crystal_grotto:'P',root_hollow:'R',
     observatory:'L',bone_pit:'P',sky_cloister:'K',rivendell:'O',pillared_hall:'Q',dawn_sanctum:'N',lava_archipelago:'M',reflecting_hall:'I',boulder_field:'O',spiral_chasm:'J'},
  NF:{silverwood:3,sunken_courtyard:3,elven_library:1,hyrule_keep:1,mushroom_forest:1,frost_cathedral:3,lake_ring:3,moonglass:1,crystal_grotto:1,root_hollow:1,
      observatory:4,bone_pit:4,sky_cloister:2,rivendell:2,pillared_hall:2,dawn_sanctum:4,lava_archipelago:4,reflecting_hall:2,boulder_field:2,spiral_chasm:2},
  CAVE:{sunken_courtyard:1,mushroom_forest:1,lake_ring:1,crystal_grotto:1,root_hollow:1,bone_pit:1,pillared_hall:1,lava_archipelago:1,boulder_field:1,spiral_chasm:1},
  TARGET:{bld:3900,cave:7500},
  // walkable share of the floor's box, by layout (measured round 170; the size is worked out from it, never below 0.36)
  DENS:{A:0.4,B:0.62,C:0.7,D:0.5,E:0.34,F:0.64,G:0.24,H:0.63,I:0.43,J:0.48,K:0.25,L:0.26,M:0.6,N:0.54,O:0.77,P:0.46,Q:0.73,R:0.22},
  NAMES:{A:'Wings and long halls',B:'Galleries and raised walkways',C:'Keep and courtyards',D:'Tower round a shaft',E:'Ant-hill warren',F:'Hill in the cave',G:'Chasm and bridges',H:'Flooded halls',
    I:'The ruin fallen into the earth',J:'The spiral descent',K:'Towers and sky-bridges',L:'Hub, spokes and the loop back',M:'The underground river',N:'The mirrored halves',O:'Terraces and switchbacks',P:'Sinkholes and the far caverns',Q:'The stacks',R:'The root web'},
  pick:function(id){ if(ZS170.force)return ZS170.force; return ZS170.PICK[id]||'A'; },
  kind:function(id,p){ return p==='B'?ZS170.B[id]:p==='C'?ZS170.C[id]:null; },
  size:function(id,L){ var t=ZS170.CAVE[id]?ZS170.TARGET.cave:ZS170.TARGET.bld, area=t/Math.max(0.36,ZS170.DENS[L]||0.5)      /* the open-air layouts (chasm, sky, roots) keep their void and stay at most ≈ 21,000 tiles */, asp=1.28, W=Math.round(Math.sqrt(area*asp)), H=Math.round(area/W); return [W,H]; },
  // ── tools ──
  ok:function(c,x,y){ return x>=2&&y>=2&&x<c.W-2&&y<c.H-2; },
  put:function(c,x,y,v){ x=Math.round(x); y=Math.round(y); if(ZS170.ok(c,x,y))c.g[y*c.W+x]=v; },
  fill:function(c,x,y,w,h,v){ for(var j=Math.round(y);j<Math.round(y+h);j++)for(var i=Math.round(x);i<Math.round(x+w);i++)ZS170.put(c,i,j,v); },
  room:function(c,x,y,w,h,v){ x=Math.round(x); y=Math.round(y); w=Math.round(w); h=Math.round(h); ZS170.fill(c,x,y,w,h,2); ZS170.fill(c,x+1,y+1,w-2,h-2,v||1); (c.hints.rooms=c.hints.rooms||[]).push({x:x+1,y:y+1,w:w-2,h:h-2}); },
  line:function(c,x0,y0,x1,y1,w,v,only){ var n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0))); for(var s=0;s<=n;s++){ var x=x0+(x1-x0)*s/n, y=y0+(y1-y0)*s/n; for(var j=0;j<w;j++)for(var i=0;i<w;i++){ var X=Math.round(x-w/2+0.5+i), Y=Math.round(y-w/2+0.5+j); if(!ZS170.ok(c,X,Y))continue; var k=Y*c.W+X; if(only&&only.indexOf(c.g[k])<0)continue; c.g[k]=v; } } },
  corr:function(c,x0,y0,x1,y1,w,v,hFirst,only){ v=v||1; if(hFirst){ ZS170.line(c,x0,y0,x1,y0,w,v,only); ZS170.line(c,x1,y0,x1,y1,w,v,only); } else { ZS170.line(c,x0,y0,x0,y1,w,v,only); ZS170.line(c,x0,y1,x1,y1,w,v,only); } },
  // a winding tunnel: a walk that leans toward the goal
  wind:function(c,x0,y0,x1,y1,w,R,v){ var x=x0, y=y0, a=Math.atan2(y1-y0,x1-x0), n=0; while(Math.hypot(x1-x,y1-y)>1.5&&n++<900){ var to=Math.atan2(y1-y,x1-x); a+=(to-a)*0.25+(R.f()-0.5)*0.9; a=to+Math.max(-1.1,Math.min(1.1,((a-to+Math.PI*3)%(Math.PI*2))-Math.PI)); x+=Math.cos(a); y+=Math.sin(a); ZS170.line(c,x,y,x,y,w,v||1,[0,2,6]); } ZS170.line(c,x,y,x1,y1,w,v||1,[0,2,6]); },
  blob:function(c,cx,cy,rx,ry,R,v,only){ var a=R.f()*6.3, b=R.f()*6.3, k1=0.1+R.f()*0.06, k2=0.06+R.f()*0.05; for(var j=Math.floor(cy-ry*1.3);j<=cy+ry*1.3;j++)for(var i=Math.floor(cx-rx*1.3);i<=cx+rx*1.3;i++){ var dx=(i+0.5-cx)/rx, dy=(j+0.5-cy)/ry, t=Math.atan2(dy,dx), r=1+k1*Math.sin(3*t+a)+k2*Math.sin(5*t+b); if(dx*dx+dy*dy<=r*r){ if(only&&only.indexOf(c.get(i,j))<0)continue; ZS170.put(c,i,j,v); } } },
  walls:function(c){ var W=c.W, H=c.H, g=c.g, out=[]; for(var y=0;y<H;y++)for(var x=0;x<W;x++){ if(g[y*W+x]!==0)continue; var near=false; for(var j=-1;j<=1&&!near;j++)for(var i=-1;i<=1;i++){ var v=c.get(x+i,y+j); if(v&&v!==2){ near=true; break; } } if(near)out.push(y*W+x); } out.forEach(function(k){ g[k]=2; });
    for(var x2=0;x2<W;x2++){ [0,1,H-2,H-1].forEach(function(y2){ var k=y2*W+x2; if(g[k]&&g[k]!==2)g[k]=2; }); } for(var y3=0;y3<H;y3++){ [0,1,W-2,W-1].forEach(function(x3){ var k=y3*W+x3; if(g[k]&&g[k]!==2)g[k]=2; }); } },
  pillars:function(c,x,y,w,h,step,v){ for(var j=y+1;j<y+h-1;j+=step)for(var i=x+1;i<x+w-1;i+=step)if(c.get(i,j)===1||c.get(i,j)===5)ZS170.put(c,i,j,v||6); },
  mst:function(P,extra,R){ var E=[], inT=[0], out=[]; for(var i=1;i<P.length;i++){} var left=P.map(function(_,i){ return i; }).slice(1);
    while(left.length){ var best=null; inT.forEach(function(a){ left.forEach(function(b){ var d=Math.hypot(P[a].x-P[b].x,P[a].y-P[b].y); if(!best||d<best[2])best=[a,b,d]; }); }); out.push(best); inT.push(best[1]); left.splice(left.indexOf(best[1]),1); }
    var all=[]; for(var a=0;a<P.length;a++)for(var b=a+1;b<P.length;b++)all.push([a,b,Math.hypot(P[a].x-P[b].x,P[a].y-P[b].y)]); all.sort(function(p,q){ return p[2]-q[2]; });
    var n=0; all.forEach(function(e){ if(n>=extra)return; if(out.some(function(o){ return (o[0]===e[0]&&o[1]===e[1])||(o[0]===e[1]&&o[1]===e[0]); }))return; if(R.f()<0.5){ out.push(e); n++; } }); return out; },
  spread:function(c,n,rmin,rmax,margin,R,gap,avoid){ var P=[]; for(var t=0;t<4000&&P.length<n;t++){ var r=R.i(rmin,rmax), x=R.i(margin+r,c.W-margin-r-1), y=R.i(margin+r,c.H-margin-r-1);
      if(P.some(function(p){ return Math.hypot(p.x-x,p.y-y)<p.r+r+gap; }))continue; if(avoid&&avoid(x,y,r))continue; P.push({x:x,y:y,r:r}); } return P; },
  wing:function(c,x,y,w,h,horiz,R,carpet){ x=Math.round(x); y=Math.round(y); w=Math.round(w); h=Math.round(h); ZS170.fill(c,x,y,w,h,2);
    if(horiz){ var hw=5, hy=Math.round(y+(h-hw)/2); ZS170.fill(c,x+1,hy,w-2,hw,1); for(var i=x+2;i<x+w-2;i+=3){ ZS170.put(c,i,hy,6); ZS170.put(c,i,hy+hw-1,6); }
      [[y+1,hy-1],[hy+hw+1,y+h-1]].forEach(function(B){ if(B[1]-B[0]<3)return; var i=x+1; while(i<x+w-4){ var L=Math.min(R.i(6,9),x+w-1-i); if(L<4)break; ZS170.fill(c,i,B[0],L-1,B[1]-B[0],R.chance(0.4)&&carpet?5:1); (c.hints.rooms=c.hints.rooms||[]).push({x:i,y:B[0],w:L-1,h:B[1]-B[0]});
        var dy=B[0]<hy?hy-1:hy+hw, dx=i+Math.floor((L-1)/2); ZS170.put(c,dx,dy,1); ZS170.put(c,dx-1,dy,1); i+=L; } }); }
    else { var vw=5, vx=Math.round(x+(w-vw)/2); ZS170.fill(c,vx,y+1,vw,h-2,1); for(var j=y+2;j<y+h-2;j+=3){ ZS170.put(c,vx,j,6); ZS170.put(c,vx+vw-1,j,6); }
      [[x+1,vx-1],[vx+vw+1,x+w-1]].forEach(function(B){ if(B[1]-B[0]<3)return; var j=y+1; while(j<y+h-4){ var L=Math.min(R.i(6,8),y+h-1-j); if(L<4)break; ZS170.fill(c,B[0],j,B[1]-B[0],L-1,R.chance(0.4)&&carpet?5:1); (c.hints.rooms=c.hints.rooms||[]).push({x:B[0],y:j,w:B[1]-B[0],h:L-1});
        var dx=B[0]<vx?vx-1:vx+vw, dy=j+Math.floor((L-1)/2); ZS170.put(c,dx,dy,1); ZS170.put(c,dx,dy-1,1); j+=L; } }); } },
  gallery:function(c,x0,y0,x1,y1,hFirst){ ZS170.corr(c,x0,y0,x1,y1,5,2,hFirst,[0]); ZS170.corr(c,x0,y0,x1,y1,3,1,hFirst,[0,2]); },
  flip:function(c,fx,fy){ var W=c.W, H=c.H, g=c.g, o=new Uint8Array(g); for(var y=0;y<H;y++)for(var x=0;x<W;x++){ var X=fx?W-1-x:x, Y=fy?H-1-y:y; g[Y*W+X]=o[y*W+x]; }
    var F=function(p){ return p?[fx?W-1-p[0]:p[0],fy?H-1-p[1]:p[1]]:p; }; var h=c.hints; if(h.rooms)h.rooms=h.rooms.map(function(r){ return {x:fx?W-r.x-r.w:r.x,y:fy?H-r.y-r.h:r.y,w:r.w,h:r.h}; }); if(h.center)h.center=F(h.center); if(h.calm)h.calm=h.calm.map(F); },
  // ── the layouts ──
  L:{
    // A · wings and long halls: two to four wings round an open court, each a pillared hall with rooms off both sides; long galleries join wing to wing
    A:function(c,fi,R){ var W=c.W, H=c.H, cx=W/2, cy=H/2, n=[3,4,3,4][fi%4];
      var cw=Math.round(W*0.26), ch=Math.round(H*0.28); ZS170.fill(c,cx-cw/2,cy-ch/2,cw,ch,5); ZS170.blob(c,cx,cy,2.5,2,R,3); ZS170.pillars(c,Math.round(cx-cw/2),Math.round(cy-ch/2),cw,ch,4,6);
      var dh=Math.round(H*0.28), dw=Math.round(W*0.23), Wg={N:[W*0.24,3,W*0.52,dh,true],S:[W*0.24,H-3-dh,W*0.52,dh,true],Wst:[3,H*0.3,dw,H*0.4,false],E:[W-3-dw,H*0.3,dw,H*0.4,false]};
      var use=n===2?(fi%2?['Wst','E']:['N','S']):n===3?['N','Wst','E']:['N','S','Wst','E']; use.forEach(function(k){ var q=Wg[k]; ZS170.wing(c,q[0],q[1],q[2],q[3],q[4],R,true); });
      var mid=function(k){ var q=Wg[k]; return [Math.round(q[0]+q[2]/2),Math.round(q[1]+q[3]/2)]; }, end=function(k,s){ var q=Wg[k]; return q[4]?[Math.round(s<0?q[0]+2:q[0]+q[2]-3),Math.round(q[1]+q[3]/2)]:[Math.round(q[0]+q[2]/2),Math.round(s<0?q[1]+2:q[1]+q[3]-3)]; };
      // each wing to the court, then wing to wing round the corners
      use.forEach(function(k){ var m=mid(k); ZS170.gallery(c,m[0],m[1],Math.round(cx),Math.round(cy),k==='Wst'||k==='E'); });
      var ring=['N','E','S','Wst'].filter(function(k){ return use.indexOf(k)>=0; }); for(var i=0;i<ring.length;i++){ var a=ring[i], b=ring[(i+1)%ring.length]; if(a===b)continue; var A=end(a,a==='N'||a==='Wst'?1:-1), B=end(b,b==='N'||b==='Wst'?-1:1); ZS170.gallery(c,A[0],A[1],B[0],B[1],a==='N'||a==='S'); }
      ZS170.fill(c,cx-cw/2+1,cy-ch/2+1,cw-2,ch-2,5); ZS170.blob(c,cx,cy,2.5,2,R,3); ZS170.pillars(c,Math.round(cx-cw/2),Math.round(cy-ch/2),cw,ch,4,6);
      c.hints.center=[Math.round(cx),Math.round(cy-ch/2+1)]; c.hints.calm=[[Math.round(cx-cw/2+2),Math.round(cy)]]; },
    // B · galleries and raised walkways: a great hall, a gallery round it above, the floor below (pillars) round a deep pit, two walkways across
    B:function(c,fi,R){ var W=c.W, H=c.H, x0=3, y0=3, w=W-6, h=H-6, cx=W/2, cy=H/2, band=Math.round(Math.min(w,h)*0.13);
      ZS170.fill(c,x0,y0,w,h,2);
      // the rooms behind the gallery, north and south
      [[y0+1,band-1],[y0+h-band,band-1]].forEach(function(B){ var i=x0+1; while(i<x0+w-5){ var L=Math.min(R.i(7,10),x0+w-1-i); if(L<5)break; ZS170.fill(c,i,B[0],L-1,B[1],R.chance(0.5)?5:1); (c.hints.rooms=c.hints.rooms||[]).push({x:i,y:B[0],w:L-1,h:B[1]}); ZS170.put(c,i+((L-1)>>1),B[0]===y0+1?B[0]+B[1]:B[0]-1,1); i+=L; } });
      var gx=x0+1, gy=y0+band+1, gw=w-2, gh=h-2*band-2; ZS170.fill(c,gx,gy,gw,gh,1);      /* the gallery, a level up */
      var ix=gx+4, iy=gy+4, iw=gw-8, ih=gh-8; ZS170.fill(c,ix,iy,iw,ih,2); ZS170.fill(c,ix+1,iy+1,iw-2,ih-2,5); ZS170.pillars(c,ix+1,iy+1,iw-2,ih-2,4,6);      /* the balustrade; the floor below */
      ZS170.blob(c,cx,cy,iw*0.3,ih*0.3,R,3);      /* the pit */
      // the stairs down through the balustrade, every ~11 tiles round it
      var per=2*(iw+ih), k=0; for(var s=R.i(3,8);s<per;s+=R.i(10,13)){ var p=s, X, Y; if(p<iw){ X=ix+p; Y=iy; } else if((p-=iw)<ih){ X=ix+iw-1; Y=iy+p; } else if((p-=ih)<iw){ X=ix+iw-1-p; Y=iy+ih-1; } else { p-=iw; X=ix; Y=iy+ih-1-p; } ZS170.put(c,X,Y,1); ZS170.put(c,X+(Y===iy||Y===iy+ih-1?1:0),Y+(Y===iy||Y===iy+ih-1?0:1),1); k++; }
      // two raised walkways across: rails over the floor below, open over the pit
      var wy=Math.round(cy+(fi%2?3:-3)), wx=Math.round(cx+(fi%2?-4:4));
      for(var x=ix;x<ix+iw;x++){ ZS170.put(c,x,wy,4); ZS170.put(c,x,wy+1,4); [wy-1,wy+2].forEach(function(yy){ if(c.get(x,yy)!==3&&c.get(x,yy)!==4)ZS170.put(c,x,yy,2); }); }
      for(var y=iy;y<iy+ih;y++){ ZS170.put(c,wx,y,4); ZS170.put(c,wx+1,y,4); [wx-1,wx+2].forEach(function(xx){ var v=c.get(xx,y); if(v!==3&&v!==4)ZS170.put(c,xx,y,2); }); }
      c.hints.center=[wx,wy]; c.hints.calm=[[gx+2,gy+2],[gx+gw-3,gy+gh-3]]; },
    // C · keep and courtyards: eight courts round a keep, curtain walls, gatehouses — one gate hidden, so the ring is a loop that opens as you go
    C:function(c,fi,R){ var W=c.W, H=c.H, X=[3,Math.round(W*0.34),Math.round(W*0.66),W-3], Y=[3,Math.round(H*0.34),Math.round(H*0.66),H-3];
      ZS170.fill(c,3,3,W-6,H-6,2);
      for(var j=0;j<3;j++)for(var i=0;i<3;i++){ var x=X[i]+1, y=Y[j]+1, w=X[i+1]-X[i]-2, h=Y[j+1]-Y[j]-2;
        if(i===1&&j===1){ var kx=x+2, ky=y+2, kw=w-4, kh=h-4; ZS170.fill(c,x,y,w,h,5); ZS170.fill(c,kx,ky,kw,kh,2); ZS170.fill(c,kx+1,ky+1,kw-2,kh-2,1); var mx=Math.round(kx+kw/2), my=Math.round(ky+kh/2);
          ZS170.fill(c,mx,ky+1,1,kh-2,2); ZS170.fill(c,kx+1,my,kw-2,1,2); [[mx,my-2],[mx,my+2],[mx-2,my],[mx+2,my]].forEach(function(p){ ZS170.put(c,p[0],p[1],1); });
          (c.hints.rooms=c.hints.rooms||[]).push({x:kx+1,y:ky+1,w:mx-kx-1,h:my-ky-1},{x:mx+1,y:my+1,w:kx+kw-mx-2,h:ky+kh-my-2});
          ZS170.fill(c,mx-1,ky+kh-1,3,1,1); ZS170.put(c,mx,ky,7); ZS170.fill(c,mx-1,Y[2]-1,3,2,1); ZS170.fill(c,mx-1,Y[1]-1,3,2,1); continue; }
        ZS170.fill(c,x,y,w,h,5); for(var t=0;t<w*h*0.05;t++){ var px=R.i(x+2,x+w-3), py=R.i(y+2,y+h-3); ZS170.put(c,px,py,6); } if(R.chance(0.5))ZS170.blob(c,x+w/2,y+h/2,2,1.6,R,3); (c.hints.rooms=c.hints.rooms||[]).push({x:x,y:y,w:w,h:h}); }
      var cell=function(i,j){ return [Math.round((X[i]+X[i+1])/2),Math.round((Y[j]+Y[j+1])/2)]; }, ring=[[0,0],[1,0],[2,0],[2,1],[2,2],[1,2],[0,2],[0,1]], hid=R.i(0,7);
      ring.forEach(function(a,k){ var b=ring[(k+1)%8], A=cell(a[0],a[1]), B=cell(b[0],b[1]); var gxv=a[0]!==b[0]?X[Math.max(a[0],b[0])]:null, gyv=a[1]!==b[1]?Y[Math.max(a[1],b[1])]:null;
        if(gxv!==null){ if(k===hid){ ZS170.put(c,gxv-1,A[1],1); ZS170.put(c,gxv,A[1],7); } else { for(var d=-1;d<=1;d++)for(var r2=-1;r2<=1;r2++)ZS170.put(c,gxv+d,A[1]+r2,1); ZS170.put(c,gxv,A[1]-2,6); ZS170.put(c,gxv,A[1]+2,6); } }
        else { if(k===hid){ ZS170.put(c,A[0],gyv-1,1); ZS170.put(c,A[0],gyv,7); } else { for(var e=-1;e<=1;e++)for(var r3=-1;r3<=1;r3++)ZS170.put(c,A[0]+r3,gyv+e,1); ZS170.put(c,A[0]-2,gyv,6); ZS170.put(c,A[0]+2,gyv,6); } } });
      var K=cell(1,1); c.hints.center=K; c.hints.calm=[cell(0,0),cell(2,2)]; },
    // D · tower round a shaft: rooms in a ring, the walk round the shaft, bridges across it to a platform in the middle
    D:function(c,fi,R){ var W=c.W, H=c.H, cx=W/2, cy=H/2, RX=W/2-3, RY=H/2-3, n=R.i(8,11), off=R.f()*6.3;
      for(var y=0;y<H;y++)for(var x=0;x<W;x++){ var dx=(x+0.5-cx)/RX, dy=(y+0.5-cy)/RY, d=Math.sqrt(dx*dx+dy*dy), a=Math.atan2(dy,dx); if(d>1)continue; var v;
        if(d>0.95)v=2; else if(d>0.62){ var sec=((a-off)/(Math.PI*2)*n%1+1)%1; v=(sec<0.035||sec>0.965)?2:((Math.floor(((a-off)/(Math.PI*2)*n%n+n)%n))%2?5:1); } else if(d>0.585){ var sc=((a-off)/(Math.PI*2)*n%1+1)%1; v=(sc>0.44&&sc<0.56)?1:2; } else if(d>0.4)v=1; else if(d>0.13)v=3; else v=5; ZS170.put(c,x,y,v); }
      for(var k=0;k<n;k++){ var am=off+(k+0.5)/n*Math.PI*2; (c.hints.rooms=c.hints.rooms||[]).push({x:Math.round(cx+Math.cos(am)*RX*0.8)-2,y:Math.round(cy+Math.sin(am)*RY*0.8)-2,w:4,h:4}); }
      [R.f()*3.1,R.f()*3.1+1.6].forEach(function(a){ ZS170.line(c,cx-Math.cos(a)*RX*0.42,cy-Math.sin(a)*RY*0.42,cx+Math.cos(a)*RX*0.42,cy+Math.sin(a)*RY*0.42,3,4,[3]); });
      for(var p=0;p<16;p++){ var ap=p/16*Math.PI*2; ZS170.put(c,cx+Math.cos(ap)*RX*0.415,cy+Math.sin(ap)*RY*0.415,6); }
      c.hints.center=[Math.round(cx),Math.round(cy)]; c.hints.calm=[[Math.round(cx+RX*0.5),Math.round(cy)]]; },
    // E · ant-hill warren: two or three hub caverns, many chambers, winding tunnels, dead ends with treasure
    E:function(c,fi,R){ var W=c.W, H=c.H, hubs=ZS170.spread(c,3,10,13,4,R,10), P=hubs.slice();
      ZS170.spread(c,Math.round(W*H/430),4,8,3,R,4,function(x,y,r){ return hubs.some(function(h){ return Math.hypot(h.x-x,h.y-y)<h.r+r+5; }); }).forEach(function(q){ P.push(q); });
      P.forEach(function(q,i){ ZS170.blob(c,q.x,q.y,q.r*1.15,q.r*0.9,R,i<hubs.length?1:(R.chance(0.3)?5:1)); if(i<hubs.length)ZS170.pillars(c,q.x-q.r,q.y-q.r,q.r*2,q.r*2,5,6); (c.hints.rooms=c.hints.rooms||[]).push({x:q.x-q.r+1,y:q.y-q.r+1,w:q.r*2-2,h:q.r*2-2}); });
      ZS170.mst(P,Math.round(P.length*0.25),R).forEach(function(e){ ZS170.wind(c,P[e[0]].x,P[e[0]].y,P[e[1]].x,P[e[1]].y,2,R); });
      c.hints.center=[hubs[0].x,hubs[0].y]; c.hints.calm=hubs.slice(1).map(function(h){ return [h.x,h.y]; }); },
    // F · hill in the cave: a great mound with ramps, a summit with one way up, alcoves round the cave's rim
    F:function(c,fi,R){ var W=c.W, H=c.H, cx=W/2+(R.f()-0.5)*W*0.08, cy=H/2+(R.f()-0.5)*H*0.08;
      ZS170.blob(c,W/2,H/2,W/2-5,H/2-5,R,1); for(var t=0;t<W*H*0.015;t++){ var x=R.i(4,W-5), y=R.i(4,H-5); if(c.get(x,y)===1)ZS170.put(c,x,y,6); }
      var mx=W*0.23, my=H*0.23; ZS170.blob(c,cx,cy,mx+1,my+1,R,2,[1,6]); ZS170.blob(c,cx,cy,mx,my,R,5,[2]);
      var ramps=R.i(3,4), a0=R.f()*6.3; for(var r=0;r<ramps;r++){ var a=a0+r/ramps*Math.PI*2; ZS170.line(c,cx+Math.cos(a)*(mx-3),cy+Math.sin(a)*(my-3),cx+Math.cos(a)*(mx+3),cy+Math.sin(a)*(my+3),3,5); }
      ZS170.blob(c,cx,cy,mx*0.45+1,my*0.45+1,R,2,[5]); ZS170.blob(c,cx,cy,mx*0.45,my*0.45,R,1,[2]); var as=a0+Math.PI/ramps; ZS170.line(c,cx+Math.cos(as)*(mx*0.45-2),cy+Math.sin(as)*(my*0.45-2),cx+Math.cos(as)*(mx*0.45+2.5),cy+Math.sin(as)*(my*0.45+2.5),2,1);
      ZS170.spread(c,6,3,5,4,R,4,function(x,y,r){ return Math.hypot((x-W/2)/(W/2-5),(y-H/2)/(H/2-5))<0.82; }).forEach(function(q){ ZS170.blob(c,q.x,q.y,q.r,q.r*0.8,R,1); ZS170.wind(c,q.x,q.y,W/2,H/2,2,R); (c.hints.rooms=c.hints.rooms||[]).push({x:q.x-q.r+1,y:q.y-q.r+1,w:q.r*2-2,h:q.r*2-2}); });
      c.hints.center=[Math.round(cx),Math.round(cy)]; c.hints.calm=[[Math.round(cx+mx+4),Math.round(cy)]]; (c.hints.rooms=c.hints.rooms||[]).push({x:Math.round(cx-mx*0.3),y:Math.round(cy-my*0.3),w:Math.round(mx*0.6),h:Math.round(my*0.6)}); },
    // G · chasm and bridges: islands of rock over the void, rope bridges and drawbridges between them
    G:function(c,fi,R){ var W=c.W, H=c.H; ZS170.blob(c,W/2,H/2,W/2-4,H/2-4,R,3); var I=ZS170.spread(c,Math.round(W*H/420),5,9,6,R,3,function(x,y){ return c.get(x,y)!==3; });
      I.forEach(function(q){ ZS170.blob(c,q.x,q.y,q.r,q.r*0.85,R,R.chance(0.25)?5:1,[3]); if(q.r>=6)ZS170.pillars(c,q.x-q.r+1,q.y-q.r+1,q.r*2-2,q.r*2-2,4,6); (c.hints.rooms=c.hints.rooms||[]).push({x:q.x-q.r+2,y:q.y-q.r+2,w:q.r*2-4,h:q.r*2-4}); });
      ZS170.mst(I,2,R).forEach(function(e){ ZS170.line(c,I[e[0]].x,I[e[0]].y,I[e[1]].x,I[e[1]].y,2,4,[3]); });
      var big=I.slice().sort(function(a,b){ return b.r-a.r; }); c.hints.center=[big[0].x,big[0].y]; c.hints.calm=[[big[1].x,big[1].y]]; },
    // H · flooded halls: halls standing in water, planks across the channels, pools inside
    H:function(c,fi,R){ var W=c.W, H=c.H, cols=W>H*1.2?4:3, rows=3, ch=4, x0=4, y0=4, cw=(W-8-(cols-1)*ch)/cols, rh=(H-8-(rows-1)*ch)/rows, P=[];
      ZS170.fill(c,3,3,W-6,H-6,3);
      for(var j=0;j<rows;j++)for(var i=0;i<cols;i++){ var x=Math.round(x0+i*(cw+ch)), y=Math.round(y0+j*(rh+ch)), w=Math.round(cw), h=Math.round(rh); ZS170.fill(c,x,y,w,h,1); ZS170.pillars(c,x,y,w,h,4,6);
        if(R.chance(0.4))ZS170.fill(c,x+Math.round(w*0.3),y+Math.round(h*0.35),Math.round(w*0.4),Math.round(h*0.3),3); else if(R.chance(0.4))ZS170.fill(c,x+2,y+2,w-4,h-4,5);
        P.push({x:x+w/2,y:y+h/2,i:i,j:j,X:x,Y:y,w:w,h:h}); (c.hints.rooms=c.hints.rooms||[]).push({x:x+1,y:y+1,w:w-2,h:h-2}); }
      var link=function(a,b){ var A=P[a], B=P[b]; if(A.j===B.j){ var y=Math.round(A.Y+R.i(2,A.h-3)), xa=A.X+A.w, xb=B.X-1; for(var x=xa;x<=xb;x++){ ZS170.put(c,x,y,4); ZS170.put(c,x,y+1,4); } } else { var x2=Math.round(A.X+R.i(2,A.w-3)), ya=A.Y+A.h, yb=B.Y-1; for(var y2=ya;y2<=yb;y2++){ ZS170.put(c,x2,y2,4); ZS170.put(c,x2+1,y2,4); } } };
      for(var j2=0;j2<rows;j2++)for(var i2=0;i2<cols;i2++){ var k=j2*cols+i2; if(i2<cols-1&&(R.chance(0.7)||j2===0))link(k,k+1); if(j2<rows-1&&(R.chance(0.6)||i2===0))link(k,k+cols); }
      c.hints.center=[Math.round(P[Math.floor(P.length/2)].x),Math.round(P[Math.floor(P.length/2)].y)]; c.hints.calm=[[Math.round(P[0].x),Math.round(P[0].y)]]; },
    // I · the ruin fallen into the earth: half a building, half caves, a breach of rubble between
    I:function(c,fi,R){ var W=c.W, H=c.H, sx=Math.round(W*0.47);
      var rows=3, rh=(H-8)/rows; for(var j=0;j<rows;j++){ var y=Math.round(4+j*rh); ZS170.wing(c,3,y,sx-4,Math.round(rh)-1,true,R,true); }
      ZS170.fill(c,Math.round(sx*0.5)-2,5,5,H-10,1); for(var y2=6;y2<H-6;y2+=3){ ZS170.put(c,Math.round(sx*0.5)-2,y2,6); ZS170.put(c,Math.round(sx*0.5)+2,y2,6); }
      var P=ZS170.spread(c,R.i(7,9),4,8,4,R,4,function(x,y,r){ return x-r<sx+6; }); P.forEach(function(q){ ZS170.blob(c,q.x,q.y,q.r*1.1,q.r*0.9,R,R.chance(0.3)?5:1); (c.hints.rooms=c.hints.rooms||[]).push({x:q.x-q.r+1,y:q.y-q.r+1,w:q.r*2-2,h:q.r*2-2}); });
      ZS170.mst(P,2,R).forEach(function(e){ ZS170.wind(c,P[e[0]].x,P[e[0]].y,P[e[1]].x,P[e[1]].y,2,R); });
      for(var y3=5;y3<H-5;y3++){ var wv=Math.round(3+2*Math.sin(y3*0.3+R.f())); for(var x3=sx-2;x3<sx-2+wv+3;x3++){ ZS170.put(c,x3,y3,R.chance(0.12)?6:1); } }      /* the breach */
      P.slice().sort(function(a,b){ return a.x-b.x; }).slice(0,3).forEach(function(q){ ZS170.wind(c,sx+2,q.y,q.x,q.y,2,R); });
      c.hints.center=[sx,Math.round(H/2)]; c.hints.calm=[[Math.round(sx*0.5),Math.round(H/2)]]; },
    // J · the spiral descent: rings round a pit, one gap in each ring wall, a rib that sends you the long way round
    J:function(c,fi,R){ var W=c.W, H=c.H, cx=W/2, cy=H/2, RX=W/2-3, RY=H/2-3, walls=[0.97,0.76,0.55,0.34], gaps=[], a=R.f()*6.3;
      for(var k=1;k<walls.length;k++){ a+=2.3+R.f()*0.6; gaps.push(a); }
      for(var y=0;y<H;y++)for(var x=0;x<W;x++){ var dx=(x+0.5-cx)/RX, dy=(y+0.5-cy)/RY, d=Math.sqrt(dx*dx+dy*dy), t=Math.atan2(dy,dx); if(d>1)continue; var v=null;
        for(var w=0;w<walls.length;w++){ if(Math.abs(d-walls[w])<0.025){ v=2; if(w>0){ var gd=Math.abs(((t-gaps[w-1])%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI); if(gd*d*Math.min(RX,RY)<1.8)v=w%2?1:5; } } }
        if(v===null){ if(d>0.97)v=2; else if(d<0.32)v=d<0.12?5:3; else { var ring=d>0.76?0:d>0.55?1:2; v=ring%2?5:1; var rib=Math.abs(((t-(gaps[ring]!==undefined?gaps[ring]:9)-0.35)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI); if(gaps[ring]!==undefined&&rib*d*Math.min(RX,RY)<0.8)v=2; } }
        ZS170.put(c,x,y,v); }
      var last=gaps[gaps.length-1]+Math.PI*0.5; ZS170.line(c,cx+Math.cos(last)*RX*0.33,cy+Math.sin(last)*RY*0.33,cx,cy,3,4,[3]);
      for(var k2=0;k2<5;k2++){ var am=R.f()*6.3; var px=cx+Math.cos(am)*RX*1.02, py=cy+Math.sin(am)*RY*1.02; }
      ZS170.spread(c,5,3,5,3,R,3,function(x,y){ var dx=(x-cx)/RX, dy=(y-cy)/RY; return Math.sqrt(dx*dx+dy*dy)<1.05; }).forEach(function(q){ ZS170.blob(c,q.x,q.y,q.r,q.r*0.8,R,1); var tt=Math.atan2(q.y-cy,q.x-cx); ZS170.line(c,q.x,q.y,cx+Math.cos(tt)*RX*0.9,cy+Math.sin(tt)*RY*0.9,2,1); (c.hints.rooms=c.hints.rooms||[]).push({x:q.x-q.r+1,y:q.y-q.r+1,w:q.r*2-2,h:q.r*2-2}); });
      [0.87,0.65,0.44].forEach(function(r,i){ var am=gaps[0]+Math.PI+i; (c.hints.rooms=c.hints.rooms||[]).push({x:Math.round(cx+Math.cos(am)*RX*r)-2,y:Math.round(cy+Math.sin(am)*RY*r)-2,w:4,h:4}); });
      c.hints.center=[Math.round(cx),Math.round(cy)]; c.hints.calm=[[Math.round(cx+RX*0.86),Math.round(cy)]]; },
    // K · towers and sky-bridges: round towers in the open air, long bridges between them
    K:function(c,fi,R){ var W=c.W, H=c.H; ZS170.fill(c,3,3,W-6,H-6,3); var T=[{x:Math.round(W/2+(R.f()-0.5)*6),y:Math.round(H/2+(R.f()-0.5)*6),r:R.i(10,12)}];
      ZS170.spread(c,Math.round(W*H/760),6,9,5,R,6,function(x,y,r){ return Math.hypot(T[0].x-x,T[0].y-y)<T[0].r+r+7; }).forEach(function(q){ T.push(q); });
      T.forEach(function(q,i){ c.disc(q.x,q.y,q.r,2); c.disc(q.x,q.y,q.r-1,1); c.disc(q.x,q.y,Math.max(2,q.r-4),i===0?5:(R.chance(0.5)?5:1)); for(var p=0;p<8;p++){ var a=p/8*6.3; ZS170.put(c,q.x+Math.cos(a)*(q.r-2.5),q.y+Math.sin(a)*(q.r-2.5),6); } (c.hints.rooms=c.hints.rooms||[]).push({x:q.x-q.r+2,y:q.y-q.r+2,w:q.r*2-4,h:q.r*2-4}); });
      ZS170.mst(T,2,R).forEach(function(e){ var A=T[e[0]], B=T[e[1]]; ZS170.line(c,A.x,A.y,B.x,B.y,3,4,[3]); var d=Math.hypot(B.x-A.x,B.y-A.y), ux=(B.x-A.x)/d, uy=(B.y-A.y)/d;
        [[A,1],[B,-1]].forEach(function(Q){ var q=Q[0], s=Q[1]; ZS170.line(c,q.x+ux*s*(q.r-2),q.y+uy*s*(q.r-2),q.x+ux*s*(q.r+0.5),q.y+uy*s*(q.r+0.5),3,1); }); });
      c.hints.center=[T[0].x,T[0].y]; c.hints.calm=[[T[1].x,T[1].y]]; },
    // L · hub, spokes and the loop back: a round hub, spokes out to wing rooms, a ring that joins the rooms (two spokes shut by hidden doors)
    L:function(c,fi,R){ var W=c.W, H=c.H, cx=Math.round(W/2), cy=Math.round(H/2), hr=Math.round(Math.min(W,H)*0.14), n=R.i(5,6), off=R.f()*6.3, Rm=[];
      for(var k=0;k<n;k++){ var a=off+k/n*Math.PI*2, rw=R.i(15,19), rh=R.i(11,14), x=Math.round(cx+Math.cos(a)*(W/2-rw/2-5)-rw/2), y=Math.round(cy+Math.sin(a)*(H/2-rh/2-5)-rh/2); Rm.push({x:x,y:y,w:rw,h:rh,a:a}); }
      for(var i=0;i<n;i++){ var A=Rm[i], B=Rm[(i+1)%n]; ZS170.gallery(c,Math.round(A.x+A.w/2),Math.round(A.y+A.h/2),Math.round(B.x+B.w/2),Math.round(B.y+B.h/2),i%2===0); }
      var hid=[R.i(0,n-1)]; hid.push((hid[0]+Math.floor(n/2))%n);
      Rm.forEach(function(q,i){ var mx=Math.round(q.x+q.w/2), my=Math.round(q.y+q.h/2); ZS170.line(c,cx,cy,mx,my,5,2,[0]); ZS170.line(c,cx,cy,mx,my,3,1); if(hid.indexOf(i)>=0){ var hx=Math.round(cx+Math.cos(q.a)*(hr+1)), hy=Math.round(cy+Math.sin(q.a)*(hr+1)); ZS170.line(c,hx,hy,hx,hy,3,2); ZS170.put(c,hx,hy,7); } });
      Rm.forEach(function(q){ ZS170.room(c,q.x,q.y,q.w,q.h,R.chance(0.5)?5:1); var mx=Math.round(q.x+q.w/2), my=Math.round(q.y+q.h/2); [[mx,q.y],[mx,q.y+q.h-1],[q.x,my],[q.x+q.w-1,my]].forEach(function(p){ var o=[[0,-1],[0,1],[-1,0],[1,0]]; o.forEach(function(d){ var v=c.get(p[0]+d[0],p[1]+d[1]); if(v===1||v===5){ ZS170.put(c,p[0],p[1],1); } }); }); });
      Rm.forEach(function(q){ var mx=q.x+q.w/2, my=q.y+q.h/2, t=0.5, px=cx+(mx-cx)*t, py=cy+(my-cy)*t, nx=-(my-cy), ny=(mx-cx), d=Math.hypot(nx,ny)||1; nx/=d; ny/=d; [1,-1].forEach(function(sg){ var rx=Math.round(px+nx*sg*7-4), ry=Math.round(py+ny*sg*6-3); var free=true; for(var j=ry-1;j<ry+8&&free;j++)for(var i=rx-1;i<rx+10;i++){ var v=c.get(i,j); if(v!==0){ free=false; break; } } if(!free)return; ZS170.room(c,rx,ry,9,7,R.chance(0.5)?5:1); ZS170.line(c,px,py,rx+4.5,ry+3.5,2,1,[0,2]); }); });
      c.disc(cx,cy,hr,2); c.disc(cx,cy,hr-1,5); for(var p=0;p<10;p++){ var ap=p/10*6.3; ZS170.put(c,cx+Math.cos(ap)*(hr-3),cy+Math.sin(ap)*(hr-3),6); }
      Rm.forEach(function(q,i){ if(hid.indexOf(i)>=0)return; var ex=Math.round(cx+Math.cos(q.a)*(hr-0.5)), ey=Math.round(cy+Math.sin(q.a)*(hr-0.5)); ZS170.line(c,ex,ey,ex,ey,3,1); });
      Rm.forEach(function(q,i){ if(hid.indexOf(i)<0)return; var ex=Math.round(cx+Math.cos(q.a)*(hr-0.5)), ey=Math.round(cy+Math.sin(q.a)*(hr-0.5)); ZS170.put(c,ex,ey,7); });
      c.hints.center=[cx,cy]; c.hints.calm=[[Math.round(Rm[0].x+Rm[0].w/2),Math.round(Rm[0].y+Rm[0].h/2)]]; },
    // M · the underground river: one great cave cut by a river, a few crossings, far caverns down side tunnels
    M:function(c,fi,R){ var W=c.W, H=c.H; ZS170.blob(c,W/2,H/2,W/2-8,H/2-7,R,1); for(var t=0;t<W*H*0.012;t++){ var x=R.i(4,W-5), y=R.i(4,H-5); if(c.get(x,y)===1)ZS170.put(c,x,y,6); }
      var A=H*0.16, f=(1.4+R.f())*Math.PI/W, ph=R.f()*6.3, rw=R.i(4,6), cyR=function(x){ return H/2+A*Math.sin(x*f+ph); };
      for(var x=2;x<W-2;x++){ var y0=cyR(x); for(var y=Math.round(y0-rw/2);y<=Math.round(y0+rw/2);y++)if(c.get(x,y)!==0)ZS170.put(c,x,y,3); }
      var nb=R.i(2,3); for(var b=0;b<nb;b++){ var bx=Math.round(W*(0.22+0.56*(b+0.5)/nb)+(R.f()-0.5)*4); ZS170.line(c,bx,cyR(bx)-rw/2-2,bx,cyR(bx)+rw/2+2,3,4,[3]); }
      var fx=Math.round(W*(R.chance(0.5)?0.15:0.85)); for(var y2=Math.round(cyR(fx)-rw/2);y2<=Math.round(cyR(fx)+rw/2);y2++){ ZS170.put(c,fx,y2,5); ZS170.put(c,fx+1,y2,5); }      /* the ford */
      var far=ZS170.spread(c,R.i(4,5),4,6,3,R,4,function(x,y,r){ var dx=(x-W/2)/(W/2-8), dy=(y-H/2)/(H/2-7); return Math.sqrt(dx*dx+dy*dy)<1.12; });
      far.forEach(function(q){ ZS170.blob(c,q.x,q.y,q.r,q.r*0.85,R,R.chance(0.4)?5:1); ZS170.wind(c,q.x,q.y,W/2+(q.x-W/2)*0.55,H/2+(q.y-H/2)*0.55,2,R); (c.hints.rooms=c.hints.rooms||[]).push({x:q.x-q.r+1,y:q.y-q.r+1,w:q.r*2-2,h:q.r*2-2}); });
      c.hints.center=[Math.round(W/2),Math.round(cyR(W/2)-rw-3)]; c.hints.calm=[[Math.round(W*0.3),Math.round(cyR(W*0.3)+rw+3)]]; (c.hints.rooms=c.hints.rooms||[]).push({x:Math.round(W*0.3),y:Math.round(H*0.2),w:8,h:5}); },
    // N · the mirrored halves: one half's rooms and its mirror (the other ground), a dividing hall with two gates each side
    N:function(c,fi,R){ var W=c.W, H=c.H, hw=Math.floor(W/2), cols=2, rows=3;
      for(var j=0;j<rows;j++)for(var i=0;i<cols;i++){ var cw=(hw-8)/cols, rh=(H-8)/rows, x=Math.round(4+i*cw+R.i(0,2)), y=Math.round(4+j*rh+R.i(0,2)), w=Math.round(cw-R.i(1,3)), h=Math.round(rh-R.i(1,3)); ZS170.room(c,x,y,w,h,1); ZS170.pillars(c,x,y,w,h,4,6); }
      var rr=c.hints.rooms.slice(); rr.forEach(function(a,i){ rr.forEach(function(b,k){ if(k<=i)return; if(Math.abs(a.x-b.x)<3||Math.abs(a.y-b.y)<3)ZS170.corr(c,Math.round(a.x+a.w/2),Math.round(a.y+a.h/2),Math.round(b.x+b.w/2),Math.round(b.y+b.h/2),3,1,R.chance(0.5)); }); });
      var GY=[Math.round(H*0.3),Math.round(H*0.7)]; rr.forEach(function(a){ var ay=Math.round(a.y+a.h/2), gy=Math.abs(ay-GY[0])<Math.abs(ay-GY[1])?GY[0]:GY[1]; ZS170.corr(c,Math.round(a.x+a.w/2),ay,hw-2,gy,3,1,false); });
      for(var y=0;y<H;y++)for(var x=0;x<hw;x++){ var v=c.g[y*W+x]; c.g[y*W+(W-1-x)]=v===1?5:v; }
      rr.forEach(function(r){ c.hints.rooms.push({x:W-r.x-r.w,y:r.y,w:r.w,h:r.h}); });
      ZS170.fill(c,hw-3,3,6+(W%2),H-6,2); ZS170.fill(c,hw-1,4,2+(W%2),H-8,1); [Math.round(H*0.3),Math.round(H*0.7)].forEach(function(gy,i){ ZS170.fill(c,hw-3,gy-1,6+(W%2),3,i===0?1:5); });
      for(var y4=5;y4<H-5;y4+=4){ ZS170.put(c,hw-1,y4,6); }
      c.hints.center=[hw,Math.round(H/2)]; c.hints.calm=[[Math.round(W*0.2),Math.round(H/2)]]; },
    // O · terraces and switchbacks: bands of ground stepping down, a cliff between each, the ramp at alternate ends, niches cut into the cliffs
    O:function(c,fi,R){ var W=c.W, H=c.H, nb=R.i(5,6), bh=(H-6)/nb;
      for(var b=0;b<nb;b++){ var y0=Math.round(3+b*bh), y1=Math.round(3+(b+1)*bh); for(var y=y0;y<y1;y++){ var e0=Math.round(4+1.5*Math.sin(y*0.7+b)), e1=Math.round(W-5-1.5*Math.sin(y*0.5+b*2)); for(var x=e0;x<=e1;x++)ZS170.put(c,x,y,b%2?5:1); }
        if(b>0){ for(var x2=3;x2<W-3;x2++){ ZS170.put(c,x2,y0,2); if(R.chance(0.5))ZS170.put(c,x2,y0+1,2); } var left=b%2===1, rx=left?R.i(6,10):R.i(W-14,W-10); ZS170.fill(c,rx,y0-1,4,4,b%2?5:1); }
        (c.hints.rooms=c.hints.rooms||[]).push({x:Math.round(W*0.35),y:y0+2,w:Math.round(W*0.3),h:Math.max(2,y1-y0-4)});
        if(R.chance(0.6)){ var px=R.i(Math.round(W*0.3),Math.round(W*0.7)); ZS170.blob(c,px,(y0+y1)/2,R.i(2,4),1.6,R,3,[1,5]); }
        for(var t=0;t<W*0.12;t++){ var x3=R.i(5,W-6), y3=R.i(y0+2,y1-2); if(c.get(x3,y3)===1||c.get(x3,y3)===5)ZS170.put(c,x3,y3,6); } }
      for(var n=0;n<4;n++){ var b2=R.i(1,nb-1), y5=Math.round(3+b2*bh), x5=R.i(12,W-16); ZS170.fill(c,x5,y5-4,5,4,b2%2?1:5); ZS170.fill(c,x5+2,y5,1,1,b2%2?1:5); (c.hints.rooms=c.hints.rooms||[]).push({x:x5,y:y5-4,w:5,h:3}); }
      c.hints.center=[Math.round(W/2),Math.round(H/2)]; c.hints.calm=[[Math.round(W/2),5]]; },
    // P · sinkholes and the far caverns: a cave pocked with sinkholes, long tunnels out to caverns of their own
    P:function(c,fi,R){ var W=c.W, H=c.H, cx=W/2, cy=H/2; ZS170.blob(c,cx,cy,W*0.33,H*0.33,R,1); ZS170.spread(c,R.i(6,9),2,4,3,R,3,function(x,y,r){ var dx=(x-cx)/(W*0.3), dy=(y-cy)/(H*0.3); return Math.sqrt(dx*dx+dy*dy)>0.75; }).forEach(function(q){ ZS170.blob(c,q.x,q.y,q.r,q.r,R,3); });
      var far=ZS170.spread(c,R.i(8,10),6,10,3,R,3,function(x,y,r){ var dx=(x-cx)/(W*0.33+r+5), dy=(y-cy)/(H*0.33+r+5); return Math.sqrt(dx*dx+dy*dy)<1; });
      far.forEach(function(q){ ZS170.blob(c,q.x,q.y,q.r*1.1,q.r*0.9,R,R.chance(0.4)?5:1); ZS170.pillars(c,q.x-q.r,q.y-q.r,q.r*2,q.r*2,4,6); ZS170.wind(c,q.x,q.y,cx+(q.x-cx)*0.2,cy+(q.y-cy)*0.2,2,R); (c.hints.rooms=c.hints.rooms||[]).push({x:q.x-q.r+1,y:q.y-q.r+1,w:q.r*2-2,h:q.r*2-2}); });
      far.forEach(function(q,i){ var o=far[(i+1)%far.length]; if(R.chance(0.35))ZS170.wind(c,q.x,q.y,o.x,o.y,2,R); });
      c.hints.center=[Math.round(cx),Math.round(cy)]; c.hints.calm=[[far[0].x,far[0].y]]; (c.hints.rooms=c.hints.rooms||[]).push({x:Math.round(cx-4),y:Math.round(cy-3),w:8,h:6}); },
    // Q · the stacks: aisles between long shelves, plazas where the aisles meet, reading rooms down both sides
    Q:function(c,fi,R){ var W=c.W, H=c.H, side=Math.round(W*0.14); ZS170.fill(c,3,3,W-6,H-6,2); ZS170.fill(c,4+side,4,W-8-2*side,H-8,1);
      [[4,side-1],[W-4-side+1,side-1]].forEach(function(S){ var j=4; while(j<H-8){ var L=Math.min(R.i(6,9),H-4-j); if(L<4)break; ZS170.fill(c,S[0],j,S[1],L-1,R.chance(0.5)?5:1); (c.hints.rooms=c.hints.rooms||[]).push({x:S[0],y:j,w:S[1],h:L-1}); ZS170.put(c,S[0]===4?S[0]+S[1]:S[0]-1,j+((L-1)>>1),1); j+=L; } });
      var x0=6+side, x1=W-6-side, sx=7, sy=4, k=0; for(var y=6;y<H-7;y+=sy)for(var x=x0;x<x1-4;x+=sx){ k++; if(k%5===2){ ZS170.fill(c,x-1,y-1,sx,sy,5); (c.hints.rooms=c.hints.rooms||[]).push({x:x,y:y,w:sx-2,h:sy-2}); ZS170.put(c,x+2,y+1,6); continue; } ZS170.fill(c,x,y,5,1,6); if(R.chance(0.2))ZS170.put(c,x+5,y,6); }
      ZS170.fill(c,Math.round(W/2)-2,4,5,H-8,1); ZS170.fill(c,4+side,Math.round(H/2)-1,W-8-2*side,3,1);
      c.hints.center=[Math.round(W/2),Math.round(H/2)]; c.hints.calm=[[x0,5]]; },
    // R · the root web: a great root at the heart, a ring round it, root tunnels out to chambers and across between them
    R:function(c,fi,R){ var W=c.W, H=c.H, cx=W/2, cy=H/2, n=R.i(6,8), off=R.f()*6.3, P=[];
      c.ell(cx,cy,W*0.13,H*0.15,1); c.ell(cx,cy,W*0.07,H*0.08,6);
      for(var k=0;k<n;k++){ var a=off+k/n*Math.PI*2+(R.f()-0.5)*0.3, r=R.i(7,10), x=cx+Math.cos(a)*(W/2-r-6), y=cy+Math.sin(a)*(H/2-r-6); P.push({x:Math.round(x),y:Math.round(y),r:r});
        ZS170.wind(c,cx+Math.cos(a)*W*0.12,cy+Math.sin(a)*H*0.14,x,y,2,R); ZS170.blob(c,x,y,r*1.1,r*0.9,R,R.chance(0.35)?5:1); (c.hints.rooms=c.hints.rooms||[]).push({x:Math.round(x-r+1),y:Math.round(y-r+1),w:r*2-2,h:r*2-2}); }
      P.forEach(function(q,i){ var o=P[(i+1)%P.length]; if(i%2===0||R.chance(0.3))ZS170.wind(c,q.x,q.y,o.x,o.y,2,R); var m=[(q.x+cx)/2,(q.y+cy)/2]; ZS170.blob(c,m[0],m[1],R.i(4,6),R.i(3,5),R,R.chance(0.5)?5:1); (c.hints.rooms=c.hints.rooms||[]).push({x:Math.round(m[0]-2),y:Math.round(m[1]-2),w:4,h:4}); });
      c.hints.center=[Math.round(cx+W*0.1),Math.round(cy)]; c.hints.calm=[[P[0].x,P[0].y]]; }
  },
  gen:function(c,id,p,fi,nf){ var L=ZS170.kind(id,p), R=c.R; c.g.fill(0); c.hints={}; ZS170.L[L](c,fi,R); ZS170.walls(c);
    if(fi%2)ZS170.flip(c,true,false); if(fi%3===2)ZS170.flip(c,false,true);
    if(typeof ZS163!=='undefined')ZS163.fixHints(c); c.hints.r170=p+L; c.hints.kind=c.hints.kind||null; },
  apply:function(){ if(!ZS170.on||typeof ZSP==='undefined'||!ZSP.T)return; Object.keys(ZS170.B).forEach(function(id){ var D=ZSP.T[id]; if(!D||D._r170)return; D._r170=1; var s0=D.s, g0=D.gen, a0=D.arena;
      D.s=function(fi,nf){ var p=ZS170.pick(id); if(p==='A')return s0?s0.apply(this,arguments):ZSD.zsdSize(id); return ZS170.size(id,ZS170.kind(id,p)); };
      D.gen=function(c,fi,nf){ var p=ZS170.pick(id); if(p==='A')return g0.apply(this,arguments); ZS170.gen(c,id,p,fi,nf); }; });
    if(ZSP.design&&!ZSP._d170){ ZSP._d170=1; var d0=ZSP.design; ZSP.design=function(id,nfl){ if(ZS170.B[id]){ var p=ZS170.pick(id), key=id+'|'+nfl, C=ZSP._d||(ZSP._d={}); if(C[key]&&C[key]._p!==p)delete C[key]; var r=d0.apply(this,arguments); if(r)r._p=p; return r; } return d0.apply(this,arguments); }; } }
};
ZS170.apply();
