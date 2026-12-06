// ═══════════════════════════════════════════════════════════════════════
// ║ 27zd-logoz.js — round 144 (Kris: "i've also picked a bunch of other single z logos - lets use these around in the game instead of the double Z
// ║ logos from before for the ones i've chosen"). His 20 ✓ single-Z paintings (Lab "The new title screen") take over the drawn emblems' jobs
// ║ (22b ZLogo): each job gets the painting that suits it. Small copies (264 px wide, ≈ 25 KB each) in assets/ui/logoz — made from the
// ║ painted sheets; until one has loaded, the drawn emblem stands in. Switch: ZLOGOZ.on.
// ║   main (Tome, inventory and other windows, the plaza, loading)  logoz_01 Gilded runestone, crossed axes (the title's)
// ║   way_b (waystone travel, awakening)                            logoz_09 World Tree, tight seal
// ║   way_compass (the world map's compass)                         logoz_15 Mirror lake
// ║   crossed_axes (boss cards, Victory, forge and armoury, dungeon) logoz_17 Clean bronze, crossed behind
// ║   axes_serpent (beside the boss's health, the volcano quest)    logoz_07 Twin serpents
// ║   axes_tree (player and saves, guild, journal)                  logoz_13 Storybook
// ║   blade_b (level up, new skill or spell)                        logoz_06 Frost-silver, blade frame
// ║   serpent_coil (you fell, harbour, ferries, setting sail)       logoz_28 Longship banner
// ║ The other twelve ✓ (03 04 10 11 12 14 18 19 21 22 23 30) are in the set for the next places (realm banners, the crypt, the end).
// ═══════════════════════════════════════════════════════════════════════
var ZLOGOZ={ on:true, BASE:'assets/ui/logoz/', PICKS:[1,3,4,6,7,9,10,11,12,13,14,15,17,18,19,21,22,23,28,30],
  JOB:{main:'logoz_01',way_b:'logoz_09',way_compass:'logoz_15',crossed_axes:'logoz_17',axes_serpent:'logoz_07',axes_tree:'logoz_13',blade_b:'logoz_06',serpent_coil:'logoz_28'},
  img:{}, n:0,
  idFor:function(id){ if(typeof ZBrand!=='undefined'&&id===ZBrand.LOGO)return ZLOGOZ.JOB.main; return ZLOGOZ.JOB[id]||null; },
  ready:function(k){ var I=ZLOGOZ.img[k]; return !!(I&&I.complete&&I.naturalWidth); },
  // the painting, fitted inside a px × px square (the drawn emblems were round, the paintings are wide: they sit centred)
  canvas:function(k,px){ var I=ZLOGOZ.img[k], cv=document.createElement('canvas'); cv.width=cv.height=px; var c=cv.getContext('2d'), s=Math.min(px/I.naturalWidth,px/I.naturalHeight), w=I.naturalWidth*s, h=I.naturalHeight*s; c.imageSmoothingQuality='high'; c.drawImage(I,(px-w)/2,(px-h)/2,w,h); return cv; },
  load:function(){ if(typeof document==='undefined'||ZLOGOZ._l)return; ZLOGOZ._l=1; var jobs={}; Object.keys(ZLOGOZ.JOB).forEach(function(j){ jobs[ZLOGOZ.JOB[j]]=1; });
    ZLOGOZ.PICKS.map(function(n){ return 'logoz_'+(n<10?'0':'')+n; }).filter(function(k){ return jobs[k]; }).forEach(      /* round 167 (l_logo ✓): only the eight that have a job; the other twelve candidates are not fetched */ function(k){ var I=new Image(); I.onload=function(){ ZLOGOZ.n++; ZLOGOZ.refresh(); }; I.src=ZLOGOZ.BASE+k+'.webp'; ZLOGOZ.img[k]=I; }); },
  // once the paintings are in: the cached pictures, the window headers and the CSS emblems are redone
  refresh:function(){ clearTimeout(ZLOGOZ._rt); ZLOGOZ._rt=setTimeout(function(){ if(typeof ZLogo==='undefined')return; ZLogo._u={}; try{ document.querySelectorAll('.mhdr.zl-hdr').forEach(function(h){ h._zl=null; }); if(ZLogo.headers)ZLogo.headers(); }catch(e){}
      try{ var st=document.getElementById('zlogoz-css')||document.createElement('style'); st.id='zlogoz-css'; var U=function(id,px){ return ZLogo.url(id,px); };
        st.textContent='#boss-hud::before{background-image:url('+U('axes_serpent',104)+')!important}#volcano-quest .vq-title::before{background-image:url('+U('axes_serpent',64)+')!important}'+
          '#dng-title::before{background-image:url('+U('crossed_axes',64)+')!important}#zp-modal h2{background-image:url('+U('axes_tree',96)+')!important}.mhdr.zl-hdr{background-size:52px 52px!important;padding-left:60px!important}';
        if(!st.parentNode)document.head.appendChild(st); }catch(e){}
      try{ if(ZLogo._cmp)ZLogo._cmp.src=ZLogo.url('way_compass',220); }catch(e){} },120); } };
(function(){ if(typeof ZLogo==='undefined'||typeof document==='undefined')return; ZLOGOZ.load();
  var u0=ZLogo.url; ZLogo.url=function(id,px){ var k=ZLOGOZ.on&&ZLOGOZ.idFor(id); if(k&&ZLOGOZ.ready(k)){ var key='z_'+id+'_'+px; if(ZLogo._u[key])return ZLogo._u[key]; try{ return (ZLogo._u[key]=ZLOGOZ.canvas(k,px).toDataURL('image/png')); }catch(e){} } return u0.apply(this,arguments); };
  var t0=ZLogo.tex; ZLogo.tex=function(scene,id){ var k=ZLOGOZ.on&&ZLOGOZ.idFor(id); if(k&&ZLOGOZ.ready(k)){ var key='zlz_'+id; if(!scene.textures.exists(key))scene.textures.addCanvas(key,ZLOGOZ.canvas(k,144)); return key; } return t0.apply(this,arguments); };
})();
