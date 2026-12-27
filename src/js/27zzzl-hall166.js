// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzl-hall166.js — round 166: the Hall of Deeds' altar and tapestry (Kris: "the different difficulties of adventure sites that have
// ║ been completed needs to show up differently as it just awkwardly hovers in the air and over the hero. Let's remake the altar to be wider
// ║ so we can have up to 4 different trophies sitting on it, and then we can have numbers above each of them for how many we've done of that
// ║ difficulty. if 0, just show the symbol like it is now. if 1, show the trophy. then for each 5 you have of that trophy, make a bigger and
// ║ more elaborate version of the trophy … I also want to be able to click on each of the tapestry images to see the details about that
// ║ adventure site and the stats for when i beat it").
// ║  · The altar: one wide stone altar (painting asked, r166: gl_altar4) with four places — Hearthside, Wayfarer, Shieldbearer, Ragnarök.
// ║    0 cleared: the difficulty's mark, faint. 1–4: its trophy. 5–9, 10–14, 15–19, 20+: four grander trophies (gl_cup_<d>_<1..5>, asked).
// ║    The count stands over each trophy. The floating line of counts over the hero is gone.
// ║  · Every boss beaten in a site is now written down: the date, the game day, the difficulty, the time it took, the gold and XP it gave,
// ║    the floors (ps.deeds[site id]).
// ║  · Click a roundel on the tapestry (or a card in the tapestry view) for the site's own card: its picture, realm, kind, floors, the
// ║    marks won and each clear's record.
// ═══════════════════════════════════════════════════════════════════════
var ZH166={ on:true, DN:['Hearthside','Wayfarer','Shieldbearer','Ragnarök'], ALT:[767,372], W:500, GAP:116,
  tier:function(n){ return n<=0?0:Math.min(5,1+Math.floor(n/5)); },
  cup:function(d,t){ return 'gl_cup_'+(d+1)+'_'+t; },
  fmt:function(s){ s=Math.round(s||0); var m=Math.floor(s/60); return m+':'+('0'+(s%60)).slice(-2); },
  kind:function(s){ return s.mage?'Mage tower':s.castle?'Island castle':s.type==='harbor'?'Familiar isle':s.boss?(s.type==='tower'?'Realm tower':'Realm dungeon'):s.bonus?'Side site':(s.type==='tower'?'Tower':'Dungeon'); },
  // a clear, written down as the guardian falls
  note:function(sc){ try{ var S=sc._site, ws=sc.worldScene, ps=ws&&ws.playerState; if(!S||!ps||sc._zEcho||(sc._inspect&&sc._inspect.from==='echo'))return; var R=typeof ZECO!=='undefined'?ZECO.run:null, g=0;
      if(R&&R.gold)Object.keys(R.gold).forEach(function(k){ g+=R.gold[k]||0; });
      var D=ps.deeds||(ps.deeds={}), L=D[S.id]||(D[S.id]=[]); L.push({d:typeof ZR151!=='undefined'?ZR151.lv():1,at:Date.now(),day:Math.floor(ps.gday||0)+1,secs:R?Math.round((Date.now()-R.t0)/1000):0,gold:g,xp:R?Math.round(R.xp||0):0,fl:sc.maxFloors||0,lv:ps.level||1});
      if(L.length>12)L.splice(0,L.length-12); }catch(e){ console.warn('deeds',e); } },
  // the card for one site
  card:function(ws,s){ if(typeof document==='undefined'||!s)return; var ps=ws.playerState, G=(ps.glory||{})[s.id]||[], C=(ps.siteClears||{})[s.id]||0, L=((ps.deeds||{})[s.id]||[]).slice().reverse(), u=typeof ZSS152!=='undefined'?ZSS152.pic(ws,s):null;
    var RN=typeof WM_REGION_NAMES!=='undefined'?WM_REGION_NAMES:{}, E=function(x){ return String(x==null?'':x).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }, old=document.getElementById('zh166c'); if(old)old.remove();
    var d=document.createElement('div'); d.id='zh166c';
    d.innerHTML='<div class="zhd-b"><button class="zhd-x" title="Close">✕</button><div class="zhd-top">'+(u?'<img src="'+u+'" alt="">':'')+'<div><small>'+E(RN[s.section]||('Realm '+(s.section||1)))+' · '+E(ZH166.kind(s))+(s.floors?' · '+s.floors+' floor'+(s.floors>1?'s':''):'')+'</small><h2>'+E(typeof ZGR153!=='undefined'?ZGR153.nm(s):s.name)+'</h2>'+
      '<div class="zhd-m">'+(G.length?G.slice().sort().map(function(x){ return (typeof ZGLORY!=='undefined'?ZGLORY.mark(x+1,26):'')+' <span>'+ZH166.DN[x]+'</span>'; }).join(' &nbsp; '):'<span class="zhd-no">Not yet cleared</span>')+'</div>'+(C?'<div class="zhd-c">Cleared '+C+' time'+(C>1?'s':'')+'</div>':'')+'</div></div>'+
      (L.length?'<table><thead><tr><th>When</th><th>Difficulty</th><th>Time</th><th>Gold</th><th>XP</th><th>Level</th></tr></thead><tbody>'+L.map(function(r){ var dt=new Date(r.at); return '<tr><td>'+E(dt.toLocaleDateString())+' · day '+r.day+'</td><td>'+(typeof ZGLORY!=='undefined'?ZGLORY.mark((r.d||0)+1,18):'')+' '+E(ZH166.DN[r.d]||'')+'</td><td>'+ZH166.fmt(r.secs)+'</td><td>'+(r.gold||0)+'</td><td>'+(r.xp||0)+'</td><td>'+(r.lv||'')+'</td></tr>'; }).join('')+'</tbody></table>'
        :(G.length?'<p class="zhd-no">Cleared before the Hall kept its records — your next clear is written here.</p>':''))+'</div>';
    document.body.appendChild(d); ZH166.css(); var close=function(){ d.remove(); document.removeEventListener('keydown',k,true); }, k=function(e){ if(e.key==='Escape'||e.key==='Tab'){ e.preventDefault(); e.stopPropagation(); close(); } };
    d.querySelector('.zhd-x').onclick=close; d.addEventListener('click',function(e){ if(e.target===d)close(); }); document.addEventListener('keydown',k,true); },
  css:function(){ if(document.getElementById('zh166-css'))return; var st=document.createElement('style'); st.id='zh166-css';
    st.textContent='#zh166c{position:fixed;inset:0;z-index:2100;display:flex;align-items:center;justify-content:center;background:rgba(6,4,8,.78)}#zh166c .zhd-b{position:relative;width:min(720px,92vw);max-height:86vh;overflow:auto;background:linear-gradient(180deg,#22161e,#140e14);border:1px solid #c8a050;border-radius:14px;padding:18px 20px;color:#eee;font:14px "Segoe UI",sans-serif;box-shadow:0 10px 40px #000}'+
      '#zh166c .zhd-x{position:absolute;top:10px;right:10px;border:1px solid #6a5a4a;background:#2a1e24;color:#ffe9a8;border-radius:8px;width:30px;height:30px;cursor:pointer}#zh166c .zhd-top{display:flex;gap:16px;align-items:center}#zh166c .zhd-top img{width:120px;height:120px;object-fit:contain;border-radius:50%;background:#2a1a28;border:2px solid #c8a050}'+
      '#zh166c small{color:#c8b8ff;letter-spacing:.06em}#zh166c h2{margin:2px 0 8px;font:700 24px "Cinzel",Georgia,serif;color:#ffe9a8}#zh166c .zhd-m span{color:#e8d8b0;font-size:13px}#zh166c .zhd-c{margin-top:6px;color:#aab}#zh166c .zhd-no{color:#998}'+
      '#zh166c table{width:100%;border-collapse:collapse;margin-top:14px}#zh166c th,#zh166c td{text-align:left;padding:6px 6px;border-top:1px solid #3a2a30}#zh166c th{color:#c8a050;font-weight:600}';
    document.head.appendChild(st); } };
