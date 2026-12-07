// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzn-sites169.js — round 169: the bigger floors for the other fifteen realm sites (Kris: "yes, update all of these and put into a single
// ║ lab for me to review"). Round 163 did the Gildenmark's five; this does Fernheim, Cragland and Cinderheim the same way (ZS163):
// ║  · every floor 1.32 × as wide and as tall (≈ 1.75 × the ground);
// ║  · the towers' halls cut to a building's outline (T, H or L wings, a gallery of pillars along them), a different outline floor by floor;
// ║  · the dungeons get mine galleries to side chambers, and a cliff terrace on every floor but the last.
// ║ The puzzles, keys and secret rooms of round 147 are laid on the bigger floors as before. Switch: ZS169.on (ZS163.on covers both).
// ═══════════════════════════════════════════════════════════════════════
var ZS169={ on:true, K:1.32,
  TOWERS:{frost_cathedral:['H','T','L','H'], moonglass:['T','L','H','T'], observatory:['L','H','T','L'], sky_cloister:['T','H','L','T'], rivendell:['H','L','T','H'],
          dawn_sanctum:['T','H','T','L'], reflecting_hall:['L','T','H','L']},
  DUNGEONS:{lake_ring:3, crystal_grotto:2, root_hollow:2, bone_pit:3, pillared_hall:2, lava_archipelago:3, boulder_field:2, spiral_chasm:2},
  apply:function(){ if(!ZS169.on||typeof ZSP==='undefined'||!ZSP.T||typeof ZS163==='undefined'||!ZS163.on)return; var T=ZSP.T, done=[];
    var grow=function(id,extra){ var D=T[id]; if(!D||D._r169||D._r163||!D.s)return; var s0=D.s(); if(!s0||!(s0[0]>0)||!(s0[1]>0))return;
      var S=[Math.round(s0[0]*ZS169.K),Math.round(s0[1]*ZS169.K)], g0=D.gen; D.s=function(){ return S.slice(); }; D._r169=1;
      D.arena=D.arena?[Math.round(D.arena[0]*1.15),Math.round(D.arena[1]*1.15)]:D.arena;
      D.gen=function(c,fi,nf){ g0.call(this,c,fi,nf); extra(c,fi,nf); ZS163.fixHints(c); c.hints.r163=1; c.hints.r169=1; }; done.push(id); };
    Object.keys(ZS169.TOWERS).forEach(function(id){ grow(id,function(c,fi){ ZS163.shape(c,ZS169.TOWERS[id][fi%4],fi); }); });
    Object.keys(ZS169.DUNGEONS).forEach(function(id){ grow(id,function(c,fi,nf){ ZS163.mines(c,ZS169.DUNGEONS[id]); if(fi<nf-1)ZS163.terrace(c); if(c.hints.rim)c.hints.rim(); }); });
    ZS169.done=done; }
};
ZS169.apply();
