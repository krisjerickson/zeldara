// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzf-sites147.js — round 147: the adventure sites, remade (wave 1: the lengths, and the Gildenmark's five sites).
// ║ Kris's picks (Lab, Nov 30): lengths "screen all of this by 1: side sites are 1-2, unique rewards 2-3, realm sites 3-4. this can go up by 1
// ║ for the 3rd and 4th realms"; outside the walls, layered depth and "the walls are the world": "these are both great"; how to tell the realm's
// ║ sites from the bonus sites: all five (A beacon, B map markers, C words at the door, D grander entrances, E the journal) — 27zzh.
// ║ Built from docs 103/104 (✓): open layouts (great hall, open cavern, courtyard ring; terraces come with Cragland), fight zones apart from
// ║ puzzle rooms, stairs behind a puzzle, secret walls that need a key from the same room, levers, pressure plates and blocks to push, thematic
// ║ traps with a switch, hidden chests at the end of a trap run, and one key object per site — and doc 107's sagas, elements and looks.
// ║ This file: the floor counts, the five layouts, and the puzzle placer. The scene side (what you touch and see) is 27zzg.
// ═══════════════════════════════════════════════════════════════════════
// a painting that is in (asked-for pictures not yet painted are never looked up, so the audit's "asked for, never made" stays clean)
function _zsKnown(id){ try{ return typeof ZScn!=='undefined'&&!!(ZScn.META&&ZScn.META.items&&ZScn.META.items[id])&&ZScn.has(id); }catch(e){ return false; } }
var ZS147={ on:true,
  // ── lengths: by importance and realm ──
  // ★ realm sites (the tower and dungeon each realm needs) · ◆ unique-reward sites (mage towers → spells, castle isles → skills, familiar isles)
  // · ○ side adventures (the twelve bonus sites: relics and armor). Realms 1–2 use the low end, 3–4 one floor more.
  FLOORS:{realm:[3,3,4,4],unique:[2,2,3,3],side:[1,1,2,2]},
  kind:function(s){ if(!s||!s.id)return null; var id=String(s.id);
    if(/^(trial_|forge_|asg|musp|esc|vol)/.test(id)||s.forge||s.asg)return null;
    if(s.mage||s.castle||/^isl_adv_/.test(id))return 'unique';
    if(/^s\d_(tower|dungeon)$/.test(id))return 'realm';
    if(/^s\d_b_/.test(id)||s.bonus)return 'side';
    return null; },
  floors:function(s){ var k=ZS147.kind(s); if(!k)return null; var q=Math.max(1,Math.min(4,s.section||1)); return ZS147.FLOORS[k][q-1]; },
  // the words for each kind (the door, the loading card, the Tome)
  WORD:{realm:function(s){ return s.type==='tower'?'the realm\'s tower: needed to go on':'the realm\'s dungeon: needed to go on'; }, unique:function(s){ return s.mage?'a mage tower: its spell':s.castle?'a castle isle: its skill':'the isle\'s adventure: its familiar'; }, side:function(){ return 'a side adventure'; }},
  word:function(s){ var k=ZS147.kind(s); return k?ZS147.WORD[k](s):''; },
  // minutes per floor (estimates for an average player; doc 104's times, per floor)
  MIN:[4,5,6,7],
  est:function(s){ var n=ZS147.floors(s); if(!n)return null; var q=Math.max(1,Math.min(4,s.section||1)), k=ZS147.kind(s); return Math.round(n*ZS147.MIN[q-1]*(k==='realm'?1.25:1)); },
  // ── the sites remade so far (the others keep their layouts until their wave) ──
  DONE:{silverwood:1,sunken_courtyard:1,elven_library:1,hyrule_keep:1,mushroom_forest:1},
  // ── each site's puzzle recipe (doc 107: its saga, elements and look) ──
  //   main: what seals the stairs (on the last floor it opens the hidden treasure room instead)  ·  key: the site's own key object (found on the
  //   first floor; the main puzzle needs it when need:1)  ·  sub: what opens the treasure room on the other floors  ·  trap: its booby trap
  REC:{
    silverwood:{main:'wake',n:3,obj:'birch',key:{id:'mothlantern',n:'the moth-lantern',need:1},sub:'cab',trap:'shade',light:'#c8b8ff',
      say:{seal:'The stair is sealed in shade. Wake the silver birches of this floor',wake:'You raise the moth-lantern — the birch wakes and sings, and the shade draws back',done:'The last birch sings. The shade lifts to the floor above, and the stair is open',need:'The birch sleeps in the warlock\'s shade. It needs light — the moth-lantern',key:'The moth-lantern: moths of silver light. The sleeping birches will wake to it'}},
    sunken_courtyard:{main:'wake',n:2,obj:'dancer',key:{id:'goblinbar',n:'the goblin\'s iron bar',need:1},sub:'plate',trap:'rubble',light:'#ffd890',
      say:{seal:'The stair down is chained shut. Free the court\'s dancers on this floor',wake:'You pry the shackle open — the dancer runs free, and the courtyard rises a little',done:'The last dancer is free. The chains fall from the stair',need:'The shackle is goblin iron. You need something to pry it with',key:'The goblin\'s iron bar — it will pry a shackle open'}},
    elven_library:{main:'verse',n:3,obj:'verse',key:null,sub:'cab',trap:'spark',light:'#b8f0a0',
      say:{seal:'The way on waits behind the reading room\'s words. Find the three lost verses',wake:'A lost verse, its page a living leaf',done:'You read the three verses aloud. The forest hears — the reading room opens',need:'',key:''}},
    hyrule_keep:{main:'lever',n:2,obj:'winch',lab:'Turn the winch',key:null,sub:'cab',trap:'spikes',light:'#fff0c8',gates:2,
      say:{seal:'The portcullis is down. Its winches are in the gatehouses',wake:'The winch turns — chains rattle somewhere in the keep',done:'The last winch turns. The portcullis rises, and the meadow wind comes in',need:'',key:''}},
    mushroom_forest:{main:'order',n:3,obj:'cap',key:{id:'fairylight',n:'a fairy\'s light',need:0},sub:'cab',trap:'spores',light:'#60f0d0',
      say:{seal:'The caps here sing in an order. Step on them as they sing: first the lowest note',wake:'The cap rings',done:'The caps sing together. The spore-veil over the way on lifts',need:'',key:'A fairy\'s light — the spore clouds part for it'}}
  }
};
// the floors each site has, everywhere the game asks (world entry, islands, the Site Lab, the survey)
(function(){
  if(typeof _rosterSitesFor==='function'){ var r0=_rosterSitesFor; ZS147._r0=r0; _rosterSitesFor=function(sec){ var L=r0.apply(this,arguments); try{ if(ZS147.on)L.forEach(function(s){ var n=ZS147.floors(s); if(n)s.floors=n; }); }catch(e){} return L; }; }
  // the bonus sites no longer seal the realm's tower and dungeon (doc 106: they are side adventures — "needed to finish? no")
  if(typeof _bossSiteGate==='function'){ var g0=_bossSiteGate; _bossSiteGate=function(ps,site,sites){ if(ZS147.on&&site&&site.boss&&(site.type==='tower'||site.type==='dungeon'))return {open:true,need:0,done:0,left:[]}; return g0.apply(this,arguments); }; }
  // a Dungeon launch takes the site's floor count (saved worlds still carry the old counts on their sites)
  var fix=function(d){ try{ if(!ZS147.on||!d||!d.site||d.inspect)return; var n=ZS147.floors(d.site); if(!n&&ZS147.archived&&ZS147.archived(ZS147.zid(d.site)))n=ZS147.oldFloors(d.site); if(!n)return; d.site.floors=n; if(!d.floorStates||!Object.keys(d.floorStates).length){ d.maxFloors=n; if((d.floor||0)>n-1)d.floor=n-1; } }catch(e){} };
  ZS147._fix=fix;
  if(typeof Phaser!=='undefined'&&Phaser.Scenes&&Phaser.Scenes.ScenePlugin){ var SP=Phaser.Scenes.ScenePlugin.prototype; ['launch','start','run'].forEach(function(m){ var f0=SP[m]; if(!f0)return; SP[m]=function(key,data){ if(key==='Dungeon')fix(data); return f0.apply(this,arguments); }; }); }
  var hook=function(){ if(typeof game==='undefined'||!game.scene||game.scene._zs147)return false; game.scene._zs147=1; var s0=game.scene.start; game.scene.start=function(key,data){ if(key==='Dungeon')fix(data); return s0.apply(this,arguments); }; return true; };
  if(!hook())setTimeout(hook,0);
  // the world's saved site list (the floors shown on the map and in the Site Lab)
  ZS147.patchWorld=function(wd){ try{ (wd&&wd.sites||[]).forEach(function(s){ var n=ZS147.floors(s); if(!n&&ZS147.archived&&ZS147.archived(ZS147.zid(s)))n=ZS147.oldFloors(s); if(n)s.floors=n; }); }catch(e){} };
  // the floor counts from before round 147 (for the archive)
  ZS147.oldFloors=function(s){ try{ var id=String(s.id||''), cap=typeof _siteFloorCap==='function'?_siteFloorCap:function(a,n){ return n; };
    if(s.mage&&typeof MAGE_TOWERS!=='undefined'){ var M=MAGE_TOWERS.filter(function(m){ return m.key===s.mage; })[0]; return M?cap('mage_'+M.key,M.floors):null; }
    if(s.castle&&typeof CASTLE_ISLANDS!=='undefined'){ var C=CASTLE_ISLANDS[s.castle]; return C?cap('isl_castle_'+s.castle,C.floors):null; }
    var m=/^isl_adv_(\d)/.exec(id); if(m&&typeof ISL_ADV!=='undefined'){ var A=ISL_ADV[+m[1]]; return A?cap(id,A.floors):null; }
    if(ZS147._r0&&s.section){ var r=ZS147._r0(s.section).filter(function(x){ return x.id===id; })[0]; return r?r.floors:null; } }catch(e){} return null; };
})();

