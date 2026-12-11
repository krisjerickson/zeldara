// 99d-lab-split173.js — round 173 (Kris: "i need to be able to change the lab to have a moveable interface between the lab selections (on top)
// and the lab info (on bottom) - can we make this interface moveable?"): a bar along the bottom of the top band (the title, the tab buttons, the
// archive drop-down, "Waiting for your picks") that you drag up or down.
//  · Drag it (mouse, pen or finger): the top band gets that height; when it is shorter than its buttons they scroll inside it, and the Lab's
//    page below gets the rest of the screen.
//  · Double-click (or double-tap) it: back to "fit" — the band as tall as its buttons, as before. ▴ folds the band down to one line; ▾ opens it again.
//  · Keyboard: Tab to the bar, then ↑ / ↓ (Shift for bigger steps), Home folds it, End fits it.
//  · The height is kept in this browser for the next visit (nowhere else; a private window simply starts at "fit").
(function(){
  var KEY='lab-split-h', MIN=44, st=document.createElement('style');
  st.textContent=
    'body.lab-split header.top{height:var(--lab-top-h);overflow-y:auto;overscroll-behavior:contain;padding-bottom:0}'+
    'header.top{padding-bottom:0}'+
    '#lab-split{position:sticky;bottom:0;display:flex;align-items:center;justify-content:center;gap:10px;height:16px;margin:8px -16px 0;cursor:row-resize;touch-action:none;user-select:none;'+
      'background:linear-gradient(to bottom,rgba(11,14,26,0),rgba(11,14,26,.95) 40%);border-top:1px solid rgba(111,227,245,.18);z-index:2}'+
    '#lab-split .grip{width:56px;height:4px;border-radius:2px;background:rgba(111,227,245,.45);box-shadow:0 0 8px rgba(111,227,245,.35)}'+
    '#lab-split:hover .grip,#lab-split:focus-visible .grip,body.lab-dragging #lab-split .grip{background:#6fe3f5;width:80px}'+
    '#lab-split:focus-visible{outline:2px solid #6fe3f5;outline-offset:-2px}'+
    '#lab-split button{all:unset;cursor:pointer;font-size:11px;line-height:14px;padding:0 6px;border-radius:4px;color:#9fe8ff}'+
    '#lab-split button:hover{background:rgba(111,227,245,.15)}'+
    '#lab-split .lbl{font:11px/14px "Segoe UI",sans-serif;color:#7f8aa6;position:absolute;right:14px}'+
    'body.lab-dragging,body.lab-dragging *{cursor:row-resize!important;user-select:none!important}'+
    '@media (max-width:640px){#lab-split{height:22px}#lab-split .lbl{display:none}}';
  document.head.appendChild(st);
  var get=function(){ try{ var v=localStorage.getItem(KEY); return v==null?null:+v; }catch(e){ return null; } }, put=function(v){ try{ if(v==null)localStorage.removeItem(KEY); else localStorage.setItem(KEY,String(Math.round(v))); }catch(e){} };
  var top=function(){ return document.querySelector('header.top'); }, maxH=function(){ return Math.max(MIN+40,Math.round(window.innerHeight*0.85)); };
  var lbl=null, set=function(h,save){ var T=top(); if(!T)return; if(h==null){ document.body.classList.remove('lab-split'); T.style.removeProperty('--lab-top-h'); if(lbl)lbl.textContent='fit'; if(save)put(null); return; }
    h=Math.max(MIN,Math.min(maxH(),h)); document.body.classList.add('lab-split'); T.style.setProperty('--lab-top-h',h+'px'); if(lbl)lbl.textContent=Math.round(h)+' px'; if(save)put(h); };
  var fitH=function(){ var T=top(); if(!T)return 120; var was=document.body.classList.contains('lab-split'); document.body.classList.remove('lab-split'); var h=T.getBoundingClientRect().height; if(was)document.body.classList.add('lab-split'); return h; };
  var cur=function(){ var T=top(); return T?T.getBoundingClientRect().height:120; };
  var build=function(){ var T=top(); if(!T||document.getElementById('lab-split'))return;
    var b=document.createElement('div'); b.id='lab-split'; b.tabIndex=0; b.setAttribute('role','separator'); b.setAttribute('aria-orientation','horizontal'); b.setAttribute('aria-label','Drag to resize the tab area; double-click to fit');
    b.title='Drag to move the line between the tabs and the page · double-click: fit · ↑/↓ with the keyboard';
    b.innerHTML='<button type="button" data-a="fold" title="Fold the tabs to one line">▴</button><span class="grip"></span><button type="button" data-a="open" title="Open the tabs fully">▾</button><span class="lbl"></span>';
    T.appendChild(b); lbl=b.querySelector('.lbl');
    var y0=0, h0=0, id=null, moved=false;
    b.addEventListener('pointerdown',function(e){ if(e.target.closest('button'))return; id=e.pointerId; y0=e.clientY; h0=cur(); moved=false; try{ b.setPointerCapture(id); }catch(x){} document.body.classList.add('lab-dragging'); e.preventDefault(); });
    b.addEventListener('pointermove',function(e){ if(e.pointerId!==id)return; var d=e.clientY-y0; if(Math.abs(d)>2)moved=true; if(moved)set(h0+d,false); });
    var end=function(e){ if(e.pointerId!==id)return; id=null; document.body.classList.remove('lab-dragging'); try{ b.releasePointerCapture(e.pointerId); }catch(x){} if(moved)put(cur()); };
    b.addEventListener('pointerup',end); b.addEventListener('pointercancel',end);
    b.addEventListener('dblclick',function(e){ if(e.target.closest('button'))return; set(null,true); });
    var tapT=0; b.addEventListener('pointerup',function(e){ if(e.pointerType!=='touch'||moved||e.target.closest('button'))return; var n=Date.now(); if(n-tapT<350){ set(null,true); tapT=0; } else tapT=n; });
    b.addEventListener('click',function(e){ var a=e.target.closest('button'); if(!a)return; if(a.dataset.a==='fold')set(MIN,true); else set(null,true); });
    b.addEventListener('keydown',function(e){ var s=e.shiftKey?80:20, k=e.key;
      if(k==='ArrowUp'||k==='ArrowDown'){ set(cur()+(k==='ArrowUp'?-s:s),true); e.preventDefault(); }
      else if(k==='Home'){ set(MIN,true); e.preventDefault(); } else if(k==='End'){ set(null,true); e.preventDefault(); } });
    var v=get(); set(v,false); if(v!=null&&v>=fitH()-2)set(null,false);      /* a saved height taller than the buttons need is just "fit" */
  };
  window.addEventListener('resize',function(){ if(document.body.classList.contains('lab-split')){ var T=top(), h=T&&parseFloat(T.style.getPropertyValue('--lab-top-h')); if(h>maxH())set(maxH(),false); } });
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build); else build();
  setTimeout(build,1500);      /* in case the header is drawn late */
})();
