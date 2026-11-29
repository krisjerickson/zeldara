// ═══════════════════════════════════════════════════════════════════════
// ║ 27zm-int145.js — round 145d (Kris: "let's remove the pixel rugs, they look weird, and add in painted image rugs for any buildings where this
// ║ makes sense. for instance for stables, no rugs, but most others should have rugs"; on your home: "the added rug … needs to change with the
// ║ seasons and go under the table and chairs, not under the bed").
// ║  · No drawn (pixel) rug is ever painted on a floor again.
// ║  · Each building takes its own painted rug once painted (r145_int: rg_<building>_1, and the richer rg_<building>_2 from the story's halfway
// ║    point); your home takes the season's rug (rg_house_1..5), now under the table and chairs; your hall its runner (rg_house_hall_1).
// ║    Until a building's rug is painted, the older painted rugs stand in; the stables and the forge have none.
// ║ Switch: ZINT145.on.
// ═══════════════════════════════════════════════════════════════════════
var ZINT145={ on:true, type:null, SEAS:{sp:1,su:2,au:3,wi:4,bl:5},
  stage:function(){ try{ var ws=game.scene.getScene('World'); return (ws&&(ws.wd||ws.worldData)&&(ws.wd||ws.worldData).villageStage)||1; }catch(e){ return 1; } },
  season:function(){ try{ return typeof ZSEASON!=='undefined'&&ZSEASON.cur?ZSEASON.cur():'sp'; }catch(e){ return 'sp'; } } };
if(typeof _intRug==='function'){ var _int145r=_intRug; _intRug=function(){ if(ZINT145.on)return; return _int145r.apply(this,arguments); }; }
if(typeof buildInterior==='function'){ var _int145b=buildInterior; buildInterior=function(type){ ZINT145.type=type; try{ return _int145b.apply(this,arguments); } finally{ ZINT145.type=null; } }; }
if(typeof _rugPick==='function'){ var _int145p=_rugPick; _rugPick=function(Zs,w,h,warm){ if(ZINT145.on&&ZINT145.type&&Zs&&Zs.has){ var t=ZINT145.type, c=[];
      if(t==='house')c=['rg_house_'+(ZINT145.SEAS[ZINT145.season()]||1),'rg_house_1']; else if(t==='house_hall')c=['rg_house_hall_'+(ZINT145.stage()>=4?2:1),'rg_house_hall_1']; else c=['rg_'+t+'_'+(ZINT145.stage()>=3?2:1),'rg_'+t+'_1'];
      for(var i=0;i<c.length;i++)if(Zs.has(c[i]))return c[i]; }
    return _int145p.apply(this,arguments); }; }
(function(){ if(typeof INTERIOR_LAYOUTS!=='undefined'&&INTERIOR_LAYOUTS.house)INTERIOR_LAYOUTS.house.rug=[8,4.6,4,2.6]; })();
