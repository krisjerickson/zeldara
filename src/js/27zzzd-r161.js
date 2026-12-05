// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzd-r161.js — round 161: Kris's notes on round 160.
// ║  · THE GREEN AT NIGHT (Kris: "the rate of flickering is too much, is should be about 30% of the current speed, and then intensity difference
// ║    should be less. i also don't see the new lanterns and street lights providing light yet. also the world tree needs to have an even light"):
// ║    every breathing light in the village at 30 % of its speed and about half its depth (lanterns, windows, runes, the Green); each lantern and
// ║    lamp post now lights the ground round its foot (a warm pool, the dark cut away over it); the tree's glow is even, not brightest in the
// ║    middle.
// ║  · THE VILLAGE (Kris: "reserve the large stone lighting for outside the village center, and just at the entrances, near the stone walls on
// ║    the outside. also, the city well oddly overlaps with one of the runestones"): the stone bollard and the rune-stone post only outside the
// ║    four gates; the well moved out of the stone ring (07l). The round-159 paintings Kris picked go in: the householder's lantern by the
// ║    houses' doors, the inn's sign lantern, the temple lamp at the library and the hall, the well lantern, the forge's wall torch, cressets at
// ║    the gates.
// ║  · THE NIGHT WATCHMAN (Kris ✓ vl_watch): a villager spirit with his lantern pole walks a round of the lanes at night and calls the hour at
// ║    each corner; his lantern lights the ground as he goes.
// ║  · THE TITLE (Kris: "animals needs to have intermediate movements … they go from looking forwards to snapping to the side … not so sporadic …
// ║    they usually only move their head about 90 degrees instead of 180 degrees"): they rest on the new in-between pose (painted, round 160),
// ║    blink now and then; every movement eases out of the rest over a third of its time, turns the head only part way (5 of its 8 frames), and
// ║    is slower; fewer, calmer movements.
// ═══════════════════════════════════════════════════════════════════════
var ZR161={ on:true };

// ── calmer breathing everywhere (30 % of the speed, about half the depth) ──
var ZL161={ react:function(i,sc){ var t=sc&&sc.time?sc.time.now/1000:0; return 0.92+0.05*Math.sin(t*0.48+i*0.9); } };
if(typeof ZL159!=='undefined'){ ZL159.DEPTH=0.03; ZL159.WORLD={lo:0.1, hi:0.27}; ZL159.DUNGEON={lo:0.18, hi:0.48}; }

