// ── Round 178 · Meat on the islands (Kris: "i'm not able to pick up this meat from the deer on the island, not tab option to take it").
//    The island is a small overworld (IslandScene extends WorldScene): its animals drop roast meat as in the world, but the island has its own
//    _checkInteraction (traders, the well, the dock, its site) and never looked for meat. Now, when nothing else is in reach, meat within two
//    tiles shows "[Tab] 🍖 Pick up Roast Meat" and Tab takes it, as in the world.
var ZISL178 = { on: true };
(function () { if (typeof IslandScene === 'undefined') return; var P = IslandScene.prototype, c0 = P._checkInteraction;
  P._checkInteraction = function () { var r = c0.apply(this, arguments);
    try { if (!ZISL178.on || !this._meatPickups || !this._meatPickups.length || !this.player) return r;
      if (this._interactPrompt && this._interactPrompt._k && this._interactPrompt._k !== 'meat') return r;      /* something else is in reach and has the prompt */
      var px = this.player.x, py = this.player.y, near = null; for (var i = 0; i < this._meatPickups.length; i++) { var m = this._meatPickups[i]; if (Math.hypot(px - m.x, py - m.y) < TILE * 2) { near = m; break; } }
      if (!near) { if (this._interactPrompt && this._interactPrompt._k === 'meat') { this._interactPrompt.destroy(); this._interactPrompt = null; } return r; }
      if (!this._interactPrompt) { this._interactPrompt = domText(this, near.x, near.y - 28, '[Tab] 🍖 Pick up Roast Meat', { fontSize: '10px', color: '#ffcc44', fontFamily: 'Segoe UI', stroke: '#000', strokeThickness: 3 }).setOrigin(.5, 1).setDepth(20); this._interactPrompt._k = 'meat'; this._interactPrompt._ws = true;      /* the island's own check clears prompts without _ws each frame */ }
      if (Phaser.Input.Keyboard.JustDown(this.keys.TAB)) { var ps = this.playerState; ps.inventory = ps.inventory || []; ps.inventory.push('roast_meat');
        if (near.glow) near.glow.destroy(); if (near.label) near.label.destroy(); var k = this._meatPickups.indexOf(near); if (k >= 0) this._meatPickups.splice(k, 1);
        showNotif('🍖 Roast Meat added to inventory!', '#ffcc44'); if (this._emitUI) this._emitUI(); if (this._interactPrompt) { this._interactPrompt.destroy(); this._interactPrompt = null; } } } catch (e) {}
    return r; }; })();
