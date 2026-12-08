// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzt-sites171.js — round 171: the layouts Kris picked, with every interaction put back (Kris, Lab r170: "the adventure site layouts were good,
// ║ but i'm worried we didn't get all the new puzzles and ways to interact in the adventure sites added to these proposals. make sure include all
// ║ of these back in for all the proposals i liked and provided feedback on").
// ║  · He was right: the B and C floors of round 170 drew their rooms without doors, so the round-147 placer (the site key, the main puzzle —
// ║    wake, levers, verses, tune, pick, plates, order — the hidden treasure room and its cabinet or plate, the trap run and its chest, the
// ║    courtyard portcullises and winches) found no room it could use and laid nothing. Every room now knows its door and the cell outside it;
// ║    caverns are open rooms; the keep's gates are arches the portcullises can shut — so every floor carries its puzzles again.
// ║  · His notes, site by site: bigger and fewer rooms in the halls (Silverwood, the Leafbound Library — fewer pillars too —, the Dawn Sanctum in
// ║    mixed sizes, the Still Hall); the Sunken Courtyard and the Molten Isles stay as they are with side caverns / islands and bridges added
// ║    between; Tumblestone's hill gets rooms round its rim; the Ringmere's flooded halls with the underground river through them; Bonedeep's
// ║    sinkhole caverns with its bone heaps.
// ║  · ZS170.PICK holds his picks (A today · B · C · A+ today with additions · HM the halls and the river).
// ═══════════════════════════════════════════════════════════════════════
var ZS171={ BIG:{silverwood:1,elven_library:1,dawn_sanctum:1,reflecting_hall:1}, FEWPILLARS:{elven_library:1}, ROOMS:{boulder_field:5}, BONES:{bone_pit:1}, cur:null };
(function(){ if(typeof ZS170==='undefined')return;
  ZS170.PICK={silverwood:'B',sunken_courtyard:'A+',elven_library:'B',hyrule_keep:'B',mushroom_forest:'B',frost_cathedral:'C',lake_ring:'HM',moonglass:'B',crystal_grotto:'C',root_hollow:'C',
    observatory:'A',bone_pit:'C',sky_cloister:'A',rivendell:'A',pillared_hall:'A',dawn_sanctum:'B',lava_archipelago:'A+',reflecting_hall:'C',boulder_field:'B',spiral_chasm:'C'};
  // the halls with bigger, fewer rooms (Kris's notes)
  ZS170.DENS.HM=0.58; ZS170.NAMES.HM='Flooded halls and the river';
  var pick0=ZS170.pick; ZS170.pick=function(id){ if(ZS171._asA)return 'A'; return pick0.apply(this,arguments); };
  var kind0=ZS170.kind; ZS170.kind=function(id,p){ if(p==='HM')return 'HM'; return kind0.apply(this,arguments); };
  // a room that remembers it has walls (its door is found once the floor is drawn)
  var room0=ZS170.room; ZS170.room=function(c,x,y,w,h,v){ var r=room0.apply(this,arguments), L=c.hints.rooms; if(L&&L.length)L[L.length-1].walled=1; return r; };
  // the wing: rooms 10–15 long where Kris asked for bigger, fewer ones (and every size in between at the Dawn Sanctum)
  ZS170.wing=function(c,x,y,w,h,horiz,R,carpet){ x=Math.round(x); y=Math.round(y); w=Math.round(w); h=Math.round(h); ZS170.fill(c,x,y,w,h,2); var big=ZS171.BIG[ZS171.cur], mixed=ZS171.cur==='dawn_sanctum', pil=ZS171.FEWPILLARS[ZS171.cur]?6:3;
    var len=function(lo,hi){ if(mixed)return R.chance(0.35)?R.i(5,7):R.chance(0.5)?R.i(9,12):R.i(13,17); return big?R.i(lo+4,hi+6):R.i(lo,hi); };
    if(horiz){ var hw=5, hy=Math.round(y+(h-hw)/2); ZS170.fill(c,x+1,hy,w-2,hw,1); for(var i=x+2;i<x+w-2;i+=pil){ ZS170.put(c,i,hy,6); ZS170.put(c,i,hy+hw-1,6); }
      [[y+1,hy-1],[hy+hw+1,y+h-1]].forEach(function(B){ if(B[1]-B[0]<3)return; var i=x+1; while(i<x+w-4){ var L=Math.min(len(6,9),x+w-1-i); if(L<4)break; if(x+w-1-(i+L)<5)L=x+w-1-i; ZS170.fill(c,i,B[0],L-1,B[1]-B[0],R.chance(0.4)&&carpet?5:1);
        var dy=B[0]<hy?hy-1:hy+hw, dx=i+Math.floor((L-1)/2); ZS170.put(c,dx,dy,1); ZS170.put(c,dx-1,dy,1); (c.hints.rooms=c.hints.rooms||[]).push({x:i,y:B[0],w:L-1,h:B[1]-B[0],walled:1}); i+=L; } }); }
    else { var vw=5, vx=Math.round(x+(w-vw)/2); ZS170.fill(c,vx,y+1,vw,h-2,1); for(var j=y+2;j<y+h-2;j+=pil){ ZS170.put(c,vx,j,6); ZS170.put(c,vx+vw-1,j,6); }
      [[x+1,vx-1],[vx+vw+1,x+w-1]].forEach(function(B){ if(B[1]-B[0]<3)return; var j=y+1; while(j<y+h-4){ var L=Math.min(len(6,8),y+h-1-j); if(L<4)break; if(y+h-1-(j+L)<5)L=y+h-1-j; ZS170.fill(c,B[0],j,B[1]-B[0],L-1,R.chance(0.4)&&carpet?5:1);
        var dx=B[0]<vx?vx-1:vx+vw, dy=j+Math.floor((L-1)/2); ZS170.put(c,dx,dy,1); ZS170.put(c,dx,dy-1,1); (c.hints.rooms=c.hints.rooms||[]).push({x:B[0],y:j,w:B[1]-B[0],h:L-1,walled:1}); j+=L; } }); } };
  // the B hall (galleries): its side rooms bigger and fewer for the Library, and fewer pillars on the floor below
  var LB=ZS170.L.B; ZS170.L.B=function(c,fi,R){ var r=LB.apply(this,arguments); (c.hints.rooms||[]).forEach(function(q){ q.walled=1; });
    if(ZS171.FEWPILLARS[ZS171.cur]){ for(var k=0;k<c.g.length;k++){ if(c.g[k]===6&&R.chance(0.5))c.g[k]=5; } } return r; };
  // the keep: its courts are rooms whose gates are arches (the portcullises and winches of round 147 shut them)
  var LC=ZS170.L.C; ZS170.L.C=function(c,fi,R){ var r=LC.apply(this,arguments), W=c.W, H=c.H, X=[3,Math.round(W*0.34),Math.round(W*0.66),W-3], Y=[3,Math.round(H*0.34),Math.round(H*0.66),H-3], A=[];
      (c.hints.rooms||[]).forEach(function(q){ q.walled=1; });
      var cell=function(i,j){ return [Math.round((X[i]+X[i+1])/2),Math.round((Y[j]+Y[j+1])/2)]; }, ring=[[0,0],[1,0],[2,0],[2,1],[2,2],[1,2],[0,2],[0,1]];
      /* every ring gate open (the hidden one of round 170 cut the ring into a line, and a portcullis could never shut without cutting you off): the ring is a loop again */
      ring.forEach(function(a,k){ var b=ring[(k+1)%8], P=cell(a[0],a[1]); if(a[0]!==b[0]){ var gx=X[Math.max(a[0],b[0])]; if(c.get(gx,P[1])===7)for(var d=-1;d<=1;d++)for(var e=-1;e<=1;e++)ZS170.put(c,gx+d,P[1]+e,1); }
        else { var gy=Y[Math.max(a[1],b[1])]; if(c.get(P[0],gy)===7)for(var d2=-1;d2<=1;d2++)for(var e2=-1;e2<=1;e2++)ZS170.put(c,P[0]+e2,gy+d2,1); } });
      ring.forEach(function(a,k){ var b=ring[(k+1)%8], P=cell(a[0],a[1]); if(a[0]!==b[0]){ var gx=X[Math.max(a[0],b[0])]; if(c.get(gx,P[1])===1&&c.get(gx,P[1]-1)===1)A.push({cells:[[gx,P[1]-1],[gx,P[1]],[gx,P[1]+1]]}); }
        else { var gy=Y[Math.max(a[1],b[1])]; if(c.get(P[0],gy)===1&&c.get(P[0]-1,gy)===1)A.push({cells:[[P[0]-1,gy],[P[0],gy],[P[0]+1,gy]]}); } });
      c.hints.arches=A; return r; };
  ['N','Q','K','L'].forEach(function(k){ var f=ZS170.L[k]; ZS170.L[k]=function(c){ var r=f.apply(this,arguments); (c.hints.rooms||[]).forEach(function(q){ if(q.walled===undefined)q.walled=k==='K'?0:1; }); return r; }; });
  // HM · the Ringmere: the flooded halls, and the underground river winding through them (bridges where it crosses a hall)
  ZS170.L.HM=function(c,fi,R){ ZS170.L.H(c,fi,R); var W=c.W, H=c.H, A=H*0.18, f=(1.2+R.f()*0.8)*Math.PI/W, ph=R.f()*6.3, rw=R.i(3,4), cy=function(x){ return H/2+A*Math.sin(x*f+ph); };
    for(var x=4;x<W-4;x++){ var y0=cy(x); for(var y=Math.round(y0-rw/2);y<=Math.round(y0+rw/2);y++){ var v=c.get(x,y); if(v===1||v===5||v===6)ZS170.put(c,x,y,3); } }
    var nb=0; for(var x2=8;x2<W-8;x2+=R.i(14,20)){ var yy=cy(x2); if(c.get(x2,Math.round(yy-rw/2-1))===1||c.get(x2,Math.round(yy+rw/2+1))===1){ ZS170.line(c,x2,yy-rw/2-1.5,x2,yy+rw/2+1.5,2,4,[3]); nb++; } }
    c.hints.river=1; };
  // the extras on today's floors (A+): side caverns off the Sunken Courtyard, islands and bridges across the Molten Isles' lava
  ZS171.extra={
    sunken_courtyard:function(c,fi,R){ var W=c.W, H=c.H, made=0;
      for(var t=0;t<300&&made<R.i(3,4);t++){ var r=R.i(4,6), x=R.i(r+3,W-r-4), y=R.i(r+3,H-r-4), ok=true; for(var j=y-r-2;j<=y+r+2&&ok;j++)for(var i=x-r-2;i<=x+r+2;i++){ if(c.get(i,j)!==0){ ok=false; break; } } if(!ok)continue;
        // a tunnel to the nearest floor
        var best=null, bd=1e9; for(var a=0;a<32;a++){ var an=a/32*6.3; for(var s=r+1;s<r+22;s++){ var X=Math.round(x+Math.cos(an)*s), Y=Math.round(y+Math.sin(an)*s), v=c.get(X,Y); if(v===1||v===5){ if(s<bd){ bd=s; best=[X,Y]; } break; } if(v===3)break; } }
        if(!best)continue; ZS170.blob(c,x,y,r*1.1,r*0.9,R,R.chance(0.4)?5:1); ZS170.line(c,x,y,best[0],best[1],2,1,[0,2,6]); (c.hints.rooms=c.hints.rooms||[]).push({x:x-Math.round(r*0.6),y:y-Math.round(r*0.5),w:Math.round(r*1.2),h:Math.round(r),walled:0,door:[],out:[x,y+r],side:'cave'}); made++; }
      ZS170.walls(c); c.hints.sidecaves=made; },
    lava_archipelago:function(c,fi,R){ var W=c.W, H=c.H, lakes=0, isl=0; var fl=function(v){ return v===1||v===5||v===6; };
      for(var t=0;t<300&&lakes<R.i(2,3);t++){ var rx=R.i(9,13), ry=R.i(7,10), x=R.i(rx+4,W-rx-5), y=R.i(ry+4,H-ry-5), n=0, m=0;
        for(var j=Math.round(y-ry);j<=y+ry;j++)for(var i=Math.round(x-rx);i<=x+rx;i++){ var dx=(i-x)/rx, dy=(j-y)/ry; if(dx*dx+dy*dy>1)continue; m++; if(fl(c.get(i,j)))n++; } if(n<m*0.9)continue;
        // the lake, its islands, and bridges: across it, and from each island to the shore
        ZS170.blob(c,x,y,rx,ry,R,3,[1,5,6]); var I=[]; for(var u=0;u<60&&I.length<R.i(2,3);u++){ var r=R.i(2,3), ix=x+R.i(-rx+r+3,rx-r-3), iy=y+R.i(-ry+r+3,ry-r-3); if(I.some(function(q){ return Math.hypot(q.x-ix,q.y-iy)<q.r+r+4; }))continue; I.push({x:ix,y:iy,r:r}); }
        I.forEach(function(q){ ZS170.blob(c,q.x,q.y,q.r,q.r*0.85,R,R.chance(0.3)?5:1,[3]); isl++; });
        var hor=R.chance(0.5); ZS170.line(c,hor?x-rx-1:x,hor?y:y-ry-1,hor?x+rx+1:x,hor?y+ry+1:y+ry+1,2,4,[3]);
        I.forEach(function(q){ var hits=[]; for(var a2=0;a2<16;a2++){ var an=a2/16*6.3; for(var st=q.r+1;st<rx+4;st++){ var X=Math.round(q.x+Math.cos(an)*st), Y=Math.round(q.y+Math.sin(an)*st), v=c.get(X,Y); if(v===1||v===5||v===4){ hits.push([st,X,Y,a2]); break; } if(v!==3)break; } }
          hits.sort(function(p,o){ return p[0]-o[0]; }); var used=[]; hits.forEach(function(h){ if(used.length>=2||used.some(function(u2){ return Math.abs(u2-h[3])<4; }))return; used.push(h[3]); ZS170.line(c,q.x,q.y,h[1],h[2],2,4,[3]); }); });
        lakes++; }
      c.hints.lakes=lakes; c.hints.islets=isl; } };
  // Tumblestone's hill: rooms cut into the cave's rim (Kris: "add in some rooms like in A"); Bonedeep: its bone heaps
  var LF=ZS170.L.F; ZS170.L.F=function(c,fi,R){ var r=LF.apply(this,arguments), n=ZS171.ROOMS[ZS171.cur]; if(!n)return r; var W=c.W, H=c.H, made=0;
      for(var t=0;t<400&&made<n;t++){ var a=R.f()*6.3, rw=R.i(7,10), rh=R.i(6,8), cx=W/2+Math.cos(a)*(W/2-rw/2-5), cy=H/2+Math.sin(a)*(H/2-rh/2-5), x=Math.round(cx-rw/2), y=Math.round(cy-rh/2);
        if(x<3||y<3||x+rw>W-3||y+rh>H-3)continue; var clash=(c.hints.rooms||[]).some(function(q){ return q.walled&&Math.abs(q.x+q.w/2-cx)<q.w/2+rw/2+2&&Math.abs(q.y+q.h/2-cy)<q.h/2+rh/2+2; }); if(clash)continue;
        ZS170.room(c,x,y,rw,rh,R.chance(0.5)?5:1); ZS170.line(c,cx,cy,W/2+(cx-W/2)*0.55,H/2+(cy-H/2)*0.55,2,1,[0,2,6]); made++; } return r; };
  var LP=ZS170.L.P; ZS170.L.P=function(c,fi,R){ var r=LP.apply(this,arguments); if(!ZS171.BONES[ZS171.cur])return r; var W=c.W, H=c.H, heaps=0;
      for(var t=0;t<400&&heaps<R.i(9,13);t++){ var x=R.i(6,W-7), y=R.i(6,H-7); if(c.get(x,y)!==1||c.get(x+1,y)!==1||c.get(x,y+1)!==1)continue; var n=R.i(3,6); for(var k=0;k<n;k++){ var X=x+R.i(-2,2), Y=y+R.i(-1,1); if(c.get(X,Y)===1)ZS170.put(c,X,Y,6); } heaps++; }
      c.hints.bones=heaps; return r; };
  // today's floor laid onto a bigger canvas: the grid and every hint shifted with it
  ZS171.PAD={sunken_courtyard:[13,10]};
  ZS171.paste=function(c,sub,ox,oy){ for(var y=0;y<sub.H;y++)for(var x=0;x<sub.W;x++)c.g[(y+oy)*c.W+x+ox]=sub.g[y*sub.W+x];
    var sh=function(v,key){ if(typeof v==='function'||v==null)return v; if(Array.isArray(v)){ if(v.length>=2&&typeof v[0]==='number'&&typeof v[1]==='number'){ var o=v.slice(); o[0]+=ox; o[1]+=oy; if(key==='terrace'&&typeof o[2]==='number')o[2]+=ox; return o; } return v.map(function(e){ return sh(e); }); }
      if(typeof v==='object'){ var o2={}; Object.keys(v).forEach(function(k){ var e=v[k]; if(k==='x'&&typeof e==='number')o2[k]=e+ox; else if(k==='y'&&typeof e==='number')o2[k]=e+oy; else o2[k]=sh(e,k); }); return o2; } return v; };
    c.hints={}; Object.keys(sub.hints).forEach(function(k){ c.hints[k]=sh(sub.hints[k],k); }); };
  // each room's door (the first gap in its wall) and the cell just outside it; caverns are open rooms (no door, no hidden-room door)
  ZS171.doorize=function(c){ var W=c.W, w=function(v){ return v===1||v===5||v===4; };
    (c.hints.rooms||[]).forEach(function(r){ if(!r.walled){ r.door=[]; r.out=[r.x+(r.w>>1),r.y+r.h]; r.side='cave'; return; } var ring=[];
      for(var x=r.x;x<r.x+r.w;x++){ ring.push([x,r.y-1,0,-1]); ring.push([x,r.y+r.h,0,1]); } for(var y=r.y;y<r.y+r.h;y++){ ring.push([r.x-1,y,-1,0]); ring.push([r.x+r.w,y,1,0]); }
      var gaps=ring.filter(function(p){ return w(c.get(p[0],p[1]))&&w(c.get(p[0]+p[2],p[1]+p[3])); });
      if(!gaps.length){ r.door=[]; r.out=[r.x,r.y]; r.side='cave'; return; } var a=gaps[0], b=gaps.find(function(p){ return p!==a&&Math.abs(p[0]-a[0])+Math.abs(p[1]-a[1])===1; });
      r.door=b?[[a[0],a[1]],[b[0],b[1]]]:[[a[0],a[1]]]; r.out=[a[0]+a[2],a[1]+a[3]]; r.side=a[3]?'h':'v'; }); };
  var gen0=ZS170.gen; ZS170.gen=function(c,id,p,fi,nf){ ZS171.cur=id; try{ gen0.apply(this,arguments); } finally{ ZS171.cur=null; } ZS171.doorize(c); };
  // A+: today's floor, then the additions
  Object.keys(ZS170.B).forEach(function(id){ var D=ZSP.T&&ZSP.T[id]; if(!D||D._r171)return; D._r171=1; var s1=D.s, g1=D.gen;
    var PAD=ZS171.PAD[id]||[0,0];
    D.s=function(fi,nf){ if(ZS170.pick(id)==='A+'){ ZS171._asA=1; try{ var S=s1.apply(this,arguments); return [S[0]+PAD[0]*2,S[1]+PAD[1]*2]; } finally{ ZS171._asA=0; } } return s1.apply(this,arguments); };
    D.gen=function(c,fi,nf){ if(ZS170.pick(id)==='A+'){ ZS171._asA=1; try{ if(PAD[0]||PAD[1]){ var sub=ZSP.kit(c.W-PAD[0]*2,c.H-PAD[1]*2,c.R); g1.call(this,sub,fi,nf); ZS171.paste(c,sub,PAD[0],PAD[1]); } else g1.apply(this,arguments); } finally{ ZS171._asA=0; } if(ZS171.extra[id]){ ZS171.cur=id; try{ ZS171.extra[id](c,fi,c.R); } finally{ ZS171.cur=null; } } if(typeof ZS163!=='undefined')ZS163.fixHints(c); c.hints.r171='A+'; return; }
      return g1.apply(this,arguments); }; });
})();