// ── the village lights, round 161 ──
if(typeof ZV160!=='undefined'){
  ZV160.POSTS=['lt7_lamps_1','lt7_lamps_2','lt7_lamps_3','lt7_lamps_6','lt7_lamps_7'];      /* the stone bollard (4) and the rune-stone post (5) only at the gates */
  ZV160.STONE=['lt7_lamps_4','lt7_lamps_5'];
  ZV160.DOOR=['vl9_lamp_1'];      /* the householder's lantern on its iron arm (round 159, ✓) */
  ZV160.BY={tavern:'vl9_lamp_2', library:'vl9_lamp_6', hall:'vl9_lamp_6', forge:'vl9_torch_1'};
  // the green's glow made even: every bright pixel the same strength
  ZV160.greenTex=(function(g0){ return function(ws){ var k='g161_green'; if(ws.textures.exists(k))return k; var Z=ZV160.Z(); if(!Z||!Z.has('rn_green'))return null;
    var S=Z.size('rn_green',0,{w:ZV160.GREEN_W}), W=Math.ceil(S.w)+24, H=Math.ceil(S.h)+24, c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d');
    try{ Z.draw(g,'rn_green',12+S.ax,12+S.ay,0,{w:ZV160.GREEN_W}); }catch(e){ return null; }
    var I=g.getImageData(0,0,W,H), d=I.data, n=0; for(var p=0;p<d.length;p+=4){ var r=d[p],gg=d[p+1],b=d[p+2], on=d[p+3]>0&&b>r+30&&gg>r+20&&(gg+b)>230; if(on){ d[p]=120; d[p+1]=255; d[p+2]=236; d[p+3]=150; n++; } else d[p+3]=0; }
    if(n<50)return null; g.putImageData(I,0,0); var c2=document.createElement('canvas'); c2.width=W; c2.height=H; var g2=c2.getContext('2d'); g2.filter='blur(5px)'; g2.drawImage(c,0,0); g2.filter='none'; g2.globalAlpha=0.55; g2.drawImage(c,0,0);
    ws.textures.addCanvas(k,c2); return k; }; })(ZV160.greenTex);
  // a slower, shallower breath on the green and the lanterns; and a pool of light on the ground under each
  ZV160.green=(function(g0){ return function(ws,n){ var Q=ws._v160||(ws._v160={}), wd=ws.wd; if(!wd||wd.spawnX===undefined)return;
    if(Q.green===undefined&&n>0.02){ var k=ZV160.greenTex(ws); Q.green=k?ws.add.image(wd.spawnX,wd.spawnY,k).setBlendMode(Phaser.BlendModes.ADD).setDepth(-4.5).setVisible(false):null; if(Q.green)Q.gmask=ws.make.image({x:0,y:0,key:k,add:false}); }
    if(!Q.green)return; var t=ws.time.now/1000; Q.green.setVisible(n>0.02).setAlpha(ZV160.GREEN_A*Math.min(1,n)*(0.95+0.05*Math.sin(t*0.27)));
    var rt=ws._darkRT; if(rt&&rt.visible&&n>0.02&&Q.gmask){ Q.gmask.setAlpha(Math.min(1,0.55*n)); rt.erase(Q.gmask,wd.spawnX-rt.x,wd.spawnY-rt.y); } }; })(ZV160.green);
  var _pl=ZV160.place; ZV160.place=function(ws){ var Q=ws._v160||(ws._v160={}); if(Q.placed)return; var Z=ZV160.Z(); if(!Z||!Z.has(ZV160.POSTS[0])||!ws.wd||!ws.wd.buildings)return;
    // round 161: the picked round-159 lanterns for the special doors, then the rest as before
    var B=ws.wd.buildings, TL=typeof TILE!=='undefined'?TILE:32, D0=ZV160.DOOR; _pl.call(this,ws); ZV160.DOOR=D0; if(!Q.lamps)return;
    Q.lamps.forEach(function(im){ if(im._v160!=='door')return; var b=B.filter(function(b){ var dx=b.worldX+Math.floor(b.w/2)*TL+TL/2+TL*0.95, dy=b.worldY+b.h*TL+6; return Math.abs(dx-im.x)<4&&Math.abs(dy+5-im.y)<12; })[0]; var id=b&&ZV160.BY[b.type];
      if(id&&Z.has(id)){ var t=Z.texture(ws,id,Z.size(id,0).h*0.6); if(t){ im.setTexture(t.key).setScale(t.scale); } } });
    var add=function(id,x,y,kind,mult){ if(!Z.has(id))return null; var im=Z.image(ws,id,x,y,mult||0.95,typeof WR_DEPTH==='function'?WR_DEPTH(y):5); if(!im)return null; im._v160=kind; Q.lamps.push(im);
      var hy=im.y-im.displayHeight*0.72; im._v160g=ws.add.image(im.x,hy,'qf157_dot').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffc070).setDepth(11.21).setVisible(false); im._v160y=hy; im._v160i=Q.lamps.length; return im; };
    // the stone lamps outside the four gates (village tiles: N (0,−33), S (0,31), W (−33,1), E (31,1))
    var ox=Math.floor(ws.wd.spawnX/TL), oy=Math.floor(ws.wd.spawnY/TL);
    [[[-3,-36],[3,-36]],[[-3,35],[3,35]],[[-36,-2],[-36,4]],[[35,-2],[35,4]]].forEach(function(G,gi){ G.forEach(function(p,j){ add(ZV160.STONE[(gi+j)%2],(ox+p[0])*TL+TL/2,(oy+p[1])*TL+TL,'post',0.95); }); });
    // the well lantern by the well (moved to village tile (−10, 3)), cressets on the gate towers
    add('vl9_lamp_7',(ox-11)*TL+TL/2,(oy+4)*TL+TL*0.6,'post',0.8);
    [[-6,-33],[5,-33],[-6,32],[5,32]].forEach(function(p){ add('vl9_lamp_4',(ox+p[0])*TL+TL/2,(oy+p[1])*TL+TL,'post',0.8); });
    // a warm pool on the ground under every lantern
    Q.lamps.forEach(function(im){ if(im._v161p)return; var r=im._v160==='post'?TL*4.4:TL*3; im._v161p=ws.add.image(im.x,im.y-4,'qf157_dot').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffb860).setDisplaySize(r,r*0.55).setDepth(-5).setVisible(false); }); };
  ZV160.lamps=function(ws,n){ var TL=typeof TILE!=='undefined'?TILE:32, Q=ws._v160; if(!Q||!Q.lamps)return; var cam=ws.cameras.main, V=cam.worldView, t=ws.time.now/1000, rt=ws._darkRT, hole=ws._holeImg;
    Q.lamps.forEach(function(im){ var g=im._v160g; if(!g)return; var inV=im.x>V.x-160&&im.x<V.right+160&&im.y>V.y-160&&im.y<V.bottom+200, on=n>0.02&&inV; g.setVisible(on); if(im._v161p)im._v161p.setVisible(on); if(!on)return;
      var i=im._v160i, br=0.98+0.02*Math.sin(t*(0.12+ZV160.h(i)*0.15)+i), post=im._v160==='post', r=post?150:100, nn=Math.min(1,n); g.setDisplaySize(r,r*0.8).setAlpha(0.5*nn*br); if(im._v161p)im._v161p.setAlpha(0.42*nn*br);
      if(rt&&rt.visible&&hole){ hole.setScale(r*0.5/128).setAlpha(0.5*nn); rt.erase(hole,im.x-rt.x,im._v160y-rt.y); var pr=post?TL*2.4:TL*1.6; hole.setScale(pr/128,pr*0.6/128).setAlpha(0.62*nn); rt.erase(hole,im.x-rt.x,im.y-6-rt.y); hole.setScale(1); } }); };
}

