// ─── UI Bridge ──────────────────────────────────
// Perf: _emitUI calls this every frame. A signature of the inputs skips it entirely when nothing
// changed, and each element is only written when its own value changed (_hudW).
var _hudSig=null, _hudVals={};
function _hudW(id,prop,val){ var k=id+'.'+prop; if(_hudVals[k]===val)return; var el=document.getElementById(id); if(!el)return; _hudVals[k]=val;
  if(prop==='text')el.textContent=val; else if(prop==='html')el.innerHTML=val; else if(prop==='css')el.style.cssText=val; else el.style[prop]=val; }
function updateHUD(state){
  var hp=state.hp,maxHp=state.maxHp,gold=state.gold,level=state.level,xp=state.xp;
  var section=state.section,mount=state.mount,familiar=state.familiar,ul=state.unlockedSections;
  var eq=state.equip||{};
  var sig=hp+'|'+maxHp+'|'+(state.mana!==undefined?Math.floor(state.mana):'')+'|'+state.maxMana+'|'+xp+'|'+level+'|'+(ul?ul.join(','):'')+'|'+gold+'|'+section+'|'+mount+'|'+familiar+'|'+eq.spell+'|'+eq.mWeapon;
  if(sig===_hudSig)return;
  _hudSig=sig;
  var hpPct=Math.min(100,hp/maxHp*100);
  _hudW('hp-bar','css','width:'+hpPct+'%;background:'+(hpPct>60?'#44ff88':hpPct>30?'#ffaa00':'#ff3322'));
  _hudW('hp-val','text',hp+'/'+maxHp);
  var mana=state.mana!==undefined?Math.floor(state.mana):50;
  var maxMana=state.maxMana||50;
  var manaPct=Math.min(100,mana/maxMana*100);
  _hudW('mana-bar','width',manaPct+'%');
  _hudW('mana-val','text',mana+'/'+maxMana);
  _hudW('xp-bar','width',Math.min(100,xp/_xpNeed(level)*100)+'%');
  var lvCap=ul&&ul.length?((Math.max.apply(null,ul)>=4?20:Math.max.apply(null,ul)>=3?15:Math.max.apply(null,ul)>=2?10:5)):5;
  _hudW('lv-val','text','Lv '+level+'/'+lvCap);
  _hudW('gold-val','text',gold+'g');
  _hudW('region-name','text',SECTION_NAMES[section]||'Unknown');
  var dots='';
  for(var s=1;s<=4;s++){
    dots+='<span class="'+(ul&&ul.includes(s)?'rdot-on':'rdot-off')+'">'+(ul&&ul.includes(s)?'◉':'○')+'</span>';
  }
  _hudW('section-dots','html',dots);
  if(mount||familiar){
    _hudW('comp-panel','display','flex');
    _hudW('mount-disp','text',mount?(MOUNTS[mount].icon+' '+MOUNTS[mount].n):'');
    _hudW('familiar-disp','text',familiar?(FAMILIARS[familiar].icon+' '+FAMILIARS[familiar].n):'');
  } else _hudW('comp-panel','display','none');
  // Update spell + magic weapon slots in action bar
  var spItem=ITEMS[eq.spell];
  _hudW('action-spell-slot','html','<div class="aib-key">X</div><div class="aib-ico">'+(spItem?ZIcon.of(spItem,1.75):ZIcon.html('ui_spell','✨',1.75))+'</div><div class="aib-lbl">'+(spItem?spItem.name.replace(/ Tome/,'').replace(/ Scroll/,'').substr(0,8):'Spell')+'</div>'
      +(spItem&&ITEMS[eq.mWeapon]?'<div style="font-size:9px;color:#bb88ff;margin-top:1px">×'+(ITEMS[eq.mWeapon].spellMult||1)+'</div>':''));
}

// round 45 (Kris: "for special skill, the cooldown should be down on the button … when you select a skill, the icon should change to show the skill
// you are using"): the Z button wears the chosen skill's icon and a shade that drains as it recovers, with the seconds left
function _specialSlotTick(){ var el=document.getElementById('action-special-slot'), ws=typeof game!=='undefined'&&game.scene&&game.scene.getScene('World'); if(!el||!ws||!ws.playerState)return;
  var ps=ws.playerState, id=ps.equip&&ps.equip.special, it=id&&ITEMS[id];
  if(el._zid!==id){ el._zid=id; el.innerHTML='<div class="aib-key">Z</div><div class="aib-ico">'+(it?ZIcon.of(it,1.75):ZIcon.html('ui_special','⚡',1.75))+'</div><div class="aib-lbl">'+(it?it.name.substr(0,9):'Special')+'</div><div class="cd"></div><div class="cdn"></div>'; el.title=it?it.name+' — '+(it.desc||''):'Special ability'; if(typeof ZIcon!=='undefined'&&ZIcon.hydrate)ZIcon.hydrate(el); }
  var left=Math.max(0,ws._specialCd||0,typeof ZSKILL!=='undefined'?ZSKILL.left():0),      /* round 49: the adventure sites' skill cooldown too */ full=it?(it.cd||8)*(1-((ws.calcPlayerStats&&ws.calcPlayerStats().cdReduce)||0)):1, cd=el.querySelector('.cd'), n=el.querySelector('.cdn');
  if(cd)cd.style.height=(left>0?Math.min(100,left/full*100):0)+'%'; if(n)n.textContent=left>0.05?Math.ceil(left):''; }
if(typeof window!=='undefined')setInterval(function(){ try{ _specialSlotTick(); if(typeof ZROLL!=='undefined')ZROLL._ui(); }catch(e){} },100);
function renderQuestList(unlockedSections,completed,active,scene){
  var c=document.getElementById('quest-list-container');if(!c)return;
  var h='';
  // Volcano Lord chain (global) — pinned at top once unlocked
  var psRef=scene&&scene.playerState;
  if(psRef&&typeof ZROLL!=='undefined')h+=ZROLL.questHTML(psRef);      // round 45: the early roll quest
  if(psRef && (typeof ZFR146!=='undefined'&&ZFR146.on?ZFR146.any(psRef):_finalQuestUnlocked(psRef))){      /* round 146: from the first forge to rise */
    var keysHeld=_volcanoKeysHeld(psRef);
    var keysDone=keysHeld>=4;
    var bossDone=psRef.completedQuests&&psRef.completedQuests.includes('volcano_lord');
    h+='<div class="qgrp" style="border:1px solid rgba(255,100,40,.45);background:rgba(60,18,10,.3);margin-bottom:14px">';
    h+='<div class="qgrp-hdr" style="color:#ff8844">🌋 The Forges of Muspelheim '+(bossDone?'✓':'(the road to Asgard)')+'</div>';
    h+='<div class="qitem '+(keysDone?'qdone':'')+'"><div class="qico">🔑</div><div class="qinf">';
    h+='<div class="qtit">Win the key of each forge '+(keysDone?'✓':'')+'</div>';
    h+='<div class="qdesc">The four forges rise off the coasts, one per realm, and open in turn — each key opens the next: Ember Forge (Gildenmark) → Cinder Forge (Fernheim) → Clinker Forge (Cragland) → Ash Forge (Cinderheim). <b>'+keysHeld+' / 4 keys.</b></div>';
    h+='</div></div>';
    h+='<div class="qitem '+(bossDone?'qdone':'')+'" style="opacity:'+(keysDone?1:.55)+'"><div class="qico">⚔️</div><div class="qinf">';
    h+='<div class="qtit">Defeat Surtharn, Tyrant of Muspelheim '+(bossDone?'✓':'')+'</div>';
    h+='<div class="qdesc">'+(keysDone?'Bring the four keys to Muspelheim, the great volcano off the Magma Channels on Cinderheim\'s west coast.':'Win all four keys first.')+'</div>';
    h+='</div></div>';
    h+='</div>';
  }
  for(var sec=1;sec<=4;sec++){
    var ul=unlockedSections&&unlockedSections.includes(sec);
    h+='<div class="qgrp" style="'+(ul?'':'opacity:.4')+'"><div class="qgrp-hdr">Section '+sec+': '+SECTION_NAMES[sec]+' '+(ul?'':'🔒')+'</div>';
    if(ul){
      for(var type in MAIN_QUEST_DEFS){
        var def=MAIN_QUEST_DEFS[type];
        var key='s'+sec+'_'+type;
        var done=completed&&completed.includes(key);
        var isAct=active===key;
        h+='<div class="qitem '+(done?'qdone':'')+' '+(isAct?'qact':'')+'"><div class="qico">'+ZIcon.of(def,1.5)+'</div><div class="qinf"><div class="qtit">'+def.title+(done?' ✓':'')+'</div><div class="qdesc">'+def.desc+'</div></div>';
        if(!done&&!isAct)h+=_atGuild()?'<button class="qacc" onclick="window._acceptQuest(\''+key+'\')">Accept</button>':'<span class="qbadge" style="opacity:.6" title="Quests are taken at the Adventurers\' Guild in the village">at the Guild</span>';      // round 60 (Kris): the quest button only shows quests; you take them at the guild
        else if(isAct)h+='<span class="qbadge">ACTIVE</span>';
        h+='</div>';
      }
      h+=_journalSitesHTML(sec,scene);
    }
    h+='</div>';
  }
  if(c._qh!==h){ c._qh=h; c.innerHTML=h; }   // unchanged list: leave the DOM alone
}
// Towers & dungeons of one section, with boss/bonus status (journal)
function _journalSitesHTML(sec,scene){
  var ps=scene&&scene.playerState||{}, sites=((scene&&scene.sites)||[]).filter(function(s){return s.section===sec&&s.design&&(s.type==='tower'||s.type==='dungeon');});
  if(!sites.length)return '';
  var h='<div class="qdesc" style="margin:8px 0 4px;letter-spacing:.06em;text-transform:uppercase;opacity:.75">Towers &amp; dungeons</div>';
  sites.forEach(function(s){
    var done, desc;
    if(s.mage){ var MG=MAGE_BY_KEY[s.mage], tm=ITEMS[MG.spell]; done=(ps.mageDone||[]).includes(MG.key); desc='Mage tower · '+s.floors+' floors · '+MG.bossName+', '+MG.title+' · teaches '+(tm?tm.icon+' '+tm.name:'a spell'); }
    else if(s.boss){
      done=(ps.completedQuests||[]).includes(s.id); var gt=_bossSiteGate(ps,s,sites);
      var seal=gt&&!gt.open?' · 🔒 sealed until the other '+gt.need+' are cleared ('+gt.done+'/'+gt.need+')':'';
      if(s.type==='tower')desc='★ Boss tower · '+s.floors+' floors · frees '+(CRAFTSMEN[sec]?CRAFTSMEN[sec].n:'a craftsman');
      else { var rw=BOSS_REWARDS[s.id], mt=rw&&rw.mount&&MOUNTS[rw.mount]; desc='★ Boss dungeon · '+s.floors+' floors · mount: '+(mt?mt.icon+' '+mt.n:'—'); }
      if(seal)desc+=seal;
    } else {
      done=(ps.bonusCleared||[]).includes(s.id);
      desc='Bonus · '+s.floors+' floors · elite guard + treasure vault · relic: '+(done?(SITE_RELICS[s.design]||'?'):'???');
    }
    h+='<div class="qitem '+(done?'qdone':'')+'"><div class="qico">'+(s.mage?'🔮':s.type==='tower'?'🗼':'⚔️')+'</div><div class="qinf"><div class="qtit">'+s.name+(done?' ✓':'')+'</div><div class="qdesc">'+desc+'</div></div></div>';
  });
  return h;
}
// round 60: true only while the quest list was opened from inside the guild (or the quest board)
function _atGuild(){ try{ var B=game.scene.getScene('Building'); return !!(B&&(game.scene.isActive('Building')||game.scene.isPaused('Building'))&&B.building&&(B.building.type==='guild'||B.building.type==='quest_board')); }catch(e){ return false; } }
window._acceptQuest=function(k){ if(!_atGuild()){ showNotif('📜 Quests are taken at the Adventurers\' Guild in the village.','#ffdd44'); return; } var ws=game.scene.getScene('World');if(ws)ws.acceptQuest(k);closeModal('quests');};

