---
layout: note
title: "Versus Update: New Scenario, New Mechanics"
comments: true
categories: notes
tags: []
description: "Reuse, rethink, augment, polish."
ogp_image: "/files/sb_versus_update_beatmill/pthumb.jpg"
ogp_image_twitter: "/files/sb_versus_update_beatmill/pthumb.jpg"
published: true
---

The last paragraph from the [blog article]({% post_url 2026-10-04-survival_ball_versus %}) on [Survival Ball](https://store.steampowered.com/app/918690/Survival_Ball/)'s first versus mode iteration reads:

> I still have many other ideas, one of them being to expand the versus mode’s number of scenarios and mechanics, but one step at a time.

Today I shipped[^3] the first batch of those ideas by adding one scenario, new mechanics, and a cohesive experience that brings everything together.

## New Scenario

When versus was introduced, it added power-ups, explosive crates, and behind the scenes a structure was built that could easily be scaled to other scenarios. There was something incredibly satisfying about grabbing an existing co-op scenario and adapting its mechanics to make them competitive based.

[Proceduraly based scenarios](https://youtu.be/kk6-cy_38hA?si=-3IXhfVOTSFmxE2G&t=1006) felt like the next most interesting candidates since the beginning, given their dynamic and challenging nature, thus making Beatmill[^2] the next natural fit.

{% imgcap /files/sb_versus_update_beatmill/pbeatmill1410.jpg Beatmill %}

## New Mechanics

### Recycled Decays

While searching for new ways to spice up the new scenario, and stumbled upon on a deleted co-op mechanic where which sounded terrific on paper, but terrible in practice:

> This concept apparently worked well, but when play tested with a group of friends, it was pointed out as being too punishing. When the special black button was pressed, the level’s difficulty skyrocketed, making the already difficult task of reaching prompted pieces even harder. As a result, pressing the black button was faced as a death kneel, urging players to restart the level right after the black button was pressed. After a few rounds of these, collective despair would soon grow due to the overwhelming difficulty.

In versus mode isn't a constant pressure to hunt down prompts around the platform, thus making this mechanic more appealing, but some adaptations were required:

- Decayed pieces cannot detach from the platform permanently, since the end game condition is time, not when all players are dead.
- If fallen decayed pieces could regenerate, that means the source of decay doesn't need to be finite (like the black button described above). As such, the source of decays could come from a special crate

Putting all of this together yielded a new explosive crate type, which would decay all adjacent platform pieces upon exploding.

<center>
 <div class="video-media-caption-wrapper-two"><div class="video-wrapper-two">
     <div class="youtube-player video-frame-two" data-id="yq5UPIoTyLo"/></div>
   <p class="media-caption media-caption-two">Early co-op version with decaying pieces,<br class="video-br"/>which was removed from the finished game</p>
 </div>
 <div class="video-media-caption-wrapper-two"> <div class="video-wrapper-two">
     <div class="youtube-player video-frame-two" data-id="_1-KUI8NhEY"/></div>
   <p class="media-caption media-caption-two">Early Beatmill versus iteration taking<br class="video-br"/>reviving the latent piece decay mechanic</p>
 </div>
</center>

### Demolish Everything

A natural follow up for a crate that causes pieces to decay, is a crate that upon explosion demolishes them in one go. Still, after a few seconds, the platform pieces regenerate, for the same reason that was described above.

{% imgcap /files/sb_versus_update_beatmill/pdemolisher_crate_sequence.jpg Demolisher crate explosion sequence %}

## Rethinking Versus

With two different scenarios, a set of decisions needed to be made:

- should players be allowed to choose which scenario they will play?
- when does the game end? when a single scenario is finished, or when a given amount of rounds are won? if so, how many?

A few months ago I player [Boomerang Fu](https://store.steampowered.com/app/965680/Boomerang_Fu/) with some friends, a fun game where you sit down, choose your character and play a few rounds until someone reaches the target number of rounds. Simple, delightful.

I wanted to glue everything together in a simple, yet elegant way, and the Boomerang Fu approach seemed like a natural fit. Players are not burdened with the choice of scenarios, nor how many rounds are required to win a game, nor how much time a given round lasts.

There are two scenarios, so two wins by the same player make them the victor. The next scenario is just a flip flop of the two existing ones. Simple, quick, gets the job done.

{% imgcap /files/sb_versus_update_beatmill/pversus_scores_boomerang_fu.jpg Survival Ball's versus scores on the left. Boomerang Fu's scoreboard on the right %}


## AI Players to Test the Game

Originally, the game had internal AI players that helped me test the balance of the co-op game. They were basic in nature, but served their purpose.

Now, with powerful AIs that can build other AIs, this could be taken to another level.

In just one morning, I used Gemini to vibe code an AI Player both the versus scenarios. The AI Player's logic sits in a single class and is fully decoupled from the other components, which makes it even easier to iterate through it. 

The result surprised me to such an extent that when I was recording a video where I intended to win one match in order to record the new versus scores screen fully populated, the green AI made other plans and nailed me out from the platform. This was so unexpected that I cursed at it in portuguese 😆

<center>
 <div class="video-media-caption-wrapper-two"><div class="video-wrapper-two">
  <div class="youtube-player video-frame-two" data-id="EuLE-w7w3C4"></div></div>
   <p class="media-caption media-caption-two">Me, cursing at the AI player</p>
 </div>
</center>

### AI Players as a Feature?

After putting everything together, I played several times end to end with the AIs enabled, and I had so much fun. This made me think that a possible new feature could be to make AI players selectable in the game.


<center>
 <div class="video-media-caption-wrapper-two"><div class="video-wrapper-two">
  <div class="youtube-player video-frame-two" data-id="2AT6mNjt8vY"></div></div>
   <p class="media-caption media-caption-two">Full versus game where I'm the red player,<br class="video-br"/>and the rest are AIs</p>
 </div>
</center>


## The Joy of Reuse

Creating something from scratch tends to be easier, but often takes more time to achieve the same level of depth and polish that thoughtful reuse can bring.

This is especially relevant in today's world where we are flooded with sensationalistic claims where an AI is used to create impressive demonstrations and projects, where many are just prototypes at best, but not complete, finished products.

A delightful product requires thoughtful reasoning and the ability to say *"no"*, to delete features, to cut down on bloat. AIs are good at augmenting, not so much at reducing entropy (unless well instructed with your vision).

That's one of the reasons why I derived so much joy from building these updates, grabbing different components, piecing them together coherently in novel ways[^1], and using AIs to exponentially quicken the process (but not to replace my judgement), away from the noise of novelty sellers.

Each iteration and reuse make this game a better product, something I am deeply proud of. 


<br/>

[^1]: Nintendo applied [this methodology]({% post_url 2026-05-01-lateral-thinking %}) to great effect, several times.
[^2]: Beatmill's background music is also procedurally generated, but during versus it feels bland, since it was designed to serve co-op code, where it matched prompt rhythm. A new, high energy music would serve it better.
[^3]: See the changelog [here](https://store.steampowered.com/news/app/918690/view/698783859690440232?l=english),