// ── the night watchman ──
var ZW161={ on:true, SPEED:34, PATH:[[4.5,-9],[4.5,10],[-4.5,10],[-4.5,-9]], CALL:3.2, HOURS:['Ten of the clock, and all is well!','Eleven of the clock — mind your fires!','Midnight, and all is well!','One of the clock — sleep sound, Runeheim!','Two of the clock, and all is well!'],
  start:function(ws){ var Q=ws._w161; if(Q)return Q; var Z=ZV160.Z(); if(!Z||!Z.has('ww0_walk_1')||!ws.wd||ws.wd.spawnX===undefined)return null;
    var tex=function(id){ var t=Z.texture(ws,id,Z.size(id,0).h*0.62); return t; }, W=[], C=[]; for(var i=1;i<=8;i++){ var t=tex('ww0_walk_'+i); if(t)W.push(t); } for(var j=1;j<=4;j++){ var t2=tex('ww0_call_'+j); if(t2)C.push(t2); } if(W.length<8)return null;
    var TL=typeof TILE!=='undefined'?TILE:32, ox=ws.wd.spawnX, oy=ws.wd.spawnY, P=ZW161.PATH.map(function(p){ return [ox+p[0]*TL,oy+p[1]*TL]; });
    Q=ws._w161={W:W,C:C,P:P,seg:0,u:0,call:0,last:0,dir:1}; Q.im=ws.add.image(P[0][0],P[0][1],W[0].key).setOrigin(0.5,1).setScale(W[0].scale).setVisible(false);
    Q.glow=ws.add.image(0,0,'qf157_dot').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffc070).setDepth(11.21).setVisible(false); Q.pool=ws.add.image(0,0,'qf157_dot').setBlendMode(Phaser.BlendModes.ADD).setTint(0xffb860).setDepth(-5).setVisible(false);
    Q.txt=ws.add.text(0,0,'',{fontFamily:'Georgia,serif',fontSize:'13px',color:'#ffe9b0',stroke:'#1a1208',strokeThickness:3}).setOrigin(0.5,1).setDepth(12).setVisible(false); Q.hour=0; return Q; },
  tick:function(ws,n,dt){ if(!ZW161.on)return; var Q=ws._w161||(n>0.3?ZW161.start(ws):null); if(!Q)return; var on=n>0.3; [Q.im,Q.glow,Q.pool].forEach(function(o){ o.setVisible(on); }); if(!on){ Q.txt.setVisible(false); return; }
    var im=Q.im, s=Math.min(0.1,dt/1000), a=Q.P[Q.seg], b=Q.P[(Q.seg+1)%Q.P.length], L=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(Q.call>0){ Q.call-=s; var k=Math.floor((ZW161.CALL-Q.call)*3)%Q.C.length; if(Q.C[k])im.setTexture(Q.C[k].key).setScale(Q.C[k].scale*(Q.dir<0?-1:1),Q.C[k].scale); Q.txt.setVisible(Q.call>0.4).setPosition(im.x,im.y-im.displayHeight-6); }
    else { Q.txt.setVisible(false); Q.u+=ZW161.SPEED*s/L; if(Q.u>=1){ Q.u=0; Q.seg=(Q.seg+1)%Q.P.length; Q.call=ZW161.CALL; Q.txt.setText(ZW161.HOURS[Q.hour++%ZW161.HOURS.length]); }
      var x=a[0]+(b[0]-a[0])*Q.u, y=a[1]+(b[1]-a[1])*Q.u; if(Math.abs(b[0]-a[0])>1)Q.dir=b[0]<a[0]?1:-1; im.setPosition(x,y); var f=Math.floor(ws.time.now/140)%8; im.setTexture(Q.W[f].key).setScale(Q.W[f].scale*(Q.dir<0?-1:1),Q.W[f].scale); }
    im.setDepth(typeof WR_DEPTH==='function'?WR_DEPTH(im.y):5);
    var lx=im.x+(Q.dir<0?-1:1)*Math.abs(im.displayWidth)*0.36, ly=im.y-im.displayHeight*0.74, nn=Math.min(1,n); var TL=typeof TILE!=='undefined'?TILE:32; Q.glow.setPosition(lx,ly).setDisplaySize(130,104).setAlpha(0.5*nn); Q.pool.setPosition(im.x,im.y-4).setDisplaySize(TL*4,TL*2.2).setAlpha(0.38*nn);
    var rt=ws._darkRT, hole=ws._holeImg; if(rt&&rt.visible&&hole){ hole.setScale(0.55).setAlpha(0.55*nn); rt.erase(hole,lx-rt.x,ly-rt.y); hole.setScale(1.1,0.66).setAlpha(0.6*nn); rt.erase(hole,im.x-rt.x,im.y-6-rt.y); hole.setScale(1); } }
};
(function(){ if(typeof ZQF157==='undefined'||!ZQF157.night)return; var n0=ZQF157.night; ZQF157.night=function(ws){ var r=n0.apply(this,arguments);
  try{ if(ZR161.on){ var n=ws._night||0, dt=ws.game&&ws.game.loop?ws.game.loop.delta:16; ZW161.tick(ws,n,dt); var rt=ws._darkRT; if(rt&&rt.visible&&n>0.02&&typeof ZENG!=='undefined')ZENG.rtDone(rt); } }catch(e){ if(!ZR161._w){ ZR161._w=1; console.warn('ZR161',e); } } return r; }; })();

