// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzy-light157.js — round 157: THE LIGHTING QUICK FIXES (Kris: "create a lighting quick-fixes proposal, that should be done regardless …
// ║ make sure that we don't get any parts of the game too dark with the new lighting approach. Things like moonlight and aurora lights should
// ║ help with nighttime … underground would be lit well-enough as well as buildings during nighttime"; his answer: build them now; the
// ║ weakest machine is a laptop with built-in graphics). On in the game. ZQF157.on switches all of it; each part has its own switch.
// ║  · moon   — night is moonlight, not black: each realm's night veil at most 46 % (was 50–68 %), its colour moved halfway to moon-blue,
// ║             the circle you see round yourself wider (260 px, was 200); on Phaser 4 a moonlit colour grade (cooler, a little less colour)
// ║  · aurora — at night the northern lights wash the sky and lift the dark a little: strongest in Cragland and Asgard, faint in Cinderheim
// ║  · windows — at night every painted building's lit windows and lanterns (already in its painting) shine through the dark, and a pool
// ║             of warm light lies before each door
// ║  · under  — underground: the room a little lighter (Phaser 4 ambient 0x8890a4, was 0x4c566a; its vignette 0.3, was 0.5), the old darkness picture lighter where
// ║             Phaser 4 already dims the room (×0.35, it darkened twice), the light you carry at least 320 px (was 230), and every painted
// ║             glow and light source of a floor a real light (round 156's light plan, on in full since Kris ✓ it)
// ║  · Display (the pause panel's new ☀ tab): Brightness 70–150 %, and Lighting: Auto / Low / High (Low = no Phaser lights or bloom — for a
// ║             slow laptop); kept in this browser
// ║  · ?bench=1 — the light benchmark: 10 s each of the village by day, by night, and a site; it reports the frames per second to copy back
// ═══════════════════════════════════════════════════════════════════════
var ZQF157={ on:true, _n:0, HERO_UNLIT:true, part:{moon:true, aurora:true, windows:true, under:true},
  NIGHT_CAP:0.46, MOON:'#1b2a55', MOON_MIX:0.5, NIGHT_HOLE:260,
  AURORA:{1:0.4, 2:0.5, 3:1, 4:0.15, 5:0.85},      // by realm (1 Gildenmark … 5 Asgard)
  WASH:{1:[0x3a8f9a,0.035], 2:[0x3a8f9a,0.04], 3:[0x3a8f9a,0.06], 4:[0xc0502a,0.11], 5:[0x8a90c0,0.05]},      // the light the night sky gives: the aurora's, or Cinderheim's ember glow
  UNDER:{amb:0x8890a4, darkK:0.35, heroMin:320, vig:0.3},
  WIN:{a:1, pool:0.5},
  NIGHT_GRADE:{con:0.03, sat:-0.08, r:0.95, g:0.98, b:1.06},      /* gentle: a stronger shift turned the warm lamps and windows cold */
  mix:function(a,b,k){ var A=parseInt(String(a).replace('#',''),16), B=parseInt(String(b).replace('#',''),16), f=function(s){ return Math.round(((A>>s)&255)*(1-k)+((B>>s)&255)*k); }; return '#'+((1<<24)|(f(16)<<16)|(f(8)<<8)|f(0)).toString(16).slice(1); },
  // ── the night veil: moonlight ──
  ZONES:function(){ return typeof WORLD_DESIGNS!=='undefined'?WORLD_DESIGNS:(typeof WZ_DESIGN!=='undefined'?Object.keys(WZ_DESIGN).map(function(k){ return WZ_DESIGN[k]; }):[]); },      /* the designs themselves (WZ_DESIGN is filled from them lazily) */
  moon:function(){ if(ZQF157._mooned)return; ZQF157._mooned=1;
    ZQF157.ZONES().forEach(function(Z){ if(!Z)return; if(Z._nA0===undefined){ Z._nA0=Z.nightA; Z._nC0=Z.nightCol; }
      Z.nightA=Math.min(Z._nA0!==undefined?Z._nA0:0.6,ZQF157.NIGHT_CAP*(Z.quad===4?0.82:1));      /* Cinderheim's nights glow from below: lighter still */ Z.nightCol=ZQF157.mix(Z._nC0||'#060a1c',ZQF157.MOON,ZQF157.MOON_MIX); }); },
  unmoon:function(){ ZQF157._mooned=0; ZQF157.ZONES().forEach(function(Z){ if(Z&&Z._nA0!==undefined){ Z.nightA=Z._nA0; Z.nightCol=Z._nC0; } }); },
  // ── the textures ──
  tex:function(sc){ if(sc.textures.exists('qf157_aur'))return; var mk=function(k,w,h,f){ var c=document.createElement('canvas'); c.width=w; c.height=h; f(c.getContext('2d'),w,h); sc.textures.addCanvas(k,c); };
    // aurora curtains: soft vertical rays, green into teal into violet, fading at both ends; it tiles left-right
    mk('qf157_aur',1024,256,function(g,w,h){ for(var i=0;i<140;i++){ var x=(i/140)*w+Math.sin(i*1.7)*6, a=0.25+0.35*Math.abs(Math.sin(i*0.37)+Math.sin(i*0.11)*0.6), top=h*(0.08+0.22*Math.abs(Math.sin(i*0.23))), bot=h*(0.7+0.25*Math.abs(Math.sin(i*0.31+1)));
        var gr=g.createLinearGradient(0,top,0,bot); gr.addColorStop(0,'rgba(170,90,255,0)'); gr.addColorStop(0.25,'rgba(150,110,255,'+(a*0.5)+')'); gr.addColorStop(0.6,'rgba(70,255,190,'+a+')'); gr.addColorStop(1,'rgba(40,255,150,0)');
        g.fillStyle=gr; g.fillRect(x,top,w/140*1.6,bot-top); }
      var c2=document.createElement('canvas'); c2.width=w; c2.height=h; var g2=c2.getContext('2d'); g2.filter='blur(6px)'; g2.drawImage(g.canvas,0,0); g.clearRect(0,0,w,h); g.drawImage(c2,0,0); });
    mk('qf157_dot',64,64,function(g){ var gr=g.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(0.5,'rgba(255,255,255,0.45)'); gr.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=gr; g.fillRect(0,0,64,64); }); },
  // ── a painted building's own lit windows and lanterns: its warm, bright pixels, softened (made once per picture and size) ──
  winTex:function(sc,im){ var src=im._qfc; if(!src||!src.width||src.width<2)return null; var key='qf157w_'+(src.getContext?(src._qfk||(src._qfk=++ZQF157._n)):im._qfz+'_'+src.width+'x'+src.height); if(sc.textures.exists(key))return key; if(sc.textures.exists(key+'_none'))return null;      /* from the picture's own canvas (kept by the scenery cache), not the chunk's atlas, which is emptied once on the graphics card */
    try{ var W=src.width, H=src.height;
      var c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d');
      if(src.getContext)g.drawImage(src,0,0); else { var RS=ZScn.RES||2; g.scale(RS,RS); ZScn.draw(g,im._qfz,W/RS/2,H/RS-4,im._qfh); g.setTransform(1,0,0,1,0,0); }      /* the world is painted in a worker, which hands back only the picture's size: draw it again from its id, exactly where ZScn.sprite drew it */ var I=g.getImageData(0,0,W,H), d=I.data, n=0;
      for(var p=0;p<d.length;p+=4){ var r=d[p],gg=d[p+1],b=d[p+2],a=d[p+3], mx=Math.max(r,gg,b), mn=Math.min(r,gg,b), v=mx/255, s=mx?(mx-mn)/mx:0; if(a>90&&v>0.74&&s>0.4&&r>=gg&&gg>b+10&&r-b>70)n++; else d[p+3]=0; }
      if(n<8)throw 0; g.putImageData(I,0,0); var P=24, c2=document.createElement('canvas'); c2.width=W+P*2; c2.height=H+P*2; var g2=c2.getContext('2d');
      /* round 158 (Kris's laptop: small hitches at night): the wide spill is blurred at a quarter size (16× less work) and drawn back up */
      var q=document.createElement('canvas'); q.width=Math.ceil(c2.width/4); q.height=Math.ceil(c2.height/4); var gq=q.getContext('2d'); gq.filter='blur(3.5px)'; gq.drawImage(c,P/4,P/4,W/4,H/4); gq.drawImage(c,P/4,P/4,W/4,H/4);
      g2.drawImage(q,0,0,c2.width,c2.height); g2.drawImage(q,0,0,c2.width,c2.height); g2.drawImage(c,P,P);      /* the window itself, and its light spilling round it */
      sc.textures.addCanvas(key,c2); sc.textures.get(key)._qf={P:P,W:W,H:H}; return key; }
    catch(e){ try{ sc.textures.addCanvas(key+'_none',document.createElement('canvas')); }catch(e2){} return null; } },
  // ── the world at night: windows, door pools, the wider circle, the aurora, the moonlit grade ──
  tip:function(){ if(ZQF157._tip)return; ZQF157._tip=1; try{ if(localStorage.getItem('zeldara_tip_bright'))return; localStorage.setItem('zeldara_tip_bright','1'); }catch(e){}
    try{ if(typeof ZHELP!=='undefined')ZHELP.add({icon:'☀',title:'Night falls',text:'Too dark on your screen? Esc → ☀ Display → Brightness. A slow computer: Lighting → Low.'}); }catch(e){} },
  night:function(ws){ var n=ws._night||0; if(n>0.5)ZQF157.tip(); var Q=ws._qf157||(ws._qf157={b:[],pools:[]}), cam=ws.cameras.main, V=cam.worldView, A=Phaser.BlendModes.ADD; ZQF157.tex(ws);
    // the windows (made the first time each building is in view at night)
    Q.made1=0; if(ZQF157.part.windows){ (ws._qf157B||[]).forEach(function(im){ if(!im.scene||!im.visible)return; var inV=im.x>V.x-300&&im.x<V.right+300&&im.y>V.y-200&&im.y<V.bottom+500;
        if(!im._qfw&&im._qfw!==false&&n>0.01&&inV&&!Q.made1){ Q.made1=1; var k=ZQF157.winTex(ws,im);      /* at most one new window picture a frame (they were all made at once as night fell — a hitch) */ im._qfw=k?ws.add.image(im.x,im.y,k):false; if(im._qfw){ var T=ws.textures.get(k)._qf, sx=im.scaleX, sy=im.scaleY;
            im._qfw.setOrigin((im.originX*T.W+T.P)/(T.W+T.P*2),(im.originY*T.H+T.P)/(T.H+T.P*2)).setScale(sx,sy).setBlendMode(A).setDepth(im.depth+0.01); im._qfm=ws.make.image({x:0,y:0,key:k,add:false}).setOrigin(im._qfw.originX,im._qfw.originY).setScale(sx,sy); } }
        if(im._qfw){ im._qfw.setVisible(n>0.01&&inV).setAlpha(ZQF157.WIN.a*n*(0.95+0.05*Math.sin(ws.time.now/1200+im.x))); } }); }
    // the pools of light before the doors
    if(ZQF157.part.windows&&!Q.poolsMade&&ws.wd&&ws.wd.buildings){ Q.poolsMade=1; ws.wd.buildings.forEach(function(b){ var x=b.worldX+Math.floor(b.w/2)*TILE+TILE/2, y=b.worldY+b.h*TILE+TILE*0.5;
        Q.pools.push(ws.add.image(x,y,'qf157_dot').setBlendMode(A).setTint(0xffc070).setDisplaySize(TILE*4.2,TILE*2.2).setDepth(-5).setVisible(false)); }); }
    Q.pools.forEach(function(p){ p.setVisible(n>0.01).setAlpha(ZQF157.WIN.pool*n); });
    // through the night veil: the windows, the pools and a wider circle round you are cut out of it
    var rt=ws._darkRT; if(rt&&rt.visible&&n>0.001){ var ox=rt.x, oy=rt.y, hole=ws._holeImg;
      if(hole){ hole.setScale(ZQF157.NIGHT_HOLE/128).setAlpha(0.85); rt.erase(hole,ws.player.x-ox,ws.player.y-14-oy);
        if(ZQF157.part.windows)Q.pools.forEach(function(p){ if(p.x<V.x-120||p.x>V.right+120||p.y<V.y-80||p.y>V.bottom+80)return; hole.setScale(80/128).setAlpha(0.6); rt.erase(hole,p.x-ox,p.y-oy); }); }
      if(ZQF157.part.windows)(ws._qf157B||[]).forEach(function(im){ if(im._qfm&&im._qfw&&im._qfw.visible){ im._qfm.setAlpha(Math.min(1,n)); rt.erase(im._qfm,im.x-ox,im.y-oy); } });
      ZENG.rtDone(rt); }
    // the northern lights
    if(ZQF157.part.aurora){ var sec=ws.currentSection?ws.currentSection():1, s=(ZQF157.AURORA[sec]||0.3)*n;
      if(!Q.aur&&n>0.01){ Q.aur=[0,1].map(function(i){ return ws.add.tileSprite(0,0,cam.width,cam.height*0.55,'qf157_aur').setOrigin(0,0).setScrollFactor(0).setBlendMode(A).setDepth(11.25); });      /* the curtains' picture spans the band exactly once top to bottom, so it fades out before the band's edge (no hard line) */
        Q.wash=ws.add.rectangle(0,0,cam.width,cam.height,0x3a8f9a,1).setOrigin(0,0).setScrollFactor(0).setBlendMode(A).setDepth(11.24); }
      if(Q.aur){ var t=ws.time.now/1000; Q.aur.forEach(function(a,i){ var bh=cam.height*(i?0.45:0.55); a.setVisible(s>0.01).setSize(cam.width,bh); a.setTileScale(i?1.6:1.1,bh/256); a.tilePositionX=t*(i?9:5)+cam.scrollX*0.05; a.setAlpha(s*(i?0.26:0.36)*(0.75+0.25*Math.sin(t*0.21+i*2))); }); var Wq=ZQF157.WASH[sec]||ZQF157.WASH[1]; Q.wash.setFillStyle(Wq[0],1).setVisible(n>0.01).setSize(cam.width,cam.height).setAlpha(n*Wq[1]*(0.8+0.2*Math.sin(t*0.17))); } }
  },
  // ── on Phaser 4: the realm's grade turns moonlit at night ──
  gradeNight:function(){ if(typeof ZLOOK==='undefined'||!ZLOOK.realm||ZLOOK._qf157)return; ZLOOK._qf157=1; var R0=ZLOOK.REALM;
    ZLOOK.realm=function(ws,dt){ var cam=ws.cameras&&ws.cameras.main; if(!cam||!ZLOOK.v4())return; if(!cam._zlr){ var o=ZLOOK.grade(cam); if(!o||!o.cm)return; cam._zlr={cm:o.cm, cur:Object.assign({},R0[1])}; }
      var R=cam._zlr, sec=ws.currentSection?ws.currentSection():1, B=R0[sec]||R0[1], n=(ZQF157.on&&ZQF157.part.moon)?(ws._night||0):0, NG=ZQF157.NIGHT_GRADE, T={};
      Object.keys(B).forEach(function(q){ T[q]=q==='sat'||q==='con'?B[q]+NG[q]*n:B[q]*(1-n)+B[q]*NG[q]*n; });
      var k=Math.min(1,dt/2), ch=false; Object.keys(T).forEach(function(q){ var d=T[q]-R.cur[q]; if(Math.abs(d)>1e-4){ R.cur[q]+=d*Math.max(k,0.02); ch=true; } }); if(ch||!R.set){ R.set=1; ZLOOK.setGrade(R.cm,R.cur); } }; },
  // ── underground ──
  under:function(){ if(ZQF157._und)return; ZQF157._und=1; if(typeof ZLOOK!=='undefined'&&ZLOOK.P&&ZLOOK.P.torch){ ZLOOK.P.torch._amb0=ZLOOK.P.torch.amb; ZLOOK.P.torch.amb=ZQF157.UNDER.amb; if(ZLOOK.P.torch.grade)ZLOOK.P.torch.grade.vig=ZQF157.UNDER.vig; }      /* the vignette had the corners black */
    window.DNG_HERO_MIN=ZQF157.UNDER.heroMin;
    if(typeof ZFX156!=='undefined'&&!ZFX156.on){ ZFX156.pick={faces:false, shadows:false, sources:true, sconces:false, heroShadow:false, hero:false}; ZFX156.on=true; ZQF157._fx=1; } }
};
// the painted buildings and lamps of the world, as they are made
(function(){ if(typeof ZMOVE==='undefined')return; var on0=ZMOVE.on; ZMOVE.on=function(scene,im,sp){ var r=on0.apply(this,arguments); try{ if(scene&&scene.sys&&scene.sys.settings.key==='World'&&sp&&sp.canvas&&/^(vb_|vh_|vp_lamp|vp_lantern)/.test(sp.zid||'')){ im._qfc=sp.canvas; im._qfz=sp.zid; im._qfh=sp.zh; (scene._qf157B||(scene._qf157B=[])).push(im); } }catch(e){} return r; }; })();
// the world's tick: after the night veil is drawn
(function(){ if(typeof WorldScene==='undefined')return; var P=WorldScene.prototype, t0=P._runicTick; if(!t0)return;
  P._runicTick=function(dt){ var r=t0.apply(this,arguments); try{ if(ZQF157.on&&ZDISP157.q!=='off')ZQF157.night(this); }catch(e){ if(!ZQF157._w){ ZQF157._w=1; console.warn('qf157',e); } } return r; }; })();
