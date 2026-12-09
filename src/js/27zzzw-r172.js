// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzw-r172.js — round 172: the crypt updated (Kris: "also the updated crypt"; his round-167 notes).
// ║  · "they should be in light blue, like a spirit form of the boss, and nestled inside of each nook": each guardian in its window is its own
// ║    figure washed to the runes' light blue, a soft glow behind it, drifting a little — no longer grey stone.
// ║  · "not sure how we are going to have all of the bosses shown at the later stages — propose how this would be done": the eight windows keep
// ║    the realms' guardians; the six who come after (the four forge-masters, Surtharn, Solmyrk) stand as spirits on six low plinths round the
// ║    rune well, each one appearing when it falls. The mage-tower masters and castle wardens stay in the Hall of Deeds (they are not echoes).
// ═══════════════════════════════════════════════════════════════════════
var ZR172={ on:true, BLUE:0x9fe8ff,
  PL:[[470,520],[575,452],[961,452],[1066,520],[430,650],[1106,650]],      /* the six plinths round the well (the room's painting px) */
  LATER:[['forge_glodr',function(ps){ return (ps.forgesDone||[]).indexOf('volcano_n')>=0; }],['forge_eisa',function(ps){ return (ps.forgesDone||[]).indexOf('volcano_e')>=0; }],
         ['forge_gjallr',function(ps){ return (ps.forgesDone||[]).indexOf('volcano_s')>=0; }],['forge_eimyrja',function(ps){ return (ps.forgesDone||[]).indexOf('volcano_w')>=0; }],
         ['surtharn',function(ps){ return !!ps.surtBeat||(ps.completedQuests||[]).indexOf('muspelheim')>=0; }],['grimnir',function(ps){ return !!ps.grimnirDown; }]],
  spirit:function(sc,o){ var t0=Date.now(); (function w(){ try{ if(!sc.sys||!sc.sys.settings||sc.sys.settings.status>=8)return; var im=o.im;
      if(!im){ if(Date.now()-t0<12000)setTimeout(w,200); return; } if(im._r172)return; im._r172=1;
      im.setTint(ZR172.BLUE).setAlpha(0.82); var g=sc.add.image(im.x,im.y,im.texture.key).setOrigin(im.originX,im.originY).setScale(im.scaleX*1.08).setDepth(im.depth-0.01).setTint(ZR172.BLUE).setAlpha(0.32).setBlendMode(Phaser.BlendModes.ADD);
      sc.tweens.add({targets:[im,g],y:'-=4',duration:1900,yoyo:true,repeat:-1,ease:'Sine.inOut'}); sc.tweens.add({targets:g,alpha:{from:0.22,to:0.42},duration:1400,yoyo:true,repeat:-1,ease:'Sine.inOut'}); o.glow=g; }catch(e){} })(); },
  later:function(sc){ var ws=sc.worldScene, ps=ws&&ws.playerState; if(!ps||typeof ZCRYPT==='undefined'||!ZCRYPT.boss)return; var g=sc.add.graphics().setDepth(300);
    ZR172.LATER.forEach(function(L,i){ var p=ZR172.PL[i], has=L[1](ps); g.fillStyle(0x1a2630,0.85).fillEllipse(p[0],p[1]+10,64,22); g.lineStyle(2,has?0x6fe3f5:0x3a4a56,has?0.9:0.6).strokeEllipse(p[0],p[1]+10,64,22);
      if(!has)return; var M=typeof MDEFS!=='undefined'&&MDEFS[L[0]], nm=M&&M.name||L[0], o={x:p[0],y:p[1],k:L[0],has:true,box:78};
      ZCRYPT.boss(sc,o,[p[0],p[1]-4,78],nm,null); ZR172.spirit(sc,o);
      domText(sc,p[0],p[1]+26,String(nm).split(',')[0],{fontSize:'10px',color:'#cfe6ee',fontFamily:'Segoe UI',stroke:'#000',strokeThickness:3}).setOrigin(0.5,0).setDepth(9200); }); }
};
(function(){ if(typeof CryptRoomScene==='undefined')return; var P=CryptRoomScene.prototype, a0=P._alcoves;
  if(a0)P._alcoves=function(){ var r=a0.apply(this,arguments), self=this; try{ if(ZR172.on){ (this._al||[]).forEach(function(o){ if(o.has)ZR172.spirit(self,o); }); ZR172.later(this); } }catch(e){ console.warn('ZR172 crypt',e); } return r; }; })();
