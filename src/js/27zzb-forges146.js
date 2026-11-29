// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzb-forges146.js — round 146: THE FORGES RISE ONE PER REALM (Kris's picks: "One per realm", "In-game rising moment", "Glowing marker + path
// ║ pin").
// ║  · A realm's forge (its mini-volcano) rises from the sea the moment that realm's boss tower AND boss dungeon are both done — the Ember Forge
// ║    after the Gildenmark, the Cinder Forge after Fernheim, the Clinker Forge after Cragland, the Ash Forge after Cinderheim. Muspelheim still
// ║    wakes when all four realms are done. The key chain stays: each forge's master gives the key to the next.
// ║  · The rising, in the world itself: letterbox, the camera sweeps out to the sea, the ground shakes, the island and its causeway break the
// ║    surface with smoke and sparks, the forge stands; then back to you. Oswin and the journal then name it as the next step.
// ║  · A forge is fought at its own realm's strength (its foes at that realm's level; its master scaled like that realm's boss).
// ║  · The map: a risen forge glows (a pulsing lava ring) until its hearth is lit, and it is the gold "Next on your path" when it is yours to do.
// ║ Switch: ZFR146.on.
// ═══════════════════════════════════════════════════════════════════════
var ZFR146={ on:true, Q:{volcano_n:1,volcano_e:2,volcano_s:3,volcano_w:4}, K:[1,0.32,0.52,0.74,1],
  cq:function(ps){ return (ps&&ps.completedQuests)||[]; },
  risen:function(ps,id){ if(id==='volcano_main')return _finalQuestUnlocked(ps); var q=ZFR146.Q[id], C=ZFR146.cq(ps); if(!q)return false; if(!ZFR146.on)return _finalQuestUnlocked(ps); return C.indexOf('s'+q+'_tower')>=0&&C.indexOf('s'+q+'_dungeon')>=0; },
  ids:function(ps){ return _volcanoSiteDefs().filter(function(d){ return ZFR146.risen(ps,d.id); }).map(function(d){ return d.id; }); },
  any:function(ps){ return ZFR146.ids(ps).length>0; },
  lit:function(ps,id){ return (ps.forgesDone||[]).indexOf(id)>=0; },
  canEnter:function(ps,id){ var k=_forgeNeeds(id); return !k||(ps.inventory||[]).indexOf(k)>=0||ZFR146.lit(ps,VOLC_ORDER[VOLC_ORDER.indexOf(id)-1]); },
  // the next forge to do: risen, not lit, and its key in hand (or the first)
  next:function(ps){ for(var i=0;i<VOLC_ORDER.length;i++){ var id=VOLC_ORDER[i]; if(!ZFR146.risen(ps,id))return null; if(!ZFR146.lit(ps,id))return ZFR146.canEnter(ps,id)?id:null; } return null; },
  // ── the rising, in the world ──
  _q:[], _busy:false,
  rise:function(ws,id){ var d=_volcanoSiteDefs().find(function(v){ return v.id===id; }); if(!d)return; var cam=ws.cameras.main, ps=ws.playerState, x=(d.tx+1.5)*TILE, y=(d.ty+1.5)*TILE, name=VOLC_NAMES[id]||'A forge';
    ZFR146._busy=true; ws._zfrLock=true; if(typeof ZCINE!=='undefined')ZCINE.bars(true); cam.stopFollow(); cam.pan(x,y,1800,'Sine.easeInOut');
    ws.time.delayedCall(1900,function(){ cam.shake(1600,0.01); _spawnVolcanoVisuals(ws,[id]); var so=(ws.siteObjs||[]).find(function(o){ return o.s&&o.s.id===id; });
      if(so&&so.ico&&so.ico.setScale){ var s1=so.ico.scaleX||1, a1=so.ico.alpha; so.ico.setScale(s1*0.25).setAlpha(0); ws.tweens.add({targets:so.ico,scaleX:s1,scaleY:s1,alpha:a1===undefined?1:a1,duration:1500,ease:'Back.out'}); }
      for(var i=0;i<26;i++){ var p=ws.add.circle(x+(Math.random()-0.5)*90,y+(Math.random()-0.5)*40,2+Math.random()*4,i%3?0xff7030:0x8a8a8a,0.9).setDepth(9000).setBlendMode(i%3?Phaser.BlendModes.ADD:Phaser.BlendModes.NORMAL);
        ws.tweens.add({targets:p,y:p.y-80-Math.random()*120,x:p.x+(Math.random()-0.5)*60,alpha:0,scale:i%3?0.3:2.5,duration:1400+Math.random()*1200,delay:Math.random()*900,onComplete:function(){ this.targets[0].destroy(); }}); }
      cam.flash(500,255,150,80); showNotif('🌋 The sea boils off the '+(WM_REGION_NAMES[ZFR146.Q[id]]||'')+' coast — the '+name+' rises, its causeway glowing.','#ff8844');
      ws.time.delayedCall(2800,function(){ cam.pan(ws.player.x,ws.player.y,1200,'Sine.easeInOut'); ws.time.delayedCall(1250,function(){ cam.startFollow(ws.player.cont,true,.1,.1); if(typeof ZCINE!=='undefined')ZCINE.bars(false); ws._zfrLock=false; ZFR146._busy=false;
          if(typeof Tome!=='undefined')try{ Tome.see('place',id); }catch(e){} if(typeof ZSAVE!=='undefined')try{ ZSAVE.auto('a forge rises'); }catch(e){}
          if(typeof ZLES!=='undefined'&&ZLES.teach)try{ ZLES.teach('forges',true); }catch(e){} }); }); }); },
  calm:function(ws){ try{ if(!ws.sys.isActive()||ws._zfrLock)return false; if(typeof _anyModalOpen==='function'&&_anyModalOpen())return false; if(typeof ZDLG!=='undefined'&&ZDLG.open)return false; return true; }catch(e){ return false; } },
  tick:function(){ try{ if(typeof game==='undefined'||!game.scene)return; var ws=game.scene.getScene('World'); if(!ws||!ws.wd||!ws.playerState||!ws.siteObjs)return; var ps=ws.playerState, wd=ws.wd, have=wd._volcIds||(wd._volcIds={});
      ZFR146.ids(ps).forEach(function(id){ if(have[id])return; var seen=(ps._forgeSeen||(ps._forgeSeen={}))[id]||ZFR146.lit(ps,id);
        if(seen||ps._forgesNoted&&!ZFR146.on){ have[id]=1; _spawnVolcanoVisuals(ws,[id]); return; }       /* risen before (a load): just there */
        if(ZFR146._busy||!ZFR146.calm(ws))return; have[id]=1; ps._forgeSeen[id]=1; ZFR146.rise(ws,id); });
      if(_finalQuestUnlocked(ps)){ wd._volcSpawned=true; ps._forgesNoted=true; } }catch(e){ console.warn('forges146',e); } } };
