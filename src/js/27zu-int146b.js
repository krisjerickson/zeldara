// ═══════════════════════════════════════════════════════════════════════
// ║ 27zu-int146b.js — round 146: the rest of the Interiors study (Kris ✓ all 131; notes per room).
// ║  · The stables: one stall per mount you own (up to six), your mount standing in it; one empty stall while you have none.
// ║  · The Glimmerhall: the painted glass furnace and fusing bench (if_glassfurnace, if_fusebench, asked for in r146d); until they come, the
// ║    painted forge hearth and long table stand in, never the old pixel drawing.
// ║  · Your hall: its doorway is on the LEFT wall (the bedroom's is on its right wall), not at the front; the hall has no front door.
// ║ Switch: ZINT146B.on.
// ═══════════════════════════════════════════════════════════════════════
var ZINT146B={ on:true, STALLS:[[1,2],[3,2],[9,2],[11,2],[1,4],[11,4]],
  ws:function(){ try{ return game.scene.getScene('World'); }catch(e){ return null; } },
  owned:function(){ var w=ZINT146B.ws(), ps=w&&w.playerState; return ((ps&&ps.ownedMounts)||[]).filter(function(id){ return typeof CHAR_BY_ID!=='undefined'&&CHAR_BY_ID['mt_'+id]; }).slice(0,6); } };
(function(){ if(typeof buildInterior==='undefined'||typeof INTERIOR_LAYOUTS==='undefined')return; var b0=buildInterior;
  buildInterior=function(type){ if(!ZINT146B.on)return b0.apply(this,arguments); var Zs=typeof _scn==='function'?_scn():null, L=INTERIOR_LAYOUTS[type], keep=null;
    try{
      if(type==='glimmerhall'&&L&&Zs){ keep=L.props; L.props=L.props.map(function(p){ var o=Object.assign({},p[5]||{}); if(p[0]==='glassfurnace')o.pid=Zs.has('if_glassfurnace')?'if_glassfurnace':'if_forgehearth'; if(p[0]==='fusebench'){ o.pid=Zs.has('if_fusebench')?'if_fusebench':'if_longtable'; return [p[0],7,5,4,1,o]; } return [p[0],p[1],p[2],p[3],p[4],o]; });      /* the fusing bench stands in front of Sólveig, not over her */ }
      if(type==='stables'&&L){ keep=L.props; var own=ZINT146B.owned(), n=Math.max(1,own.length); L.props=L.props.filter(function(p){ return p[0]!=='stall'; }).concat(ZINT146B.STALLS.slice(0,n).map(function(s){ return ['stall',s[0],s[1],2,1,{}]; })); }
    }catch(e){ console.warn('int146b',e); }
    var m; try{ m=b0.apply(this,arguments); }finally{ if(keep)L.props=keep; }
    try{ if(m&&type==='stables')m.stalls146=ZINT146B.STALLS.slice(0,Math.max(1,ZINT146B.owned().length));
      if(m&&type==='house_hall'&&!(typeof ZHOME2!=='undefined'&&ZHOME2.NOHALL)){      /* Dec 23 (Kris: "The doorway of the left edge of the relic hall needs to be removed"): the bedroom doorway and the shut bottom wall belong to the old back room; the Relic Hall has neither — you leave at the bottom, into the village */ INT_DOOR.forEach(function(x){ setSolid(m,x,m.h-1,1); }); var did=Zs&&(Zs.has('if_inner_door')?'if_inner_door':Zs.has('mf_curtain')?'mf_curtain':null); m.hallDoor={x:1.5*LT,y:3.9*LT}; if(did)Zs.sprite(m,did,1.38*LT,4.5*LT,LT*2.2,{shw:0.2}); } }catch(e){ console.warn('int146b',e); }
    return m; }; })();
(function(){ if(typeof BuildingScene==='undefined')return; var P=BuildingScene.prototype, cr=P.create;
  P.create=function(){ var r=cr.apply(this,arguments); try{ if(!ZINT146B.on)return r; var self=this, m=this._imap, t=this.building&&this.building.type;
      if(t==='stables'&&m&&m.stalls146){ ZINT146B.owned().forEach(function(id,i){ var s=m.stalls146[i], R=CHAR_BY_ID['mt_'+id]; if(!s||!R)return; var key=CHX.tex(self,R), x=(s[0]+1)*LT, y=(s[1]+1)*LT-3;
          var im=self.add.image(x,y,key,'0').setOrigin(0.5,1).setDepth(y+0.5); im.setScale(Math.min(CHX.MOUNT_SC*0.62,(LT*1.7)/Math.max(1,im.height)));
          self.tweens.add({targets:im,scaleY:im.scaleY*1.015,duration:1600+i*130,yoyo:true,repeat:-1,ease:'Sine.inOut'});
          var lb=domText(self,x,y-im.displayHeight-4,_mountName(id),{fontSize:'9px',color:'#ffe8b0',fontFamily:'Segoe UI',stroke:'#000',strokeThickness:2}).setOrigin(.5).setDepth(9400); }); }
      if(t==='house_hall'&&!(typeof ZHOME2!=='undefined'&&ZHOME2.NOHALL)){ try{ [].forEach.call(document.querySelectorAll('.dtx'),function(el){ if(/▼ Exit/.test(el.textContent))el.textContent=''; }); }catch(e){} }
    }catch(e){ console.warn('int146b',e); } return r; };
  if(typeof ZHOME2!=='undefined'){ var ob=ZHOME2.objects; ZHOME2.objects=function(sc){ var L=ob.apply(this,arguments); try{ if(ZINT146B.on&&sc.building.type==='house_hall'&&sc._imap&&sc._imap.hallDoor){ var d=sc._imap.hallDoor; L.unshift({x:d.x+LT*0.5,y:d.y+LT*0.4,label:'[Tab] Back to the bedroom',act:function(){ ZHOME2.go(sc,'house'); }}); } }catch(e){} return L; };
    var g0=ZHOME2.go; ZHOME2.go=function(sc,to){ if(ZINT146B.on&&to==='house_hall'){ var b=sc.building, home=b._home||b; return sc.scene.restart({building:{type:'house_hall',_home:home,x:home.x,y:home.y,_arrive:{x:2.6*LT,y:4.5*LT}},worldScene:sc.worldScene}); } return g0.apply(this,arguments); }; } })();
