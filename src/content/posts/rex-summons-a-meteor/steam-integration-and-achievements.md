---
title: "Steam Integration and Silly Achievements"
date: 2026-11-01
description: "There are no words in my game, but Steam makes you write some for the achievements, so I got a bit carried away. Also my demo thought it was the full game for two weeks."
image: images/posts/rex-summons-a-meteor/achievement-icons.png
imageAltAttribute: "Twelve achievement icons, each in colour and again in grey: a rock, a meteor, a skateboard, a hi-vis vest, a snake, bowling pins, an alien, jeans, a sneezing face, a toothbrush, an ark and a boxing glove"
canonical: https://rexremix.games/devlog/steam-integration-and-achievements
tags:
   - game development
   - godot
   - rex summons a meteor
---

_I first posted this on [the devlog for my dinosaur game](https://rexremix.games/devlog/steam-integration-and-achievements), and there's plenty more dinosaurs over there._

At some point your game has to stop being a folder on your computer and start being a thing on Steam. Well, it doesn't have to - I've got plenty of folders on my computer that are a testament to that, some of which you can see on this very website!

So I've been plugging *Rex Summons a Meteor* into Steam. There's a script that builds it and uploads it for me, the pause menu comes up when you open the Steam overlay, and, most importantly (for me at least), there are achievements.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/achievement-icons.png" alt="Twelve achievement icons in two rows, each shown in colour and again in grey underneath: a rock, a meteor, a skateboard, a hi-vis vest, a snake, bowling pins, an alien, jeans, a sneezing face, a toothbrush, an ark and a boxing glove" loading="lazy" />
  <figcaption>All twelve of these make sense if you&#x27;ve played it.</figcaption>
</figure>

## Achievement Puns

I've been waiting for this bit. Nobody in my game says a word, it's all emoji, so I've spent months writing jokes without being allowed to use any words. And then Steam gives you a box for a name and a box for a description, and you can type whatever you want in them. I've never been so happy to see a form.

The first lot I did were really boring. There were ten, and they were things like "get to the far island" and "finish ten quests". I looked at them for about half an hour, binned them, and made a rule that every single one has to be a joke or a reference (preferably both). There's about thirty now. Here are some of my favourites:

* **Minor Inconvenience:** Cast a curse. Get a pebble.
* **Rex Summons a Meteor:** (By Mistake)
* **"You Look Like Tony Hawk":** "I get that a lot."
* **STRIKE:** Be the ball.
* **Ssssspin Cycle:** Hang the washing on a snake.
* **The Truth Is Out There:** Protect a Stegosaurus's brain from aliens. All two grams of it.
* **Open Wide:** Nine out of ten dentists recommend Compsognathus.
* **Return to Sender:** Punch a meteor back where it came from.

The icons are all emoji, because of course they are. The game already had them, so the computer draws each one twice, once in colour for when you've got it and once in grey for when you haven't. It's really lazy but also it's on brand, so win win.

## What Your Friends Can See

You know how your Steam friends can see what you're playing? Games can put a little message in there as well, like "In a match" or "Main menu". It's called Rich Presence.

Mine's in emoji. So if you've got a friend who's playing, this is what you get:

* On the title screen: 🦖💤
* Trying to summon a meteor: ⭐⭐⭐💎💎💎🌻🌻🌻🍲
* Dealing with having summoned a meteor: ☄️🏃🦕🦖
* On the last island: 🎸🥁🎤🥊☄️

And then it says how many dinosaurs you've helped, like 🦕 7/25. That's it. There's no explanation.

I love the idea of somebody seeing their mate is on 🎸🥁🎤🥊☄️ and having to message them to ask if they're alright.

"Hey buddy, are you feeling alright?"

"I'm GREAT. I've never been better. I'm getting a band of dinosaurs back together and then I'm going to punch a meteor. You need to drop everything and wishlist this game on Steam immediately."

And that's my entire marketing strategy.

## The Demo Thought It Was the Real Game

On Steam, a demo's a completely separate game from the real one. It's got its own number, its own page and its own achievements. So when my game starts up, it has to tell Steam which one it is.

Godot's got a nice way of doing this. You can write down a setting, and then write down a different version of it for the demo, and it'll pick the right one by itself. So I did that. Really neat, very pleased.

It did not pick the right one by itself. It knew it was the demo, it'd tell you it was the demo if you asked it, and then it'd go and read the number for the full game anyway. So every time I played the demo, Steam thought I was playing the real thing, which isn't even out.

It took me two weeks to notice, because everything else worked fine. Now the game checks for itself and picks its own number, which is about five lines of code, and I don't trust that setting any more.

Anyway, the demo knows what it is now, which is good, because it's nearly time to let other people have a go on it.

Until next time!
