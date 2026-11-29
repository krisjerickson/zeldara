// ═══════════════════════════════════════════════════════════════════════
// ║ 27zz-elem146.js — round 146: EACH CAMP AND SITE LEANS TO AN ELEMENT (Kris: "monster camps and adventure sites are somewhat thematic in terms
// ║ of elements, having a bias towards enemies of 1 or a few different elements … easier with weapons that combat that element type, but not so
// ║ much that it's easy … not solely monsters of that element … The elements should also match the boss for the adventure site").
// ║  · Every site has a theme: its MAIN element is its boss's (the realm boss sites) or its guardian's (the bonus sites: the vault's elite now
// ║    takes the site's two elements), and a SECOND element from its saga. Every camp has the two elements of what it is (a fisher's fire: water
// ║    and fire; a cultists' bonfire: fire and shadow).
// ║  · Foes are drawn from the same rosters as before, weighted so that about 40 % of a place's foes are of its main element and about 18 % of its second — near
// ║    three in five share its theme (measured in tests/test_round146.py), never all of them.
// ║  · The sagas and remakes of the 20 sites are written to these elements (doc 107, the Lab's "Site elements" tab).
// ║ Switch: ZELT146.on.
// ═══════════════════════════════════════════════════════════════════════
var ZELT146={ on:true,
  SITES:{ silverwood:['shadow','grass'], sunken_courtyard:['earth','grass'], elven_library:['grass','storm'], hyrule_keep:['earth','shadow'], mushroom_forest:['grass','shadow'],
    frost_cathedral:['storm','water'], lake_ring:['water','grass'], moonglass:['water','shadow'], crystal_grotto:['water','earth'], root_hollow:['grass','earth'],
    observatory:['storm','earth'], bone_pit:['earth','shadow'], sky_cloister:['storm','water'], rivendell:['water','grass'], pillared_hall:['earth','shadow'],
    dawn_sanctum:['shadow','fire'], lava_archipelago:['fire','earth'], reflecting_hall:['shadow','earth'], boulder_field:['earth','fire'], spiral_chasm:['fire','storm'] },
  CAMPS:{ goblin_fire:['earth','fire'], bandit_stash:['earth','shadow'], fairy_spring:['grass','water'], wild_beehive:['grass','storm'], stolen_picnic:['grass','earth'], scarecrow_field:['grass','shadow'], overturned_cart:['earth','grass'], rune_circle:['storm','earth'], shepherd_hut:['grass','earth'], fairy_ring:['grass','shadow'], hunter_camp:['grass','earth'], mill_sacks:['earth','grass'], meadow_shrine:['storm','grass'], roc_nest:['storm','grass'], moon_stone:['shadow','water'],
    fisher_fire:['water','fire'], sunken_chest:['water','shadow'], lily_spring:['water','grass'], frog_feast:['water','grass'], smuggler_raft:['water','shadow'], witch_cauldron:['shadow','water'], glowcap_grove:['grass','shadow'], heron_nest:['water','storm'], drowned_shrine:['shadow','water'], leech_hollow:['water','shadow'], reed_hut:['grass','water'], moon_pool:['water','shadow'], eel_rack:['water','storm'], lantern_barge:['fire','water'], croc_den:['water','earth'],
    miner_fire:['earth','fire'], dwarf_strongbox:['earth','shadow'], mountain_spring:['water','earth'], goat_camp:['earth','water'], crystal_cluster:['earth','storm'], old_forge:['earth','fire'], eagle_eyrie:['storm','earth'], star_obelisk:['storm','shadow'], supply_mule:['earth','water'], hermit_shrine:['storm','water'], frozen_spring:['water','storm'], ore_cart:['earth','fire'], yeti_feast:['water','earth'], harp_stones:['storm','shadow'], trapper_rack:['water','earth'],
    cultist_bonfire:['fire','shadow'], obsidian_coffer:['earth','shadow'], ember_spring:['fire','water'], salamander_nest:['fire','earth'], war_camp:['fire','earth'], forge_anvil:['fire','earth'], sulfur_cauldron:['fire','shadow'], bone_hoard:['shadow','fire'], magma_shrine:['fire','earth'], ash_garden:['shadow','grass'], lava_lamp_well:['fire','storm'], supply_wagon:['earth','fire'], chained_totem:['shadow','earth'], brimstone_brazier:['fire','storm'], phoenix_roost:['fire','storm'] },
  els:function(R){ return (typeof ZEL!=='undefined'&&ZEL.ofId)?ZEL.ofId(R.id):((typeof MON_EL!=='undefined'&&MON_EL[R.id])||[]); },
  T:[0.40,0.18], _wc:{},
  // the weights are fitted to the place's own roster so that about 40 % of its foes are of its main element and about 18 % of its second (≈ 58 % in
  // all), whatever the roster holds by nature: a pool already full of water foes is thinned toward that share, a pool with few storm foes is raised
  wts:function(th,q,seg){ var k=th.join()+'|'+q+'|'+seg; if(ZELT146._wc[k])return ZELT146._wc[k]; var n=[0,0,0]; try{ monPool(q,seg).forEach(function(R){ var E=ZELT146.els(R); n[E.indexOf(th[0])>=0?1:(th[1]&&E.indexOf(th[1])>=0)?2:0]++; }); }catch(e){}
    var T=ZELT146.T, t0=1-T[0]-T[1], cl=function(v){ return Math.max(0.25,Math.min(8,v)); }, w=[1,1,1];
    if(n[0]>0){ if(n[1])w[1]=cl(T[0]*n[0]/(t0*n[1])); if(n[2])w[2]=cl(T[1]*n[0]/(t0*n[2])); } else { w[1]=1; w[2]=1; }
    return (ZELT146._wc[k]=w); },
  weight:function(th,q,seg){ if(!ZELT146.on||!th)return null; var w=ZELT146.wts(th,q,seg); return function(R){ var E=ZELT146.els(R); return E.indexOf(th[0])>=0?w[1]:(th[1]&&E.indexOf(th[1])>=0)?w[2]:w[0]; }; },
  siteTheme:function(sc){ var s=sc&&sc._site; return s&&s.design&&ZELT146.SITES[s.design]||null; },
  campTheme:function(T){ return T&&ZELT146.CAMPS[T.id]||null; } };
