// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzd-vitals146.js — round 146: the gauges, Kris's way (Lab › Health, mana & experience bars).
// ║  · Kris on the three new obelisks: "all worse than the original … the ask was to make them thinner but still make sure there is enough
// ║    space for the numbers". So his pick, the rune obelisk, is re-cut slimmer (tools/ui/slim_gauge.py → assets/ui/gauge/rune_obelisk_s1..3:
// ║    the empty slot loses width, the pillars and gems stay), and the numbers move into the big bottom ring, where two lines fit; the heart or
// ║    the drop takes the plaque. The game uses s2 until he picks.
// ║  · Experience (Kris: "a bar like the health and mana, off on the left, with the meter going vertical"): a third gauge beside them, gold,
// ║    the level in its ring and how far to the next level below it; at the level cap it says "cap". The bar at the top of the inventory goes.
// ║ Switch: ZVIT146.on.
// ═══════════════════════════════════════════════════════════════════════
var ZVIT146={ on:true, SLIM:['rune_obelisk_s1','rune_obelisk_s2','rune_obelisk_s3'], XP:true };
(function(){ if(typeof ZVIT==='undefined')return;
  var reg=function(){ if(typeof ZHUD==='undefined'||!ZHUD._pics)return false; ZVIT146.SLIM.forEach(function(k){ ZHUD._pics['gauge_'+k]='assets/ui/gauge/'+k+'.png'; }); return true; };
  if(!reg())setTimeout(reg,0);
  if(ZVIT146.on){ ZVIT.PAINT='rune_obelisk_s1';      /* round 147e: Kris picked S1 */ ZVIT.PAINTS=ZVIT146.SLIM.concat(['rune_obelisk'],ZVIT.PAINTS.filter(function(k){ return k!=='rune_obelisk'; })); }
  var swap=function(){ return /^rune_obelisk_s\d$/.test(ZVIT.PAINT||''); };
  // numbers into the ring, the icon onto the plaque
  var pg=ZVIT.paintGauge; ZVIT.paintGauge=function(v,id){ var r=pg.apply(this,arguments); if(!r||!swap())return r; var G=ZVIT.geo('gauge_'+id); if(!G)return r;
    [].forEach.call(v.querySelectorAll('.zvs-g'),function(g){ var h=parseFloat(g.style.height)||400, w=parseFloat(g.style.width)||80, n=g.querySelector('.zvs-n'), b=g.querySelector('.zvs-bulb');
      n.style.top=(G.sock[1]*100)+'%'; n.classList.add('zv146-ring'); b.style.top=(G.plaque[1]*100)+'%'; b.style.width=b.style.height=Math.max(24,w*0.39)+'px';      /* round 147e (Kris: "the heart and the star and the mana symbol be a bit larger, like 50% larger") */ }); return r; };
  // the experience gauge
  var sd=ZVIT.side; ZVIT.side=function(){ var v=sd.apply(this,arguments); if(!v||!ZVIT146.on||!ZVIT146.XP)return v; if(!v.querySelector('.zvs-xp')){ var d=document.createElement('div'); d.className='zvs-g zvs-xp';
      var u=typeof ZHUD!=='undefined'&&ZHUD.pic?(ZHUD.pic('ui_xp')||ZHUD.pic('ic_xp')):null; d.innerHTML='<div class="zvs-n"><b></b><small></small></div><div class="zvs-t"><i><u></u></i><s></s></div><div class="zvs-bulb">'+(u?'<img src="'+u+'" alt="">':'<span class="zv146-star">✦</span>')+'</div>'; v.appendChild(d); } return v; };
  var tk=ZVIT.tick; ZVIT.tick=function(){ var r=tk.apply(this,arguments); try{ var v=document.getElementById('zvs'); if(!v||!ZVIT146.on)return r; var g=v.querySelector('.zvs-xp'), ps=ZVIT.ps(); if(!g||!ps)return r;
      var L=ps.level||1, need=typeof _xpNeed==='function'?_xpNeed(L):100, xp=Math.max(0,ps.xp||0), cap=false; try{ var ws=game.scene.getScene('World'); cap=!!(ws&&ws._levelCap&&L>=ws._levelCap(ps)); }catch(e){}
      var f=cap?1:Math.min(1,xp/Math.max(1,need)); g.querySelector('.zvs-n b').textContent=L; g.querySelector('.zvs-n small').textContent=cap?'cap':Math.floor(f*100)+'%'; g.querySelector('.zvs-t u').style.height=(f*100)+'%';
      var x=document.getElementById('zxp146'); if(x)x.style.display='none'; }catch(e){} return r; };
  if(typeof document!=='undefined'){ var st=document.createElement('style'); st.textContent=
    '#zvs .zvs-xp u{background:linear-gradient(90deg,#7a5a12,#e0b040 45%,#ffe9a0)!important;box-shadow:0 0 10px #ffd060}#zvs .zvs-xp .zvs-bulb{background-color:transparent}'+
    '#zvs .zv146-star{color:#ffe08a;font-size:27px;text-shadow:0 0 6px #ffd060}#zvs.zvs-pt .zv146-ring b{font-size:20px}#zvs.zvs-pt .zv146-ring small{font-size:10px;margin-top:1px}';
    document.head.appendChild(st); } })();