// ═══ World maps (Phase 3): HUD minimap around you + Full World Map ═════
// Both draw from one 1-px-per-tile base image of the world (rebuilt only when
// terrain changes: gates opening, volcano islands) and one fog mask at the
// exploration-grid resolution (1 cell = 8 tiles), smoothed when scaled up.
var _wmBaseCv=null,_wmBaseVer=-1,_wmFogCv=null,_wmFogVer=-1,_wmFogPs=null;
var WM_MINI_TILES=150;                       // HUD minimap: ~150 tiles across
function _wmBase(wd){
  if(wd.islKey){ var bb=_wmBaseCv, bv=_wmBaseVer; _wmBaseCv=wd._mapCv||null; _wmBaseVer=wd._mapVer===undefined?-1:wd._mapVer; var r=_wmBase0(wd); wd._mapCv=_wmBaseCv; wd._mapVer=_wmBaseVer; _wmBaseCv=bb; _wmBaseVer=bv; return r; }
  return _wmBase0(wd); }
function _wmBase0(wd){
  var ver=wd.baseVer||0; if(_wmBaseCv&&_wmBaseVer===ver)return _wmBaseCv;
  if(!_wmBaseCv){ _wmBaseCv=document.createElement('canvas'); _wmBaseCv.width=WORLD_W; _wmBaseCv.height=WORLD_H; }
  var g=_wmBaseCv.getContext('2d'), img=g.createImageData(WORLD_W,WORLD_H), d=img.data, kind=wd.kind, nz=vnoise(WORLD_SEED+1402);
  for(var ty=0;ty<WORLD_H;ty++)for(var tx=0;tx<WORLD_W;tx++){ var k=ty*WORLD_W+tx, c=_wkAvg(kind[k]), tv=wd.tiles[ty][tx], f=0.92+nz(tx*0.08,ty*0.08)*0.16;
    if(tv===T.PROP)f*=0.72;                                    // trees, rocks, ruins read as darker specks
    if(tv===T.OCEAN&&wd.map&&wd.map.coastDist){ var cd=Math.min(1,wd.map.coastDist[k]/120); f*=1-cd*0.45; }
    var i=k*4; d[i]=c[0]*f; d[i+1]=c[1]*f; d[i+2]=c[2]*f; d[i+3]=255; }
  g.putImageData(img,0,0); _wmBaseVer=ver; return _wmBaseCv;
}
function _wmFog(ps,ver){
  if(!_wmFogCv){ _wmFogCv=document.createElement('canvas'); _wmFogCv.width=EXP_W; _wmFogCv.height=EXP_H; }
  if(_wmFogVer===ver&&_wmFogPs===ps)return _wmFogCv;
  var g=_wmFogCv.getContext('2d'), img=g.createImageData(EXP_W,EXP_H), d=img.data, eg=ps._expG||ps.exploredGrid;
  for(var i=0;i<EXP_W*EXP_H;i++){ var j=i*4; d[j]=5;d[j+1]=8;d[j+2]=15;d[j+3]=eg&&eg[i]?0:255; }
  g.putImageData(img,0,0); _wmFogVer=ver; _wmFogPs=ps; return _wmFogCv;
}
function _wmExplored(ps,tx,ty){ var eg=ps&&(ps._expG||ps.exploredGrid); if(!eg)return false; var cx=Math.floor(tx/EXP_SCALE),cy=Math.floor(ty/EXP_SCALE); return cx>=0&&cy>=0&&cx<EXP_W&&cy<EXP_H&&!!eg[cy*EXP_W+cx]; }
function _wmZoneAt(tx,ty){ if(!_WZONE)return null; var z=_WZONE[ty*WORLD_W+tx]; return z===255?null:WMAP_ZONES[z]; }
function _wmZoneLabel(tx,ty){
  tx=Math.floor(tx);ty=Math.floor(ty);
  var isl=typeof _owScene==='function'?_owScene():null; if(isl&&isl.islKey)return {name:isl.islData.name,region:(WM_REGION_NAMES[isl.sec]||'')+' · island'};
  var z=_wmZoneAt(tx,ty), sec=getTileSection(tx,ty);
  if(Math.hypot(tx-CENTER_X,ty-CENTER_Y)<VILLAGE_RADIUS+4)return {name:'Village',region:'Mirror Lake shore'};
  if(!z)return {name:WM_REGION_NAMES[sec]||'',region:''};
  return {name:_wmZoneName(z.id),region:WM_REGION_NAMES[z.r]};
}
var _WM_SITE_ICO={dungeon:'⚔',tower:'🗼',camp:'⛺',harbor:'⚓',skyport:'🎈',volcano_main:'🌋',volcano_mini:'🔥'};
var _WM_BORDER_COL={silverrun:'#7fd0ff',scarp:'#ffd27a',chasm:'#ff8a5a',ember:'#e0a0ff'};
// Draw a view (tile rect v={x,y,w,h}) of the world into ctx (cw×ch px).
// round 45 (Kris picked "the realm map overlay" for How it all fits, and a switch on this map): each realm tinted by its element (Gildenmark
// grass, Fernheim water, Cragland earth, Cinderheim fire), and under each place you have found, what it gives. The Tome draws the same view.
var _WM_REALM_EL={1:'grass',2:'water',3:'earth',4:'fire'}, _wmRealmCv=null;
function _wmRealmTint(wd){ var R=wd.map&&wd.map.region; if(!R||typeof ZEL==='undefined')return null; if(_wmRealmCv&&_wmRealmCv._wd===wd)return _wmRealmCv;
  var W=Math.ceil(WORLD_W/4), H=Math.ceil(WORLD_H/4), cv=document.createElement('canvas'); cv.width=W; cv.height=H; var g=cv.getContext('2d'), img=g.createImageData(W,H), d=img.data, rgb={};
  [1,2,3,4].forEach(function(q){ var c=ZEL.E[_WM_REALM_EL[q]].col; rgb[q]=[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]; });
  for(var y=0;y<H;y++)for(var x=0;x<W;x++){ var q=R[Math.min(WORLD_H-1,y*4+2)*WORLD_W+Math.min(WORLD_W-1,x*4+2)], c=rgb[q], i=(y*W+x)*4; if(!c)continue; d[i]=c[0]; d[i+1]=c[1]; d[i+2]=c[2]; d[i+3]=255; }
  g.putImageData(img,0,0); cv._wd=wd; return (_wmRealmCv=cv); }
function _wmGives(S){ try{
  if(S.mage&&typeof MAGE_TOWERS!=='undefined'){ var M=MAGE_TOWERS.find(function(m){ return m.key===S.mage; }); return M&&ITEMS[M.spell]?'✨ '+ITEMS[M.spell].name:''; }
  if(S.bonus)return S.type==='camp'?'':'💰 treasure';
  if(S.type==='tower')return CRAFTSMEN[S.section]?'🔨 frees '+CRAFTSMEN[S.section].n:'';
  if(S.type==='dungeon'){ var rw=BOSS_REWARDS['s'+S.section+'_dungeon']; return rw&&MOUNTS[rw.mount]?'🐎 '+MOUNTS[rw.mount].n:''; }
  if(S.type==='harbor'){ if(S.castle&&typeof CASTLE_ISLANDS!=='undefined'&&CASTLE_ISLANDS[S.castle]){ var I=ITEMS[CASTLE_ISLANDS[S.castle].skill]; return I?'🏰 '+I.name:''; } return '🌟 familiar'; }
  if(S.type==='skyport'){ var mk={1:'sky_glider',2:'storm_drake',3:'ember_phoenix',4:'void_serpent'}[S.section]; return MOUNTS[mk]?'🎈 '+MOUNTS[mk].n:''; }
  }catch(e){} return ''; }