// ── auto-exposure underground (Phaser 4) — the eye adapting: every painted floor differs (a clover cave is dark, a lava hall bright) and a
//    floor is darker far from its entrance, so one ambient can't suit them all. Every 3 s (the first after 1 s) the finished picture is
//    sampled — nine small 24 × 24 patches in a 3 × 3 grid, read straight from the graphics card — its median brightness found, and the room's
//    ambient light eased over 1.5 s toward the level that puts the median near 58 (between 0x50586c and 0xb4bccc). If even the brightest
//    ambient leaves it under 40, the old darkness thins further. Not while a mage's blinding darkness is on.
ZQF157.EXPO={target:52,      /* round 158: 58 read a little washed out on Kris's laptop */ lo:0x50586c, hi:0xd0d6e0, every:3000, ease:1.5, band:6};
ZQF157.readL=function(){ var gl=game.renderer&&game.renderer.gl; if(!gl)return null; var w=gl.drawingBufferWidth, h=gl.drawingBufferHeight, S=24, px=new Uint8Array(S*S*4), L=[], fb=gl.getParameter(gl.FRAMEBUFFER_BINDING);
  try{ gl.bindFramebuffer(gl.FRAMEBUFFER,null); for(var gy=0;gy<3;gy++)for(var gx=0;gx<3;gx++){ var x0=Math.round(w*(0.18+gx*0.32))-S/2, y0=Math.round(h*(0.18+gy*0.32))-S/2; gl.readPixels(x0,y0,S,S,gl.RGBA,gl.UNSIGNED_BYTE,px);
      for(var i=0;i<px.length;i+=16)L.push(0.2126*px[i]+0.7152*px[i+1]+0.0722*px[i+2]); } } finally { gl.bindFramebuffer(gl.FRAMEBUFFER,fb); }
  L.sort(function(a,b){ return a-b; }); return L[L.length>>1]; };
