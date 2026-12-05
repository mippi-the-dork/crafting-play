---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/authored-and-generated-content/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on selecting where to author, generate or combine content.

The reveal at the end of a chapter needs a particular sightline, a character performance and time for the player to understand what they're seeing. The route to that reveal might benefit from variation. Generating both for the sake of consistency would put the wrong part of the experience at risk.

## Decide what needs to be stable

| Approach | Example | Cost to consider |
|---|---|---|
| Handcrafted | A specific room and encounter built for one moment. | Requires direct authoring and maintenance. |
| Authored modules | A library of rooms with compatible connection points. | Requires composition rules and tests between pieces. |
| Generated structure | A route graph built according to progression rules. | Needs validation for resulting layouts. |
| Generated parameters | Adjusting available resources or encounter composition. | Can change difficulty in surprising ways. |
| Designer-guided generation | Generate candidates, then edit or approve the useful ones. | Needs good inspection and editing tools. |

A mixed-initiative tool allows the designer and generator to contribute to the same content. The designer might pin a room, regenerate its surroundings and make further adjustments. The output isn't automatically accepted just because the procedure produced it.

## Where generation pays off

Consider a city with repeatable deliveries. If the locations are authored, the generator can choose reachable destinations and vary conditions instead of creating an entire district each time. If the important decision is how to travel there, that may be enough.

Start by comparing the cost of handcrafting the content with the cost of building, maintaining and testing a generator. Estimate the work needed for unusual outputs, save compatibility, asset updates and missing pieces. Generating a thousand layouts doesn't save time if every one needs an hour of cleanup.

In a small prototype, build a few examples by hand first. They give the team a benchmark for what the system needs to support.

See [[Game Design/Procedural Content Design/Designer Intent and Creative Control\|Designer Intent and Creative Control]], [[Game Design/Procedural Content Design/Authored Moments in Procedural Experiences\|Authored Moments in Procedural Experiences]] and [[Game Design/Procedural Content Design/Procedural Content Authoring Tools\|Procedural Content Authoring Tools]].

## Decide who owns the result

Suppose a designer approves a station layout, moves two cover objects and changes the exit. A later update to the generator should not automatically replace that approved work.

Distinguish an output that is baked into an authored level from one that is regenerated whenever a session starts. A baked output becomes content with ordinary review, migration and testing responsibilities. A runtime output retains a dependency on the generator and the inputs available during play.

| Use case | Useful approach |
|---|---|
| Tutorial | Author the learning moment, generate cosmetic details if useful. |
| Campaign region | Generate candidate layouts, approve and edit the selected result. |
| Repeatable expedition | Compose compatible authored modules at runtime. |

Highly Designed Proceduralism can use any of these approaches. The deciding factor is which parts of the experience need deliberate control and which benefit from variation, not how much content is generated.

Keep editable ownership clear, including which changes survive regeneration. The Tanagra prototype by Gillian Smith, Jim Whitehead and Michael Mateas is a useful historical example of designer and generator collaborating on a platformer layout. See [[Game Design/Procedural Content Design/Procedural Content Authoring Tools\|Procedural Content Authoring Tools]] and [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making\|Feature Ownership and Decision Making]].

## Further reading

- Gillian Smith, Jim Whitehead and Michael Mateas, *Tanagra: A Mixed-Initiative Level Design Tool* (2010).
- Zach Aikman, *Galak-Z: Forever: Building Space-Dungeons Organically*, GDC (2015).