function _wmDrawView(ctx,cw,ch,ws,v,o){
  o=o||{}; var wd=ws.wd, ps=ws.playerState, sc=cw/v.w;
  if(ws._expG){ if(!ws._psView||ws._psView._base!==ps){ ws._psView=Object.create(ps); ws._psView._base=ps; ws._psView._expG=ws._expG; } ps=ws._psView; }   // an island: its own explored grid
  var X=function(tx){return (tx-v.x)*sc;}, Y=function(ty){return (ty-v.y)*sc;};
  ctx.save(); ctx.fillStyle='#05080f'; ctx.fillRect(0,0,cw,ch);
  ctx.imageSmoothingEnabled=sc<1; ctx.drawImage(_wmBase(wd),v.x,v.y,v.w,v.h,0,0,cw,ch);
  ctx.imageSmoothingEnabled=true; ctx.imageSmoothingQuality='high';
  var realms=!wd.islKey&&(o.realms||(o.full&&WMAP.realms));
  var rt=realms?_wmRealmTint(wd):null; if(realms){ if(rt){ ctx.globalAlpha=0.42; ctx.drawImage(rt,v.x/4,v.y/4,v.w/4,v.h/4,0,0,cw,ch); ctx.globalAlpha=1; } }      // round 45: the realm view
  ctx.drawImage(_wmFog(ps,ws._expVer||0),v.x/EXP_SCALE,v.y/EXP_SCALE,v.w/EXP_SCALE,v.h/EXP_SCALE,0,0,cw,ch);
  if(realms&&rt){ ctx.globalAlpha=0.16; ctx.drawImage(rt,v.x/4,v.y/4,v.w/4,v.h/4,0,0,cw,ch); ctx.globalAlpha=1; }      // faintly, under the fog too: where each realm lies
  if(typeof ZSLW!=='undefined')try{ ZSLW.drawMap(ctx,v,sc,ws,o); }catch(e){}      // round 68: the soul-lines (doc 30)
  var inV=function(tx,ty,m){ m=m||4; return tx>=v.x-m&&ty>=v.y-m&&tx<=v.x+v.w+m&&ty<=v.y+v.h+m; };
  var lbl=function(txt,x,y,col,size,weight){ ctx.font=(weight||600)+' '+size+'px "Segoe UI",sans-serif'; ctx.lineWidth=Math.max(2,size/4); ctx.strokeStyle='rgba(0,0,0,.85)'; ctx.strokeText(txt,x,y); ctx.fillStyle=col; ctx.fillText(txt,x,y); };
  ctx.textAlign='center'; ctx.textBaseline='middle';
  var big=!!o.full, U=big?1:0.8;   // marker scale
  // zone + region names (full map only, visited zones only)
  var vz=ps.visitedZones||[];
  if(big&&o.labels!==false){
    WMAP_ZONES.forEach(function(z){ if(vz.indexOf(z.id)<0||!inV(z.x,z.y))return; lbl(_wmZoneName(z.id),X(z.x),Y(z.y)-14*U,'rgba(255,255,255,.92)',Math.max(10,Math.min(14,sc*9)),600); });
    [[1,960,40],[2,900,1165],[3,250,1165],[4,260,40]].forEach(function(q){ var seen=WMAP_ZONES.some(function(z){return z.r===q[0]&&vz.indexOf(z.id)>=0;}); if(!seen||!inV(q[1],q[2],60))return; lbl(WM_REGION_NAMES[q[0]].toUpperCase(),X(q[1]),Y(q[2]),'rgba(255,238,200,.9)',Math.max(14,Math.min(22,sc*16)),700); });
  }
  // village
  if(inV(CENTER_X,CENTER_Y)){ ctx.fillStyle='#e9c46a'; ctx.strokeStyle='#000'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(X(CENTER_X),Y(CENTER_Y),(big?8:6),0,Math.PI*2); ctx.fill(); ctx.stroke(); if(big)lbl('Village',X(CENTER_X),Y(CENTER_Y)+18,'#ffe9a8',12,700); }
  // crossings (explored only)
  (wd.gates||[]).forEach(function(G){ if(!inV(G.x,G.y)||!_wmExplored(ps,G.x,G.y))return; var gx=X(G.x),gy=Y(G.y), r=(big?9:6), col=_WM_BORDER_COL[G.border]||'#ff9a60';
    ctx.fillStyle=G.open?col:'#40404a'; ctx.strokeStyle=G.open?'#000':col; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(gx,gy-r); ctx.lineTo(gx+r,gy); ctx.lineTo(gx,gy+r); ctx.lineTo(gx-r,gy); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.font=(big?11:8)+'px serif'; ctx.fillStyle='#fff'; ctx.fillText(G.open?G.icon:'🔒',gx,gy+1);
    if(big&&o.labels!==false){ var lx=G.dir==='v'?gx:gx+r+6, ly=G.dir==='v'?gy+r+10:gy-r-6; ctx.textAlign=G.dir==='v'?'center':'left'; lbl(G.name,lx,ly,G.open?col:'#b8b8c8',11,700); ctx.textAlign='center'; } });
  // sites (explored only; the active quest's site always)
  (wd.sites||[]).forEach(function(S){ var sx=S.tx+1.5, sy=S.ty+1.5; if(!inV(sx,sy))return; var q=ps.activeQuest&&(typeof ZQMAP!=='undefined'?ZQMAP.siteOf(wd,ps.activeQuest)===S:!S.bonus&&ps.activeQuest==='s'+S.section+'_'+S.type);      /* round 85: only the quest's own site (not every mage tower or castle isle of that type) */
    if(!q&&!_wmExplored(ps,sx,sy))return; var px=X(sx),py=Y(sy), r=(big?8:5);
    if(q){ ctx.fillStyle='rgba(255,255,80,.35)'; ctx.beginPath(); ctx.arc(px,py,r*2,0,Math.PI*2); ctx.fill(); }
    if(!(typeof ZMARK147!=='undefined'&&ZMARK147.draw(ctx,S,px,py,r,q,big))){      /* round 147: B — the realm's sites, side adventures, mage towers, harbors each their own marker */
    ctx.fillStyle='rgba(0,0,0,.65)'; ctx.beginPath(); ctx.arc(px,py,r,0,Math.PI*2); ctx.fill(); ctx.strokeStyle=q?'#ffff44':S.boss?'#ffd24a':'#c8b8ff'; ctx.lineWidth=q?2.5:1.5; ctx.stroke();
    ctx.font=(big?10:7)+'px serif'; ctx.fillStyle='#fff'; ctx.fillText(S.mage?'🔮':(_WM_SITE_ICO[S.type]||'•'),px,py+1); }
    if(q&&big)lbl('Quest: '+(S.name||S.type),px,py+r*2+8,'#ffff88',11,700); });
  // round 45: the realm view — what each place you have found gives
  if(realms&&big)(wd.sites||[]).forEach(function(S){ var sx=S.tx+1.5, sy=S.ty+1.5; if(!inV(sx,sy)||!_wmExplored(ps,sx,sy))return; var g=_wmGives(S); if(g)lbl(g,X(sx),Y(sy)+15,'#fff4c8',10,700); });
  // hidden caches (explored, unopened)
  var oc=ps.openedCaches||[];
  (wd.caches||[]).forEach(function(c){ if(oc.indexOf(c.id)>=0||!inV(c.x,c.y)||!_wmExplored(ps,c.x,c.y))return; var px=X(c.x),py=Y(c.y), r=big?5:3.5;
    ctx.fillStyle='#ffd24a'; ctx.strokeStyle='#3a2208'; ctx.lineWidth=1.5; ctx.fillRect(px-r,py-r*0.8,r*2,r*1.6); ctx.strokeRect(px-r,py-r*0.8,r*2,r*1.6); });
  if(typeof _wmFairyMarks==='function')_wmFairyMarks(ctx,wd,ps,X,Y,inV,big,lbl);
  // waystones
  var act=ps.activatedWaystones||[];
  _wmAllWaystones(wd).forEach(function(Wy){ if(!inV(Wy.x,Wy.y))return; var on=act.indexOf(Wy.id)>=0; if(Wy.island&&!on)return; if(!on&&!_wmExplored(ps,Wy.x,Wy.y))return;
    var px=X(Wy.x),py=Y(Wy.y), w=(big?7:5), h=(big?14:10); if(o.travel&&Wy.id===o.travel){ ctx.strokeStyle='#ffd24a'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(px,py,h,0,Math.PI*2); ctx.stroke(); }
    if(on){ ctx.save(); ctx.shadowColor='#6fe3f5'; ctx.shadowBlur=big?10:6; ctx.fillStyle='#6fe3f5'; ctx.fillRect(px-w/2,py-h/2,w,h); ctx.restore(); } else { ctx.fillStyle='#50606a'; ctx.fillRect(px-w/2,py-h/2,w,h); }
    ctx.strokeStyle='#002830'; ctx.lineWidth=1.2; ctx.strokeRect(px-w/2,py-h/2,w,h); });
  // player arrow
  if(ws.player){ var ptx=ws.player.x/TILE, pty=ws.player.y/TILE, a=({up:-Math.PI/2,down:Math.PI/2,left:Math.PI,right:0})[ws.player.dir]; if(a==null)a=Math.PI/2;      /* round 140 (Kris: "when you move right the arrow only points down"): right is 0, and 0||PI/2 fell through to down */
    var px2=X(ptx),py2=Y(pty), s2=big?13:9; ctx.save(); ctx.translate(px2,py2);      /* round 105 (Kris: "you should have yourself more prominently displayed"): a bigger arrow on a dark disc with a white rim */
    ctx.fillStyle='rgba(0,20,16,.75)'; ctx.beginPath(); ctx.arc(0,0,s2*1.25,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#ffffff'; ctx.lineWidth=2; ctx.stroke(); ctx.rotate(a);
    ctx.fillStyle='#00ffcc'; ctx.strokeStyle='#002a22'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(s2,0); ctx.lineTo(-s2*0.7,s2*0.65); ctx.lineTo(-s2*0.35,0); ctx.lineTo(-s2*0.7,-s2*0.65); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}

// ─── Always-visible HUD Minimap ─────────────────────────────────────────────
function _drawMinimapHud(ws,dng){
  var cv=document.getElementById('minimap-hud-canvas');if(!cv)return;
  var ctx=cv.getContext('2d');
  var cw=cv.width,ch=cv.height;
  ctx.fillStyle='rgba(5,8,18,0.85)';ctx.fillRect(0,0,cw,ch);
  var zl=document.getElementById('mmh-zone');
  if(dng&&dng.dtiles&&dng._dngFogExplored){
    // ── Dungeon minimap ──
    var scaleX=cw/DW,scaleY=ch/DH;
    var fog=dng._dngFogExplored;
    var DCOL={0:'#1a1a2a',1:'#6a5040',2:'#00cc88',3:'#ff8844',4:'#ffcc44',5:'#ffaa44'};
    for(var ty=0;ty<DH;ty++){
      for(var tx=0;tx<DW;tx++){
        var idx=ty*DW+tx;
        if(!fog[idx]){ctx.fillStyle='#050810';ctx.fillRect(tx*scaleX,ty*scaleY,scaleX+.5,scaleY+.5);continue;}
        var tv=dng.dtiles[ty][tx];
        ctx.fillStyle=DCOL[tv]||'#3a2a18';
        ctx.fillRect(tx*scaleX,ty*scaleY,scaleX+.5,scaleY+.5);
      }
    }
    var ppx=(dng.px/TILE)*scaleX,ppy=(dng.py/TILE)*scaleY;
    ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(ppx,ppy,4,0,Math.PI*2);ctx.fill();
    if(zl&&zl._zh!==''){ zl._zh=''; zl.innerHTML='&nbsp;'; }
  } else if(ws&&ws.wd&&ws.playerState&&ws.playerState.exploredGrid&&ws.player){
    // ── World minimap: ~150 tiles around the hero ──
    var n=WM_MINI_TILES, ptx=ws.player.x/TILE, pty=ws.player.y/TILE;
    var v={x:Math.max(0,Math.min(WORLD_W-n,ptx-n/2)),y:Math.max(0,Math.min(WORLD_H-n,pty-n/2)),w:n,h:n};
    _wmDrawView(ctx,cw,ch,ws,v,{full:false});
    if(zl){ var L=_wmZoneLabel(ptx,pty), zh=L.name+(L.region?' <small>· '+L.region+'</small>':''); if(zl._zh!==zh){ zl._zh=zh; zl.innerHTML=zh; } }
  }
  ctx.strokeStyle='rgba(255,255,255,.2)';ctx.lineWidth=2;ctx.strokeRect(1,1,cw-2,ch-2);
}

// ─── Full World Map (B / 🗺 button) — also the waystone travel screen ─────
var WMAP={zoom:1,cx:null,cy:null,travel:null,drag:null,hover:null,last:0};
function openWorldMap(opts){
  opts=opts||{};
  var ws=game&&game.scene?game.scene.getScene('World'):null; if(!ws||!ws.wd)return;
  var el=document.getElementById('modal-map'); if(!el)return;
  if(typeof _closeAllOverlays==='function'&&el.style.display==='none')_closeAllOverlays();
  WMAP.travel=opts.travelFrom||null;
  el.style.display='flex'; document.body.classList.add('bars-hidden');
  if(opts.travelFrom||WMAP.cx===null){ WMAP.zoom=opts.travelFrom?1:WMAP.zoom; }
  WMAP.cx=ws.player.x/TILE; WMAP.cy=ws.player.y/TILE;
  _wmSizeCanvas(); renderMinimap(ws.wd,ws.player,ws.playerState.unlockedSections,ws.playerState.exploredGrid,ws._expVer||0,ws.playerState.activeQuest,true);
  _wmRenderSide(ws);
}
function _wmSizeCanvas(){
  var cv=document.getElementById('minimap-canvas'); if(!cv)return;
  // round 64 (Kris: "the bottom 10% is cut off … let's just fix 'fit' view, so it shows the entire map"): measure the header (it wraps to two
  // lines on narrower windows) instead of guessing 90 px, so the whole square map fits inside the modal
  var md=document.querySelector('.wmap-modal'), hd=md&&md.querySelector('.mhdr'), hh=hd?hd.getBoundingClientRect().height+10:40, pad=md?(parseFloat(getComputedStyle(md).paddingTop)||0)+(parseFloat(getComputedStyle(md).paddingBottom)||0):28;
  // round 64d: the modal's own height limit (a later rule caps every pop-up at the window less 150 px) is what the map must fit inside
  var mx=md?parseFloat(getComputedStyle(md).maxHeight):NaN; if(!(mx>0))mx=window.innerHeight*0.94;
  var side=Math.max(280,Math.min(Math.min(mx,window.innerHeight*0.96)-hh-pad-8,window.innerWidth*0.96-300));
  var dpr=Math.min(2,window.devicePixelRatio||1);
  cv.style.width=side+'px'; cv.style.height=side+'px';
  if(cv.width!==Math.round(side*dpr)){ cv.width=Math.round(side*dpr); cv.height=Math.round(side*dpr); }
  WMAP.dpr=dpr; WMAP.side=side;
  var sd=document.getElementById('wmap-side'); if(sd){ sd.style.maxHeight=side+'px'; sd.style.overflowY='auto'; }      /* round 106 (Kris: "we need a scroll bar for the waystones, as you can't get to the ashland ones at the bottom"): the side list scrolls inside the map's height */
}
function _wmView(){
  var n=WORLD_W/WMAP.zoom, cx=WMAP.cx===null?WORLD_W/2:WMAP.cx, cy=WMAP.cy===null?WORLD_H/2:WMAP.cy;
  if(WMAP.zoom<=1){ cx=WORLD_W/2; cy=WORLD_H/2; }
  return {x:Math.max(0,Math.min(WORLD_W-n,cx-n/2)),y:Math.max(0,Math.min(WORLD_H-n,cy-n/2)),w:n,h:n};
}
// round 105 (Kris: "on the map, you should have yourself more prominently displayed, and pulsing for better seeing"): a pulsing ring and a
// "You" tag laid over the map where the hero stands (it follows pan and zoom; hidden when you are off the view)
function _wmYou(cv,ws,v){ var wrap=cv.parentNode; if(!wrap||!ws.player)return; var y=document.getElementById('wm-you');
  if(!y){ y=document.createElement('div'); y.id='wm-you'; y.innerHTML='<i></i><i></i><b>You</b>'; wrap.appendChild(y);
    var st=document.createElement('style'); st.textContent='#wm-you{position:absolute;width:0;height:0;pointer-events:none;z-index:3}#wm-you i{position:absolute;left:-14px;top:-14px;width:28px;height:28px;border-radius:50%;border:3px solid #00ffcc;box-shadow:0 0 10px #00ffcc,inset 0 0 6px #00ffcc;animation:wmYou 1.4s ease-out infinite}#wm-you i+i{animation-delay:.7s}#wm-you b{position:absolute;left:-20px;top:-34px;width:40px;text-align:center;font:700 11px "Segoe UI",sans-serif;color:#002a22;background:#00ffcc;border-radius:8px;padding:1px 0;box-shadow:0 0 8px #00ffcc;animation:wmYouTag 1.4s ease-in-out infinite}@keyframes wmYou{0%{transform:scale(.45);opacity:1}100%{transform:scale(2.1);opacity:0}}@keyframes wmYouTag{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}'; document.head.appendChild(st); }
  var tx=ws.player.x/TILE, ty=ws.player.y/TILE, w=cv.clientWidth||WMAP.side, inV=tx>=v.x&&ty>=v.y&&tx<=v.x+v.w&&ty<=v.y+v.h;
  y.style.display=inV?'':'none'; if(inV){ y.style.left=(cv.offsetLeft+(tx-v.x)/v.w*w)+'px'; y.style.top=(cv.offsetTop+(ty-v.y)/v.h*(cv.clientHeight||w))+'px'; } }
function renderMinimap(wd,player,unlockedSections,exploredGrid,expVer,activeQuest,force){
  var cv=document.getElementById('minimap-canvas');if(!cv||!wd)return;
  var mapModal=document.getElementById('modal-map');
  if(!mapModal||mapModal.style.display==='none')return;
  var now=Date.now(); if(!force&&now-WMAP.last<90)return; WMAP.last=now;
  var ws=game.scene.getScene('World'); if(!ws||!ws.playerState)return;
  var ctx=cv.getContext('2d');
  var _v=_wmView(); _wmDrawView(ctx,cv.width,cv.height,ws,_v,{full:true,travel:WMAP.travel}); _wmYou(cv,ws,_v);
  document.querySelectorAll('.wmap-z').forEach(function(b){ b.classList.toggle('on',+b.dataset.z===WMAP.zoom); });
}
// every waystone you can travel to: the mainland's + one per harbor island (drawn at its harbor)
function _wmAllWaystones(wd){ if(!wd)return []; var L=(wd.waystones||[]).slice(); if(wd.islKey)return L;
  (wd.sites||[]).forEach(function(s){ if(s.type!=='harbor')return; var key=s.section+(s.isle||'a'); L.push({id:'wsi_'+key,name:(typeof _islName==='function'?_islName(key):'Island')+' Waystone',x:s.tx+1,y:s.ty+1,region:s.section,island:key,site:s}); }); return L; }
var WM_FREE=true;      // round 110 (Kris: "let's just make all waypoints free to travel to"): every waystone is free (false: the old gold between regions)
function _wmCost(ws,from,to){
  if(WM_FREE)return 0;
  if(!from||!to||from.id===to.id)return 0;
  if(to.region===0)return 0;                                   // going home is always free
  var rf=from.region===0?1:from.region;                        // the village sits on Gildenmark shore
  if(rf===to.region)return 0;                                  // same region: free
  return 10+Math.round(Math.hypot(to.x-from.x,to.y-from.y)/15); // across regions: gold by distance
}
function _wmRenderSide(ws){
  var side=document.getElementById('wmap-side'), title=document.getElementById('wmap-title'); if(!side)return;
  var ps=ws.playerState, wd=ws.wd, act=ps.activatedWaystones||[];
  var allW=_wmAllWaystones(wd), from=WMAP.travel?allW.find(function(w){return w.id===WMAP.travel;}):null;
  if(title)title.textContent=from?'🔷 '+from.name+' — travel':'🗺️ World Map';
  var h='';
  if(from){
    h+='<h4>Travel to</h4><div class="wm-note">'+(WM_FREE?'Travel is free: step to any waystone you have woken.':'Free within a region · gold to cross into another region · home is always free. 💰 '+ps.gold+'g')+'</div>';      /* Dec 28 (Kris): the gold to cross regions is a removed mechanic — the note no longer speaks of it */
    [0,1,2,3,4].forEach(function(r){
      var list=allW.filter(function(w){return w.region===r&&act.indexOf(w.id)>=0;}); if(!list.length)return;
      h+='<h4>'+(r===0?'Village':WM_REGION_NAMES[r])+'</h4>';
      list.forEach(function(w){ var here=w.id===from.id, c=_wmCost(ws,from,w), poor=c>ps.gold;
        h+='<button class="wm-ws'+(here?' here':'')+'" data-ws="'+w.id+'"'+(here?' disabled':'')+(poor?' data-poor="1" style="opacity:.6"':'')+'><b>'+(w.island?'🏝 ':'')+w.name.replace(' Waystone','')+'</b>'+(here?'<em class="free">you are here</em>':c?'<em'+(poor?' style="color:#ff7a6a"':'')+'>'+(poor?'need ':'')+c+'g</em>':'<em class="free">free</em>')+'</button>'; });
    });
    var locked=allW.length-allW.filter(function(w){ return act.indexOf(w.id)>=0; }).length;
    if(locked>0)h+='<div class="wm-note">'+locked+' more waystone'+(locked>1?'s':'')+' to find. Touch one with [Tab] to add it to the network.</div>';
  } else {
    h+='<h4>Legend</h4>'+[['#e9c46a','Village'],['#6fe3f5','Waystone (active)'],['#50606a','Waystone (not yet touched)'],['#ffd24a','Gold crown: the realm\'s tower and dungeon — needed to go on'],['#d8e0ec','Silver rune: a side adventure'],['#c080ff','Violet: a mage tower'],['#8ad0ff','Anchor: a harbor'],['#c8b8ff','Camps and other places'],['#7fd0ff','Crossing (open)'],['#40404a','Crossing (🔒 not built yet)'],['#ffd24a','Hidden cache (use your mount)'],['#00ffcc','You']].map(function(l){return '<div class="wm-lg"><i style="background:'+l[0]+'"></i>'+l[1]+'</div>';}).join('');
    h+='<h4>Crossings</h4>';
    WMAP_BORDERS.forEach(function(B){ var gs=wd.gates.filter(function(g){return g.border===B.id;}), open=gs.length&&gs[0].open, C=CRAFTSMEN[B.craftsman];
      h+='<div class="wm-lg"><i style="background:'+(open?_WM_BORDER_COL[B.id]:'#40404a')+'"></i><span><b>'+B.name+'</b> · '+(open?B.icon+' open (3 crossings)':'🔒 free '+(C?C.n:'the craftsman'))+'</span></div>'; });
    h+='<h4>Waystones</h4><div class="wm-note">'+act.length+' / '+wd.waystones.length+' active. Stand at one and press <b>[Tab]</b> to travel.</div>';
    h+=_realmCard(ws);
    /* round 102 (Kris ✓ "Which mount crosses what — a line on the map legend"): every mount you own and the ground it takes at full speed */
    var _om=(ps.ownedMounts||[]).filter(function(m){ return MOUNTS[m]; }); if(_om.length){ h+='<h4>Your mounts</h4>'; _om.forEach(function(m){ h+='<div class="wm-lg"><span><b>'+MOUNTS[m].icon+' '+MOUNTS[m].n+'</b> · '+_mountCrossWords(m)+'</span></div>'; }); }
    h+='<div class="wm-note">Drag to pan · wheel or buttons to zoom · only explored land is shown.</div>';
  }
  // only touch the DOM when the panel changed — rebuilding it on every
  // redraw swallowed clicks on the travel buttons (mousedown/up hit different nodes)
  if(side._h!==h){ side._h=h; side.innerHTML=h; }
}
(function(){
  document.addEventListener('click',function(e){
    var zb=e.target.closest&&e.target.closest('.wmap-z'); var ws=game&&game.scene?game.scene.getScene('World'):null;
    if(zb&&ws){ var z=+zb.dataset.z; if(z===0){ WMAP.cx=ws.player.x/TILE; WMAP.cy=ws.player.y/TILE; if(WMAP.zoom<2)WMAP.zoom=2; } else { WMAP.zoom=z; WMAP.cx=ws.player.x/TILE; WMAP.cy=ws.player.y/TILE; } renderMinimap(ws.wd,null,null,null,0,null,true); return; }
    var rb=e.target.closest&&e.target.closest('.wmap-rl'); if(rb&&ws){ WMAP.realms=!WMAP.realms; rb.classList.toggle('on',!!WMAP.realms); renderMinimap(ws.wd,null,null,null,0,null,true); return; }
    var wb=e.target.closest&&e.target.closest('.wm-ws'); if(wb&&!wb.disabled&&ws&&ws._travelTo){ ws._travelTo(wb.dataset.ws); return; }
  },true);  // capture: the modal box stops click propagation
  var cvOf=function(){ return document.getElementById('minimap-canvas'); };
  var toTile=function(e){ var cv=cvOf(), r=cv.getBoundingClientRect(), v=_wmView(); return [v.x+(e.clientX-r.left)/r.width*v.w, v.y+(e.clientY-r.top)/r.height*v.h]; };
  document.addEventListener('mousedown',function(e){ if(e.target.id!=='minimap-canvas')return; WMAP.drag={x:e.clientX,y:e.clientY,cx:WMAP.cx,cy:WMAP.cy,moved:false}; e.target.classList.add('drag'); });
  document.addEventListener('mouseup',function(e){ var d=WMAP.drag; WMAP.drag=null; var cv=cvOf(); if(cv)cv.classList.remove('drag');
    if(d&&!d.moved&&e.target.id==='minimap-canvas'){ var ws=game.scene.getScene('World'), t=toTile(e), best=null,bd=1e9;
      (ws.wd.waystones||[]).forEach(function(w){ var dd=Math.hypot(w.x-t[0],w.y-t[1]); if(dd<bd){bd=dd;best=w;} });
      var tol=_wmView().w/WMAP.side*18; if(!best||bd>tol)return;
      var ps=ws.playerState, on=(ps.activatedWaystones||[]).indexOf(best.id)>=0;
      if(!on&&!_wmExplored(ps,best.x,best.y))return;
      if(!WMAP.travel){ showNotif('🔷 Stand at a waystone and press [Tab] to travel from it','#6fe3f5'); return; }
      if(best.id===WMAP.travel){ showNotif('🔷 You are here','#6fe3f5'); return; }
      if(!on){ showNotif('🔷 '+best.name+' is not active yet — touch it first','#ff9a70'); return; }
      ws._travelTo(best.id); } });
  document.addEventListener('mousemove',function(e){
    var cv=cvOf(); if(!cv)return; var ws=game&&game.scene?game.scene.getScene('World'):null; if(!ws||!ws.wd)return;
    if(WMAP.drag){ var r=cv.getBoundingClientRect(), v=_wmView(), dx=(e.clientX-WMAP.drag.x)/r.width*v.w, dy=(e.clientY-WMAP.drag.y)/r.height*v.h; if(Math.abs(e.clientX-WMAP.drag.x)+Math.abs(e.clientY-WMAP.drag.y)>4)WMAP.drag.moved=true;
      if(WMAP.zoom>1&&WMAP.drag.moved){ WMAP.cx=Math.max(v.w/2,Math.min(WORLD_W-v.w/2,WMAP.drag.cx-dx)); WMAP.cy=Math.max(v.h/2,Math.min(WORLD_H-v.h/2,WMAP.drag.cy-dy)); renderMinimap(ws.wd,null,null,null,0,null,true); } return; }
    var tip=document.getElementById('wmap-tip'); if(!tip)return;
    if(e.target.id!=='minimap-canvas'){ tip.style.display='none'; return; }
    var t=toTile(e), ps=ws.playerState, txt='';
    if(!_wmExplored(ps,t[0],t[1])){ txt='<span>Unexplored</span>'; }
    else {
      var near=function(list,f){ var best=null,bd=_wmView().w/WMAP.side*12; (list||[]).forEach(function(o){ var p=f(o), dd=Math.hypot(p[0]-t[0],p[1]-t[1]); if(dd<bd){bd=dd;best=o;} }); return best; };
      var W1=near(ws.wd.waystones,function(o){return [o.x,o.y];}), G=near(ws.wd.gates,function(o){return [o.x,o.y];}), S=near(ws.wd.sites,function(o){return [o.tx+1.5,o.ty+1.5];});
      if(W1){ var on=(ps.activatedWaystones||[]).indexOf(W1.id)>=0, from=WMAP.travel&&ws.wd.waystones.find(function(w){return w.id===WMAP.travel;});
        txt='<b>🔷 '+W1.name+'</b>'+(on?(from&&W1.id!==from.id?' <span>· click to travel ('+(_wmCost(ws,from,W1)||'free')+(_wmCost(ws,from,W1)?'g':'')+')</span>':''):' <span>· touch it to activate</span>'); }
      else if(G){ var C=CRAFTSMEN[G.craftsman]; txt='<b>'+(G.open?G.icon:'🔒')+' '+G.name+'</b> <span>· '+G.borderName+(G.open?'':' · free '+(C?C.n:'the craftsman'))+'</span>'; }
      else if(S){ txt='<b>'+_siteLabel(S)+'</b>'+(typeof ZSITET!=='undefined'?'<span>'+ZSITET.tag(S,ps)+'</span>':''); }      /* round 130: site_time */
      else { var L=_wmZoneLabel(t[0],t[1]); txt='<b>'+L.name+'</b>'+(L.region?' <span>· '+L.region+'</span>':''); }
    }
    var rr=cv.getBoundingClientRect(); tip.innerHTML=txt; tip.style.display='block'; tip.style.left=Math.min(e.clientX-rr.left+14,rr.width-180)+'px'; tip.style.top=(e.clientY-rr.top+14)+'px';
  });
  document.addEventListener('wheel',function(e){ if(e.target.id!=='minimap-canvas')return; e.preventDefault(); var ws=game.scene.getScene('World'); if(!ws)return;
    var zs=[1,2,4,8], i=zs.indexOf(WMAP.zoom); if(i<0)i=0; var t=toTile(e); i=Math.max(0,Math.min(zs.length-1,i+(e.deltaY<0?1:-1))); WMAP.zoom=zs[i]; WMAP.cx=t[0]; WMAP.cy=t[1]; renderMinimap(ws.wd,null,null,null,0,null,true); },{passive:false});
  window.addEventListener('resize',function(){ var el=document.getElementById('modal-map'); if(el&&el.style.display!=='none')_wmSizeCanvas(); });
})();

function updateInventoryModal(ps){
  if(!ps){var ws=game&&game.scene?game.scene.getScene('World'):null;if(!ws||!ws.playerState)return;ps=ws.playerState;}
  var inv=ps.inventory||[]; var eq=ps.equip||{}; var stats=calcStatsFromState(ps);
  var activeTab=window._invTab||'equip';
  var TABS=[{id:'equip',label:'Equipped'},{id:'weapons',label:'Weapons'},
    {id:'armor',label:'Armor'},{id:'accessories',label:'Accessories'},
    {id:'ammo',label:'🪃 Ammo'},{id:'food',label:'Food'},{id:'gems',label:'Gems'},{id:'potions',label:'Potions'}];
  var tbEl=document.getElementById('inv-tabs');
  if(tbEl)tbEl.innerHTML=TABS.map(function(t){
    return '<button class="inv-tab-btn'+(activeTab===t.id?' itab-active':'')+'" onclick="window._switchInvTab(\''+t.id+'\')">'+t.label+'</button>';
  }).join('');
  var ct=document.getElementById('inv-content'); if(!ct)return;
  var h='';
  var SLBL={lHand:'Melee',rHand:'Ranged',mWeapon:'Magic Weapon',body:'Body Armor',shield:'Shield',head:'Helmet',feet:'Boots',pants:'Pants',gauntlets:'Gauntlets',neck:'Amulet',back:'Cloak',spell:'Spell (X)',special:'Special (Z)'};
  var SICO={lHand:'⚔',rHand:'🏹',mWeapon:'🔮',body:'🛡',shield:'🛡️',head:'🪖',feet:'🥾',pants:'🦵',gauntlets:'🧤',neck:'🧿',back:'🧣',spell:'💫',special:'⚡'};
  function slotCard(sk){
    var iid=eq[sk],item=iid?ITEMS[iid]:null;
    var cf="window._openSlotPicker2('"+sk+"')" ;
    if(item){
      var st='';if(item.atk)st='+'+item.atk+' ATK';if(item.def)st+=(st?' ':'')+'+'+item.def+' DEF';
      return '<div class="pd-slot2 pd-filled" onclick="'+cf+'">'+'<div class="pd-label2">'+SLBL[sk]+'</div><div class="pd-icon2">'+ZIcon.of(item,1.5)+'</div><div class="pd-name2">'+item.name+'</div>'+(st?'<div class="pd-stat2">'+st+'</div>':'')+'</div>';
    }else{
      return '<div class="pd-slot2 pd-empty2" onclick="'+cf+'">'+'<div class="pd-label2">'+SLBL[sk]+'</div><div class="pd-icon2" style="font-size:15px;opacity:.3">'+( SICO[sk]||'?')+'</div><div style="font-size:9px;color:#446;margin-top:2px">empty</div></div>';
    }
  }
  if(activeTab==='equip'){
    var GRID=[['back','head',null],[null,'body','shield'],['gauntlets',null,'rHand'],[null,'pants','neck'],['feet','special','lHand'],['spell',null,'mWeapon']];
    h+='<div class="pd-body-wrap"><div class="pd-body-col">';
    h+='<div class="pd-body-grid">';
    GRID.forEach(function(row){row.forEach(function(sk){h+=sk?slotCard(sk):'<div class="pd-blank"></div>';});});
    h+='</div>';
    h+='<div class="inv-stats-row">'
      +'<div class="stat-row"><span>Level</span><span class="sv">'+ps.level+'</span></div>'
      +'<div class="stat-row"><span>HP</span><span class="sv">'+ps.hp+'/'+ps.maxHp+'</span></div>'
      +'<div class="stat-row"><span>Gold</span><span class="sv">'+ps.gold+'g</span></div>'
      +'<div class="stat-row"><span>ATK</span><span class="sv">'+stats.atk+'</span></div>'
      +'<div class="stat-row"><span>DEF</span><span class="sv">'+stats.def+'</span></div>'
      +'<div class="stat-row"><span>Mana</span><span class="sv">'+(Math.floor(ps.mana||0))+'/'+ps.maxMana+'</span></div>'
      +(stats.manaRegen>0?'<div class="stat-row"><span>MP Regen</span><span class="sv">'+(1.5+stats.manaRegen).toFixed(1)+' in a fight · '+(4+stats.manaRegen).toFixed(1)+'/s</span></div>':'')
      +(stats.cdReduce>0?'<div class="stat-row"><span>Cooldown</span><span class="sv">-'+Math.round(stats.cdReduce*100)+'%</span></div>':'')
      +(stats.spdBonus>0?'<div class="stat-row"><span>Speed</span><span class="sv">+'+(Math.round(stats.spdBonus*100))+'%</span></div>':'')
      +'<div class="stat-row"><span>XP</span><span class="sv">'+ps.xp+'/ '+_xpNeed(ps.level)+'</span></div>'
      +'</div>';
    // Active slots
    h+='<div style="font-size:9px;color:#557;text-transform:uppercase;letter-spacing:.5px;margin-top:10px;margin-bottom:5px">Active Slots</div>';
    h+='<div class="pd-active-row">';
    var _spIt=(ps.equip&&ps.equip.special)?ITEMS[ps.equip.special]:null;
    var sk2Name=_spIt?_spIt.name:'none';
    var sk2Icon=_spIt?_spIt.icon:'⚡';
    h+='<div class="pd-active-slot'+(sk2Name!=='none'?' pd-active-filled':'')+'" onclick="showQuickPick(\'special\')">'+'<div class="pd-label2">Special</div><div class="pd-icon2">'+sk2Icon+'</div><div style="font-size:9px;color:'+(sk2Name!=='none'?'#aaddff':'#446')+';margin-top:2px">'+sk2Name+'</div></div>';
    var mnt=ps.mount?MOUNTS[ps.mount]:null;
    h+='<div class="pd-active-slot'+(mnt?' pd-active-filled':'')+'" onclick="window._mountKey&&window._mountKey()">'+'<div class="pd-label2">Mount</div><div class="pd-icon2">'+(mnt?mnt.icon:'🐎')+'</div><div style="font-size:9px;color:'+(mnt?'#aaddff':'#446')+';margin-top:2px">'+(mnt?mnt.n:'none')+'</div></div>';
    var fam=ps.familiar?FAMILIARS[ps.familiar]:null;
    h+='<div class="pd-active-slot'+(fam?' pd-active-filled':'')+'" onclick="showQuickPick(\'familiar\')">'+'<div class="pd-label2">Familiar</div><div class="pd-icon2">'+(fam?fam.icon:'🐾')+'</div><div style="font-size:9px;color:'+(fam?'#aaddff':'#446')+';margin-top:2px">'+(fam?fam.n:'none')+'</div></div>';
    var potIdx=inv.findIndex(function(id){return ITEMS[id]&&ITEMS[id].slot==='use';});
    var pot=potIdx>=0?ITEMS[inv[potIdx]]:null;
    h+='<div class="pd-active-slot'+(pot?' pd-active-filled':'')+'" onclick="showQuickPick(\'potion\')">'+'<div class="pd-label2">Potion (P)</div><div class="pd-icon2">'+(pot?pot.icon:'🧪')+'</div><div style="font-size:9px;color:'+(pot?'#44eeff':'#446')+';margin-top:2px">'+(pot?pot.name:'none')+'</div></div>';
    var foodIdx=inv.findIndex(function(id){return ITEMS[id]&&ITEMS[id].slot==='food';});
    var fd2=foodIdx>=0?ITEMS[inv[foodIdx]]:null;
    h+='<div class="pd-active-slot'+(fd2?' pd-active-filled':'')+'" onclick="showQuickPick(\'food\')">'+'<div class="pd-label2">Food (O)</div><div class="pd-icon2">'+(fd2?fd2.icon:'🍞')+'</div><div style="font-size:9px;color:'+(fd2?'#44eeff':'#446')+';margin-top:2px">'+(fd2?fd2.name:'none')+'</div></div>';
    h+='</div></div>'; // /pd-active-row /pd-body-col
    // Rings column
    h+='<div class="pd-ring-col"><div class="pd-ring-col-title">💍 Rings</div>';
    for(var ri=1;ri<=10;ri++){
      var rk='ring'+ri,rid=eq[rk],ritem=rid?ITEMS[rid]:null;
      var rc="window._openSlotPicker2('"+rk+"')" ;
      if(ritem){
        var rst='';if(ritem.atk)rst='+'+ritem.atk+' ATK';if(ritem.def)rst+=(rst?' ':'')+('+ '+ritem.def+' DEF');
        h+='<div class="pd-ring-slot pd-ring-filled" onclick="'+rc+'"><span class="pr-icon">'+ZIcon.of(ritem,1.5)+'</span><span class="pr-name">'+(ritem.name)+'</span>'+(rst?'<span class="pr-stat">'+rst+'</span>':'')+ '</div>';
      }else{ h+='<div class="pd-ring-slot" onclick="'+rc+'"><span class="pr-icon" style="opacity:.28">💍</span><span class="pr-name" style="color:#445">Ring '+ri+'</span></div>';
      }
    }
    h+='<div style="margin-top:8px;font-size:9px;color:#446;text-align:center">2 rings per Tower reward</div>';
    h+='</div></div>'; // /pd-ring-col /pd-body-wrap
  }else if(activeTab==='weapons'){
    function wRow(id){var it=ITEMS[id];if(!it)return'';var i=inv.indexOf(id);var st=it.atk?'+'+it.atk+' ATK':'';if(it.elementDmg)st+=' +'+it.elementDmg+' '+it.element;if(it.spellMult)st+=' ×'+it.spellMult+' spell';return'<div class="item-row"><span class="ir-icon">'+ZIcon.of(it,1.5)+'</span><span class="ir-name">'+it.name+'</span><span class="ir-stat">'+st+'</span><button class="ir-equip" onclick="window._equipItem('+i+',\''+it.slot+'\')">Equip</button></div>';}
    var ml=inv.filter(function(id){return ITEMS[id]&&ITEMS[id].slot==='lHand';}),rl=inv.filter(function(id){return ITEMS[id]&&ITEMS[id].slot==='rHand';}),mgw=inv.filter(function(id){return ITEMS[id]&&ITEMS[id].slot==='mWeapon';});
    h+='<div class="wep-section-title">⚔ Melee Weapons</div>';
    h+=ml.length?'<div class="item-list">'+ml.map(wRow).join('')+'</div>':'<p style="color:#445;font-size:11px;padding:6px">None in inventory</p>';
    h+='<div class="wep-section-title">🏹 Ranged Weapons</div>';
    h+=rl.length?'<div class="item-list">'+rl.map(wRow).join('')+'</div>':'<p style="color:#445;font-size:11px;padding:6px">None in inventory</p>';
    h+='<div class="wep-section-title">🔮 Magic Weapons (Staff/Wand)</div>';
    h+=mgw.length?'<div class="item-list">'+mgw.map(wRow).join('')+'</div>':'<p style="color:#445;font-size:11px;padding:6px">None in inventory</p>';
  }else if(activeTab==='armor'){
    var ASEC=[{slot:'body',lbl:'Body Armor'},{slot:'shield',lbl:'Shields'},{slot:'head',lbl:'Helmets'},{slot:'gauntlets',lbl:'Gauntlets'},{slot:'pants',lbl:'Pants'},{slot:'feet',lbl:'Boots'},{slot:'back',lbl:'Cloaks'}];
    var any=false;
    ASEC.forEach(function(s){var it2=inv.filter(function(id){return ITEMS[id]&&ITEMS[id].slot===s.slot;});if(!it2.length)return;any=true;h+='<div class="wep-section-title">'+s.lbl+'</div><div class="item-list">';it2.forEach(function(id){var it=ITEMS[id];if(!it)return;var i=inv.indexOf(id);var st=it.def?'+'+it.def+' DEF':'';if(it.spdBonus)st+=' +'+(it.spdBonus*100|0)+'% Spd';if(it.atk)st+=' +'+it.atk+' ATK';if(it.cdReduce)st+=' -'+(it.cdReduce*100|0)+'%CD';if(it.manaRegen)st+=' +'+it.manaRegen+'mp/s';if(it.maxMana)st+=' +'+it.maxMana+'MP';h+='<div class="item-row"><span class="ir-icon">'+ZIcon.of(it,1.5)+'</span><span class="ir-name">'+it.name+'</span><span class="ir-stat">'+st+'</span><button class="ir-equip" onclick="window._equipItem('+i+',\''+s.slot+'\')">Equip</button></div>';});h+='</div>';});
    if(!any)h='<p style="color:#445;font-size:12px;padding:12px">No armor in inventory</p>';
  }else if(activeTab==='accessories'){
    function accRow(id,slotKey){var it=ITEMS[id];if(!it)return'';var i=inv.indexOf(id);var st='';if(it.atk)st='+'+it.atk+' ATK';if(it.def)st+=(st?' ':'')+'+'+it.def+' DEF';if(it.spdBonus)st+=(st?' ':'')+'+'+((it.spdBonus*100)|0)+'% Spd';if(it.cdReduce)st+=(st?' ':'')+'-'+((it.cdReduce*100)|0)+'%CD';if(it.manaRegen)st+=(st?' ':'')+'+'+it.manaRegen+'mp/s';if(it.maxMana)st+=(st?' ':'')+'+'+it.maxMana+'MP';return'<div class="item-row"><span class="ir-icon">'+ZIcon.of(it,1.5)+'</span><span class="ir-name">'+it.name+'</span><span class="ir-stat">'+st+'</span><button class="ir-equip" onclick="window._equipItem('+i+',\''+slotKey+'\')">Equip</button></div>';}
    var rings=inv.filter(function(id){return ITEMS[id]&&ITEMS[id].slot==='ring';}),amults=inv.filter(function(id){return ITEMS[id]&&ITEMS[id].slot==='neck';}),spells=inv.filter(function(id){return ITEMS[id]&&ITEMS[id].slot==='spell';});
    h+='<div class="wep-section-title">💍 Rings</div>';h+=rings.length?'<div class="item-list">'+rings.map(function(id){return accRow(id,'ring');}).join('')+'</div>':'<p style="color:#445;font-size:11px;padding:6px">No rings in inventory</p>';
    h+='<div class="wep-section-title">🧿 Amulets</div>';h+=amults.length?'<div class="item-list">'+amults.map(function(id){return accRow(id,'neck');}).join('')+'</div>':'<p style="color:#445;font-size:11px;padding:6px">No amulets in inventory</p>';
    h+='<div class="wep-section-title">💫 Spells</div>';h+=spells.length?'<div class="item-list">'+spells.map(function(id){return accRow(id,'spell');}).join('')+'</div>':'<p style="color:#445;font-size:11px;padding:6px">No spells in inventory</p>';
  }else if(activeTab==='ammo'){
    h+='<div class="wep-section-title">🏹 Arrows &amp; 🪃 Darts</div>';
    h+='<div class="item-list">';
    var ammoObj=ps.ammo||{};
    var ammoIds=['arrow_normal','arrow_cold','arrow_fire','arrow_thorn','arrow_shock','arrow_heat','dart_normal','dart_cold','dart_fire','dart_thorn','dart_shock','dart_heat'];
    var anyAmmo=false;
    ammoIds.forEach(function(aid){
      var it=ITEMS[aid];if(!it)return;
      var qty=ammoObj[aid]||0;
      anyAmmo=true;
      h+='<div class="item-row"><span class="ir-icon">'+ZIcon.of(it,1.5)+'</span>'
        +'<span class="ir-name">'+it.name+'</span>'
        +'<span class="ir-stat" style="color:'+(qty>0?'#88ccff':'#445')+'">× '+qty+'</span>'
        +'<span class="ir-stat" style="color:#445;font-size:9px">'+it.desc+'</span>'
        +'</div>';
    });
    if(!anyAmmo)h+='<p style="color:#445;font-size:11px;padding:8px">No ammo items defined yet.</p>';
    h+='</div>';
    h+='<p style="font-size:10px;color:#556;margin-top:8px">Arrows require a bow. Darts require a crossbow. Buy ammo at the Armory.</p>';
  }else if(activeTab==='food'){
    var fd=inv.filter(function(id){return ITEMS[id]&&ITEMS[id].slot==='food';});
    h=fd.length?'<div class="item-list">'+fd.map(function(id){var it=ITEMS[id];return'<div class="item-row"><span class="ir-icon">'+ZIcon.of(it,1.5)+'</span><span class="ir-name">'+it.name+'</span><span class="ir-stat">Restores '+it.heal+' HP</span><button class="ir-equip" style="color:#44eeff" onclick="window._useItem('+inv.indexOf(id)+')">Eat</button></div>';}).join('')+'</div>':'<p style="color:#445;font-size:12px;padding:12px">No food in inventory</p>';
  }else if(activeTab==='gems'){
    var gm=inv.filter(function(id){return ITEMS[id]&&ITEMS[id].slot==='gem';});
    h=gm.length?'<div class="item-list">'+gm.map(function(id){var it=ITEMS[id];return'<div class="item-row"><span class="ir-icon">'+ZIcon.of(it,1.5)+'</span><span class="ir-name">'+it.name+'</span><span class="ir-stat">'+it.desc+'</span></div>';}).join('')+'</div>':'<p style="color:#445;font-size:12px;padding:12px">No gems in inventory<br><small style="color:#334">Tip: use gems at the Blacksmith to craft elemental weapons. Sell them at the Jeweler or Merchant.</small></p>';
  }else if(activeTab==='potions'){
    var pt=inv.filter(function(id){return ITEMS[id]&&ITEMS[id].slot==='use';});
    h=pt.length?'<div class="item-list">'+pt.map(function(id){var it=ITEMS[id];return'<div class="item-row"><span class="ir-icon">'+ZIcon.of(it,1.5)+'</span><span class="ir-name">'+it.name+'</span><span class="ir-stat">Heals '+it.heal+' HP</span><button class="ir-equip" style="color:#44eeff" onclick="window._useItem('+inv.indexOf(id)+')">Use (P)</button></div>';}).join('')+'</div>':'<p style="color:#445;font-size:12px;padding:12px">No potions in inventory</p>';
  }else if(activeTab==='artifacts'){
    h='<div style="padding:20px;text-align:center;color:#557"><div style="font-size:28px;margin-bottom:10px">✨</div><div style="font-size:13px">Artifacts coming soon…</div><div style="font-size:10px;color:#334;margin-top:6px">Powerful passive items unlocked via special quests.</div></div>';
  }else if(activeTab==='skills'){
    var skItems=inv.filter(function(id){return ITEMS[id]&&ITEMS[id].slot==='special';});
    var curSk=eq.special?ITEMS[eq.special]:null;
    if(curSk){
      h+='<div style="background:rgba(0,200,80,.08);border:1px solid rgba(0,200,80,.3);border-radius:8px;padding:10px 12px;margin-bottom:10px;display:flex;align-items:center;gap:10px">';
      h+='<span style="font-size:22px">'+ZIcon.of(curSk,1.5)+'</span>';
      h+='<div style="flex:1"><div style="font-size:12px;font-weight:700;color:#aee">'+curSk.name+' <span style="font-size:9px;color:#556">(press Z to activate)</span></div>';
      h+='<div style="font-size:10px;color:#446;margin-top:2px">'+(curSk.desc||'')+"</div></div>";
      h+='<button class="ir-equip" style="background:rgba(200,80,80,.15);border-color:rgba(200,80,80,.4);color:#ff8888" onclick="window._unequipSlot(\x27special\x27)">Remove</button></div>';
    }
    if(!skItems.length&&!curSk){
      h+='<p style="color:#445;font-size:12px;padding:12px">No skills yet. Each quadrant has three castle islands (reached from their own harbors) — free the master held in each castle and they will teach you a skill.</p>';
    }else{
      h+='<div class="item-list">';
      skItems.forEach(function(id){
        var it=ITEMS[id];if(!it)return;var idx=inv.indexOf(id);var isEq=eq.special===id;
        h+='<div class="item-row" style="'+(isEq?'border-color:rgba(100,200,100,.4);background:rgba(0,200,80,.06)':'')+'"><span class="ir-icon">'+ZIcon.of(it,1.5)+'</span><div style="flex:1"><div class="ir-name">'+it.name+(isEq?' <span style="color:#44ffaa;font-size:9px">(active)</span>':'')+"</div><div class='ir-stat' style='text-align:left;margin-top:2px'>"+(it.desc||'')+"</div></div>"+(isEq?"":"<button class='ir-equip' onclick='window._equipItem("+idx+",'special')'>Equip</button>")+"</div>";
      });
      h+='</div>';
    }
    // the twelve masters (castle islands): learned or still to find
    if(typeof CASTLE_ISLANDS!=='undefined'){ var learned=ps.skillsLearned||[];
      h+='<div style="margin-top:14px;font-size:12px;font-weight:600;color:#ffe9a8">🎓 The twelve masters <span style="font-size:9px;color:#667;font-weight:400">— '+learned.length+'/12 skills learned</span></div><div class="sk-masters">';
      Object.keys(CASTLE_ISLANDS).forEach(function(k){ var C=CASTLE_ISLANDS[k], it=ITEMS[C.skill], T=CHAR_BY_ID[C.teacher], got=learned.indexOf(C.skill)>=0;
        h+='<div class="sk-m'+(got?' got':'')+'"><span>'+(it?it.icon:'?')+'</span><b>'+(it?it.name:C.skill)+'</b><i>'+(got?'Learned from '+(T?T.name:'a master'):'Held in '+(TOWER_STYLES_BY_ID[C.castle]||{name:C.name}).name+' · '+WM_REGION_NAMES[C.sec])+'</i></div>'; });
      h+='</div>'; }
  }
  // ── Familiars footer (always shown at bottom of inventory) ───────────
  var ownedFams=ps.ownedFamiliars||[];
  if(ownedFams.length){
    h+='<div style="margin-top:18px;padding-top:12px;border-top:1px solid rgba(255,255,255,.08)">';
    h+='<div style="font-size:12px;font-weight:600;color:#aaccff;margin-bottom:8px">🐾 Familiars <span style="font-size:9px;color:#667;font-weight:400">— click for details · N to equip</span></div>';
    ownedFams.forEach(function(fid){ h+=_familiarCardHTML(fid, ps, "showFamiliarInfo('"+fid+"')"); });
    h+='</div>';
  }
  ct.innerHTML=h;
}

function switchInvTab(tab){
  window._invTab=tab;
  var ws=game&&game.scene?game.scene.getScene('World'):null;
  if(ws&&ws.playerState)updateInventoryModal(ws.playerState);
}
window._switchInvTab=switchInvTab;


function clickEquipSlot(slot){
  document.getElementById('slot-picker-modal').style.display='flex';
  window.selectedSlot=slot;
  var ps=getWorldScene().playerState,items=ITEMS,grid=document.getElementById('slot-picker-grid');
  grid.innerHTML='';
  for(var k in items){
    var it=items[k];
    if(it.slot===slot&&ps.inventory.indexOf(k)>=0){
      var btn=document.createElement('button');
      btn.className='abtn';
      btn.style.padding='10px';
      btn.textContent=it.icon+' '+it.name;
      btn.onclick=function(){equipItem(k,slot);};
      grid.appendChild(btn);
    }
  }
}

function equipItem(item,slot){
  var ps=getWorldScene().playerState;
  ps.equip[slot]=item;
  document.getElementById('slot-picker-modal').style.display='none';
  updateInventoryModal();
}


function calcStatsFromState(ps){
  var eq=ps.equip||{};
  function ia(k){return eq[k]&&ITEMS[eq[k]]?ITEMS[eq[k]]:null;}
  var allSlots=['lHand','rHand','mWeapon','body','shield','head','feet','pants','gauntlets','neck','back','spell'];
  for(var _i=1;_i<=10;_i++)allSlots.push('ring'+_i);
  // Melee ATK = base (which already includes level bumps) + sword (lHand) +
  // non-weapon-slot ATK bonuses. Bow (rHand), magic weapon (mWeapon) and
  // spell slots are EXCLUDED — they have their own combat formulas.
  var _atkExclude={rHand:1,mWeapon:1,spell:1};
  var atk=(ps.atk||3)+allSlots.reduce(function(s,k){return s+(_atkExclude[k]?0:(ia(k)?ia(k).atk||0:0));},0);
  var dSlots=['body','shield','head','feet','pants','gauntlets','neck','back'];
  for(var _i=1;_i<=10;_i++)dSlots.push('ring'+_i);
  var def=(ps.def||0)+dSlots.reduce(function(s,k){return s+(ia(k)?ia(k).def||0:0);},0);
  var spd=allSlots.reduce(function(s,k){return s+(ia(k)?ia(k).spdBonus||0:0);},0);
  return{atk:atk,def:def,spdBonus:spd};
}
window._equipItem=function(idx,slot){
  var ws=game.scene.getScene('World');if(!ws)return;
  var ps=ws.playerState;
  var id=ps.inventory[idx];if(!id)return;
  var eqSlot=slot;
  if(slot==='ring'){for(var _ri=1;_ri<=10;_ri++){if(!ps.equip['ring'+_ri]){eqSlot='ring'+_ri;break;}}}
  var old=ps.equip[eqSlot];
  ps.equip[eqSlot]=id;ps.inventory.splice(idx,1);
  if(old)ps.inventory.push(old);
  updateInventoryModal(ps);ws._emitUI();
};
window._unequipSlot=function(slot){
  var ws=game&&game.scene?game.scene.getScene('World'):null;if(!ws)return;
  var ps=ws.playerState;if(!ps)return;
  var id=ps.equip[slot];
  if(!id)return;
  ps.equip[slot]=null;
  ps.inventory.push(id);
  updateInventoryModal(ps);ws._emitUI();
};

// round 102: the ground a mount takes at full speed, in words (the map's legend and the Tome)
function _mountCrossWords(id){ var M=MOUNTS[id]; if(!M)return ''; var c=M.canCross; if(c==='all')return 'flies over everything'; if(c==='land_and_deep')return 'flies over all land (not the open sea)';
  if(!Array.isArray(c)||!c.length)return 'roads and grass, faster'; var W=[], has=function(t){ return c.indexOf(t)>=0; };
  if(has(T.DEEP_WATER)||has(T.SHALLOW_WATER))W.push('water'); if(has(T.REED)||has(T.MUD)||has(T.LILY))W.push('marsh'); if(has(T.SMALL_BOULDER)||has(T.LARGE_BOULDER))W.push('boulder fields');
  if(has(T.THIN_MAGMA))W.push('lava crust'); if(has(T.DEEP_MAGMA))W.push('deep lava'); if(has(T.REEF))W.push('the light coastal sea'); return W.length?W.join(', '):'roads and grass, faster'; }

// round 102 (Kris ✓ "A realm card on the map", with his note: "shouldn't come at the beginning of the game fully clarified. you should need to
// learn from a quest, NPC or finding one of each for this to initially populate. then OK to have for each section"): a line appears only once
// you have found one of its kind anywhere — cleared a treasure site, freed a spirit, freed a builder, won a key mount — then it shows for every
// open realm.
function _realmCard(ws){ try{ var ps=ws.playerState, wd=ws.wd, done=ps.lockedSites||[], ul=ps.unlockedSections||[1], S=typeof ZSPIRIT!=='undefined'?ZSPIRIT.shrines(ws):[], fr=ps.spiritsFreed||[];
    var tre=function(q){ var L=(wd.sites||[]).filter(function(s){ return s.section===q&&(s.type==='tower'||s.type==='dungeon')&&!s.boss&&!s.mage; }); return [L.filter(function(s){ return done.indexOf(s.id)>=0; }).length,L.length]; };
    var spi=function(q){ var L=S.filter(function(s){ return s.q===q; }); return [L.filter(function(s){ return fr.indexOf(s.id)>=0; }).length,L.length]; };
    var bld=function(q){ var B=(typeof WMAP_BORDERS!=='undefined'?WMAP_BORDERS:[]).find(function(b){ return b.from===q||b.sec===q; }); var gs=B?wd.gates.filter(function(g){ return g.border===B.id; }):[]; return gs.length?!!gs[0].open:null; };
    var KEY={1:'alligator',2:'boar',3:'lava_unicorn',4:'ash_salamander'}, own=ps.ownedMounts||[];
    var know={sites:[1,2,3,4].some(function(q){ return tre(q)[0]>0; }), spirits:fr.length>0, builder:(wd.gates||[]).some(function(g){ return g.open; }), mount:[1,2,3,4].some(function(q){ return own.indexOf(KEY[q])>=0; })};
    if(!know.sites&&!know.spirits&&!know.builder&&!know.mount)return '';
    var h='<h4>The realms</h4>'; ul.slice().sort().forEach(function(q){ var bits=[];
      if(know.sites){ var t=tre(q); bits.push('🗝 '+t[0]+' / '+t[1]+' treasure sites'); }
      if(know.spirits){ var p=spi(q); bits.push('✦ '+p[0]+' / '+p[1]+' spirits'); }
      if(know.mount)bits.push(MOUNTS[KEY[q]]?(own.indexOf(KEY[q])>=0?MOUNTS[KEY[q]].icon+' mount won':'mount: not yet'):'');
      h+='<div class="wm-lg"><span><b>'+(WM_REGION_NAMES[q]||('Realm '+q))+'</b> · '+bits.filter(Boolean).join(' · ')+'</span></div>'; });
    return h; }catch(e){ return ''; } }
