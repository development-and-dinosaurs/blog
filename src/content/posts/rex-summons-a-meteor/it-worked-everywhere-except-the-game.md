---
title: "It Worked Everywhere Except the Game"
date: 2026-12-06
description: "There's a baby dinosaur in my game who's supposed to love you. Well, not literally, she's just code. More precisely, she's supposed to show emoji hearts over her head. And she did, right up until I built the actual game. Turns out you can break love with two square brackets."
image: images/posts/rex-summons-a-meteor/it-worked-everywhere-except-the-game.png
imageAltAttribute: "The same baby dinosaur twice: on the left, labelled 'the editor', with a pink heart over her head; on the right, labelled 'the game', with nothing"
canonical: https://rexremix.games/devlog/it-worked-everywhere-except-the-game
tags:
   - game development
   - godot
   - rex summons a meteor
---

_I first posted this on [the devlog for my dinosaur game](https://rexremix.games/devlog/it-worked-everywhere-except-the-game), and there's plenty more dinosaurs over there._

There's a baby dinosaur in the game that hatches out of an egg, takes one look at Rex, and decides that's her mum now. From then on she trots around after you with little hearts popping up over her head. It's very cute. It's possibly the cutest thing in a game that is mostly about a meteor.

<video controls playsinline style="width: 100%" src="/images/posts/rex-summons-a-meteor/hatchling-hearts.mp4"></video>

So I built the game, went to have a look at it, and she trotted around after me with no hearts. Nothing. Just a small dinosaur following me in silence, which is a completely different vibe.

It worked in the editor. It worked in the tests. There's a test that specifically hatches the egg, waits for a heart, and fails if there isn't one. There was one. It passed. And then the actual game, the thing that people are going to download, had no love in it.

Haha, I don't mean _actual_ love - this game is full of love. I'm talking about emoji again. Which the game is also full of.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/it-worked-everywhere-except-the-game.png" alt="The same baby dinosaur twice: on the left, labelled &#x27;the editor&#x27;, with a pink heart over her head; on the right, labelled &#x27;the game&#x27;, with nothing" loading="lazy" />
  <figcaption>Same dinosaur. Same code. No hearts.</figcaption>
</figure>

## Not the first time

The annoying bit is I'd seen this before. Three times.

First it was a list of emoji that's meant to get ready while the game loads. That one was in October, and I worked out exactly what caused it, and I wrote it down in my notes so that I'd never do it again. But not like my proper notes that I actually read or remember, apparently. Hence this post, and more blogumentation in the future.

Then I did it again. It was a treasure chest with a combination lock, and in the build the lock had no combination. I decided that was an old cached file, deleted the cache, and moved on with my life. Then it was a cutscene that had forgotten when to cut. And now the hearts.

So what have some emoji, a padlock, a camera and a baby dinosaur got in common? They've all got a list. The loading screen has a list of emoji, the lock has a list of numbers, the cutscene has a list of times, and the hatchling has a list of hearts to pick from. And in the game, all four of those lists were empty.

An empty list isn't an error, either. If you ask a dinosaur to pick a heart from a list of no hearts, she doesn't fall over. She just quietly doesn't love you.

## Two square brackets

Alright, here's the code. This is the bit of the hatchling's script that says "I've got a list of things to pop over my head":

```gdscript
@export var pops: PackedStringArray = []
```

And in the scene, where she actually gets her hearts:

```
pops = PackedStringArray("💗", "💕", "💖", "🥰")
```

Looks fine? Looks fine to me. It looked fine to me every single time. I made the world's most boring Godot project to work out what was going on, with one node and the same list declared in a few different ways, and then exported it:

| How it's declared | In the editor | In the exported game |
| :--- | :--- | :--- |
| `PackedStringArray` | a, b, c | a, b, c |
| `PackedStringArray = PackedStringArray()` | a, b, c | a, b, c |
| `PackedStringArray = []` | a, b, c | *nothing* |
| `PackedInt32Array = []` | 4, 3, 5 | *nothing* |
| `Array[String] = []` | a, b, c | a, b, c |

It's the `= []`. That's it. That's the bug. I was being _tidy_.

A `PackedStringArray` is a special, more compact kind of list, and `[]` is just a normal empty list. Godot is quite happy to turn one into the other while the game's running, so you'd never know. But if you ask it what the default value is, it says "a normal list", for a thing that isn't a normal list. And when you export the game, Godot converts all your scenes from text into a faster binary format, and somewhere in there the values get dropped. If I turn that conversion off, they come back.

I don't know exactly which line of Godot does it, I haven't gone digging that far. There's [an open issue about the same sort of declaration](https://github.com/godotengine/godot/issues/92690) losing its values whenever you touch the script, so my guess is they're related. This was all on 4.7.2, if you're reading this from the future.

So you can fix it by deleting four characters. I went with `Array[String]` instead, because then I don't have to remember any of this.

## Tests don't play the game

So why did all the tests pass?

Because the tests run the _project_. They open the same files I've got open in the editor. The game that you download is something else - it's been converted, squashed and packed up into one big file, and none of my tests had ever looked inside it.

And this isn't the only thing that goes missing on the way in. I've had doors that did nothing. There's one in the circus and two inside the volcano (yes, inside the volcano) where you'd walk up, get the prompt, press the button, and stay exactly where you were. My tests had walked through those doors! But the door was inside a room, and where it goes was set by the island that the room's sat on, and Godot throws that away on export unless you've ticked "Editable Children" on the room. I've tested that one in the boring project too and yep, gone.

Bit awkward to have a test suite telling you the volcano's got a way out when it hasn't.

## So now I check the actual game

There are two things in place now so I don't have to rely on me remembering.

The first is really stupid and I love it. A check runs before every commit and if I write one of those packed lists in a new script, it tells me off. It doesn't understand anything, it just looks for the word.

The second one is the proper one. Every time I build the game, a script opens up the finished file, goes through every scene, finds every list on every single thing in it, and counts them. Then it does the same for the project and compares the two. If a list went in with four things in it and came out with none, the build stops and it tells me which one. Takes about a minute.

The first time I ran it, it found another one straight away. There's a farmer who's lost his chickens, and he's supposed to have something to say each time you bring one back. In the build, he had nothing to say. I'd never noticed. I'd probably have never noticed. Someone would've done his entire quest and thought he was a bit rude.

## Anyway

If there's a lesson here it's test the thing you're actually giving to people. Which is obvious, and I've definitely said it to other people at work in my actual job, with a straight face. The other lesson is to read your own notes, but let's not get carried away.

She's got her hearts back now. The farmer's got something to say about his chickens. All the doors go somewhere, even the ones in the volcano.

Until next time!
