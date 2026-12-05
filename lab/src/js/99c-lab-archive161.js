// 99c-lab-archive161.js — round 161 (Kris: "reoragnize the 'archived & earlier rounds' drop down to be ordered by recency, most recent up top,
// for easier going back to things. Have a separate drop-down for by theme"): the archive drop-down lists the tabs newest first (by the round in
// their name, else by when they were added), and a second drop-down groups the same tabs by theme.
(function(){ if(typeof LabApp==='undefined'||typeof LAB_TABS==='undefined')return;
  var THEMES=[['Adventure sites, dungeons, puzzles',/site|dungeon|tower|castle|crypt|puzzle|trial|arena|sreview|asites|keep|cave/i],
    ['Lighting and looks',/light|look|shade|phaser|godot|engine|bright|night|aurora|backdrop|edge|season/i],
    ['Title, logo, brand, home',/title|logo|brand|wordmark|home page|homes|hud|icon|font|bar/i],
    ['Village, world, harbour',/village|world|harbo|hamlet|map|camp|green|interior|room|furnish|scenery|land/i],
    ['Characters, monsters, bosses, fairies',/boss|monster|fairy|fairies|familiar|char|hero|sprite|frame|rig|spine|mount|npc|villager/i],
    ['Story, cut-scenes, Flow',/story|saga|cut|flow|video|scene|voice|dialog|line|tome/i],
    ['Sound and music',/sound|music|audio|sfx/i],
    ['Economy, systems, play',/eco|xp|speed|combat|engage|play|guide|forge|shop|loot|reward|glory|replay|difficult/i]];
  var round=function(t){ var m=String(t.name).match(/Rounds?\s+(\d+)(?:\s*[–-]\s*(\d+))?/i); if(m)return +(m[2]||m[1]); m=String(t.id).match(/(\d{2,3})$/); return m&&+m[1]>20&&+m[1]<400?+m[1]:-1; };
  var theme=function(t){ var s=t.id+' '+t.name; for(var i=0;i<THEMES.length;i++)if(THEMES[i][1].test(s))return i; return THEMES.length; };
  var r0=LabApp.renderTabs; LabApp.renderTabs=function(){ r0.apply(this,arguments); try{ var self=this, se=document.getElementById('lab-arch-sel'); if(!se)return;
      var ids=[].slice.call(se.options).map(function(o){ return o.value; }).filter(Boolean), idx={}; LAB_TABS.forEach(function(t,i){ idx[t.id]=i; });
      var tabs=ids.map(function(id){ return LAB_TABS[idx[id]]; }).filter(Boolean), cnt=function(t){ var n=t.designs.length, pk=t.designs.filter(function(d){ var p=self.picks[self.key(t.id,d.id)]; return p&&p.verdict; }).length; return n?' ('+pk+'/'+n+')':''; };
      var esc=function(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); };
      var byNew=tabs.slice().sort(function(a,b){ var ra=round(a), rb=round(b); if(ra!==rb)return rb-ra; return idx[b.id]-idx[a.id]; });
      se.innerHTML='<option value="">— '+tabs.length+' earlier tabs, newest first —</option>'+byNew.map(function(t){ var r=round(t); return '<option value="'+t.id+'">'+(r>0?'r'+r+' · ':'')+esc(t.name)+cnt(t)+'</option>'; }).join('');
      var lab=se.parentNode; if(lab&&lab.firstChild&&lab.firstChild.nodeType===3)lab.firstChild.nodeValue='📁 Earlier rounds (newest first) ';
      var G={}; tabs.forEach(function(t){ var k=theme(t); (G[k]=G[k]||[]).push(t); });
      var th=document.createElement('label'); th.className='lab-arch'; th.style.marginLeft='10px';
      th.innerHTML='🗂 By theme <select id="lab-theme-sel"><option value="">— pick a theme —</option>'+Object.keys(G).sort(function(a,b){ return a-b; }).map(function(k){ var name=k<THEMES.length?THEMES[k][0]:'Other';
        return '<optgroup label="'+esc(name)+' ('+G[k].length+')">'+G[k].sort(function(a,b){ return round(b)-round(a)||idx[b.id]-idx[a.id]; }).map(function(t){ var r=round(t); return '<option value="'+t.id+'">'+(r>0?'r'+r+' · ':'')+esc(t.name)+cnt(t)+'</option>'; }).join('')+'</optgroup>'; }).join('')+'</select>';
      lab.parentNode.insertBefore(th,lab.nextSibling);
      var ts=document.getElementById('lab-theme-sel'); ts.onchange=function(){ if(!ts.value)return; self.tab=ts.value; self.idx=0; if(document.body.classList.contains('walking'))self.close(); self.renderGrid(); };
    }catch(e){ console.warn('lab archive 161',e); } };
  setTimeout(function(){ try{ LabApp.renderTabs(); }catch(e){} },600);
})();