ZQF157.expose=function(sc){ if(!sc._zlt||!sc.lights||!sc.lights.active)return;
  game.events.once('postrender',function(){ try{ var L=ZQF157.readL(); if(L===null||L<2)return; var E=ZQF157.EXPO, X=sc._qfx; X.L=Math.round(L); X.n++; if(Math.abs(L-E.target)<E.band)return;
      var k=Math.max(0.6,Math.min(1.8,Math.pow(E.target/Math.max(1,L),1.0))), A=X.goal;
      var ch=function(s){ var lo=(E.lo>>s)&255, hi=(E.hi>>s)&255; return Math.max(lo,Math.min(hi,Math.round(((A>>s)&255)*k))); }; X.goal=(ch(16)<<16)|(ch(8)<<8)|ch(0);
      if(L<40&&X.goal===E.hi&&sc._labDark>0.05)sc._labDark*=0.7;
      var F=sc._fx156; if(F&&F.map){ if(L<E.target-E.band)F.ambK=Math.max(0.35,(F.ambK||1)*0.85); else if(L>E.target+E.band*2&&(F.ambK||1)<1)F.ambK=Math.min(1,(F.ambK||1)*1.1); }      /* the light map's darkness too, once the room's light is at its most */ }catch(e){} }); };
ZQF157.adapt=function(sc,dt){ var X=sc._qfx; if(!X||X.cur===X.goal||!sc.lights)return; var f=Math.min(1,dt/ZQF157.EXPO.ease), m=function(s){ var a=(X.cur>>s)&255, b=(X.goal>>s)&255, v=a+(b-a)*f; return Math.round(Math.abs(b-v)<1?b:v); };
  X.cur=(m(16)<<16)|(m(8)<<8)|m(0); try{ sc.lights.setAmbientColor(X.cur); }catch(e){} };
