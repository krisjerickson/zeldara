// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzh-marks147.js — round 147: telling the realm's own sites from the side adventures (doc 106; Kris picked all five, A–E).
// ║  A  A beacon: the realm's tower and dungeon fly the realm's great banner and send up a soft column of light at night (until cleared).
// ║  B  Map markers: a large gold crowned marker for the two realm sites, a small silver rune marker for side adventures, violet for mage
// ║     towers, an anchor for harbors; a legend on the big map (drawn in 21-ui's _wmDrawView through ZMARK147).
// ║  C  Words at the door: the site's label and the loading card say what it is ("the realm's tower: needed to go on" / "a side adventure").
// ║  D  Grander entrances: the eight realm sites get their own gilded painted entrance (en_grand_<design>, a paint wave); a gold glow until then.
// ║  E  The journal: "Next on your path" only ever points at the realm's sites; the side adventures are listed apart, each with its reward.
// ═══════════════════════════════════════════════════════════════════════
var ZMARK147={ on:true,
  realm:function(s){ return !!(s&&s.boss&&(s.type==='tower'||s.type==='dungeon')); },
  side:function(s){ return !!(s&&s.bonus&&(s.type==='tower'||s.type==='dungeon')); },
  COL:{1:'#7ad06a',2:'#5ab8f0',3:'#d8a060',4:'#ff7a40'},
  // ── B: the markers ──
  draw:function(ctx,S,px,py,r,q,big){ if(!ZMARK147.on)return false; var k=ZMARK147.realm(S)?'realm':ZMARK147.side(S)?'side':S.mage?'mage':S.type==='harbor'?'harbor':null; if(!k)return false;
    var R=big?(k==='realm'?11:k==='side'?6.5:8):(k==='realm'?7:k==='side'?4:5);
    ctx.save(); ctx.lineWidth=q?2.5:1.6;
    if(k==='realm'){ ctx.fillStyle='rgba(40,26,4,.85)'; ctx.beginPath(); ctx.arc(px,py,R,0,Math.PI*2); ctx.fill(); ctx.strokeStyle=q?'#ffff44':'#ffd24a'; ctx.stroke();
      // the crown
      var cy=py-R-1, w=R*1.3; ctx.fillStyle='#ffd24a'; ctx.strokeStyle='#3a2604'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(px-w/2,cy); ctx.lineTo(px-w/2,cy-R*0.55); ctx.lineTo(px-w/4,cy-R*0.25); ctx.lineTo(px,cy-R*0.7); ctx.lineTo(px+w/4,cy-R*0.25); ctx.lineTo(px+w/2,cy-R*0.55); ctx.lineTo(px+w/2,cy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.font=(big?11:7)+'px serif'; ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(S.type==='tower'?'🗼':'⚔️',px,py+1); }
    else if(k==='side'){ ctx.fillStyle='rgba(20,24,30,.8)'; ctx.beginPath(); ctx.moveTo(px,py-R); ctx.lineTo(px+R,py); ctx.lineTo(px,py+R); ctx.lineTo(px-R,py); ctx.closePath(); ctx.fill(); ctx.strokeStyle=q?'#ffff44':'#d8e0ec'; ctx.stroke();
      ctx.strokeStyle='#d8e0ec'; ctx.lineWidth=1.2; ctx.beginPath(); ctx.moveTo(px-R*0.15,py-R*0.5); ctx.lineTo(px-R*0.15,py+R*0.5); ctx.moveTo(px-R*0.15,py-R*0.5); ctx.lineTo(px+R*0.3,py-R*0.2); ctx.lineTo(px-R*0.15,py); ctx.lineTo(px+R*0.3,py+R*0.5); ctx.stroke(); }
    else if(k==='mage'){ ctx.fillStyle='rgba(30,12,44,.85)'; ctx.beginPath(); ctx.arc(px,py,R,0,Math.PI*2); ctx.fill(); ctx.strokeStyle=q?'#ffff44':'#c080ff'; ctx.stroke(); ctx.font=(big?9:6)+'px serif'; ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('🔮',px,py+1); }
    else { ctx.fillStyle='rgba(6,20,32,.85)'; ctx.beginPath(); ctx.arc(px,py,R,0,Math.PI*2); ctx.fill(); ctx.strokeStyle=q?'#ffff44':'#8ad0ff'; ctx.stroke();
      ctx.strokeStyle='#cfeaff'; ctx.lineWidth=1.3; ctx.beginPath(); ctx.moveTo(px,py-R*0.55); ctx.lineTo(px,py+R*0.5); ctx.moveTo(px-R*0.35,py-R*0.25); ctx.lineTo(px+R*0.35,py-R*0.25); ctx.moveTo(px-R*0.5,py+R*0.15); ctx.quadraticCurveTo(px,py+R*0.85,px+R*0.5,py+R*0.15); ctx.stroke(); }
    ctx.restore(); return true; },
  legend:function(ctx,cw,ch){ if(!ZMARK147.on)return; var L=[['realm','The realm\'s tower and dungeon — needed to go on'],['side','A side adventure'],['mage','A mage tower'],['harbor','A harbor']], x=12, y=ch-12-L.length*20;
    ctx.save(); ctx.fillStyle='rgba(10,8,6,.72)'; ctx.fillRect(x-6,y-14,300,L.length*20+10); ctx.font='600 12px "Segoe UI",sans-serif'; ctx.textAlign='left'; ctx.textBaseline='middle';
    L.forEach(function(r,i){ var yy=y+i*20; ZMARK147.draw(ctx,{boss:r[0]==='realm',bonus:r[0]==='side',type:r[0]==='harbor'?'harbor':'tower',mage:r[0]==='mage'?1:0},x+10,yy,8,false,true); ctx.fillStyle='#f4ead0'; ctx.fillText(r[1],x+28,yy); }); ctx.restore(); },
  // ── A: the beacon ──
  colTex:function(sc){ var k='zmark_col'; if(!sc.textures.exists(k)){ var cv=mkCanvas(64,512), g=cv.getContext('2d'); for(var y=0;y<512;y++){ var a=Math.pow(y/512,1.6); var gr=g.createLinearGradient(0,0,64,0); gr.addColorStop(0,'rgba(255,255,255,0)'); gr.addColorStop(0.5,'rgba(255,255,255,'+(a*0.9)+')'); gr.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=gr; g.fillRect(0,y,64,1); } sc.textures.addCanvas(k,cv); } return k; },
  banTex:function(sc,r){ var k='zmark_ban_'+r; if(!sc.textures.exists(k)){ var cv=mkCanvas(44,104), g=cv.getContext('2d'), col=ZMARK147.COL[r]||'#ffd24a'; g.fillStyle='#3a2a18'; g.fillRect(20,6,4,98); g.fillStyle='#c8a050'; g.beginPath(); g.arc(22,6,4,0,7); g.fill();
      g.fillStyle=col; g.beginPath(); g.moveTo(24,10); g.lineTo(42,12); g.lineTo(42,58); g.lineTo(33,50); g.lineTo(24,58); g.closePath(); g.fill(); g.fillStyle='rgba(0,0,0,0.25)'; g.fillRect(24,10,3,48);
      g.fillStyle='#ffd24a'; g.beginPath(); g.moveTo(27,32); g.lineTo(27,24); g.lineTo(30,28); g.lineTo(33,22); g.lineTo(36,28); g.lineTo(39,24); g.lineTo(39,32); g.closePath(); g.fill(); sc.textures.addCanvas(k,cv); } return k; },
  beacons:function(ws){ if(!ZMARK147.on||!ws||!ws.siteObjs)return; var T=typeof TILE!=='undefined'?TILE:32, Z=typeof _scn==='function'?_scn():null; ws._zmB=[];
    ws.siteObjs.forEach(function(O){ var s=O.s; if(!ZMARK147.realm(s))return; var fx=(s.tx+1.5)*T, fy=(s.ty+3)*T, r=s.section||1, dep=typeof WR_DEPTH==='function'?WR_DEPTH(fy)+0.0002:6;
      var ban=null; try{ if(Z&&_zsKnown('wb_banner_'+r))ban=Z.image(ws,'wb_banner_'+r,fx+48,fy-2,Z.K,dep,{shadow:false}); }catch(e){}
      if(!ban)ban=ws.add.image(fx+48,fy-2,ZMARK147.banTex(ws,r)).setOrigin(0.5,1).setDepth(dep); ws.tweens.add({targets:ban,angle:{from:-1.5,to:1.5},duration:1800+r*170,yoyo:true,repeat:-1,ease:'Sine.inOut'});
      var col=ws.add.image(fx,fy-20,ZMARK147.colTex(ws)).setOrigin(0.5,1).setBlendMode(Phaser.BlendModes.ADD).setTint(hexNum(ZMARK147.COL[r]||'#ffd24a')).setScale(1.3,1.6).setAlpha(0).setDepth(9000);
      ws._zmB.push({s:s,col:col,ban:ban}); }); },
  tickB:function(ws){ if(!ws._zmB)return; var n=ws._night||0, cq=(ws.playerState&&ws.playerState.completedQuests)||[], t=Date.now()/1000;
    ws._zmB.forEach(function(B,i){ var done=cq.indexOf(B.s.id)>=0; B.col.setAlpha(done?0:(0.05+0.38*n)*(0.85+0.15*Math.sin(t*0.8+i))); }); },
  // ── C: the words ──
  words:function(s){ return typeof ZS147!=='undefined'?ZS147.word(s):''; }
};
// A: up with the world; the column breathes with the night
if(typeof WorldScene!=='undefined'){ var _zm147c=WorldScene.prototype.create; WorldScene.prototype.create=function(){ var r=_zm147c.apply(this,arguments); try{ if(typeof ZS147!=='undefined')ZS147.patchWorld(this.wd); ZMARK147.beacons(this); }catch(e){ if(typeof console!=='undefined')console.warn('beacons',e&&e.message); } return r; };
  var _zm147u=WorldScene.prototype.update; WorldScene.prototype.update=function(t,dt){ var r=_zm147u.apply(this,arguments); try{ if(!this._zmT||t-this._zmT>150){ this._zmT=t; ZMARK147.tickB(this); } }catch(e){} return r; }; }
// C: the label at the door, and the time it takes
if(typeof ZSITET!=='undefined'){ var _zm147t=ZSITET.tag; ZSITET.tag=function(s,ps){ var w=ZMARK147.on?ZMARK147.words(s):''; return (w?' — '+w:'')+_zm147t.apply(this,arguments); };
  var _zm147e=ZSITET.est; ZSITET.est=function(s){ var e=typeof ZS147!=='undefined'&&ZS147.on?ZS147.est(s):null; return e||_zm147e.apply(this,arguments); }; }
// C: the loading card
if(typeof ZLOADS!=='undefined'){ var _zm147l=ZLOADS.show; ZLOADS.show=function(key,data){ var r=_zm147l.apply(this,arguments); try{ var s=data&&data.site, w=ZMARK147.words(s); if(w&&(!data.floor)){ var el=document.querySelector('#zload .zl-name'); if(el&&!el.parentNode.querySelector('.zl-kind')){ var d=document.createElement('div'); d.className='zl-kind'; d.textContent=w.charAt(0).toUpperCase()+w.slice(1); d.style.cssText='font:600 15px "Segoe UI",sans-serif;color:'+(ZMARK147.realm(s)?'#ffd24a':'#d8e0ec')+';margin-top:4px;letter-spacing:.04em;text-shadow:0 1px 3px #000'; el.parentNode.insertBefore(d,el.nextSibling); } } }catch(e){} return r; }; }
// D: the realm's own entrances (painted wave), a gold glow at their foot until then
if(typeof _wsSiteArt==='function'){ var _zm147a=_wsSiteArt; _wsSiteArt=function(scene,s){ try{ if(ZMARK147.on&&ZMARK147.realm(s)){ var Z=_scn(), id='en_grand_'+s.design, T=typeof TILE!=='undefined'?TILE:32, fx=(s.tx+1.5)*T, fy=(s.ty+3)*T-2;
        if(Z&&_zsKnown(id)){ var zi=Z.image(scene,id,fx,fy+1,Z.KB,WR_DEPTH(fy)); if(zi){ _wsGlow(scene,fx,fy-zi._zh*0.4,60,ZMARK147.COL[s.section]||'#ffd24a',0.35,{pulse:true}); return zi; } }
        var im=_zm147a.apply(this,arguments); _wsGlow(scene,fx,fy-6,64,'#ffd24a',0.28,{pulse:true}); return im; } }catch(e){} return _zm147a.apply(this,arguments); }; }
// E: what a side adventure gives (its relic for the hall), the side adventures apart in the map's panel and in the journal
if(typeof _wmGives==='function'){ var _zm147g=_wmGives; _wmGives=function(S){ try{ if(ZMARK147.on&&ZMARK147.side(S)&&typeof SITE_RELICS!=='undefined'&&SITE_RELICS[S.design])return 'relic: '+SITE_RELICS[S.design]; }catch(e){} return _zm147g.apply(this,arguments); }; }
ZMARK147.sideList=function(ws){ var ps=ws&&ws.playerState, wd=ws&&ws.wd; if(!ps||!wd)return {L:[],all:0}; var ul=ps.unlockedSections||[1], cl=ps.bonusCleared||[], ex=function(S){ return typeof _wmExplored!=='function'||_wmExplored(ps,S.tx+1.5,S.ty+1.5); };
  var all=(wd.sites||[]).filter(function(S){ return ZMARK147.side(S)&&ul.indexOf(S.section)>=0; }), L=all.filter(ex).map(function(S){ var R=(typeof WM_REGION_NAMES!=='undefined'&&WM_REGION_NAMES[S.section])||''; var e=typeof ZS147!=='undefined'?ZS147.est(S):null;
    return {S:S,id:'side_'+S.id,t:(typeof _siteLabel==='function'?_siteLabel(S):S.name),sub:R+' · '+(_wmGives(S)||'treasure')+(e?' · about '+e+' min':''),done:cl.indexOf(S.id)>=0}; }); return {L:L,all:all.length}; };
if(typeof ZJOUR!=='undefined'&&ZJOUR.side){ var _zm147j=ZJOUR.side; ZJOUR.side=function(ws){ var G=_zm147j.apply(this,arguments); try{ if(ZMARK147.on){ var X=ZMARK147.sideList(ws); if(X.all)G.unshift({n:'Side adventures',L:X.L.map(function(q){ return {id:q.id,t:q.t,sub:q.sub,done:q.done}; }),all:X.all}); } }catch(e){} return G; }; }
if(typeof ZQMAP!=='undefined'&&ZQMAP.html){ var _zm147h=ZQMAP.html; ZQMAP.html=function(ws){ var h=_zm147h.apply(this,arguments); try{ ws=ws||ZQMAP.ws(); var X=ZMARK147.sideList(ws), L=X.L.filter(function(q){ return !q.done; }); if(L.length){ var b='<h4>Side adventures <span class="wmq-n">'+L.length+'</span></h4>'; L.slice(0,8).forEach(function(q){ b+='<div class="wmq"><b class="wmq-k">·</b><span class="wmq-t">'+q.t+'<small>'+q.sub+'</small></span><button class="wmq-go" data-x="'+(q.S.tx+1.5)+'" data-y="'+(q.S.ty+1.5)+'" title="Show on the map">📍</button></div>'; }); h=h.replace('<button class="wmq-j">',b+'<button class="wmq-j">'); } }catch(e){} return h; }; }
// the Tome: what each site is, and how long
if(typeof Tome!=='undefined'&&Tome.entry){ var _zm147te=Tome.entry; Tome.entry=function(cat,id){ var E=_zm147te.apply(this,arguments); try{ if(E&&E.lines&&cat==='place'&&/^site_/.test(id)&&typeof ZS147!=='undefined'){ var sid=id.slice(5), ws=typeof ZQMAP!=='undefined'&&ZQMAP.ws?ZQMAP.ws():null, S=ws&&ws.wd&&(ws.wd.sites||[]).find(function(x){ return x.id===sid; });
      if(S){ var w=ZS147.word(S), n=ZS147.floors(S), e=ZS147.est(S); if(w)E.lines.push(['What it is',w.charAt(0).toUpperCase()+w.slice(1)+(n?' · '+n+' floor'+(n>1?'s':'')+(e?', about '+e+' minutes':''):'')]);
        var RC=ZS147.REC[S.design]; if(RC&&ZS147.DONE[S.design])E.lines.push(['Its secrets',{wake:RC.obj==='dancer'?'Free the court\'s dancers to open each stair':'Wake the silver birches to open each stair',verse:'Find the three lost verses',lever:'Turn the gatehouse winches',order:'Step on the singing caps in order'}[RC.main]+(RC.key?'; '+RC.key.n+' is on the first floor':'')+'. Every floor hides a room behind a cracked wall, and a trap with a rune-stone that stills it.']); } } }catch(e){} return E; }; }
