// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzj-sigil166.js — round 166: THE SIGIL STONES (Kris ✓ option 2, r164: "the dungeon and mage tower always give you a stone, and then 1
// ║ random site on the main land, but you get hints from the other 2"; r165: "let's always have the island stone be at the familiar site, so you
// ║ make sure to find the familiar for the realm"; "the quests and quest sheets also need to be remade for the new mechanic").
// ║ Each realm's tower is shut by a door with four sockets. Its sigil stone (painted r165: sg_<realm>_whole) is in four quarters:
// ║   1 · the realm's boss dungeon's guardian holds the first;
// ║   2 · the first mage tower you win in the realm, the second;
// ║   3 · one of the realm's three side sites, chosen once per saga, the third — the other two side sites' guardians, falling, tell you which
// ║       (and boast that its keeper "can never be beaten");
// ║   4 · the realm's familiar isle, the fourth (the wave quarter) — so every realm's familiar is found.
// ║ Each quarter flies into its place on the stone in a short pop-up ("2 of 4"). With all four, the door opens in a short scene and the
// ║ tower's builder can be freed. The journal's Saga lists the four quarters in place of "clear its three treasure sites"; the Tome's Sigils
// ║ page (the journal's box) shows each realm's stone and the hints heard. Oswin explains the door the first time it stops you.
// ║ Saves from before: quarters already earned are given quietly; a realm whose tower is already won counts as whole. Switch: ZSIG.on.
// ═══════════════════════════════════════════════════════════════════════
var ZSIG={ on:true, Q:['the boss dungeon','a mage tower','a side site','the familiar isle'],
  ws:function(){ try{ return game.scene.getScene('World'); }catch(e){ return null; } },
  RN:function(r){ return ['','Gildenmark','Fernheim','Cragland','Cinderheim'][r]||'the realm'; },
  st:function(ps,r){ var S=ps.sig||(ps.sig={}); return S[r]||(S[r]={q:[0,0,0,0],side:null,hint:{},door:0,told:0}); },
  count:function(ps,r){ return ZSIG.st(ps,r).q.reduce(function(a,b){ return a+(b?1:0); },0); },
  sides:function(wd,r){ return (wd&&wd.sites||[]).filter(function(s){ return s.bonus&&s.section===r&&(s.type==='tower'||s.type==='dungeon'); }); },
  site:function(wd,id){ return (wd&&wd.sites||[]).filter(function(s){ return s.id===id; })[0]||null; },
  nm:function(S){ try{ return typeof ZJOUR!=='undefined'?ZJOUR.nm(S):(S.name||''); }catch(e){ return S&&S.name||''; } },
  isle:function(r){ try{ return HARBOR_ISLANDS[r].name; }catch(e){ return 'the familiar isle'; } },
  // the side site that holds the third quarter: chosen once per saga
  side:function(ps,wd,r){ var S=ZSIG.st(ps,r); if(S.side&&ZSIG.site(wd,S.side))return S.side; var L=ZSIG.sides(wd,r); if(!L.length)return null;
    var seed=(ps.seed||ps._seed||0)+(ps.hero==='f'?7:3)+r*131+Math.floor(Math.random()*1000); S.side=L[seed%L.length].id; return S.side; },
  // has each quarter's deed been done?
  met:function(ps,wd,r){ var cq=ps.completedQuests||[], bc=ps.bonusCleared||[], sc=ps.siteClears||{}, sid=ZSIG.side(ps,wd,r);
    var mage=(ps.mageDone||[]).some(function(k){ return typeof MAGE_BY_KEY!=='undefined'&&MAGE_BY_KEY[k]&&MAGE_BY_KEY[k].q===r; });
    return [cq.indexOf('s'+r+'_dungeon')>=0, mage, !!sid&&(bc.indexOf(sid)>=0||(sc[sid]||0)>0), (ps.completedIslands||[]).indexOf(r)>=0]; },
  _q:[],
  tick:function(){ if(!ZSIG.on)return; var ws=ZSIG.ws(); if(!ws||!ws.playerState||!ws.wd)return; var ps=ws.playerState, cq=ps.completedQuests||[];
    for(var r=1;r<=4;r++){ var S=ZSIG.st(ps,r), M=ZSIG.met(ps,ws.wd,r), won=cq.indexOf('s'+r+'_tower')>=0;
      if(!ps.sigInit){ M.forEach(function(m,i){ if(m||won)S.q[i]=1; }); if(won)S.door=1; continue; }      /* a save from before: quietly */
      M.forEach(function(m,i){ if(m&&!S.q[i]){ S.q[i]=1; ZSIG._q.push([r,i]); } });
      ZSIG.hints(ps,ws.wd,r); }
    if(!ps.sigInit){ ps.sigInit=1; return; }
    if(ZSIG._q.length&&ZSIG.calm(ws)){ var a=ZSIG._q.shift(); ZSIG.pop(ps,a[0],a[1]); } },
  // the World is up and nothing else is on screen
  calm:function(ws){ try{ if(!game.scene.isActive('World')||(typeof ZDLG!=='undefined'&&ZDLG.open)||document.getElementById('zsig166'))return false; if(document.querySelector('.zhearth,.zrecap,#zload[style*="block"]'))return false; return !(typeof _PAUSE!=='undefined'&&_PAUSE.active); }catch(e){ return false; } },
  // the other side sites' guardians, falling, tell you where the quarter is (and taunt)
  hints:function(ps,wd,r){ var S=ZSIG.st(ps,r), sid=S.side, bc=ps.bonusCleared||[]; if(!sid)return;
    ZSIG.sides(wd,r).forEach(function(s){ if(s.id===sid||bc.indexOf(s.id)<0||S.hint[s.id])return; S.hint[s.id]=1; var keep=ZSIG.site(wd,sid), n=Object.keys(S.hint).length;
      var L=n===1?['A stone? You came all this way for a STONE? Ha… it was never here. '+ZSIG.nm(keep)+' keeps the quarter you want — and its keeper can never be beaten.','And the sea quarter sleeps on '+ZSIG.isle(r)+', with the beast that waits for you there…']
                 :['Still hunting the quarter? '+ZSIG.nm(keep)+'. Go on, then. Nobody comes back from '+ZSIG.nm(keep)+'.','…and '+ZSIG.isle(r)+' keeps the last one. You will never hold all four.'];
      if(typeof ZDLG!=='undefined'&&ZDLG.on){ L.forEach(function(t){ ZDLG.say('The fallen guardian of '+ZSIG.nm(s),t,{icon:'💀'}); }); }
      if(typeof ZEV!=='undefined')try{ ZEV.emit('sighint',{txt:'heard that '+ZSIG.nm(keep)+' holds a quarter of '+ZSIG.RN(r)+'\'s sigil stone'}); }catch(e){} }); },
  // the pop-up: the stone with the quarters you have, the new one flying into its place
  pic:function(r){ return 'sg_'+r+'_whole'; },
  pop:function(ps,r,qi,done){ if(typeof document==='undefined')return; var n=ZSIG.count(ps,r), d=document.createElement('div'); d.id='zsig166';
    d.innerHTML='<div class="zs-box"><small>'+ZSIG.RN(r)+'\'s sigil stone</small><canvas width="520" height="520"></canvas><h2>'+['The first','The second','The third','The fourth'][Math.max(0,n-1)]+' quarter</h2><p>'+ZSIG.why(r,qi)+'</p><b class="zs-n">'+n+' of 4</b><button>Onward</button></div>';
    (document.getElementById('app')||document.body).appendChild(d); ZSIG.css(); var cv=d.querySelector('canvas'), g=cv.getContext('2d'), t0=performance.now(), S=ZSIG.st(ps,r), fl=false;
    var draw=function(now){ if(!d.parentNode)return; var t=(now-t0)/1000; ZSIG.drawStone(g,520,r,S.q,qi,t); if(t>1.15&&!fl){ fl=true; d.classList.add('flash'); if(typeof ZSFX!=='undefined')try{ ZSFX.play('rune_wake'); }catch(e){} } if(t<4)requestAnimationFrame(draw); };
    requestAnimationFrame(draw); if(typeof ZSFX!=='undefined')try{ ZSFX.play('page'); }catch(e){}
    var close=function(){ d.classList.add('out'); setTimeout(function(){ d.remove(); if(done)done(); },350); document.removeEventListener('keydown',kd,true); }, kd=function(e){ if(e.key===' '||e.key==='Enter'||e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); close(); } };
    d.querySelector('button').onclick=close; setTimeout(function(){ document.addEventListener('keydown',kd,true); },900);
    if(n===4){ var ws=ZSIG.ws(); if(typeof ZEV!=='undefined')try{ ZEV.emit('sigil',{txt:'made '+ZSIG.RN(r)+'\'s sigil stone whole'}); }catch(e){} } },
  why:function(r,qi){ var ws=ZSIG.ws(), wd=ws&&ws.wd, T=wd&&ZSIG.site(wd,'s'+r+'_tower'); return ['The dungeon\'s guardian held it.','The mage tower gave it up.','Hidden in the side site, just as the guardians said.','The familiar isle\'s wave quarter.'][qi]+(T?' It fits the door of '+ZSIG.nm(T)+'.':''); },
  // the stone: the quarters held drawn whole, the rest a faint outline; the new quarter flies in from below and locks with a flash
  drawStone:function(g,W,r,Q,qi,t){ var Z=typeof ZScn!=='undefined'?ZScn:null, id=ZSIG.pic(r); g.clearRect(0,0,W,W); var cx=W/2, cy=W/2, R=W*0.42;
    var quad=function(i,dx,dy,k,a){ g.save(); g.globalAlpha=a; g.translate(cx+dx,cy+dy); g.scale(k,k); g.beginPath(); g.moveTo(0,0); var a0=[-Math.PI,-Math.PI/2,Math.PI/2,0][i]; g.arc(0,0,R*1.25,a0,a0+Math.PI/2); g.closePath(); g.clip();
      if(Z&&Z.has(id)){ var sz=Z.size(id,R*2); Z.draw(g,id,0,-R+sz.ay,R*2,{shadow:false}); } else { g.fillStyle=['#5fbf6a','#4fb6e8','#c8a870','#e8673a'][r-1]; g.beginPath(); g.arc(0,0,R,0,Math.PI*2); g.fill(); } g.restore(); };
    /* the quarters: 0 top-left (the dungeon), 1 top-right (the mage), 2 bottom-left (the side site), 3 bottom-right (the isle) — ordered as arcs from the left going round */
    var ORD=[0,1,3,2];
    g.save(); g.strokeStyle='rgba(160,240,255,0.35)'; g.lineWidth=3; g.setLineDash([8,8]); g.beginPath(); g.arc(cx,cy,R,0,Math.PI*2); g.stroke(); g.restore();
    for(var i=0;i<4;i++){ if(!Q[i]||i===qi)continue; quad(ORD[i],0,0,1,1); }
    if(qi!==undefined&&qi!==null){ var p=Math.min(1,t/1.15), e=1-Math.pow(1-p,3), a0=[-Math.PI*0.75,-Math.PI*0.25,Math.PI*0.75,Math.PI*0.25][ORD[qi]], off=(1-e)*W*0.55;
      quad(ORD[qi],Math.cos(a0)*off,Math.sin(a0)*off+(1-e)*W*0.2,1+(1-e)*0.5,Math.min(1,p*1.6));
      if(t>1.15&&t<2){ var f=1-(t-1.15)/0.85; g.save(); g.globalCompositeOperation='lighter'; var gr=g.createRadialGradient(cx,cy,R*0.2,cx,cy,R*1.2); gr.addColorStop(0,'rgba(190,250,255,'+(0.8*f)+')'); gr.addColorStop(1,'rgba(80,200,255,0)'); g.fillStyle=gr; g.fillRect(0,0,W,W); g.restore(); } } },
  css:function(){ if(document.getElementById('zsig166-css'))return; var st=document.createElement('style'); st.id='zsig166-css';
    st.textContent='#zsig166{position:fixed;inset:0;z-index:150;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,rgba(10,30,40,.86),rgba(2,4,8,.94));animation:zcpIn .4s ease-out;transition:opacity .35s}#zsig166.out{opacity:0}'+
      '#zsig166 .zs-box{text-align:center;color:#e8fbff;font:16px Georgia,serif;max-width:min(560px,92vw)}#zsig166 small{display:block;font:600 13px "Cinzel",Georgia,serif;letter-spacing:.14em;text-transform:uppercase;color:#8fe6f2}'+
      '#zsig166 canvas{width:min(360px,70vw);height:min(360px,70vw);display:block;margin:6px auto}#zsig166 h2{margin:4px 0;font:700 26px "Cinzel",Georgia,serif;color:#ffe08a}#zsig166 p{margin:6px 0 10px;color:#cfe6ee}'+
      '#zsig166 .zs-n{display:inline-block;padding:3px 14px;border-radius:12px;border:1px solid rgba(111,227,245,.6);color:#bff8ff;font:700 15px "Cinzel",Georgia,serif;margin-bottom:12px}#zsig166.flash .zs-n{animation:zsN 0.9s ease-out}@keyframes zsN{0%{box-shadow:0 0 0 0 rgba(111,227,245,.9);transform:scale(1.25)}100%{box-shadow:0 0 0 18px rgba(111,227,245,0);transform:scale(1)}}'+
      '#zsig166 button{display:block;margin:0 auto;font:700 15px "Cinzel",Georgia,serif;padding:8px 26px;border-radius:9px;border:1px solid #ffd84a;background:rgba(40,30,0,.6);color:#ffe27a;cursor:pointer}'+
      '#zsigdoor{position:fixed;inset:0;z-index:150;display:flex;align-items:center;justify-content:center;background:rgba(2,4,8,.92);transition:opacity .4s}#zsigdoor.out{opacity:0}#zsigdoor canvas{width:min(520px,80vw);height:min(520px,80vw)}#zsigdoor p{position:absolute;bottom:9vh;left:0;right:0;text-align:center;color:#ffe08a;font:700 22px "Cinzel",Georgia,serif;text-shadow:0 2px 8px #000}';
    document.head.appendChild(st); },
  // the door: the four quarters settle into its sockets, it opens, then the tower takes you in
  door:function(r,go){ var d=document.createElement('div'); d.id='zsigdoor'; d.innerHTML='<canvas width="640" height="640"></canvas><p>The four quarters turn in the door…</p>'; (document.getElementById('app')||document.body).appendChild(d); ZSIG.css();
    var cv=d.querySelector('canvas'), g=cv.getContext('2d'), Z=typeof ZScn!=='undefined'?ZScn:null, t0=performance.now(), went=false;
    var fin=function(){ if(went)return; went=true; d.classList.add('out'); setTimeout(function(){ d.remove();
      /* Dec 27 (R-411): while this scene showed, the World was paused; going in at once put it to sleep and, a step later, the pause's own end woke it
         again — the tower's floor started, was shut down behind it, and you stood outside the open door. The World runs again first, then you go in. */
      try{ _pauseSync(); }catch(e){} var t1=performance.now(), w=function(){ var ws=ZSIG.ws(), box=typeof ZDLG!=='undefined'&&ZDLG.open;      /* a box that opened meanwhile (Runa's word on a new realm) is read first */ if(ws&&ws.sys&&!ws.sys.isActive()&&(box?performance.now()-t1<120000:performance.now()-t1<1500)){ if(box)t1=Math.max(t1,performance.now()-1000); setTimeout(w,25); return; } go(); }; w(); },400); };
    var draw=function(now){ if(!d.parentNode)return; var t=(now-t0)/1000, W=640; g.clearRect(0,0,W,W); var open=t>2.2, id=open?'sg_door_open':'sg_door';
      if(Z&&Z.has(id)){ g.save(); g.globalAlpha=open?Math.min(1,(t-2.2)/0.5):1; var sz=Z.size(id,W*0.9); Z.draw(g,id,W/2,W*0.05+sz.ay,W*0.9,{shadow:false}); g.restore(); if(open&&t<2.7&&Z.has('sg_door')){ g.save(); g.globalAlpha=1-(t-2.2)/0.5; var s2=Z.size('sg_door',W*0.9); Z.draw(g,'sg_door',W/2,W*0.05+s2.ay,W*0.9,{shadow:false}); g.restore(); } }
      if(!open){ var e=Math.min(1,t/1.6), k=1.6-0.95*e; g.save(); g.translate(W/2,W*0.47); g.rotate((1-e)*Math.PI*1.5); g.globalAlpha=Math.min(1,t*2); if(Z&&Z.has(ZSIG.pic(r))){ var s3=Z.size(ZSIG.pic(r),W*0.3*k); Z.draw(g,ZSIG.pic(r),0,-W*0.15*k+s3.ay,W*0.3*k,{shadow:false}); } g.restore(); }
      if(t>1.6&&t<2.4){ var f=1-Math.abs(t-2)/0.4; g.save(); g.globalCompositeOperation='lighter'; g.fillStyle='rgba(150,240,255,'+(0.5*f)+')'; g.fillRect(0,0,W,W); g.restore(); }
      if(t<3.6)requestAnimationFrame(draw); else fin(); };
    requestAnimationFrame(draw); d.onclick=function(){ if(performance.now()-t0>1200)fin(); }; if(typeof ZSFX!=='undefined')try{ ZSFX.play('rune_wake'); }catch(e){} },
  // the Saga's steps for one realm, in place of "Unseal …: clear its three treasure sites"
  steps:function(ws,r,has){ var ps=ws.playerState, wd=ws.wd, S=ZSIG.st(ps,r), D=ZSIG.site(wd,'s'+r+'_dungeon'), sid=ZSIG.side(ps,wd,r), side=ZSIG.site(wd,sid), heard=Object.keys(S.hint).length>0||S.q[2];
    var mages=(typeof MAGE_TOWERS!=='undefined'?MAGE_TOWERS:[]).filter(function(M){ return (M.q||M[1])===r; }), mg=null; try{ mg=(wd.sites||[]).filter(function(s){ return s.mage&&s.section===r; }).sort(function(a,b){ var p=ws.player; return p?Math.hypot(a.tx*32-p.x,a.ty*32-p.y)-Math.hypot(b.tx*32-p.x,b.ty*32-p.y):0; })[0]; }catch(e){}
    var won=has('s'+r+'_tower'), RN=ZSIG.RN(r);
    return [{id:'sig'+r+'_1',r:r,t:'Sigil stone, quarter 1: defeat '+(D?ZSIG.nm(D):'the boss dungeon')+'\'s guardian',done:won||!!S.q[0],S:D},
      {id:'sig'+r+'_2',r:r,t:'Quarter 2: win any of '+RN+'\'s mage towers',done:won||!!S.q[1],S:mg},
      {id:'sig'+r+'_3',r:r,t:'Quarter 3: '+(heard&&side?'it lies in '+ZSIG.nm(side):'one of '+RN+'\'s three additional sites holds it — a secret their guardians hold'),done:won||!!S.q[2],S:heard?side:null},
      {id:'sig'+r+'_4',r:r,t:'Quarter 4, the wave quarter: find '+RN+'\'s familiar on '+ZSIG.isle(r),done:won||!!S.q[3],S:(wd.sites||[]).filter(function(s){ return s.type==='harbor'&&s.section===r&&!s.castle; })[0]||null}]; }
};
// ── the tower's door: four quarters, or it stays shut ──
(function(){ if(typeof _bossSiteGate!=='function')return; var g0=_bossSiteGate;
  _bossSiteGate=function(ps,site,sites){ if(ZSIG.on&&site&&site.boss&&site.type==='tower'&&ps&&(ps.completedQuests||[]).indexOf(site.id)<0){ var r=site.section, S=ZSIG.st(ps,r), n=ZSIG.count(ps,r);
      var left=[]; S.q.forEach(function(q,i){ if(!q)left.push({name:'quarter '+(i+1)+' ('+ZSIG.Q[i]+')'}); }); return {open:n>=4,need:4,done:n,left:left,sigil:true}; }
    return g0.apply(this,arguments); }; })();
