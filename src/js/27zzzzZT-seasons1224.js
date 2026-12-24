// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZT-seasons1224.js — Dec 24: THE SEASONS AND THE FESTIVALS IN THE SAGA (Kris: "in the game saga, i didn't see anything about the
// ║ seasons and the festivals, let's make sure to write verses related to these and how they progress in the game").
// ║ A verse for each season and each festival (the Saga & Lore Book, §5.6, holds them too):
// ║  · the Saga (journal) gains "The year's turning": every season you have seen, in order, with its verse, the one you are in marked, and
// ║    its festival — kept (its ribbon), on now, or still to come this season; seasons not yet seen stay hidden (no spoilers);
// ║  · when a season turns, its verse follows the banner as a card; when a festival begins, its verse comes with it;
// ║  · the festival board by the well shows the festival's verse under its name.
// ║ The true spring and the Blossom Feast come only after the spirits go home, so their verses never show before the end.
// ║ Switch: ?verses1224=0.
// ═══════════════════════════════════════════════════════════════════════
var ZVERSE = { on: !/[?&]verses1224=0/.test((typeof location !== 'undefined' && location.search) || ''),
  ORDER: ['sp', 'su', 'au', 'wi', 'bl'],
  WHEN: { sp: 'as you set out — Gildenmark', su: 'when Bram\'s bridge opened Fernheim', au: 'when Mira\'s lift opened Cragland', wi: 'when Dunn\'s bridge opened Cinderheim', bl: 'when the spirits went home' },
  SEASON: {
    sp: ['Twenty-eight winters the white lay long;', 'now gray snow shrinks in the shadows\' lee.', 'Birches bud where the birds come home —', 'the twins walk out, and the thaw walks with them.'],
    su: ['Bram\'s bridge stands and the Silverrun clears;', 'warm are the nights over Fernheim\'s reeds.', 'Long is the light and the fires burn long —', 'summer has come where the Black Tide ran.'],
    au: ['Up Mira\'s lift the leaves turn gold,', 'the Scar\'s steep road in a russet cloak.', 'Grain in the barn and ale in the cup —', 'autumn counts all the year has given.'],
    wi: ['Frost on the grass, but the snow stays thin;', 'low sun bright on the Cinder Chasm.', 'Over Dunn\'s iron the embers call —', 'a mild winter, and the last road open.'],
    bl: ['The spirits are home and the soul-lines shine;', 'blossom runs out where the light has run.', 'The first true spring since the gate was shut —', 'and children\'s voices on the Green again.'] },
  FEST: {
    sp: ['Chalk on the board and a rune to toss,', 'the Maypole raised on the Green\'s south lawn —', 'the first fair kept in twenty-eight years,', 'and ribbons fly where the snow still lingers.'],
    su: ['The fire ship burns by the quay at dusk,', 'the sun-wheel rolls and the mead goes round.', 'Leap the embers and call your name —', 'Midsummer Fires on the shortest night.'],
    au: ['Under the Harvest Arch at the market\'s door', 'the flyting starts and the forge-off rings.', 'Sheaves on the fire for the year that was —', 'the Harvest Fires burn high and gold.'],
    wi: ['The twins\' Yule Tree on the Green\'s south lawn,', 'the Yule goat high and the hall a feast;', 'candles in windows the whole night long —', 'Yule, and the dark is not so deep.'],
    bl: ['Lanterns hang on the Clock Square arch,', 'one for each spirit that went home free.', 'The Blossom Feast for the spring that stayed —', 'and the whole saga read on the Green.'] },
  name: function (s) { return typeof ZDAY !== 'undefined' ? ZDAY.NAME[s] : s; },
  fname: function (s) { return typeof ZDAY !== 'undefined' ? ZDAY.FNAME[s] : s; },
  esc: function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); },
  card: function (icon, who, title, lines) { if (typeof ZCARD === 'undefined' || !ZCARD.show) return; try { ZCARD.show({ who: who, icon: icon, title: title, text: lines.join('\n'), cls: 'zc-verse zc-drill', ms: 16000 }); } catch (e) {} },
  /* the Saga's "The year's turning" */
  html: function (ps) { var seen = ps.seasonsSeen || [], cur = typeof ZSEASON !== 'undefined' ? ZSEASON.cur : null, R = ps.ribbons || {}, f = typeof ZDAY !== 'undefined' && ZDAY.fest ? ZDAY.fest(ps) : null, h = '';
    ZVERSE.ORDER.forEach(function (s) { if (seen.indexOf(s) < 0) return; var on = s === cur, ic = typeof ZDAY !== 'undefined' ? ZDAY.FICON[s] : '';
      var fs = R[s] ? '🎀 ' + ZVERSE.fname(s) + ' kept — its ribbon is yours' : f === s ? ic + ' ' + ZVERSE.fname(s) + ' — on now: the board by the well' : on ? ZVERSE.fname(s) + ' — the first three days of the season' : ZVERSE.fname(s) + ' — missed this year';
      h += '<div class="zyr-s' + (on ? ' on' : '') + '"><b>' + ZVERSE.esc(ZVERSE.name(s)) + (on ? ' <small>now</small>' : '') + '</b><small class="zyr-w">came ' + ZVERSE.esc(ZVERSE.WHEN[s]) + '</small>' +
        '<p>' + ZVERSE.SEASON[s].map(ZVERSE.esc).join('<br>') + '</p><small class="zyr-f">' + ZVERSE.esc(fs) + '</small></div>'; });
    if (!h) return ''; var left = ZVERSE.ORDER.filter(function (s) { return s !== 'bl' && seen.indexOf(s) < 0; }).length;
    return '<div class="zyr"><h3>🗓 The year\'s turning</h3>' + h + (left ? '<div class="zyr-more">… ' + left + ' more season' + (left === 1 ? '' : 's') + ' to come as the road opens</div>' : '') + '</div>'; }
};
(function () { if (!ZVERSE.on) return;
  setTimeout(function () {
    if (typeof ZJOUR !== 'undefined' && ZJOUR.html) { var h0 = ZJOUR.html; ZJOUR.html = function (ws) { var h = h0.apply(this, arguments); try { var add = ZVERSE.html(ws.playerState), k = '</div><div class="zj-col"><h3>Side quests</h3>'; if (add && h.indexOf(k) >= 0) h = h.replace(k, add + k); } catch (e) {} return h; }; }
    if (typeof ZEV !== 'undefined' && ZEV.sub) {
      ZEV.sub('season', function (d) { if (!d || !ZVERSE.SEASON[d.s]) return; setTimeout(function () { ZVERSE.card(typeof ZSEASON !== 'undefined' ? ZSEASON.S[d.s].ic : '🗓', ZVERSE.name(d.s), '', ZVERSE.SEASON[d.s]); }, 5200); });
      ZEV.sub('festival', function (d) { if (!d || !ZVERSE.FEST[d.s]) return; setTimeout(function () { ZVERSE.card(typeof ZDAY !== 'undefined' ? ZDAY.FICON[d.s] : '🎉', ZVERSE.fname(d.s).replace(/^the /, 'The '), '', ZVERSE.FEST[d.s]); }, 1800); }); }
  }, 0);
  /* the festival board: its verse under its name */
  setInterval(function () { try { var o = document.getElementById('zfest-ui'); if (!o || o.querySelector('.zyr-fb')) return; var h2 = o.querySelector('h2'); if (!h2) return; var ps = typeof Z2 !== 'undefined' ? Z2.ps() : null, s = ps && typeof ZDAY !== 'undefined' ? (ZDAY.fest(ps) || ps.seasNow) : null; if (!s || !ZVERSE.FEST[s]) return;
      var p = document.createElement('p'); p.className = 'zyr-fb'; p.innerHTML = ZVERSE.FEST[s].map(ZVERSE.esc).join('<br>'); h2.parentNode.insertBefore(p, h2.nextSibling); } catch (e) {} }, 300);
  if (typeof document !== 'undefined') { var st = document.createElement('style');
    st.textContent = '.zyr{display:block;width:100%;flex:0 0 100%;clear:both;margin-top:14px;border-top:1px solid rgba(200,160,80,.35);padding-top:8px}.zyr h3{margin:4px 0 6px}.zyr-s{display:block;margin:6px 0 10px;padding:6px 8px;border-radius:8px;background:rgba(255,255,255,.03)}.zyr-s.on{background:rgba(255,210,90,.08);box-shadow:inset 3px 0 0 #ffd25a}' +
      '.zyr-s b{display:block;color:#ffe9a8}.zyr-s b small{color:#9fe8a0;font-weight:400;margin-left:6px}.zyr-w{display:block;color:#a8a0c8;font-size:11px}.zyr-s p{margin:5px 0 4px;font:italic 13px/1.45 Georgia,serif;color:#e8e0cc}.zyr-f{color:#c8b8ff;font-size:11.5px}.zyr-more{font-style:italic;color:#889;font-size:12px}' +
      '.zcard.zc-verse{top:78px!important;max-width:360px}.zcard.zc-verse .zc-t{white-space:pre-line;font:italic 13.5px/1.5 Georgia,serif}#zfest-ui .zyr-fb{font:italic 13px/1.45 Georgia,serif;color:#f0e4c8;margin:2px 0 8px}';
    (document.head || document.documentElement).appendChild(st); }
})();