// a site: the old darkness picture lighter where Phaser 4 already dims the room
(function(){ if(typeof DungeonScene==='undefined')return; var P=DungeonScene.prototype, u0=P.update;
  P.update=function(){ var r=u0?u0.apply(this,arguments):undefined; try{
      /* round 158 (Kris: "You are also a little overlight and washed out"): you are drawn in your own painted colours, not lit — your light lights the
         room round you, not you */
      if(ZQF157.on&&ZQF157.HERO_UNLIT&&this.pCont&&!this.pCont._zlNoLight){ this.pCont._zlNoLight=true; (function off(o){ if(o.list)o.list.forEach(off); else if(o.setLighting)try{ o.setLighting(false); }catch(e){} })(this.pCont); }
      var qk=(this._site&&this._site.id)+'|'+this.floor; if(ZQF157.on&&ZQF157.part.under&&this._qfd!==qk&&this._labDark!==undefined&&typeof ZLOOK!=='undefined'&&ZLOOK.v4()&&this._zlt){ this._qfd=qk; if(this._labDark>0)this._labDark*=ZQF157.UNDER.darkK;      /* each site and floor (the scene is reused between visits) */ var a0=(typeof ZFX156!=='undefined'&&ZFX156.on&&ZFX156.v4())?0x9aa0b0:ZQF157.UNDER.amb; this._qfx={n:0,cur:a0,goal:a0,next:this.time.now+1000}; }
      if(ZQF157.on&&ZQF157.part.under&&this._qfx&&!(this._mxs&&this._mxs.blindT>0)){ var X=this._qfx; if(this.time.now>=X.next){ X.next=this.time.now+(X.n<4?1000:ZQF157.EXPO.every); ZQF157.expose(this); }      /* quick at first (every second for four looks), then every 3 s */ ZQF157.adapt(this,Math.min(0.1,(arguments[1]||16)/1000)); } }catch(e){} return r; }; })();

