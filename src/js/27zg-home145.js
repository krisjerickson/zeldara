// ═══════════════════════════════════════════════════════════════════════
// ║ 27zg-home145.js — round 145: YOUR HOME, TWO ROOMS, AND ROOMS THAT CHANGE WITH THE SEASONS (Kris: "I also want you home to have 2 rooms and
// ║ get updated with the alpha trophies that you gather. you can also have artifacts that you decide to keep there, so make sure there are broad
// ║ tables for these to lie on when you gather them. You should also be able to get your twin up if they are sleeping to walk around with you and
// ║ when you tab on different things, they talk to you about what you found and did to get the different objects. this room should also
// ║ progress with the seasons of the story, with more elaborate rugs and other interior decorations").
// ║  · Room one (the cottage, as before) gets a doorway on its right wall: [Tab] goes through to room two, THE HALL.
// ║  · The hall: every Alpha trophy you have taken hangs on the back wall (two rows, 22 places, the newest first — the rest wait in the hall's
// ║    chest, [Tab] at the wall to choose which hang); three broad tables, four places each, where you lay the artifacts (relics) you choose to
// ║    keep — [Tab] at a table: lay one down from your pack, or take it back; the trophy shelf (✓ round 140) stands by the hearth.
// ║  · Your twin: asleep in the second bed at night — [Tab] wakes them (if there is nothing urgent for them to teach) and they get up and walk
// ║    with you through both rooms, turning as they go. [Tab] by any trophy, artifact or piece of the house and they tell you about it — how
// ║    you won it, who you took it from, what they read about it. They go back to bed when you leave.
// ║  · The story's seasons: both rooms grow with the village (its stage, 1–5) — a bare floor, then a rug, then a runner and candles, the realms'
// ║    banners, a royal carpet and the World Tree panel by the end.
// ║  · The year's seasons, in EVERY building: the season's garland over a window (fd_<season>_door, painted), and one seasonal piece on the floor
// ║    (spring crowns, summer table, autumn baskets, winter gifts, Freya's spring garland).
// ║ Paintings still to come (asked for in the chat, r145): the 80 Alpha trophies as wall mounts (tr_wall_<monster>); until then each hangs as the
// ║ painted trophy board (iw_trophy) with the foe's own painted figure on it. The inner door (if_inner_door); until then the painted curtain.
// ║ Switch: ZHOME2.on.
// ═══════════════════════════════════════════════════════════════════════
var ZHOME2={ on:true, NOHALL:true,      /* round 178 (Kris: "the hall from your home still shows up, and then if you enter, you get stuck … fully removed"): no second room — the Relic Hall in the village holds the trophies and relics now (27zzzzR-home178.js) */
  WALL:22, TABLES:3, PER:4,
  stage:function(ws){ try{ return Math.max(1,Math.min(5,(ws&&ws.wd&&ws.wd.villageStage)||1)); }catch(e){ return 1; } },
  season:function(ps){ try{ return typeof ZSEASON!=='undefined'?(ZSEASON.force||ZSEASON.cur||ZSEASON.of(ps)):'su'; }catch(e){ return 'su'; } },
  OUTDOOR:false,
  SEAS_FLOOR:{sp:'fs_sp_crowns',su:'fs_su_table',au:'fs_au_baskets',wi:'fs_wi_gifts',bl:'fs_bl_garland'},
  ws:function(){ try{ return game.scene.getScene('World'); }catch(e){ return null; } },
  twinName:function(ps){ return typeof ZTWIN!=='undefined'?ZTWIN.other(ps).name:'your twin'; },
  twinCh:function(ps){ return typeof ZTWIN!=='undefined'?ZTWIN.other(ps).ch:'hero_f'; },
  // ── the trophies you have taken (ps.trophies: monster id → 1, 22m2), newest first; which hang (ps.homeWall, chosen) ──
  trophies:function(ps){ var T=ps.trophies||{}; return Object.keys(T).filter(function(r){ return ITEMS['tr_'+r]; }).map(function(r){ return 'tr_'+r; }).reverse(); },
  wall:function(ps){ var all=ZHOME2.trophies(ps); if(Array.isArray(ps.homeWall)){ var keep=ps.homeWall.filter(function(t){ return all.indexOf(t)>=0; }); all.forEach(function(t){ if(keep.indexOf(t)<0&&keep.length<ZHOME2.WALL&&ps.homeWall.indexOf(t)<0)keep.push(t); }); return keep.slice(0,ZHOME2.WALL); } return all.slice(0,ZHOME2.WALL); },
  tables:function(ps){ var T=ps.homeTables||(ps.homeTables=[[],[],[]]); while(T.length<ZHOME2.TABLES)T.push([]); return T; },
  relics:function(ps){ var R=typeof ZECO!=='undefined'&&(ZECO.RELIC||(ZECO.relics&&(ZECO.RELIC=ZECO.relics())))||{}; return Object.keys(R).filter(function(id){ return ITEMS[id]&&!ITEMS[id].trophy&&typeof ZLoot!=='undefined'&&ZLoot.count(ps,id)>0; }); }
};
// ── the hall: its look and its pieces (the same 14 × 10 room as every interior) ──
(function(){ if(typeof INTERIOR_THEMES==='undefined'||typeof INTERIOR_LAYOUTS==='undefined')return;
  INTERIOR_THEMES.house_hall={name:'Your Hall',npc:null,wall:'panel',floor:'planks',wallA:'#6a4a2c',wallB:'#4a3220',trim:'#c8a050',floorA:'#9a6e44',floorB:'#6e4a2a',light:'#ffd49a',rug:'#7a2a2a',rug2:'#e8c060',
    blurb:'The second room of your home: your Alpha trophies on the wall, broad tables for the artifacts you keep.'}      /* round 176c (Kris: "since we have the relic hall now, we need to remove the trophy shelf from your home") */;
  var P=function(x,y,w,h,pid,fb,o){ return ['hf',x,y,w,h,Object.assign({pid:pid,fb:fb},o||{})]; };
  INTERIOR_LAYOUTS.house_hall={ deco:[], rug:null, npc:[-40,-40],
    props:[P(1,3,1,2,'if_fireplace','fireplace',{hallHearth:1}),
      P(2,4,4,1,'if_longtable','longtable',{table:0}),P(8,4,4,1,'if_longtable','longtable',{table:1}),P(4,6,6,1,'if_longtable','longtable',{table:2}),
      P(12,7,1,1,'if_chest','chest',{hallChest:1})],
    lights:[[1.6,3.4,140,0.5,{flicker:0.3}],[7,1.6,150,0.32,{}],[7,5,120,0.28,{pulse:0.15}]], particles:'dust' };
  if(typeof INTERIOR_TYPES!=='undefined'&&INTERIOR_TYPES.indexOf('house_hall')<0)INTERIOR_TYPES.push('house_hall');
})();
// ── every interior: the story's stage (home) and the year's season (all) ──
(function(){ if(typeof buildInterior==='undefined')return; var b0=buildInterior;
  buildInterior=function(type){ var m=b0.apply(this,arguments); if(!ZHOME2.on)return m; try{ var Zs=_scn(), ws=ZHOME2.ws(), ps=ws&&ws.playerState; if(!Zs)return m; var W=INT_MW, H=INT_MH, home=type==='house'||type==='house_hall', st=ZHOME2.stage(ws);
      var free=function(x,y){ return x>0&&x<W-1&&y>=2&&y<H-1&&!(m.solid&&m.solid[y*W+x])&&!(y>=H-2&&INT_DOOR.indexOf(x)>=0); };
      // the season's garland on the back wall, over a window (or the middle of the wall)
      var s=ZHOME2.season(ps), gid='fd_'+s+'_door', L=INTERIOR_LAYOUTS[type]||{}, win=(L.deco||[]).find(function(d){ return d[0]==='window'; }), gx=win?(win[1]+win[2]/2):type==='house_hall'?6.9:3.2;
      /* round 145c (Kris: "we showed exterior things like trellises, inside, which is bad"): the outdoor garlands and stalls stay outdoors (ZHOME2.OUTDOOR) — each building's own seasonal pieces are being designed (Lab › Interiors) */
      if(ZHOME2.OUTDOOR&&Zs.has(gid))Zs.sprite(m,gid,gx*LT,1.86*LT,LT*1.7,{shadow:false,sp:{depth:1.86*LT}});
      // one seasonal piece on the floor, in a free corner
      var fid=ZHOME2.SEAS_FLOOR[s]; if(ZHOME2.OUTDOOR&&fid&&Zs.has(fid)){ var spots=[[W-2,H-3],[1,H-3],[W-2,2],[1,2],[W-3,H-3],[2,H-3]], sp=spots.find(function(p){ return free(p[0],p[1]); }); if(sp)Zs.fit(m,fid,(sp[0]+0.5)*LT,(sp[1]+1)*LT-2,LT*1.25,{shw:0.3}); }
      if(!home)return m;
      // the story's stage: rugs, candles, banners, the World Tree panel
      var rugs=st>=4?[['tf_rug',4.4,4.2,5.2,2.7],['tf_runner',6.45,7.1,1.1,1.9]]:st>=3?[['tf_rug',4.7,4.4,4.6,2.3]]:st>=2?[['tf_rug',5.1,4.7,3.8,1.9]]:[];
      if(type==='house_hall')rugs=st>=4?[['tf_rug',4.2,2.25,5.6,1.5],['tf_runner',6.45,7.4,1.1,1.6]]:st>=2?[['tf_rug',5,2.3,4,1.3]]:[];
      if(Zs.has('hm_rug_'+st))rugs=type==='house'?[['hm_rug_'+st,4.5,4.3,5,2.6]]:[['hm_rug_'+st,3.5,2.4,7,1.5]];      /* the home's own rugs, once painted (r145) */
      if(typeof ZINT145!=='undefined'&&ZINT145.on&&(Zs.has('rg_house_1')||Zs.has('rg_house_hall_1')))rugs=[];      /* round 146: one rug only — the painted seasonal rug of 27zm (under the table) */
      rugs.forEach(function(r){ if(Zs.has(r[0]))Zs.rect(m,r[0],r[1]*LT,r[2]*LT,r[3]*LT,r[4]*LT,{}); });
      if(st>=3&&Zs.has('iw_realm_banners'))Zs.sprite(m,'iw_realm_banners',(type==='house'?7.9:10.6)*LT,1.9*LT,LT*1.55,{shadow:false,sp:{depth:1.9*LT}});
      if(st>=4&&type==='house_hall'&&Zs.has('iw_tree_panel'))Zs.sprite(m,'iw_tree_panel',3.3*LT,1.9*LT,LT*1.5,{shadow:false,sp:{depth:1.9*LT}});
      if(st>=3&&Zs.has('if_candelabra')){ [[type==='house'?11:6,7]].forEach(function(p){ if(free(p[0],p[1])){ Zs.fit(m,'if_candelabra',(p[0]+0.5)*LT,(p[1]+1)*LT-2,LT,{shw:0.3}); addLight(m,(p[0]+0.5)*LT,(p[1]+0.2)*LT,70,'#ffd49a',0.3,{depth:9000,flicker:0.25}); } }); }
      if(st>=5&&Zs.has('if_plant'))[[1,7],[12,2]].forEach(function(p){ if(free(p[0],p[1]))Zs.fit(m,'if_plant',(p[0]+0.5)*LT,(p[1]+1)*LT-2,LT,{shw:0.3}); });
      // room one: the doorway through to the hall (right wall)
      if(type==='house'&&!ZHOME2.NOHALL){ var did=Zs.has('if_inner_door')?'if_inner_door':Zs.has('mf_curtain')?'mf_curtain':null; m.innerDoor={x:12.5*LT,y:4.6*LT}; if(did)Zs.sprite(m,did,12.62*LT,5.3*LT,LT*2.2,{shw:0.2}); }
      m.homeStage=st; }catch(e){ if(!ZHOME2._err){ ZHOME2._err=1; console.warn('home145',e); } } return m; }; })();
