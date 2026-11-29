// ═══════════════════════════════════════════════════════════════════════
// ║ 27zl-fit145.js — round 145c: Kris's ✓ on the fit-and-finish changes (the Lab's Fit & finish tab, doc 101).
// ║  1 ✓ Level caps 5 / 11 / 17 / 23 — the foes of Cragland and Cinderheim no longer stand 3–5 levels above you. Ragnarök keeps the old caps.
// ║  2 ? Potions (Kris: "stronger potions … needed for higher levels … a minimum of 15% health is OK, but not 30%"): a healing potion heals at
// ║    least 15 % of your health — the tiers still matter (a Superior heals far more than a Minor) — and the old flat Elixir at least 30 %.
// ║    The rest of his note (filling the gap until the stronger potions are reachable) is re-proposed in the Lab.
// ║  3 ✓ The spell's mana cost on the X slot, dimmed when you are short. (The pool already grows 3 a level since round 102.)
// ║  5 ✓ Per difficulty: Hearthside foes hit softer from Cragland on (0.65); Shieldbearer bosses 1.3× health (was 1.5) and foes hit 1.1×
// ║    from Cinderheim on (was 1.2); Ragnarök packs 1.35× (was 1.5).
// ║  6 ✓ The four forge-masters of Muspelheim: 35 % more health (their three phases already stand).
// ║  7 ✓ The gold ring tells you the matchup: a green ▲ over a foe your weapon hurts more, a red ▼ over one that shrugs it off; the first time
// ║    you lock onto a kind of foe your weapon does badly against, your familiar says what it fears (once per kind).
// ║  8 ✓ The perfect block (round 103: Shift within 0.2 s of the blow) now also gives back 5 mana.
// ║ Switch: ZF145.on.
// ═══════════════════════════════════════════════════════════════════════
var ZF145={ on:true, CAPS:[5,11,17,23], OLD:[5,10,15,20], POT_MIN:0.15, ELIX_MIN:0.30,
  ps:function(){ try{ return game.scene.getScene('World').playerState; }catch(e){ return null; } },
  cap:function(ps){ var m=Math.max.apply(null,(ps&&ps.unlockedSections)||[1]), i=Math.max(0,Math.min(3,m-1)), rag=typeof ZDiff!=='undefined'&&ZDiff.lv(ps)===3; return (rag||!ZF145.on?ZF145.OLD:ZF145.CAPS)[i]; },
  sec:function(){ try{ var ws=game.scene.getScene('World'); return ws&&ws.currentSection?ws.currentSection():0; }catch(e){ return 0; } } };
// 1 · the caps
(function(){ if(typeof WorldScene!=='undefined')WorldScene.prototype._levelCap=function(ps){ return ZF145.cap(ps); };
  if(typeof ZECO!=='undefined')ZECO.capOf=function(ps){ return ZF145.cap(ps); }; })();
// 2 · healing at least 15 % (potions) / 30 % (the old Elixir)
(function(){ if(typeof ZPOT!=='undefined'&&ZPOT.drink){ var d0=ZPOT.drink; ZPOT.drink=function(ps,item){ if(ZF145.on&&item&&item.pot&&item.pot.k==='heal'&&ps){ var lo=Math.round((ps.maxHp||0)*ZF145.POT_MIN); if((item.heal||0)<lo)item=Object.assign({},item,{heal:lo}); } return d0.call(this,ps,item); }; }
  if(typeof window!=='undefined'&&window._useItem){ var u0=window._useItem; window._useItem=function(idx){ var ps=ZF145.ps(), id=ps&&ps.inventory[idx], I=id&&ITEMS[id];
      if(!ZF145.on||!I||I.pot||!I.heal)return u0.apply(this,arguments);
      var keep=I.heal, lo=Math.round((ps.maxHp||0)*(id==='elixir'?ZF145.ELIX_MIN:ZF145.POT_MIN)); if(keep<lo)I.heal=lo; try{ return u0.apply(this,arguments); } finally{ I.heal=keep; } }; } })();
