// ── Round 178 · The harbor asks where you are sailing (Kris: "when i tab at the harbor, i should have options that come up and tell me what
//    i'm choosing, like taking the boat to the island, fjord, or other, with a short description of what i expect to find there, like an
//    adventure site before you choose to go in. we should build out the backdrop scenes for these, if we don't have them").
//    Tab at any harbor opens the harbor screen (the site screen's look): every voyage from this realm's harbors — the familiar isle, the
//    castle isles, the fjord mine — each with its picture, what kind of place it is, what you will find there, how long the crossing is, and
//    whether you have been. The harbor you stand at comes first; choosing another realm harbor's voyage, the longboat takes you round the
//    coast to it first (you come back there). The painted backdrops for every voyage are asked (r178h, 16 scenes, hb_back_<q><isle>); until
//    one is in, the screen shows the destination's entrance picture and the realm's backdrop. Touch and the tests still sail at once.
//    Also: the sandbox gets a "⛏ Fjords & mines" button by the Spirit Saga one (Kris: "i also don't see a place in the sandbox to go the fjords
//    yet") — every step of Greyhollow in one place.
var ZHB178 = { on: true, ws: null, list: [], pick: 0,
  key: function (s) { return (s.section || 1) + (s.isle || 'a'); },
  castle: function (s) { var q = s.section || 1, i = s.isle || 'a'; return i === 'a' || typeof CASTLE_ISLANDS === 'undefined' ? null : CASTLE_ISLANDS['q' + q + '_' + i] || null; },
  mine: function (s) { var C = ZHB178.castle(s); if (!C || typeof ZMINE === 'undefined' || !ZMINE.qOf) return null; var q = ZMINE.qOf(C); return q ? ZMINE.R[q] : null; },
  nice: function (id) { return String(id || '').split('_').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' '); },
  skill: function (C) { try { var it = typeof ITEMS !== 'undefined' && ITEMS[C.skill]; if (it && it.name) return it.name; } catch (e) {} return ZHB178.nice(String(C.skill || '').replace(/^sp_/, '')); },
  /* name, kind, words, picture */
  info: function (ws, s) { var q = s.section || 1, C = ZHB178.castle(s), M = ZHB178.mine(s), I = typeof HARBOR_ISLANDS !== 'undefined' ? HARBOR_ISLANDS[q] : null, ps = ws.playerState;
    var been = (ps.completedIslands || []).indexOf(q) >= 0 && !C, clearedC = C && (ps.castlesDone || ps.castleDone || {})[C.key];
    if (M) return { name: M.fjord, kind: 'Fjord mine', ic: '⛏', pic: 'fj_mouth', words: 'A cold fjord under a mountain: a jetty, fishers\' huts, a cold forge — and up the switchback, ' + M.mine + ', where ' + M.bm + ' is held. Free the mine\'s master, bring up its ore and smelt it at home for Mira\'s trays.', done: false };
    if (C) return { name: C.name, kind: 'Castle isle', ic: '🏰', pic: typeof _wsCastleId === 'function' ? _wsCastleId(C) : null, words: ZHB178.nice(C.castle) + ' on its own isle, ' + C.floors + ' floors. Its warden holds a teacher in chains — free them to learn ' + ZHB178.skill(C) + '.', done: !!clearedC };
    var th = I && I.theme ? I.theme.toLowerCase() : 'wild';
    return { name: (I && I.name) || 'The familiar isle', kind: 'Familiar isle', ic: '🏝', pic: 'en_harbor', words: 'A ' + th + ' island with creatures of its own, a trader and a well, its captain to beat — and a familiar to befriend (the sigil stone\'s wave quarter).', done: been }; },
  back: function (s) { var Z = typeof ZCUT !== 'undefined' && ZCUT.painted; try { return (Z && (ZCUT.painted('hb_back_' + ZHB178.key(s)) || ZCUT.painted('gs_back_' + (s.section || 1)))) || null; } catch (e) { return null; } },
  img: function (id) { try { return id && typeof ZHUD !== 'undefined' && ZHUD.pic ? ZHUD.pic(id) : null; } catch (e) { return null; } },
  /* play-test Dec 22: the site tag's own words ("— a castle isle: its skill") repeated the kind; only the crossing time is kept */
  time: function (ws, s) { try { return typeof ZSITET !== 'undefined' && ZSITET.tag ? String(ZSITET.tag(s, ws.playerState)).replace(/—[^·]*·?/g, '').replace(/^[\s·]+|[\s·]+$/g, '') : ''; } catch (e) { return ''; } },
  open: function (ws, here) { var q = here.section || 1; ZHB178.ws = ws; ZHB178.here = here;
    var L = (ws.wd.sites || []).filter(function (s) { return s.type === 'harbor' && (s.section || 1) === q; }).sort(function (a, b) { return (a === here ? -1 : b === here ? 1 : String(a.isle || 'a').localeCompare(String(b.isle || 'a'))); });
    ZHB178.list = L; ZHB178.pick = 0; var E = function (t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }, RN = typeof WM_REGION_NAMES !== 'undefined' ? WM_REGION_NAMES : {};
    var rows = L.map(function (s, i) { var D = ZHB178.info(ws, s), t = ZHB178.time(ws, s), pic = ZHB178.img(D.pic);
      return '<label class="zss-o zhb-o' + (i === 0 ? ' on' : '') + '" data-i="' + i + '"><input type="radio" name="zhb" ' + (i === 0 ? 'checked' : '') + '>' + (pic ? '<img src="' + pic + '" alt="">' : '<i class="zhb-ic">' + D.ic + '</i>') +
        '<div class="zhb-t"><b>' + E(D.name) + '</b> <small>' + E(D.kind) + (t ? ' · ' + E(t) : '') + (s === here ? '' : ' · from another harbor') + (D.done ? ' · ✓ been' : '') + '</small><span>' + E(D.words) + '</span></div></label>'; }).join('');
    var o = document.getElementById('zss152'); if (o) o.remove(); o = document.createElement('div'); o.id = 'zss152'; o.className = 'zhb178';
    o.innerHTML = '<div class="zss-p zhb-p"><div class="zss-r" style="flex:1 1 100%"><div class="zss-n">⚓ ' + E((RN[q] || '') + ' — the harbor') + '</div><div class="zss-s">Where does the longboat take you?</div><div class="zhb-big"></div><div class="zss-d">' + rows + '</div>' +
      '<div class="zss-b"><button data-a="go">Set sail</button><button data-a="x">Not now</button><small>↑ ↓ to choose · Enter · Esc</small></div></div></div>';
    document.body.appendChild(o); ZHB178.sel(0); try { ws.scene.pause(); } catch (e) {}
    o.addEventListener('click', function (e) { var l = e.target.closest('.zhb-o'); if (l) { ZHB178.sel(+l.dataset.i); return; } var b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'go') ZHB178.go(); else ZHB178.close(); });
    document.addEventListener('keydown', ZHB178._k = function (e) { if (!document.querySelector('#zss152.zhb178')) return; if (e.key === 'Escape') { e.preventDefault(); ZHB178.close(); } else if (e.key === 'Enter') { e.preventDefault(); ZHB178.go(); } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); var n = ZHB178.list.length; ZHB178.sel((ZHB178.pick + (e.key === 'ArrowUp' ? n - 1 : 1)) % n); } }, true); },
  sel: function (i) { ZHB178.pick = i; [].forEach.call(document.querySelectorAll('#zss152 .zhb-o'), function (l) { var on = +l.dataset.i === i; l.classList.toggle('on', on); l.querySelector('input').checked = on; });
    var s = ZHB178.list[i], P = document.querySelector('#zss152 .zhb-p'); if (!s || !P) return; var bk = ZHB178.back(s), D = ZHB178.info(ZHB178.ws, s), big = document.querySelector('#zss152 .zhb-big'), pic = ZHB178.img(D.pic);
    P.style.backgroundImage = bk ? 'linear-gradient(rgba(8,10,16,.45),rgba(8,10,16,.88)),url(' + bk + ')' : ''; if (big) big.innerHTML = (!bk && pic) ? '<img src="' + pic + '" alt="">' : ''; },
  close: function () { var o = document.querySelector('#zss152.zhb178'); if (o) o.remove(); document.removeEventListener('keydown', ZHB178._k, true); try { ZHB178.ws.scene.resume(); } catch (e) {} },
  go: function () { var ws = ZHB178.ws, s = ZHB178.list[ZHB178.pick]; ZHB178.close(); if (!s) return;
    if (s !== ZHB178.here && ws.player) { ws.player.x = s.tx * TILE + TILE * 1.5; ws.player.y = (s.ty + 3) * TILE; try { showNotif('⚓ The longboat takes you round the coast to the other harbor first.', '#bfe6ff'); } catch (e) {} }
    ZHB178._through = true; try { ws._enterSite(s); } finally { ZHB178._through = false; } } };
