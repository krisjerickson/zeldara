// Jan 1, late (Kris: "night watchman also needs to not have the awkward lantern object in his hand! let's remake these animations for him to carry
// a spear in one hand, and a latern in the other"). Watchman Corr painted once more, in the three facings his clips start from (front, side
// walking right, back), holding his spear upright in his right hand and an iron lantern hanging from his left hand, the same man as today's
// Corr (attached: vf_guard_key, made from his painted frames). Then his clips are made again from these three pictures (wave N3, tools/anim/
// anim_guard0101.py). Run .\tools\sprites\paint.ps1 -List r0101b
(function(){ if(typeof ZSCN==="undefined")return; ZSCN.WAVES[189]=ZSCN.WAVES[189]||"Round 189 (Jan 1, late)";
var STY=" Bold hand-drawn cartoon game sprite matching the attached picture exactly (thick confident dark outline, flat cel shading with 2-3 tones per material, chunky chibi proportions with a big head, teal rune-light on upper-left edges, a thin magenta-violet rim on the lower-right), full body from head to boots, alone and centered in its cell on a transparent background, the feet on the same ground line in every cell, no ground shadow, no text, no letters, no numbers, no pixel art.";
var WHO="Watchman Corr, the village's night watchman, EXACTLY the man in the attached picture (the same steel cap, face, blue-and-dark-grey livery, yellow trim, boots, size and proportions). In his RIGHT hand he holds his tall spear upright, its butt on the ground beside his foot and its steel head above his cap. In his LEFT hand he carries a small square iron lantern by its top ring, hanging at his hip at arm's length, a warm yellow flame glowing inside its little glass panes. Both hands hold their thing firmly; the lantern is a separate object in his hand (not hanging from the spear). ";
ZSCN.SHEETS=ZSCN.SHEETS.concat([
 {"id":"sc_guard0101","wave":189,"fam":"guard0101","kind":"obj","cols":3,"rows":1,"size":"1536x1024","refs":["vf_guard_key"],"title":"Watchman Corr with his spear in one hand and his lantern in the other: front, side and back (Jan 1).",
  "items":[["vf_guard0101_f","Watchman Corr, front",WHO+"He stands facing the viewer, relaxed and alert, seen from slightly above (the game's top-down view)."+STY,300,520],
           ["vf_guard0101_s","Watchman Corr, side",WHO+"He is seen from his LEFT side, facing and walking to the RIGHT in mid-stride, so the lantern in his left hand is nearest to us and the spear in his right hand is on the far side, upright."+STY,300,520],
           ["vf_guard0101_b","Watchman Corr, back",WHO+"He is seen from behind, walking away from the viewer, the spear upright on the right of the picture and the lantern hanging on the left, its glow lighting his cloak a little."+STY,300,520]]}
]); })();