// ── what your twin says about each thing ──
ZHOME2.say={
  trophy:function(ps,id){ var rid=id.slice(3), R=typeof MON_BY_ID!=='undefined'&&MON_BY_ID[rid]||{}, I=ITEMS[id]||{}, realm=['','the Gildenmark','Fernheim','Cragland','Cinderheim'][R.q||0]||'the wilds', nm=(R.name||'').toLowerCase(), look=(R.look||'').replace(/\.$/,''), part=(I.name||'').replace(R.name||'','').trim()||'trophy';
    return [ 'The '+part+' of the Alpha of the '+nm+'s. You came home from '+realm+' with it wrapped in your cloak and mud to your knees — and you would not sit down until it was on this wall.',
      (look?'I read about '+nm+'s before you ever met one: "'+look.charAt(0).toLowerCase()+look.slice(1)+'." Reading is one thing. You stood in front of the biggest of them.':'You took this from the Alpha of the '+nm+'s. The pack scattered when it fell — you told me twice.'),
      'Every time I pass this '+part+' I think of you out on the roads of '+realm+', and me here with the books. I am glad it is on our wall, and not the other way round.' ]; },
  relic:function(ps,id){ var I=ITEMS[id]||{}, F=I.from||'', q=+F.replace(/\D/g,'')||0, realm=['','the Gildenmark','Fernheim','Cragland','Cinderheim'][q]||'',
      who=/^binder:/.test(F)?'the captain of the Binders in '+realm:/^alpha:/.test(F)?(typeof ZECO!=='undefined'&&ZECO.NAMED_ALPHA[q]?ZECO.NAMED_ALPHA[q][0]:'a named Alpha')+', the named Alpha of '+realm:/^castle:/.test(F)?'a castle warden out on the islands':/^sov_/.test(id)?'the set the old smiths left for whoever could gather it':/ring$/.test(id)?'the guardian of a boss tower':'somewhere I could not follow';
    return [ (I.name||'This')+'. You won it from '+who+'. You laid it here yourself, very carefully, and then pretended you had not.',
      (I.desc?'"'+I.desc.replace(/\.$/,'')+'." That is what the Tome says. What it does not say is how long you stood looking at it before you put it down.':'It hums a little when the fire is high. I have written it down.'),
      'People will come and ask about '+(I.name||'this')+' one day. I will tell them the true version. You will tell them the longer one.' ]; },
  shelf:function(){ return ['Your shelf. Everything on it is a story — I know most of them by heart now, and you still tell them wrong.']; },
  hearth:function(){ return ['Our own fire. When you are away I read by it until it goes out. When you are home it never seems to.']; },
  chest:function(ps){ var n=Math.max(0,ZHOME2.trophies(ps).length-ZHOME2.wall(ps).length); return [n?n+' more trophies in the chest — the wall is full. Choose which hang, at the wall.':'The chest is for the trophies that do not fit on the wall. Empty, for now. That will not last.']; },
  bed:function(){ return ['Your bed. You fall asleep the moment you lie down. I have timed it.']; },
  books:function(){ return ['Most of those are mine. The one with the cracked spine is yours — you read the first page forty times and never the second.']; },
  table:function(ps,i){ var n=ZHOME2.tables(ps)[i].length; return [n?'Your table. Each thing on it you carried home through a realm that did not want to let it go.':'An empty table. It is waiting for the first thing you think is worth keeping.']; },
  hello:function(ps){ return ['I am up, I am up. Show me everything — and do not skip the parts where you were frightened.','Walk with me. I want to see the hall the way you see it.']; }
};
ZHOME2.line=function(kind,ps,a){ var L=ZHOME2.say[kind](ps,a); ZHOME2._i=(ZHOME2._i||0)+1; return L[ZHOME2._i%L.length]; };
ZHOME2.talk=function(sc,kind,a){ var ps=sc.worldScene.playerState, n=ZHOME2.twinName(ps), t=ZHOME2.line(kind,ps,a); if(typeof ZDLG!=='undefined'&&ZDLG.on)ZDLG.say(n,t,{id:ZHOME2.twinCh(ps)}); else showNotif(n+': '+t,'#ffe9a8'); };
// ── the panels: the trophy wall, the tables ──
ZHOME2.wallPanel=function(){ var ws=ZHOME2.ws(), ps=ws.playerState, all=ZHOME2.trophies(ps), cur=ZHOME2.wall(ps), E=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); };
  var ic=function(id){ return typeof ZIcon!=='undefined'?ZIcon.item(id,1.6):''; };
  var d=Z2.overlay('zhwall','<div class="zhw-box"><h2>Your trophy wall</h2><p>'+(all.length?'Every Alpha you have beaten left a trophy. '+cur.length+' of '+all.length+' hang ('+ZHOME2.WALL+' places). Click one to hang it or take it down.':'No Alpha trophies yet. Every pack has a leader, bigger than the rest, with a gold ring — beat one and its trophy comes home.')+'</p><div class="zhw-g">'+
    all.map(function(id){ var on=cur.indexOf(id)>=0; return '<button class="zhw-t'+(on?' on':'')+'" data-id="'+id+'">'+ic(id)+'<small>'+E(ITEMS[id].name)+'</small></button>'; }).join('')+'</div><div class="zhw-b"><button class="zhw-x">Close</button></div></div>');
  d.querySelector('.zhw-x').onclick=function(){ d.remove(); ZHOME2.refresh(); };
  d.querySelectorAll('.zhw-t').forEach(function(b){ b.onclick=function(){ var id=b.dataset.id, W=ZHOME2.wall(ps).slice(), i=W.indexOf(id); if(i>=0)W.splice(i,1); else { if(W.length>=ZHOME2.WALL){ showNotif('The wall is full — take one down first.','#ffcc88'); return; } W.unshift(id); } ps.homeWall=W; b.classList.toggle('on',i<0); }; }); };
