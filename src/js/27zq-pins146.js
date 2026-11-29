// ═══════════════════════════════════════════════════════════════════════
// ║ 27zq-pins146.js — round 146: MAP PINS (Kris: "we need to add ways to pins to the map, so you can easily mark different places. have up to 8
// ║ different runes and colors to choose from"; ✓ "on the big map").
// ║ Open the map (B), click any spot that is not a waystone: a ring of eight runes opens — pick one and it is pinned there. Click a pin to remove
// ║ it. Up to 8 pins of each rune; they are saved with your game (ps.mapPins). Switch: ZPIN.on.
// ═══════════════════════════════════════════════════════════════════════
var ZPIN={ on:true, R:[['ᚠ','#f2c14e','Fehu'],['ᚢ','#e8734a','Uruz'],['ᚦ','#d94b6a','Thurisaz'],['ᚨ','#b06ae0','Ansuz'],['ᚱ','#4f8ff0','Raidho'],['ᚲ','#3fe6f2','Kenaz'],['ᛉ','#5fd08a','Algiz'],['ᛟ','#e8e8e8','Othala']],
  ws:function(){ try{ return game.scene.getScene('World'); }catch(e){ return null; } },
  list:function(){ var ws=ZPIN.ws(), ps=ws&&ws.playerState; if(!ps)return []; ps.mapPins=ps.mapPins||[]; return ps.mapPins; },
  layer:function(){ var w=document.getElementById('wmap-wrap'); if(!w)return null; var L=document.getElementById('zpin-l'); if(!L){ L=document.createElement('div'); L.id='zpin-l'; w.style.position='relative'; w.appendChild(L); } return L; },
  draw:function(){ var L=ZPIN.layer(), cv=document.getElementById('minimap-canvas'); if(!L||!cv||typeof _wmView!=='function')return; var v=_wmView(), r=cv.getBoundingClientRect(), w0=L.parentNode.getBoundingClientRect();
    L.innerHTML=ZPIN.list().map(function(p,i){ var R=ZPIN.R[p.r]||ZPIN.R[0], x=r.left-w0.left+(p.x-v.x)/v.w*r.width, y=r.top-w0.top+(p.y-v.y)/v.h*r.height; if(x<-20||y<-20||x>r.width+20||y>r.height+20)return '';
      return '<button class="zpin" data-i="'+i+'" title="'+R[2]+' — click to remove" style="left:'+x+'px;top:'+y+'px;--c:'+R[1]+'">'+R[0]+'</button>'; }).join(''); },
  pick:function(t,cx,cy){ var L=ZPIN.layer(); if(!L)return; var w0=L.parentNode.getBoundingClientRect(), m=document.createElement('div'); m.className='zpin-m'; m.style.left=(cx-w0.left)+'px'; m.style.top=(cy-w0.top)+'px';
    m.innerHTML=ZPIN.R.map(function(R,i){ var a=i/8*Math.PI*2-Math.PI/2; return '<button data-r="'+i+'" title="'+R[2]+'" style="--c:'+R[1]+';transform:translate('+(Math.cos(a)*46-16)+'px,'+(Math.sin(a)*46-16)+'px)">'+R[0]+'</button>'; }).join('');
    L.appendChild(m); m.addEventListener('mousedown',function(e){ e.stopPropagation(); }); m.addEventListener('mouseup',function(e){ e.stopPropagation(); var b=e.target.closest('button'); if(b){ var ri=+b.dataset.r, n=ZPIN.list().filter(function(p){ return p.r===ri; }).length;
        if(n>=8)showNotif('Eight '+ZPIN.R[ri][2]+' pins already — remove one first','#ff9a70'); else ZPIN.list().push({x:+t[0].toFixed(1),y:+t[1].toFixed(1),r:ri}); } m.remove(); ZPIN.draw(); });
    setTimeout(function(){ var off=function(e){ if(!m.contains(e.target)){ m.remove(); document.removeEventListener('mousedown',off,true); } }; document.addEventListener('mousedown',off,true); },0); } };
(function(){ if(typeof document==='undefined')return;
  var st=document.createElement('style'); st.textContent='#zpin-l{position:absolute;inset:0;pointer-events:none}.zpin,.zpin-m button{position:absolute;pointer-events:auto;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:2px solid var(--c);background:rgba(8,12,20,.85);color:var(--c);font:700 18px/26px serif;cursor:pointer;box-shadow:0 0 8px var(--c);padding:0}.zpin-m{position:absolute;width:0;height:0;pointer-events:auto}.zpin-m button{margin:0}';
  document.head.appendChild(st);
  // a click on the map that is not a drag and not near a waystone opens the rune ring (the waystone click stays as it was)
  document.addEventListener('mouseup',function(e){ if(!ZPIN.on||e.target.id!=='minimap-canvas'||typeof _wmView!=='function')return; var d=typeof WMAP!=='undefined'&&WMAP.drag; if(d&&d.moved)return; setTimeout(function(){ try{
      var ws=ZPIN.ws(); if(!ws)return; var cv=e.target, r=cv.getBoundingClientRect(), v=_wmView(), t=[v.x+(e.clientX-r.left)/r.width*v.w, v.y+(e.clientY-r.top)/r.height*v.h];
      var tol=v.w/(WMAP.side||800)*18, near=(ws.wd.waystones||[]).some(function(w){ return Math.hypot(w.x-t[0],w.y-t[1])<=tol; }); if(near)return; ZPIN.pick(t,e.clientX,e.clientY); }catch(x){} },0); },true);
  document.addEventListener('mouseup',function(e){ var b=e.target.closest&&e.target.closest('.zpin'); if(!b)return; e.stopPropagation(); ZPIN.list().splice(+b.dataset.i,1); ZPIN.draw(); },true);
  setInterval(function(){ var m=document.getElementById('modal-map'); if(m&&m.style.display!=='none')ZPIN.draw(); },200); })();
