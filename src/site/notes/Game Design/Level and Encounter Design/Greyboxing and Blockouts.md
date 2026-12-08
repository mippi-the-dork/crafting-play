---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/greyboxing-and-blockouts/","dg-note-properties":{}}
---

> **Status: Established.** A practical workflow for early playable level construction.

The first playable version of a room should be cheap enough to throw away. If moving a wall means rebuilding finished art, lighting and a cinematic, you'll start protecting the work instead of testing whether the room plays well. [[Game Design/Playtesting Iteration and Evidence/Prototype Validation\|Prototype validation]] helps decide which parts of the experience need representative fidelity. Try the [[Game Design/Combat Design/Combat Design Practice Exercise\|Clearance Drill]] rules as a small exercise in separating combat decisions from real-time geometry before creating a blockout. For spaces built around manipulation and reasoning, see [[Game Design/Puzzle Design/Spatial and Environmental Puzzles\|spatial and environmental puzzles]]. For testing layouts produced by a generator, see [[Game Design/Procedural Content Design/Procedural Content Authoring Tools\|procedural authoring tools]].

Greyboxing, also called whiteboxing or blockout, means building a playable approximation with simple geometry and placeholder elements. The goal is to answer design questions before committing to expensive content. It isn't a promise that the final level will look like the blocks.

## From intent to a playable space

Start with a short brief and a sketch showing relationships between areas. A sketch can tell you that a route connects two objectives. It can't tell you how a corner feels at walking speed or what the camera can see over a wall.

| Step | Output | Question |
|---|---|---|
| Brief | Player goal, intended activity, constraints | Why does this space exist? |
| Layout | Rooms, connections, barriers, major positions | Are alternative routes possible and useful? |
| Blockout | Playable geometry and placeholder actors | Does the actual game work in this space? |
| Iteration | Changed geometry or rules with observations | Which change addresses the problem? |
| Handoff | Stable enough metrics, intent and open issues | What must survive the next production stage? |

This isn't necessarily a linear process. A blockout can reveal that the layout sketch is wrong. A mechanic prototype can change your spatial metrics. Return to the earlier question instead of treating a milestone as proof that the level works.

## Block what matters

Use the actual player controller and representative systems where available. A camera, collision shape and movement speed copied from a different prototype may lead you to the wrong geometry.

Place simple representations of doors, cover, threats and objectives. Use enough lighting or markings to test the intended readability. An entirely uniform grey room may hide a legitimate communication problem or create an artificial one. Keep markings provisional.

A visual placeholder mustn't quietly promise a mechanic that doesn't exist. If a box looks like cover but doesn't block attacks, label that limitation for testers or make the placeholder behave as intended. See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]].

## Design for cheap change

Test one encounter with three alternative room sizes before choosing one. Keep dimensions and layout versions recorded. Don't spend a day shaping a staircase if the only thing being tested is whether the player reaches the upper platform with a useful resource reserve.

If you need to test an effect that depends on art, build the smallest representative example of that effect. A stealth area may need a rough lighting pass to test detection rules. A horror sequence may need enough audio to test anticipation. This is still a prototype. The level isn't ready for final art just because one placeholder looks appealing.

### Keep a playable baseline

In one blockout the player can see the objective immediately before turning a corner. In the next, a wall shifts and hides the objective until after the turn. Keep a saved original layout and make the candidate separately. Don't overwrite the only known working version.

Write down the question and what remains unchanged. Test both with the same controller, starting state, objective and rules. Record when the objective first becomes visible and whether the player can reach it. Then test with fresh players if first-time discovery matters.

A designer who has already walked both routes knows where the objective is. Their traversal check is useful but doesn't establish that new players will find it. See [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]].

## Decide when to move forward

| Evidence | Handoff question |
|---|---|
| Key routes are traversable using intended abilities | Are the metrics stable enough for the kit? |
| Players can interpret objectives and important hazards | Which markings or shapes need to survive art? |
| Encounters support intended behavior | Which placement and timing relationships must be preserved? |
| Known edge cases are recorded | Who owns each unresolved issue? |
| Dependencies are agreed | Which systems or assets are still provisional? |

Passing these questions reduces risk. It doesn't mean the art pass can't change play. Test again when materials, collision, props, lighting and sound are introduced.

## Exercise: two versions, one question

In the [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex exercise]], try the direct route through the yard and the covered path around it. Make a rough layout of both, then build two versions of the yard with different approach positions. Keep travel costs and objective rules unchanged. Record why the player chooses one route over another. Don't polish either version until you have an answer worth keeping.

## Further reading

- Robert Yang and collaborators, [*The Level Design Book*](https://book.leveldesignbook.com/), [layout](https://book.leveldesignbook.com/process/layout) and [blockout](https://book.leveldesignbook.com/process/blockout) chapters.
- Christopher W. Totten, [*An Architectural Approach to Level Design*](https://www.routledge.com/Architectural-Approach-to-Level-Design-Processes-and-Experiences/Totten/p/book/9781351116305), second edition (2019).
- Stephanie Houde and Charles Hill, [*What Do Prototypes Prototype?*](https://doi.org/10.1016/B978-044481862-1/50082-0) (1997).

A blockout is often part of a prototype. If the project needs evidence of repeatable production at the intended quality, see [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices\|prototypes and vertical slices]].

Use the [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs contract]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|metrics gym]] to check geometry against representative character behavior, camera framing and controls.

Use [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|a route graph]] before blocking out several connected regions. Test actual clearance and visibility separately from graph connectivity.
