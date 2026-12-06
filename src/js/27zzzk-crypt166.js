// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzk-crypt166.js — round 166: THE CRYPT OF ECHOES, A ROOM YOU WALK INTO (Kris ✓ all seven parts, r146; r166: "it also looks like we may
// ║ have not yet built out the crypt yet, make sure we complete this, recall that we were turning it into a level we can enter, like an
// ║ adventure site").
// ║  1 · Walk in: Tab at the crypt door on the Green and you go down the stairs into the round chamber (painted r145: crypt_room_0…4, one
// ║      for each realm cleared — the room grows and lights up).
// ║  2 · Every guardian you have beaten stands in its own alcove (the eight boss towers and dungeons, Gildenmark's on the far left, round to
// ║      Cinderheim's on the right): its picture greyed to stone, its alcove lit; alcoves of guardians not met stay dark.
// ║  3 · Walk up to an effigy and Tab: it speaks a line and you choose — face its echo now, or leave it be. That is the boss selection.
// ║  4 · Its echo fights in its own arena, as before (ZECHO.go).
// ║  5 · Its medal hangs on its plaque: bronze, silver, gold (ZECHO's medals: a win, three hits or fewer, no hit at all).
// ║  6 · The rune well in the middle: the echoes' list, best times and friends' challenge codes (the old card, kept). The gauntlet (every
// ║      echo in a row) comes next.
// ║  7 · The far door at the head of the room (painted: crypt_far_door / _open) stays shut until the end; then it leads to the deep end.
// ║  Down the stairs at the bottom, and you are back on the Green. Switch: ZCRYPT.on (off: the old card at the door).
// ═══════════════════════════════════════════════════════════════════════
var ZCRYPT={ on:true, W:1536, H:1024,
  /* the eight alcoves in the painting (px of the 1536 × 1024 room), left to right; the plaques under them */
  AL:[[94,410],[230,350],[393,282],[546,256],[990,256],[1143,282],[1297,350],[1442,410]], WELL:[768,560], FAR:[768,215], EXIT_Y:0.9,
  floor:function(x,y){ var dx=(x-768)/650, dy=(y-560)/300; if(dx*dx+dy*dy<=1&&y>250)return true; return x>680&&x<856&&y>=560&&y<1024; },
  stage:function(ps){ var n=(ps.completedQuests||[]).filter(function(q){ return /^s\d_tower$/.test(q); }).length; return Math.max(0,Math.min(4,n)); },
  order:function(ws){ var L=[]; for(var r=1;r<=4;r++)['dungeon','tower'].forEach(function(t){ L.push('s'+r+'_'+t); }); var all=(typeof ZECHO!=='undefined'&&ZECHO.allBossSites)?ZECHO.allBossSites(ws):[]; return L.filter(function(k){ return all.indexOf(k)>=0; }).concat(all.filter(function(k){ return L.indexOf(k)<0; })).slice(0,8); },
  LINES:['So. You come back to wake me.','I remember your blade. Do you remember my fury?','The dark down here is patient. So am I.','Again? Very well. This time I will not fall so easily.'],
  enter:function(ws){ ws=ws||(typeof Z2!=='undefined'?Z2.ws():null); if(!ws||!ws.scene)return; try{ if(!game.scene.getScene('CryptRoom'))game.scene.add('CryptRoom',CryptRoomScene,false); }catch(e){ console.warn('crypt',e); return; }
    if(typeof ZSFX!=='undefined')try{ ZSFX.play('door'); }catch(e){} ws.scene.sleep('World'); try{ document.getElementById('hud').style.display='none'; }catch(e){} ws.scene.launch('CryptRoom',{worldScene:ws}); },
  leave:function(sc){ var ws=sc.worldScene; sc.scene.stop('CryptRoom'); ws.scene.wake('World',{type:'building'}); }
};
class CryptRoomScene extends Phaser.Scene{
  constructor(){ super('CryptRoom'); }
  init(d){ this.worldScene=d.worldScene; this._out=0; }
  create(){ var self=this, W=ZCRYPT.W, H=ZCRYPT.H, ps=this.worldScene.playerState, cam=this.cameras.main; cam.setBackgroundColor('#05060a'); cam.setBounds(0,0,W,H);
    var fit=Math.min(this.scale.width/W,this.scale.height/H); cam.setZoom(Math.max(fit,0.55)*1.3);
    var bgId='crypt_room_'+ZCRYPT.stage(ps), src=typeof ZCUT!=='undefined'&&ZCUT.painted&&(ZCUT.painted(bgId)||ZCUT.painted('crypt_room_4')||ZCUT.painted('crypt_hall')), key='cr166_'+bgId;
    if(src){ if(this.textures.exists(key))this.add.image(0,0,key).setOrigin(0,0).setDepth(-10); else { this.load.image(key,src); this.load.once('complete',function(){ self.add.image(0,0,key).setOrigin(0,0).setDepth(-10); }); this.load.start(); } }
    else this.add.rectangle(W/2,H/2,W,H,0x141820).setDepth(-10);
    this._alcoves(); this._well(); this._far();
    var x=W/2, y=H*0.9, cont=this.add.container(x,y).setDepth(y); cont.add(this.add.ellipse(0,11,16,5,0x000000,.3)); this.bSprite=_heroAddSprite(this,cont,12); cont.setScale(1.9); this.bWalkSt=_heroNewState('up'); this.bCont=cont; this.bx=x; this.by=y;
    cam.startFollow(cont,true,0.12,0.12);
    this.keys=this.input.keyboard.addKeys({UP:'UP',DOWN:'DOWN',LEFT:'LEFT',RIGHT:'RIGHT',W:'W',A:'A',S:'S',D:'D',TAB:Phaser.Input.Keyboard.KeyCodes.TAB}); this.input.keyboard.on('keydown-TAB',function(e){ e.preventDefault(); });
    this.prompt=domText(this,x,y,'',{fontSize:'12px',color:'#ffff88',fontFamily:'Segoe UI',stroke:'#000',strokeThickness:3}).setOrigin(0.5).setDepth(9500);
    domText(this,W/2,H*0.985,'▼ Up to the Green',{fontSize:'12px',color:'#bff8ff',fontFamily:'Segoe UI',stroke:'#000',strokeThickness:3}).setOrigin(0.5,1).setDepth(9300);
    document.getElementById('hud').style.display='';
    if(!ps.cryptIn){ ps.cryptIn=1; this.time.delayedCall(500,function(){ try{ var O=typeof ZTWIN!=='undefined'?ZTWIN.other(ps):{name:'Zola',ch:'hero_f'}; if(typeof ZDLG!=='undefined')ZDLG.say(O.name,'Every guardian we beat waits down here as an echo. Walk up to one and it will wake — if you want it to.',{id:O.ch}); }catch(e){} }); } }
  _alcoves(){ var self=this, ws=this.worldScene, ps=ws.playerState, Z=typeof _scn==='function'?_scn():null, K=ZCRYPT.order(ws), beaten=ps.bossSites||{}, M=ps.medals||{}; this._al=[];
    var AL=ZCRYPT.als?ZCRYPT.als(ps):ZCRYPT.AL;      /* round 167: each stage's painting has its own windows (ZCRYPT.ALS: x, sill, figure size) */
    AL.forEach(function(p,i){ var k=K[i], has=!!(k&&beaten[k]); var o={x:p[0],y:p[1],k:k,has:has,box:p[2]||104}; if(p[3])o.sx=p[3][0],o.sy=p[3][1]; self._al.push(o);
      /* the chamber's painting has its eight alcoves: a guardian's stands in its own; an empty one is left dark */
      if(!has){ var dk=self.add.ellipse(p[0],p[1]+14-(p[2]||104)*0.45,(p[2]||104)*0.62,(p[2]||104)*0.9,0x000000,0.35).setDepth(p[1]); }
      if(has){ var s=((ws.wd&&ws.wd.sites)||[]).filter(function(x){ return x.id===k; })[0], u=s&&typeof ZSS152!=='undefined'?ZSS152.pic(ws,s):null;
        /* round 167 (Kris: "it should be the boss, not the site that shows in each window"): the guardian itself, greyed to stone; the site's picture only while its figure is not in */
        if(typeof ZCRYPT.boss==='function')ZCRYPT.boss(self,o,p,beaten[k],u);
        else if(u){ var tk='cr166_e_'+k, put=function(){ var im=self.add.image(p[0],p[1]+14,tk).setOrigin(0.5,1).setDepth(p[1]+2); var sc=64/Math.max(im.width,im.height); im.setScale(sc); im.setAlpha(0.95); o.im=im; };      /* greyed to stone on a canvas of its own */
          if(self.textures.exists(tk))put(); else { var img=new Image(); img.onload=function(){ try{ if(!self.sys||!self.sys.isActive())return; if(!self.textures.exists(tk)){ var cv=document.createElement('canvas'); cv.width=img.width; cv.height=img.height; var gx=cv.getContext('2d'); gx.filter='grayscale(1) brightness(0.95) contrast(1.1)'; gx.drawImage(img,0,0); self.textures.addCanvas(tk,cv); } put(); }catch(e){} }; img.src=u; } }
        var md=M[k]||0; if(md&&Z){ var pid=['','crypt_plaque_bronze','crypt_plaque_silver','crypt_plaque_gold'][md]; if(Z.has(pid)){ var pl=Z.image(self,pid,p[0],p[1]+48,1,p[1]+3,{shadow:false}); if(pl){ var k2=34/(pl._zw||pl.displayWidth); pl.setScale(pl.scaleX*k2); } } }
        domText(self,p[0],p[1]+64,beaten[k],{fontSize:'10px',color:'#cfe6ee',fontFamily:'Segoe UI',stroke:'#000',strokeThickness:3}).setOrigin(0.5,0).setDepth(9200); } }); }
  _well(){ var p=ZCRYPT.WELL, g=this.add.graphics().setDepth(p[1]-30); g.fillStyle(0x0a2a30,0.7).fillEllipse(p[0],p[1],120,46); g.lineStyle(3,0x6fe3f5,0.85).strokeEllipse(p[0],p[1],120,46); g.lineStyle(1,0xbff8ff,0.6).strokeEllipse(p[0],p[1],84,30);
    var t=this.add.text(p[0],p[1]-4,'ᛉ',{fontSize:'26px',color:'#bff8ff',fontFamily:'serif'}).setOrigin(0.5).setDepth(p[1]-29); this.tweens.add({targets:[t,g],alpha:0.55,duration:1300,yoyo:true,repeat:-1,ease:'Sine.inOut'}); }
  _far(){ var Z=typeof _scn==='function'?_scn():null, ps=this.worldScene.playerState, open=!!ps.spiritsHome, id=open?'crypt_far_door_open':'crypt_far_door'; if(Z&&Z.has(id)){ var d=Z.image(this,id,ZCRYPT.FAR[0],ZCRYPT.FAR[1]+60,1,ZCRYPT.FAR[1],{shadow:false}); if(d){ var k=150/(d._zw||d.displayWidth); d.setScale(d.scaleX*k); } } }
  update(_,ms){ if(typeof ZDLG!=='undefined'&&ZDLG.open)return; var dt=Math.min(0.05,ms/1000), k=this.keys, spd=190, vx=0, vy=0; if(k.LEFT.isDown||k.A.isDown)vx=-spd; if(k.RIGHT.isDown||k.D.isDown)vx=spd; if(k.UP.isDown||k.W.isDown)vy=-spd; if(k.DOWN.isDown||k.S.isDown)vy=spd; if(vx&&vy){ vx*=.707; vy*=.707; }
    var nx=this.bx+vx*dt, ny=this.by+vy*dt; if(ZCRYPT.floor(nx,this.by))this.bx=nx; if(ZCRYPT.floor(this.bx,ny))this.by=ny;
    this.bCont.setPosition(this.bx,this.by).setDepth(this.by); if(this.bWalkSt){ this.bWalkSt.dir=_heroDirFromVel(vx,vy,this.bWalkSt.dir); _heroAnimate(this,this.bSprite,this.bWalkSt,vx,vy,dt,0,0); }
    var self=this, near=null, nd=1e9; this._al.forEach(function(a){ var d=Math.hypot((a.sx!==undefined?a.sx:a.x)-self.bx,(a.sy!==undefined?a.sy:a.y+70)-self.by); if(d<95&&d<nd){ nd=d; near=a; } });
    var well=Math.hypot(ZCRYPT.WELL[0]-this.bx,ZCRYPT.WELL[1]+20-this.by)<90, txt='';
    if(near)txt=near.has?'[Tab] Wake the echo of '+this.worldScene.playerState.bossSites[near.k]:'An empty alcove — a guardian not yet beaten';
    else if(well)txt='[Tab] The rune well: every echo, best times, a friend\'s challenge';
    this.prompt.setText(txt).setPosition(this.bx,this.by-70).setVisible(!!txt);
    if(Phaser.Input.Keyboard.JustDown(k.TAB)){ if(near&&near.has)this._wake(near); else if(well&&typeof ZECHO!=='undefined'&&ZECHO.menu)ZECHO.menu(); }
    if(this.by>ZCRYPT.H*ZCRYPT.EXIT_Y+40&&!this._out){ this._out=1; ZCRYPT.leave(this); } }
  _wake(a){ var self=this, ps=this.worldScene.playerState, nm=ps.bossSites[a.k], L=ZCRYPT.LINES[(a.k.length+(ps.medals&&ps.medals[a.k]||0))%ZCRYPT.LINES.length];
    if(a.im)this.tweens.add({targets:a.im,alpha:1,duration:300,yoyo:true,repeat:2}); if(typeof ZSFX!=='undefined')try{ ZSFX.play('rune_wake'); }catch(e){}
    var go=function(){ try{ if(typeof ZDLG!=='undefined'&&ZDLG.close)ZDLG.close(); }catch(e){} self.scene.stop('CryptRoom'); ZECHO.go(a.k); };
    if(typeof ZDLG!=='undefined'&&ZDLG.on)ZDLG.say('The echo of '+nm,L,{icon:'🔔',extra:[{t:'⚔ Face the echo',f:go},{t:'Leave it be'}]}); else go(); }
}
// the crypt door on the Green now leads down the stairs; the old card is the rune well's
(function(){ if(typeof ZECHO==='undefined')return; ZECHO.menu=ZECHO.open; ZECHO.open=function(){ if(ZCRYPT.on){ try{ if(typeof game!=='undefined'&&game.scene.isActive('World')){ ZCRYPT.enter(); return; } }catch(e){} } return ZECHO.menu.apply(this,arguments); }; })();
setTimeout(function(){ try{ if(typeof game!=='undefined'&&game.scene&&!game.scene.getScene('CryptRoom'))game.scene.add('CryptRoom',CryptRoomScene,false); }catch(e){} },0);