(function(){ if(typeof WorldScene==='undefined')return; var P=WorldScene.prototype, e0=P._enterSite;
  P._enterSite=function(site){ var self=this, ps=this.playerState, a=arguments;
    if(ZSIG.on&&site&&site.boss&&site.type==='tower'&&ps&&(ps.completedQuests||[]).indexOf(site.id)<0){ var r=site.section, S=ZSIG.st(ps,r), n=ZSIG.count(ps,r);
      if(n<4){ if(!S.told&&typeof ZDLG!=='undefined'&&ZDLG.on){ S.told=1; var on=typeof ZOSW_NAME==='function'?ZOSW_NAME():'Master Oswin';
          ['The door is sealed with four sockets — a sigil stone in four quarters. Remember the old tale I told you by the fire? No? Listen, then.','The realm\'s dungeon guardian holds one. Any of its mage towers, another. One of the three side sites keeps the third — beat the other two and their guardians will brag about which.','And the last, the wave quarter, lies on the realm\'s familiar isle. Bring all four and the door will open for you. The journal keeps the count.'].forEach(function(t){ ZDLG.say(on,t,{id:'npc_guild',icon:'📜'}); }); }
        else showNotif('🔒 '+ZSIG.nm(site)+'\'s door has four sockets — '+n+' of 4 quarters of '+ZSIG.RN(r)+'\'s sigil stone. The journal (Q) says where the rest are.','#bff8ff');
        return; }
      if(!S.door){ S.door=1; ZSIG.door(r,function(){ e0.apply(self,a); }); return; } }
    return e0.apply(this,arguments); }; })();
