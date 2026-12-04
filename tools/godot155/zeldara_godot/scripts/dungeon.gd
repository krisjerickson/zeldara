## A dungeon floor by torchlight (Godot): the game's own render of the floor, with a normal map guessed from it; the room dark; you carry a
## torch whose light the walls block (real cast shadows from every wall tile); the floor's own glows are lights; dust drifts in the light.
extends Node2D
const ZU = preload("res://scripts/util.gd")
var D
var hero: AnimatedSprite2D
var torch: PointLight2D
var path := PackedVector2Array()
var pi := 0
var t := 0.0
var flick := []

func _ready():
	D = ZU.json("dungeon.json")
	add_child(ZU.lit_sprite("dungeon.png", "dungeon_n.png"))
	var cm := CanvasModulate.new(); cm.color = Color(0.3, 0.32, 0.42); add_child(cm)
	var T: float = D["tile"]; var ox: float = D["ox"]; var oy: float = D["oy"]
	# the walls, merged into runs along each row, block the light
	var walls := {}
	for w in D["walls"]: walls[Vector2i(int(w[0]), int(w[1]))] = true
	var rows := {}
	for k in walls: rows[k.y] = (rows.get(k.y, []) as Array) + [k.x]
	for r in rows:
		var xs: Array = rows[r]; xs.sort(); var s0: int = xs[0]; var prev: int = xs[0]
		for i in range(1, xs.size() + 1):
			if i == xs.size() or xs[i] != prev + 1:
				add_child(ZU.occluder(ZU.rect_poly(s0 * T + ox, r * T + oy, (prev - s0 + 1) * T, T)))
				if i < xs.size(): s0 = xs[i]
			if i < xs.size(): prev = xs[i]
	# the floor's own lights
	for L in D["lights"]:
		var c := Color.hex((int(L[3]) << 8) | 0xff)
		var l := ZU.light(Vector2(L[0], L[1]), max(90.0, float(L[2]) * 1.4), c, 0.75, false, 40.0); add_child(l); flick.append([l, 0.75, randf() * 6.0])
	# a walk through the room: from the way in, to the farthest open floor and back round
	var vw: Vector2 = Vector2(D["view"][2], D["view"][3])
	var g := AStarGrid2D.new(); var c0 := Vector2i(int(floor(-ox / T)), int(floor(-oy / T)))
	g.region = Rect2i(c0.x - 1, c0.y - 1, int(vw.x / T) + 3, int(vw.y / T) + 3); g.cell_size = Vector2(T, T); g.diagonal_mode = AStarGrid2D.DIAGONAL_MODE_ONLY_IF_NO_OBSTACLES; g.update()
	for k in walls: if g.region.has_point(k): g.set_point_solid(k, true)
	var e: Vector2 = Vector2(D["entry"][0], D["entry"][1]); var ec := Vector2i(int((e.x - ox) / T), int((e.y - oy) / T))
	var goals := []
	for y in range(g.region.position.y + 2, g.region.end.y - 2):
		for x in range(g.region.position.x + 2, g.region.end.x - 2):
			var p := Vector2i(x, y)
			if not g.is_point_solid(p) and (p - ec).length() > 7: goals.append(p)
	goals.sort_custom(func(a, b): return (a - ec).length() > (b - ec).length())
	var pts := [ec] + ([goals[0], goals[min(goals.size() - 1, goals.size() / 3)], ec] if goals.size() > 0 else [])
	for i in range(pts.size() - 1):
		for q in g.get_id_path(pts[i], pts[i + 1]): path.append(Vector2(q.x * T + ox + T / 2, q.y * T + oy + T / 2))
	hero = ZU.hero("hero_m"); hero.position = e; hero.scale = Vector2(0.8, 0.8); add_child(hero)
	torch = ZU.light(e, 460.0, Color(1.0, 0.82, 0.55), 1.5, true, 70.0); add_child(torch)
	var dust := CPUParticles2D.new(); dust.amount = 30; dust.lifetime = 4.0; dust.preprocess = 4.0; dust.emission_shape = CPUParticles2D.EMISSION_SHAPE_SPHERE; dust.emission_sphere_radius = 110
	dust.gravity = Vector2(0, -3); dust.initial_velocity_min = 2; dust.initial_velocity_max = 8; dust.direction = Vector2(1, 0); dust.spread = 180; dust.scale_amount_min = 0.04; dust.scale_amount_max = 0.09
	dust.color_ramp = ZU.ramp([Color(1, 0.9, 0.7, 0), Color(1, 0.9, 0.7, 0.55), Color(1, 0.9, 0.7, 0)]); dust.texture = ZU.dot_tex(32); dust.local_coords = false; torch.add_child(dust)
	var cam := Camera2D.new(); cam.position = vw / 2; add_child(cam); cam.make_current()

func _process(dt):
	t += dt
	if pi < path.size():
		var target: Vector2 = path[pi]; var d: Vector2 = target - hero.position; var st: float = 70.0 * dt
		if d.length() <= st: hero.position = target; pi += 1
		else:
			hero.position += d.normalized() * st
			var an := "walk_s" if abs(d.x) > abs(d.y) else ("walk_b" if d.y < 0 else "walk_f")
			if hero.animation != an: hero.play(an)
			hero.flip_h = an == "walk_s" and d.x < 0
	elif hero.animation.begins_with("walk"): hero.play("idle_f")
	torch.position = hero.position + Vector2(10, -34)
	torch.energy = 1.5 * (0.93 + 0.05 * sin(t * 7.1) + 0.03 * sin(t * 17.3))
	for f in flick: f[0].energy = f[1] * (0.85 + 0.15 * sin(t * 2.2 + f[2]))