// ── the Display tab: brightness and the lighting setting ──
var ZDISP157={ b:1, q:'auto',
  load:function(){ try{ var b=parseFloat(localStorage.getItem('zeldara_bright')); if(b>=0.7&&b<=1.5)ZDISP157.b=b; var q=localStorage.getItem('zeldara_lightq'); if(/^(auto|low|high)$/.test(q||''))ZDISP157.q=q; }catch(e){} ZDISP157.apply(); },
  save:function(){ try{ localStorage.setItem('zeldara_bright',String(ZDISP157.b)); localStorage.setItem('zeldara_lightq',ZDISP157.q); }catch(e){} },
  apply:function(){ try{ var c=typeof game!=='undefined'&&game.canvas; if(c)c.style.filter=Math.abs(ZDISP157.b-1)>0.01?'brightness('+ZDISP157.b+')':''; }catch(e){}
    if(ZDISP157.q==='low'){ if(typeof ZLOOK!=='undefined'){ ZLOOK.pick.torch=false; ZLOOK.pick.hall=false; if(ZLOOK.P&&ZLOOK.P.grade)ZLOOK.P.grade.bloom=null; } if(typeof ZFX156!=='undefined')ZFX156.on=false; } },
  panel:function(){ var o=document.getElementById('modal-display'); if(!o){ o=document.createElement('div'); o.className='overlay'; o.id='modal-display'; o.style.display='none'; o.onclick=function(){ o.style.display='none'; }; document.body.appendChild(o); }
    var b=Math.round(ZDISP157.b*100), q=ZDISP157.q, opt=function(v,n,h){ return '<label class="zsnd-on" style="display:block;margin:4px 0"><input type="radio" name="zlq" value="'+v+'"'+(q===v?' checked':'')+'> <b>'+n+'</b> <span class="zsnd-h" style="display:inline">'+h+'</span></label>'; };
    o.innerHTML='<div class="modal zsnd" onclick="event.stopPropagation()"><div class="mhdr"><h2>☀ Display</h2></div>'+
      '<div class="zsnd-r"><b>Brightness</b><input type="range" min="70" max="150" value="'+b+'" data-b="1"><span class="zsnd-v">'+b+'</span><div class="zsnd-h">If nights or caves look too dark on your screen, turn it up.</div></div>'+
      '<div class="zsnd-r"><b>Lighting</b>'+opt('auto','Auto','the full lighting; it steps down by itself if the game slows')+opt('high','High','the full lighting, never stepped down')+opt('low','Low','no real lights or glow — for a slow laptop (from your next visit to a place)')+'</div>'+
      '<div class="zsnd-n">Kept in this browser.</div></div>';
    o.querySelector('[data-b]').oninput=function(e){ ZDISP157.b=e.target.value/100; o.querySelector('.zsnd-v').textContent=e.target.value; ZDISP157.apply(); ZDISP157.save(); };
    o.querySelectorAll('input[name=zlq]').forEach(function(r){ r.onchange=function(){ ZDISP157.q=r.value; ZDISP157.save(); ZDISP157.apply(); if(r.value==='high'&&typeof ZLOOK!=='undefined')ZLOOK._noWatch=1; }; });
    o.style.display='flex'; } };
