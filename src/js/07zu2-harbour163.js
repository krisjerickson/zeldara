// ═══════════════════════════════════════════════════════════════════════
// ║ 07zu2-harbour163.js — round 163: the harbour's painted ships and shipyard (paintings r162, Kris ✓ r161 b_* and h_1…h_5).
// ║ The village plan (07l) places them by stage: 'boat163' {id} — a ship moored in open water (the box is the row under its hull, as wide as
// ║ the ship in tiles); 'ship163' {id} — the slipway at its stage, the sail loft, the crane, mooring posts and festival flags on the boards.
// ║ Drawn with the painted scenery (04h); where a picture is missing the old boat is drawn instead.
// ═══════════════════════════════════════════════════════════════════════
(function(){ if(typeof WPROP==='undefined')return;
  var Z=function(){ return typeof _scn==='function'?_scn():null; };
  WPROP.boat163=function(c,ctx,x,y,w,h,o,P){ var Zs=Z(); o=o||{};
    if(Zs&&Zs.has(o.id)&&Zs.sprite(c.m,o.id,x+w/2,y+h+4,0,{w:(w+8)*Zs.K,shadow:false})){
      if(/worldtree/.test(o.id)&&typeof addLight==='function')addLight(c.m,x+w/2,y-h*1.2,70,'#9ff0ff',0.32,{react:true,rune:true});      /* the World-Tree longship's soul gems glow */
      return; }
    if(WPROP.boatv)return WPROP.boatv(c,ctx,x+w/2-48,y,96,h,{any:true,sail:/zola|zoldor|knarr|drakkar|worldtree/.test(o.id||'')},P); };
  WPROP.ship163=function(c,ctx,x,y,w,h,o,P){ var Zs=Z(); o=Object.assign({},o||{}); if(o.id==='vb_clocktower'&&Zs&&Zs.has('vb_clock_nh'))o.id='vb_clock_nh';      /* r165: the face without painted hands, when it is in */ if(!Zs||!Zs.has(o.id))return;
    var it=Zs.size(o.id,0), TL=typeof TILE!=='undefined'?TILE:32;
    var ht=o.id==='hb2_posts'?TL*1.25:o.id==='hb2_flags'?TL*2.6:/^vb_clock/.test(o.id)?TL*6.2:null;      /* round 165: the clock tower stands tall on its small lot */      // small things on the boards: a mooring post, the festival flags
    if(ht)Zs.sprite(c.m,o.id,x+w/2,y+h-2,ht*Zs.K,{shadow:false});
    else Zs.sprite(c.m,o.id,x+w/2,y+h,0,{w:(w+(o.id==='bo2_crane'?20:14))*Zs.K});
    if(o.light&&typeof addLight==='function')addLight(c.m,x+w/2,y+h*0.2,46,'#ffc870',0.3,{flicker:0.2}); };
})();