// the old all-at-once watcher gives way to this one
if(typeof ZFORGEW!=='undefined')ZFORGEW.tick=function(){ ZFR146.tick(); };
// the forge's master at its realm's strength (its foes are spawned at the realm's level in 16b)
setTimeout(function(){ if(typeof DungeonScene==='undefined'||typeof ZFORGE==='undefined')return; var P=DungeonScene.prototype, s0=P._spawnMonsters;
  P._spawnMonsters=function(){ var r=s0.apply(this,arguments); try{ var F=ZFR146.on&&ZFORGE.of(this), k=F?ZFR146.K[F.q]:1; if(F&&k<1)(this.monsters||[]).forEach(function(m){ if(m._fr146||!m.isBoss)return; m._fr146=1;
        m.maxHp=Math.max(1,Math.round(m.maxHp*k)); m.hp=m.maxHp; if(m._hp!==undefined)m._hp=m.maxHp; if(m.monAtk)m.monAtk=Math.max(1,Math.round(m.monAtk*(0.15+0.85*k))); if(m.def&&m.def.atk){ m.def=Object.assign({},m.def,{atk:Math.max(1,Math.round(m.def.atk*(0.15+0.85*k))),hp:m.maxHp}); } }); }catch(e){ console.warn('forge146 scale',e); } return r; }; },0);
