## The title (Godot): the picked painting, with the lake rippling, the aurora swaying, the falls and lava running (shaders over the painting's
## own pixels, masked to where each is); the runes breathing at their own pace; the windmill turning; the volcano bursting with embers that arc
## and fall; the hare, the fox and the owl from their painted frames; the birds crossing; a fish leaping; fireflies over the meadows.
extends Node2D
const ZU = preload("res://scripts/util.gd")
const BOX := {"hare": [210, 815, 70, 70], "fox": [1150, 830, 80, 62], "owl": [1428, 768, 68, 74]}
var P: Node2D
var t := 0.0
var sails: Sprite2D
var runes: Sprite2D
var volcano: CPUParticles2D
var beasts := {}
var BJ
var birds: AnimatedSprite2D
var fish: AnimatedSprite2D

func _shader(path: String, mask: String, params := {}) -> Sprite2D:
	var s := Sprite2D.new(); s.texture = ZU.tex("title.webp"); s.centered = false
	var m := ShaderMaterial.new(); m.shader = load(path); m.set_shader_parameter("mask", ZU.tex(mask))
	for k in params: m.set_shader_parameter(k, params[k])
	s.material = m
	return s

func _ready():
	var vw := Vector2(1280, 720); var s: float = max(vw.x / 1536.0, vw.y / 1024.0)
	P = Node2D.new(); P.scale = Vector2(s, s); P.position = Vector2((vw.x - 1536 * s) / 2, (vw.y - 1024 * s) * 0.25); add_child(P)
	var base := Sprite2D.new(); base.texture = ZU.tex("title.webp"); base.centered = false; P.add_child(base)
	P.add_child(_shader("res://shaders/water.gdshader", "title_water.png"))
	P.add_child(_shader("res://shaders/aurora.gdshader", "title_aurora.png"))
	P.add_child(_shader("res://shaders/flow.gdshader", "title_falls.png", {"speed": 0.35, "tint": Vector3(0.85, 0.95, 1.0), "gain": 0.5}))
	P.add_child(_shader("res://shaders/flow.gdshader", "title_lava.png", {"speed": 0.12, "tint": Vector3(1.0, 0.65, 0.2), "gain": 0.45}))
	# the windmill
	var M = ZU.json("mill.json")
	var mb := Sprite2D.new(); mb.texture = ZU.tex("mill_bg.webp"); mb.centered = false; mb.position = Vector2(M["x"], M["y"]); P.add_child(mb)
	sails = Sprite2D.new(); sails.texture = ZU.tex("mill_sails.webp"); sails.centered = false; sails.position = Vector2(M["hx"], M["hy"]); sails.offset = Vector2(M["x"] - M["hx"], M["y"] - M["hy"]); P.add_child(sails)
	# the runes
	var GJ = ZU.json("glow.json")
	runes = Sprite2D.new(); runes.texture = ZU.tex("runes.webp"); runes.centered = false; runes.position = Vector2(GJ["runes"][0], GJ["runes"][1]); runes.material = ZU.add_mat(); P.add_child(runes)
	# the volcano
	volcano = CPUParticles2D.new(); volcano.position = Vector2(GJ["mouth"][0], GJ["mouth"][1]); volcano.amount = 36; volcano.lifetime = 2.2; volcano.one_shot = true; volcano.explosiveness = 0.85; volcano.emitting = false
	volcano.direction = Vector2(0, -1); volcano.spread = 38; volcano.initial_velocity_min = 55; volcano.initial_velocity_max = 150; volcano.gravity = Vector2(0, 95); volcano.scale_amount_min = 0.08; volcano.scale_amount_max = 0.18
	volcano.color_ramp = ZU.ramp([Color(1, 0.95, 0.65, 1), Color(1, 0.6, 0.2, 0.9), Color(0.85, 0.25, 0.08, 0)]); volcano.texture = ZU.dot_tex(32); volcano.material = ZU.add_mat(); P.add_child(volcano)
	# the animals: the patch of the painting without them, then each from its painted frames
	BJ = ZU.json("beasts.json")
	var nb := ZU.tex("title_noanimals.webp")
	for k in BOX:
		var b = BOX[k]; var pad := 14.0
		var patch := Sprite2D.new(); var at := AtlasTexture.new(); at.atlas = nb; at.region = Rect2(b[0] - pad, b[1] - pad, b[2] + pad * 2, b[3] + pad * 2); patch.texture = at; patch.centered = false; patch.position = Vector2(b[0] - pad, b[1] - pad)
		var pm := ShaderMaterial.new(); var sh := Shader.new(); sh.code = "shader_type canvas_item; void fragment(){ vec4 c=texture(TEXTURE,UV); float d=length(UV-vec2(0.5)); COLOR=vec4(c.rgb, c.a*(1.0-smoothstep(0.3,0.5,d))); }"; pm.shader = sh; patch.material = pm; P.add_child(patch)
		var J = BJ[k]; var sp := AnimatedSprite2D.new(); sp.sprite_frames = ZU.frames_from({"a": [k + "_a.webp", 8, 8.0], "b": [k + "_b.webp", 8, 8.0]})
		var kk: float = float(b[3]) / (float(J["foot"]) - float(J["top"]))
		sp.centered = false; sp.scale = Vector2(kk, kk); sp.position = Vector2(b[0] + b[2] / 2.0 - float(J["fx"]) * kk, b[1] + b[3] - float(J["foot"]) * kk)
		var rest: String = J["rest"]; sp.animation = rest.substr(0, 1); sp.frame = int(rest.substr(1)) - 1; sp.stop()
		P.add_child(sp); beasts[k] = [sp, rest, {"hare": [8.0, 1.5], "fox": [12.0, 4.5], "owl": [12.0, 10.0]}[k]]
	# the birds and a fish
	var BB = BJ["birds"]
	birds = AnimatedSprite2D.new(); birds.sprite_frames = ZU.frames_from({"fly": ["birds.webp", 12, 10.0]}); birds.scale = Vector2(70.0 / BB["ch"], 70.0 / BB["ch"]); birds.play("fly"); birds.visible = false; P.add_child(birds)
	var fd := {"leap": []}
	fish = AnimatedSprite2D.new(); var sf := SpriteFrames.new(); sf.add_animation("leap"); sf.set_animation_loop("leap", false); sf.set_animation_speed("leap", 8.0)
	for i in range(1, 7): sf.add_frame("leap", ZU.tex("fish_%d.png" % i))
	fish.sprite_frames = sf; fish.scale = Vector2(0.4, 0.4); fish.visible = false; P.add_child(fish)
	var ff := CPUParticles2D.new(); ff.amount = 40; ff.lifetime = 5.0; ff.preprocess = 5.0; ff.position = Vector2(1180, 700); ff.emission_shape = CPUParticles2D.EMISSION_SHAPE_RECTANGLE; ff.emission_rect_extents = Vector2(320, 220)
	ff.gravity = Vector2.ZERO; ff.initial_velocity_min = 3; ff.initial_velocity_max = 10; ff.spread = 180; ff.scale_amount_min = 0.05; ff.scale_amount_max = 0.1
	ff.color_ramp = ZU.ramp([Color(0.8, 1, 0.5, 0), Color(0.85, 1, 0.55, 0.9), Color(0.8, 1, 0.5, 0)]); ff.texture = ZU.dot_tex(32); ff.material = ZU.add_mat(); P.add_child(ff)