// ── the journal's Saga ──
(function(){ if(typeof ZJOUR==='undefined'||!ZJOUR.steps)return; var s0=ZJOUR.steps;
  ZJOUR.steps=function(ws){ var L=s0.apply(this,arguments); if(!ZSIG.on)return L; ws=ws||ZJOUR.ws(); if(!ws||!ws.playerState)return L; var cq=ws.playerState.completedQuests||[], has=function(k){ return cq.indexOf(k)>=0; }, out=[];
    L.forEach(function(s){ var m=/^unseal(\d)$/.exec(s.id||''); if(m){ var r=+m[1]; ZSIG.steps(ws,r,has).forEach(function(x){ out.push(x); }); return; }
      if(/^dungeon\d$/.test(s.id||''))return;      /* the dungeon is quarter 1 now */
      var t=/^tower(\d)$/.exec(s.id||''); if(t){ s=Object.assign({},s,{t:'Set the four quarters in the door — '+s.t.charAt(0).toLowerCase()+s.t.slice(1)}); }
      out.push(s); });
    var cur=out.findIndex(function(s){ return !s.done; }); out.forEach(function(s,i){ s.n=i+1; s.cur=i===cur; s.state=s.done?'done':i===cur?'cur':(cur>=0&&i<=cur+2?'next':'later'); });
    return out; }; })();
