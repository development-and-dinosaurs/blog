---
title: "Godot Keeps a Copy of Your Emoji Font for Every Size"
date: 2027-01-06
draft: true
description: "If you're using a bitmap emoji font in Godot, you might be storing the same pictures over and over again. I was, and it came to 3.5GB. Here's the two line fix, and how to get even more out of it."
image: images/posts/godot-font-cache-banner.png
imageAltAttribute: A huge meteor emoji labelled 3.5GB, an arrow, and a tiny meteor emoji labelled 80MB. It is the same meteor.
tags:
   - blogumentation
   - godot
   - game development
---

If you're using a bitmap emoji font in Godot, you might be storing the same pictures over and over again. I was, and it came to 3.5GB. Here's the two line fix, and how to get even more out of it.

This is the "just show me the code" version. If you'd like the one where I blame a volcano, that's [over on the game's devlog](https://rexremix.games/devlog/my-emoji-were-using-3-5gb-of-ram).

## Show Me The Code

```gdscript
font.fixed_size = 252  # the size of the pictures in your font
font.fixed_size_scale_mode = TextServer.FIXED_SIZE_SCALE_ENABLED
```

Do that to your emoji `FontFile` before anything draws with it. I do it in an autoload.

## What's Going On

There are a few ways to put colour emoji in a font. One of them is a bitmap strike, where every emoji's just a picture at one fixed size. Mine's an `sbix` font, and every picture in it is 252 pixels.

When you ask Godot for a 24px emoji from a font like that, it doesn't make a 24px picture. It keeps the full sized one, and scales it down when it draws. Which is fine! That's what I want.

But the cache is keyed on the size you _asked_ for. So 24px, 32px and 48px are three separate entries in the cache, and each of them has its own full size copy of the same picture. If your UI is being scaled because the window's smaller than your base resolution, then the scaled sizes get their own copies as well.

Those sizes got one 512px page per emoji too, so most of that memory was empty space. For my 320 emoji it was about 320MB per size. I was using eight sizes. On a Steam Deck sized window, it came to 3.5GB.

Setting `fixed_size` tells Godot that the font only has the one size. Every request goes to the same cache entry, and `FIXED_SIZE_SCALE_ENABLED` means it still gets drawn at the size you asked for.

| | Memory |
| :--- | :--- |
| Eight sizes, plus scaling | 3.5GB |
| One fixed size | 144MB |
| One fixed size, at 252px instead of 256px | 80MB |

The one difference I found is that emoji now land on whole pixels rather than quarter pixels. I couldn't see it.

## Why 252?

My font was originally 256px, because of course it was, it's a nice number. But Godot puts a 1px border round each one in the cache, making it 258px, and packs them into 1024px pages.

```
4 x 258 = 1032   // too wide, so only 3 fit. 9 per page
4 x 254 = 1016   // 4 fit. 16 per page
```

Four pixels off each picture, and nearly half the memory's gone. If you're building your own font it's well worth doing the sums on this one.

## Don't Hard Code It

I rebuild my font quite a lot, and I knew that I'd change the size one day and forget about that `252`. The number's in the font file though, so you can just go and read it. An OpenType font starts with a list of tables, and we want the one called `sbix`:

```gdscript
## The size of the first strike in a font's sbix table, or 0 if there isn't one.
static func strike_ppem(data: PackedByteArray) -> int:
	if data.size() < 12:
		return 0
	var tables := (data[4] << 8) | data[5]
	for i in tables:
		var at := 12 + 16 * i
		if at + 16 > data.size():
			return 0
		if data.slice(at, at + 4).get_string_from_ascii() != "sbix":
			continue
		var sbix := _u32(data, at + 8)
		if sbix + 12 > data.size() or _u32(data, sbix + 4) == 0:
			return 0
		var strike := sbix + _u32(data, sbix + 8)
		if strike + 2 > data.size():
			return 0
		return (data[strike] << 8) | data[strike + 1]
	return 0


static func _u32(data: PackedByteArray, at: int) -> int:
	return (data[at] << 24) | (data[at + 1] << 16) | (data[at + 2] << 8) | data[at + 3]
```

And then:

```gdscript
static func pin_strike(target: FontFile) -> void:
	var ppem := strike_ppem(target.data)
	if ppem <= 0:
		push_warning("%s has no bitmap strike" % target.resource_path)
		return
	target.fixed_size = ppem
	target.fixed_size_scale_mode = TextServer.FIXED_SIZE_SCALE_ENABLED
```

This only looks for `sbix`. Some bitmap emoji fonts use a different table called `CBDT` instead, so if you've got one of those you'll need to look somewhere else, or just hard code it and leave yourself a comment.

## The Other Good Bit

I was drawing every emoji in advance behind the title screen, so that the first conversation in the game didn't stutter. I had to do that for every single size, and I had to keep a list of the sizes, and if somebody (me) made a label at a size that wasn't on the list then it'd stutter anyway.

Now if an emoji's ready at one size, it's ready at all of them. The list's gone. I love deleting a list.

This was all on Godot 4.7. Until next time!
