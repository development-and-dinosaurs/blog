---
title: "Making Dinosaurs Sign Their Passports"
date: 2026-11-16
description: "I wanted all the dinosaurs to sign their passports, except they can't write, and I can't draw. Anyway, that's how I ended up standing them all in imaginary mud."
image: images/posts/rex-summons-a-meteor/passport-footprints.png
imageAltAttribute: "A Spinosaurus's passport held up beside the passenger it belongs to: a raptor in joke glasses with a rubber duck on his back."
canonical: https://rexremix.games/devlog/making-dinosaurs-sign-their-passports
tags:
   - game development
   - godot
   - rex summons a meteor
---

_I first posted this on [the devlog for my dinosaur game](https://rexremix.games/devlog/making-dinosaurs-sign-their-passports), and there's plenty more dinosaurs over there._

There's a bit near the end of Rex Summons a Meteor where you're on the door of the Ark checking everyone's papers on the way in. Have you played "Papers, Please"? I haven't. Alright that's a bit of a weird start but bear with me. We're checking papers. Probably like "Papers, Please" I don't know. Anyway, one of the passengers is a raptor in a disguise (spoiler?), and it's your job to catch him. The passports were a bit naff so I wanted to add some extra details, most of which were fairly easy to do.

So I added name, diet, what they're carrying, and an expiry date (when the meteor hits - it's funny). All in emoji, obviously. And then a _signature_, which was the _particularly_ cool one. Dinosaurs can't write, so I wanted it to be a footprint, but the only emoji for that are human feet and cat paws. So I made my own instead.

There are nineteen dinosaurs who can turn up at that door, and I really didn't fancy drawing nineteen footprints by hand. One, I'm a terrible artist. Two, it would take _ages_. So I thought I'd try my hand at doing something automatic again, hopefully with better results than [when I did the eyes](https://rexremix.games/devlog/rex-summons-a-meteor-update). This time by making some fossil footprints.

## Making a fossil footprint

So how do real fossil footprints work? A dinosaur walks across some soft prehistoric mud, the bottom of its foot sinks in, and millions of years later someone digs up the impression. So that's what I did, just like... minus the millions of years. I took each dinosaur's actual model from the game, stuck it on the first frame of its idle animation so it's standing normally, and looked at its foot.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/passport-footprints-01-foot.png" alt="Close-up of the Allosaurus&#x27;s low-poly feet, three toes each with black claws" loading="lazy" />
  <figcaption>The Allosaurus, standing still. No mud yet.</figcaption>
</figure>

Then I had to decide how far the foot should sink in. I went with 12% of the length of the foot, measured up from the lowest point. Anything below that line leaves an impression, and everything above it gets ignored. Why 12%? You know how the Marvel movies seem to have this obsession with the number 12, because it's the largest single syllable number? Apparently I'm a little obsessed with that obsession so it's my first port of call. Also base 12 is kinda neat man. We should use base 12. Anyway, it turned out to be pretty good this time too, so 12%.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/passport-footprints-02-foot-in-mud.png" alt="The same Allosaurus feet, sunk into a slab of brown mud so only the legs and the tops of the toes show" loading="lazy" />
  <figcaption>Same feet, 12% deep in prehistoric mud. Whatever&#x27;s under the surface is what gets fossilised.</figcaption>
</figure>

## Look at it from underneath

Next I looked straight up at the foot from underneath. Here's what that looks like for three of them: the Allosaurus, the raptor (Deinonychus), and the Stegosaurus. The game's all low-poly, so every foot is basically just a collection of triangles.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/passport-footprints-03-whole-foot.png" alt="Three feet seen from underneath as flat shaded triangles: a long three-toed Allosaurus foot, a smaller raptor foot with part of the leg showing behind it, and a wide round Stegosaurus foot" loading="lazy" />
  <figcaption>Allosaurus, raptor, Stegosaurus, from underneath.</figcaption>
</figure>

Then I threw away everything that wasn't under the mud. That gets rid of the ankle and the leg, the raptor's big claw, and the top of the foot, leaving just the bit that actually touches the ground.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/passport-footprints-04-sole-slice.png" alt="The same three feet with the parts below the mud line filled in red and the rest left as faint outlines" loading="lazy" />
  <figcaption>Red is what sank in. The faint lines are everything that didn&#x27;t.</figcaption>
</figure>

## Colour it in

Fill those shapes in, and you've already got a pretty decent footprint. I'm not sure if this is like fossil excavation anymore but that's ok. You can tell straight away which dinosaur is which - some have long toes, some have short stubby ones, and the Stegosaurus just has a big round stump. Like this is almost ready to use in the game. Actually, it probably _was_ ready, but one bit was bothering me.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/passport-footprints-05-filled.png" alt="Three solid red footprint shapes with hard straight edges" loading="lazy" />
  <figcaption>Filled in. Nearly there, but look closely.</figcaption>
</figure>

If you zoom right in on the Allosaurus, you can see a bit of a problem. Where the toes meet, the triangles don't quite line up once they're flattened, so you get a tiny crack running down from between the toes. It's kinda fine but I thought it looked a bit weird on some of the dinosaurs so I wanted to do some post processing to fill it in.

So I grew the whole shape outwards by 3 pixels, which swallows the crack up, and then shrank it back down by 3 pixels. The outside edge ends up back where it started, but the crack stays gone because there's nothing left in the middle to shrink away from.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/passport-footprints-06-close-zoom.png" alt="Three zoomed-in panels of the gap between two toes: first with a one-pixel crack running down, then grown so the crack is gone, then shrunk back to a rounded notch between the toes" loading="lazy" />
  <figcaption>Zoomed right in between two toes: the crack, then grown, then shrunk back.</figcaption>
</figure>