ZHOME2.tablePanel=function(ti){ var ws=ZHOME2.ws(), ps=ws.playerState, T=ZHOME2.tables(ps), on=T[ti], have=ZHOME2.relics(ps), E=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); };
  var ic=function(id){ return typeof ZIcon!=='undefined'?ZIcon.item(id,1.6):''; };
  var d=Z2.overlay('zhtable','<div class="zhw-box"><h2>'+['The left table','The right table','The long table'][ti]+'</h2><p>Lay down the artifacts you want to keep — they rest here, safe, and you can take one back any time. ('+on.length+' of '+ZHOME2.PER+' places)</p>'+
    '<h4>On the table</h4><div class="zhw-g">'+(on.length?on.map(function(id){ return '<button class="zhw-t on" data-back="'+id+'">'+ic(id)+'<small>'+E(ITEMS[id].name)+' — take back</small></button>'; }).join(''):'<i>Nothing yet.</i>')+'</div>'+
    '<h4>From your pack</h4><div class="zhw-g">'+(have.length?have.map(function(id){ return '<button class="zhw-t" data-put="'+id+'">'+ic(id)+'<small>'+E(ITEMS[id].name)+'</small></button>'; }).join(''):'<i>No artifacts in your pack. Rings from the boss towers, the Binders\' and the named Alphas\' prizes, the Sovereign pieces — these can rest here.</i>')+'</div><div class="zhw-b"><button class="zhw-x">Close</button></div></div>');
  d.querySelector('.zhw-x').onclick=function(){ d.remove(); ZHOME2.refresh(); };
  d.querySelectorAll('[data-put]').forEach(function(b){ b.onclick=function(){ if(on.length>=ZHOME2.PER){ showNotif('This table is full — try another.','#ffcc88'); return; } var id=b.dataset.put; if(!ZLoot.take(ps,id,1))return; on.push(id); d.remove(); ZHOME2.tablePanel(ti); ZHOME2.refresh(); }; });
  d.querySelectorAll('[data-back]').forEach(function(b){ b.onclick=function(){ var id=b.dataset.back, i=on.indexOf(id); if(i<0)return; on.splice(i,1); ZLoot.give?ZLoot.give(ps,id,1):(ps.inventory||(ps.inventory=[])).push(id); d.remove(); ZHOME2.tablePanel(ti); ZHOME2.refresh(); }; }); };
