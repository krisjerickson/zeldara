// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzz5-sites175.js — round 175: THREE LAYOUTS FOR THE 33 OTHER SITES (Kris: "we need to build out the next adventure sites and options").
// ║ The sixteen mage towers, the twelve island castles, the four familiar isles and the Ember Cave get what the twenty realm sites got in
// ║ round 170: A — today's floors (Kris's round-159 picks, ×1.32 since round 173) · B — one of the eight archetypes (A–H) · C — a new shape (I–R),
// ║ each chosen from Kris's round-159 note on that site where he left one (castle_q2_c: "wings … go from wing to wing through some of the turrets,
// ║ or a long hallway"; drowned lighthouse: "multiple rings connected by long hallways"; astral spire: "a constellation"; monolith: "a long
// ║ rectangle"; hollow spire: "a donut"; crimson spire: "every floor smaller than the one below" …).
// ║ The game keeps A until Kris picks (ZS170.PICK, by id). ZS170.force ('B' / 'C') draws one for the Lab and the tests. No world change.
// ═══════════════════════════════════════════════════════════════════════
var ZS175={ on:true,
  // id: [B archetype, C shape, size factor (× the round-170 target), cave?]
  T:{ mage_rime_spire:['D','N',0.8], mage_scriptorium:['B','Q',0.8], mage_hearthfire:['C','L',0.8], mage_rootspire:['F','R',0.8], mage_conductor:['A','L',0.85],
      mage_frozen_belfry:['D','J',0.75], mage_mire_tower:['H','M',0.8], mage_drowned_lighthouse:['H','K',0.85], mage_ember_observatory:['G','K',0.8],
      mage_hollow_spire:['D','J',0.8], mage_lightning_rod:['G','L',0.8], mage_monolith:['A','Q',0.85], mage_frostbitten_crown:['E','N',0.8],
      mage_rift_tower:['C','I',0.85], mage_crimson_spire:['D','J',0.9], mage_astral_spire:['G','K',0.8],
      castle_q1_b:['C','O',0.9], castle_q1_c:['A','L',0.9], castle_q1_d:['C','N',0.9], castle_q2_b:['A','O',0.95], castle_q2_c:['A','L',0.95], castle_q2_d:['C','I',0.95],
      castle_q3_b:['B','O',1], castle_q3_c:['C','N',1], castle_q3_d:['D','J',1], castle_q4_b:['A','L',1], castle_q4_c:['C','I',1], castle_q4_d:['B','K',1],
      isle_1:['F','M',0.6,1], isle_2:['H','M',0.65,1], isle_3:['G','P',0.7,1], isle_4:['E','R',0.75,1], ember_cave:['E','P',0.55,1],
      // round 175 (Kris: "updated proposals for the forges, muspelheim and asgard … alternative versions … the current layout and rules for comparison"):
      // A is today; B and C a shape per floor (FL below), each floor's trial laid on it when built
      forge_ember:['I','B',0.27,1], forge_cinder:['I','B',0.27,1], forge_slag:['I','B',0.27,1], forge_ash:['I','B',0.27,1],
      muspelheim:['G','J',0.4,1], asgard_citadel:['B','Q',0.8] },
  // per floor (B, then C): the forges — the Mouth, the Spirit Galleries, the Deep Workings, the Hearth Hall; Muspelheim — the Chain Lifts, the Lava
  // Rafts, the Ash-warden Fortress, the Falling Bridges, the Throne; the citadel — Heimdall's Watch, Valhöll, the Norns, Yggdrasil, the Throne
  FL:{ forge:{B:['I','E','M','F'],C:['B','A','G','D']},
       muspelheim:{B:['G','M','C','K','F'],C:['J','H','C','P','D']},
       asgard_citadel:{B:['B','A','K','R','D'],C:['Q','C','N','J','L']} },
  fl:function(id){ return /^forge_/.test(id)?ZS175.FL.forge:ZS175.FL[id]; },
  // the spire narrows: each floor up is this much smaller (Kris on the Crimson Spire)
  SHRINK:{ mage_crimson_spire:0.17, mage_frozen_belfry:0.08, mage_lightning_rod:0.08 },
  // the long rectangle (Kris on the Monolith)
  ASP:{ mage_monolith:2.4, mage_frostbitten_crown:1.7 },
  apply:function(){ if(!ZS175.on||typeof ZS170==='undefined'||typeof ZSP==='undefined'||!ZSP.T)return;
    Object.keys(ZS175.T).forEach(function(id){ if(!ZSP.T[id])return; var t=ZS175.T[id]; ZS170.B[id]=t[0]; ZS170.C[id]=t[1]; if(t[3])ZS170.CAVE[id]=1; });
    ZS170.apply();
    if(!ZS170._s175){ ZS170._s175=1;
      var gen0=ZS170.gen; ZS170.gen=function(c,id,p,fi,nf){ var F=ZS175.fl(id), L=F&&F[p]&&F[p][Math.min(fi||0,F[p].length-1)]; if(!L)return gen0.apply(this,arguments);
        var o=p==='B'?ZS170.B:ZS170.C, was=o[id]; o[id]=L; try{ return gen0.apply(this,arguments); } finally{ o[id]=was; } }; var sz0=ZS170.size; ZS170.size=function(id,L){ var r=sz0.apply(this,arguments), t=ZS175.T[id]; if(!t)return r;
        var f=Math.sqrt(t[2]||1), W=r[0]*f, H=r[1]*f, a=ZS175.ASP[id]; if(a){ var A=W*H; W=Math.sqrt(A*a); H=A/W; } return [Math.round(W),Math.round(H)]; };
      Object.keys(ZS175.SHRINK).forEach(function(id){ var D=ZSP.T[id]; if(!D||D._r175)return; D._r175=1; var s1=D.s;
        D.s=function(fi,nf){ var r=s1.apply(this,arguments); if(ZS170.pick(id)==='A')return r; var k=Math.max(0.45,1-ZS175.SHRINK[id]*(fi||0)); return [Math.max(24,Math.round(r[0]*k)),Math.max(20,Math.round(r[1]*k))]; }; }); } }
};
ZS175.apply();
