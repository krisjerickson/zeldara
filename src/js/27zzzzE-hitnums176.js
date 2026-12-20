// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzE-hitnums176.js — round 176: HIT NUMBERS (Kris: "see how many hitpoints you are getting hit for by monsters as well as the inverse …
// ║ near, probably above the hero and the monsters … float up and disappear quickly … the different blocks, elemental attacks, and all other
// ║ attack and defense aspects … subtle, but still obvious … any health gained … when we've created a combo attack, or roll attack").
// ║ His answers (Dec 20): five styles built in the game and filmed for the Lab; small painted icons (colour-coded until they are painted);
// ║ Full by default with a Full / Minimal / Off setting; fast repeat hits merge into one running total.
// ║  · One path for every number: the hero's hits (_heroHitMonster, with the element tier, crits and combos), what the hero takes and gains
// ║    (read from the hero's health each frame — every source, nothing missed — with its cause taken from the old floating words), blocks,
// ║    misses, statuses, combos. The old floating words for these are taken over (not shown twice); every other floating word is untouched.
// ║  · Styles (ZHN.style 1–5): 1 Rune Rise · 2 Arc Pop · 3 Ledger · 4 Glyph Tags · 5 Side Streams (see the Lab's Numbers tab).
// ║  · Until Kris picks a style the game shows the old words: ZHN.style=0. Try one with ?hn=1 … ?hn=5 (and ?hnm=min or off).
// ═══════════════════════════════════════════════════════════════════════
var ZHN={ style:0, mode:'full', MERGE:500, LIFE:{1:750,2:850,3:1300,4:1150,5:1250},
  WARM:'#fff1d0', HURT:'#ff5a4a', HEAL:'#7dff9a', BLOCK:'#8fe8dc', GOLD:'#ffe066', GRAY:'#a9b2c0',
  TIER:{2:'BANE',1:'WEAK','-1':'RESIST','-2':'WARDED'},
  init:function(){ try{ var q=/[?&]hn=([0-5])/.exec(location.search); if(q)ZHN.style=+q[1]; else { var s=localStorage.getItem('zeldara_hn'); if(s!==null)ZHN.style=+s||0; }
      var m=/[?&]hnm=(full|min|off)/.exec(location.search); if(m)ZHN.mode=m[1]; else { var v=localStorage.getItem('zeldara_hnm'); if(v)ZHN.mode=v; } }catch(e){} },
  on:function(){ return ZHN.style>0&&ZHN.mode!=='off'; },
  // ── where things stand ──
  heroXY:function(sc){ if(sc&&sc.player&&typeof sc.player.x==='number')return {x:sc.player.x,y:sc.player.y}; if(sc&&typeof sc.px==='number')return {x:sc.px,y:sc.py}; return null; },
  nearHero:function(sc,x,y){ var h=ZHN.heroXY(sc); return !!(h&&Math.abs(h.x-x)<46&&y<h.y+20&&y>h.y-90); },
  // a painted icon from the scenery atlas, as a little inline picture (el_fire, so_ice …); null while it is not painted or not loaded
  icon:function(id,px){ try{ if(typeof ZScn==='undefined'||!ZScn.has||!ZScn.has(id))return null; var it=ZScn.META.items[id], k=px/it[4], W=Math.round(it[3]*k);
      return '<i style="display:inline-block;vertical-align:middle;width:'+W+'px;height:'+px+'px;background:url('+ZScn.BASE+it[0]+'.webp) '+(-it[1]*k)+'px '+(-it[2]*k)+'px/'+Math.round(2048*k)+'px auto no-repeat;margin-right:2px"></i>'; }catch(e){ return null; } },
  GLYPH:{block:'⛨',perfect:'✦',crit:'✷',miss:'·',combo:'❖',heal:'✚',dodge:'↷',status:'•'},      /* stand-ins until the painted icons come (Lab: Numbers › icons) */
  COMBO_IC:{'CHAIN ×2':'hn_chain','FINISHER':'hn_finisher','CLEAVE':'hn_cleave','ROLL COUNTER':'hn_counter','TOGETHER':'hn_together','RUNE-WEAVE':'hn_weave','FOLLOW-UP':'hn_followup','HALF DRAW':'hn_draw'},
  mark:function(ev){ if(ev.kind==='block')return 'hn_block'; if(ev.kind==='perfect')return 'hn_perfect'; if(ev.kind==='dodge')return 'hn_dodge'; if(ev.kind==='miss')return 'hn_miss';
    if(ev.kind==='heal')return ev.src==='FAMILIAR'?'hn_heal_fam':'hn_heal'; if(ev.combo)return ZHN.COMBO_IC[ev.combo]||'hn_chain'; if(ev.crit)return 'hn_crit'; return null; },
  badge:function(ev,px){ var mk=ZHN.mark(ev); if(mk){ var pi=ZHN.icon(mk,px); if(pi)return pi; } if(ev.el){ var i=ZHN.icon('el_'+ev.el,px); if(i)return i; } if(ev.st){ var j=ZHN.icon(ZHN.ST_IC[ev.st]||'',px); if(j)return j; }
    var g=ZHN.GLYPH[ev.kind]||(ev.crit?ZHN.GLYPH.crit:ev.combo?ZHN.GLYPH.combo:null); if(!g&&ev.el&&typeof ZEL!=='undefined'&&ZEL.E[ev.el])return '<b style="color:'+ZEL.E[ev.el].col+'">◆</b>'; return g?'<b style="color:'+ZHN.colOf(ev)+'">'+g+'</b>':''; },
  ST_IC:{burn:'so_fire',freeze:'so_ice',chill:'so_ice',root:'so_vines',shock:'so_sparks',poison:'so_poison',slow:'so_drips',hex:'so_void',stun:'so_stone'},
  colOf:function(ev){ if(ev.kind==='heal')return ZHN.HEAL; if(ev.kind==='block')return ZHN.BLOCK; if(ev.kind==='perfect')return ZHN.GOLD; if(ev.kind==='miss'||ev.kind==='dodge')return ZHN.GRAY;
    if(ev.who==='hero')return ZHN.HURT; if(ev.crit||ev.combo)return ZHN.GOLD; if(ev.el&&ev.tier&&typeof ZEL!=='undefined'&&ZEL.E[ev.el])return ev.tier>0?ZEL.E[ev.el].col:'#9aa6b4'; return ZHN.WARM; },
  label:function(ev){ var L=[]; if(ev.kind==='block')L.push('BLOCK'); if(ev.kind==='perfect')L.push('PERFECT BLOCK'); if(ev.kind==='dodge')L.push('DODGE'); if(ev.kind==='miss')L.push('MISS');
    if(ev.crit)L.push('CRIT'); if(ev.combo)L.push(ev.combo); if(ev.tier&&ZHN.TIER[ev.tier])L.push(ZHN.TIER[ev.tier]); if(ev.cause)L.push(ev.cause); if(ev.src&&ev.kind==='heal')L.push(ev.src); return L.join(' · '); },
  // Minimal: what you take, heals, blocks, crits and combos, and only the bigger of your own hits
  shown:function(ev){ if(!ZHN.on())return false; if(ZHN.mode!=='min')return true; if(ev.who==='hero'||ev.kind==='heal'||ev.kind==='block'||ev.kind==='perfect'||ev.crit||ev.combo)return true; return (ev.amt||0)>=(ev.ref||1e9)*0.1; },
  // ── one event → one number on screen (merged with the last one on the same target for MERGE ms) ──
  live:[],
  emit:function(sc,ev){ try{ if(!sc||!sc.add||!ZHN.shown(ev))return; var now=Date.now(), key=ev.key||'x';
      var m=ZHN.live.filter(function(p){ return p.sc===sc&&p.key===key&&p.kind===ev.kind&&now-p.t0<ZHN.MERGE&&p.o&&p.o.active; })[0];
      if(m&&ev.amt!=null&&(ev.kind==='dmg'||ev.kind==='heal')){ m.amt+=ev.amt; m.n++; ['crit','combo','tier','el','cause','src'].forEach(function(k){ if(ev[k])m.ev[k]=ev[k]; }); m.t0=now; ZHN.paint(m); m.pop=now; return; }
      var p={sc:sc,key:key,kind:ev.kind,amt:ev.amt,n:1,ev:ev,t0:now,born:now,pop:now,x:ev.x,y:ev.y,side:(ZHN._side=(ZHN._side||0)+1)%2?1:-1, follow:ev.follow||null};
      var big=ev.kind==='dmg'&&ev.ref?Math.min(0.55,(ev.amt||0)/ev.ref*1.6):0; p.k=(ZHN.style===5&&ev.who!=='hero'?0.8:1)*(1+big+(ev.crit?0.3:0));
      p.o=typeof domText==='function'?domText(sc,ev.x,ev.y,'',{fontSize:'14px',color:'#fff'}):null; if(!p.o)return; p.o.setOrigin(0.5,1); p.o.setDepth(9600);
      var el=p.o._el; el.style.fontFamily='"Trebuchet MS","Segoe UI",sans-serif'; el.style.whiteSpace='nowrap'; el.style.textAlign='center'; el.style.pointerEvents='none'; el.style.lineHeight='1';
      ZHN.paint(p); ZHN.live.push(p); ZHN.tickOn(sc); }catch(e){ if(!ZHN._w){ ZHN._w=1; console.warn('ZHN',e); } } },
  paint:function(p){ var ev=p.ev, col=ZHN.colOf(ev), n=p.amt, lab=ZHN.label(ev), S=ZHN.style, el=p.o._el, sh='0 0 2px #000,1px 1px 0 #000,-1px 1px 0 #000,1px -1px 0 #000,-1px -1px 0 #000';
    var num=n==null?'':(ev.kind==='heal'?'+':'')+Math.round(n)+(p.n>1&&S!==3?'<small style="font-size:60%;opacity:.8"> ×'+p.n+'</small>':'');
    if(ev.kind==='block'||ev.kind==='perfect')num=n?String(Math.round(n)):''; if(ev.kind==='miss'||ev.kind==='dodge'||ev.kind==='status'||ev.kind==='combo')num='';      /* a full block: the word alone */
    var b=(S===4||S===1&&(ev.el||ev.st||ZHN.mark(ev)))?ZHN.badge(ev,S===4?15:12):'', small='<div style="font-size:'+(num===''?'78%':'54%')+';letter-spacing:.06em;font-weight:700;opacity:.92;margin-top:1px;color:'+(ev.kind==='heal'?ZHN.HEAL:col)+'">'+lab+'</div>';
    var bigs='<span style="font-weight:800;color:'+col+'">'+num+'</span>';
    if(S===4)el.innerHTML=(lab?'<div style="font-size:52%;letter-spacing:.08em;font-weight:700;color:'+col+';margin-bottom:1px">'+lab+'</div>':'')+b+bigs;
    else if(S===3)el.innerHTML=bigs+(lab?small:'');
    else el.innerHTML=b+bigs+(lab&&(S!==2||!num)?small:'');
    el.style.textShadow=sh; p.o._fs=14*p.k; p.o._lastFs=null; },
  // ── motion, per style ──
  tickOn:function(sc){ if(sc._zhnT)return; sc._zhnT=1; sc.events.on('postupdate',function(){ ZHN.step(sc); }); sc.events.once('shutdown',function(){ sc._zhnT=0; ZHN.live=ZHN.live.filter(function(p){ return p.sc!==sc; }); }); },
  step:function(sc){ var now=Date.now(), S=ZHN.style, life=ZHN.LIFE[S]||800;
    ZHN.live=ZHN.live.filter(function(p){ if(p.sc!==sc)return true; var o=p.o; if(!o||!o.active)return false; var age=now-p.t0, u=Math.min(1,age/life), a0=now-p.born, pu=Math.min(1,(now-p.pop)/140);
      if(age>life){ try{ o.destroy(); }catch(e){} return false; }
      var f=p.follow, bx=f&&typeof f.x==='number'?f.x:p.x, by=f&&typeof f.y==='number'?f.y+(p.fy||0):p.y; if(f&&p.fy==null)p.fy=p.y-f.y;
      var pop=1+0.28*(1-pu)*(1-pu);
      if(S===1){ o.x=bx; o.y=by-28*Math.min(1,a0/life)*(2-Math.min(1,a0/life)); o.alpha=u<0.6?1:1-(u-0.6)/0.4; }
      else if(S===2){ var t=a0/1000; o.x=bx+p.side*(36+((p.n*7)%18))*t; o.y=by-120*t+170*t*t; o.alpha=u<0.7?1:1-(u-0.7)/0.3; pop=1+0.4*(1-pu); }
      else if(S===3){ o.x=bx; o.y=by; o.alpha=u<0.75?1:1-(u-0.75)/0.25; }
      else if(S===4){ o.x=bx; o.y=by-14*Math.min(1,a0/life); o.alpha=u<0.65?1:1-(u-0.65)/0.35; }
      else if(S===5){ if(p.ev.who==='hero'||p.ev.kind==='heal'){ var h=ZHN.heroXY(sc)||{x:bx,y:by}; o.x=h.x+(p.ev.kind==='heal'?34:-34); o.y=h.y-40-52*Math.min(1,a0/life); } else { o.x=bx; o.y=by-22*Math.min(1,a0/life); } o.alpha=u<0.6?1:1-(u-0.6)/0.4; }
      o.scaleX=o.scaleY=pop; return true; }); },
  // ── the sources ──
  foe:function(sc,mon,dmg,opts){ var ws=typeof _heroWS==='function'?_heroWS():null, L=typeof ZHit!=='undefined'&&ZHit.last||{}, R=typeof ZRHY!=='undefined'&&ZRHY.S||{};
    var r=(mon.def&&mon.def.r)||10, crit=!!(opts&&opts._crit)||ZHN._critNext&&Date.now()-ZHN._critNext<250, combo=ZHN._comboNext&&Date.now()-ZHN._comboNext.t<250?ZHN._comboNext.tag:null;
    ZHN.emit(sc,{kind:'dmg',who:'foe',key:mon,follow:mon,x:mon.x,y:mon.y-r-12,amt:dmg,ref:mon.maxHp||(mon.def&&mon.def.hp)||100,el:L.el||(opts&&opts.el)||null,tier:L.t||0,crit:crit,combo:combo}); ZHN._critNext=0; ZHN._comboNext=null; },
  // the old floating words: the ones this takes over become events; the rest are shown as before
  WORDS:[[/BLOCKED/i,{kind:'block'}],[/PERFECT BLOCK|parried/i,{kind:'perfect'}],[/^miss$/i,{kind:'miss'}],[/^critical!$|full draw!|full charge/i,{crit:1}],
    [/^combo ×1\.2$/,{combo:'CHAIN ×2'}],[/^finisher!$/,{combo:'FINISHER'}],[/^cleave!$/,{combo:'CLEAVE'}],[/^counter!$/,{combo:'ROLL COUNTER'}],[/together!/,{combo:'TOGETHER'}],
    [/rune-weave/,{combo:'RUNE-WEAVE'}],[/follow-up shot/,{combo:'FOLLOW-UP'}],[/drawn ×1\.5|charged ×1\.5/,{combo:'HALF DRAW'}],[/ROLL!/,{kind:'dodge'}],
    [/Burning/i,{st:'burn',cause:'BURN'}],[/SLOWED|Bogged/i,{st:'slow',cause:'SLOW'}],[/Frozen/i,{st:'freeze',cause:'FROZEN'}],[/STOMP/i,{cause:'STOMP'}],[/contact/i,{cause:'TOUCH'}]],
  word:function(sc,x,y,msg){ if(!ZHN.on())return false; var s=String(msg||''), hero=ZHN.nearHero(sc,x,y), now=Date.now();
    var mDmg=/^-(\d+)/.exec(s), mHeal=/^\+(\d+)\s*(❤|$)/.exec(s), W=null; ZHN.WORDS.some(function(w){ if(w[0].test(s)){ W=w[1]; return true; } return false; });
    if(ZHN._inHit&&mDmg)return true;      /* _heroHitMonster's own number: ZHN.foe draws it */
    if(mDmg&&hero){ ZHN._cause={t:now,c:W&&W.cause,st:W&&W.st}; return true; }      /* what the hero takes is read from the health itself (watch): this only names the cause */
    if(mHeal&&hero){ ZHN._hsrc={t:now,s:/❤/.test(s)?'FAMILIAR':null}; return true; }
    if(mDmg)return false;      /* anything else with a number (e.g. a wall, a crystal): as before */
    if(!W)return false;
    if(W.crit||W.combo){ var near=ZHN.live.filter(function(p){ return p.sc===sc&&p.kind==='dmg'&&p.ev.who==='foe'&&now-p.born<300&&Math.hypot(p.x-x,(p.y-y))<70; })[0];
      if(near){ if(W.crit)near.ev.crit=1; if(W.combo)near.ev.combo=W.combo; ZHN.paint(near); near.pop=now; return true; }      /* the hit came first: its number takes the word */
      if(W.crit)ZHN._critNext=now; if(W.combo){ var C={t:now,tag:W.combo}; ZHN._comboNext=C; setTimeout(function(){ if(ZHN._comboNext===C){ ZHN._comboNext=null; ZHN.emit(sc,{kind:'combo',who:'foe',key:'c'+Math.round(x/40),x:x,y:y-8,amt:null,combo:W.combo}); } },260); }
      return true; }
    if(W.kind==='block'||W.kind==='perfect'){ ZHN._blockT=now; ZHN.emit(sc,{kind:W.kind,who:'hero',key:'hero-b',follow:sc.player||null,x:x,y:y,amt:0}); return true; }
    if(W.kind==='miss'||W.kind==='dodge'){ ZHN.emit(sc,{kind:W.kind,who:hero?'hero':'foe',key:'m'+Math.round(x),x:x,y:y,amt:null}); return true; }
    if(W.st&&hero){ ZHN._cause={t:now,c:W.cause,st:W.st}; return true; }
    return false; },
  // the hero's health, read every frame: every loss and every gain, whatever caused it
  watch:function(){ try{ if(!ZHN.on()||typeof _activePlayScene!=='function')return; var sc=_activePlayScene(false), ws=_heroWS(), ps=ws&&ws.playerState; if(!sc||!ps)return;
      var hp=Math.round(ps.hp), mx=ps.maxHp, W=ZHN._w0;
      if(!W||W.ps!==ps||W.sc!==sc||W.mx!==mx){ ZHN._w0={ps:ps,sc:sc,hp:hp,mx:mx}; return; }      /* a new scene, a new save, a level-up: start again */
      var d=hp-W.hp; W.hp=hp; if(!d)return; var h=ZHN.heroXY(sc); if(!h)return; var now=Date.now(), C=ZHN._cause&&now-ZHN._cause.t<350?ZHN._cause:null;
      if(d<0)ZHN.emit(sc,{kind:'dmg',who:'hero',key:'hero',follow:null,x:h.x,y:h.y-46,amt:-d,ref:mx,cause:C&&C.c,st:C&&C.st});
      else { if(d>=mx*0.95)return; var S=ZHN._hsrc&&now-ZHN._hsrc.t<400?ZHN._hsrc.s:null; ZHN.emit(sc,{kind:'heal',who:'hero',key:'heal',x:h.x,y:h.y-46,amt:d,ref:mx,src:S}); } }catch(e){} }
};
ZHN.init();
(function(){
  // the hero's hits
  if(typeof _heroHitMonster==='function'){ var hh0=_heroHitMonster; _heroHitMonster=function(scene,mon,raw,opts){ if(!ZHN.on())return hh0.apply(this,arguments); ZHN._inHit=(ZHN._inHit||0)+1; var d;
      try{ d=hh0.apply(this,arguments); }finally{ ZHN._inHit--; } try{ if(d>0&&mon)ZHN.foe(scene,mon,d,opts); }catch(e){} return d; }; }
  // the floating words
  if(typeof _heroFloat==='function'){ var hf0=_heroFloat; _heroFloat=function(scene,x,y,msg,col){ if(ZHN.word(scene,x,y,msg))return; return hf0.apply(this,arguments); }; }
  setTimeout(function(){ [typeof WorldScene!=='undefined'?WorldScene:null,typeof DungeonScene!=='undefined'?DungeonScene:null,typeof IslandScene!=='undefined'?IslandScene:null,typeof SkyScene!=='undefined'?SkyScene:null].forEach(function(C){ if(!C||!C.prototype._floatText||C.prototype._zhn)return; C.prototype._zhn=1; var f0=C.prototype._floatText;
    C.prototype._floatText=function(x,y,msg,col){ if(ZHN.word(this,x,y,msg))return; return f0.apply(this,arguments); }; }); },0);
  if(typeof setInterval!=='undefined')setInterval(ZHN.watch,50);
})();