if(typeof document!=='undefined')setTimeout(function(){ try{ var st=document.createElement('style'); st.textContent='.zhw-box{max-width:760px;margin:6vh auto;background:#1a120c;border:2px solid #c8a050;border-radius:14px;padding:18px 22px;color:#f3e6c8;font:15px var(--zf-body,Georgia),serif;max-height:84vh;overflow:auto}.zhw-box h2{font-family:var(--zf-title,Georgia);color:#ffd27a;margin:0 0 6px}.zhw-box h4{font-family:var(--zf-label,Georgia);color:#e8c070;margin:12px 0 6px}'+
  '.zhw-g{display:flex;flex-wrap:wrap;gap:8px}.zhw-t{width:118px;min-height:96px;border-radius:10px;border:1px solid #6a4a2a;background:#2a1c12;color:#f3e6c8;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px}.zhw-t.on{border-color:#ffd27a;box-shadow:0 0 0 2px rgba(255,210,122,.35)}.zhw-t small{font-size:11.5px;line-height:1.2}.zhw-b{text-align:right;margin-top:12px}.zhw-b button{padding:8px 16px;border-radius:9px;border:1px solid #c8a050;background:#3a2a18;color:#ffe9a8;cursor:pointer}'; document.head.appendChild(st); }catch(e){} },0);
