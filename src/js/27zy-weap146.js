// ═══════════════════════════════════════════════════════════════════════
// ║ 27zy-weap146.js — round 146: WEAPONS GROW SLOWER (doc 105 §4; Kris: "rebalance weapons, they get too strong too fast").
// ║  · Realm attack bands for the forged blades and axes: tier 1 7–8 (Gildenmark), tier 2 12–14 (Fernheim), tier 3 19–22 (Cragland), tier 4 29–32
// ║    (Cinderheim); the two-element blades 28–32; the Elemental Sovereign stays at the top (Muspelheim/Asgard, 32–45). Order inside a tier is kept.
// ║  · A weapon's element number now counts only against foes weak to that element (04j-hit, ZWEAP146.elWeakOnly).
// ║ Switch: ZWEAP146.bands.
// ═══════════════════════════════════════════════════════════════════════
if(typeof ZWEAP146!=='undefined'){ ZWEAP146.bands=true; ZWEAP146.T=[null,[7,8],[12,14],[19,22],[29,32]]; ZWEAP146.DUALB=[28,32]; }
(function(){ if(typeof ZWEAP146==='undefined'||!ZWEAP146.bands||typeof ZForge==='undefined'||!ZForge.LANES||typeof ITEMS==='undefined')return;
  var set=function(id,a){ var I=ITEMS[id]; if(!I||!I.atk)return; var old=I.atk; I.atk=a; I._atk0=old; if(I.desc)I.desc=I.desc.replace(/\+\d+ ATK/,'+'+a+' ATK'); };
  var fit=function(ids,band){ var L=ids.filter(function(k){ return ITEMS[k]&&ITEMS[k].atk; }); if(!L.length)return; var A=L.map(function(k){ return ITEMS[k].atk; }), lo=Math.min.apply(null,A), hi=Math.max.apply(null,A);
    L.forEach(function(k){ var u=hi>lo?(ITEMS[k].atk-lo)/(hi-lo):1; set(k,Math.round(band[0]+u*(band[1]-band[0]))); }); };
  for(var t=1;t<=4;t++)fit(ZForge.LANES.map(function(Ln){ return Ln.nodes[t]; }),ZWEAP146.T[t]);
  if(ZForge.DUAL)fit(ZForge.DUAL.filter(function(k){ return ITEMS[k]&&ITEMS[k].slot==='lHand'; }),ZWEAP146.DUALB); })();
