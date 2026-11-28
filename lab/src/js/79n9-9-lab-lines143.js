// ═══════════════════════════════════════════════════════════════════════
// ║ 79n9-9-lab-lines143.js — round 144 (Kris: "complete all of the lines for them without needing me to ratify them"): every villager's
// ║ lines, read-only — nothing to pick. All 34 at their number (three for every time you meet them, at least 40). Source: src/villagers/*.md.
// ═══════════════════════════════════════════════════════════════════════
(function(){ if(typeof LAB_TABS==='undefined'||typeof LINES143==='undefined')return;
  var esc=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); };
  var PN={talk:'When you Tab them',shop:'When their shop opens',bark:'As you pass',gossip:'About the others'}, ST={1:'Gildenmark open',2:'Fernheim open',3:'Cragland open',4:'Cinderheim open',5:'After the spirits come home'};
  LAB_TABS.push({ id:'lines143', name:'All villager lines',
    blurb:'<b>Every villager\'s lines — complete, and in the game.</b> Written from their backstories, about three for every time you meet them and at least 40 each. Nothing to pick here; it is for reading. (Next: the fairies, the mages and the other groups from "Backstories for everyone else".)',
    designs:[{id:'lines143',name:'All villager lines'}],
    render:function(){ var h='', n=0;
      Object.keys(LINES143).forEach(function(k){ var V=LINES143[k], c=0, b='';
        Object.keys(V.P).forEach(function(p){ c+=V.P[p].length; b+='<div class="w4-p"><b>'+PN[p]+'</b><ul>'+V.P[p].map(function(t){ return '<li>“'+esc(t)+'”</li>'; }).join('')+'</ul></div>'; });
        Object.keys(V.S).forEach(function(s){ c+=V.S[s].length; b+='<div class="w4-p"><b>'+ST[s]+'</b><ul>'+V.S[s].map(function(t){ return '<li>“'+esc(t)+'”</li>'; }).join('')+'</ul></div>'; });
        n+=c; h+='<details class="w4-c"><summary><b>'+esc(V.who)+'</b> <small style="color:#9fb0c4">— '+esc(V.pick)+' · '+c+' lines</small></summary>'+b+'</details>'; });
      return '<p class="w4-p"><b>'+n+'</b> lines for 34 villagers.</p>'+h; } });
})();