// ═══ the layouts ═══════════════════════════════════════════════════════
ZS147.L={
  // rooms along one edge of a walled box (interior from row/col 2): walls shared, one doorway (2 wide) each, facing the middle
  along:function(c,side,depth,o){ o=o||{}; var R=c.R, W=c.W, H=c.H, out=[], hz=side==='top'||side==='bot', len=hz?W:H;
    var P=function(a,b){ return side==='top'?[a,2+b]:side==='bot'?[a,H-3-b]:side==='left'?[2+b,a]:[W-3-b,a]; }, S=function(a,b,v){ var p=P(a,b); c.set(p[0],p[1],v); };
    var a=(o.start||3)+R.i(0,2);
    while(true){ var w=R.i(o.wmin||7,o.wmax||10); if(a+w>len-(o.end||3))break;
      if(R.chance(o.p===undefined?0.72:o.p)){ for(var b=0;b<depth;b++){ S(a-1,b,2); S(a+w,b,2); for(var i=a;i<a+w;i++)S(i,b,1); } for(var i2=a-1;i2<=a+w;i2++)S(i2,depth,2);
        var d=a+R.i(1,Math.max(1,w-3)); S(d,depth,1); S(d+1,depth,1);
        var p0=P(a,0), p1=P(a+w-1,depth-1); out.push({x:Math.min(p0[0],p1[0]),y:Math.min(p0[1],p1[1]),w:Math.abs(p1[0]-p0[0])+1,h:Math.abs(p1[1]-p0[1])+1,door:[P(d,depth),P(d+1,depth)],out:P(d,depth+1),side:side});
        a+=w+1+(R.chance(0.35)?R.i(2,5):0); }
      else a+=R.i(3,6); }
    return out; },
  // THE GREAT HALL (towers): one wide hall, rooms built into its long sides, colonnades, a centrepiece; few partitions
  hall:function(c,fi,nf,o){ var R=c.R, W=c.W, H=c.H, L=ZS147.L; c.fill(0); c.box(1,1,W-2,H-2,1);
    var dt=o.depth||6, rooms=L.along(c,'top',dt,{p:o.roomP,wmin:o.wmin,wmax:o.wmax}).concat(L.along(c,'bot',dt,{p:o.roomP,wmin:o.wmin,wmax:o.wmax}));
    if(o.sideRooms)rooms=rooms.concat(L.along(c,R.chance(0.5)?'left':'right',o.sideRooms,{start:dt+4,end:dt+4,p:0.8,wmin:6,wmax:8}));
    var y0=2+dt+1, y1=H-3-dt-1, cx=W/2, cy=(y0+y1)/2, doorCol=function(x){ return rooms.some(function(r){ return r.door.some(function(d){ return Math.abs(d[0]-x)<=1; }); }); };
    // colonnades: the silver trunks, the stone pillars
    if(o.cols)[y0+2,y1-2].forEach(function(y){ for(var x=5;x<W-5;x+=o.colStep||4){ if(Math.abs(x-cx)<(o.gapC||4))continue; if(!doorCol(x)&&c.get(x,y)===1)c.set(x,y,6); } });
    // the centrepiece: a garden, a carpet, a fountain
    var rx=Math.min(W*0.16,7), ry=Math.min((y1-y0)*0.24,5); c.ell(cx,cy,rx,ry,5,1); if(o.center==='fountain')c.ell(cx,cy,2.2,1.6,3,5); if(o.center==='grove'){ for(var k=0;k<8;k++){ var a=k/8*Math.PI*2; c.set(cx+Math.cos(a)*(rx-1),cy+Math.sin(a)*(ry-1),6); } }
    c.hints.center=[cx,cy]; c.hints.calm=[[Math.round(cx),Math.round(cy)]];
    // shelf islands (the library): staggered runs with lanes between
    if(o.shelves){ for(var yy=y0+2;yy<=y1-2;yy+=3){ var x=4+((yy/3)%2?2:0); while(x<W-6){ var n=R.i(3,5); var ok=true; for(var i=0;i<n;i++){ var dx=(x+i+0.5-cx)/(rx+2), dy=(yy+0.5-cy)/(ry+2); if(dx*dx+dy*dy<1||doorCol(x+i))ok=false; } if(ok&&R.chance(0.75))for(var i3=0;i3<n;i3++)c.set(x+i3,yy,6,1); x+=n+R.i(2,3); } } }
    // a few partitions, never across the middle
    for(var s=0;s<(o.stubs||0);s++){ var sx=R.i(6,W-7), sy=R.i(y0+1,y1-5), ln=R.i(3,5); if(Math.abs(sx-cx)<rx+3)continue; if(doorCol(sx))continue; for(var j=0;j<ln;j++)c.set(sx,sy+j,2,1); }
    c.hints.rooms=rooms; c.hints.up=[Math.round(cx),y1]; c.hints.kind='hall'; },
  // THE COURTYARD RING (keeps): eight courtyards round the keep's heart, arches between them (two of them gates: a winch opens each from its far side)
  ring:function(c,fi,nf,o){ var R=c.R, W=c.W, H=c.H, cw=o.cw, ch=o.ch; c.fill(0); c.box(1,1,W-2,H-2,2);
    var cell=function(i,j){ return {x:2+i*(cw+1),y:2+j*(ch+1),w:cw,h:ch}; }, rooms=[], C={};
    for(var j=0;j<3;j++)for(var i=0;i<3;i++){ var q=cell(i,j); c.rect(q.x,q.y,q.w,q.h,1); C[i+','+j]=q; }
    var ring=[[0,0],[1,0],[2,0],[2,1],[2,2],[1,2],[0,2],[0,1]], arches=[];
    var arch=function(a,b,wd){ var A=C[a[0]+','+a[1]], B=C[b[0]+','+b[1]], cells=[];
      if(a[1]===b[1]){ var x=Math.max(A.x,B.x)-1, yc=A.y+Math.floor(ch/2)-Math.floor(wd/2)+R.i(-2,2); for(var k=0;k<wd;k++){ c.set(x,yc+k,1); cells.push([x,yc+k]); } }
      else { var y=Math.max(A.y,B.y)-1, xc=A.x+Math.floor(cw/2)-Math.floor(wd/2)+R.i(-3,3); for(var k2=0;k2<wd;k2++){ c.set(xc+k2,y,1); cells.push([xc+k2,y]); } }
      return cells; };
    for(var r=0;r<8;r++)arches.push({cells:arch(ring[r],ring[(r+1)%8],R.i(2,3)),a:ring[r],b:ring[(r+1)%8]});
    var side=[[1,0],[2,1],[1,2],[0,1]][R.i(0,3)]; arch([1,1],side,3);
    // the keep's heart: a well or the old banner stone in a ring of flagstones
    var H0=C['1,1']; c.ell(H0.x+cw/2,H0.y+ch/2,cw*0.3,ch*0.3,5,1); c.hints.calm=[[Math.round(H0.x+cw/2),Math.round(H0.y+ch/2)]]; c.hints.center=c.hints.calm[0];
    // a gatehouse in each corner courtyard (rooms for winches and cabinets)
    [[0,0],[2,0],[0,2],[2,2]].forEach(function(p){ if(!R.chance(o.roomP||0.85))return; var q=C[p[0]+','+p[1]], rw=R.i(5,6), rh=R.i(4,5), left=p[0]===0, top=p[1]===0;
      var x=left?q.x:q.x+q.w-rw, y=top?q.y:q.y+q.h-rh; for(var yy=y-1;yy<=y+rh;yy++)for(var xx=x-1;xx<=x+rw;xx++){ if(xx<q.x-1||yy<q.y-1||xx>q.x+q.w||yy>q.y+q.h)continue; var edge=xx===x-1||yy===y-1||xx===x+rw||yy===y+rh; if(edge&&c.get(xx,yy)===1)c.set(xx,yy,2); }
      var dy=top?y+rh:y-1, dx=x+Math.floor(rw/2); c.set(dx,dy,1); c.set(dx+(left?1:-1),dy,1); rooms.push({x:x,y:y,w:rw,h:rh,door:[[dx,dy],[dx+(left?1:-1),dy]],out:[dx,top?dy+1:dy-1],side:'gh'}); });
    // rubble the goblins left, and the meadow coming back through the flagstones on the higher floors
    for(var k=0;k<(o.rubble||10);k++){ var q2=C[ring[R.i(0,7)][0]+','+ring[R.i(0,7)][1]]; c.set(R.i(q2.x+1,q2.x+q2.w-2),R.i(q2.y+1,q2.y+q2.h-2),6,1); }
    for(var g=0;g<2+fi*2;g++){ var q3=C[ring[R.i(0,7)].join(',')]; c.ell(R.i(q3.x+2,q3.x+q3.w-3),R.i(q3.y+2,q3.y+q3.h-3),R.i(2,3),R.i(1,2),5,1); }
    c.hints.rooms=rooms; c.hints.arches=arches; c.hints.kind='ring'; c.hints.up=[Math.round(C['1,2'].x+cw/2),C['1,2'].y+ch-2]; },
  // THE OPEN CAVERN (dungeons): one great cave, 70–80 % walkable — rock islands, a lake or a chasm bay you walk round, chambers in its walls
  cave:function(c,fi,nf,o){ var R=c.R, W=c.W, H=c.H; c.fill(0); var cx=W/2, cy=H/2, rx=W/2-2.2, ry=H/2-2.2, ph=R.f()*6, p=o.sq||3.4;
    for(var y=1;y<H-1;y++)for(var x=1;x<W-1;x++){ var dx=Math.abs((x+0.5-cx)/rx), dy=Math.abs((y+0.5-cy)/ry), a=Math.atan2(y-cy,x-cx), e=1-0.035*(1+Math.sin(a*3+ph))-0.025*(1+Math.sin(a*7+ph*1.7)); if(Math.pow(dx,p)+Math.pow(dy,p)<Math.pow(e,p))c.g[y*W+x]=1; }
    var rim=function(){ for(var y2=0;y2<H;y2++)for(var x2=0;x2<W;x2++){ if(c.g[y2*W+x2]!==0)continue; for(var j=-1;j<=1;j++)for(var i=-1;i<=1;i++){ var v=c.get(x2+i,y2+j); if(v===1||v===5||v===3||v===6){ c.g[y2*W+x2]=2; j=2; break; } } } };
    // chambers cut into the cave wall: puzzle rooms (one doorway, facing the middle)
    var rooms=[];
    for(var t=0;t<200&&rooms.length<(o.rooms||2);t++){ var rw=R.i(6,8), rh=R.i(5,6), ang=R.f()*Math.PI*2, ex=cx+Math.cos(ang)*(rx-rw*0.6), ey=cy+Math.sin(ang)*(ry-rh*0.6), x0=Math.round(ex-rw/2), y0=Math.round(ey-rh/2);
      if(x0<2||y0<2||x0+rw>W-3||y0+rh>H-3)continue; if(rooms.some(function(r){ return x0<r.x+r.w+4&&x0+rw+4>r.x&&y0<r.y+r.h+4&&y0+rh+4>r.y; }))continue;
      c.rect(x0-1,y0-1,rw+2,rh+2,2); c.rect(x0,y0,rw,rh,1);
      // the doorway on the side facing the middle, and a short way through to the cave
      var hx=Math.abs(cx-(x0+rw/2))/rx>Math.abs(cy-(y0+rh/2))/ry, d0, d1, step;
      if(hx){ var xd=cx>x0+rw/2?x0+rw:x0-1, yd=y0+Math.floor(rh/2); d0=[xd,yd]; d1=[xd,yd+1]; step=[cx>x0?1:-1,0]; }
      else { var yd2=cy>y0+rh/2?y0+rh:y0-1, xd2=x0+Math.floor(rw/2); d0=[xd2,yd2]; d1=[xd2+1,yd2]; step=[0,cy>y0?1:-1]; }
      c.set(d0[0],d0[1],1); c.set(d1[0],d1[1],1); var ox=d0[0]+step[0], oy=d0[1]+step[1]; for(var s=0;s<6;s++){ c.set(ox+step[0]*s,oy+step[1]*s,1); c.set(ox+step[0]*s+(step[0]?0:1),oy+step[1]*s+(step[0]?1:0),1); }
      rooms.push({x:x0,y:y0,w:rw,h:rh,door:[d0,d1],out:[ox,oy],side:'cave'}); }
    // rock islands and standing stones (the cover you fight round)
    for(var k=0;k<(o.islands||7);k++){ var ix=R.i(6,W-7), iy=R.i(6,H-7); if(Math.hypot(ix-cx,iy-cy)<4)continue; c.ell(ix,iy,1.2+R.f()*1.8,1+R.f()*1.3,2,1); }
    c.scatter(6,Math.round(W*H*(o.rocks||0.008)),1,true);
    c.hints.rooms=rooms; c.hints.kind='cave'; c.hints.center=[cx,cy]; c.hints.rim=rim; }
};
// ── the archive: every layout replaced here is kept as it was (ZS147.ARCH), so the old sites can be played again (27zzi: ZS147.archive) ──
ZS147.ARCH={T:{},OLD:(typeof ZSP!=='undefined'&&ZSP.OLD)?Object.assign({},ZSP.OLD):{},NEW:{}};
ZS147.def=function(id,o){ if(typeof ZSP==='undefined'||!ZSP.T)return; var T=ZSP.T; if(!(id in ZS147.ARCH.T))ZS147.ARCH.T[id]=T[id]||null; T[id]=Object.assign({},ZS147.ARCH.T[id]||{},o); ZS147.ARCH.NEW[id]=T[id]; };
(function(T){ if(!T)return; var L=ZS147.L, D=ZS147.def;
  // ── Silverwood Palace — the great hall of silver trunks; the warlock's shade pools between them (doc 107) ──
  D('silverwood',{n:'The silver hall',d:'A great hall of silver trunks: two colonnades of living birches, a grove at its heart, rooms grown into its long sides. Wake the birches floor by floor; each pushes the shade one floor higher.',built:1,liq:null,secrets:1,near:0.8,arena:[17,13],
    s:function(){ return [48,42]; },
    gen:function(c,fi,nf){ L.hall(c,fi,nf,{depth:6,cols:true,colStep:3,center:'grove',stubs:2+fi,roomP:0.7}); }});
  // ── Sunken Courtyard — the summer court under packed earth: broken courtyard walls, fallen columns, the old fountains as calm spots ──
  D('sunken_courtyard',{n:'The buried court',d:'One great hollow under the earth: the summer court\'s broken courtyard walls and fallen columns, its fountains still running, the goblins\' dig-chambers cut into the walls.',built:0,liq:'water',secrets:1,near:0.82,arena:[19,15],
    s:function(fi,nf){ return [74,56]; },
    gen:function(c,fi,nf){ var R=c.R, W=c.W, H=c.H; L.cave(c,fi,nf,{rooms:3,islands:5,rocks:0.004,sq:5});
      // the old courtyards: low broken walls in rectangles, mosaic floors (5) inside
      for(var k=0;k<5;k++){ var w=R.i(9,13), h=R.i(7,9), x=R.i(6,W-w-6), y=R.i(6,H-h-6), bad=false; (c.hints.rooms||[]).forEach(function(r){ if(x<r.x+r.w+3&&x+w+3>r.x&&y<r.y+r.h+3&&y+h+3>r.y)bad=true; }); if(bad)continue;
        c.rect(x+1,y+1,w-2,h-2,5,1); for(var i=x;i<x+w;i++){ if(R.chance(0.55))c.set(i,y,2,1); if(R.chance(0.55))c.set(i,y+h-1,2,1); } for(var j=y;j<y+h;j++){ if(R.chance(0.45))c.set(x,j,2,1); if(R.chance(0.45))c.set(x+w-1,j,2,1); } }
      // fallen columns in rows
      for(var r=0;r<4;r++){ var x0=R.i(6,W-16), y0=R.i(6,H-7), hz=R.chance(0.6); for(var t=0;t<R.i(3,6);t++)if(R.chance(0.8))c.set(hz?x0+t*2:x0,hz?y0:y0+t*2,6,1); }
      // the fountains (calm spots) and a few shallow pools
      var calm=[]; for(var f=0;f<2;f++){ var fx=R.i(10,W-11), fy=R.i(10,H-11); c.ell(fx,fy,3,2.2,5,1); c.ell(fx,fy,1.3,1,3,5); calm.push([fx,fy+3]); }
      for(var q=0;q<2;q++)c.ell(R.i(8,W-9),R.i(8,H-9),R.i(2,3),R.i(1,2),3,1);
      c.hints.calm=calm; c.hints.rim(); }});
  // ── The Leafbound Library — the reading hall: stack-rooms built into its sides, shelf islands with lanes, storm light high up ──
  D('elven_library',{n:'The reading hall',d:'The great reading hall: stack-rooms with one door each along its sides, freestanding shelves in staggered rows with lanes between them, the reading circle at its heart.',built:1,liq:null,secrets:1,near:0.8,arena:[16,12],
    s:function(){ return [50,42]; },
    gen:function(c,fi,nf){ L.hall(c,fi,nf,{depth:7,shelves:true,center:'carpet',stubs:0,roomP:0.8,wmin:7,wmax:9}); }});
  // ── The Pale Keep — the courtyard ring: rubble walls and goblin tunnels below, the meadow back through the flagstones higher up ──
  D('hyrule_keep',{n:'The courtyard ring',d:'Eight courtyards round the keep\'s heart, arches between them; two arches are gates whose winches are on their far side; a gatehouse in each corner courtyard.',built:1,liq:null,secrets:1,near:0.78,arena:[15,12],
    s:function(){ return [3*14+6,3*11+6]; },
    gen:function(c,fi,nf){ L.ring(c,fi,nf,{cw:14,ch:11,rubble:8+fi*2}); }});
  // ── The Toadstool Deep — the fairies' glowing mushroom forest over the abyss, spore fog drifting from the chasm bays ──
  D('mushroom_forest',{n:'The glowing deep',d:'One great cave of giant caps in teal and pink, chasm bays falling away into the glowing abyss, raised paths across them, the fairies\' chambers in its walls.',built:0,liq:'chasm',secrets:1,near:0.8,arena:[17,13],
    s:function(){ return [62,48]; },
    gen:function(c,fi,nf){ var R=c.R, W=c.W, H=c.H; L.cave(c,fi,nf,{rooms:4,islands:3,rocks:0.005,sq:4.5});
      // chasm bays cut in from the cave's edge (the abyss shows through them; ZSD.connect lays bridges where a bay cuts the way)
      for(var b=0;b<4;b++){ var a=R.f()*Math.PI*2, bx=W/2+Math.cos(a)*(W/2-6), by=H/2+Math.sin(a)*(H/2-6), bad=false; (c.hints.rooms||[]).forEach(function(r){ if(Math.abs(bx-(r.x+r.w/2))<r.w/2+6&&Math.abs(by-(r.y+r.h/2))<r.h/2+6)bad=true; }); if(bad)continue; c.ell(bx,by,R.i(2,4),R.i(2,3),3,1); }
      // rings of giant caps (painted pieces on tile 6)
      for(var k=0;k<5;k++){ var gx=R.i(8,W-9), gy=R.i(8,H-9), rr=R.i(2,3); for(var t=0;t<7;t++){ var aa=t/7*Math.PI*2+R.f()*0.3; if(R.chance(0.75))c.set(gx+Math.cos(aa)*rr,gy+Math.sin(aa)*rr*0.8,6,1); } c.set(gx,gy,5,1); }
      c.hints.calm=[[Math.round(W/2),Math.round(H/2)]]; c.hints.rim(); }});
})(typeof ZSP!=='undefined'?ZSP.T:null);
if(typeof ZSP!=='undefined'&&ZSP.OLD)Object.keys(ZS147.DONE).forEach(function(k){ delete ZSP.OLD[k]; });
// the element's light for each remade site (doc 107's looks: moth-light, lantern gold, leaf-green, meadow white, cap teal)
if(typeof ZSPP!=='undefined'&&ZSPP.SITE)Object.keys(ZS147.REC).forEach(function(k){ ZSPP.SITE[k]=Object.assign({},ZSPP.SITE[k]||{},{light:ZS147.REC[k].light}); });

