// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzh-r165.js — round 165.
// ║ · The clock tower keeps the game's time (Kris: "the clock needs to change time with the game, too"): two hands drawn over its rune face,
// ║   set by the day cycle (midnight in the middle of the night, noon in the middle of the day). The tower is painted with hands of its own;
// ║   a face without them is asked (r165) so only the moving hands show.
// ║ · The harbour sites' longboat right against its dock (Kris: "the harbor adventure site still doesn't have the ship close enough").
// ═══════════════════════════════════════════════════════════════════════
var ZC165={ on:true, FACE:[0.53,0.56,0.2],      /* the face's centre (x, y from the top) and radius, as parts of the painting's width / height / width */
  hours:function(ws){ if(typeof WR_DAY==='undefined'||ws._dayT===undefined)return 12; var f=(ws._dayT%WR_DAY.period)/WR_DAY.period, a=WR_DAY.night[0], b=WR_DAY.night[1], mid=a<b?(a+b)/2:((a+b+1)/2)%1;
    return ((f-mid)*24%24+24)%24; },
  tick:function(ws){ if(!ZC165.on||!ws||!ws.wd)return; var Q=ws._c165||(ws._c165={}), TL=typeof TILE!=='undefined'?TILE:32;
    if(Q.p===undefined){ Q.p=(ws.wd.props||[]).filter(function(p){ return p.o&&p.o.lm==='clock'; })[0]||null; if(!Q.p)return; var Z=typeof _scn==='function'?_scn():null, sz=Z&&Z.size(Z.has('vb_clock_nh')?'vb_clock_nh':'vb_clocktower',TL*6.2);
      if(!sz){ Q.p=null; return; } Q.cx=(Q.p.x+Q.p.w/2)*TL+(ZC165.FACE[0]-0.5)*sz.w; Q.cy=(Q.p.y+Q.p.h)*TL-2-sz.h*(1-ZC165.FACE[1]); Q.r=sz.w*ZC165.FACE[2];
      Q.g=ws.add.graphics().setDepth((typeof WR_DEPTH==='function'?WR_DEPTH((Q.p.y+Q.p.h)*TL):5)+0.02); }
    if(!Q.p||!Q.g)return; var cam=ws.cameras.main.worldView; if(Q.cx<cam.x-100||Q.cx>cam.right+100||Q.cy<cam.y-200||Q.cy>cam.bottom+200){ Q.g.setVisible(false); return; }
    var h=ZC165.hours(ws), m=(h%1)*60; if(Q.last!==undefined&&Math.abs(Q.last-m)<0.5)return; Q.last=m; var g=Q.g.setVisible(true).clear(), r=Q.r;
    var hand=function(a,len,w){ var x=Q.cx+Math.sin(a)*len, y=Q.cy-Math.cos(a)*len; g.lineStyle(w+2,0x1a1208,0.9).lineBetween(Q.cx,Q.cy,x,y); g.lineStyle(w,0xe8c25a,1).lineBetween(Q.cx,Q.cy,x,y); };
    hand((h%12)/12*Math.PI*2,r*0.5,2.5); hand(m/60*Math.PI*2,r*0.78,1.6); g.fillStyle(0xe8c25a,1).fillCircle(Q.cx,Q.cy,2.2); }
};
// the longboat against its dock: placed after round 163's dock, at its side, without needing open water all round
(function(){ if(typeof ZH163==='undefined')return; var p0=ZH163.place;
  ZH163.place=function(ws){ p0.apply(this,arguments); var Q=ws._h163, Zs=ZH163.Z(), TL=typeof TILE!=='undefined'?TILE:32; if(!Q||!Zs)return;
    Object.keys(Q.s).forEach(function(id){ var S=Q.s[id]; if(!S||!S.dock||S._r165)return; S._r165=1; var site=(ws.wd.sites||[]).filter(function(s){ return s.id===id; })[0]; if(!site)return;
      var a=site.angle||0, dx=Math.cos(a), dy=Math.sin(a), best=null;
      [[-dy,dx],[dy,-dx]].some(function(o){ var bx=S.x+dx*TL*1.2+o[0]*TL*1.35, by=S.y+dy*TL*1.2+o[1]*TL*1.35; if(ZH163.water(ws,Math.floor(bx/TL),Math.floor((by-4)/TL))){ best=[bx,by,o]; return true; } return false; });
      if(!best)return; if(S.boat)S.boat.destroy(); S.boat=Zs.image(ws,ZH163.BOAT[site.section]||'dk2_boat_grove',best[0],best[1],0.6,typeof WR_DEPTH==='function'?WR_DEPTH(best[1]):5); if(S.boat&&best[2][0]<0)S.boat.setFlipX(true); }); }; })();
(function(){ if(typeof ZQF157==='undefined'||!ZQF157.night)return; var n0=ZQF157.night; ZQF157.night=function(ws){ var r=n0.apply(this,arguments); try{ ZC165.tick(ws); }catch(e){ if(!ZC165._w){ ZC165._w=1; console.warn('ZC165',e); } } return r; }; })();
