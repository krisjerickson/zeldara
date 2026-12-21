// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzD-art176.js — round 176: the paintings of r174, crypt175, r175g, r175h and rig175h taken in (Dec 17) and wired where their place is
// ║ already decided. The rest wait for Kris's look in the Lab (road surfaces and pieces: three options each; the larger houses; the long pier).
// ║  1 · The sigil stones and the door (r174, Kris: one big picture split over four stones; one round socket): sg4_* stand in for sg_*.
// ║  2 · The crypt (crypt175, Kris: "less like a tank and more like a statue … the monsters and glowing blue"): each realm guardian's window
// ║      shows its own painted statue in an arched alcove; no tank, no tint. The six plinth spirits stay as they are.
// ║  3 · Dunn's longboat at the pier (r174, the World-Tree longship with a tree spirit's face): moored by day, its lit take by night.
// ║  4 · Tumbler Pia's meadow (r175g, Kris ✓ P4): her tent and the tumbling mat and pin target, on the open grass beside her spot (the fence pieces stood on the road; left out).
// ║  5 · A carved signpost at the way into each quarter (r175g, Kris ✓ named quarters) — pictures, no letters.
// ║  6 · The Heroes' Square (r175g): the painted monument in its middle; with the bloom slate, a hero's statue on each side.
// ║ Switches: ZA176.on, and ZA176.sig / crypt / boat / pia / signs / mon.
// ═══════════════════════════════════════════════════════════════════════
var ZA176={ on:true, sig:true, crypt:true, boat:true, pia:true, signs:true, mon:true,
  has:function(id){ return typeof ZScn!=='undefined'&&ZScn.has&&ZScn.has(id); },
  meta:function(id){ return typeof ZScn!=='undefined'&&ZScn.META&&ZScn.META.items&&ZScn.META.items[id]; },
  // ── 1 · the sigil stones: the new pictures under the old names (so every place that shows a stone or the door shows the new one) ──
  SIG0:{},
  sigil:function(on){ if(typeof ZScn==='undefined'||!ZScn.META||!ZScn.META.items)return 0; var I=ZScn.META.items, n=0;
    Object.keys(I).forEach(function(k){ if(!/^sg4_/.test(k))return; var old='sg_'+k.slice(4); if(!(old in ZA176.SIG0))ZA176.SIG0[old]=I[old]||null;
      if(on){ I[old]=I[k]; n++; } else if(ZA176.SIG0[old])I[old]=ZA176.SIG0[old]; else delete I[old]; }); return n; },
  // ── 4–6 · the village pieces: [what, picture, where (tiles from the center), height px, when] ──
  SIGNS:[['sp5_heart',-6,-12],['sp5_market',6,-11],['sp5_craft',5,9],['sp5_homes',-11,7],['sp5_harbor',-9,17],['sp5_heroes',-20,5]],
  PIA:[['pm5_tent',-4.2,-30.6,100],['pm5_target',-0.5,-28.5,80]],      /* first try (tent by the house, gate and fences on the road) was crowded: the open grass west of her spot */
  free:function(ws,x,y){ if(typeof ZR166==='undefined'||!ZR166.inBld)return [x,y];      /* the nearest spot not inside a building (tiles from the center) */
    for(var r=0;r<=4;r++)for(var a=0;a<(r?8*r:1);a++){ var t=r?a/(8*r)*Math.PI*2:0, px=x+Math.round(Math.cos(t)*r), py=y+Math.round(Math.sin(t)*r);
      try{ if(!ZR166.inBld(ws,(CENTER_X+px)*TILE,(CENTER_Y+py)*TILE))return [px,py]; }catch(e){ return [x,y]; } } return [x,y]; },
  village:function(ws){ var L=[], ps=ws.playerState||{}, old=typeof VILLAGE_RMAX!=='undefined'&&VILLAGE_RMAX<50, st=typeof villageStageOf==='function'?villageStageOf(ps):5;
    if(!old)return L;
    if(ZA176.pia&&typeof ZROLL!=='undefined'&&ZROLL.spot)ZA176.PIA.forEach(function(D){ L.push([D[0],D[1],D[2],D[3]]); });
    if(ZA176.signs)ZA176.SIGNS.forEach(function(D){ if(D[0]==='sp5_heroes'&&st<3)return; var f=ZA176.free(ws,D[1],D[2]); L.push([D[0],f[0],f[1],78]); });
    if(ZA176.mon&&st>=3&&typeof VR!=='undefined'&&VR.f175&&VR.f175.squares){ L.push(['mn5_center',-25.5,5.1,150]); var T=(VR.f175.slates&&typeof VR_EXTRA!=='undefined'&&VR_EXTRA.town)||{};
      if(T.statues&&ZA176.has('mn6_axeman'))L.push(['mn6_axeman',-22.5,5.1,110]); }      /* round 176c (Kris: "there shouldn't be a triple statue of the swordsman. OK 2 have 2 statues, but they need to be different, we can request an axeman as well"): the two side swordsmen are gone; with the bloom slate an axeman stands beside the monument (paint list r176c.txt) */
    return L; },
  tick:function(){ try{ if(!ZA176.on||typeof game==='undefined'||typeof ZScn==='undefined'||typeof Z3==='undefined')return; var ws=game.scene.getScene('World'); if(!ws||!ws.player||!ws.wd||!ws.sys.isActive()||ws.wd.islKey)return;
      var L=ZA176.village(ws).filter(function(D){ return ZA176.has(D[0]); }), k=JSON.stringify(L)+'|'+(ws.wd.baseVer||0)+'|'+(ZScn._lateV||0);
      if(ws._a176K===k)return; ws._a176K=k; (ws._a176I||[]).forEach(function(o){ try{ o.destroy(); }catch(e){} }); ws._a176I=[];
      L.forEach(function(D){ var o=Z3.img(ws,D[0],(CENTER_X+D[1]+0.5)*TILE,(CENTER_Y+D[2]+1)*TILE,D[3]); if(o)ws._a176I.push(o); }); }catch(e){ if(!ZA176._w){ ZA176._w=1; console.warn('ZA176',e); } } },
  // the monument stands where the plan's statue was: the plan leaves that statue out once the painting is in
  monIn:function(){ return ZA176.on&&ZA176.mon&&!!ZA176.meta('mn5_center'); }
};
(function(){
  if(ZA176.on&&ZA176.sig)ZA176.sigil(true);
  // ── 2 · the crypt: a painted alcove statue in each window ──
  if(typeof ZCRYPT!=='undefined'&&ZCRYPT.boss){ var b0=ZCRYPT.boss; ZCRYPT.boss=function(sc,o,p,name,u){
      var id=(typeof CHAR_BOSS_BY_NAME!=='undefined'&&name)?CHAR_BOSS_BY_NAME[String(name).toUpperCase()]:null, pic=id&&('cr5_'+String(id).replace(/^boss_/,''));
      if(!ZA176.on||!ZA176.crypt||!pic||!ZA176.has(pic)||o.plinth||!o||!p||!sc.add)return b0.apply(this,arguments);
      try{ var h=Math.round((o.box||104)*1.55), im=Z3.img(sc,pic,p[0],p[1]+22,h); if(!im)return b0.apply(this,arguments);
        im.setDepth(p[1]+2); im._r172=1; o._r174=1; o.im=im; o.fig=pic; o.statue=1;
        var halo=sc.add.ellipse(p[0],p[1]-h*0.42,h*0.55,h*0.78,0x6fe3f5,0.10).setDepth(p[1]+1.9).setBlendMode(Phaser.BlendModes.ADD);
        sc.tweens.add({targets:halo,alpha:{from:0.6,to:1},duration:1800,yoyo:true,repeat:-1,ease:'Sine.inOut'}); o.glow=halo; }catch(e){ return b0.apply(this,arguments); } }; }
  if(typeof setInterval!=='undefined')setInterval(ZA176.tick,1500);
})();
