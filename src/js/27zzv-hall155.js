// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzv-hall155.js — round 155: THE HALL OF DEEDS (Kris: "i like the idea of having some sort of town hall instead of the back room of the
// ║ library for your glory rewards … and still plan for your twin to bring you there when you get your first reward"; ✓ the name "The Hall of
// ║ Deeds" and place A).
// ║  · The building: the village's great longhall at the end of the west road, beside the library (05 worldgen and 07l VILLAGE_CORE: dx −27,
// ║    dy −4, 6 × 5 tiles, its door at the bottom middle). Painted outside: vb_hall_a (take B, vb_hall_b, is a switch: ZHALL155.TAKE).
// ║  · Inside: the Glory room (27zzs) — the tapestry of every site you clear, the pedestal and the dragon cup; [Tab] at its door goes straight
// ║    in, and walking out at the bottom brings you back out into the village.
// ║  · Your twin brings you: the first time you are back in the village after your first cleared site, your twin comes up beside you
// ║    ("This way — the Hall of Deeds!"), walks along the west road to its door and waits there until you go in; inside, the three lines.
// ═══════════════════════════════════════════════════════════════════════
var ZHALL155={ on:true, TAKE:'a', SPEED:150,
  hall:function(ws){ return ((ws&&ws.wd&&ws.wd.buildings)||[]).find(function(b){ return b.type==='hall'; }); },
  door:function(b){ return {x:b.worldX+Math.floor(b.w/2)*TILE+TILE/2, y:b.worldY+b.h*TILE+TILE*0.6}; },
  // out of the Glory room: back into the village, in front of the hall's door
  leave:function(gr){ var ws=gr.worldScene; try{ document.getElementById('hud').style.display='none'; }catch(e){} gr.scene.stop('GloryRoom'); ws.scene.wake('World',{type:'building'});
    try{ var D=ZHALL155.door(gr.building); ws.player.x=D.x; ws.player.y=D.y+TILE*0.4; }catch(e){} },
  // the twin's walk: beside you, then along the road to the door, where they wait
  walk:function(ws){ var ps=ws.playerState, b=ZHALL155.hall(ws); if(!b||ws._h155t)return; var O=ZGR153.twin(ps), im=ws.add.image(ws.player.x-TILE,ws.player.y,'__WHITE').setOrigin(0.5,1);
    if(typeof ZAtlas==='undefined'||!ZAtlas.set(im,O.ch,'idle','f',0)){ im.destroy(); return; } im.setScale(ZAtlas.heroK()); ws._h155t={im:im,O:O,path:null,i:0,t:0,wait:false};
    var D=ZHALL155.door(b), vx=b.worldX-(-27)*TILE, vy=b.worldY-(-4)*TILE;      // the village centre from the hall's own place
    // along the road: to the green's west edge, then west along the road to the hall's door
    ws._h155t.path=[[vx-TILE*9,vy+TILE*1.2],[vx-TILE*17,vy+TILE*1.2],[D.x,D.y]];
    try{ (typeof ZDLG!=='undefined'?ZDLG.say(O.name,'This way — the Hall of Deeds! They\'ve woven our first quest into the tapestry. Come on!',{id:O.ch}):showNotif('💬 '+O.name+': "This way — the Hall of Deeds! They\'ve woven our first quest into the tapestry. Come on!"','#ffe9a8')); }catch(e){} },
  tick:function(ws,dt){ var T=ws._h155t; if(!T)return; var im=T.im; if(!im.scene){ ws._h155t=null; return; }
    var dep=typeof WR_DEPTH==='function'?WR_DEPTH(im.y):im.y; im.setDepth(dep);
    if(T.wait){ T.t+=dt; ZAtlas.set(im,T.O.ch,'idle','f',Math.floor(T.t*2)%2); var near=Math.hypot(ws.player.x-im.x,ws.player.y-im.y)<TILE*3; if(near&&!T.said){ T.said=1; try{ showNotif('💬 '+T.O.name+': "In here — [Tab] at the door."','#ffe9a8'); }catch(e){} } return; }
    var P=T.path[T.i], dx=P[0]-im.x, dy=P[1]-im.y, d=Math.hypot(dx,dy), st=ZHALL155.SPEED*dt;
    // the twin keeps a few steps ahead of you, waiting if you fall behind
    var lead=Math.hypot(ws.player.x-im.x,ws.player.y-im.y); if(lead>TILE*7&&T.i>0){ ZAtlas.set(im,T.O.ch,'idle',dy<0?'b':'f',0); return; }
    if(d<=st){ im.x=P[0]; im.y=P[1]; T.i++; if(T.i>=T.path.length){ T.wait=true; im.x-=TILE*1.2; ZAtlas.set(im,T.O.ch,'idle','f',0); } return; }
    im.x+=dx/d*st; im.y+=dy/d*st; T.t+=dt; var dir=Math.abs(dx)>Math.abs(dy)?'s':(dy<0?'b':'f'); ZAtlas.set(im,T.O.ch,'walk',dir,Math.floor(T.t*8)%6); im.setFlipX(dir==='s'&&dx<0); }
};
// the painted outside
if(typeof VB_PAINTED!=='undefined')VB_PAINTED.hall='vb_hall_'+ZHALL155.TAKE;
(function(){ if(typeof WorldScene==='undefined')return; var P=WorldScene.prototype, e0=P._enterBuilding, u0=P.update;
  // [Tab] at the hall's door: straight into the Glory room
  P._enterBuilding=function(b){ if(!ZHALL155.on||!b||b.type!=='hall')return e0.apply(this,arguments);
    if(this._interactPrompt){ this._interactPrompt.destroy(); this._interactPrompt=null; } try{ this._cancelHomeCast(false); }catch(e){} var hb=document.getElementById('home-btn'); if(hb)hb.style.display='none';
    if(this._h155t&&this._h155t.im){ this._h155t.im.destroy(); this._h155t=null; }
    try{ if(typeof Tome!=='undefined')Tome.see('place','hall_of_deeds'); }catch(e){}
    this.scene.sleep('World'); this.scene.launch('GloryRoom',{building:b,worldScene:this}); };
  // the twin's walk, the first time back in the village after the first cleared site
  P.update=function(time,ms){ var r=u0.apply(this,arguments); try{ if(ZHALL155.on){ var ps=this.playerState, b=ZHALL155.hall(this);
      if(ps&&b&&ps.gloryInvite&&!ps.gloryShown&&!this._h155t&&this.player){ var vx=b.worldX+27*TILE, vy=b.worldY+4*TILE; if(Math.hypot(this.player.x-vx,this.player.y-vy)<TILE*16)ZHALL155.walk(this); }
      ZHALL155.tick(this,Math.min(0.05,(ms||16)/1000)); } }catch(e){} return r; }; })();
// the Glory room starts fresh each visit (its exit fires once)
(function(){ if(typeof GloryRoomScene==='undefined')return; var c0=GloryRoomScene.prototype.create; GloryRoomScene.prototype.create=function(){ this._out=0; return c0.apply(this,arguments); }; })();
// the Tome knows the hall
if(typeof Tome!=='undefined'&&Tome.entry){ var _h155te=Tome.entry; Tome.entry=function(cat,id){ if(cat==='place'&&id==='hall_of_deeds')return {name:'The Hall of Deeds',lines:[['What','The village\'s great longhall, at the end of the west road beside the library.'],['Inside','The tapestry of the quests: every adventure site you clear is woven in as a roundel of its own picture, with a mark for each way you have beaten it — the harder the way, the brighter the mark. Beat a place at Ragnarök and the dragon cup stands on the pedestal.']]}; return _h155te.apply(this,arguments); }; }
