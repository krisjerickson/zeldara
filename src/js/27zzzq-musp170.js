// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzq-musp170.js — round 170b: NO LEAVING MUSPELHEIM WITHOUT THE LODESTAR (Kris: "when you beat sutharn, you should not be able to leave until
// ║ you create the lodestar, as you can just leave without making it and then muspelheim doesn't collapse and you can't continue on to the rest of
// ║ the game").
// ║  · Once Surtharn falls (ps.surtBeat), the mountain holds you: no way out — the stairs, the Leave button, Esc, a waystone — until the Lodestar is
// ║    made at the great hearth, which starts the collapse and the escape as before. (A fall still takes you out: nothing traps a fallen hero.)
// ║  · So that can never strand you (Kris: "you also shouldn't be able to go into muspelheim until you have the heartglasses, and it should tell you
// ║    how to get these … propose to have an NPC"): the GATE stays shut until you carry the four forge keys, the four Heartglasses and the Sovereign
// ║    staff. Hjalti, a villager's spirit Surtharn chained to his gate, tells you why and gives the checklist — realm by realm, what you have and
// ║    where each missing piece comes from (the shards and Sólveig's lattice, Mira's tray from the isle trader's metal and the soul gem, the forge's
// ║    hearth; the staff from the sixteen masters or the apothecary). The card stays in the Help list (?). The stair to the throne is sealed the
// ║    same way, for any road in that skips the gate.
// ║  · A save already stranded (Surtharn beaten, no Lodestar, the mountain standing): the gate now takes you straight to the throne cavern, quiet,
// ║    the great hearth burning — make the Lodestar there and the mountain falls.
// ║  · The four FORGES the same way (Kris: "you shouldn't be able to exit the mini volcanos until you get the heartglasses, and you shouldn't be
// ║    able to enter until you have the ingredients for it, and it should hint on how to get them"): a forge's door opens only with its realm's
// ║    Soulglass lattice and hearth tray in your pack (or its Heartglass already made); the door's card says what is missing and where it comes
// ║    from. Once the forge-master falls there is no way out until the Heartglass is made at its hearth (a fall still takes you out).
// ║ Switch: ZM170.on (ZM170.forges for the forges).
// ═══════════════════════════════════════════════════════════════════════
var ZM170={ on:true, forges:true, resume:false, WARDEN:'Hjalti, chained at the gate', RN:['','Gildenmark','Fernheim','Cragland','Cinderheim'], ICO:['','🌿','💧','⛰','🔥'],
  // what the gate still wants, realm by realm, and where each piece comes from
  list:function(ps){ var inv=(ps&&ps.inventory)||[], c=function(id){ return inv.filter(function(i){ return i===id; }).length; }, L=[], miss=0, M=typeof ZMIRA!=='undefined'?ZMIRA:null;
    var keys=['n','e','s','w'].filter(function(k){ return inv.indexOf('volcano_key_'+k)>=0; }).length; L.push((keys>=4?'✓':'✗')+' The four forge keys ('+keys+' / 4) — each forge-master gives you its key when you beat them, and each key opens the next forge.'); if(keys<4)miss++;
    for(var q=1;q<=4;q++){ var hg=c('heartglass_'+q)>0; if(hg){ L.push('✓ '+ZM170.ICO[q]+' The '+ZM170.RN[q]+' Heartglass'); continue; } miss++;
      var lat=c('soulglass_lattice_'+q)>0, sh=c('soulglass_'+q), hv=function(id){ return M&&M.has?!!M.has(ps,id):c(id)>0; }, tray=M?hv(M.TRAY(q)):c('hearth_tray_'+q)>0, met=M&&hv(M.METAL[q]), gem=M&&hv(M.GEM[q]), fn=M?M.FORGE[q]:'';
      var steps=[]; steps.push(lat?'lattice ✓':'the lattice — free '+ZM170.RN[q]+'\'s spirits at their bindstones for six shards ('+Math.min(sh,6)+' / 6), and Sólveig fuses them in the Glimmerhall');
      steps.push(tray?'hearth tray ✓':'the hearth tray — Mira makes it from '+(M&&ITEMS[M.METAL[q]]?ITEMS[M.METAL[q]].name:'the realm\'s metal')+(met?' ✓':(typeof ZMINE!=='undefined'&&ZMINE.on&&ZMINE.R[q]&&ZMINE.LIVE.indexOf(q)>=0?' (free the Bergmaster of '+ZMINE.R[q].fjord+' and smelt its ore at home)':' (the trader on '+ZM170.RN[q]+'\'s familiar isle)')      /* Dec 27 (R-291): the traders have not sold the metals since the fjord mines opened */)+' and the '+(M&&ITEMS[M.GEM[q]]?ITEMS[M.GEM[q]].name:'soul gem')+(gem?' ✓':' (the boss dungeon\'s great spirit)'));
      steps.push('then the '+fn+' Forge off '+ZM170.RN[q]+'\'s coast: lay the lattice in its tray at the forge\'s hearth');
      L.push('✗ '+ZM170.ICO[q]+' The '+ZM170.RN[q]+' Heartglass: '+steps.join('; ')+'.'); }
    var staff=inv.indexOf('sov_staff')>=0||!!(ps.equip&&ps.equip.mWeapon==='sov_staff'); if(!staff){ miss++; L.push('✗ The Sovereign staff — beat all sixteen mage-tower masters ('+((ps.mageDone||[]).length)+' / 16), or have the apothecary work an Arcane staff up into it (6,000 gold and gems).'); } else L.push('✓ The Sovereign staff');
    return {L:L,miss:miss}; },
  // a forge: what its hearth wants (realm q)
  forgeKit:function(ps,q){ var inv=(ps&&ps.inventory)||[]; return inv.indexOf('heartglass_'+q)>=0||(inv.indexOf('soulglass_lattice_'+q)>=0&&inv.indexOf('hearth_tray_'+q)>=0); },
  forgeDoor:function(ws,F){ var ps=ws.playerState, R=ZM170.list(ps), line=R.L.filter(function(l){ return l.indexOf(' The '+ZM170.RN[F.q]+' Heartglass')>=0; })[0]||'';
    var o={who:'The door of the '+F.name,icon:'🔥',title:'What the '+F.name+'\'s hearth needs',text:'The door is cold. It opens only for one carrying what its hearth will turn into the '+ZM170.RN[F.q]+' Heartglass — and once its forge-master falls, there is no leaving without making it.\n'+line.replace(/^✗ \S+ /,'').replace('; then the ','.\nThen the ').replace(/; the hearth tray/,'.\nThe hearth tray').replace(/^The [A-Za-z]+ Heartglass: the lattice/,'The lattice'),cls:'zc-hint zc-drill',ms:26000,now:true};
    showNotif('🔒 The '+F.name+'\'s door is cold — it wants the '+ZM170.RN[F.q]+' lattice and hearth tray.','#ff8844'); if(typeof ZCARD!=='undefined')ZCARD.show(o); if(typeof ZHELP!=='undefined'&&ZHELP.add)ZHELP.add(o); },
  gate:function(ws){ var ps=ws.playerState, R=ZM170.list(ps), first=!ps.m170gate; ps.m170gate=(ps.m170gate||0)+1;
    var lines=first?['Stop — no further. I am Hjalti. Surtharn chained me to his gate to turn back the brave and the foolish. You look like both.','Past this gate is his mountain, and at its heart the great hearth. Beat him without what the hearth wants and the mountain keeps you — no way out. So the gate stays shut to you until you carry all of it. Here is what you still lack.']
      :['Still not ready. Here is what the hearth wants — you lack '+R.miss+' of it.'];
    var o={who:ZM170.WARDEN,icon:'⛓',title:'What the great hearth needs',text:R.L.join('\n'),cls:'zc-hint zc-drill',ms:30000,now:true};
    var done=function(){ if(typeof ZCARD!=='undefined')ZCARD.show(o); if(typeof ZHELP!=='undefined'&&ZHELP.add)ZHELP.add(o); };
    if(typeof ZF170!=='undefined')ZF170.says(ZM170.WARDEN,lines,{icon:'⛓'},done); else { showNotif('⛓ '+lines.join(' '),'#ffb070'); done(); } },
  has:function(ps){ return !!ps&&((ps.inventory||[]).indexOf('lodestar')>=0||!!(ps.equip&&ps.equip.mWeapon==='lodestar')); },
  kit:function(ps){ var inv=(ps&&ps.inventory)||[]; return (inv.indexOf('sov_staff')>=0||!!(ps.equip&&ps.equip.mWeapon==='sov_staff'))&&[1,2,3,4].every(function(q){ return inv.indexOf('heartglass_'+q)>=0; }); },
  beat:function(ps){ return !!ps&&(!!ps.surtBeat||(ps.completedQuests||[]).indexOf('muspelheim')>=0); },
  // held: Surtharn beaten, no Lodestar yet, the mountain not falling or fallen
  held:function(ps){ return ZM170.on&&ZM170.beat(ps)&&!ZM170.has(ps)&&!ps.muspEsc&&!ps.muspSunk; },
  need:function(ps){ var inv=(ps&&ps.inventory)||[], staff=inv.indexOf('sov_staff')>=0||!!(ps.equip&&ps.equip.mWeapon==='sov_staff'), hg=[1,2,3,4].filter(function(q){ return inv.indexOf('heartglass_'+q)>=0; }).length;
    var a=[]; if(!staff)a.push('the Sovereign staff'); if(hg<4)a.push('the four Heartglasses ('+hg+' / 4)'); return a.join(' and '); }
};
setTimeout(function(){ if(typeof DungeonScene==='undefined'||typeof ZMUSP==='undefined')return; var D=DungeonScene.prototype;
  // Surtharn's fall is kept in the save (the hoard is claimed later, at the chest)
  var ob=D._onBossDefeated; D._onBossDefeated=function(mon){ var r=ob.apply(this,arguments); try{ if(ZM170.on&&this._musp&&this._bossDefeated){ var ps=this.worldScene.playerState; if(!ps.surtBeat){ ps.surtBeat=1; if(this.worldScene._save)this.worldScene._save(); }
      if(!ZM170.has(ps))setTimeout(function(){ showNotif('🌋 The mountain groans and the way out falls shut behind you — it will not let you go until the Lodestar is made at the great hearth.','#ff9050'); },2600); } }catch(e){} return r; };
  // no way out while the mountain holds you
  var ex=D._exitToWorld; D._exitToWorld=function(reward){ try{ var ps=this.worldScene&&this.worldScene.playerState;
      if(ZM170.forges&&this._forge&&ps&&this._bossDefeated&&!this._playerDead&&ps.hp>0&&!(typeof ZDeath!=='undefined'&&ZDeath.busy)&&typeof ZFORGE!=='undefined'){ var Fg=ZFORGE.of(this);
        if(Fg&&(ps.inventory||[]).indexOf('heartglass_'+Fg.q)<0&&ZM170.forgeKit(ps,Fg.q)){ if(!this._m170T||Date.now()-this._m170T>1500){ this._m170T=Date.now(); showNotif('🔥 The forge will not let you go — lay the lattice in its tray at the hearth and make the '+ZM170.RN[Fg.q]+' Heartglass.','#ffb070'); } return; } }
      if(this._musp&&ps&&ZM170.held(ps)&&!this._playerDead&&ps.hp>0&&!(typeof ZDeath!=='undefined'&&ZDeath.busy)){
        if(ZM170.kit(ps)){ if(!this._m170T||Date.now()-this._m170T>1500){ this._m170T=Date.now(); showNotif('🔥 The way out is sealed by fire. The great hearth waits — bring it the Sovereign staff and the four Heartglasses and make the Lodestar.','#ffb070'); } return; }
        showNotif('🔥 The great hearth needs '+ZM170.need(ps)+' — the mountain lets you go to find them. Come back through the gate: it will bring you straight to the hearth.','#ffb070'); } }catch(e){}
    return ex.apply(this,arguments); };
  // the stair down to the throne: behind fire until you carry the staff and the four Heartglasses
  var it=D._interact; D._interact=function(){ var self=this; try{ if(ZM170.on&&this._musp&&this.floor===ZMUSP.FLOORS-2){ var ps=this.worldScene.playerState, near=this.interactables.find(function(i){ return !i.opened&&Math.hypot(self.px-i.x,self.py-i.y)<TILE*1.8; });
        if(near&&near.type==='stairs_down'&&!this._muspGuard&&!ZM170.kit(ps)&&!ZM170.has(ps)){ showNotif('🔥 A wall of fire seals the stair to Surtharn\'s throne. Beyond it the great hearth wants '+ZM170.need(ps)+' — and once Surtharn falls, there is no leaving without the Lodestar. Come back with them.','#ffb070'); return; } } }catch(e){}
    return it.apply(this,arguments); };
  var upd=D._updateInteractPrompt; D._updateInteractPrompt=function(){ var r=upd.apply(this,arguments), self=this; try{ if(ZM170.on&&this._musp&&this.floor===ZMUSP.FLOORS-2&&this.interactPrompt&&this.interactPrompt.visible){ var ps=this.worldScene.playerState, near=this.interactables.find(function(i){ return !i.opened&&Math.hypot(self.px-i.x,self.py-i.y)<TILE*1.8; });
      if(near&&near.type==='stairs_down'&&!this._muspGuard&&!ZM170.kit(ps)&&!ZM170.has(ps))this.interactPrompt.setText('🔥 Sealed by fire — the hearth wants '+ZM170.need(ps)); } }catch(e){} return r; };
  // back through the gate to a quiet throne: Surtharn stays beaten, the hearth burns
  var cr0=D.create; D.create=function(){ var r=cr0.apply(this,arguments); if(this._m170resume)this._bossDefeated=true; return r; };      /* create() clears it after building */
  var i0=D.init; D.init=function(d){ var r=i0.apply(this,arguments); this._m170resume=!!(ZM170.resume&&d&&d.site&&d.site.musp); ZM170.resume=false; return r; };
  var sm=D._spawnMonster; D._spawnMonster=function(key,x,y,isBoss){ if(this._m170resume&&isBoss)return null; return sm.apply(this,arguments); };
  var bi=D._buildInteractables; D._buildInteractables=function(){ var r=bi.apply(this,arguments); try{ if(this._m170resume){ var self=this; this._bossDefeated=true; this._bossGroup=[];
      var bc=this.interactables.find(function(i){ return i.type==='boss_chest'; }); if(bc){ bc.locked=false; if((this.worldScene.playerState.completedQuests||[]).indexOf('muspelheim')>=0)bc.opened=true; }
      setTimeout(function(){ if(self.sys&&self.sys.displayList){ showNotif('🌋 Surtharn\'s throne is quiet. The great hearth still burns — bring it the Sovereign staff and the four Heartglasses.','#ffb070'); try{ if(self._portalOpen&&bc&&!bc.opened)self._portalOpen(); }catch(e){} } },1200); } }catch(e){ console.warn('musp170',e); } return r; };
  if(typeof WorldScene!=='undefined'){ var W=WorldScene.prototype, en0=W._enterSite; W._enterSite=function(site){ var ps=this.playerState;
      if(ZM170.on&&ZM170.forges&&site&&site.type==='volcano_mini'&&ps&&typeof ZFORGE!=='undefined'&&ZFORGE.F[site.id]&&!ZM170.forgeKit(ps,ZFORGE.F[site.id].q)){ ZM170.forgeDoor(this,ZFORGE.F[site.id]); return; }
      if(ZM170.on&&site&&site.type==='volcano_main'&&ps&&!ps.muspEsc&&!ps.muspSunk&&!ZM170.has(ps)&&!(typeof _hasAllVolcanoKeys==='function'&&_hasAllVolcanoKeys(ps)&&ZM170.kit(ps))){ ZM170.gate(this); return; }      /* the gate stays shut until you carry the four keys, the four Heartglasses and the staff */
      if(ZM170.on&&site&&site.type==='volcano_main'&&ps&&typeof _hasAllVolcanoKeys==='function'&&_hasAllVolcanoKeys(ps)){
        if(ZM170.held(ps)){ showNotif('🌋 The gate opens on a path of cooled stone, straight down to Surtharn\'s throne and the great hearth.','#ff9050'); ZM170.resume=true; ZMUSP.enter(this,ZMUSP.FLOORS-1); return; }
      }
      return en0.apply(this,arguments); }; }
},400);