// the map: a risen forge glows until lit
(function(){ if(typeof _wmDrawView!=='function')return; var d0=_wmDrawView; _wmDrawView=function(ctx,cw,ch,ws,v,o){ var r=d0.apply(this,arguments); try{ if(!ZFR146.on||!ws||!ws.playerState)return r; var ps=ws.playerState, sc=cw/v.w, t=Date.now()/1000, nx=ZFR146.next(ps);
      ZFR146.ids(ps).forEach(function(id){ if(id==='volcano_main'||ZFR146.lit(ps,id))return; var d=_volcanoSiteDefs().find(function(q){ return q.id===id; }); if(!d)return; var x=(d.tx+1.5-v.x)*sc, y=(d.ty+1.5-v.y)*sc; if(x<-30||y<-30||x>cw+30||y>ch+30)return;
        var R=Math.max(7,sc*5)*(1+0.18*Math.sin(t*3)); ctx.save(); var g=ctx.createRadialGradient(x,y,R*0.2,x,y,R*1.6); g.addColorStop(0,'rgba(255,140,50,.55)'); g.addColorStop(1,'rgba(255,60,20,0)'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,R*1.6,0,Math.PI*2); ctx.fill();
        ctx.strokeStyle=id===nx?'#fff35a':'#ff8040'; ctx.lineWidth=id===nx?3:2; ctx.beginPath(); ctx.arc(x,y,R,0,Math.PI*2); ctx.stroke(); ctx.restore(); }); }catch(e){} return r; }; })();
// "Next on your path": a forge that is yours to do comes right after its realm's two bosses
if(typeof ZQMAP!=='undefined'&&ZQMAP.next){ var _qn146=ZQMAP.next; ZQMAP.next=function(ws){ ws=ws||ZQMAP.ws(); try{ if(ZFR146.on&&ws&&ws.playerState){ var ps=ws.playerState, id=ZFR146.next(ps); if(id&&id!=='volcano_main'){ var q=ZFR146.Q[id], S=(ws.wd.sites||[]).find(function(s){ return s.id===id; });
        var N=_qn146.apply(this,arguments), later=N&&/Clear the treasure sites|Free the master builder|Defeat the boss/.test(N.t)&&N.S&&N.S.section>q+1;
        if(!N||/forges/.test(N.t)||N.S&&N.S.section&&N.S.section>q||later)return {t:'The '+VOLC_NAMES[id]+' has risen off the '+WM_REGION_NAMES[q]+' coast — cross its causeway and beat its forge-master'+(ZFR146.canEnter(ps,id)&&_forgeNeeds(id)?' (your key opens it)':''),S:S}; return N; } } }catch(e){} return _qn146.apply(this,arguments); }; }
setInterval(function(){ try{ ZFR146.tick(); }catch(e){} },1000);
if(typeof Tome!=='undefined'&&Tome.entry){ var _f146te=Tome.entry; Tome.entry=function(cat,id){ var E=_f146te.apply(this,arguments); try{ if(E&&E.lines&&cat==='place'&&ZFR146.on&&ZFR146.Q[id])E.lines.push(['Rises','When the '+WM_REGION_NAMES[ZFR146.Q[id]]+'\'s boss tower and dungeon are both done. Fought at that realm\'s strength.']); }catch(e){} return E; }; }
// nothing talks over the rising: a talk that comes up meanwhile waits until the camera is back
(function(){ var lk=function(){ try{ var ws=game.scene.getScene('World'); return !!(ws&&ws._zfrLock); }catch(e){ return false; } }, wait=function(o,k){ if(!o||!o[k])return; var f=o[k]; o[k]=function(){ var a=arguments, self=this; if(lk()){ setTimeout(function(){ o[k].apply(self,a); },800); return; } return f.apply(this,a); }; };
  setTimeout(function(){ if(typeof FairyTalk!=='undefined')wait(FairyTalk,'show'); if(typeof ZSPIRIT!=='undefined')wait(ZSPIRIT,'talk'); if(typeof ZDLG!=='undefined')wait(ZDLG,'say'); },0); })();
