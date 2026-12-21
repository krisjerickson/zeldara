## The feast hall, lit by its own fires (Godot): the painting with a normal map guessed from its light and dark; a real light in every
## brazier and along the hearth, flickering; the pillars cast shadows from the braziers; the flames and embers are particles (fire C's look:
## a flame rising from a glowing bowl); the hero and the twin walk up the hall and cast shadows too.
extends Node2D
const ZU = preload("res://scripts/util.gd")

const B := [[607,63,26,42],[900,57,27,48],[250,183,30,44],[1260,183,32,44],[557,270,23,37],[950,270,28,38],[515,518,32,40],[987,520,30,38],[110,690,33,45],[1387,687,40,45],[484,692,44,62],[1007,690,43,63],[273,860,50,60],[1213,867,50,60]]
const HEARTH := [690, 242, 140, 398]
## the pillars' feet (painting px): what throws the braziers' shadows across the floor
const PILLARS := [[505,330,52,30],[985,335,52,30],[452,600,58,30],[1025,600,58,30],[372,925,82,40],[1095,925,82,40],[255,150,60,30],[1225,150,60,30]]
var lights := []
var heroes := []
var t := 0.0
var cam: Camera2D

func _ready():
	add_child(ZU.lit_sprite("feast.webp", "feast_n.png"))
	var cm := CanvasModulate.new(); cm.color = Color(0.46, 0.42, 0.44); add_child(cm)
	for p in PILLARS: add_child(ZU.occluder(ZU.rect_poly(p[0], p[1], p[2], p[3])))
	var fx := CanvasLayer.new(); fx.follow_viewport_enabled = true; fx.layer = 1; add_child(fx)      # the fire itself is not darkened
	for i in B.size():
		var b = B[i]; var cx: float = b[0] + b[2] / 2.0; var foot: float = b[1] + b[3]
		var l := ZU.light(Vector2(cx, foot - b[3] * 0.45), 170.0 + b[2] * 2.5, Color(1.0, 0.66, 0.36), 0.62, i >= 2 and i <= 11, 60.0)
		add_child(l); lights.append([l, 0.62, i * 1.7])
		fx.add_child(_flame(Vector2(cx, foot - 4), b[2], b[3]))
	for k in 3:
		var l2 := ZU.light(Vector2(HEARTH[0] + HEARTH[2] / 2.0, HEARTH[1] + HEARTH[3] * (0.2 + k * 0.3)), 230.0, Color(1.0, 0.55, 0.25), 0.5, false, 30.0)
		add_child(l2); lights.append([l2, 0.5, k * 2.3])
	fx.add_child(_embers())
	# the orbs float over the floor, glowing
	var orbs := Sprite2D.new(); orbs.texture = ZU.tex("orbs.png"); orbs.position = Vector2(768, 470); orbs.scale = Vector2(0.62, 0.62); orbs.material = CanvasItemMaterial.new(); orbs.material.light_mode = CanvasItemMaterial.LIGHT_MODE_UNSHADED
	fx.add_child(orbs); set_meta("orbs", orbs)
	var ol := ZU.light(Vector2(768, 470), 330.0, Color(1.0, 0.9, 0.65), 0.45, false, 80.0); add_child(ol)
	# the two of you walk up the hall
	for w in [["hero_m", -26.0], ["hero_f", 26.0]]:
		var h := ZU.hero(w[0]); h.position = Vector2(768 + w[1], 1010); h.scale = Vector2(0.85, 0.85); add_child(h)
		var o := ZU.occluder(PackedVector2Array([Vector2(-14, -6), Vector2(14, -6), Vector2(14, 0), Vector2(-14, 0)])); h.add_child(o)
		heroes.append(h)
	cam = Camera2D.new(); cam.position = Vector2(768, 600); cam.zoom = Vector2(0.84, 0.84); add_child(cam); cam.make_current()

func _flame(pos: Vector2, w: float, h: float) -> Node2D:
	var n := Node2D.new(); n.position = pos
	var cup := Sprite2D.new(); cup.texture = ZU.light_tex(64); cup.scale = Vector2(w * 1.1 / 64.0, w * 0.45 / 64.0); cup.modulate = Color(1, 0.6, 0.25, 0.6); cup.material = ZU.add_mat(); n.add_child(cup)
	var p := CPUParticles2D.new(); p.amount = 22; p.lifetime = 0.62; p.preprocess = 1.0
	p.emission_shape = CPUParticles2D.EMISSION_SHAPE_RECTANGLE; p.emission_rect_extents = Vector2(w * 0.32, 2)
	p.direction = Vector2(0, -1); p.spread = 8; p.gravity = Vector2(0, -h * 1.6); p.initial_velocity_min = h * 0.9; p.initial_velocity_max = h * 1.7
	p.scale_amount_min = w / 26.0 * 0.75; p.scale_amount_max = w / 26.0 * 1.25
	var sc := Curve.new(); sc.add_point(Vector2(0, 0.7)); sc.add_point(Vector2(0.3, 1.0)); sc.add_point(Vector2(1, 0.0)); p.scale_amount_curve = sc
	p.color_ramp = ZU.ramp([Color(1, 0.92, 0.65, 0.5), Color(1, 0.66, 0.25, 0.42), Color(1, 0.35, 0.08, 0.22), Color(0.6, 0.1, 0.05, 0.0)])
	p.texture = ZU.dot_tex(32); p.material = ZU.add_mat()
	n.add_child(p)
	return n

func _embers() -> CPUParticles2D:
	var p := CPUParticles2D.new(); p.amount = 40; p.lifetime = 1.8; p.preprocess = 2.0; p.position = Vector2(760, 420)
	p.emission_shape = CPUParticles2D.EMISSION_SHAPE_RECTANGLE; p.emission_rect_extents = Vector2(12, 125)
	p.direction = Vector2(0, -1); p.spread = 20; p.gravity = Vector2(0, -12); p.initial_velocity_min = 10; p.initial_velocity_max = 28
	p.scale_amount_min = 0.06; p.scale_amount_max = 0.14
	p.color_ramp = ZU.ramp([Color(1, 0.9, 0.5, 1), Color(1, 0.5, 0.15, 0.8), Color(0.8, 0.2, 0.05, 0)])
	p.texture = ZU.dot_tex(32); p.material = ZU.add_mat()
	return p

func _process(dt):
	t += dt
	for L in lights:
		L[0].energy = L[1] * (0.86 + 0.1 * sin(t * 5.3 + L[2]) + 0.05 * sin(t * 13.1 + L[2] * 2.0))
	var o: Sprite2D = get_meta("orbs"); o.position.y = 470 + sin(t * TAU / 4.0) * 3.0
	# walk up the hall for 5 s, then stand and look at the orbs
	for i in heroes.size():
		var h: AnimatedSprite2D = heroes[i]
		if t < 5.5:
			h.position.y = 1010 - t * 62.0; if h.animation != "walk_b": h.play("walk_b")
		elif h.animation != "idle_b": h.play("idle_b")
	cam.position.y = lerp(600.0, 530.0, clamp(t / 8.0, 0.0, 1.0))