// ── the hall in the Building scene: the wall, the tables, the twin walking with you ──
ZHOME2.refresh=function(){ try{ var B=game.scene.getScene('Building'); if(B&&B.sys.isActive()&&B._hm)ZHOME2.dress(B); }catch(e){} };
ZHOME2.dress=function(sc){ var ps=sc.worldScene.playerState, Zs=_scn(); (sc._hmObjs||[]).forEach(function(o){ try{ o.destroy(); }catch(e){} }); sc._hmObjs=[]; var add=function(o){ if(o)sc._hmObjs.push(o); return o; };
  if(sc.building.type!=='house_hall')return; var miss=0;
  // the wall: two rows of eleven
  ZHOME2.wall(ps).forEach(function(id,i){ var row=i<11?0:1, col=i%11, x=(1.55+col*1.1)*LT, y=(row?1.55:0.72)*LT, rid=id.slice(3), own='tr_wall_'+rid;
    if(Zs&&Zs.has(own)){ add(Zs.image(sc,own,x,y+12,0.36,1+row)); return; }
    if(Zs&&Zs.has('iw_trophy')){ var b=add(Zs.image(sc,'iw_trophy',x,y+13,0.34,1+row)); if(b){ b.setDisplaySize(26,22); b.setTint(0xd8c0a0); } }
    var f=null, R0=typeof MON_BY_ID!=='undefined'&&MON_BY_ID[rid], chid=R0&&R0.chId||rid; try{ if(typeof ZAtlas!=='undefined'&&ZAtlas.has&&ZAtlas.has(chid)){ f=sc.add.image(x,y+10,'__WHITE').setOrigin(0.5,1); var an=['idle','walk','move'].find(function(a){ return ZAtlas.count(chid,a,'f')>0; })||'idle'; if(!ZAtlas.set(f,chid,an,'f',0)){ f.destroy(); f=null; } else { var s=18/Math.max(1,f.height); f.setScale(s).setDepth(1.2+row); } } }catch(e){ f=null; }
    if(!f){ miss++; try{ ZAtlas.warm(rid); }catch(e){} } if(f)add(f); else { var ii=ITEMS[id], ic=ii&&('ic_'+id); if(Zs&&ic&&Zs.has(ic))add(Zs.image(sc,ic,x,y+10,0.2,1.2+row)); } });
  // the tables: four places each
  var TB=[[2,4,4],[8,4,4],[4,6,6]]; ZHOME2.tables(ps).forEach(function(L,ti){ var t=TB[ti]; L.forEach(function(id,j){ var x=(t[0]+t[2]*(0.2+0.6*(j+0.5)/ZHOME2.PER))*LT, y=(t[1]+0.42)*LT, pic=null;
      var pid=Zs&&(Zs.has('ic_'+id)?'ic_'+id:Zs.has(id)?id:null); if(pid){ pic=Zs.image(sc,pid,x,y,0.16,(t[1]+1)*LT+2); if(pic){ var k=20/Math.max(1,pic.height); pic.setScale(k); } }
      if(pic)add(pic); }); });
  if(miss&&!sc._hmRetry){ sc._hmRetry=1; sc.time.delayedCall(1800,function(){ if(sc.sys.isActive())ZHOME2.dress(sc); }); } };
