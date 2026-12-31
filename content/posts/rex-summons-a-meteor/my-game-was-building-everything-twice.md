---
title: "My Game Was Building Everything Twice"
date: 2026-12-13
description: "The game took 34 seconds to load on the Steam Deck, so I did a load of really clever stuff to fix it. Yeah, it was one setting. It said 2x and it should have said off."
image: images/posts/rex-summons-a-meteor/my-game-was-building-everything-twice.png
imageAltAttribute: "Big letters over a blurred picture of the game's title screen: 34s, then an arrow, then 11.5s. Underneath it says \"one line of code\"."
canonical: https://rexremix.games/devlog/my-game-was-building-everything-twice
tags:
   - game development
   - godot
   - rex summons a meteor
---

_I first posted this on [the devlog for my dinosaur game](https://rexremix.games/devlog/my-game-was-building-everything-twice), and there's plenty more dinosaurs over there._

Another performance one, sorry. There are dinosaurs in it, technically. They're the thing that's loading.

So the first time you ever run the game on a Steam Deck, you'd press play and then wait 34 seconds. Thirty-four! For a game made of about twelve triangles! You could make a cup of tea. Well, you could boil the kettle. You could stand next to the kettle.

It's only the first time, and after that it's fine because everything gets remembered. But the first time is also kind of the important one. That's somebody trying the demo.

## What's it even doing

Before your graphics card can draw something it needs a little program that says exactly how to draw it, called a pipeline. Not just "draw a tree", but "draw a tree with this kind of material, that's got this kind of data in its model, with shadows, at this quality". Change any one of those things and it's a different pipeline and you need another one.

On my PC each one takes no time at all. On the Deck, with nothing saved from last time, each one was taking somewhere between a quarter and three quarters of a second. And the game needs a good hundred of them.

Now Godot's pretty clever about this. When it loads a model it goes "oh you're probably going to want to draw that", and builds the pipelines in the background before you ever see it. So by the time the thing's on screen it's ready. That's the idea.

But I was logging how many pipelines got built late, as in at the exact moment something needed drawing, when everything has to stop and wait for it. That's supposed to be about none.

It was 109.

## Doing it the hard way

I'd already spent a good while on this at this point, being very clever. I had a thing that draws one of everything in the world behind the loading screen, just to get it over with. I had it doing them a few at a time so that the bar kept moving. I went through 924 materials looking for ones that were secretly the same. I tried the setting in Godot that bakes the shaders in advance, which sounds like exactly the right thing, and it made no difference at all.

And all of that stuff was fine and most of it's still in there. But it was all about making the waiting nicer. I hadn't really stopped to ask why Godot, who had supposedly built all of these already, was building them again.

## Ah

So there's a setting for smoothing off jagged edges, called MSAA. It's a number. In my project it was set to 2x.

But the game's got quality options, and on the Deck it defaults to the battery saver one (it's a 🔋, obviously), and that turns the smoothing off. So the project says 2x, and then the game starts up and says "actually, none".

And the smoothing is one of those things that changes the pipeline.

So Godot was loading each model, checking the _project_ setting, seeing 2x, and very diligently building the 2x version in the background. Then the game went to draw it with no smoothing, couldn't find a version for that, and built another one. While everybody waited. Every single time. For every single thing in the game.

So it did all of the work in advance, for the wrong version, and then it did all of it again.

## The fix

```gdscript
func _predict_msaa(msaa: Viewport.MSAA) -> void:
	ProjectSettings.set_setting("rendering/anti_aliasing/quality/msaa_3d", msaa)
```

That's it. When the game picks a quality level, it also tells the project setting, before anything's loaded. One line.

| First ever launch, on the Deck | Before | After |
| :--- | :--- | :--- |
| Pressing play to actually playing | 34s | 11.5s |
| Pipelines built late | 109 | 0 |

Zero! It went to zero! I've never had a number go to zero before. I ran it again because I assumed I'd broken the thing that was counting.

Haha, so, about that. It's only the _late_ ones that went to zero. They've all still got to be built at some point, and making it zero here meant making a much bigger number somewhere else.

First I moved the loading behind the title screen, so that the game would be nearly ready before you'd even pressed play. Very clever. Except there's a parade of dinosaurs going across the title screen, and for about the first twenty seconds they kept stopping dead and then starting again. It's not much of a parade if nobody's moving.

So now it's nearly all behind the splash screen instead. The first time you open the game you get about half a minute of loading bar, and then when you press play you're in after about three seconds.

Which, if you're adding that up, is 34 seconds. I know. I _know_.

But it's a much better 34 seconds! Before, you'd sit through the splash screen, get to the title, press play, get all excited, and _then_ you'd wait. Now you do all of your waiting at the start, the parade actually parades, and when you press play you get to play. And it's still only the first time.

## If you're using Godot

If your game has a graphics menu that changes the MSAA, go and check this one, because I think a lot of people have probably got it and don't know. It won't show up on your machine. It didn't show up on mine. Clear your shader cache, run it on the worst thing you own, and see if it stutters the first time you look at anything.

It needs to happen early too, before your scenes start loading. I do it in an autoload.

And there's a more general one in there, which is that I spent ages making a slow thing feel less slow, and it was slow because it was wrong. I had the number right there! 109! I'd looked at it loads of times and thought "that's a lot, I should do those faster".

Anyway. You can still go and stand next to the kettle the first time you open it. After that you've not got time. Sorry.

Until next time!
