// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzx2-sites173.js — round 173: the bigger floors for the mage towers, the castles and the isles (Kris ✓ "OK to make these another 50%
// ║ larger", round 164; the twenty realm sites were done in rounds 163 and 169).
// ║  · Every floor of the sixteen mage towers, the twelve castles and the four familiar isles 1.32 × as wide and as tall (≈ 1.75 × the ground).
// ║  · The isles' caves get side galleries (round 163's mines), the castles a building outline per floor (T, H or L); the mage towers keep their
// ║    own round shapes, only bigger (their designs are drawn to the canvas they get).
// ║ Three layouts each, as for the twenty, come next for your picks. Switch: ZS173.on.
// ═══════════════════════════════════════════════════════════════════════
var ZS173={ on:true, K:1.32, CAP:104, SH:['T','H','L'],
  apply:function(){ if(!ZS173.on||typeof ZSP==='undefined'||!ZSP.T||typeof ZS163==='undefined')return; var T=ZSP.T, done=[];
    Object.keys(T).forEach(function(id){ var kind=/^mage_/.test(id)?'mage':/^castle_q/.test(id)?'castle':/^isle_\d$/.test(id)?'isle':null; if(!kind)return;
      var D=T[id]; if(!D||D._r173||D._r169||D._r163||typeof D.gen!=='function')return; var s1=D.s||null, sz=function(fi,nf){ var v=null; try{ v=s1?s1(fi,nf):ZSD.zsdSize(id); }catch(e){} return v; }, s0=sz(0,3); if(!s0||!(s0[0]>0)||!(s0[1]>0))return;
      var g0=D.gen; D._o173={s:s1,gen:g0}; D.s=function(fi,nf){ var b=sz(fi,nf)||s0, k=Math.min(ZS173.K,ZS173.CAP/Math.max(b[0],b[1])); k=Math.max(1,k); return [Math.round(b[0]*k),Math.round(b[1]*k)]; }; D._r173=1;
      if(D.arena)D.arena=[Math.round(D.arena[0]*1.15),Math.round(D.arena[1]*1.15)];
      D.gen=function(c,fi,nf){ g0.call(this,c,fi,nf); try{ if(kind==='isle'){ ZS163.mines(c,2); if(c.hints&&c.hints.rim)c.hints.rim(); } else if(kind==='castle')ZS163.shape(c,ZS173.SH[(fi+id.length)%3],fi); }catch(e){} if(ZS163.fixHints)ZS163.fixHints(c); c.hints=c.hints||{}; c.hints.r173=1; };
      done.push(id); });
    ZS173.done=done; }
};
ZS173.apply();