// 3 · the spell's cost on the X slot
(function(){ if(typeof document==='undefined')return; var st=document.createElement('style');
  st.textContent='#action-spell-slot{position:relative}#action-spell-slot .zf-cost{position:absolute;right:2px;top:1px;font:800 11px "Segoe UI",sans-serif;color:#9fd8ff;text-shadow:0 0 2px #000,1px 1px 0 #000,-1px -1px 0 #000;pointer-events:none}#action-spell-slot.zf-short .zf-cost{color:#ff8a8a}#action-spell-slot.zf-short .aib-ico{opacity:.45;filter:grayscale(.6)}';
  document.head.appendChild(st);
  setInterval(function(){ try{ var el=document.getElementById('action-spell-slot'); if(!el)return; var ps=ZF145.ps(), t=ps&&ps.equip&&ps.equip.spell&&ITEMS[ps.equip.spell], S=t&&t.spellId&&SPELL_DATA[t.spellId];
    var c=el.querySelector('.zf-cost'); if(!S||!ZF145.on){ if(c)c.remove(); el.classList.remove('zf-short'); return; } if(!c){ c=document.createElement('span'); c.className='zf-cost'; el.appendChild(c); }
    c.textContent=S.manaCost; el.title='Switch spell — this one costs '+S.manaCost+' mana'; el.classList.toggle('zf-short',(ps.mana||0)<S.manaCost); }catch(e){} },250); })();
// 5 · per difficulty
(function(){ if(typeof ZDIFF==='undefined'||typeof ZDiff==='undefined')return;
  if(ZDIFF[2]){ ZDIFF[2].bossHp=1.3; } if(ZDIFF[3]){ ZDIFF[3].count=1.35; }
  var f0=ZDiff.f; ZDiff.f=function(boss){ var F=f0.apply(this,arguments); if(!ZF145.on||boss)return F; var D=ZDiff.cur(), s=ZF145.sec();
    if(D.id==='hearthside'&&s>=3)F.a=Math.min(F.a,0.65); if(D.id==='shieldbearer'&&s>=4)F.a=Math.min(F.a,1.1); return F; }; })();
// 6 · the forge-masters
(function(){ if(typeof MDEFS==='undefined')return; ['forge_glodr','forge_eisa','forge_gjallr','forge_eimyrja'].forEach(function(k){ var M=MDEFS[k]; if(M&&M.hp&&!M._f145){ M.hp=Math.round(M.hp*1.35); M._f145=1; } }); })();
// 7 · the matchup on the ring, and the familiar's word
ZF145.seen={};
ZF145.tierOf=function(m){ try{ if(typeof ZEL==='undefined'||typeof ZHit==='undefined')return 0; var H=ZHit.hero('melee',{}); return ZEL.tier(H.els,ZEL.mon(m),ZEL.monBoss(m)); }catch(e){ return 0; } };
(function(){ if(typeof ZAIM129==='undefined')return; var d0=ZAIM129.draw; ZAIM129.draw=function(sc){ d0.apply(this,arguments); if(!ZF145.on)return; var g=ZAIM129.ring, m=ZAIM129.lock; if(!g||!m||m.dead)return;
    var t=ZF145.tierOf(m), r=((m.def&&m.def.r)||10)+8, x=m.x, y=m.y-r-16;
    if(t>0){ g.fillStyle(0x5ce07a,0.95); g.fillTriangle(x-6,y+4,x+6,y+4,x,y-6); if(t>=2){ g.fillTriangle(x-6,y-4,x+6,y-4,x,y-14); } }
    else if(t<0){ g.fillStyle(0xff6a5a,0.95); g.fillTriangle(x-6,y-6,x+6,y-6,x,y+4); }
    // the familiar's word, once per kind of foe your weapon does badly against
    var kind=(m.def&&(m.def.id||m.def.name))||m.type||'?'; if(t<0&&!ZF145.seen[kind]){ ZF145.seen[kind]=1; try{ var W=ZEL.weakTo(ZEL.mon(m)).map(function(e){ return ZEL.E[e]&&ZEL.E[e].n; }).filter(Boolean);
        if(W.length&&typeof ZSTAT!=='undefined'){ var ps=ZF145.ps(), fam=ps&&ps.familiar&&typeof FAMILIARS!=='undefined'&&FAMILIARS[ps.familiar]&&FAMILIARS[ps.familiar].name||'Your familiar', c=_heroCtx(sc);
          ZSTAT.say(sc,{x:c.x,y:c.y-6,def:{r:10}},fam+': it fears '+W.slice(0,2).join(' and ').toLowerCase()+'!','#bfe8ff'); } }catch(e){} } }; })();
// 8 · the perfect block gives back 5 mana
(function(){ if(typeof ZRHY==='undefined'||!ZRHY.parry)return; var p0=ZRHY.parry; ZRHY.parry=function(scene,raw){ var r=p0.apply(this,arguments); if(r===0&&ZF145.on){ var ps=ZF145.ps(); if(ps&&ps.maxMana)ps.mana=Math.min(ps.maxMana,(ps.mana||0)+5); } return r; }; })();