(function(){ if(typeof ZPAUSE==='undefined'||!ZPAUSE.TABS)return; var i=ZPAUSE.TABS.findIndex(function(t){ return t.id==='sound'; });
  ZPAUSE.TABS.splice(i+1,0,{id:'display',ic:'☀',n:'Display',el:['modal-display'],open:function(){ ZDISP157.panel(); }}); })();
// "High": the frame-rate watch leaves the lights alone
(function(){ if(typeof ZLOOK==='undefined'||!ZLOOK.watch)return; var w0=ZLOOK.watch; ZLOOK.watch=function(){ if(ZDISP157.q==='high'||ZLOOK._noWatch)return; return w0.apply(this,arguments); }; })();

// ── ?bench=1: the light benchmark (for Kris's laptop and PC) ──
var ZBENCH157={ SETTLE:8000, STEPS:[['Village by day',function(ws){ ws._forceNight=0; }],['Village at night',function(ws){ ws._forceNight=1; }],['A site (s1 dungeon)',function(ws){ ws._forceNight=undefined; var S=ws.wd.sites.find(function(s){ return s.id==='s1_dungeon'; }); if(S)ws._enterSite(S); }]], SEC:10,
  run:function(){ var out=[], i=0, ws=game.scene.getScene('World'); if(!ws||!ws.player)return setTimeout(ZBENCH157.run,1000);
    var step=function(){ if(i>=ZBENCH157.STEPS.length)return ZBENCH157.show(out); var S=ZBENCH157.STEPS[i++]; try{ S[1](ws); }catch(e){} setTimeout(function(){ var ts=[], last=performance.now(), end=last+ZBENCH157.SEC*1000;
        (function f(){ var now=performance.now(); ts.push(now-last); last=now; if(now<end)requestAnimationFrame(f); else { ts.sort(function(a,b){ return a-b; }); var avg=ts.reduce(function(a,b){ return a+b; },0)/ts.length, p95=ts[Math.floor(ts.length*0.95)], med=ts[ts.length>>1], p99=ts[Math.floor(ts.length*0.99)], hitch=ts.filter(function(x){ return x>34; }).length;
            out.push([S[0],Math.round(1000/avg),Math.round(p95*10)/10,Math.round(med*10)/10,Math.round(p99*10)/10,hitch,ts.length]); step(); } })(); },ZBENCH157.SETTLE); };
    step(); },
  show:function(out){ var gl=(function(){ try{ var c=game.renderer.gl, e=c&&c.getExtension('WEBGL_debug_renderer_info'); return e?c.getParameter(e.UNMASKED_RENDERER_WEBGL):''; }catch(e){ return ''; } })();
    var txt=(typeof ZR166!=='undefined'?'Build: round '+ZR166.ROUND+'\n':typeof ZR160!=='undefined'?'Build: round 160+\n':'')+'Light benchmark — Phaser '+(ZENG.v4?'4':'3')+', '+window.innerWidth+'×'+window.innerHeight+' @'+(window.devicePixelRatio||1)+'x'+(gl?', '+gl:'')+'\n'+out.map(function(r){ return r[0]+': '+r[1]+' fps — half the frames under '+r[3]+' ms, 95 % under '+r[2]+', 99 % under '+r[4]+'; '+r[5]+' hitches (over 34 ms) in '+r[6]+' frames'; }).join('\n');
    var d=document.createElement('div'); d.id='zbench'; d.style.cssText='position:fixed;left:50%;top:20%;transform:translateX(-50%);z-index:99999;background:#10141c;color:#e8ecf4;border:1px solid #ffb070;border-radius:10px;padding:14px 16px;font:13px system-ui;max-width:90vw;white-space:pre-wrap';
    d.textContent=txt; var b=document.createElement('button'); b.textContent='Copy'; b.style.cssText='display:block;margin-top:8px'; b.onclick=function(){ try{ navigator.clipboard.writeText(txt); b.textContent='Copied — paste it to Claude'; }catch(e){} }; d.appendChild(b); document.body.appendChild(d); ZBENCH157.result=txt; } };
if(ZQF157.on){ if(ZQF157.part.moon)ZQF157.moon(); ZQF157.gradeNight(); if(ZQF157.part.under)ZQF157.under(); }
setTimeout(function(){ ZDISP157.load(); if(/[?&]bench=1/.test(location.search))setTimeout(ZBENCH157.run,4000); },0);
