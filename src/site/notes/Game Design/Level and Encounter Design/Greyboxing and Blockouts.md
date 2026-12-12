---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/greyboxing-and-blockouts/","dg-note-properties":{}}
---

> **Status: Polished.** A practical workflow for early playable level construction.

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


## Preserve the variables that make a spatial comparison useful

A designer wants to know whether increasing the width of a combat room helps players move around a slow enemy. The first candidate widens the room, relocates its entrance, removes two pillars and changes the enemy's starting position. Players survive more frequently, but the result is difficult to interpret.

Establish a baseline and separate the candidate changes.

| Candidate | Geometry change | Primary question |
|---|---|---|
| A | Original room | What limits movement now? |
| B | Wider room, same pillars and enemy start | Does extra lateral space help? |
| C | Original width, different pillar positions | Do the obstacles restrict useful routes? |
| D | Combined changes | Does the proposed final arrangement work? |

Keep the controller, enemy behavior, starting resources and test objective consistent where practical. Widening a room can still alter distances to walls and the time needed to reach cover. Record those consequences rather than claiming width is the only experiential difference.

Use temporary collision that represents the intended clearances. A pillar that looks solid but lacks collision can produce movement observations that will not survive production. Conversely, a temporary collision volume larger than the intended object can make an otherwise useful route appear impractical.

Save each playable candidate separately or maintain a reliable way to restore its geometry. Label recordings with the candidate and tuning configuration.

A controlled comparison is not a requirement for every blockout change. Sometimes the fastest useful approach is to test a coherent redesign. Just distinguish that evaluation from a test that isolates a particular cause.

See [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]] and [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry|spatial metrics]].

For reviewing the transition from proxies to detailed art, see [[Game Design/Game Design Production and Collaboration/Designing with Environment Artists|Designing with Environment Artists]].

## Further reading

- Robert Yang and collaborators, [*The Level Design Book*](https://book.leveldesignbook.com/), [layout](https://book.leveldesignbook.com/process/layout) and [blockout](https://book.leveldesignbook.com/process/blockout) chapters.
- Christopher W. Totten, [*An Architectural Approach to Level Design*](https://www.routledge.com/Architectural-Approach-to-Level-Design-Processes-and-Experiences/Totten/p/book/9781351116305), second edition (2019).
- Stephanie Houde and Charles Hill, [*What Do Prototypes Prototype?*](https://doi.org/10.1016/B978-044481862-1/50082-0) (1997).

A blockout is often part of a prototype. If the project needs evidence of repeatable production at the intended quality, see [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices\|prototypes and vertical slices]].

Use the [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs contract]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|metrics gym]] to check geometry against representative character behavior, camera framing and controls.

Use [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|a route graph]] before blocking out several connected regions. Test actual clearance and visibility separately from graph connectivity.

## Separate the route experiment from the encounter experiment

Suppose a blockout has a bridge and a lower tunnel. Players almost always choose the bridge. You want to know whether the tunnel is difficult to find or simply unattractive once found.

Create a small comparison fixture rather than redesigning both routes.

| Variant | Tunnel entrance visibility | Tunnel traversal cost |
|---|---|---|
| Baseline | Original | Original |
| A | Improved | Original |
| B | Original | Reduced |
| C | Improved | Reduced |

Keep the bridge, player abilities, spawn position and objectives consistent. Record entrance recognition separately from route selection. Variant C can help identify an interaction between visibility and cost, but alone it cannot isolate which factor changed behavior.

If you reuse participants, rotate variant order where feasible; learning the tunnel location in A can affect their choices in B. For small formative tests, use observations to identify mechanisms rather than claiming a statistically established effect.

This fixture is cheap precisely because the blockout has not committed to final art or encounter scripting. See [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication|wayfinding]] and [[Game Design/Level and Encounter Design/Playtesting and Iterating on Levels|level playtesting]].


## Identify which temporary systems could invalidate a test

A blockout can be playable without being representative enough to answer a particular question. Before a test, identify the assumptions that could change its result.

Imagine a pursuit room where a player must choose between squeezing through a narrow maintenance passage and crossing a larger exposed floor. The prototype uses a capsule for the pursuer, a temporary navigation mesh and a simple visibility check.

| Temporary implementation | What it lets you investigate | What it cannot establish |
|---|---|---|
| Representative player collision and movement | Clearance, traversal time and stopping position | Final animation contact and visual readability |
| Pursuer with matching collision and route permissions | Whether the pursuer can enter each route | Final enemy tactics and threat pressure |
| Simplified visibility query | Whether a selected target point is occluded | Whether a player recognizes a threat or cue |
| Placeholder sound and lighting | Basic location and timing of cues | Final atmosphere, contrast and accessibility |

If the temporary pursuer can use a passage that the intended enemy cannot, the route comparison is testing the wrong encounter. If both versions use the same temporary enemy, their results still don't necessarily transfer to the intended one. Resolve the dependency or narrow the conclusion.

Keep a short fidelity record beside the blockout: the question, representative systems, provisional systems, known mismatches and the tests that must be repeated when those systems change. This is not a demand for finished assets before level design can proceed. It is a way to avoid approving a space on evidence that doesn't support the approval.

See [[Game Design/Level and Encounter Design/Level Design Documentation|level documentation]] and [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production|the shared 3Cs contract]].
