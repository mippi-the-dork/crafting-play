---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/encounter-design-and-composition/","dg-note-properties":{}}
---

> **Status: Under Review.** Working notes on building encounters from space, objectives and gameplay rules.

An encounter is a situation that asks the player to respond. Combat is one kind of encounter. Crossing a moving hazard, negotiating with a character, operating several machines under pressure and coordinating a group traversal are encounters too. [[Game Design/Puzzle Design/Puzzle Design Fundamentals\|Puzzle fundamentals]] gives you another way to specify an encounter where reasoning is the main challenge. [[Game Design/Procedural Content Design/Procedural Encounter Design\|Procedural encounter design]] specifies which combinations of encounters, spaces and player capabilities are compatible.

Adding more enemies isn't the same thing as designing a more interesting encounter. A single enemy and a useful piece of cover might create a better decision than six enemies standing in the open. [[Game Design/Combat Design/Enemy Group Composition\|Enemy group composition]] expands on how several recognizable combat roles can create new decisions or remove intended openings.

## Describe the situation before populating it

| Part | Design question |
|---|---|
| Objective | What is the player trying to achieve? |
| Initial state | Where are the player, threats, resources and important objects? |
| Pressure | What causes the player to act rather than wait indefinitely? |
| Options | What responses do the rules and space support? |
| Information | What can the player perceive before and during commitment? |
| Resolution | When does the situation end, change or allow recovery? |

Suppose the player needs to carry a fuse across a yard while a security mechanism sweeps the area. Side cover offers safe stopping points. A long exposed route is quicker if timed well. A service hall bypasses the hazard but costs time. The encounter exists because the same goal can be attempted under different constraints.

## Compose rather than stack

Start with a role for each element. A stationary threat can control a route. A mobile opponent can force repositioning. A resource can tempt the player out of safety. A barrier can break line of sight or create a new approach.

The roles only matter in combination. If the mobile enemy can't navigate around the barrier, the intended pressure disappears. If its attack reaches through the only cover, the cover isn't serving the intended function. Verify the interactions in a representative map.

| Arrangement | Intended behavior | What could go wrong |
|---|---|---|
| Threat overlooking open ground | Plan timing or find protection | The threat hits before it can be seen |
| Threat approaching safe positions | Move between positions | The player has no reachable alternative |
| Objective behind a timed hazard | Read the pattern and commit | Timing is unreadable from the entry |
| Puzzle with two interacting switches | Reason about shared state | A prior action makes completion impossible |
| Cooperative interaction with separated stations | Coordinate roles | One player waits without meaningful work |

## Entries and exits are part of the encounter

Consider what happens when the player arrives from every permitted direction. They may already be injured, low on resources or followed by another threat. They may see a hazard from an angle you didn't expect.

Avoid assuming the player is facing the way the designer placed the preview camera. If the first attack depends on orientation, make the threat readable from other approaches or enforce an intentional entry condition.

Define whether a player can retreat, skip, reset or carry pressure into the next area. In a persistent world, these transitions may be more important than the encounter's boundaries. [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|Systemic design]] gives you a way to think about the dependencies.

## Contextual balance

For a competitive map, compare routes, travel times, visibility, resources and objectives under the same rules. A mirrored layout doesn't guarantee fairness if one side has a different camera orientation or spawn timing. An asymmetrical layout can support fair play if the intended roles and scoring are properly tested.

For a single-player game, difficulty needn't be evenly distributed. A difficult side encounter can be useful if its commitment and recovery rules are clear. Don't confuse [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|balance]] with making every situation equally easy.

## Exercise: replace an enemy with geometry

Build one encounter and play it several times. Remove a threat, then add a wall or reposition a resource to create a similar movement decision. Compare the two versions. Did the new geometry change behavior in the way you predicted? Was the original threat actually needed? If a player solves the situation in another legitimate way, test that approach too.

## Further reading

- Christopher W. Totten, [*An Architectural Approach to Level Design*](https://www.routledge.com/Architectural-Approach-to-Level-Design-Processes-and-Experiences/Totten/p/book/9781351116305), second edition (2019).
- Robert Yang and collaborators, [*The Level Design Book*](https://book.leveldesignbook.com/), combat and layout chapters.
- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).

[[Game Design/AI and NPC Behavior Design/Combat AI and Tactical Positioning\|Combat AI and tactical positioning]] develops agents' decisions within these spaces. [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|Group coordination]] covers shared pressure and occupancy.