// ═══ the puzzle placer: after the stairs, the arena and the hidden room are in ═══
ZS147.P={
  w:function(v){ return v===1||v===4||v===5; },
  inRoom:function(r,x,y){ return x>=r.x&&y>=r.y&&x<r.x+r.w&&y<r.y+r.h; },
  open8:function(F,x,y){ var g=F.g, W=F.w; for(var j=-1;j<=1;j++)for(var i=-1;i<=1;i++){ var v=g[(y+j)*W+x+i]; if(!(v===1||v===5))return false; } return true; },
  nb8:function(F,x,y){ var n=0, g=F.g, W=F.w; for(var j=-1;j<=1;j++)for(var i=-1;i<=1;i++){ var v=g[(y+j)*W+x+i]; if(v===1||v===5)n++; } return n; },
  wallNb:function(F,x,y){ var g=F.g, W=F.w; return g[(y-1)*W+x]===2||g[(y+1)*W+x]===2||g[y*W+x-1]===2||g[y*W+x+1]===2; },
  place:function(F,R,fi,nf,id){ var REC=ZS147.REC[id]; if(!REC)return; var P=ZS147.P, W=F.w, H=F.h, g=F.g, last=fi===nf-1, rooms=(F.hints&&F.hints.rooms||[]).slice();
    var D=ZSP.bfs(F,F.up), res=new Uint8Array(W*H), pz={objs:[],traps:[],need:0,main:REC.main,obj:REC.obj,id:id,rooms:[],chest:null,last:last};
    var mark=function(x,y,r){ r=r||1; for(var j=-r;j<=r;j++)for(var i=-r;i<=r;i++){ var X=x+i, Y=y+j; if(X>=0&&Y>=0&&X<W&&Y<H)res[Y*W+X]=1; } };
    var near=function(p,x,y,d){ return p&&Math.abs(p[0]-x)<=d&&Math.abs(p[1]-y)<=d; };
    var keepClear=function(x,y){ return !near(F.up,x,y,3)&&!near(F.down,x,y,3)&&!near(F.goal,x,y,4)&&!(F.arena&&x>=F.arena[0]-1&&y>=F.arena[1]-1&&x<=F.arena[0]+F.arena[2]&&y<=F.arena[1]+F.arena[3]); };
    [F.up,F.down,F.goal].forEach(function(p){ if(p)mark(p[0],p[1],2); });
    // the rooms still standing after the stairs and arena were cut (all their cells walkable, reachable, not holding the stairs)
    rooms=rooms.filter(function(r){ var n=0, ok=0; for(var y=r.y;y<r.y+r.h;y++)for(var x=r.x;x<r.x+r.w;x++){ n++; if(P.w(g[y*W+x])&&D[y*W+x]>=0)ok++; } return ok>=n*0.8&&!(F.up&&P.inRoom(r,F.up[0],F.up[1]))&&!(F.down&&P.inRoom(r,F.down[0],F.down[1]))&&keepClear(r.x+(r.w>>1),r.y+(r.h>>1)); });
    // rooms farthest from the way in first (you cross the floor to them)
    rooms.sort(function(a,b){ return D[(b.y+(b.h>>1))*W+b.x+(b.w>>1)]-D[(a.y+(a.h>>1))*W+a.x+(a.w>>1)]; });
    var used=[], useRoom=function(r){ if(used.indexOf(r)<0){ used.push(r); pz.rooms.push([r.x,r.y,r.w,r.h]); } };
    var free=function(x,y){ return x>1&&y>1&&x<W-2&&y<H-2&&(g[y*W+x]===1||g[y*W+x]===5)&&D[y*W+x]>=0&&!res[y*W+x]; };
    // a spot inside a room against its back wall (levers, cabinets, a verse on its lectern)
    var backSpot=function(r){ var c=[]; for(var y=r.y;y<r.y+r.h;y++)for(var x=r.x;x<r.x+r.w;x++){ if(!free(x,y)||!P.wallNb(F,x,y))continue; var dd=Math.min.apply(null,r.door.map(function(d){ return Math.abs(d[0]-x)+Math.abs(d[1]-y); })); if(dd<3)continue; c.push([x,y,dd]); } if(!c.length)return null; c.sort(function(a,b){ return b[2]-a[2]; }); return c[R.i(0,Math.min(2,c.length-1))]; };
    // spots out in the open (things you wake), spread apart
    var openSpots=function(n,minD){ var C=[]; for(var k=0;k<W*H;k++){ var x=k%W, y=(k/W)|0; if(D[k]<(minD||6)||!free(x,y)||!keepClear(x,y)||!(minD<6?P.nb8(F,x,y)>=5:P.open8(F,x,y)))continue; if(rooms.some(function(r){ return P.inRoom(r,x,y); }))continue; C.push([x,y]); }
      var out=[]; for(var t=0;t<n&&C.length;t++){ var best=null, bd=-1; for(var s=0;s<C.length;s+=Math.max(1,Math.floor(C.length/400))){ var p=C[s], md=out.length?Math.min.apply(null,out.map(function(o){ return Math.hypot(o[0]-p[0],o[1]-p[1]); })):D[p[1]*W+p[0]]+R.f()*4; if(md>bd){ bd=md; best=p; } } if(!best)break; out.push(best); mark(best[0],best[1],2); } return out; };
    var add=function(o){ pz.objs.push(o); mark(o.x,o.y,1); return o; };
    // ── the site's key object, on the first floor, in the farthest room (or out in the open) ──
    if(REC.key&&fi===0){ var kr=rooms[0], ks=kr?backSpot(kr):null; if(ks){ useRoom(kr); add({t:'sitekey',x:ks[0],y:ks[1],key:REC.key.id}); } else { var o0=openSpots(1,10)[0]; if(o0)add({t:'sitekey',x:o0[0],y:o0[1],key:REC.key.id}); } }
    // ── the main puzzle ──
    // spots against a wall anywhere (when a layout has no rooms), spread apart
    var wallSpots=function(k){ var C=[]; for(var q=0;q<W*H;q++){ var x=q%W, y=(q/W)|0; if(D[q]<6||!free(x,y)||!keepClear(x,y)||!P.wallNb(F,x,y))continue; C.push([x,y]); }
      var out=[]; for(var t=0;t<k&&C.length;t++){ var best=null, bd=-1; for(var s2=0;s2<C.length;s2+=Math.max(1,Math.floor(C.length/500))){ var p=C[s2]; if(!free(p[0],p[1]))continue; var md=out.length?Math.min.apply(null,out.map(function(o){ return Math.hypot(o[0]-p[0],o[1]-p[1]); })):D[p[1]*W+p[0]]+R.f()*4; if(md>bd){ bd=md; best=p; } } if(!best)break; out.push(best); mark(best[0],best[1],2); } return out; };
    var spots=function(k,wall){ var out=[], fr=rooms.filter(function(r){ return used.indexOf(r)<0; }); if(!(F.secrets||[]).some(function(q){ return q[2]==="room"; }))fr=fr.slice(0,Math.max(0,fr.length-1));      /* keep a room back for the hidden room */
      if(wall)for(var i=0;i<fr.length&&out.length<k;i++){ var sp=backSpot(fr[i]); if(!sp)continue; useRoom(fr[i]); mark(sp[0],sp[1],1); out.push(sp); }
      if(out.length<k&&!wall)out=out.concat(openSpots(k-out.length,8)); if(out.length<k)out=out.concat(wallSpots(k-out.length)); if(out.length<k)out=out.concat(openSpots(k-out.length,4)); return out.slice(0,k); };
    // a block and its plate: the block two tiles from the plate, the hero's push spot behind it (near: a walk of lo..hi from a cell, or anywhere)
    var plateAt=function(D2,lo,hi,main){ for(var t2=0;t2<600;t2++){ var k2=R.i(0,W*H-1), px=k2%W, py=(k2/W)|0; if((D2[k2]<lo||D2[k2]>hi)||!free(px,py)||!keepClear(px,py))continue; var dirs=[[1,0],[-1,0],[0,1],[0,-1]][R.i(0,3)], bx=px-dirs[0]*2, by=py-dirs[1]*2, hx=px-dirs[0]*3, hy=py-dirs[1]*3, mx2=px-dirs[0], my2=py-dirs[1];
        if(!free(bx,by)||!free(mx2,my2)||!free(hx,hy)||!P.open8(F,bx,by))continue; add({t:'plate',x:px,y:py,main:main?1:0}); add({t:'block',x:bx,y:by,hx:hx,hy:hy,main:main?1:0}); return true; } return false; };
    ZS147.P._plateAt=plateAt;
    var m=REC.main, ok=false, n=REC.n;
    if(m==='wake'){ var S=spots(n,false); if(S.length===n){ S.forEach(function(p,i){ add({t:'wake',x:p[0],y:p[1],i:i}); }); ok=true; } }
    else if(m==='lever'||m==='verse'||m==='pick'||m==='tune'){ var S1=spots(n,true); if(S1.length===n){ var ord=[]; for(var q0=0;q0<n;q0++)ord.push(q0); ord.sort(function(){ return R.f()-0.5; }); var right=R.i(0,n-1);
        S1.forEach(function(p,i){ var o={t:m,x:p[0],y:p[1],i:m==='tune'?ord[i]:i}; if(m==='pick'&&i===right)o.right=1; add(o); }); ok=true; } }
    else if(m==='plates'){ var got2=0; for(var q1=0;q1<n;q1++)if(plateAt(D,8,1e9,true))got2++; ok=got2===n; if(!ok)pz.objs=pz.objs.filter(function(o){ return !o.main; }); }
    else if(m==='order'){ var fr=rooms.filter(function(r){ return used.indexOf(r)<0&&r.w>=6; })[0], cells=null;
      if(fr){ var my=fr.y+Math.floor(fr.h/2), mx=fr.x+Math.floor(fr.w/2)-2; cells=[[mx,my],[mx+2,my],[mx+4,my]].filter(function(p){ return free(p[0],p[1]); }); if(cells.length===3)useRoom(fr); else cells=null; }
      if(!cells){ var S3=openSpots(1,10)[0]||openSpots(1,4)[0]; if(S3){ for(var j0=-2;j0<=2;j0++)for(var i0=-2;i0<=2;i0++)res[(S3[1]+j0)*W+S3[0]+i0]=0; cells=[[S3[0]-2,S3[1]],[S3[0],S3[1]],[S3[0]+2,S3[1]]].filter(function(p){ return free(p[0],p[1]); }); if(cells.length<3){ cells=[[S3[0],S3[1]-2],[S3[0],S3[1]],[S3[0],S3[1]+2]].filter(function(p){ return free(p[0],p[1]); }); if(cells.length<3)cells=null; } } }
      if(cells){ var ord2=[0,1,2].sort(function(){ return R.f()-0.5; }); cells.forEach(function(p,i){ add({t:'step',x:p[0],y:p[1],i:ord2[i]}); }); ok=true; } }
    if(ok){ pz.need=n; pz.seal=!last; }
    // ── the treasure room: its door is a secret wall — a key in a cabinet nearby (or, on the last floor, the main puzzle) opens it ──
    if(!REC.keepShort){ (F.secrets||[]).filter(function(s){ return s[2]==='short'; }).forEach(function(s){ g[s[1]*W+s[0]]=2; }); F.secrets=(F.secrets||[]).filter(function(s){ return s[2]!=='short'; }); }
    F.secrets=(F.secrets||[]).sort(function(a,b){ return (a[2]==='room'?0:1)-(b[2]==='room'?0:1); });
    if(!F.secrets.some(function(q){ return q[2]==='room'; })){ var hr=rooms.filter(function(r){ return used.indexOf(r)<0&&r.door&&r.door.length; })[0];
      if(hr){ var dc=hr.door[0], d2c=hr.door[1]; g[dc[1]*W+dc[0]]=7; if(d2c)g[d2c[1]*W+d2c[0]]=2; var ins=null; [[0,1],[0,-1],[1,0],[-1,0]].forEach(function(d){ var X=dc[0]+d[0], Y=dc[1]+d[1]; if(!ins&&P.inRoom(hr,X,Y))ins=[X,Y]; });
        var Dn=ZSP.bfs(F,F.up), tg=F.down||F.goal; if(tg&&Dn[tg[1]*W+tg[0]]>=0){ useRoom(hr); pz.rooms.pop(); F.secrets.push([dc[0],dc[1],'room',ins||[hr.x,hr.y]]); F.treasure=[hr.x+(hr.w>>1),hr.y+(hr.h>>1)]; pz.treasure=F.treasure; D=Dn; } else { g[dc[1]*W+dc[0]]=1; if(d2c)g[d2c[1]*W+d2c[0]]=1; } } }
    if(!F.secrets.some(function(q){ return q[2]==='room'; })){ // no spare room: a pocket cut into the solid rock beside the floor, its door a cracked wall
      for(var tp=0;tp<6000;tp++){ var rw2=R.i(3,5), rh2=R.i(2,4), x0=R.i(2,W-rw2-3), y0=R.i(2,H-rh2-3), okp=true; for(var yy=y0-1;yy<=y0+rh2&&okp;yy++)for(var xx=x0-1;xx<=x0+rw2;xx++){ var vv=g[yy*W+xx]; if(vv!==0&&vv!==2){ okp=false; break; } } if(!okp)continue;
        var dsx=x0+(rw2>>1), opts=[[dsx,y0+rh2,0,1],[dsx,y0-1,0,-1]], hit=null; opts.forEach(function(o){ var X=o[0]+o[2], Y=o[1]+o[3]; if(!hit&&X>0&&Y>0&&X<W-1&&Y<H-1&&(g[Y*W+X]===1||g[Y*W+X]===5)&&D[Y*W+X]>=0&&keepClear(X,Y))hit=o; }); if(!hit)continue;
        for(var yy2=y0-1;yy2<=y0+rh2;yy2++)for(var xx2=x0-1;xx2<=x0+rw2;xx2++)g[yy2*W+xx2]=(yy2<y0||xx2<x0||yy2>=y0+rh2||xx2>=x0+rw2)?2:5; g[hit[1]*W+hit[0]]=7;
        F.secrets.push([hit[0],hit[1],'room',[hit[0],hit[1]-hit[3]]]); F.treasure=[x0+(rw2>>1),y0+(rh2>>1)]; pz.treasure=F.treasure; break; } }
    if(!F.secrets.some(function(q){ return q[2]==='room'; })){ // still none (a maze): the end of a blind passage becomes the hidden room, its mouth a cracked wall
      var w4=function(x,y){ var L4=[]; [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){ var v=g[(y+d[1])*W+x+d[0]]; if(v===1||v===5||v===4)L4.push([x+d[0],y+d[1]]); }); return L4; }, off=R.i(0,W*H-1), Dd=ZSP.bfs(F,F.up);
      for(var q6=0;q6<W*H;q6++){ var k7=(q6+off)%(W*H), x7=k7%W, y7=(k7/W)|0; if(Dd[k7]<6||!(g[k7]===1||g[k7]===5)||w4(x7,y7).length!==1||res[k7])continue;
        var chain=[[x7,y7]], prev=null, cx7=x7, cy7=y7, okc=true; for(var st7=0;st7<14;st7++){ var nb7=w4(cx7,cy7).filter(function(p){ return !prev||p[0]!==prev[0]||p[1]!==prev[1]; }); if(nb7.length!==1)break; var nx7=nb7[0]; if(w4(nx7[0],nx7[1]).length>=3)break; prev=[cx7,cy7]; cx7=nx7[0]; cy7=nx7[1]; chain.push([cx7,cy7]); }
        if(chain.length<3)continue; chain.forEach(function(p){ if(res[p[1]*W+p[0]]||!keepClear(p[0],p[1])||g[p[1]*W+p[0]]===4)okc=false; }); if(!okc)continue;
        var dm=chain[chain.length-1]; g[dm[1]*W+dm[0]]=7; var Dn2=ZSP.bfs(F,F.up), tg2=F.down||F.goal; if(!tg2||Dn2[tg2[1]*W+tg2[0]]<0){ g[dm[1]*W+dm[0]]=1; continue; }
        F.secrets.push([dm[0],dm[1],'room',chain[chain.length-2]]); F.treasure=chain[0]; pz.treasure=F.treasure; D=Dn2; chain.forEach(function(p){ mark(p[0],p[1],0); }); break; } }
    if(!F.secrets.some(function(q){ return q[2]==='room'; })){ // an open floor (islands, lattices): a small walled vault standing on the floor itself
      for(var tv=0;tv<1500;tv++){ var vw=R.i(3,4), vh=R.i(2,3), vx=R.i(3,W-vw-4), vy=R.i(3,H-vh-4), okv=true; for(var yv=vy-2;yv<=vy+vh+1&&okv;yv++)for(var xv=vx-2;xv<=vx+vw+1;xv++){ var kv=yv*W+xv; if(!(g[kv]===1||g[kv]===5)||res[kv]||!keepClear(xv,yv)){ okv=false; break; } } if(!okv)continue;
        var keep=[]; for(var yv2=vy-1;yv2<=vy+vh;yv2++)for(var xv2=vx-1;xv2<=vx+vw;xv2++){ keep.push([yv2*W+xv2,g[yv2*W+xv2]]); g[yv2*W+xv2]=(yv2<vy||xv2<vx||yv2>=vy+vh||xv2>=vx+vw)?2:5; }
        var dvx=vx+(vw>>1), dvy=vy+vh; g[dvy*W+dvx]=7; var Dv=ZSP.bfs(F,F.up), tv2=F.down||F.goal, fine=!!(tv2&&Dv[tv2[1]*W+tv2[0]]>=0)&&pz.objs.every(function(o){ return o.t==='gate'||o.t==='block'||Dv[o.y*W+o.x]>=0; });
        if(!fine){ keep.forEach(function(k){ g[k[0]]=k[1]; }); continue; }
        F.secrets.push([dvx,dvy,'room',[dvx,dvy-1]]); F.treasure=[dvx,vy]; pz.treasure=F.treasure; D=Dv; for(var yv3=vy-1;yv3<=vy+vh;yv3++)for(var xv3=vx-1;xv3<=vx+vw;xv3++)res[yv3*W+xv3]=1; break; } }
    if(!F.secrets.some(function(q){ return q[2]==='room'; })){ // round 148: still none — a smaller vault with a one-cell margin
      for(var tv=0;tv<3000;tv++){ var vw=R.i(2,3), vh=2, vx=R.i(2,W-vw-3), vy=R.i(2,H-vh-3), okv=true; for(var yv=vy-1;yv<=vy+vh&&okv;yv++)for(var xv=vx-1;xv<=vx+vw;xv++){ var kv=yv*W+xv; if(!(g[kv]===1||g[kv]===5)||res[kv]||!keepClear(xv,yv)){ okv=false; break; } } if(!okv)continue;
        var keep=[]; for(var yv2=vy-1;yv2<=vy+vh;yv2++)for(var xv2=vx-1;xv2<=vx+vw;xv2++){ keep.push([yv2*W+xv2,g[yv2*W+xv2]]); g[yv2*W+xv2]=(yv2<vy||xv2<vx||yv2>=vy+vh||xv2>=vx+vw)?2:5; }
        var dvx=vx+(vw>>1), dvy=vy+vh; g[dvy*W+dvx]=7; var Dv=ZSP.bfs(F,F.up), tv2=F.down||F.goal, fine=!!(tv2&&Dv[tv2[1]*W+tv2[0]]>=0)&&pz.objs.every(function(o){ return o.t==='gate'||o.t==='block'||Dv[o.y*W+o.x]>=0; });
        if(!fine){ keep.forEach(function(k){ g[k[0]]=k[1]; }); continue; }
        F.secrets.push([dvx,dvy,'room',[dvx,dvy-1]]); F.treasure=[dvx,vy]; pz.treasure=F.treasure; D=Dv; for(var yv3=vy-1;yv3<=vy+vh;yv3++)for(var xv3=vx-1;xv3<=vx+vw;xv3++)res[yv3*W+xv3]=1; break; } }
    if(!F.secrets.some(function(q){ return q[2]==='room'; })){ // round 148: islands over the void or the sky — a small walled vault built out from the edge of the floor
      var Dw=ZSP.bfs(F,F.up), cand=[]; for(var kw=0;kw<W*H;kw++){ var xw=kw%W, yw=(kw/W)|0; if(Dw[kw]<4||res[kw]||!keepClear(xw,yw)||!(g[kw]===1||g[kw]===5))continue;
        [[0,-1],[0,1],[-1,0],[1,0]].forEach(function(d){ var vw=2+(d[1]?1:0), vh=2, dx=xw+d[0], dy=yw+d[1], x0,y0;      /* the door is the cell beyond the floor; the room lies past it */
          if(d[1]===-1){ x0=dx-(vw>>1); y0=dy-vh; } else if(d[1]===1){ x0=dx-(vw>>1); y0=dy+1; } else if(d[0]===-1){ x0=dx-vw; y0=dy-(vh>>1); } else { x0=dx+1; y0=dy-(vh>>1); }
          if(x0<2||y0<2||x0+vw>W-2||y0+vh>H-2)return; var okw=g[dy*W+dx]===3; for(var yy=y0-1;yy<=y0+vh&&okw;yy++)for(var xx=x0-1;xx<=x0+vw;xx++){ if(xx===dx&&yy===dy)continue; if(g[yy*W+xx]!==3){ okw=false; break; } } if(okw)cand.push([dx,dy,x0,y0,vw,vh,[xw,yw]]); }); }
      if(cand.length){ var cw=cand[R.i(0,cand.length-1)], dx=cw[0], dy=cw[1], x0=cw[2], y0=cw[3], vw=cw[4], vh=cw[5];
        for(var yy=y0-1;yy<=y0+vh;yy++)for(var xx=x0-1;xx<=x0+vw;xx++)g[yy*W+xx]=(yy<y0||xx<x0||yy>=y0+vh||xx>=x0+vw)?2:5; g[dy*W+dx]=7;
        var inC=[Math.max(x0,Math.min(x0+vw-1,dx)),Math.max(y0,Math.min(y0+vh-1,dy))]; F.secrets.push([dx,dy,'room',inC]); F.treasure=[x0+(vw>>1),y0+(vh>>1)]; pz.treasure=F.treasure; D=ZSP.bfs(F,F.up);
        for(var yy2=y0-1;yy2<=y0+vh;yy2++)for(var xx2=x0-1;xx2<=x0+vw;xx2++)res[yy2*W+xx2]=1; } }
    var sec=F.secrets[0];
    if(sec){ var door=[sec[0],sec[1]], outC=null; [[0,1],[0,-1],[1,0],[-1,0]].forEach(function(d){ var X=door[0]+d[0], Y=door[1]+d[1]; if(!outC&&D[Y*W+X]>=0&&P.w(g[Y*W+X]))outC=[X,Y]; });
      pz.secret={x:door[0],y:door[1],lock:last&&ok?'main':REC.sub};
      if(!(last&&ok)&&outC){ var D2=ZSP.bfs(F,outC);
        if(REC.sub==='plate'){ // a pressure plate by the hidden door, and a block to push onto it
          var done=plateAt(D2,3,12,false);
          if(!done)pz.secret.lock='cab'; }
        if(pz.secret.lock==='cab'){ var best=null; for(var k3=0;k3<W*H;k3++){ var cx=k3%W, cy=(k3/W)|0; if(D2[k3]<4||D2[k3]>14||!free(cx,cy)||!P.wallNb(F,cx,cy)||!keepClear(cx,cy))continue; if(!best||R.f()<0.08)best=[cx,cy]; } if(best)add({t:'cab',x:best[0],y:best[1]}); else pz.secret.lock=null; } }
      mark(door[0],door[1],1); }
    // ── gates (the courtyard ring): two arches are portcullises; the winch for each stands on its far side ──
    if(REC.gates&&F.hints&&F.hints.arches){ var arches=F.hints.arches.slice().sort(function(){ return R.f()-0.5; }), gn=0;
      for(var a=0;a<arches.length&&gn<REC.gates;a++){ var A=arches[a], cl=A.cells.filter(function(p){ return P.w(g[p[1]*W+p[0]]); }); if(cl.length<2)continue; if(cl.some(function(p){ return res[p[1]*W+p[0]]; }))continue;
        cl.forEach(function(p){ g[p[1]*W+p[0]]=2; }); var D3=ZSP.bfs(F,F.up), tgt=F.down||F.goal; if(!tgt||D3[tgt[1]*W+tgt[0]]<0){ cl.forEach(function(p){ g[p[1]*W+p[0]]=1; }); continue; }
        // the far side: the neighbour cell of the arch with the larger walk from the way in
        var sides=[]; cl.forEach(function(p){ [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){ var X=p[0]+d[0], Y=p[1]+d[1]; if(D3[Y*W+X]>=0)sides.push([X,Y,D3[Y*W+X]]); }); });
        if(!sides.length){ cl.forEach(function(p){ g[p[1]*W+p[0]]=1; }); continue; } sides.sort(function(p,q){ return q[2]-p[2]; }); var fs=sides[0];
        // the winch: two steps into the far courtyard, against nothing in the way
        var wx=fs[0]+(fs[0]-cl[0][0]>0?1:fs[0]-cl[0][0]<0?-1:0), wy=fs[1]+(fs[1]-cl[0][1]>0?1:fs[1]-cl[0][1]<0?-1:0); if(!free(wx,wy)){ wx=fs[0]; wy=fs[1]; }
        cl.forEach(function(p){ g[p[1]*W+p[0]]=1; }); add({t:'gate',x:cl[0][0],y:cl[0][1],cells:cl,g:gn}); add({t:'winch',x:wx,y:wy,g:gn}); cl.forEach(function(p){ mark(p[0],p[1],1); }); gn++; } }
    // ── the trap: a run of the way across the floor, its switch at the near end, a hidden chest at the far end ──
    var tgt2=F.down||F.goal; if(tgt2&&REC.trap){ var walkTo=function(tg){ var Dt=ZSP.bfs(F,tg), pa=[], cur=F.up.slice(), guard=0; while(guard++<4000){ pa.push(cur); var k4=cur[1]*W+cur[0]; if(Dt[k4]<=0)break; var nxt=null; [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){ var X=cur[0]+d[0], Y=cur[1]+d[1]; if(!nxt&&Dt[Y*W+X]>=0&&Dt[Y*W+X]<Dt[k4])nxt=[X,Y]; }); if(!nxt)break; cur=nxt; } return pa; };
      var path=walkTo(tgt2); if(path.length<=30){ var Df=ZSP.bfs(F,F.up), fm=0, fk=-1; for(var q5=0;q5<W*H;q5++)if(Df[q5]>fm&&!res[q5]){ fm=Df[q5]; fk=q5; } if(fk>=0)path=walkTo([fk%W,(fk/W)|0]); }      /* the way in to the stair is short: the trap guards the floor's far side */
      var tryTrap=function(path,mL,mC){ if(path.length>mL){ var i0=Math.round(path.length*(0.35+R.f()*0.2)), seg=path.slice(i0,i0+Math.min(9,Math.max(5,Math.round(path.length*0.25)))), cells={}, list=[];
        seg.forEach(function(p){ for(var j=-1;j<=1;j++)for(var i=-1;i<=1;i++){ var X=p[0]+i, Y=p[1]+j, k5=Y*W+X; if(cells[k5]||!P.w(g[k5])||g[k5]===4||res[k5]||!keepClear(X,Y))continue; cells[k5]=1; list.push([X,Y]); } });
        if(list.length>=mC){ var st=path[Math.max(0,i0-3)], sw=null; for(var r2=1;r2<=4&&!sw;r2++)for(var j2=-r2;j2<=r2&&!sw;j2++)for(var i2=-r2;i2<=r2;i2++){ var X2=st[0]+i2, Y2=st[1]+j2; if(free(X2,Y2)&&!cells[Y2*W+X2]&&P.wallNb(F,X2,Y2)){ sw=[X2,Y2]; break; } }
          if(!sw)for(var r3=1;r3<=3&&!sw;r3++)for(var j3=-r3;j3<=r3&&!sw;j3++)for(var i3=-r3;i3<=r3;i3++){ var X3=st[0]+i3, Y3=st[1]+j3; if(free(X3,Y3)&&!cells[Y3*W+X3]){ sw=[X3,Y3]; break; } }
          pz.traps.push({kind:REC.trap,cells:list,sw:sw}); list.forEach(function(p){ res[p[1]*W+p[0]]=1; }); if(sw)add({t:'rune',x:sw[0],y:sw[1],trap:0});
          // the hidden chest: just past the far end, off the way
          var en=seg[seg.length-1], bestC=null, bd=-1; for(var j4=-4;j4<=4;j4++)for(var i4=-4;i4<=4;i4++){ var X4=en[0]+i4, Y4=en[1]+j4, k6=Y4*W+X4; if(!free(X4,Y4)||cells[k6]||!keepClear(X4,Y4))continue; var off=Math.min.apply(null,path.map(function(p){ return Math.abs(p[0]-X4)+Math.abs(p[1]-Y4); })); if(off>bd&&off<=4){ bd=off; bestC=[X4,Y4]; } }
          if(bestC&&bd>=2){ pz.chest=bestC; mark(bestC[0],bestC[1],1); } return true; } } return false; };
      if(!tryTrap(path,18,8)){ var Dg=ZSP.bfs(F,F.up), gm=0, gk=-1; for(var q8=0;q8<W*H;q8++)if(Dg[q8]>gm&&!res[q8]){ gm=Dg[q8]; gk=q8; } var p8=gk>=0?walkTo([gk%W,(gk/W)|0]):path; if(!tryTrap(p8,10,5)&&!tryTrap(path,8,5)&&!tryTrap(p8,4,4)&&!tryTrap(path,4,4)){ var Dh=ZSP.bfs(F,F.up), far=[]; for(var q9=0;q9<W*H;q9++)if(Dh[q9]>=12&&!res[q9])far.push(q9); for(var t9=0;t9<60&&far.length;t9++){ var k9=far[R.i(0,far.length-1)]; if(tryTrap(walkTo([k9%W,(k9/W)|0]),6,4))break; } } } }      /* round 148: a shorter trap where the floor has no long way (lattices, islands) */
    F.pz=pz; F.reserve=res; },
  // is the floor still finishable with everything in place? (the gates shut, blocks standing)
  check:function(F){ var pz=F.pz; if(!pz)return true; var W=F.w, g=F.g, saved=[]; pz.objs.forEach(function(o){ if(o.t==='gate')o.cells.forEach(function(p){ saved.push([p[1]*W+p[0],g[p[1]*W+p[0]]]); g[p[1]*W+p[0]]=2; }); if(o.t==='block'){ saved.push([o.y*W+o.x,g[o.y*W+o.x]]); g[o.y*W+o.x]=2; } }); (F.secrets||[]).forEach(function(q){ var k=q[1]*W+q[0]; if(g[k]===7){ saved.push([k,7]); g[k]=1; } });      /* a cracked wall opens by its trick (the cabinet, the plate or the puzzle) */
    var D=ZSP.bfs(F,F.up), t=F.down||F.goal, ok=!!(t&&D[t[1]*W+t[0]]>=0)&&pz.objs.every(function(o){ return o.t==='gate'||o.t==='block'||D[o.y*W+o.x]>=0; });
    saved.reverse().forEach(function(s){ g[s[0]]=s[1]; }); return ok; }
};
// the placer runs on every floor of a remade site, after ZSP.design has laid the stairs, the arena and the hidden room
if(typeof ZSP!=='undefined'){ var _zs147d=ZSP.design; ZSP.design=function(id,nfl){ var key=id+'|'+nfl, had=ZSP._d&&ZSP._d[key], D=_zs147d.apply(this,arguments);
    try{ if(D&&!had&&ZS147.on&&ZS147.DONE[id]&&ZS147.REC[id])D.floors.forEach(function(F,fi){ if(F.pz)return; var R=rngOf(ZSD.seed(id)*53+fi*131+nfl); ZS147.P.place(F,R,fi,nfl,id); if(!ZS147.P.check(F)){ F.pz.objs=F.pz.objs.filter(function(o){ return o.t!=='gate'&&o.t!=='winch'; }); } }); }catch(e){ if(typeof console!=='undefined')console.warn('zs147 place',e&&e.message); }
    return D; }; }