It also rounds off the sharp V between the toes, which wasn't the point but actually is a really cool effect.

## Too sharp

So it's solid now, which is good, except it still looks like a shape made out of straight lines. Real feet don't have sharp polygon corners, and neither do rubber stamps, which is what this is supposed to look like once it's on a passport. So I blurred it.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/passport-footprints-08-blur.png" alt="The three footprints blurred, with soft fuzzy edges" loading="lazy" />
  <figcaption>Blurred.</figcaption>
</figure>

Obviously I don't want a blurry footprint either. What you do is blur it and then cut it straight back to solid: anything over half opaque becomes ink, and anything under that gets dropped. Because the blur spreads the corners out, when you cut it back they come back round instead of pointy. More like a foot. Probably. I have round feet so dinosaurs probably did too. It looks better anyway.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/passport-footprints-09-blur-zoom.png" alt="Zoomed panels of the gap between two toes: solid with a slightly angular notch, then blurred, then cut back to solid with a smoother rounded notch" loading="lazy" />
  <figcaption>Zoomed in again: before the blur, the blur, and the blur cut back to solid.</figcaption>
</figure>

<figure>
  <img src="/images/posts/rex-summons-a-meteor/passport-footprints-10-cut.png" alt="Three smooth solid red footprints with rounded corners" loading="lazy" />
  <figcaption>Cut back to solid. Rounded, but very clean.</figcaption>
</figure>

## Too clean

But now it looks a bit... too neat? Like a UI icon. A stamp pressed onto paper by a dinosaur isn't going to come out with a razor-clean edge. Now stay with me here because I'm pretty sure I could have just stopped before this point and it would have been fine, but I was on a roll.

So now when I cut the blur back to solid, there's a little bit of noise added first, which nudges each pixel's opacity up or down. Not very much, but just enough that some of the pixels on the edge fall on the wrong side of the 50% and it comes out less smooth.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/passport-footprints-11-ragged.png" alt="The three footprints with slightly rough, uneven edges" loading="lazy" />
  <figcaption>Noise on the edge, for a wobbly outline.</figcaption>
</figure>

And then on top of that, a second, finer bit of noise that knocks tiny specks out of the footprint, so it looks like the ink didn't quite take everywhere. I'm not completely thrilled with this step because it feels like a bit too much, but I'm happy enough with it for now.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/passport-footprints-12-grain.png" alt="A pale background scattered with tiny red specks" loading="lazy" />
  <figcaption>The grain, on its own. Each of these dots becomes a gap in the ink.</figcaption>
</figure>

<figure>
  <img src="/images/posts/rex-summons-a-meteor/passport-footprints-13-final.png" alt="The three finished footprints with rough edges and small white specks through them, like rubber stamps" loading="lazy" />
  <figcaption>The finished stamps.</figcaption>
</figure>

The noise is kinda cool though because all of it's seeded from each dinosaur's _name_, so if I run the whole thing again tomorrow I get the exact same prints. Unless I change their name, but I've not done that since... well, since the last two times I did it.

The footprints themselves get saved out as white on a transparent background, and then the game tints them red on the passport and tilts them a bit so they look less perfect.

## Lining them up

Alright we're on the home stretch now, the footprints are in the game and on the passports. But they're still not _quite_ right.

Every print is a square image, and at first I just lined them up by the bottom of the image. The trouble is every foot fills its square differently, especially once it's tilted, so some of them sat right on the signature line while others floated a fair way above it. It's only a few pixels, but it looked wrong straight away. Maybe only to me, but it _bothered me_. 

So now the game scans each print, finds the lowest bit of actual ink, and puts *that* a few pixels above the line. Kinda similar to how fonts work I guess. 

<figure>
  <img src="/images/posts/rex-summons-a-meteor/passport-footprints-14-alignment.png" alt="Two rows of six footprints on a line. In the top row they sit at slightly different heights above the line; in the bottom row every print&#x27;s lowest point is the same distance above it" loading="lazy" />
  <figcaption>Top: lined up by the picture. Bottom: lined up by the ink.</figcaption>
</figure>

## Why bother

Ah man I don't even know right now. It didn't feel like so much work at the time but looking back none of this was particularly fast. But I guess really it's because it was quite fun? I liked the idea of dinosaur fossil footprints, and I liked the idea of making something that might be a little bit like "Papers, Please". I still haven't played it. I probably will at some point though! 

But yeah, ultimately I thought it would be funny if the raptor's passport always had his own footprint on it, whoever he's dressed up as. Which means all the dinosaurs need different footprints, which means... all this, I guess.

And the best thing is like... it doesn't even matter. This is not like some subtle clue that you need to pay attention to catch. Look.

<figure>
  <img src="/images/posts/rex-summons-a-meteor/passport-footprints.png" alt="A Spinosaurus&#x27;s passport held up beside the passenger it belongs to: a raptor in joke glasses with a rubber duck on his back" loading="lazy" />
  <figcaption>He&#x27;s wearing a comedy nose.</figcaption>
</figure>

Look at that image. This is not a subtle game. This is in your face and I love it.

So here's the finished thing. A Spinosaurus's passport. Name: anchor. Diet: fish. Luggage: parrot, rubber duck. Expires: meteor. Footprint - hang on, that's not a Spinosaurus footprint... said no one ever. What am I doing with my life?

<figure>
  <img src="/images/posts/rex-summons-a-meteor/passport-footprints-15-passport.png" alt="A passport for a Spinosaurus in a pirate hat: an anchor for a name, a fish for diet, a parrot and a rubber duck for luggage, a meteor for expiry, and a three-toed footprint stamped in red above the signature line" loading="lazy" />
  <figcaption>All in order. Probably.</figcaption>
</figure>

Until next time!