func _process(dt):
	t += dt
	sails.rotation = -fmod(t, 12.0) / 12.0 * TAU
	runes.modulate.a = 0.15 + 0.09 * sin(t * TAU / 6.0) + 0.03 * sin(t * TAU / 2.0)
	if fmod(t, 8.0) < dt: volcano.restart(); volcano.emitting = true
	for k in beasts:
		var sp: AnimatedSprite2D = beasts[k][0]; var rest: String = beasts[k][1]; var per: float = beasts[k][2][0]; var ph: float = beasts[k][2][1]
		var u := fmod(t + ph, per); var mv := "b" if int((t + ph) / per) % 2 == 1 else "a"
		if u < 2.0:
			var start := 1 if ((k == "owl" and mv == "a") or (k != "owl" and mv == "b")) else 8
			var q: float = (u if u < 1.0 else 2.0 - u) * 7.999; var i: int = int(q)
			sp.animation = mv; sp.frame = (start - 1 + i) if start == 1 else (start - 1 - i)
		else:
			sp.animation = rest.substr(0, 1); sp.frame = int(rest.substr(1)) - 1
	var bt := fmod(t + 14.0, 24.0)
	birds.visible = bt < 11.0
	if birds.visible: birds.position = Vector2(-260 + bt / 11.0 * 2056.0, 120 + sin(bt * 0.9) * 14)
	var ft := fmod(t + 5.0, 12.0)
	if ft < dt:
		var spots := [Vector2(640, 640), Vector2(980, 330), Vector2(470, 430), Vector2(1080, 560)]
		fish.position = spots[int((t + 5.0) / 12.0) % 4]; fish.visible = true; fish.frame = 0; fish.play("leap")
	if ft > 0.8: fish.visible = false