// ── the title: calm movements out of the in-between pose ──
var ZT161={ on:true, FADE:0.34, CAP:5, FULL:{hare:'d', fox:'f', owl:'f'}, BLINK:7.5,
  pose:function(k,t,M,Q){ var hasG=M&&M.g&&ZT159.need(k,'g',Q); if(!M||!M.def||!ZT159.need(k,'d',Q))return ZT156.pose(k,t,M,Q); var rest=hasG?'g1':'d1';
    var q=ZT156.at(ZT159.plan()[k],t);
    if(!q){ if(!hasG)return {fr:rest,fr2:null,fa:0}; var ph=(t+(k==='fox'?2.1:k==='owl'?4.3:0))%ZT161.BLINK; if(ph<1.1){ var qf=ph/1.1*7.999, i0=Math.floor(qf); return {fr:'g'+(1+i0),fr2:'g'+Math.min(8,2+i0),fa:qf-i0}; } return {fr:rest,fr2:null,fa:0}; }      /* a blink and an ear twitch now and then */
    var e=q.e, mv=e.mv; if(mv==='c'&&!M.c)mv='a'; if(!ZT159.need(k,mv,Q))return {fr:rest,fr2:null,fa:0};
    var A=ZT153.ANIM[k], st=mv==='c'?(M.cs||1):(mv==='a'||mv==='b')?A.start[mv]:1, d=st===1?1:-1, half=e.d/2, u=q.u, x;
    if(u<half)x=u/half; else if(u<half+e.hold)x=1; else x=Math.max(0,1-(u-half-e.hold)/half); x=x*x*(3-2*x);
    if(x<ZT161.FADE)return {fr:rest,fr2:mv+st,fa:x/ZT161.FADE};      /* eased out of the rest over a third of the movement */
    var cap=(ZT161.FULL[k]===mv)?8:ZT161.CAP, xx=(x-ZT161.FADE)/(1-ZT161.FADE), qf2=xx*(cap-1)*0.999, j0=Math.floor(qf2), j1=Math.min(cap-1,j0+1); return {fr:mv+(st+d*j0),fr2:mv+(st+d*j1),fa:qf2-j0}; }
};
(function(){ if(typeof ZT159==='undefined'||!ZT161.on)return; ZT159.DUR={hare:[2.6,1.4], fox:[2.4,1.2], owl:[2.0,1.0]}; ZT159.GAP={hare:[4.5,9.5], fox:[3.5,7.5], owl:[3,6]}; ZT159._p=null; if(typeof ZT153!=='undefined')ZT153.pose=ZT161.pose; })();
