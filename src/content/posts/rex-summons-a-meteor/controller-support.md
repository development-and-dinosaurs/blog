---
title: "Controller Support (and the Steam Deck)"
date: 2026-10-25
description: "Getting Rex to walk around with a controller was the easy bit. Then I had to stop the controller and the mouse from fighting over my menus, and I broke clicking."
image: images/posts/rex-summons-a-meteor/steam-deck-borders.png
imageAltAttribute: "Four inventory slots shown before and after. Before, several of their border lines are missing. After, every line is there."
canonical: https://rexremix.games/devlog/controller-support
tags:
   - game development
   - godot
   - rex summons a meteor
---

_I first posted this on [the devlog for my dinosaur game](https://rexremix.games/devlog/controller-support), and there's plenty more dinosaurs over there._

Quick Sunday update today! 

Up until this month, you could only play *Rex Summons a Meteor* with a mouse and keyboard. Which was fine at my desk, but this is a game about wandering around an island chatting to dinosaurs. It wants a sofa.

So a few Sundays ago I sat down and added controller support. By quarter to six I could walk Rex around with a gamepad. Lovely. Done. I then spent the next three hours on menus.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/controller-buttons.png" alt="The settings menu on the button page, with a keyboard key and a controller button for each move, and an orange ring round the W key" loading="lazy" />
  <figcaption>You can change all the buttons too. The kangaroo is jump.</figcaption>
</figure>

## Making Menus Play Nice

Making Rex walk with a stick is pretty easy in Godot. You tell it that "forwards" is the W key and also the stick, and it just sort of gets on with it.

The bit that always takes three times longer than you think is the menus.

With a mouse you just click on the thing. With a controller there's no pointer, so every single button, slider and tick box needs to be able to say "you're on me now". So I went through all of them:

* Every button has a big orange ring round it when it's selected, so you can actually see where you are.
* The right stick scrolls the quest journal.
* The shoulder buttons flick between the settings tabs. I forgot this one for nearly three weeks, and just climbed up to the tabs with the d-pad every time, like an animal.
* If your controller dies mid-game, the game pauses, so the meteor waits while you go and find a cable.
* All the little button pictures change to match whatever you're holding: Xbox, PlayStation, Switch, Steam Deck or a keyboard.

## The Mouse and the Controller Hate Each Other

Here's one I didn't see coming. The controller moves a ring around the buttons, and the mouse highlights whatever it's sat on top of. If you've got both, you get two different buttons lit up at once and no idea which one you're about to press.

So I got clever. When you pick up the controller, hide the mouse and shove it in the corner of the screen. When you grab the mouse, take the ring away. Sorted.

Except then clicking stopped working. On any button. With the mouse. It turns out that when you press the mouse down, I'd go "ah, a mouse!" and take the ring off the button, and Godot sees a button lose its focus halfway through a click and goes "oh, never mind then" and cancels it. So the thing I'd built to make the mouse work nicely was the thing breaking the mouse.

The fix was to stop being clever. Now nothing actually moves. The ring's still there and the mouse is still there, I just don't draw whichever one you're not using.

## The Steam Deck Test

The real test is the Steam Deck.

It's a whole PC, but the screen's seven inches, and I'd been making all my menus on a monitor.

The game's laid out for a normal 1080p screen, and the Deck shrinks all of that to two thirds of the size. So the text that tells you what button to press, which was already a bit small, was practically microscopic. I made everything bigger. The game over screen used to actually say "GAME OVER" and "PLAY AGAIN", and now it's a skull and a 🔄, which fits much better, and also this is meant to be a game with no words in it.

Then I noticed that some of the boxes had bits missing. The dialogue box had no bottom. Half the slots in the satchel had no lid.

This is the two thirds thing again. The borders are pixel art, so the lines are one pixel thick, and if you squash three rows of pixels into two then one of them has to go. Sometimes the one that goes is your line. And which one it is depends on exactly where the box is on the screen, so I'd nudge one box to fix it and it was still broken on the others.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/steam-deck-borders.png" alt="Four satchel slots shown twice. Before, several of their border lines are missing. After, every line is there" loading="lazy" />
  <figcaption>The potato&#x27;s walls, before and after.</figcaption>
</figure>

So now the game draws all of its borders itself, and it makes sure every line lands on a real, whole pixel. Nobody is ever going to notice. That's sort of the point, I suppose, but I'd like it on record that I did it.

Anyway, you can now lie on the sofa and doom an entire island from the comfort of your own blanket.

Until next time!
