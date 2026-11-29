// ═══════════════════════════════════════════════════════════════════════
// ║ 27zza-village146.js — round 146: NO VILLAGE BUILDING IS EVER MISSED (Kris: "you can get to later in the game and not have the glimmerhall in
// ║ the village. every new building that should become available in a realm should automatically be added if you don't complete something that
// ║ should have triggered it. The shop owner can then tell you about why they showed up in the village").
// ║  · The Glimmerhall comes with the first harbor errand done (as before) — or, at the latest, when the way into Fernheim opens. The craftsmen's
// ║    buildings (Bram, Mira, Dunn, Vela) come with the boss towers, which the road cannot skip; the village fund's upgrades stay your choice.
// ║  · A keeper who came on their own says why, the first time you talk.
// ║ Switch: ZVB146.on.
// ═══════════════════════════════════════════════════════════════════════
var ZVB146={ on:true,
  LATE:{ 'Sólveig the Glasswright':['glimLate','No one sent for me, you know. The boat from the harbor never came. But when the bridge to Fernheim rose, every shard of soulglass in my workshop began to hum — all pointing here, to this green. So I followed the light and built where it led. Whatever chained it, you are the one undoing it.'] },
  realm:function(ps){ return Math.max.apply(null,(ps&&ps.unlockedSections)||[1]); } };
(function(){ if(typeof ZSPIRIT==='undefined')return;
  var g0=ZSPIRIT.glimmerOpen; ZSPIRIT.glimmerOpen=function(ps){ var b=g0.apply(this,arguments); if(b||!ZVB146.on)return b; if(ZVB146.realm(ps)>=2){ ps.glimLate=ps.glimLate||1; return true; } return false; };
  var t0=ZSPIRIT.talk; if(t0)ZSPIRIT.talk=function(name,col,html){ try{ var L=ZVB146.on&&ZVB146.LATE[name], ws=game.scene.getScene('World'), ps=ws&&ws.playerState;
      if(L&&ps&&ps[L[0]]&&!ps[L[0]+'Said']){ ps[L[0]+'Said']=1; var a=[].slice.call(arguments); a[2]='<p style="margin:0 0 8px"><i>'+L[1]+'</i></p>'+html; return t0.apply(this,a); } }catch(e){} return t0.apply(this,arguments); }; })();
