---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/procedural-content-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Under Review.** Working introduction to content generation as a design and production tool.

A forest changes every time players begin a new run. The trees move, the rocks change position and the foliage looks different. But every route leads to the same fight, with the same decisions and the same reward.

The environment varies. The gameplay doesn't necessarily vary with it.

Procedural content generation (PCG) uses a procedure to produce content from rules, inputs and data. That procedure can be deterministic or use randomness. It might produce a map, an encounter, a quest, an item or a puzzle. A system that makes enemies react while playing is not automatically a content generator. It may simply be simulating game behavior.

## Choose what the generator is responsible for

| Content | Example of a design goal |
|---|---|
| Layout | Change the routes a player can explore. |
| Encounters | Create different choices about positioning and equipment. |
| Missions | Give players new combinations of activities with valid objectives. |
| Items | Change viable builds without destroying the economy. |
| Presentation | Reduce obvious visual repetition without changing mechanical rules. |

Generation can happen in the editor, at build time, when starting a session or as a world is explored. Editor-time generation lets designers inspect and revise the output before release. Runtime generation handles situations that aren't known until play, but it also creates a larger set of possible outcomes to validate.

## The content contract

Instead of asking for "random levels," specify what must always be true. Every required objective needs to be reachable. Every exit needs to be usable after the objectives are met. Early encounters must not assume an ability that the player hasn't obtained.

Then describe which aspects may vary. A mission can choose a different route or activity order while preserving those requirements. The generator is responsible for satisfying the contract, and the designer is responsible for deciding whether that contract represents good gameplay.

See [[Game Design/Procedural Content Design/Rules Constraints and Content Grammars\|Rules Constraints and Content Grammars]], [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]] and [[Game Design/Procedural Content Design/Meaningful Variation and Repetition\|Meaningful Variation and Repetition]].

## Prototype the contract with paper modules

Before building a procedural dungeon generator, make six or eight index cards describing spaces. Include entry and exit connections, the activity, any required ability and any resource granted.

Assemble a few complete routes by hand. Mark which arrangements create useful choices, which require particular prerequisites and which are uninteresting even though they work.

The next step is to turn those observations into rules. Start with compatibility and completion requirements. Then add preferences for the kinds of sequences the designer wants to see. Keep at least one handcrafted reference route to compare against generated results.

You can do this without coding a generator. The paper exercise helps separate design decisions from the implementation and makes it easier to discuss authoring costs with engineering.

See [[Game Design/Procedural Content Design/Designer Intent and Creative Control\|Designer Intent and Creative Control]] and [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Procedural Content Design Practice Exercise]] for an exact finite example.

## Further reading

- Noor Shaker, Julian Togelius and Mark J. Nelson, *Procedural Content Generation in Games* (2016).
