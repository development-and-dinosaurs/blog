---
title: "I Taught a Robot to Play My Game"
date: 2026-11-15
description: "I've played the first five minutes of my own game about four hundred times now and I'm sick of it (I'm not really, please wishlist my game!), so I built a tiny robot to do it for me."
image: images/posts/rex-summons-a-meteor/i-taught-a-robot-to-play-my-game.png
imageAltAttribute: "Rex's little arms reaching towards a starfish, with a line at the top of the screen saying which step the robot is on."
canonical: https://rexremix.games/devlog/i-taught-a-robot-to-play-my-game
tags:
   - game development
   - godot
   - rex summons a meteor
---

_I first posted this on [the devlog for my dinosaur game](https://rexremix.games/devlog/i-taught-a-robot-to-play-my-game), and there's plenty more dinosaurs over there._

Another behind-the-scenes one today. If you're here for dinosaurs in hats, there's a dinosaur in a hat coming soon, I promise, it's just not this one.

So. I have played the opening of Rex Summons a Meteor a lot. And I mean _a lot_. And it changes every time almost. It's the first things players see, so it needs to be strong enough to carry them through - and that means changes after playtests, etc.

And it's not just the opening. I'm playing and testing and tweaking and playing a whole bunch of stuff, and some of it interacts with other bits and it's a whole thing.

So there's a chance that changing something in one place breaks something somewhere else. Writing it out that sounds like a coupling problem, which it might be but I think there's something else there too. Either way, I change something, I test some stuff to make sure it still works.

## The tests I already had

I mentioned last week that the game has a load of automated tests ([the ones that were eating all my RAM](https://rexremix.games/devlog/my-emoji-were-using-3-5gb-of-ram)). One of them already plays the whole demo, start to finish. So I should just be able to run this any time I change the demo and be confident it still works.

The catch is that it cheats. Like when it wants to pick up the starfish it walks over and basically reaches into the code to tell the starfish "you've been picked up now", without ever actually looking at it or pressing a button. If I broke the starfish so a player couldn't aim at it, that test would walk up, pretend it'd picked it up, and carry on whistling. Which is useful for testing quest logic, less useful for "can a human actually play this". And I'm picking up the slack on the second one, being like, a human and all.

## So I built a robot

Well forget humans! How about I build a robot to do it for me? Well, a "robot". It's a script. But it's a script that only does what a player can do:

- it walks by holding forward and turning towards where it's going
- it looks at things by turning its head until the game's own crosshair lands on them (the same crosshair you get, the one that decides what you're pointing at)
- it presses the actual buttons - interact, sniff, jump
- when it gives something to the wizard's pot, the satchel opens and it presses the button with the starfish on it

It never reaches into anything. If the crosshair can't find the starfish, it can't pick it up, and it says so. I did a little TDD trick of starting with a red test here too, so I broke the starfish collider and watched my robot get completely stuck and fall over. But it told me the problem - could not pick up starfish. Nice. 

<figure>
  <img src="/images/posts/rex-summons-a-meteor/i-taught-a-robot-to-play-my-game.png" alt="Rex&#x27;s little arms reaching towards a starfish on the grass, with the crosshair on it and a line at the top of the screen reading: 8. pick up Collectibles/Starfish" loading="lazy" />
  <figcaption>The robot, about to pick up a starfish. The line in the corner is what it thinks it&#x27;s doing.</figcaption>
</figure>

Each quest gets its own little script that reads like a list of what you'd do. The prologue's is basically:

```gdscript
await _wake(bot)
await _penned_in(bot)
await bot.save_and_continue("the dome cast")
await bot.talk(WIZARD)
await bot.pick(SUNFLOWER)
await bot.pick(DECOY)
await bot.pick(STARFISH)
await _wrong_give(bot)
await _right_give(bot, STARFISH)
await _right_give(bot, SUNFLOWER)
await _sniff_out(bot)
await _right_give(bot, CRYSTAL)
await bot.carry(SPOON, POT)
await bot.wait_act(&"act1")
```

And along the way it checks all the stuff I'd normally be looking at myself: whether a new game starts with you asleep, if pressing the button wakes you up, whether the wizard actually says his line. Walking to the edge should put the dome up, and the dome should actually stop you (it walks into it for six seconds to make sure, just like real players!). Does it all survive saving, quitting and loading back in? Does the pot refuse the shell, does the big wobbly "sniff!" prompt turn up when the crystal's the only thing left, and does the pebble break the dome? You get the picture - does the stuff that is supposed to happen, happen in real play? It gets through the whole thing in about twelve seconds because it doesn't have to wait for the screen or stop to read anything (just like a real player), and I bump the FPS up to max when running headless (less like a real player).

## Watching it play

Normally it runs headless at max speed, but the fun bit is you can also run it in a window at normal speed and watch it play, because I don't fully trust something I can't see working myself.

Sitting back and watching a little dinosaur play through your own game with a line at the top of the screen announcing what it's doing is genuinely... quite nice? It's a bit like watching someone else playtest, except they never get lost and never do anything funny. Ok sometimes it does something funny but that's usually an accident. Plus, I can always tell what's gone wrong because I can see it.

## Keeping it all in Godot

Alright before talking about "keeping it _all_ in Godot" let me talk a bit about Python. The project runs all its tests through a Python script - it picks which tests to run based on what I've changed, runs a few at once, that sort of thing. I'm happy with Python doing that. What I didn't want was to have to rely on Python to know whether the robot had actually passed, and it turned out I did.

The awkward thing about GDScript (Godot's language) is that if a line of code goes wrong while the game's running - say it tries to use something that doesn't exist - it doesn't stop. It prints an angry red message, abandons that one function, and carries on with everything else. That's great when you're playing - better a slightly broken game than a crashed one - but in a test it means a broken step can just get skipped, and the test can get to the end and tell you everything passed. The Python runner was the thing watching for those red messages. Without it, you couldn't trust a pass.

To prove it I wrote a deliberately broken test with a line at the end that said "this must never print". It printed. And then said PASS. Lovely.

So now the robot does its own watching. Godot 4.5 added a way to listen in on every error the engine reports, so the robot's runner listens, writes down any that come from a script, and fails the run if there are any. There's also a timer, so if it ever gets stuck waiting for something that's never going to happen, it gives up after a timeout and says so rather than sitting there forever. I tried it with three broken tests - one with an error mid-run, one that wouldn't even load, and one that waits forever - and all three fail now, each with a reason. The Python script still runs it, but all it does is start it and look at whether it passed. Everything that matters is in GDScript, in Godot, and you can run it with one command and believe what it tells you.

## What it can't do

It doesn't find its own way around. Each step tells it where to go and it walks there in a straight line, and if it walks into a tree and gets stuck, that's a failure. I might improve it at some point in the future like a little robot vacuum that bumps into something and then backs up and tries again. But for now I can just tell it "walk this way X steps and you'll see a dinosaur in a wizard's hat" and it mostly works, that's neat.

I've done the prologue quest so far because I was replaying that one the most. I imagine the next one is going to be the finale because that is also really important. But I'm hoping to have a test for every quest and every behaviour that I can just run every now and then. If nothing else it'll give me a lot more confidence in the eventual Godot 4.8 upgrade!

Until next time!
