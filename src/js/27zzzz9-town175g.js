// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzz9-town175g.js — ZT175G, round 175g: the old town's quarters by name and a label on every place you can go into (Kris, Lab Town:
// ║ named quarters ✓ "names only"; on the Relic Hall: "make sure the relic hall gets a label - every building you can enter should have a
// ║ label").
// ║  · The quarters: the region name at the top of the screen tells you where in the village you are — the Old Heart, the Market, the Craft
// ║    Yards, the Homes, the Harbor, the Heroes' Square, the Masters' Yard (the Green itself keeps its name). Nothing moves; the names follow how the old town grew.
// ║  · Labels: the Relic Hall, the Glimmerhall, Mira's workshop, Bram's builder's yard, Dunn's forge hall, Nell's fishing hut and the Masters'
// ║    Yard get a name over them like the other buildings (10-scene-world's labels show the 14 enterable buildings only).
// ║ Switch: ZT175G.on.
// ═══════════════════════════════════════════════════════════════════════
var ZT175G={ on:true,
  old:function(){ return typeof VILLAGE_RMAX!=='undefined'&&VILLAGE_RMAX<50; },
  // the quarter of the old town a tile (from the center) lies in
  quarter:function(x,y){ var d=Math.hypot(x,y);
    if(x<=-34&&Math.abs(y)<=22)return 'The Masters\' Yard';
    if(x>=-31&&x<=-21&&y>=1&&y<=8)return 'The Heroes\' Square';
    if(d<10)return 'The Green';
    if(x<-4&&y>15)return 'The Harbor';
    if(x<=3&&y<0)return 'The Old Heart';
    if(x>3&&y<1)return 'The Market';
    if(x>=-3&&y>=1)return 'The Craft Yards';
    return 'The Homes'; },
  LBL:{vb_glimmerhall:'The Glimmerhall',vb_workshop:'Mira\'s Workshop',vb_builders_yard:'Bram\'s Builder\'s Yard',vb_forge_hall:'Dunn\'s Forge Hall',vb_fishing_hut:'Nell\'s Fishing Hut'},
  labels:function(ws){ if(!ws||!ws.wd||!ws.buildingLabels)return; var k=(ws.wd.baseVer||0)+'|'+(ws.wd.villageStage||0); if(ws._t175gK===k)return; ws._t175gK=k;
    (ws._t175gL||[]).forEach(function(o){ if(o.el&&o.el.parentNode)o.el.parentNode.removeChild(o.el); var i=ws.buildingLabels.indexOf(o); if(i>=0)ws.buildingLabels.splice(i,1); }); ws._t175gL=[];
    var host=document.getElementById('world-labels'); if(!host)return;
    var add=function(t,x,y){ var el=document.createElement('div'); el.className='wlbl building hidden'; el.textContent=t; host.appendChild(el); var o={el:el,wx:x,wy:y,b:null,t175g:1}; ws.buildingLabels.push(o); ws._t175gL.push(o); };
    (ws.wd.props||[]).forEach(function(p){ if(!p.vill)return; var o=p.o||{}, t=null;
      if(o.lm==='relic')t='Relic Hall'; else if(p.prop==='vbuild'&&ZT175G.LBL[o.pid])t=ZT175G.LBL[o.pid];
      if(t)add(t,(p.x+p.w/2)*TILE,p.y*TILE-6); });
    var Y=(typeof VR_EXTRA!=='undefined'&&VR_EXTRA.yard)||[]; if(Y.length){ var q=Y[0]; add('The Masters\' Yard',(CENTER_X+q[0]+1.5)*TILE,(CENTER_Y+q[1]-0.5)*TILE); } },
  tick:function(){ try{ if(!ZT175G.on||typeof game==='undefined')return; var ws=game.scene.getScene('World'); if(!ws||!ws.player||!ws.wd||!ws.sys.isActive()||ws.wd.islKey)return; ZT175G.labels(ws); }catch(e){ if(!ZT175G._w){ ZT175G._w=1; console.warn('ZT175G',e); } } }
};
(function(){
  // the region name: the quarter, inside the village
  if(typeof _hudW==='function'){ var h0=_hudW; _hudW=function(id,prop,val){ try{ if(ZT175G.on&&id==='region-name'&&typeof SECTION_NAMES!=='undefined'&&ZT175G.old()){ var ws=game.scene.getScene('World');
          if(ws&&ws.player&&ws.sys.isActive()&&!(ws.wd&&ws.wd.islKey)){ var x=ws.player.x/TILE-CENTER_X, y=ws.player.y/TILE-CENTER_Y; var qn=Math.hypot(x,y)<49?ZT175G.quarter(x,y):null; if(val===SECTION_NAMES[0]&&qn)val=qn; else if(qn==='The Masters\' Yard')val=qn; } } }catch(e){}      /* the yard lies outside the village's ground, inside its wall */ return h0.call(this,id,prop,val); }; }
  if(typeof setInterval!=='undefined')setInterval(ZT175G.tick,1000);
})();
// ── round 175h (Kris, Lab Build: "A1 - festivals paid for; A2 - locations are good currently; A3 - paint all these"): every project of
// Hallvard's that changed nothing you could see becomes a painted piece that stands in the town once it is funded (paint list r175h).
// Until its painting is in, the project stays in the Ledger as before. The lighthouse (bloom) now stands only once funded.
var ZT175H={ on:true,
  // [slate id, picture id, where (tiles from the center, or a function), height (px)]
  P:[['sp_barn','sl5_barn',function(){ return [22,-9]; },150],
     ['su_relic','sl5_cases',function(ws){ var R=ZT175H.lm(ws,'relic'); return R?[R.x+R.w+0.6,R.y+R.h+0.4]:null; },70],
     ['su_slip','sl5_slipway',function(){ var p=VR_EXTRA.pierStart; return p?[p[0]-6,p[1]+1]:null; },120],
     ['su_bunting','sl5_bunting',function(){ return [11,-8.4]; },90],
     ['au_bell','sl5_bell',function(ws){ var R=ZT175H.lm(ws,'clock'); return R?[R.x+R.w+1.2,R.y+R.h]:null; },110],
     ['au_crane','sl5_crane',function(){ var p=VR_EXTRA.pierStart; return p?[p[0]+2,p[1]-1]:null; },150],
     ['wi_gates','sl5_gatehouse',function(){ return [[0.5,-35],[0.5,36],[36,2],[(VR.f175&&VR.f175.yardWall)?-47.5:-35,2]]; },130],
     ['wi_quay','sl5_saill',function(){ var p=VR_EXTRA.pierStart; return p?[p[0]-3,p[1]-3]:null; },140],
     ['wi_hall','sl5_hallwing',function(){ return [-31,1]; },150],
     ['wi_trophy','sl5_trophy',function(){ return [-26,-8]; },140],
     ['bl_gild','sl5_gild',function(ws){ var R=ZT175H.lm(ws,'clock'); return R?[R.x+R.w/2,R.y-1.2]:null; },60],
     ['su_windows','sl5_window',null,34]],
  lm:function(ws,k){ return ((ws.wd&&ws.wd.props)||[]).filter(function(q){ return q.o&&q.o.lm===k; }).map(function(q){ return {x:q.x-CENTER_X,y:q.y-CENTER_Y,w:q.w,h:q.h}; })[0]||null; },
  tick:function(){ try{ if(!ZT175H.on||typeof game==='undefined'||typeof ZScn==='undefined')return; var ws=game.scene.getScene('World'); if(!ws||!ws.player||!ws.wd||!ws.sys.isActive()||ws.wd.islKey)return;
      var F=(ws.playerState&&ws.playerState.town172)||{}, k=JSON.stringify(F)+'|'+(ws.wd.baseVer||0)+'|'+(ZScn._lateV||0); if(ws._t175hK===k)return; ws._t175hK=k;
      (ws._t175hI||[]).forEach(function(o){ try{ o.destroy(); }catch(e){} }); ws._t175hI=[];
      ZT175H.P.forEach(function(D){ if(!F[D[0]]||!ZScn.has||!ZScn.has(D[1]))return;
        if(!D[2]){ (ws.wd.props||[]).forEach(function(p){ if(!p.vill||p.prop!=='vbuild'||p.w<3)return; var o=Z3.img(ws,D[1],(p.x+p.w*0.28)*TILE,(p.y+p.h*0.62)*TILE,D[3]); if(o){ o.setDepth(o.depth+0.2); ws._t175hI.push(o); } }); return; }      /* glass windows on every house */
        var at=D[2](ws); if(!at)return; var L=typeof at[0]==='number'?[at]:at; L.forEach(function(q){ var o=Z3.img(ws,D[1],(CENTER_X+q[0])*TILE,(CENTER_Y+q[1])*TILE,D[3]); if(o)ws._t175hI.push(o); }); }); }catch(e){ if(!ZT175H._w){ ZT175H._w=1; console.warn('ZT175H',e); } } } };
(function(){ if(typeof ZT172!=='undefined'&&ZT172.SLATES&&ZT172.SLATES.bl)ZT172.SLATES.bl.forEach(function(P){ if(P[0]==='bl_light')P[3].light=1; });
  if(typeof ZT172!=='undefined'&&ZT172.SLATES)Object.keys(ZT172.SLATES).forEach(function(s){ ZT172.SLATES[s].forEach(function(P){ if(ZT175H.P.some(function(D){ return D[0]===P[0]; }))P[3].painted=1; }); });      /* the board says "shows in the town" */
  if(typeof setInterval!=='undefined')setInterval(ZT175H.tick,1500); })();