// the bonus sites' vault guardian wears the site's two elements
(function(){ if(typeof DungeonScene==='undefined')return; var P=DungeonScene.prototype, s0=P._spawnMonsters; if(!s0)return;
  P._spawnMonsters=function(){ var r=s0.apply(this,arguments); try{ var th=ZELT146.on&&ZELT146.siteTheme(this); if(th&&this._isBonus&&this._bossGroup)this._bossGroup.forEach(function(m){ m._els=th.slice(); }); }catch(e){} return r; }; })();
// the Tome: each site's page says which elements its foes lean to (and so what to bring)
ZELT146.designOf=function(sid){ var m=/^s(\d)_b_(.+)$/.exec(sid); if(m)return m[2]; m=/^s(\d)_(tower|dungeon)$/.exec(sid); if(!m||typeof SITE_ROSTER==='undefined')return null; var r=(SITE_ROSTER[+m[1]]||[]).find(function(x){ return x.boss&&x.kind===m[2]; }); return r&&r.design; };
if(typeof Tome!=='undefined'&&Tome.entry){ var _e146te=Tome.entry; Tome.entry=function(cat,id){ var E=_e146te.apply(this,arguments); try{ if(E&&E.lines&&cat==='place'&&/^site_/.test(id)&&ZELT146.on){ var th=ZELT146.SITES[ZELT146.designOf(id.slice(5))];
      if(th&&typeof ZEL!=='undefined'&&ZEL.E)E.lines.push(['Elements','Most of its foes are '+ZEL.E[th[0]].n.toLowerCase()+', many '+ZEL.E[th[1]].n.toLowerCase()+' — and its guardian is '+ZEL.E[th[0]].n.toLowerCase()+'.']); } }catch(e){} return E; }; }
