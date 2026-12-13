---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/procedural-content-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working introduction to content generation as a design and production tool.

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

### Identify the smallest space of useful outcomes

Suppose a generated survey mission contains two approaches, two challenge types and two extraction routes. If every combination is compatible, there are eight possible sequences. But the designer may intend one approach to supply the only tool that makes one challenge valid.

Before adding more modules, enumerate the current combinations. Mark which requirements each module introduces, which earlier activity satisfies them and which relationships change the player's choices.

A generator with eight accepted outputs is not necessarily better than one with four. If the extra four differ only in presentation, they may not provide the intended planning variety. If the four rejected combinations reveal a missing useful relationship, redesigning a module may be more valuable than loosening the validator.

```mermaid
flowchart TD
    A[Define intended decision] --> B[Author compatible modules]
    B --> C[Enumerate candidates]
    C --> D[Validate relationships]
    D --> E[Compare accepted play]
```

Use this sequence with paper modules before investing in runtime generation. The paper model can establish whether the contract permits enough distinct activities. It cannot establish physical clearance, actual challenge or enjoyment.

A small accepted set is also useful for production. It gives designers and QA known fixtures that can be replayed as parameters change. Expand the content library when the new pieces contribute a recognizable activity, relationship or presentation purpose, rather than aiming for a large combination count as an end in itself.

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

## Establish an output contract with paper modules

Take three paper cards for each slot in [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Field Station]]. Each card shows its module identifier, pressure, granted item or requirement. Draw one card from each group. The designer specifies the relationships, while the generator or paper process selects combinations.

For example, Survey, Locked Gate and Bridge satisfies the item requirement and uses five pressure units. Ravine, Locked Gate and Tunnel also uses five, but fails both item requirements. These examples separate the selection process from the rules that establish whether a result is acceptable.

| Layer | Required decision |
|---|---|
| Input | Which cards and limits exist |
| Selection | How choices are made |
| Validation | Which outcomes may be used |
| Repair | Which choices can change |
| Experience | What players actually decide |

If the design goal is varied preparation, inspect the accepted outputs. None of the seven baseline valid missions includes Ravine. It is possible to author a card that never reaches the player under the current constraints. Check whether eliminating that approach is intended or whether the budget and requirements accidentally exclude it.

Choose a quality objective only after the minimum validity rules are clear. For example, you might prefer missions with different route planning demands or avoid repeating an extraction three runs in a row. An objective score should not allow a mission with an inaccessible beacon to pass.

The rule set is deliberately small. Expand it only when you know which new decision the added module is meant to create. Use [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]], [[Game Design/Procedural Content Design/Meaningful Variation and Repetition\|Meaningful Variation and Repetition]] and [[Game Design/Procedural Content Design/Designer Intent and Creative Control\|Designer Intent and Creative Control]] to divide this work.

## Further reading

- Noor Shaker, Julian Togelius and Mark J. Nelson, *Procedural Content Generation in Games* (2016). [authors' chapter collection](https://www.pcgbook.com/).

## Count accepted content separately from the choices players encounter

An original paper fixture combines two approaches (Trail and Canal), two challenges (Patrol and Floodgate) and two extraction modules (Road and Ferry). Trail grants no tool; Canal grants a pump kit. Floodgate requires the kit, while Patrol has no requirement. Road and Ferry are compatible with either challenge.

| Approach | Challenge | Accepted exits |
|---|---|---|
| Trail | Patrol | Road, Ferry |
| Trail | Floodgate | None |
| Canal | Patrol | Road, Ferry |
| Canal | Floodgate | Road, Ferry |

Six of eight candidates are valid. If Road and Ferry are selected by the generator and differ only in appearance, the six accepted sequences represent just three mechanical approach/challenge combinations under that assumption.

Now give Ferry a limited departure window and allow Road at any time. That can introduce different planning demands, but only if the player can act on the distinction. If each mission contains just one exit, the decision may be about timing rather than choosing an exit.

Before increasing a module library, report the candidate count, accepted count and the specific mechanical distinctions the accepted outputs support. Don't label mechanically equivalent outputs as wasted work if their purpose is visual variety. Measure them against that purpose instead.

See [[Game Design/Procedural Content Design/Meaningful Variation and Repetition|variation]] and [[Game Design/Procedural Content Design/Generation Validation and Repair|validation]] for the two different evaluations.