if(typeof setInterval!=='undefined')setInterval(function(){ try{ ZSIG.tick(); }catch(e){ if(!ZSIG._w){ ZSIG._w=1; console.warn('ZSIG',e); } } },500);
if(typeof PAUSE_OVERLAYS!=='undefined'){ ['zsig166','zsigdoor'].forEach(function(k){ if(PAUSE_OVERLAYS.indexOf(k)<0)PAUSE_OVERLAYS.push(k); }); }
// ── the Tome: a Sigils entry for each realm (its stone, the quarters held, where the rest are, the hints heard) ──
(function(){ if(typeof Tome==='undefined')return; var ids=['pl_sig_1','pl_sig_2','pl_sig_3','pl_sig_4'], R=function(id){ return +id.slice(-1); };
  var l0=Tome.list, e0=Tome.entry, p0=Tome.pic, q0=Tome.qOf;
  Tome.list=function(cat){ var L=l0.apply(this,arguments); return (ZSIG.on&&cat==='place')?L.concat(ids.filter(function(k){ return L.indexOf(k)<0; })):L; };
  Tome.entry=function(cat,id){ if(ZSIG.on&&cat==='place'&&ids.indexOf(id)>=0){ var r=R(id), ps=(Tome.ps&&Tome.ps())||{}, S=ZSIG.st(ps,r), ws=ZSIG.ws(), wd=ws&&ws.wd, side=wd&&ZSIG.site(wd,S.side), heard=Object.keys(S.hint).length>0||S.q[2];
      var L=[['The stone',ZSIG.count(ps,r)+' of 4 quarters'+(S.door?' — set in the tower\'s door':'')]];
      /* Jan 1 (Kris: "it should say quarter 1, not quarter 2 for the mage tower, and let's show the first 4 quests for the first 4 quarters"): the quarters are
         numbered in the order you win them - a mage tower 1, the side site 2, the familiar isle 3, the boss dungeon's guardian 4 (S.q keeps its old slots) */
      [[1,'A mage tower'],[2,'A side site'+(heard&&side?': '+ZSIG.nm(side):' (the other guardians will say which)')],[3,'The familiar isle: '+ZSIG.isle(r)],[0,'The boss dungeon\'s guardian']].forEach(function(a,i){ L.push(['Quarter '+(i+1),(S.q[a[0]]?'✓ ':'')+a[1]]); });
      return {name:ZSIG.RN(r)+'\'s sigil stone',sub:'Place',hint:'The door of '+ZSIG.RN(r)+'\'s tower',lines:L}; } return e0.apply(this,arguments); };
  Tome.pic=function(cat,id,e,em){ if(ZSIG.on&&cat==='place'&&ids.indexOf(id)>=0){ var u=typeof ZHUD!=='undefined'&&ZHUD.pic?ZHUD.pic(ZSIG.pic(R(id))):null; if(u)return '<img src="'+u+'" alt="" style="width:'+(em*1.9)+'em;height:'+(em*1.9)+'em;object-fit:contain">'; } return p0.apply(this,arguments); };
  Tome.qOf=function(cat,id,e){ if(ZSIG.on&&cat==='place'&&ids.indexOf(id)>=0)return R(id); return q0?q0.apply(this,arguments):0; };
  setInterval(function(){ try{ var ps=Tome.ps&&Tome.ps(); if(!ps||!ps.sig||!Tome.book)return; var b=Tome.book(); if(!b)return; b.place=b.place||{}; for(var r=1;r<=4;r++){ var S=ps.sig[r]; if(S&&(S.q.some(Boolean)||S.told)&&!b.place['pl_sig_'+r])b.place['pl_sig_'+r]=Date.now(); } }catch(e){} },3000); })();