setTimeout(function () { if (typeof WorldScene === 'undefined') return; var P = WorldScene.prototype, e0 = P._enterSite;
  P._enterSite = function (site) { if (ZHB178.on && !ZHB178._through && site && site.type === 'harbor' && !(this.wd && this.wd.islKey) && typeof ZSS152 !== 'undefined' && Date.now() - (ZSS152._tabAt || 0) < 400) { try { ZHB178.open(this, site); return; } catch (e) { console.warn('ZHB178', e); } } return e0.apply(this, arguments); };
  var st = document.createElement('style'); st.textContent = '#zss152.zhb178 .zhb-p{max-width:min(940px,96vw)}#zss152 .zhb-o{align-items:flex-start}#zss152 .zhb-o img{width:64px;height:64px;object-fit:contain;flex:0 0 64px}#zss152 .zhb-ic{font-size:34px;width:64px;text-align:center;font-style:normal}' +
    '#zss152 .zhb-t{flex:1;display:flex;flex-direction:column;gap:2px}#zss152 .zhb-t b{min-width:0}#zss152 .zhb-t small{color:#c8b8ff;font-size:12px}#zss152 .zhb-t span{color:#d8d4c8;font-size:12.5px;line-height:1.35}#zss152 .zhb-big{text-align:center}#zss152 .zhb-big img{max-height:150px;filter:drop-shadow(0 6px 12px rgba(0,0,0,.7))}';
  document.head.appendChild(st); }, 0);
