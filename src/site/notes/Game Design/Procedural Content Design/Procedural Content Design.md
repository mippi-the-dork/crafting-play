---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/procedural-content-design/","dg-note-properties":{}}
---

> **Status: In Development.** This study path introduces procedural content design with an emphasis on designer control. More specialized work on generation algorithms, terrain, simulation, procedural narrative and large-scale production is planned.

A designer builds five good combat rooms. A generator combines them into hundreds of levels. But if every level places the hardest room right after the tutorial and the rest area behind the exit, the generator isn't delivering the intended experience.

The designer's work hasn't gone away. It has moved into the rules that govern how content is built, selected and arranged.

## Find the problem you're working on

| Chapter | What you'll practice |
|---|---|
| [[Game Design/Procedural Content Design/Procedural Content Design Fundamentals\|Procedural Content Design Fundamentals]] | Decide what content needs to vary and why. |
| [[Game Design/Procedural Content Design/Authored and Generated Content\|Authored and Generated Content]] | Choose the right balance of handcrafted and generated work. |
| [[Game Design/Procedural Content Design/Designer Intent and Creative Control\|Designer Intent and Creative Control]] | Translate experience goals into rules and authoring opportunities. |
| [[Game Design/Procedural Content Design/Seeds Randomness and Reproducibility\|Seeds Randomness and Reproducibility]] | Make generated content repeatable and inspectable. |
| [[Game Design/Procedural Content Design/Rules Constraints and Content Grammars\|Rules Constraints and Content Grammars]] | Compose content with explicit requirements. |
| [[Game Design/Procedural Content Design/Parameterization and Designer-Facing Controls\|Parameterization and Designer-Facing Controls]] | Give designers useful control over the output. |
| [[Game Design/Procedural Content Design/Procedural Level and World Design\|Procedural Level and World Design]] | Connect playable spaces, routes and regions. |
| [[Game Design/Procedural Content Design/Procedural Encounter Design\|Procedural Encounter Design]] | Build encounters from compatible threats and spaces. |
| [[Game Design/Procedural Content Design/Procedural Mission Design\|Procedural Mission Design]] | Generate objectives with valid dependencies and context. |
| [[Game Design/Procedural Content Design/Authored Moments in Procedural Experiences\|Authored Moments in Procedural Experiences]] | Protect deliberately crafted moments within variable content. |
| [[Game Design/Procedural Content Design/Procedural Pacing and Difficulty\|Procedural Pacing and Difficulty]] | Shape the sequence of demands rather than just their totals. |
| [[Game Design/Procedural Content Design/Meaningful Variation and Repetition\|Meaningful Variation and Repetition]] | Measure whether content changes the player's decisions. |
| [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]] | Check, repair or replace invalid candidates. |
| [[Game Design/Procedural Content Design/Procedural Content Authoring Tools\|Procedural Content Authoring Tools]] | Build a workflow for inspecting and editing outputs. |
| [[Game Design/Procedural Content Design/Playtesting Procedural Experiences\|Playtesting Procedural Experiences]] | Test content families, outliers and actual player behavior. |
| [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Procedural Content Design Practice Exercise]] | Design and inspect an original finite mission generator. |

### Follow a candidate from intent to playable output

Start with an observation station mission in which the player prepares for a challenge, activates a beacon and finds an extraction route. Decide which decisions should change between missions and which conditions need to remain stable. This is the basis for choosing what to generate.

```mermaid
flowchart TD
    A[Define intended activity] --> B[Author content contract]
    B --> C[Generate candidates]
    C --> D[Validate and select]
    D --> E[Evaluate playable result]
    E --> F[Revise design]
    F --> B
```

Use [[Game Design/Procedural Content Design/Designer Intent and Creative Control|Designer Intent and Creative Control]] to establish the protected relationships. [[Game Design/Procedural Content Design/Rules Constraints and Content Grammars|Rules, Constraints and Content Grammars]] describes how a procedure can represent them. [[Game Design/Procedural Content Design/Generation Validation and Repair|Generation Validation and Repair]] addresses what happens when an output fails the contract.

