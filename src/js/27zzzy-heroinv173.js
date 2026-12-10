// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzy-heroinv173.js — round 173: THE HERO OUT OF THE REALM'S COLOUR GRADE (Kris, round 169: "the hero tinted at realm borders").
// ║ Each realm's grade (round 155, 27zzu-looks154: Gildenmark warm gold … Cinderheim ember) is a colour filter on the camera, so it tinted the
// ║ hero too, and the tint shifted as he crossed a border. Now the hero carries the grade's exact opposite as a filter of his own: the camera's
// ║ grade and his own cancel out on him, so he keeps his painted colours in every realm while the land around him takes its realm's grade.
// ║ Phaser 4 only (the grade exists only there). Switch: ZHI173.on.
// ═══════════════════════════════════════════════════════════════════════
var ZHI173={ on:true,
  // the inverse of a colour matrix (4 × 5: a 4 × 4 part and an offset column, the offset in 0–255 units as ColorMatrix keeps it)
  inv:function(m){ var A=[[m[0],m[1],m[2],m[3]],[m[5],m[6],m[7],m[8]],[m[10],m[11],m[12],m[13]],[m[15],m[16],m[17],m[18]]], o=[m[4],m[9],m[14],m[19]], n=4, I=[], i, j, k;
    for(i=0;i<n;i++){ I.push([0,0,0,0]); I[i][i]=1; } A=A.map(function(r){ return r.slice(); });
    for(i=0;i<n;i++){ var p=i, best=Math.abs(A[i][i]); for(k=i+1;k<n;k++)if(Math.abs(A[k][i])>best){ best=Math.abs(A[k][i]); p=k; } if(best<1e-8)return null;
      var t=A[i]; A[i]=A[p]; A[p]=t; t=I[i]; I[i]=I[p]; I[p]=t; var d=A[i][i]; for(j=0;j<n;j++){ A[i][j]/=d; I[i][j]/=d; }
      for(k=0;k<n;k++){ if(k===i)continue; var f=A[k][i]; if(!f)continue; for(j=0;j<n;j++){ A[k][j]-=f*A[i][j]; I[k][j]-=f*I[i][j]; } } }
    var oi=I.map(function(r){ return -(r[0]*o[0]+r[1]*o[1]+r[2]*o[2]+r[3]*o[3]); });
    return [I[0][0],I[0][1],I[0][2],I[0][3],oi[0], I[1][0],I[1][1],I[1][2],I[1][3],oi[1], I[2][0],I[2][1],I[2][2],I[2][3],oi[2], I[3][0],I[3][1],I[3][2],I[3][3],oi[3]]; },
  tick:function(ws){ if(!ZHI173.on||!ws||!ws.player||!ws.player.cont)return; var cam=ws.cameras&&ws.cameras.main, R=cam&&cam._zlr; if(!R||!R.cm||!R.cm.colorMatrix)return;
    var M=R.cm.colorMatrix._matrix; if(!M)return; var key=Array.prototype.slice.call(M).map(function(v){ return v.toFixed(4); }).join(','), C=ws.player.cont;
    if(C._zhiKey===key&&C._zhiCm)return; var inv=ZHI173.inv(M); if(!inv)return;
    try{ if(!C._zhiCm){ if(!C.filters&&C.enableFilters)C.enableFilters(); if(!C.filters)return; C._zhiCm=C.filters.internal.addColorMatrix(); }
      C._zhiCm.colorMatrix.set(inv); C._zhiKey=key; }catch(e){ if(!ZHI173._w){ ZHI173._w=1; console.warn('ZHI173',e); } ZHI173.on=false; } }
};
(function(){ if(typeof WorldScene==='undefined')return; var P=WorldScene.prototype, u0=P.update; P.update=function(){ var r=u0?u0.apply(this,arguments):undefined; try{ ZHI173.tick(this); }catch(e){} return r; }; })();