// ── the sandbox: ⛏ Fjords & mines ──
(function () { if (typeof document === 'undefined') return;
  var add = function () { var sp = document.getElementById('sandbox-panel'); if (!sp || document.getElementById('sb-fjord178')) return; var ref = [].find.call(sp.querySelectorAll('button'), function (b) { return /Spirit Saga/.test(b.textContent); });
    var b = document.createElement('button'); b.id = 'sb-fjord178'; b.className = 'sb-btn sb-lab-btn'; b.textContent = '⛏ Fjords & mines — go straight to any step of Greyhollow (the only mine built so far)';
    var row = document.createElement('div'); row.id = 'sb-fjord178-row'; row.style.cssText = 'display:none;flex-wrap:wrap;gap:6px;margin:4px 0 8px';
    [['mira', 'T1 · Mira and the cracked tray'], ['fjord', 'T2 · Sail to Greyhollow Fjord'], ['adit', 'T4 · Into the Gilded Adit'], ['ulla', 'T5 · Ulla in her chains'], ['smelt', 'T8 · Home: the Smeltery'], ['tray', 'T9 · The first tray']].forEach(function (S) {
      var x = document.createElement('button'); x.className = 'sb-btn'; x.textContent = S[1]; x.onclick = function () { try { if (typeof toggleModal === 'function') toggleModal('sandbox'); } catch (e) {} setTimeout(function () { try { ZMINE.sb(S[0]); } catch (e) { console.warn('sb fjord', e); } }, 120); }; row.appendChild(x); });
    b.onclick = function () { row.style.display = row.style.display === 'none' ? 'flex' : 'none'; };
    if (ref && ref.parentNode) { ref.parentNode.insertBefore(row, ref.nextSibling); ref.parentNode.insertBefore(b, row); } else { sp.insertBefore(row, sp.firstChild); sp.insertBefore(b, row); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add(); setTimeout(add, 1500); })();
