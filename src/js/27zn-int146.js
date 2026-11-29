// ═══════════════════════════════════════════════════════════════════════
// ║ 27zn-int146.js — round 146: THE INTERIORS FURNISHED (Kris ✓ all 131 proposals of the Interiors study; the paintings came in round 145h).
// ║  · Prosperity: each trade's own painted furniture (ig_<building>_1..6) fills its room as the story goes on — none at the start, two at the
// ║    second stage, three, five, then all six at the feast — set along the walls in free places, never on the walking paths or the door.
// ║  · The season: one INDOOR seasonal piece of that trade (is_<building>_<season>) in a free corner — nothing from outdoors.
// ║  · The rugs: 27zm-int145.js. Switch: ZINT146.on.
// ═══════════════════════════════════════════════════════════════════════
var ZINT146={ on:true, N:[0,0,2,3,5,6] };
(function(){ if(typeof buildInterior==='undefined')return; var b0=buildInterior;
  buildInterior=function(type){ var m=b0.apply(this,arguments); if(!ZINT146.on||!m)return m; try{
      var Zs=typeof _scn==='function'?_scn():null; if(!Zs||!Zs.has)return m; var b=type==='house_hall'?'house_hall':type, W=INT_MW, H=INT_MH;
      var st=(typeof ZINT145!=='undefined'?ZINT145.stage():1)|0, se=(typeof ZINT145!=='undefined'?ZINT145.season():'sp');
      var used={}, free=function(x,y){ return x>0&&x<W-1&&y>=2&&y<H-1&&!(m.solid&&m.solid[y*W+x])&&!(y>=H-2&&typeof INT_DOOR!=='undefined'&&INT_DOOR.indexOf(x)>=0)&&!used[x+','+y]&&!(x>=5&&x<=8&&y>=H-4); };
      /* round 146 (Kris, the Glimmerhall: "things are overlapping in it that shouldn't be"): the room's own furniture, the keeper's spot and the wall shelves are taken first */
      var LY=INTERIOR_LAYOUTS[type]||{}; (LY.props||[]).forEach(function(p){ for(var xx=p[1];xx<p[1]+p[3];xx++)for(var yy=p[2]-1;yy<p[2]+p[4];yy++)used[xx+','+yy]=1; });
      if(LY.npc&&LY.npc[0]>=0){ var nx=Math.round(LY.npc[0]), ny=Math.round(LY.npc[1]); for(var dx=-1;dx<=1;dx++)for(var dy=-2;dy<=1;dy++)used[(nx+dx)+','+(ny+dy)]=1; }
      (LY.deco||[]).forEach(function(d){ if(/^shelf/.test(d[0])){ for(var xx=Math.floor(d[1]);xx<=Math.floor(d[1])+2;xx++)used[xx+',2']=1; } });
      // along the back wall first, then the side walls (the middle of the room stays open)
      var spots=[]; for(var x=1;x<W-1;x++)spots.push([x,2]); for(var y=3;y<H-2;y++){ spots.push([1,y]); spots.push([W-2,y]); }
      var put=function(id,w){ if(!Zs.has(id))return false; for(var i=0;i<spots.length;i++){ var p=spots[i]; if(free(p[0],p[1])&&(w<2||free(p[0]+1,p[1]))){ used[p[0]+','+p[1]]=1; if(w>1)used[(p[0]+1)+','+p[1]]=1; Zs.fit(m,id,(p[0]+(w>1?1:0.5))*LT,(p[1]+0.95)*LT,LT*(w>1?2:1.2),{shw:0.25}); if(id==='if_guild_chair')m.seat146={x:(p[0]+0.5)*LT,y:(p[1]+0.95)*LT,tx:p[0],ty:p[1],side:p[0]<=1?'l':(p[0]>=W-2?'r':'b')}; return true; } } return false; };
      if(b==='guild'){ put('if_guild_chair',1); put('if_guild_bench',2); }      /* round 146 (Kris: Oswin says to sit, but there is no chair) */
      var n=ZINT146.N[Math.max(0,Math.min(5,st))]||0; for(var i=1;i<=n;i++)put('ig_'+b+'_'+i,i%2?2:1);
      put('is_'+b+'_'+se,1);
    }catch(e){ if(!ZINT146._e){ ZINT146._e=1; console.warn('int146',e); } } return m; }; })();
