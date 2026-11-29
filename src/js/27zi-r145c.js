// ═══════════════════════════════════════════════════════════════════════
// ║ 27zi-r145c.js — round 145, the last of Kris's notes:
// ║  · a dialogue box with only a letter for a face (Kris: "there's also places where just a letter shows up for dialogue when it should be the
// ║    painted sprite"): whoever speaks is looked up by name — the painted characters (CHAR_BY_ID: villagers, children, keepers, guests), the
// ║    spirits, fairies and mages (ZNPC) — and their painted picture is used; the letter only if no picture of them exists at all;
// ║  · painted stand-ins for two paintings that were never made (cp_mushrooms → the painted mushrooms; wl_vista_silverrun → Mirrowby at dusk);
// ║  · the Tome's Relics page shows each relic's painted icon.
// ═══════════════════════════════════════════════════════════════════════
var ZR145C={ on:true, _byName:null,
  byName:function(n){ n=String(n||'').replace(/^[^\sA-Za-z]{1,3}\s/,'').trim(); if(!n)return null; var M=ZR145C._byName;
    if(!M){ M=ZR145C._byName={}; try{ if(typeof CHAR_BY_ID!=='undefined')Object.keys(CHAR_BY_ID).forEach(function(id){ var C=CHAR_BY_ID[id]; if(!C||!C.name||C.cat==='boss'||C.cat==='monster')return; var nm=String(C.name); M[nm]=M[nm]||{ch:id}; var first=nm.split(/[ ,]/)[0]; if(first.length>2)M['~'+first]=M['~'+first]||{ch:id}; }); }catch(e){}
      try{ if(typeof ZNPC!=='undefined')Object.keys(ZNPC).forEach(function(k){ var w=ZNPC[k].who; M[w]=M[w]||{npc:k}; var first=String(w).split(/[ ,]/)[0]; M['~'+first]=M['~'+first]||{npc:k}; }); }catch(e){} }
    return M[n]||M['~'+n.split(/[ ,]/)[0]]||null; },
  portrait:function(n){ var F=ZR145C.byName(n); if(!F)return null; var Zs=typeof _scn==='function'?_scn():null;
    if(F.ch&&typeof ZAtlas!=='undefined'&&ZAtlas.has&&ZAtlas.has(F.ch)){ var id=F.ch; try{ ZAtlas.state(id); }catch(e){} return function(x,t){ var k=Math.floor(t/5)%4; if(k%2===0&&ZAtlas.drawTo(x,id,['idle','still','float'],'f',0,4,2,88,92))return true; return ZAtlas.drawTo(x,id,['talk','idle','still','float'],'f',k>>1,4,2,88,92); }; }
    if(F.npc&&typeof ZR145B!=='undefined'&&ZR145B.npcArt){ var A=ZR145B.npcArt(F.npc); if(!A)return null;
      if(A.atlas)return function(x,t){ return typeof ZAtlas!=='undefined'&&(ZAtlas.drawTo(x,A.atlas,['float','idle','talk'],'f',Math.floor(t/5)%2,4,2,88,92)||ZAtlas.drawTo(x,A.atlas,['idle','float'],'f',0,4,2,88,92)); };
      if(A.pic&&Zs)return function(x){ var z=Zs.size(A.pic,0), S=96; if(!z||!z.w)return false; var k=Math.min((S-6)/z.w,(S-4)/z.h); x.clearRect(0,0,S,S); Zs.draw(x,A.pic,S/2,S-2,z.h*k,{shadow:false}); return true; }; }
    return null; } };
if(typeof ZDLG!=='undefined'){ var _r145cs=ZDLG.say; ZDLG.say=function(name,text,opt){ try{ opt=opt||{}; if(ZR145C.on&&!opt.portrait&&!(opt.id&&typeof ZAtlas!=='undefined'&&ZAtlas.has&&ZAtlas.has(opt.id))){ var p=ZR145C.portrait(name); if(p){ opt=Object.assign({},opt,{portrait:p}); } } }catch(e){} return _r145cs.call(this,name,text,opt); }; }
// two paintings never made: their nearest painted cousins
(function(){ try{ if(typeof ZScn==='undefined'||!ZScn.META||!ZScn.META.items)return; var I=ZScn.META.items, A={cp_mushrooms:'pl_mushrooms',wl_vista_silverrun:'title_bg_3'}; Object.keys(A).forEach(function(k){ if(!I[k]&&I[A[k]])I[k]=I[A[k]]; });
  /* a picture painted again ("<id>_v2": a cut loading screen, the calmer hearth, Zola on the lift) takes the old one's place */
  Object.keys(I).forEach(function(k){ if(/_v2$/.test(k))I[k.slice(0,-3)]=I[k]; }); }catch(e){} })();
// the Relics page: the painted item icons
if(typeof Tome!=='undefined'&&Tome.pic){ var _r145cp=Tome.pic; Tome.pic=function(cat,id,e,em){ if(cat==='relic'&&typeof ITEMS!=='undefined'&&ITEMS[id]&&typeof ZIcon!=='undefined')return ZIcon.item(id,em); return _r145cp.apply(this,arguments); }; }
// the Tome, made current: the old Roll scroll (the roll is a move of its own now) leaves the Items page; the sky ports are written as two words
if(typeof Tome!=='undefined'&&Tome.list&&Tome.entry){ var _r145cl=Tome.list, _r145ce=Tome.entry;
  Tome.list=function(cat){ var L=_r145cl.apply(this,arguments); return (cat==='item'&&L&&L.filter)?L.filter(function(id){ return id!=='sp_roll'; }):L; };
  Tome.entry=function(cat,id){ var E=_r145ce.apply(this,arguments); if(E&&cat==='place'&&/skyport/.test(id)){ var fx=function(t){ return typeof t==='string'?t.replace(/\bSkyport\b/g,'Sky Port').replace(/\bskyport\b/g,'sky port'):t; };
      E=Object.assign({},E,{name:fx(E.name),sub:fx(E.sub),hint:fx(E.hint),lines:(E.lines||[]).map(function(l){ return [fx(l[0]),fx(l[1])]; })}); } return E; }; }
