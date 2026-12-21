## The village at dusk (Godot): the game's own render of the village, darkened to dusk; every lantern and window glow of the game is a real
## light, flickering; the low moon throws the buildings' shadows long across the grass; the runestone ring glows; fireflies; the two of
## you walk from the green to the Hall of Deeds.
extends Node2D
const ZU = preload("res://scripts/util.gd")
var V
var t := 0.0
var flick := []
var walkers := []
var goal := Vector2.ZERO

func _ready():
	V = ZU.json("village.json")
	add_child(ZU.lit_sprite("village.png", "village_n.png"))
	var cm := CanvasModulate.new(); cm.color = Color(0.3, 0.33, 0.52); add_child(cm)
	var moon := DirectionalLight2D.new(); moon.color = Color(0.55, 0.62, 0.95); moon.energy = 0.35; moon.height = 0.35; moon.rotation_degrees = 35
	moon.shadow_enabled = true; moon.shadow_filter = Light2D.SHADOW_FILTER_PCF5; moon.shadow_filter_smooth = 4.0; moon.shadow_color = Color(0, 0, 0.05, 0.55); moon.max_distance = 3000; add_child(moon)
	for b in V["buildings"]:
		add_child(ZU.occluder(ZU.rect_poly(b[1] + 6, b[2] + b[4] * 0.35, b[3] - 12, b[4] * 0.6)))
		if b[0] == "hall": goal = Vector2(b[1] + floor(b[3] / 64.0) * 32.0 + 16, b[2] + b[4] + 18)
	for L in V["lights"]:
		var c := Color.hex((int(L[3]) << 8) | 0xff)
		var warm: bool = c.r > c.b
		var l := ZU.light(Vector2(L[0], L[1]), max(70.0, float(L[2]) * (1.6 if warm else 1.2)), c if not warm else Color(1.0, 0.72, 0.4), 1.0 if warm else 0.7, false, 50.0)
		add_child(l); flick.append([l, l.energy, randf() * 6.0, warm])
	var ff := CPUParticles2D.new(); ff.amount = 60; ff.lifetime = 5.0; ff.preprocess = 5.0; ff.position = Vector2(640, 360); ff.emission_shape = CPUParticles2D.EMISSION_SHAPE_RECTANGLE; ff.emission_rect_extents = Vector2(640, 360)
	ff.gravity = Vector2.ZERO; ff.initial_velocity_min = 4; ff.initial_velocity_max = 14; ff.spread = 180; ff.scale_amount_min = 0.05; ff.scale_amount_max = 0.1
	ff.color_ramp = ZU.ramp([Color(0.8, 1, 0.5, 0), Color(0.85, 1, 0.55, 0.95), Color(0.8, 1, 0.5, 0)]); ff.texture = ZU.dot_tex(32); ff.material = ZU.add_mat(); add_child(ff)
	var start := Vector2(V["view"][2] * 0.86, V["view"][3] * 0.56)
	for w in [["hero_m", Vector2(0, 0)], ["hero_f", Vector2(30, 10)]]:
		var h := ZU.hero(w[0]); h.position = start + w[1]; h.scale = Vector2(0.8, 0.8); add_child(h); walkers.append([h, w[1]])
	var cam := Camera2D.new(); cam.position = Vector2(V["view"][2], V["view"][3]) / 2; add_child(cam); cam.make_current()

func _process(dt):
	t += dt
	for f in flick: f[0].energy = f[1] * ((0.88 + 0.08 * sin(t * 6.1 + f[2]) + 0.04 * sin(t * 15.7 + f[2])) if f[3] else (0.8 + 0.2 * sin(t * 1.6 + f[2])))
	for w in walkers:
		var h: AnimatedSprite2D = w[0]; var target: Vector2 = goal + w[1]
		var d: Vector2 = target - h.position; var st: float = 60.0 * dt
		if d.length() > st:
			h.position += d.normalized() * st
			var an := "walk_s" if abs(d.x) > abs(d.y) else ("walk_b" if d.y < 0 else "walk_f")
			if h.animation != an: h.play(an)
			h.flip_h = an == "walk_s" and d.x < 0
		elif not h.animation.begins_with("idle"): h.play("idle_b")