ZHOME2.objects=function(sc){ var m=sc._imap, t=sc.building.type, L=[], ps=sc.worldScene.playerState;
  if(t==='house'){ if(m.innerDoor)L.push({x:m.innerDoor.x,y:m.innerDoor.y,label:'[Tab] Through to the hall',go:'hall'}); L.push({x:8*LT,y:3.6*LT,kind:'hearth'},{x:12*LT,y:3.4*LT,kind:'books'}); }
  if(t==='house_hall'){ L.push({x:6.5*LT,y:2.9*LT,label:'[Tab] Your trophy wall',act:ZHOME2.wallPanel,kind:'wall'},
      {x:1.6*LT,y:5.4*LT,kind:'hearth'},{x:12.5*LT,y:8.3*LT,label:'[Tab] The hall chest',kind:'chest',act:ZHOME2.wallPanel},
      {x:4*LT,y:5.3*LT,label:'[Tab] The left table',act:function(){ ZHOME2.tablePanel(0); },kind:'table',a:0},{x:10*LT,y:5.3*LT,label:'[Tab] The right table',act:function(){ ZHOME2.tablePanel(1); },kind:'table',a:1},{x:7*LT,y:7.3*LT,label:'[Tab] The long table',act:function(){ ZHOME2.tablePanel(2); },kind:'table',a:2});
    // with your twin up, each trophy and artifact is its own thing to ask about
    if(sc._twinUp){ ZHOME2.wall(ps).forEach(function(id,i){ L.push({x:(1.55+(i%11)*1.1)*LT,y:2.4*LT,kind:'trophy',a:id,label:'[Tab] Ask about the '+ITEMS[id].name}); });
      var TB=[[2,4,4],[8,4,4],[4,6,6]]; ZHOME2.tables(ps).forEach(function(T,ti){ T.forEach(function(id,j){ L.push({x:(TB[ti][0]+TB[ti][2]*(0.2+0.6*(j+0.5)/ZHOME2.PER))*LT,y:(TB[ti][1]+1.3)*LT,kind:'relic',a:id,label:'[Tab] Ask about '+ITEMS[id].name}); }); }); } }
  return L; };
