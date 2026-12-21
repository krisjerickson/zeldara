// ═══════════════════════════════════════════════════════════════════════
// ║ 00-0-save-keys.js — the browser keys were renamed from the old name (zeldara_… → qoz_…, zeldara-lab-picks → qoz-lab-picks).
// ║ This runs first, before anything reads a save: each old key is copied to its new name (unless the new one already exists)
// ║ and then removed, so saves, settings and Lab picks carry over. The Lab and the home page run the same move.
// ═══════════════════════════════════════════════════════════════════════
(function(){ function move(S){ if(!S)return; var ks=[], i, k; for(i=0;i<S.length;i++){ k=S.key(i); if(k&&/^zeldara[_-]/.test(k))ks.push(k); }
  ks.forEach(function(k){ var n='qoz'+k.slice(7); try{ if(S.getItem(n)===null)S.setItem(n,S.getItem(k)); S.removeItem(k); }catch(e){} }); }      // a failed copy (storage full) keeps the old key
  try{ move(window.localStorage); }catch(e){} try{ move(window.sessionStorage); }catch(e){} })();
