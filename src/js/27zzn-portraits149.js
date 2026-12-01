// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzn-portraits149.js — round 149: NO DRAWN SPIRIT IN ANY TALK BOX (Kris, a screenshot of Old Grimmar's talk: "still have a painted sprite that
// ║ needs to be replaced. Also diagnose why this hasn't been found and replaced yet").
// ║ Why it was missed: the talk box's face for a spirit came from ZSPIRIT._drawSpirit(free, spirit). Three callers never named the spirit — the
// ║ four great spirits the dungeon bosses held (Hildr, Ulfrun, Old Grimmar, Eldis: they had no painting at all), the freed spirits talking on
// ║ the Runestone Green, and the bound spirit's plea — so the face was looked up as "the bindstone within 4 tiles" and, away from one, fell back
// ║ to the code-drawn figure of round 52. The rules audit only looks at what is on screen in the places it tours, and these talks come at moments
// ║ it never reaches (a won boss dungeon, the Green with spirits freed). The audit now opens each of them (tests/audit_rules.py, check 11).
// ║  · The four great spirits: their own portraits are asked for (r149, sp_great_1…4); until they are in, a painted free spirit stands in.
// ║  · The Green: the spirit who is talking, as themselves (sp_u_<name>_free).
// ║  · Anywhere else a spirit has no picture of its own: the painted spirit (an_spirit_free_1 / an_spirit_toil_1), never the drawn one.
// ║ ZPORT149.drawn counts any drawn fallback that still slips through (the audit reads it). Switch: ZPORT149.on.
// ═══════════════════════════════════════════════════════════════════════
var ZPORT149={ on:true, drawn:0, miss:{}, code:{},
  has:function(id){ var Z=typeof _scn==='function'?_scn():null; return !!(Z&&Z.has&&Z.has(id)); },
  pick:function(L){ for(var i=0;i<L.length;i++)if(L[i]&&ZPORT149.has(L[i]))return L[i]; return null; },
  great:function(name){ if(typeof ZMIRA==='undefined')return 0; for(var q=1;q<ZMIRA.GREAT.length;q++)if(ZMIRA.GREAT[q]&&ZMIRA.GREAT[q].n===name)return q; return 0; } };
(function(){ if(typeof ZSPIRIT==='undefined'||typeof ZTALK==='undefined')return;
  var d0=ZSPIRIT._drawSpirit;
  ZSPIRIT._drawSpirit=function(free,s){ var fb=d0.apply(ZSPIRIT,arguments); if(!ZPORT149.on)return fb;
    if(!s){ try{ var ws=game.scene.getScene('World'), b=1e9; (ws&&ws.wd&&ws.wd._shrines||[]).forEach(function(q){ var d=Math.hypot(ws.player.x-q.x,ws.player.y-q.y); if(d<TILE*4&&d<b){ b=d; s=q; } }); }catch(e){} }
    var own=s&&ZSPIRIT.uniqueId(s,free?'free':'toil'); if(own)return fb;      /* the earlier wrapper already shows the spirit's own picture */
    var id=ZPORT149.pick(free?['an_spirit_free_1','sp_u_asa_free']:['an_spirit_toil_1','sp_u_asa_bound']); if(id)return ZTALK.scn(id,fb);
    ZPORT149.drawn++; return fb; };
  setTimeout(function(){ var t0=ZSPIRIT.talk;      /* after 10zz-talk has put in the 150 px box (it does so in a timeout of its own) */
  ZSPIRIT.talk=function(name,col,html,btns,draw,wide){ if(ZPORT149.on){ try{ var q=ZPORT149.great(name), nm=String(name||'').split(',')[0].trim().toLowerCase(), k='sp_'+nm, id=null;
        if(q)id=ZPORT149.pick(['sp_great_'+q,'an_spirit_free_1']);
        else if(typeof ZNPC!=='undefined'&&ZNPC[k])id=ZPORT149.pick(['sp_u_'+nm+'_free']);
        if(id)draw=ZTALK.scn(id,draw); if(draw&&!draw.big){ ZPORT149.drawn++; ZPORT149.code[name]=1; } }catch(e){} }
    return t0.call(this,name,col,html,btns,draw,wide); }; },0); })();
// every painted face asked for in a talk box that is not in (yet): ZPORT149.miss[id] — read by the audit
(function(){ if(typeof ZTALK==='undefined'||!ZTALK.scn)return; var s0=ZTALK.scn; ZTALK.scn=function(id,fb){ var f=s0.apply(this,arguments), g=function(x,t,S){ if(!ZPORT149.has(id))ZPORT149.miss[id]=(ZPORT149.miss[id]||0)+1; return f(x,t,S); }; g.big=true; return g; }; })();