(function(){ if(typeof BuildingScene==='undefined')return; var B=BuildingScene.prototype, cr0=B.create, ci0=B._checkBuildingInteraction, ex0=B._exitBuilding, up0=B.update, sp0=B._spawnNPC, pl0=B._spawnPlayer;
  B.create=function(){ var r=cr0.apply(this,arguments); try{ if(ZHOME2.on&&(this.building.type==='house'||this.building.type==='house_hall')){ this._hm=true; ZHOME2.dress(this); if(ZHOME2._twinUp)ZHOME2.twin(this); } }catch(e){ console.warn('home145',e); } return r; };
  B._spawnNPC=function(type){ if(type==='house_hall'){ this.npcX=-9999; this.npcY=-9999; return; } return sp0.apply(this,arguments); };
  B._spawnPlayer=function(){ var r=pl0.apply(this,arguments); try{ var a=this.building&&this.building._arrive; if(a){ this.bx=a.x; this.by=a.y; if(this.bCont)this.bCont.setPosition(a.x,a.y); this.building._arrive=null; } }catch(e){} return r; };
  B._checkBuildingInteraction=function(){ if(!this._hm||!ZHOME2.on)return ci0.apply(this,arguments); var self=this, ps=this.worldScene.playerState, best=null, bd=TILE*1.5;
    ZHOME2.objects(this).forEach(function(o){ if(!o.label&&!self._twinUp)return; var d=Math.hypot(self.bx-o.x,self.by-o.y); if(d<bd){ bd=d; best=o; } });
    // the twin asleep: [Tab] wakes them (16v teaches Godsbane when that is due)
    var m=this._imap; if(m&&m.twinBed&&m.twinBed.asleep&&!this._twinUp&&!(typeof ZTGB!=='undefined'&&ZTGB.canTeach(ps))){ var T=m.twinBed, dt=Math.hypot(this.bx-T.x,this.by-T.y);
      if(dt<TILE*1.9&&(!best||dt<bd)){ this.interactPrompt.setText('[Tab] Wake '+ZHOME2.twinName(ps)).setVisible(true).setPosition(this.bx,this.by-34); if(Phaser.Input.Keyboard.JustDown(this.keys.TAB))ZHOME2.wake(this); return; } }
    if(this._twinUp&&this._twin&&Math.hypot(this.bx-this._twin.x,this.by-this._twin.y)<TILE*1.3&&(!best||!best.label)){ this.interactPrompt.setText('[Tab] Talk to '+ZHOME2.twinName(ps)).setVisible(true).setPosition(this.bx,this.by-34); if(Phaser.Input.Keyboard.JustDown(this.keys.TAB))ZHOME2.talk(this,'hello'); return; }
    if(best){ var lbl=best.label||(this._twinUp?'[Tab] Ask '+ZHOME2.twinName(ps):''); if(this._twinUp&&best.kind&&!best.go&&!best.act)lbl='[Tab] Ask '+ZHOME2.twinName(ps)+' about it';
      if(lbl){ this.interactPrompt.setText(lbl).setVisible(true).setPosition(this.bx,this.by-34);
        if(Phaser.Input.Keyboard.JustDown(this.keys.TAB)){ if(best.go==='hall')return ZHOME2.go(this,'house_hall');
          if(this._twinUp&&best.kind&&ZHOME2.say[best.kind]&&!(best.act&&!/trophy|relic/.test(best.kind)&&self._askedOnce&&self._askedOnce[best.kind])){ (self._askedOnce||(self._askedOnce={}))[best.kind]=1; if(!best.act||/trophy|relic/.test(best.kind))return ZHOME2.talk(this,best.kind,best.a); ZHOME2.talk(this,best.kind,best.a); }
          if(best.act)best.act(); }
        return; } }
    if(this.building.type==='house_hall'){ this.interactPrompt.setVisible(false); return; }
    return ci0.apply(this,arguments); };
  B._exitBuilding=function(){ if(this.building&&this.building.type==='house_hall'&&ZHOME2.on)return ZHOME2.go(this,'house'); ZHOME2._twinUp=false; return ex0.apply(this,arguments); };
  B.update=function(t,ms){ var r=up0.apply(this,arguments); try{ if(this._twinUp&&this._twin)ZHOME2.follow(this,Math.min(0.1,ms/1000)); }catch(e){} return r; };
})();
ZHOME2.go=function(sc,to){ var b=sc.building, home=b._home||b, nb=to==='house_hall'?{type:'house_hall',_home:home,x:home.x,y:home.y,_arrive:{x:6.9*LT,y:(INT_MH-2)*LT+LT/2}}:Object.assign({},home,{_arrive:{x:11.6*LT,y:4.8*LT}});
  sc.scene.restart({building:nb,worldScene:sc.worldScene}); };
