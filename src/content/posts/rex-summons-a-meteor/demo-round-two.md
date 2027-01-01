---
title: "Demo Round 2: The Boring Essential Stuff"
date: 2026-10-18
description: "I had to stop adding skateboards for a bit and do the boring bits, like saving the game. Also the dinosaurs kept grabbing hold of me and not letting go, so I had to look into that."
image: images/posts/rex-summons-a-meteor/dinosaur-hitboxes.png
imageAltAttribute: "The hitboxes of an Amargasaurus as coloured blocks, before and after. Before, they follow its body closely. After, it looks like a row of books."
canonical: https://rexremix.games/devlog/demo-round-two
tags:
   - game development
   - godot
   - rex summons a meteor
---

_I first posted this on [the devlog for my dinosaur game](https://rexremix.games/devlog/demo-round-two), and there's plenty more dinosaurs over there._

It's very easy to spend all of your time on skateboards, boxing gloves and tinfoil hats. They're fun to make, they look good in a screenshot, and you get to feel like you're really getting somewhere.

But eventually you have to eat your vegetables, and do all the invisible stuff that stops the game from falling over when an actual human tries to play it.

Welcome to Demo Round 2.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/save-slots.png" alt="The save slot screen, with two saved games showing quests done and time played, and one empty slot" loading="lazy" />
  <figcaption>Three slots, in case you&#x27;ve got siblings.</figcaption>
</figure>

## A Save System That Actually Saves

Up until now, if you closed the game, that was it. Quests gone, satchel gone, and Rex was back at the start like nothing had happened. Which was fine when the only person playing it was me. Kind of, except now I've played that stretch at the start so many times that I could do it with my eyes shut, and I'd quite like to see the rest of my own game.

So now it saves. You get three slots, and it saves by itself whenever anything happens, so there's no save button to forget about.

What surprised me is how little it has to write down. If you've helped a dinosaur, then the hat he's wearing, the rocks he's cleared and the path he's opened all just follow from that. So the save says "you did that quest", and the island works out the rest when it loads.

Then there's the stuff that doesn't follow from anything, like where you left a rock. Those get written down one at a time.

And my favourite bit is things you've picked up. Nothing tells the save that you took a shell. It's got a list of everything that's supposed to be on the island, and when it saves it goes round and checks who's still there. If the shell's missing, it writes down that it's gone, and next time you load the game it puts the shell out and immediately takes it away again.

Testing it is really boring. Pick up a shell, save, quit, load, is the shell still gone? Lovely, now do it again with everything else. So I got the computer to do it. It starts a game, picks something up, blows up a wall, stands somewhere, saves, then loads it all into a fresh island and checks that every bit of it came back.

## Audio Overhaul

The sound was already in better shape, so this was more of a tidy. All of the sounds live in one big list now.

A few of my favourite bits:
* Every bit of the island sounds different. You get waves on the beach, jungle in the hollow, cicadas out on the Bone Flats, and the sea gets quieter as you walk inland.
* There are four different footstep sounds for each type of ground, and they change pitch a bit every time, so you don't sound like a tap-dancing skeleton.
* The splashy ones were much louder than all the others, even though I'd set them all to the same volume. It turns out a splash is a big spike with not much either side, so on average it's quiet, but the spike is the bit that you actually hear. I turned the water down.
* When a dinosaur's talking, the music gets quieter. They only speak in emoji, so I don't know what I think you're listening out for.

## The Dinosaurs Won't Let Go of Me

The other boring job was the hitboxes, except this one didn't stay boring.

You know how the dinosaurs move about a bit when they're standing there? Their hitboxes don't. So the wizard would nod, and his hitbox wouldn't, and you could have a lovely conversation with the bit of air where his head used to be.

I tried wrapping them up in capsules, which is what you're supposed to do, and it was worse. So instead I took every single bone and gave it its own little box, cut to fit. A skull box, a jaw box, a box for each toe. It fits really well, look at it. I was very pleased with myself.

And then the dinosaurs started eating me.

Ahaha, not literally. Just a little bit of dinosaur humour for you there. As in, Rex would wander up to a dinosaur for a chat, get himself wedged inside them somewhere, and then that was just where he lived now.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/dinosaur-hitboxes.png" alt="The hitboxes of an Amargasaurus as coloured blocks. Before, they follow the shape of its body closely. After, each one is a tall straight block down to the ground, like a row of books, and its tail has none" loading="lazy" />
  <figcaption>The same Amargasaurus. She&#x27;s been filed.</figcaption>
</figure>

It's all those gaps. You'd walk under a chin, or get a shoulder in behind a knee, and that was it. I got stuck in mid-air under an Amargasaurus's head. I walked into a Cryolophosaurus and he just kept me.

So now every box goes straight down to the floor, and it's a wall. A dinosaur is basically a shelf of books. You can't get stuck under anything, because there isn't an under any more. Tails don't count at all and you can walk right through them, because I kept getting trapped in crowds.

I also wasn't going to test that by hand, so there's a robot that walks into every dinosaur you can talk to from twelve different directions and then tries to leave. The first time I ran it, six of them wouldn't let go. Now they all do.

So that's the vegetables eaten. You can start the game, stop the game, come back to the game, and walk away from a dinosaur. It's basically finished.

Until next time!
