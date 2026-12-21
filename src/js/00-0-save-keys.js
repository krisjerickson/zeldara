// ═══════════════════════════════════════════════════════════════════════
// ║ 00-0-save-keys.js — the browser keys were renamed from the old name (zeldara_… → qoz_…, zeldara-lab-picks → qoz-lab-picks).
// ║ This runs first, before anything reads a save: each old key is copied to its new name (unless the new one already exists)
// ║ and then removed, so saves, settings and Lab picks carry over. The Lab and the home page run the same move.
// ║ Saved values that still hold the Pale Keep's old site id are rewritten to its new id, pale_keep.
// ═══════════════════════════════════════════════════════════════════════
(function(){ function move(S){ if(!S)return; var ks=[], i, k; for(i=0;i<S.length;i++){ k=S.key(i); if(k&&/^zeldara[_-]/.test(k))ks.push(k); }
  ks.forEach(function(k){ var n='qoz'+k.slice(7); try{ if(S.getItem(n)===null)S.setItem(n,S.getItem(k)); S.removeItem(k); }catch(e){} }); }      // a failed copy (storage full) keeps the old key
  function ids(S){ if(!S)return; var i, k, v; for(i=0;i<S.length;i++){ k=S.key(i); if(!k||!/^qoz/.test(k))continue; v=S.getItem(k); if(v&&v.indexOf('hyrule')>=0){ try{ S.setItem(k,v.replace(/hyrule_keep/g,'pale_keep').replace(/shot_hyrule/g,'shot_pale_keep')); }catch(e){} } } }      // the site id renamed in the Zelda clean-up
  try{ move(window.localStorage); ids(window.localStorage); }catch(e){} try{ move(window.sessionStorage); ids(window.sessionStorage); }catch(e){} })();
