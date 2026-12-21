## The four comparison scenes. Keys 1–4 switch; started with `-- scene=feast|dungeon|village|title` it opens that one (for recording).
extends Node2D

const SCENES := {"feast": "res://scripts/feast.gd", "dungeon": "res://scripts/dungeon.gd", "village": "res://scripts/village.gd", "title": "res://scripts/title.gd"}
const ORDER := ["feast", "dungeon", "village", "title"]
var cur: Node = null
var label: Label

func _ready():
	var want := "feast"
	for a in OS.get_cmdline_user_args():
		if a.begins_with("scene="): want = a.substr(6)
	var layer := CanvasLayer.new(); layer.layer = 10; add_child(layer)
	label = Label.new(); label.position = Vector2(12, 8); label.add_theme_color_override("font_color", Color(1, 0.92, 0.6)); label.add_theme_color_override("font_outline_color", Color.BLACK); label.add_theme_constant_override("outline_size", 4)
	layer.add_child(label)
	label.visible = not OS.get_cmdline_user_args().has("nolabel")
	show_scene(want)

func show_scene(n: String):
	if cur: cur.queue_free()
	cur = Node2D.new(); cur.set_script(load(SCENES[n])); add_child(cur)
	label.text = "Godot 4.7 · " + n + "   (1 feast hall · 2 dungeon · 3 village at dusk · 4 title)"

func _unhandled_input(e):
	if e is InputEventKey and e.pressed:
		var i: int = e.keycode - KEY_1
		if i >= 0 and i < ORDER.size(): show_scene(ORDER[i])
