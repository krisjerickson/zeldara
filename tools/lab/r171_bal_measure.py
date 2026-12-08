"""Round 171 — the balance study: hero attack/defence by stage now, with the 30 % gear cut, and with half the level attack + two rings. Writes tools/lab/r171_bal_prof.json; then r171_bal_ttk.py."""
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','tests'))
from harness import game
SAVE = json.dumps({"rescued": [1,2,3,4], "unlockedSections": [1,2,3,4], "gold": 500, "canRoll": True})
with game(new=False, painted=False, save=SAVE) as g:
    g.wait(7000)
    g.js("(()=>{ try{ if(typeof FairyTalk!=='undefined')FairyTalk.close(); }catch(e){} var ft=document.getElementById('fairy-talk'); if(ft)ft.style.display='none'; for(var q=0;q<20&&ZDLG.cur;q++)ZDLG.cur.close(); })()"); g.wait(1500)
    r = g.js(r"""(()=>{ var ws=game.scene.getScene('World'), ps=ws.playerState, o={};
      var CAP=[1,5,11,17,23,23];
      var STARTER={wooden_sword:1,short_bow:1,leather:1,wood_shield:1,cloth_cap:1,ragged_boots:1,wool_cloak:1,leather_pants:1,leather_gauntlets:1,bronze_amulet:1,iron_sword:1,hunting_bow:1,leather_cap:1,leather_boots:1,travel_cloak:1,copper_pendant:1};
      var lvl=function(L,k){ var hp=30, atk=3; for(var l=2;l<=L;l++){ hp+=5+Math.floor((l-1)/2); atk+=Math.round((1+Math.floor((l-1)/4))*k); } return {hp:hp,atk:atk}; };
      var stageOf=function(id,it){ if(it.sov||id==='lodestar'||id==='elemental_sovereign')return 9; if(ZForge.STAGE&&ZForge.STAGE[id]!==undefined)return ZForge.STAGE[id]==='forges'?9:ZForge.STAGE[id]; if(it.secReq)return it.secReq; return (it.buy>0||STARTER[id])?1:4; };
      var SL=['lHand','rHand','mWeapon','body','shield','head','feet','pants','gauntlets','neck','back'];
      var best=function(s,slot,key){ var b=null,bv=-1; Object.keys(ITEMS).forEach(function(id){ var it=ITEMS[id]; if(it.slot!==slot||(slot!=='mWeapon'&&it.magic))return; if(stageOf(id,it)>s||it.sov&&s<9)return; var v=(it[key]||0)+(key==='def'?0.5*(it.atk||0):0.3*(it.def||0)); if(v>bv){bv=v;b=id;} }); return b; };
      var rings=function(s,n){ return Object.keys(ITEMS).filter(function(id){ var it=ITEMS[id]; return it.slot==='ring'&&stageOf(id,it)<=s; }).sort(function(a,b){ return ((ITEMS[b].atk||0)+(ITEMS[b].def||0))-((ITEMS[a].atk||0)+(ITEMS[a].def||0)); }).slice(0,n); };
      var orig={}; Object.keys(ITEMS).forEach(function(id){ orig[id]={atk:ITEMS[id].atk,def:ITEMS[id].def,ed:ITEMS[id].elementDmg}; });
      var scale=function(k){ Object.keys(ITEMS).forEach(function(id){ var it=ITEMS[id], O=orig[id]; if(it.slot==='use'||it.slot==='spell')return; var f=STARTER[id]?1:k; if(O.atk!==undefined)it.atk=Math.round(O.atk*f); if(O.def!==undefined)it.def=Math.round(O.def*f); if(O.ed!==undefined)it.elementDmg=Math.round(O.ed*f); }); };
      var prof=function(s,nr,lk){ var L=lvl(CAP[s],lk); ps.level=CAP[s]; ps.maxHp=L.hp; ps.atk=L.atk; ps.def=0; ps.equip={};
        if(s===0){ ps.equip={lHand:'wooden_sword',rHand:'short_bow'}; }
        else { var S=s===5?9:s; SL.forEach(function(k){ var b=best(S,k,(k==='lHand'||k==='rHand'||k==='mWeapon')?'atk':'def'); if(b)ps.equip[k]=b; }); rings(S,nr).forEach(function(id,i){ ps.equip['ring'+(i+1)]=id; }); }
        var st=ws.calcPlayerStats(); ps.ammo={arrow_normal:50}; ws.worldAtkTimer=0; ws.worldBowTimer=0; ws._playerProj=[]; var bow=0; try{ _fireWorldBow(ws); var a=ws._playerProj[ws._playerProj.length-1]; bow=a?a.dmg:0; }catch(e){ bow='err'; }
        var w=ITEMS[ps.equip.lHand]||{}; return {s:s,lv:CAP[s],hp:L.hp,lvAtk:L.atk,atk:st.atk,def:st.def,ed:w.elementDmg||0,bow:bow,swing:ZHit.swing().t,w:ps.equip.lHand,bw:ps.equip.rHand,body:ps.equip.body}; };
      var keep=JSON.parse(JSON.stringify({level:ps.level,maxHp:ps.maxHp,atk:ps.atk,def:ps.def,equip:ps.equip}));
      var RUN=function(gk,lk,nr){ scale(gk); var L=[]; for(var s=0;s<=5;s++)L.push(prof(s,nr[s],lk)); scale(1); return L; };
      o.now=RUN(1,1,[0,2,4,6,10,10]); o.now2=RUN(1,1,[0,2,2,2,2,2]); o.cut30=RUN(0.7,1,[0,2,4,6,10,10]); o.cut30lv=RUN(0.7,0.5,[0,2,2,2,2,2]);
      Object.assign(ps,keep); return o; })()""")
    json.dump(r, open(''+os.path.join(os.path.dirname(os.path.abspath(__file__)),'r171_bal_prof.json')+'','w'), indent=1); print('errs', g.errs[:3])