// ── the twin gets up and walks with you ──
ZHOME2.wake=function(sc){ ZHOME2._twinUp=true; sc.scene.restart({building:sc.building,worldScene:sc.worldScene}); setTimeout(function(){ try{ var B=game.scene.getScene('Building'); if(B&&B._twin)ZHOME2.talk(B,'hello'); }catch(e){} },900); };
ZHOME2.twin=function(sc){ var ps=sc.worldScene.playerState, ch=ZHOME2.twinCh(ps); if(typeof ZAtlas==='undefined'||!ZAtlas.has(ch))return; sc._twinUp=true;
  var x=sc.bx-26, y=sc.by, im=sc.add.image(x,y+12,'__WHITE').setOrigin(0.5,1); if(!ZAtlas.set(im,ch,'idle','f',0)){ im.destroy(); return; } im.setScale(ZAtlas.heroK?ZAtlas.heroK()*0.92:0.5).setDepth(y+12);
  sc._twin={im:im,ch:ch,x:x,y:y,trail:[],i:0,dir:'f'}; };
ZHOME2.follow=function(sc,dt){ var T=sc._twin; if(!T||!T.im.scene)return; var tr=T.trail, last=tr[tr.length-1];
  if(!last||Math.hypot(sc.bx-last[0],sc.by-last[1])>3){ tr.push([sc.bx,sc.by]); if(tr.length>80)tr.shift(); }
  var tgt=null, acc=0; for(var i=tr.length-1;i>0;i--){ acc+=Math.hypot(tr[i][0]-tr[i-1][0],tr[i][1]-tr[i-1][1]); if(acc>=30){ tgt=tr[i-1]; break; } } if(!tgt)tgt=[T.x,T.y];
  var dx=tgt[0]-T.x, dy=tgt[1]-T.y, d=Math.hypot(dx,dy), k=Math.min(1,dt*5), mv=d>2; if(mv){ T.x+=dx*k; T.y+=dy*k; }
  var dir='f', flip=false; if(mv&&d>3){ if(Math.abs(dx)>Math.abs(dy)){ dir='s'; flip=dx<0; } else dir=dy<0?'b':'f'; } else { var hd=sc.bWalkSt&&sc.bWalkSt.dir; dir=hd==='up'?'b':hd==='down'?'f':'s'; flip=hd==='left'; }
  if(!(ZAtlas.count&&ZAtlas.count(T.ch,'idle',dir)>0))dir='f'; T.i++; var an=mv&&d>3&&ZAtlas.count(T.ch,'walk',dir)>0?'walk':'idle'; ZAtlas.set(T.im,T.ch,an,dir,Math.floor(T.i/(an==='walk'?5:8))); T.im.setFlipX(dir==='s'&&flip);
  T.im.setPosition(T.x,T.y+12).setDepth(T.y+12); };
// the twin is up: the second bed is empty and the library desk too (16v reads ZTWIN.where)
if(typeof ZTWIN!=='undefined'&&ZTWIN.where){ var _h145w=ZTWIN.where; ZTWIN.where=function(ps,ws){ if(ZHOME2.on&&ZHOME2._twinUp)return 'home_up'; return _h145w.apply(this,arguments); }; }
