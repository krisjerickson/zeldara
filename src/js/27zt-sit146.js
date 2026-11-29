// ═══════════════════════════════════════════════════════════════════════
// ║ 27zt-sit146.js — round 146: YOU SIT WHEN OSWIN SAYS SIT (Kris: "Oswin says to sit, but there is no chair … should make a sitting sprite for
// ║ the heroes for times like these"). In the guild, [Tab] at Oswin puts your hero in the painted guild chair (sit_<m|f>_<f|s|b>: front, side,
// ║ back) for as long as he talks; when the talk ends you stand up beside the chair. The chair is placed by 27zn (m.seat146). Switch: ZSIT.on.
// ═══════════════════════════════════════════════════════════════════════
var ZSIT={ on:true, TYPES:{guild:1},
  sit:function(sc){ var S=sc._imap&&sc._imap.seat146; if(!S||sc._sit146)return false; var who=_heroWho(sc)==='f'?'f':'m', v=S.side==='b'?'f':'s', id='sit_'+who+'_'+v, k=ZCHASE.tex(sc,id); if(!k)return false;
    var h=Math.max(30,((sc.bSprite&&sc.bSprite.displayHeight)||44)*0.86), im=sc.add.image(S.x,S.y-1,k).setOrigin(0.5,1).setDepth(S.y+2); im.setScale(h/im.height); if(S.side==='r')im.setFlipX(true);
    sc.bCont.setVisible(false); sc._sit146={im:im,S:S,t:sc.time.now}; if(sc.interactPrompt)sc.interactPrompt.setVisible(false); return true; },
  stand:function(sc){ var Z=sc._sit146; if(!Z)return; Z.im.destroy(); sc._sit146=null; var S=Z.S; sc.bx=S.x+(S.side==='r'?-LT:S.side==='l'?LT:0); sc.by=S.y+(S.side==='b'?LT*0.9:LT*0.2); sc.bCont.setPosition(sc.bx,sc.by).setDepth(sc.by+12).setVisible(true); } };
(function(){ if(typeof BuildingScene==='undefined')return; var P=BuildingScene.prototype, ni=P._npcInteract, up=P.update;
  P._npcInteract=function(){ try{ if(ZSIT.on&&this.building&&ZSIT.TYPES[this.building.type])ZSIT.sit(this); }catch(e){ console.warn('sit146',e); } return ni.apply(this,arguments); };
  P.update=function(t,ms){ if(this._sit146){ var busy=(typeof ZDLG!=='undefined'&&ZDLG.open)||(typeof _openOverlays==='function'&&_openOverlays().length>0); if(!busy&&this.time.now-this._sit146.t>1200)ZSIT.stand(this); else return; } return up.apply(this,arguments); }; })();
