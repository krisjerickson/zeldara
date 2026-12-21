## Helpers shared by the four scenes: pictures loaded straight from art/ (no import step needed), light textures, strips → frames.

extends RefCounted

static var _cache := {}

static func tex(name: String) -> Texture2D:
	if _cache.has(name): return _cache[name]
	var img := Image.load_from_file(ProjectSettings.globalize_path("res://art/" + name))
	var t := ImageTexture.create_from_image(img)
	_cache[name] = t
	return t

static func json(name: String):
	var f := FileAccess.open("res://art/" + name, FileAccess.READ)
	return JSON.parse_string(f.get_as_text())

## a soft round light: bright middle, fading to nothing at the rim
static func light_tex(size := 256, hard := 0.0) -> Texture2D:
	var g := Gradient.new()
	g.set_color(0, Color(1, 1, 1, 1)); g.set_color(1, Color(1, 1, 1, 0))
	if hard > 0.0: g.add_point(hard, Color(1, 1, 1, 0.85))
	var t := GradientTexture2D.new()
	t.gradient = g; t.width = size; t.height = size
	t.fill = GradientTexture2D.FILL_RADIAL; t.fill_from = Vector2(0.5, 0.5); t.fill_to = Vector2(1.0, 0.5)
	return t

static func dot_tex(size := 32) -> Texture2D:
	return light_tex(size, 0.25)

## a painting with a normal map guessed from its own light and dark, so lights rake across its relief
static func lit_sprite(diffuse: String, normal: String, strength := 0.0) -> Sprite2D:
	var ct := CanvasTexture.new()
	ct.diffuse_texture = tex(diffuse)
	ct.normal_texture = tex(normal)
	ct.specular_color = Color(1, 1, 1, 1); ct.specular_shininess = 0.6
	var s := Sprite2D.new()
	s.texture = ct; s.centered = false
	return s

static func light(pos: Vector2, radius: float, col: Color, energy := 1.0, shadows := false, height := 40.0) -> PointLight2D:
	var l := PointLight2D.new()
	l.texture = light_tex(256)
	l.texture_scale = radius / 128.0
	l.position = pos; l.color = col; l.energy = energy; l.height = height
	if shadows:
		l.shadow_enabled = true
		l.shadow_filter = Light2D.SHADOW_FILTER_PCF5
		l.shadow_filter_smooth = 3.0
		l.shadow_color = Color(0, 0, 0, 0.78)
	return l

static func occluder(points: PackedVector2Array) -> LightOccluder2D:
	var o := LightOccluder2D.new()
	var p := OccluderPolygon2D.new()
	p.polygon = points
	p.cull_mode = OccluderPolygon2D.CULL_DISABLED
	o.occluder = p
	return o

static func rect_poly(x: float, y: float, w: float, h: float) -> PackedVector2Array:
	return PackedVector2Array([Vector2(x, y), Vector2(x + w, y), Vector2(x + w, y + h), Vector2(x, y + h)])

## a strip of n equal frames → SpriteFrames
static func frames_from(strips: Dictionary, fps := 8.0) -> SpriteFrames:
	var sf := SpriteFrames.new()
	sf.remove_animation("default")
	for anim in strips:
		var info = strips[anim]
		var t := tex(info[0]); var n: int = info[1]
		var cw := t.get_width() / n
		sf.add_animation(anim); sf.set_animation_speed(anim, info[2] if info.size() > 2 else fps); sf.set_animation_loop(anim, true)
		for i in n:
			var a := AtlasTexture.new(); a.atlas = t; a.region = Rect2(i * cw, 0, cw, t.get_height())
			sf.add_frame(anim, a)
	return sf

static func hero(who := "hero_m") -> AnimatedSprite2D:
	var d := {}
	for dir in ["f", "b", "s"]:
		d["walk_" + dir] = [who + "_walk_" + dir + ".png", 6, 10.0]
		d["idle_" + dir] = [who + "_idle_" + dir + ".png", 2, 2.0]
	var s := AnimatedSprite2D.new()
	s.sprite_frames = frames_from(d)
	s.offset = Vector2(0, -50)
	s.play("idle_f")
	return s

static func ramp(cols: Array) -> Gradient:
	var g := Gradient.new()
	var offs := PackedFloat32Array(); var cs := PackedColorArray()
	for i in cols.size():
		offs.append(float(i) / max(1, cols.size() - 1)); cs.append(cols[i])
	g.offsets = offs; g.colors = cs
	return g

static func add_mat() -> CanvasItemMaterial:
	var m := CanvasItemMaterial.new()
	m.blend_mode = CanvasItemMaterial.BLEND_MODE_ADD
	m.light_mode = CanvasItemMaterial.LIGHT_MODE_UNSHADED
	return m
