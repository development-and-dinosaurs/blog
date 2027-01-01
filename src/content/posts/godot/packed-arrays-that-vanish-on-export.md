---
title: "Godot Exports That Lose Your Arrays"
date: 2027-01-13
draft: true
description: "Your exported array has values in the editor, and it's empty in the exported game. If it's a packed array with a default of [], that's probably why. Here's how to fix it, and a script to catch it."
image: images/posts/packed-arrays-banner.png
imageAltAttribute: The same baby dinosaur twice. In the editor she has a heart over her head. In the game she has nothing.
tags:
   - blogumentation
   - godot
   - game development
---

Your exported array has values in the editor, and it's empty in the exported game. If it's a packed array with a default of `[]`, that's probably why. Here's how to fix it, and a script to catch it.

There's a longer and sillier version of this [on the game's devlog](https://rexremix.games/devlog/it-worked-everywhere-except-the-game), with a baby dinosaur in it.

## Show Me The Code

```gdscript
# Loses its values when you export
@export var pops: PackedStringArray = []

# All of these are fine
@export var pops: PackedStringArray
@export var pops: PackedStringArray = PackedStringArray()
@export var pops: Array[String] = []
```

It's the same for `PackedInt32Array`, and I've had it happen with `PackedFloat32Array` too. This is on Godot 4.7.2.

## Reproducing It

You need one script, one scene, and an export. Here's the script:

```gdscript
class_name Thing extends Node
@export var no_default: PackedStringArray
@export var empty_literal: PackedStringArray = []
@export var ctor: PackedStringArray = PackedStringArray()
@export var ints_literal: PackedInt32Array = []
@export var typed: Array[String] = []
```

Give them all some values in a scene, print them in `_ready()`, and run it from the project:

```
no_default    = ["a", "b", "c"]
empty_literal = ["a", "b", "c"]
ctor          = ["a", "b", "c"]
ints_literal  = [4, 3, 5]
typed         = ["a", "b", "c"]
```

Now export it and run the export:

```
no_default    = ["a", "b", "c"]
empty_literal = []
ctor          = ["a", "b", "c"]
ints_literal  = []
typed         = ["a", "b", "c"]
```

No warnings, no errors, just gone.

## Why

I can tell you some of it. If you ask the script what type its defaults are, you get this:

```gdscript
var script: Script = load("res://thing.gd")
type_string(typeof(script.get_property_default_value("no_default")))     # PackedStringArray
type_string(typeof(script.get_property_default_value("empty_literal")))  # Array
```

So the property's a `PackedStringArray`, but its default has been stored as a plain old `Array`. While the game's running, Godot converts between the two and you'd never know.

When you export, Godot converts your text scenes into binary ones. If I turn that off, with `editor/export/convert_text_resources_to_binary` in the project settings, the values all survive. So it's something in that step that doesn't like the mismatch. I haven't gone as far as finding the line in the engine. There's [an open issue](https://github.com/godotengine/godot/issues/92690) where the same sort of declaration loses its values whenever you edit the script, and I'd be surprised if they weren't related.

I wouldn't turn the conversion off to fix this, by the way. It's there because binary scenes load faster. Just fix the declaration.

## The Other One

While we're here, there's a second way to lose things on export.

If you instance a scene, and then change something on one of the nodes _inside_ it from the scene outside, that change needs the instance to be marked as editable. The editor does this for you when you tick "Editable Children". But if you've written or generated the `.tscn` by hand, or changed it with a script, it's easy to end up with the override and not the marker:

```
[node name="Room" parent="." instance=ExtResource("2")]
[node name="Door" parent="Room" index="0"]
destination = NodePath("../../Outside")

[editable path="Room"]
```

Leave off that last line and it still works perfectly in the project, and the override isn't there in the export. I've shipped three doors that went nowhere because of this one.

## Catching It

Neither of these shows up in a test that runs the project, because the project's fine. You have to look in the export.

You can do that from a Godot script. Read every scene in the project and count what's in each array, load the exported pack over the top with `load_resource_pack()`, then read them all again:

```gdscript
extends SceneTree
## godot --headless --script res://tools/check_export.gd -- --pck=build/game.pck

func _initialize() -> void:
	var pck := ""
	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("--pck="):
			pck = arg.trim_prefix("--pck=")

	var scenes: Array[String] = []
	_find_scenes("res://scenes", scenes)

	var before := {}
	for path in scenes:
		_count_arrays(path, before)

	if not ProjectSettings.load_resource_pack(pck):
		printerr("Couldn't load ", pck)
		quit(2)
		return

	var after := {}
	for path in scenes:
		_count_arrays(path, after)

	var lost := 0
	for key: String in before:
		if before[key] > 0 and after.get(key, 0) != before[key]:
			print("LOST ", key, ": ", before[key], " -> ", after.get(key, 0))
			lost += 1
	quit(1 if lost > 0 else 0)


func _find_scenes(dir: String, into: Array[String]) -> void:
	for file in DirAccess.get_files_at(dir):
		if file.ends_with(".tscn"):
			into.append(dir.path_join(file))
	for sub in DirAccess.get_directories_at(dir):
		_find_scenes(dir.path_join(sub), into)


func _count_arrays(path: String, into: Dictionary) -> void:
	var scene := ResourceLoader.load(path, "", ResourceLoader.CACHE_MODE_IGNORE) as PackedScene
	if not scene:
		return
	var state := scene.get_state()
	for node in state.get_node_count():
		for i in state.get_node_property_count(node):
			var value: Variant = state.get_node_property_value(node, i)
			if typeof(value) >= TYPE_ARRAY:
				var key := "%s | %s | %s" % [path, state.get_node_path(node), state.get_node_property_name(node, i)]
				into[key] = value.size()
```

`SceneState` lets you read what's saved in a scene without having to instance it, so this is pretty quick, even with a lot of scenes.

It's a simplified version of the one I use, and it's a bit jumpy. An export can store a value in a different place and still be completely fine, so if you get false alarms, instance the scene from the pack and check the actual node before you panic. Mine does that for anything that looks suspicious.

I run it on every build now, and the first time I did, it found a bug that I didn't know I had. Highly recommended. Slightly upsetting.

Until next time!
