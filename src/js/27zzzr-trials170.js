// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzr-trials170.js — round 170b: the fairies' stepping trials, forgiving (Kris: "for familiar trials where you have to follow the pattern to walk
// ║ across, diagonal movement is really hard. make it more forgiving for how you move without failing so easily").
// ║  · The Collapsing Runic Path: you stand on a stone only when your feet are well inside it (within ~a third of a tile of its middle), so cutting
// ║    a corner diagonally between two right stones no longer drops you through the wrong one beside them; a wrong stone gives way only after a
// ║    moment on it (0.2 s) or when you step right into its middle. Each stone holds half a second longer before it cracks.
// ║  · The Echo Path: a wrong tile counts only when you stop on it (0.25 s) or step into its middle — walking across one on the way to the right
// ║    tile no longer fails you.
// ║ Switch: ZT170.on.
// ═══════════════════════════════════════════════════════════════════════
var ZT170={ on:true, IN:0.36, DEEP:0.2, DWELL:0.2, HOLD:0.5, ECHO_DWELL:0.25, ECHO_DEEP:10 };
(function(){ if(typeof TR_THEME==='undefined')return; var C=TR_THEME.collapse_path, E=TR_THEME.echo_path;
  if(C){ var cs0=C.start; C.start=function(S,T){ var r=cs0.apply(this,arguments); if(ZT170.on)T.hold+=ZT170.HOLD; T.wrongT=0; return r; };
    var ct0=C.tick; C.tick=function(S,T,dt){ if(!ZT170.on)return ct0.apply(this,arguments); var W=T.W;
      if(T.fallT>0){ T.fallT-=dt; if(T.fallT<=0){ S.px=T.start.x; S.py=T.start.y; S.pCont.setPosition(S.px,S.py).setAlpha(1).setScale(1); C.reset(S,T); } return '🌉 You fell! Lives '+'♥'.repeat(T.lives); }
      // the stone under your feet: the nearest one, and only well inside it — the seams and corners between stones are safe to cross
      var on=null, bd=1e9; T.stones.forEach(function(s){ var d=Math.max(Math.abs(S.px-s.x),Math.abs(S.py-s.y)); if(d<bd){ bd=d; on=s; } }); if(on&&bd>TILE*ZT170.IN)on=null;
      if(on){ if(T.row<0)T.spireG.forEach(function(g){ g.setAlpha(0.08); });
        var wrong=on.st===2||on.c!==W.path[on.r]||on.r>T.row+1;
        if(wrong){ T.wrongT=(T.wrongT||0)+dt; if(T.wrongT>=ZT170.DWELL||bd<=TILE*ZT170.DEEP){ T.wrongT=0;
            on.st=2; on.slab.setVisible(false); on.gl.setVisible(false); T.lives--; T.fallT=1.1; MX.S(S).rootT=1.2; S.tweens.add({targets:S.pCont,scale:0.2,alpha:0,duration:700}); TR.hurt(S,0.06,'fell'); if(T.lives<=0)return TR.end(S,false,'You fell three times.'); showNotif('The stone gives way! Back to the start ('+T.lives+' ♥ left) — read the spire again.','#ffb0a0'); return; } }
        else { T.wrongT=0; if(on.st===0){ on.st=1; on.t=0; on.slab.setFillStyle(0x8a86a8); } T.row=Math.max(T.row,on.r);
          T.stones.forEach(function(s){ if(s.r<T.row&&s.st!==2){ s.st=2; S.tweens.add({targets:[s.slab,s.gl],alpha:0,duration:500}); } }); } }
      else T.wrongT=0;
      T.stones.forEach(function(s){ if(s.st===1){ s.t+=dt; s.slab.setFillStyle(s.t>T.hold*0.6?0xa05050:0x8a86a8); if(s.t>T.hold){ s.st=2; S.tweens.add({targets:[s.slab,s.gl],alpha:0,duration:300}); } } });
      var ty=Math.floor(S.py/TILE); if(ty<W.y0&&T.row>=W.rows-1)return TR.end(S,true);
      return '🌉 Collapsing Path — row '+Math.max(0,T.row+1)+' / '+W.rows+' · lives '+'♥'.repeat(T.lives)+' · don\'t linger (stones crack after '+T.hold.toFixed(1)+' s)'; }; }
  if(E){ var et0=E.tick; E.tick=function(S,T,dt){ if(!ZT170.on)return et0.apply(this,arguments);
      if(!T.showing&&T.pos>=0){ for(var k=0;k<T.tiles.length;k++){ var t=T.tiles[k], d=Math.hypot(S.px-t.x,S.py-t.y), on=d<20;
          if(on&&k===T.seq[T.pos]&&!t.on){ t.on=true; t.wt=0; t.g.setFillStyle(0xffffff,0.85); (function(g){ S.time.delayedCall(250,function(){ if(g.active)g.setFillStyle(hexNum(T.el.deep),0.4); }); })(t.g); T.pos++;
            if(T.pos>=T.seq.length){ T.round++; if(T.round>=T.lens.length)return TR.end(S,true); showNotif('✔ Round '+T.round+' of 3!','#aaffcc'); T.pos=-1; T.showing=true; S.time.delayedCall(700,function(){ if(!S._trialOver)E.show(S,T); }); }
            continue; }
          // a wrong tile: only if you stop on it, or step into its middle (crossing it on the way is fine)
          if(on&&!t.on&&k!==T.seq[T.pos]&&!(T.pos>0&&k===T.seq[T.pos-1])){ t.wt=(t.wt||0)+dt; if(t.wt>=ZT170.ECHO_DWELL||d<ZT170.ECHO_DEEP){ t.on=true; t.wt=0;
              T.mist++; t.g.setFillStyle(0xff4040,0.85); (function(g){ S.time.delayedCall(300,function(){ if(g.active)g.setFillStyle(hexNum(T.el.deep),0.4); }); })(t.g); if(T.mist>=3)return TR.end(S,false,'Three wrong tiles.'); showNotif('✖ Wrong tile — watch again','#ffb0a0'); T.pos=-1; T.showing=true; S.time.delayedCall(800,function(){ if(!S._trialOver)E.show(S,T); }); return; } }
          if(!on){ t.on=false; t.wt=0; } } }
      return '🎼 Echo Path — round '+(T.round+1)+' / 3 · '+(T.showing?'watch the tiles…':'step on them in order ('+Math.max(0,T.pos)+' / '+T.seq.length+')')+' · mistakes '+T.mist+' / 3'; }; }
})();
