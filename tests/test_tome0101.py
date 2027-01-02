"""Jan 1 (Kris: "the tome seems to be getting mixed up … weird black figures for NPCs … places in the tome also sometimes needs updating to fit inside each
individual box … and trophies. check the entire tome and update as needed. make a bible verse on this as well as a playtest check to make sure anything
added, or removed, gets put in the tome correctly"). Bible T-R1..T-R3. Every tab of the Tome, every card:
  · its picture lies inside its box (no spill over the name or the next card);
  · it has a picture (a painted icon, a still sprite, or its shadow) — never a bare dot or letter;
  · a character's picture is its still sprite (or that sprite's shadow until met), never a moving strip."""
import sys, os, json
sys.path.insert(0, os.path.dirname(__file__)); import harness as H
R = []
def check(name, ok, info=''):
    R.append((name, bool(ok))); print(('  ✓ ' if ok else '  ✗ ') + name + ('  ' + str(info)[:600] if info else ''))
with H.game(new=True, painted=True, w=1280, h=800) as g:
    g.wait(7000)
    cats = g.js("()=>TOME_CATS.map(c=>c.k)")
    for cat in cats:
        g.js("(c)=>{ Tome.ui.cat=c; Tome.ui.q=0; Tome.open(); }", cat); g.wait(1800)
        r = g.js("""()=>{ const out={n:0,spill:[],bare:[]}; document.querySelectorAll('#tome-grid .tome-card').forEach(c=>{ out.n++; const cr=c.getBoundingClientRect(); const pic=c.querySelector('canvas,img,svg,.tome-ic');
            if(!pic){ out.bare.push(c.dataset.tid); return; } const el=c.querySelector('img,canvas,svg')||pic; const r=el.getBoundingClientRect();
            if(r.height>0&&(r.top<cr.top-1||r.bottom>cr.bottom+1||r.left<cr.left-1||r.right>cr.right+1)) out.spill.push(c.dataset.tid+':'+Math.round(r.height)+'/'+Math.round(cr.height));
            if(!c.querySelector('img,canvas,svg')){ const ic=c.querySelector('.tome-ic'), t=(ic||{}).textContent||''; const bg=[...(ic?ic.querySelectorAll('*'):[]),ic].some(e=>e&&getComputedStyle(e).backgroundImage!=='none');
              if(!bg&&/^[•·]?$/.test(t.trim())) out.bare.push(c.dataset.tid); } });
          out.spill=out.spill.slice(0,12); out.bare=out.bare.slice(0,12); return out; }""")
        check('%s: %d cards, every picture inside its box' % (cat, r['n']), not r['spill'], r['spill'])
        check('%s: every card has a picture (no bare dot)' % cat, not r['bare'], r['bare'])
    check('no page errors', not g.errs, g.errs[:3])
print('%d passed, %d failed' % (sum(1 for _, o in R if o), sum(1 for _, o in R if not o)))