// ── your hall's tables (Kris: "your relics and artifacts in your house's hall should be shown on the tables, not like currently" — the old [Tab]
//    panel came up as loose icons over the room). Now every artifact you own simply stands on the tables, six to a table in two rows of three
//    (eighteen in all, in the order you won them); nothing has to be laid down. [Tab] at a table names what is on it. Anything laid on a
//    table the old way goes back into your pack, so it is shown with the rest.
if(typeof ZHOME2!=='undefined'){ ZHOME2.PER=6;
  ZHOME2.TB2=[[4,4],[10,4],[7,6]];      // the middle of each painted table, in tiles (its top at y+0.2 and y+0.5)
  ZHOME2.shown=function(ps){ var T=ps.homeTables; if(T&&T.some(function(L){ return L&&L.length; })){ T.forEach(function(L){ (L||[]).forEach(function(id){ (ps.inventory||(ps.inventory=[])).push(id); }); }); ps.homeTables=[[],[],[]]; }
    var R=ZHOME2.relics(ps).slice(0,18), out=[[],[],[]]; R.forEach(function(id,i){ out[Math.floor(i/6)].push(id); }); return out; };
  ZHOME2.spot=function(ti,j){ var c=ZHOME2.TB2[ti]; return {x:(c[0]-1+(j%3))*LT, y:(c[1]+(j<3?0.2:0.5))*LT}; };
  var _d146=ZHOME2.dress; ZHOME2.dress=function(sc){ var t0=ZHOME2.tables; ZHOME2.tables=function(){ return [[],[],[]]; }; try{ _d146.apply(this,arguments); }finally{ ZHOME2.tables=t0; }
    try{ if(!ZINT146B.on||sc.building.type!=='house_hall')return; var ps=sc.worldScene.playerState, Zs=_scn(); ZHOME2.shown(ps).forEach(function(L,ti){ L.forEach(function(id,j){ var P=ZHOME2.spot(ti,j), pid=Zs&&(Zs.has('ic_'+id)?'ic_'+id:Zs.has(id)?id:null); if(!pid)return;
          var pic=Zs.image(sc,pid,P.x,P.y,0.16,(ZHOME2.TB2[ti][1]+1)*LT+3+(j<3?0:0.5)); if(pic){ pic.setScale(17/Math.max(1,pic.height)); sc._hmObjs.push(pic); } }); }); }catch(e){ console.warn('hall146',e); } };
  ZHOME2.tablePanel=function(ti){ var ws=ZHOME2.ws(), ps=ws.playerState, L=ZHOME2.shown(ps)[ti]||[], nm=function(id){ return ITEMS[id]?ITEMS[id].name:id; };
    var txt=L.length?'On this table: '+L.map(nm).join(', ')+'.':(ti===0?'An empty table. Every artifact you win — the rings from the towers, the Binders\' and the named Alphas\' prizes, the Sovereign pieces — will stand here, by itself.':'An empty table, for when the first one is full.');
    if(typeof ZDLG!=='undefined'&&ZDLG.on)ZDLG.say('Your hall',txt,{icon:'🏺'}); else showNotif('🏺 '+txt,'#ffe9a8'); };
  var _ob146=ZHOME2.objects; ZHOME2.objects=function(sc){ var L=_ob146.apply(this,arguments); try{ if(sc.building.type==='house_hall'){ L=L.filter(function(o){ return o.kind!=='relic'; }); if(sc._twinUp){ var ps=sc.worldScene.playerState; ZHOME2.shown(ps).forEach(function(T,ti){ T.forEach(function(id,j){ var P=ZHOME2.spot(ti,j); L.push({x:P.x,y:P.y+LT*0.9,kind:'relic',a:id,label:'[Tab] Ask about '+ITEMS[id].name}); }); }); } } }catch(e){} return L; };
  ZHOME2.say=ZHOME2.say||{}; var _st=ZHOME2.say.table; if(_st)ZHOME2.say.table=function(ps,i){ var n=(ZHOME2.shown(ps)[i]||[]).length; return [n?'Your table. Each thing on it you carried home through a realm that did not want to let it go.':'An empty table. It is waiting for the first thing you think is worth keeping.']; }; }