// the record, as each guardian falls
setTimeout(function(){ if(typeof DungeonScene==='undefined')return; var D=DungeonScene.prototype, b0=D._onBossDefeated; if(!b0)return; D._onBossDefeated=function(){ var r=b0.apply(this,arguments); if(ZH166.on&&this._bossDefeated)ZH166.note(this);      /* Dec 27 (R-402): not at the end of a phase */ return r; }; },0);
// the altar and the clickable tapestry in the room
setTimeout(function(){ if(typeof GloryRoomScene==='undefined')return; var P=GloryRoomScene.prototype, t0=P._tapestry, p0=P._pedestal;
  if(typeof ZGR153!=='undefined'){ ZGR153.SOLID=ZGR153.SOLID.map(function(R){ return (R[0]===690&&R[1]===240)?[ZH166.ALT[0]-ZH166.W/2-6,250,ZH166.ALT[0]+ZH166.W/2+6,ZH166.ALT[1]+14]:R; }); }
  P._pedestal=function(){ if(!ZH166.on)return p0.apply(this,arguments); var self=this, Z=typeof _scn==='function'?_scn():null, ps=this.worldScene.playerState, n=typeof ZGLORY!=='undefined'?ZGLORY.tally(ps.glory):[0,0,0,0], A=ZH166.ALT;
    if(Z&&Z.has('gl_altar4')){ var al=Z.image(this,'gl_altar4',A[0],A[1]+10,1,A[1]-40,{shadow:false}); if(al){ var k=(ZH166.W+40)/(al._zw||al.displayWidth); al.setScale(al.scaleX*k); } }
    else { var g=this.add.graphics().setDepth(A[1]-40); g.fillStyle(0x000000,0.35).fillEllipse(A[0],A[1]+12,ZH166.W+40,26); g.fillStyle(0x4a4e58,1).fillRoundedRect(A[0]-ZH166.W/2,A[1]-44,ZH166.W,52,8); g.fillStyle(0x6c727e,1).fillRoundedRect(A[0]-ZH166.W/2-8,A[1]-52,ZH166.W+16,14,6);
      g.lineStyle(2,0xc8a050,0.7).strokeRoundedRect(A[0]-ZH166.W/2-8,A[1]-52,ZH166.W+16,14,6); for(var i=0;i<4;i++){ var x=A[0]+(i-1.5)*ZH166.GAP; g.lineStyle(1.5,0x8fe6f2,0.5).strokeCircle(x,A[1]-18,14); } }
    for(var d=0;d<4;d++){ (function(d){ var x=A[0]+(d-1.5)*ZH166.GAP, top=A[1]-52, c=n[d]||0, t=ZH166.tier(c), id=t?ZH166.cup(d,t):null, h=t?54+t*10:34, pic=null;
        if(id&&Z&&Z.has(id)){ pic=Z.image(self,id,x,top+2,1,A[1]-38,{shadow:false}); if(pic){ var kk=h/(pic._zh||pic.displayHeight); pic.setScale(pic.scaleX*kk); } }
        else if(Z&&Z.has('glory_a'+(d+1))){ var sz=t?40*(1+0.18*(t-1)):34; pic=Z.image(self,'glory_a'+(d+1),x,top+2,1,A[1]-38,{shadow:false}); if(pic){ var k3=sz/(pic._zw||pic.displayWidth); pic.setScale(pic.scaleX*k3); pic.setAlpha(t?1:0.4); h=pic.displayHeight; }
          if(t){ var rg=self.add.graphics().setDepth(A[1]-39); for(var q=0;q<t;q++)rg.lineStyle(2,0xe8c878,0.25+0.12*q).strokeCircle(x,top+2-h/2,sz*0.62+q*4); if(t>=3)self.tweens.add({targets:rg,alpha:0.5,duration:1400,yoyo:true,repeat:-1}); } }
        if(c>0)domText(self,x,top-h-6,String(c),{fontSize:'15px',color:'#ffe9a8',fontFamily:'"Eagle Lake","Cinzel",Georgia,serif',stroke:'#000',strokeThickness:4}).setOrigin(0.5,1).setDepth(9400);
        var hz=self.add.zone(x,top-h/2,Math.max(60,h),h+20).setInteractive({useHandCursor:true}); var hv=function(){ return self._hv||(self._hv=domText(self,0,0,'',{fontSize:'12px',color:'#ffe9a8',fontFamily:'Segoe UI',stroke:'#000',strokeThickness:3}).setOrigin(0.5,1).setDepth(9500)); }; hz.on('pointerover',function(){ hv().setText(ZH166.DN[d]+': '+c+' site'+(c===1?'':'s')+(t?' · trophy '+t+' of 5':'')).setPosition(x,top-h-30).setVisible(true); }); hz.on('pointerout',function(){ hv().setVisible(false); }); })(d); } };
  P._tapestry=function(){ var r=t0.apply(this,arguments); if(!ZH166.on)return r; try{ var self=this, S=this._sites(), T=ZGR153.TAP, n=Math.max(1,S.length), cols=Math.ceil(Math.sqrt(n*(T[2]-T[0])/(T[3]-T[1]))), rows=Math.ceil(n/cols), cw=(T[2]-T[0])/cols, ch=(T[3]-T[1])/rows, rr=Math.min(cw,ch)*0.36;
      var big=self.add.zone((T[0]+T[2])/2,(T[1]+T[3])/2,T[2]-T[0],T[3]-T[1]).setInteractive({useHandCursor:true}).setDepth(-1); big.on('pointerdown',function(){ ZGR153.view(self.worldScene); });      /* Kris: "you should be able to zoom into the tapestry by clicking on it" */
      S.forEach(function(s,i){ var cx=T[0]+cw*(i%cols+0.5), cy=T[1]+ch*(Math.floor(i/cols)+0.5), z=self.add.zone(cx,cy,rr*2.2,rr*2.2).setInteractive({useHandCursor:true}).setDepth(1); z.on('pointerdown',function(p,lx,ly,ev){ if(ev&&ev.stopPropagation)ev.stopPropagation(); ZH166.card(self.worldScene,s); }); }); }catch(e){ console.warn('tapestry clicks',e); } return r; };
},0);
// the tapestry view: each card opens the site's card
setTimeout(function(){ if(typeof ZGR153==='undefined'||!ZGR153.view)return; var v0=ZGR153.view; ZGR153.view=function(ws){ var r=v0.apply(this,arguments); try{ var o=document.getElementById('gr153v'); if(!o)return r; var S=ZGLORY.sites(ws.wd), by={}; S.forEach(function(s){ (by[s.section||1]=by[s.section||1]||[]).push(s); }); var flat=[]; Object.keys(by).forEach(function(q){ by[q].forEach(function(s){ flat.push(s); }); });
    var cards=o.querySelectorAll('div[style*="grid-template-columns"] > div'); [].forEach.call(cards,function(c,i){ var s=flat[i]; if(!s)return; c.style.cursor='pointer'; c.title='The record of '+ZGR153.nm(s); c.addEventListener('click',function(e){ e.stopPropagation(); ZH166.card(ws,s); }); }); }catch(e){ console.warn('tapestry view',e); } return r; }; },0);