// the painter carries the puzzle onto the floor's map, and keeps its furniture off the puzzle's cells
if(typeof ZSPP!=='undefined'){ var _zs147p=ZSPP.paint; ZSPP.paint=function(F,site,opt,fi,nf){ var m=_zs147p.apply(this,arguments); try{ if(F.pz){ m.site.pz=F.pz; m.site.rooms=(F.hints&&F.hints.rooms||[]).map(function(r){ return [r.x,r.y,r.w,r.h]; }); m.site.calm=F.hints&&F.hints.calm||null; } }catch(e){} return m; }; }
// outside the walls (doc 103 §5, Kris's picks): which fill each remade site's floors get
if(typeof ZVOID!=='undefined'){ var _zs147v=ZVOID.pick; ZVOID.pick=function(site,T,fi,nf){ var V=_zs147v.apply(this,arguments); try{ var id=site&&site.id; if(!V||!ZS147.on||!ZS147.DONE[id]||(ZS147.archived&&ZS147.archived(id)))return V;
      if(id==='sunken_courtyard'){ V.k='rock'; V.rock='tx_v_roots'; V.world=1; }      // 4: the walls are the world — packed earth, roots and buried statues to the screen's edge
      else if(id==='mushroom_forest'){ V.k='abyss'; V.glow=['#40e0c0','#ff70c8']; }      // 3: the abyss with a glow (teal and pink fungus light)
      else if(id==='elven_library'){ V.k='sea'; V.sea='canopy'; V.depth=1; }      // 2: layered depth — near branches, the canopy, the storm sky far off
      // Silverwood and the Pale Keep: 1, the sky and the far land (the ground floor stands in the Gildenmark's meadows; upper floors look out over it)
    }catch(e){} return V; }; }