An accepted mission is not necessarily an interesting mission. Compare the decisions produced by the accepted candidates using [[Game Design/Procedural Content Design/Meaningful Variation and Repetition|meaningful variation]] and evaluate representative outputs with [[Game Design/Procedural Content Design/Playtesting Procedural Experiences|procedural playtesting]].

Finally, make the authoring loop usable. [[Game Design/Procedural Content Design/Parameterization and Designer-Facing Controls|parameterization]] and [[Game Design/Procedural Content Design/Procedural Content Authoring Tools|authoring tools]] help designers change a relationship, see the effect and protect approved work. The [[Game Design/Procedural Content Design/Seeds Randomness and Reproducibility|reproducibility chapter]] describes the records needed to inspect a particular result again.

The sequence is a study path, not a required technical architecture. The important relationship is between the intended play, the rules that shape the output and the evidence that the output serves the intended experience.

## Begin with an experience

Decide which part of play benefits from variety. A puzzle tutorial might need a stable example, while its practice rooms can vary the arrangement. An exploration game might generate routes but keep specific story locations fixed. Use [[Game Design/Core Mechanics and Systems Design/Core Mechanics and Systems Design\|mechanics and systems design]], [[Game Design/Level and Encounter Design/Level and Encounter Design\|level design]] and [[Game Design/Narrative and Quest Design/Narrative and Quest Design\|quest design]] to define what the generated content needs to do.

You don't have to generate everything. A small, dependable tool that saves the team from placing the same pieces repeatedly might be more useful than a runtime world generator.

## Use Highly Designed Proceduralism as a working approach

Start by identifying the moments, decisions and world rules that define the experience. Author those deliberately. Let a procedure vary the parts that benefit from changing, using constraints and compatible content to protect the intended relationships.

Try the following workflow:

1. Build a few reference experiences by hand.
2. Separate fixed relationships from variable content.
3. Describe compatible modules, constraints and selection preferences.
4. Generate and inspect candidates, including failed ones.
5. Test the resulting play, then change the rules or authoring tools where needed.

The generator is a tool for design, not a replacement for it. Even a small content selector can be useful if its choices change what the player does.

Start with [[Game Design/Procedural Content Design/Designer Intent and Creative Control\|Designer Intent and Creative Control]], then work through the [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Procedural Content Design Practice Exercise]]. To see the same approach applied to a finite puzzle family, try [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Puzzle Design Practice Exercise]].

## Further reading

- Noor Shaker, Julian Togelius and Mark J. Nelson, *Procedural Content Generation in Games: A Textbook and an Overview of Current Research* (2016). [authors' chapter collection](https://www.pcgbook.com/).
- Gillian Smith, Jim Whitehead and Michael Mateas, *Tanagra: A Mixed-Initiative Level Design Tool* (2010). [research group publication record](https://expressiveintelligence.github.io/publications/).

The ability to author, validate and maintain generated content matters just as much as the generator itself. See [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices\|prototypes and vertical slices]] for ways to test production repeatability.

[[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World design]] provides the larger structure that generated content needs to support. [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|NPC behavior]] covers the agents that use it.

[[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design tooling]] and [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|game mathematics]] provide the general authoring, probability and spatial foundations for procedural systems.

## Decide when a generated choice becomes a player choice

A station mission has two approach modules, two challenge modules and two exits. The designer wants the player to choose between a safe and a risky extraction after reaching the beacon.

If the generator selects one exit before play and removes the other, it can produce eight different missions. If it selects the approach and challenge but preserves both exits, there are four mission configurations. Assume all combinations are compatible.

| Policy | Mission configurations | Extraction options per mission |
|---|---:|---:|
| Generate one exit | 8 | 1 |
| Preserve both exits | 4 | 2 |

The first policy produces more configurations, while the second preserves a decision the designer considers important. Neither count measures enjoyment. If the exits are mechanically equivalent, preserving both may not create a meaningful decision either.

For each variable in your generator, identify who chooses it, when the choice occurs, and what information is available. The generator may choose the terrain, the designer may pin the objective and the player may choose the route through it. Don't treat those three decisions as interchangeable.

Use [[Game Design/Procedural Content Design/Designer Intent and Creative Control|designer intent]] and [[Game Design/Procedural Content Design/Meaningful Variation and Repetition|meaningful variation]] to determine which decisions should survive generation.
