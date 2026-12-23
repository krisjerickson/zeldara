// Round 178: the crypt echoes keep first-defeat gear and run as a sandbox. Logic check, no browser: node tests/test_echo_gear.js
const fs=require('fs'), vm=require('vm'), assert=require('assert');
const path=require('path'); const src=fs.readFileSync(path.join(__dirname,'..','src','js','27zzzzQ-echogear.js'),'utf8');
let timers=[]; const notifs=[];
const ps={hp:40,maxHp:90,gold:500,xp:120,level:9,atk:12,mana:30,maxMana:74,inventory:['bread','bread','potion_s'],ammo:{arrow_normal:20},
  equip:{lHand:'iron_sword',rHand:'hunting_bow',body:'chain',shield:null},bossSites:{s1_tower:'Old Grum'},medals:{},echoBest:{},gday:3.2,tome:{seen:{a:1}},_stowedMount:'horse',exploredGrid:new Uint8Array(4)};
const ws={playerState:ps,player:{x:1,y:1},wd:{sites:[{id:'s1_tower'},{id:'s2_dungeon'}]},sys:{isActive:()=>true},_emitUI(){},_save(){ this.saved=(this.saved||0)+1; }};
const ctx={console,JSON,Date,Math,Object,Array,String,ArrayBuffer,Uint8Array,
  ITEMS:{iron_sword:{name:'Iron Sword',icon:'⚔'},hunting_bow:{name:'Hunting Bow',icon:'🏹'},chain:{name:'Chain Mail',icon:'🛡'},rune_axe:{name:'Rune Axe',icon:'🪓'}},
  ZEV:{L:{boss:[function(d,ps){ if(d.echo||!d.site)return; ps.bossSites[d.site]=d.name; }]},last:{}},
  game:{scene:{getScene:k=>k==='World'?ws:null,isActive:()=>false,isPaused:()=>false}},
  setTimeout:(f)=>{timers.push(f);}, setInterval:()=>0, showNotif:(m)=>notifs.push(m),
  _migrateSave:function(d){ return d; }, PAUSE_OVERLAYS:[], document:{getElementById:()=>null,querySelector:()=>null,createElement:()=>({}),head:{appendChild(){}}}};
ctx.window=ctx; vm.createContext(ctx); vm.runInContext(src,ctx);
const ZEG=ctx.ZEG;
// 1 · first-defeat record runs before bossSites is set
const run=(d)=>ctx.ZEV.L.boss.forEach(f=>f(d,ps));
ps.equip.lHand='rune_axe'; run({site:'s2_dungeon',name:'Mire Queen',echo:false});
assert.equal(ps.bossGear.s2_dungeon.src,'first'); assert.equal(ps.bossGear.s2_dungeon.eq.lHand,'rune_axe'); assert.equal(ps.bossGear.s2_dungeon.lv,9);
assert.equal(ps.bossSites.s2_dungeon,'Mire Queen');
run({site:'s2_dungeon',name:'Mire Queen',echo:false}); assert.equal(ps.bossGear.s2_dungeon.eq.lHand,'rune_axe');  // not overwritten
// old save: beaten before, no record → next win sets it as 'later'
run({site:'s1_tower',name:'Old Grum',echo:false}); assert.equal(ps.bossGear.s1_tower.src,'later');
ps.equip.lHand='iron_sword';
// 3 · sandbox: snapshot, previous gear, use items, gain stuff, then end
ZEG.snap(ps,'s2_dungeon');
assert.ok(ps._echoSnap && !/exploredGrid/.test(ps._echoSnap));
const G=ZEG.gearOf(ps,'s2_dungeon'); ZEG.SLOTS.forEach(s=>{ ps.equip[s]=G.eq[s]; });
assert.equal(ps.equip.lHand,'rune_axe');
ps.inventory.splice(0,2); ps.ammo.arrow_normal=3; ps.gold+=777; ps.xp+=900; ps.level=10; ps.atk=13; ps.hp=90; ps.valour=55; ps.inventory.push('dragon_scale');
ps.medals.s2_dungeon=3; ps.echoBest.s2_dungeon=61; ps.gday=3.9; ps.tome.seen.b=1; ps._lastFoe='x';
// a mid-echo save, loaded again later, comes back as before
const saved=JSON.parse(JSON.stringify(Object.assign({},ps,{exploredGrid:undefined})));
const back=ctx._migrateSave(saved); assert.equal(back._echoSnap,undefined); assert.equal(back.gold,500); assert.deepEqual(back.inventory,['bread','bread','potion_s']); assert.equal(back.medals.s2_dungeon,3); assert.equal(ZEG._recovered,true);
ZEG.end('leave');
assert.equal(ps._echoSnap,undefined);
assert.deepEqual(ps.inventory,['bread','bread','potion_s']); assert.equal(ps.ammo.arrow_normal,20);
assert.equal(ps.gold,500); assert.equal(ps.xp,120); assert.equal(ps.level,9); assert.equal(ps.atk,12); assert.equal(ps.hp,40);
assert.equal(ps.valour,undefined); assert.equal(ps.equip.lHand,'iron_sword'); assert.equal(ps.tome.seen.b,undefined);
assert.equal(ps.medals.s2_dungeon,3); assert.equal(ps.echoBest.s2_dungeon,61); assert.equal(ps.gday,3.9); assert.equal(ps._lastFoe,'x');
assert.ok(ps.exploredGrid instanceof Uint8Array); assert.equal(ps._stowedMount,'horse'); assert.equal(ctx.ZEV.last.level,9); assert.equal(ws.saved,1);
// rune gold kept only when switched on
assert.equal(ZEG.RUNE_GOLD,true);  // Kris, Dec 21: keep the rune's gold bonus
ZEG.snap(ps,'s2_dungeon'); ps.gold+=80; ZEG.runeGold=80; ZEG.end('leave'); assert.equal(ps.gold,580);
ZEG.RUNE_GOLD=false; ZEG.snap(ps,'s2_dungeon'); ps.gold+=40; ZEG.runeGold=40; ZEG.end('leave'); assert.equal(ps.gold,580); ZEG.RUNE_GOLD=true;
// echo win sets a missing record
delete ps.bossGear.s1_tower; run({site:'s1_tower',name:'Old Grum',echo:true}); assert.equal(ps.bossGear.s1_tower.src,'echo');
assert.ok(/Rune Axe/.test(ZEG.sum(ps.bossGear.s2_dungeon.eq)));
console.log('all echo-gear checks pass');
