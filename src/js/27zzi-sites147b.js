// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzi-sites147b.js — round 147b: the adventure sites remade, wave 2 (Kris: "the first round of new adventure sites looks good … go on
// ║ to design the next realms sites. make sure all the sites are getting completed so they all get the updated format. Also, have a way of
// ║ archiving the old sites in case we ever want to go back").
// ║  · Fernheim, Cragland and Cinderheim's fifteen sites rebuilt like the Gildenmark's (doc 107's sagas and looks): new layouts — the
// ║    terraces and the spiral join the hall, the cavern and the courtyard ring — each with its stair-sealing puzzle, site key, hidden room,
// ║    trap and hidden chest.
// ║  · The 32 other sites (16 mage towers, 12 castle isles, the four familiar isles and the Ember Cave) keep the layouts Kris picked for
// ║    them, and get the same format on top: a puzzle that seals each stair, a hidden room with its trick, a trap with its rune-stone.
// ║  · The archive: every replaced layout is kept (ZS147.ARCH). ZS147.archive(true) — or the Site Lab's "Layouts" switch — plays the old
// ║    sites again (old layouts, old floor counts, no puzzles); ZS147.archive(id,true) does it for one site.
// ═══════════════════════════════════════════════════════════════════════
(function(){ if(typeof ZS147==='undefined'||typeof ZSP==='undefined')return; var L=ZS147.L, D=ZS147.def;
  // ── two new layout families ──
  // the cave's rim: void cells beside the floor become wall
  L.rimify=function(c){ var W=c.W, H=c.H; for(var y=0;y<H;y++)for(var x=0;x<W;x++){ if(c.g[y*W+x]!==0)continue; for(var j=-1;j<=1;j++)for(var i=-1;i<=1;i++){ var v=c.get(x+i,y+j); if(v===1||v===5||v===3||v===6){ c.g[y*W+x]=2; j=2; break; } } } };
  // chambers cut into the solid rock beside the floor, a doorway each (for layouts with no rooms of their own)
  L.alcoves=function(c,n,o){ o=o||{}; var R=c.R, W=c.W, H=c.H, out=[];
    for(var t=0;t<4000&&out.length<n;t++){ var rw=R.i(o.wmin||5,o.wmax||7), rh=R.i(o.hmin||4,o.hmax||5), x0=R.i(2,W-rw-3), y0=R.i(2,H-rh-3), ok=true;
      for(var y=y0-1;y<=y0+rh&&ok;y++)for(var x=x0-1;x<=x0+rw;x++){ var v=c.get(x,y); if(v!==0&&v!==2){ ok=false; break; } } if(!ok)continue;
      if(out.some(function(r){ return x0<r.x+r.w+3&&x0+rw+3>r.x&&y0<r.y+r.h+3&&y0+rh+3>r.y; }))continue;
      var cand=[[x0+(rw>>1),y0+rh,0,1],[x0+(rw>>1),y0-1,0,-1],[x0-1,y0+(rh>>1),-1,0],[x0+rw,y0+(rh>>1),1,0]], d=null;
      var run=0; cand.forEach(function(q){ if(d)return; for(var st=1;st<=4;st++){ var v=c.get(q[0]+q[2]*st,q[1]+q[3]*st); if(v===1||v===5){ d=q; run=st; return; } if(v!==0&&v!==2)return; } }); if(!d)continue;      /* a short passage when the rock is thick */
      c.rect(x0-1,y0-1,rw+2,rh+2,2); c.rect(x0,y0,rw,rh,1); c.set(d[0],d[1],1); for(var s2=1;s2<run;s2++)c.set(d[0]+d[2]*s2,d[1]+d[3]*s2,1);
      out.push({x:x0,y:y0,w:rw,h:rh,door:[[d[0],d[1]]],out:[d[0]+d[2]*run,d[1]+d[3]*run],side:'alc'}); }
    L.rimify(c); return out; };
  // TERRACES (crags, vales): broad terraces stepping down, cliffs between them, ramps at alternating ends; falls cutting through
  L.terraces=function(c,fi,nf,o){ var R=c.R, W=c.W, H=c.H; c.fill(0); c.box(1,1,W-2,H-2,1); var nb=o.bands||4, bh=(H-4)/nb;
    for(var k=1;k<nb;k++){ var y=Math.round(2+k*bh); for(var x=2;x<W-2;x++)c.set(x,y,2); var left=(k+fi)%2===0, rx=left?R.i(3,8):R.i(W-11,W-6); for(var i=0;i<3;i++)c.set(rx+i,y,1); if(R.chance(0.45)){ var mx=Math.round(W*(0.35+R.f()*0.3)); c.set(mx,y,1); c.set(mx+1,y,1); } }
    for(var f=0;f<(o.falls||0);f++){ var fx=R.i(9,W-11); for(var y2=2;y2<H-2;y2++){ c.set(fx,y2,3); c.set(fx+1,y2,3); } c.ell(fx+1,H-5,3.5,2.2,3); }
    for(var g=0;g<(o.greens||6);g++)c.ell(R.i(5,W-6),R.i(4,H-5),R.i(2,4),R.i(1,2),5,1);
    c.scatter(6,Math.round(W*H*(o.rocks||0.01)),1,true);
    var rooms=L.along(c,'left',o.depth||5,{start:3,end:3,p:0.85,wmin:5,wmax:7}).concat(L.along(c,'right',o.depth||5,{start:3,end:3,p:0.85,wmin:5,wmax:7}));
    c.hints.rooms=rooms; c.hints.kind='terraces'; c.hints.up=[Math.round(W/2),H-3]; c.hints.calm=[[Math.round(W/2),Math.round(2+bh/2)]]; };
  // THE SPIRAL (the chasm sites): ledges ringing a central abyss, a gap in each ring wall turning as you go in
  L.spiral=function(c,fi,nf,o){ var R=c.R, W=c.W, H=c.H, cx=W/2, cy=H/2, rx=W/2-2.5, ry=H/2-2.5, n=o.rings||3, a0=R.f()*Math.PI*2; c.fill(0); c.ell(cx,cy,rx,ry,1);
    for(var k=1;k<=n;k++){ var t=k/(n+1), Rx=rx*(1-t*0.78), Ry=ry*(1-t*0.78); c.ring(cx,cy,Rx,Ry,1,2); var a=a0+k*2.4; c.disc(cx+Math.cos(a)*(Rx-0.5),cy+Math.sin(a)*(Ry-0.5),1.7,1); if(R.chance(0.4)){ var a2=a+Math.PI; c.disc(cx+Math.cos(a2)*(Rx-0.5),cy+Math.sin(a2)*(Ry-0.5),1.2,1); } }
    c.ell(cx,cy,rx*0.12+1.2,ry*0.12+1.2,3); c.scatter(6,Math.round(W*H*0.006),1,true); L.rimify(c);
    c.hints.rooms=L.alcoves(c,o.rooms||3); c.hints.kind='spiral'; c.hints.center=[cx,cy]; c.hints.calm=[[Math.round(cx+rx*0.7),Math.round(cy)]]; };

  var SZ={tower:function(){ return [48,42]; }, realmD:function(){ return [74,56]; }, sideD:function(){ return [62,48]; }};
  // ══ Fernheim ══
  D('frost_cathedral',{n:'The ice nave',d:'A cathedral of blue ice: a long nave with frozen chapels along its sides, colonnades of ice pillars, a frozen font at its heart; the bell tower above.',built:1,liq:null,secrets:1,near:0.8,arena:[17,13],s:SZ.tower,
    gen:function(c,fi,nf){ L.hall(c,fi,nf,{depth:6,cols:true,colStep:4,center:'fountain',stubs:1+fi,roomP:0.75}); }});
  D('lake_ring',{n:'The drowned ring',d:'A ring of drowned storehouses round an underground lake: the lake in the middle with its islands, halls and stores in a ring round it, reeds and lily mats in the shallows.',built:0,liq:'water',secrets:1,near:0.82,arena:[18,14],s:SZ.realmD,
    gen:function(c,fi,nf){ var R=c.R, W=c.W, H=c.H; L.cave(c,fi,nf,{rooms:4,islands:4,rocks:0.004,sq:5}); c.ell(W/2,H/2,W*0.13,H*0.12,3,1); for(var k=0;k<2;k++)c.ell(W/2+R.i(-5,5),H/2+R.i(-3,3),R.i(2,3),R.i(1,2),5,3); for(var q=0;q<3;q++)c.ell(R.i(8,W-9),R.i(8,H-9),R.i(2,3),R.i(1,2),3,1); c.hints.calm=[[Math.round(W/2),Math.round(H/2)]]; c.hints.rim(); }});
  D('moonglass',{n:'The moon galleries',d:'Galleries of pale glass over dark water: mirror rooms along both sides, the moon pool at the heart.',built:1,liq:null,secrets:1,near:0.8,arena:[16,12],s:SZ.tower,
    gen:function(c,fi,nf){ L.hall(c,fi,nf,{depth:7,cols:true,colStep:5,center:'fountain',stubs:2,roomP:0.85,wmin:6,wmax:8}); }});
  D('crystal_grotto',{n:'The humming grotto',d:'A grotto of dripping crystal columns and still pools; side chambers in the rock where the crystals hum loudest.',built:0,liq:'water',secrets:1,near:0.8,arena:[16,12],s:SZ.sideD,
    gen:function(c,fi,nf){ var R=c.R, W=c.W, H=c.H; L.cave(c,fi,nf,{rooms:3,islands:3,rocks:0.016,sq:4.5}); for(var q=0;q<4;q++)c.ell(R.i(8,W-9),R.i(8,H-9),R.i(2,3),R.i(1,2),3,1); c.hints.calm=[[Math.round(W/2),Math.round(H/2)]]; c.hints.rim(); }});
  D('root_hollow',{n:'The great root',d:'Earthen tunnels round a root as wide as a hall: the root runs across the floor in a long wall with tunnels gnawed through it, sap-light pooling.',built:0,liq:null,secrets:1,near:0.8,arena:[16,12],s:SZ.sideD,
    gen:function(c,fi,nf){ var R=c.R, W=c.W, H=c.H; L.cave(c,fi,nf,{rooms:3,islands:3,rocks:0.006,sq:4.5}); var y0=Math.round(H*(0.4+R.f()*0.2)), ph=R.f()*6; for(var x=3;x<W-3;x++){ var y=Math.round(y0+Math.sin(x/7+ph)*3); c.set(x,y,2,1); c.set(x,y+1,2,1); }
      for(var t=0;t<3;t++){ var gx=Math.round(W*(0.2+t*0.3)+R.i(-3,3)); for(var y3=y0-5;y3<=y0+5;y3++){ if(c.get(gx,y3)===2){ c.set(gx,y3,1); c.set(gx+1,y3,1); } } }
      c.hints.calm=[[Math.round(W/2),Math.round(H*0.8)]]; c.hints.rim(); }});
  // ══ Cragland ══
  D('observatory',{n:'The star rotunda',d:'The dwarven observatory: a great rotunda of brass and stone, lens-rooms in its sides, the star-map floor at its heart.',built:1,liq:null,secrets:1,near:0.8,arena:[17,13],s:SZ.tower,
    gen:function(c,fi,nf){ L.hall(c,fi,nf,{depth:6,cols:true,colStep:5,center:'carpet',stubs:fi,roomP:0.8,sideRooms:fi%2?5:0}); }});
  D('bone_pit',{n:'The ribcage',d:'The dragon\'s grave: one great cavern under the arch of its ribs, bone gates, side pits where its lost bones lie.',built:0,liq:null,secrets:1,near:0.82,arena:[19,15],s:SZ.realmD,
    gen:function(c,fi,nf){ var R=c.R, W=c.W, H=c.H; L.cave(c,fi,nf,{rooms:4,islands:3,rocks:0.004,sq:5}); var cx=W/2;
      for(var k=0;k<7;k++){ var x=Math.round(W*0.18+k*W*0.11); for(var t=0;t<9;t++){ var dy=t*2.2; c.set(x+Math.round(Math.sin(t/3)*2),Math.round(H*0.25+dy),6,1); c.set(x+Math.round(Math.sin(t/3)*2),Math.round(H*0.75-dy),6,1); } }
      for(var s=Math.round(W*0.12);s<W*0.88;s+=2)c.set(s,Math.round(H/2),5,1); c.hints.calm=[[Math.round(cx),Math.round(H/2)]]; c.hints.rim(); }});
  D('sky_cloister',{n:'The cloud cloister',d:'Courtyards of a cloister above the clouds round the bell garden; cells for the monks in the corners; open arcades to the sky.',built:1,liq:null,secrets:1,near:0.78,arena:[15,12],s:function(){ return [3*14+6,3*11+6]; },
    gen:function(c,fi,nf){ L.ring(c,fi,nf,{cw:14,ch:11,rubble:4}); }});
  D('rivendell',{n:'The falling vale',d:'Terraces stepping down a vale between two crags, waterfalls cutting through them, green ledges, guest-halls in the cliff sides.',built:1,liq:'water',secrets:1,near:0.82,arena:[16,12],s:SZ.tower,
    gen:function(c,fi,nf){ L.terraces(c,fi,nf,{bands:4,falls:2,greens:8,depth:5}); }});
  D('pillared_hall',{n:'The hundred pillars',d:'The dwarf king\'s colonnade: pillars in long rows across the whole hall, each carved with a deed, side vaults for his treasure.',built:1,liq:null,secrets:1,near:0.8,arena:[16,12],s:function(){ return [60,46]; },
    gen:function(c,fi,nf){ var W=c.W; L.hall(c,fi,nf,{depth:6,cols:true,colStep:3,center:'carpet',roomP:0.8}); var y0=2+7, y1=c.H-3-7, cx=W/2, cy=(y0+y1)/2;
      for(var y=y0+4;y<=y1-4;y+=3)for(var x=5;x<W-5;x+=3){ var dx=(x-cx)/8, dy=(y-cy)/5; if(dx*dx+dy*dy<1)continue; if(c.get(x,y)===1)c.set(x,y,6); } }});
  // ══ Cinderheim ══
  D('dawn_sanctum',{n:'The flame stair',d:'A tower of black glass round a living flame: a dark hall with brazier alcoves in its sides, the flame\'s altar at its heart.',built:1,liq:null,secrets:1,near:0.8,arena:[17,13],s:SZ.tower,
    gen:function(c,fi,nf){ L.hall(c,fi,nf,{depth:6,cols:true,colStep:4,center:'carpet',stubs:1+fi,roomP:0.7}); }});
  D('lava_archipelago',{n:'The molten isles',d:'Basalt islands in a sea of lava, bridged where the titan\'s veins run cooler; vent-chambers cut into the rock.',built:0,liq:'lava',secrets:1,near:0.82,arena:[19,15],s:SZ.realmD,
    gen:function(c,fi,nf){ var R=c.R, W=c.W, H=c.H; L.cave(c,fi,nf,{rooms:4,islands:2,rocks:0.004,sq:5}); for(var q=0;q<5;q++){ var lx=R.i(12,W-13), ly=R.i(10,H-11); if(Math.hypot(lx-W/2,ly-H/2)<5)continue; c.ell(lx,ly,R.i(3,5),R.i(2,3),3,1); } c.hints.calm=[[Math.round(W/2),Math.round(H/2)]]; c.hints.rim(); }});
  D('reflecting_hall',{n:'The still hall',d:'A hall of black glass: mirror floors, mirror rooms along both sides, the still pool at its heart.',built:1,liq:null,secrets:1,near:0.8,arena:[16,12],s:SZ.tower,
    gen:function(c,fi,nf){ L.hall(c,fi,nf,{depth:6,cols:true,colStep:6,center:'fountain',stubs:2,roomP:0.8}); }});
  D('boulder_field',{n:'The giant\'s board',d:'A scorched field strewn with the giant\'s stones, the board of his game in the middle, embers in the cracks.',built:0,liq:null,secrets:1,near:0.8,arena:[16,12],s:SZ.sideD,
    gen:function(c,fi,nf){ var R=c.R, W=c.W, H=c.H; L.cave(c,fi,nf,{rooms:3,islands:4,rocks:0.02,sq:5}); c.rect(Math.round(W/2-6),Math.round(H/2-4),12,8,5,1); c.hints.calm=[[Math.round(W/2),Math.round(H/2)]]; c.hints.rim(); }});
  D('spiral_chasm',{n:'The winding ledge',d:'Ledges ringing the chasm down to Cinderheim\'s first fire, each ring wall broken at one turn; chambers cut into the outer rock.',built:0,liq:'chasm',secrets:1,near:0.85,arena:[14,11],s:SZ.sideD,
    gen:function(c,fi,nf){ L.spiral(c,fi,nf,{rings:3,rooms:5}); }});

  // ══ the recipes (doc 107's sagas) ══
  var S=function(seal,wake,done,need,key,wrong){ return {seal:seal,wake:wake,done:done,need:need||'',key:key||'',wrong:wrong||''}; };
  Object.assign(ZS147.REC,{
    frost_cathedral:{main:'wake',n:3,obj:'bell',key:{id:'bellhammer',n:'the bell-hammer',need:1},sub:'cab',trap:'icicles',light:'#bfe8ff',
      say:S('The stair is frozen shut. Ring the cathedral\'s bells on this floor','The bell rings out — the thunder answers and draws down into the stone','The last bell rings. The ice over the stair cracks and falls away','The bell is frozen silent. You need something to strike it — the bell-hammer','The bell-hammer: iron, wrapped in storm-blue cloth. The frozen bells will ring to it')},
    lake_ring:{main:'lever',n:2,obj:'sluice',key:null,sub:'plate',trap:'bog',light:'#9fe0d0',out:{k:'rock',rock:'tx_v_ore'},
      say:S('The way down is under the witch\'s mire. Turn the old sluices on this floor','The sluice turns — water drains back toward the lake','The last sluice turns. The mire drains, and the stair is dry')},
    moonglass:{main:'pick',n:4,obj:'mirror',key:null,sub:'cab',trap:'shade',light:'#d8e0ff',
      say:S('The way on is in one of the mirrors. Find the mirror that shows the way, not your face','','The mirror shows the way — and the way opens','','','Only your own face looks back. Not this mirror')},
    crystal_grotto:{main:'tune',n:3,obj:'crystal',key:null,sub:'cab',trap:'icicles',light:'#80f0ff',out:{k:'rock',rock:'tx_v_ore'},
      say:S('The grotto\'s song is broken. Tune its crystals in order: the one with one mark first','The crystal hums','The crystals sing together — a hidden way opens in the song','','','A wrong note — the crystals fall silent. Start again from the one with one mark')},
    root_hollow:{main:'wake',n:3,obj:'root',key:{id:'sappot',n:'the sap-pot',need:1},sub:'cab',trap:'bog',light:'#ffd080',out:{k:'rock',rock:'tx_v_roots'},
      say:S('The stair is bound in gnawed root. Bind the gnaw marks on this floor','You seal the gnawed root with sap — it glows and holds','The last gnaw mark is sealed. The root loosens from the stair','The root is gnawed raw. You need sap to seal it — the sap-pot','The sap-pot: warm amber sap from the World Tree\'s own root')},
    observatory:{main:'lever',n:3,obj:'lens',key:null,sub:'cab',trap:'spark',light:'#ffe08a',
      say:S('The sentinel\'s count holds the stair. Re-align the star lenses on this floor','The lens turns to its star','The last lens finds its star. The count stops, and the stair opens')},
    bone_pit:{main:'verse',n:2,obj:'bone',key:null,sub:'plate',trap:'spikes',light:'#d8c8a8',out:{k:'rock'},
      say:S('A bone gate bars the way. Bring back what it lost — its bones lie on this floor','You take up the lost bone','The gate has its bones again. It opens')},
    sky_cloister:{main:'tune',n:3,obj:'windbell',key:null,sub:'cab',trap:'spark',light:'#e8f4ff',gates:1,
      say:S('The storm-bells are silent. Ring them in their order: the one with one mark first','The wind-bell rings','The bells ring in their order. The storm is warned of, and the way opens','','','The bells jangle out of order. Start again from the one with one mark')},
    rivendell:{main:'lever',n:2,obj:'sluice',lab:'Lower the bridge',key:null,sub:'cab',trap:'rubble',light:'#ffc8a0',
      say:S('The bridges are pulled up. Lower them with the winches on this floor','A bridge creaks down across the falls','The last bridge is down. The travelers\' way is open')},
    pillared_hall:{main:'pick',n:4,obj:'pillar',key:null,sub:'cab',trap:'rubble',light:'#ffd8a0',out:{k:'rock'},
      say:S('One pillar here is a lie: its shadow falls the wrong way. Find it','','The lying pillar cracks. Behind it, the way on','','','This pillar\'s deed is true, and its shadow falls true. Not this one')},
    dawn_sanctum:{main:'wake',n:3,obj:'brazier',key:{id:'livingflame',n:'the living flame',need:1},sub:'cab',trap:'shade',light:'#ffb060',
      say:S('The dark holds the stair. Carry the flame from brazier to brazier on this floor','The brazier catches — the dark pulls back','The last brazier burns. The dark lifts from the stair','The brazier is cold. You need the living flame','The living flame, in an iron cup. It does not burn the hand that keeps it')},
    lava_archipelago:{main:'lever',n:2,obj:'vent',key:null,sub:'plate',trap:'flame',light:'#ff7a30',
      say:S('The titan\'s vein runs under the stair. Close its vents on this floor','The vent closes — the vein dims','The vein goes dark and cold. The stair is safe to take')},
    reflecting_hall:{main:'order',n:3,obj:'step',key:null,sub:'cab',trap:'shade',light:'#c0a0ff',
      say:S('Your reflection walks a different way. Follow its steps on the mirror tiles: one mark first','The tile answers','You walk where the reflection walked. The way opens','','','You stepped where your own reflection walks. Start again from the one with one mark')},
    boulder_field:{main:'plates',n:2,obj:'block',key:null,sub:'cab',trap:'flame',light:'#ffa050',out:{k:'rock'},
      say:S('The giant\'s game is unfinished. Push his stones onto their marks on this floor','The stone settles on its mark','The game is finished. The way opens')},
    spiral_chasm:{main:'wake',n:3,obj:'beacon',key:null,sub:'cab',trap:'flame',light:'#ff6a30',out:{k:'abyss',glow:['#ff5020','#ffa040']},
      say:S('The way down the ledge is dark. Light the ledge beacons on this floor','The beacon flares — the hot wind carries its sparks down','The last beacon burns. The way down the ledge is lit')}
  });
  ['frost_cathedral','lake_ring','moonglass','crystal_grotto','root_hollow','observatory','bone_pit','sky_cloister','rivendell','pillared_hall','dawn_sanctum','lava_archipelago','reflecting_hall','boulder_field','spiral_chasm'].forEach(function(k){ ZS147.DONE[k]=1; delete ZSP.OLD[k]; });

  // ══ the other 32 sites: their own layouts, the new format on top ══
  var TRQ={1:'spikes',2:'bog',3:'icicles',4:'flame'}, LQ={1:'#b8f0a0',2:'#9fe0d0',3:'#e8f4ff',4:'#ffb060'};
  if(typeof MAGE_TOWERS!=='undefined')MAGE_TOWERS.forEach(function(M){ var id='mage_'+M.key; if(!ZSP.T[id])return; ZS147.REC[id]={main:'wake',n:2,obj:'ward',key:null,sub:'cab',trap:'spark',light:((typeof MAGE_STYLE_BY_ID!=='undefined'&&MAGE_STYLE_BY_ID[M.bg]&&MAGE_STYLE_BY_ID[M.bg].pal)||{}).rune||'#c080ff',keepShort:1,
      say:S('The stair is bound by '+(M.name||'the mage')+'\'s rune-wards. Break the wards on this floor','The ward breaks with a crack of light','The last ward breaks. The stair is free')}; ZS147.DONE[id]=1; });
  if(typeof CASTLE_ISLANDS!=='undefined')Object.keys(CASTLE_ISLANDS).forEach(function(k){ var C=CASTLE_ISLANDS[k], id='castle_'+k; if(!ZSP.T[id])return; ZS147.REC[id]={main:'lever',n:2,obj:'lever',lab:'Pull the lever',key:null,sub:'cab',trap:TRQ[C.sec]||'spikes',light:LQ[C.sec]||'#ffe08a',keepShort:1,
      say:S('The warden\'s portcullis bars the stair. Its levers are on this floor','A lever clanks down — chains run somewhere in the walls','The last lever falls. The portcullis grinds up')}; ZS147.DONE[id]=1; });
  [['isle_1','bell','Ring the tide-bell','The sea caves\' stair is sealed with the smugglers\' bells. Ring them','The tide-bell rings over the water','The tide-bells ring together. The sea door opens',1,'#9fe0ff'],
   ['isle_2','root','Bind the root','The warrens are bound in bog-root. Bind the gnaw marks','The root holds','The roots let go of the way on',2,'#c8e070'],
   ['ember_cave','brazier','Light the brazier','The cave\'s stair is in the dark. Light its braziers','The brazier catches','The braziers burn. The way down is lit',3,'#ffa050'],
   ['isle_3','brazier','Light the grave-lamp','The crypt sleeps in the dark. Light its grave-lamps','The grave-lamp burns','The lamps burn. The crypt opens',3,'#ff8040'],
   ['isle_4','crystal','Tune the ice crystal','The frozen flood\'s song is broken. Tune its crystals in order','The crystal hums','The ice sings. The way opens',4,'#bfe8ff']].forEach(function(a){ if(!ZSP.T[a[0]])return; ZS147.REC[a[0]]={main:a[1]==='crystal'?'tune':'wake',n:a[1]==='crystal'?3:2,obj:a[1],lab:a[2],key:null,sub:'cab',trap:TRQ[a[6]],light:a[7],keepShort:1,say:S(a[3],a[4],a[5],'','','A wrong note — start again from the one with one mark')}; ZS147.DONE[a[0]]=1; });
  // the two kept layouts that were set aside (round 46) as twins of others: a family of their own now
  D('castle_q1_b',{n:'The thorn keep',d:'A small keep of courtyards round its hall, a gatehouse in each corner, thorn hedges in the yards.',built:1,liq:null,secrets:1,near:0.78,arena:[15,12],s:function(){ return [3*14+6,3*11+6]; }, gen:function(c,fi,nf){ L.ring(c,fi,nf,{cw:14,ch:11,rubble:10}); }});
  D('mage_rime_spire',{n:'The rime hall',d:'A round frozen hall with study-cells along its sides and the mage\'s frozen font in the middle.',built:1,liq:null,secrets:1,near:0.8,arena:[14,11],s:function(){ return [44,40]; }, gen:function(c,fi,nf){ L.hall(c,fi,nf,{depth:5,cols:true,colStep:4,center:'fountain',stubs:1,roomP:0.8}); }});
  if(ZS147.REC.castle_q1_b)ZS147.REC.castle_q1_b.keepShort=0; if(ZS147.REC.mage_rime_spire)ZS147.REC.mage_rime_spire.keepShort=0; delete ZSP.OLD.castle_q1_b; delete ZSP.OLD.mage_rime_spire;

  // outside the walls for the recipes that say (the others: the defaults by element and floor — doc 103's sky, sea, rock, lava)
  if(typeof ZVOID!=='undefined'){ var v0=ZVOID.pick; ZVOID.pick=function(site,T,fi,nf){ var V=v0.apply(this,arguments); try{ var id=site&&site.id, O=ZS147.on&&id&&!ZS147.archived(id)&&ZS147.REC[id]&&ZS147.REC[id].out; if(V&&O){ V.k=O.k; if(O.rock)V.rock=O.rock; if(O.glow)V.glow=O.glow; if(O.k==='rock')V.world=1; } }catch(e){} return V; }; }

  // ══ the archive ══
  ZS147._ar=null;
  ZS147.archived=function(id){ if(ZS147._ar===null){ try{ ZS147._ar=JSON.parse(localStorage.getItem('zeldara_sites_archive')||'{}')||{}; }catch(e){ ZS147._ar={}; } } return !!(ZS147._ar.all||ZS147._ar[id]); };
  ZS147.archive=function(id,on){ if(typeof id==='boolean'){ on=id; id='all'; } ZS147.archived('x'); if(on)ZS147._ar[id]=1; else delete ZS147._ar[id]; if(id==='all'&&!on)ZS147._ar={}; try{ localStorage.setItem('zeldara_sites_archive',JSON.stringify(ZS147._ar)); }catch(e){} ZS147.applyArchive(); return ZS147._ar; };
  // swap each layout to its archived or remade version, and drop the cached floors so the next visit builds the chosen one
  ZS147.applyArchive=function(){ Object.keys(ZS147.ARCH.NEW).forEach(function(id){ var old=ZS147.archived(id); ZSP.T[id]=old&&ZS147.ARCH.T[id]?ZS147.ARCH.T[id]:ZS147.ARCH.NEW[id]; if(old&&ZS147.ARCH.OLD[id])ZSP.OLD[id]=1; else if(!old)delete ZSP.OLD[id]; });
    if(ZSP._d)Object.keys(ZSP._d).forEach(function(k){ delete ZSP._d[k]; }); if(typeof SITE_LAB!=='undefined'&&SITE_LAB.thumbs)SITE_LAB.thumbs={}; };
  ZS147.applyArchive();
  // archived sites keep their old floor counts and no puzzles; a side site's last floor is the elite's den again
  var fl0=ZS147.floors; ZS147.floors=function(s){ if(s&&ZS147.archived(ZS147.zid(s)))return null; return fl0.apply(this,arguments); };
  ZS147.zid=function(s){ if(!s)return ''; if(s.mage)return 'mage_'+s.mage; if(s.castle)return 'castle_'+s.castle; var m=/^isl_adv_(\d)/.exec(s.id||''); if(m)return +m[1]===3?'isle_3':'isle_'+m[1]; return s.design||s.id; };
  // the placer skips archived sites
  var dz=ZSP.design; ZSP.design=function(id,nfl){ if(ZS147.archived(id)){ var on=ZS147.DONE[id]; delete ZS147.DONE[id]; try{ return dz.apply(this,arguments); } finally { if(on)ZS147.DONE[id]=on; } } return dz.apply(this,arguments); };
  // the Site Lab: a switch between the remade sites and the archived ones
  if(typeof _slRenderOpts==='function'){ var ro=_slRenderOpts; _slRenderOpts=function(){ var r=ro.apply(this,arguments); try{ var el=document.getElementById('sl-opts'); if(el){ var a=ZS147.archived('all'), d=document.createElement('div'); d.className='sl-opt'; d.innerHTML='<span>Layouts</span><button class="sl-seg" aria-pressed="'+(!a)+'">Remade (round 147)</button><button class="sl-seg" aria-pressed="'+a+'">Archived (before)</button>';
      var b=d.querySelectorAll('button'); b[0].onclick=function(){ ZS147.archive(false); _slRenderOpts(); }; b[1].onclick=function(){ ZS147.archive(true); _slRenderOpts(); }; el.appendChild(d); } }catch(e){} return r; }; }
})();
