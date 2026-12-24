// ═══════════════════════════════════════════════════════════════════════
// ║ 27zzzzZL-shops1223.js — Dec 23 (Kris: "you were supposed to go to Tilda for the sword, but I got it at the armory. We need to only have
// ║ 1 place to buy each item … Make a proposal for how to streamline all of this"; ✓ pop-up: "Tilda: supplies").
// ║  · One seller for each thing: every weapon and shield (the iron sword too) and the arrows — Brask's armory; body armor and food — Tilda's General Store; potions — the apothecary; boots, trousers, gloves, cloaks — the clothing shop; rings, amulets, gems — the jeweler.
// ║  · Tilda's General Store keeps no weapons. ✓ pop-up "Merge the merchant in": she sells the merchant's food and body armor and the Empty Cup,
// ║    and buys what you find — the one place to sell. Benno's bakery (the old merchant's building) has no counter; he sends you to Tilda.
// ║  · Oswin's errand is one stop: buy the iron sword from Brask, and he teaches you there and then (27zzzzZK).
// ║  Switch: ?shops1223=0.
// ═══════════════════════════════════════════════════════════════════════
var ZSHOP1223 = { on: !/[?&]shops1223=0/.test(location.search || ''), TILDA: ['cup_empty'],
  /* ✓ pop-up "Merge the merchant in": Tilda's counter is the merchant's — food, body armor, and buying what you find — plus the Empty Cup */
  tilda: function (ps, ws) { window._zTildaMode = 1; ZSHOP1223._hid = 0; ZSHOP1223._opening = 1; try { if (typeof _merchantShopMode !== 'undefined' && _merchantShopMode !== 'sell') _merchantShopMode = 'buy'; openBuildingShop('merchant', ps, ws); } finally { ZSHOP1223._opening = 0; } ZSHOP1223.dress(); },
  dress: function () { var t = document.getElementById('camp-title'), c = document.getElementById('camp-content'); if (!t || !c) return; t.textContent = '🏪 Tilda\u2019s General Store \u2014 Food, Armor & Trade';
    if (typeof _merchantShopMode !== 'undefined' && _merchantShopMode === 'sell') return; if (c.querySelector('.z1223-cup')) return; var ws = game.scene.getScene('World'), ps = ws && ws.playerState; if (!ps) return;
    ZSHOP1223.TILDA.forEach(function (id) { var item = ITEMS[id]; if (!item || !item.buy) return; var can = ps.gold >= item.buy, d = document.createElement('div'); d.className = 'shop-item z1223-cup';
      d.innerHTML = '<div class="si-icon">' + (typeof ZIcon !== 'undefined' ? ZIcon.of(item, 1.5) : item.icon) + '</div><div class="si-info"><div class="si-name">' + item.name + '</div><div class="si-desc">' + (item.desc || '') + ' &nbsp;•&nbsp; ' + item.buy + 'g</div></div><button class="si-buy" ' + (can ? '' : 'disabled ') + 'onclick="window._buyItem(\'' + id + '\',' + item.buy + ')">' + (can ? 'Buy' : 'No gold') + '</button>';
      var first = c.querySelector('.shop-item'); if (first) first.parentNode.insertBefore(d, first); else c.appendChild(d); }); }
};
(function () { if (!ZSHOP1223.on) return;
  /* Tilda's counter */
  if (typeof openCampModal === 'function') { var oc0 = openCampModal; openCampModal = function (site, ps, ws) { if (site && site.type === 'shop') { try { return ZSHOP1223.tilda(ps, ws); } catch (e) {} } return oc0.apply(this, arguments); }; }
  /* Benno's bakery (the old merchant's building): no counter any more — he sends you to Tilda (his requests still come from him) */
  if (typeof openBuildingShop === 'function') { var ob0 = openBuildingShop; openBuildingShop = function (btype) { if (btype === 'merchant' && !ZSHOP1223._opening && !window._zTildaMode) { try { if (typeof ZF170 !== 'undefined' && ZF170.say) ZF170.say('Benno the Baker', 'My bread, the armor and the trading are all at Tilda\'s General Store now — across from the tavern. Tell her Benno sent you!', { icon: '🍞' }); else showNotif('🍞 Benno: my bread is sold at Tilda\'s General Store now.', '#ffe9a8'); } catch (e) {} return; } return ob0.apply(this, arguments); }; }
  /* after a buy or a sale at Tilda's, her counter is shown again (the shared buy function redraws the old stock) */
  setTimeout(function () { if (typeof window._buyItem === 'function') { var b0 = window._buyItem; window._buyItem = function (id) { var r = b0.apply(this, arguments); try { if (window._zTildaMode) { var ws = game.scene.getScene('World'); ZSHOP1223.tilda(ws.playerState, ws); } } catch (e) {} return r; }; } }, 0);
  setInterval(function () { try { var m = document.getElementById('modal-camp'); if (window._zTildaMode && m && m.style.display !== 'none') ZSHOP1223.dress(); if (m && m.style.display === 'none') { ZSHOP1223._hid = ZSHOP1223._hid || Date.now(); if (Date.now() - ZSHOP1223._hid > 900) window._zTildaMode = 0; } else ZSHOP1223._hid = 0; } catch (e) {} }, 250);
  setTimeout(function () {
    /* Oswin's words: the sword at Brask's */
    if (typeof ZF170 !== 'undefined' && ZF170.says) { var s0 = ZF170.says; ZF170.says = function (who, L) { try { if (L && L.map) arguments[1] = L.map(function (s) { return String(s)
          .replace(/One: the iron sword at the village shop — (\d+) gold; the shepherd's purse will cover it\. Then cross the Green to Brask at the armory\. He will show you how a blade is really swung, and how a shield turns a blow\./, 'One: Brask at the armory, across the Green. Buy the iron sword from him — $1 gold; the shepherd\'s purse will cover it — and he will show you how a blade is really swung, and how a shield turns a blow.')
          .replace(/buy the iron sword at the village shop — (\d+) gold\. Then cross the Green to Brask at the armory\./, 'buy the iron sword from Brask at the armory — $1 gold.'); }); } catch (e) {} return s0.apply(this, arguments); }; }
    /* Tilda's "now go to Brask" line is not needed any more */
    if (typeof ZF170 !== 'undefined' && ZF170.say) { var y0 = ZF170.say; ZF170.say = function (who, t) { if (/^Tilda/.test(who || '') && /A fine first blade/.test(t || '')) return; return y0.apply(this, arguments); }; }
    /* the arrow, the journal row and the reminder: the armory */
    if (typeof ZB175 !== 'undefined' && ZB175.target) { var t0 = ZB175.target; ZB175.target = function (ws) { var r = t0.apply(this, arguments); try { if (r && /village shop/.test(r.t || '')) { var d = ZB175.door(ws, 'armory'); if (d) return { x: d.x, y: d.y, t: 'The iron sword — Brask, at the armory' }; } } catch (e) {} return r; }; }
    if (typeof ZB175 !== 'undefined' && ZB175.rows) { var r0 = ZB175.rows; ZB175.rows = function (ws) { var L = r0.apply(this, arguments); try { L.forEach(function (q) { if (q.id === 'b_sword') { q.t = 'The iron sword, from Brask at the armory'; q.sub = String(q.sub || '').replace(/the village shop, (\d+) gold — then Brask/, 'Brask, across the Green — $1 gold, then the combo and the perfect block'); } }); } catch (e) {} return L; }; }
    if (typeof ZB175 !== 'undefined' && ZB175.remind) { var m0 = ZB175.remind; ZB175.remind = function () { var r = m0.apply(this, arguments); return typeof r === 'string' ? r.replace('the iron sword at the shop, then Brask at the armory', 'the iron sword from Brask at the armory') : r; }; }
  }, 800);
})();
