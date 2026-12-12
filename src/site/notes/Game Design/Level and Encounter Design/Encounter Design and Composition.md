---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/encounter-design-and-composition/","dg-note-properties":{}}
---

> **Status: Polished.** Practical notes on building encounters from space, objectives and gameplay rules.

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

## Test the overlap between roles

Consider a separate paper encounter with three positions: entry, cover and exit. The player can move one connection per turn, or wait. Entry connects to cover and cover connects to exit. Movement is resolved before the threat checks the player's position. The player starts at entry before turn one. Exit is safe and ends the encounter immediately.

A fixed scanner sweeps entry on odd turns and cover on even turns. If it detects the player, the attempt fails. The player can see the next sweep before moving. In the baseline, moving to cover on turn one and then to exit on turn two works.

Now add a second scanner that sweeps cover on odd turns. Entry and cover are both threatened on turn one. There is no legal movement or wait that avoids detection. The additional scanner didn't create a harder timing decision. It removed the solution.

| Turn one action | One scanner | Both scanners |
|---|---|---|
| Wait at entry | Detected | Detected |
| Move to cover | Safe | Detected |

Try delaying the second scanner's first sweep until turn three, or adding another reachable protected position. Decide which arrangement preserves an opening and which creates a new decision. Check the same entry timing before tuning damage, and again from alternate spawn conditions. Use [[Game Design/AI and NPC Behavior Design/Group AI and Coordination|group coordination]] to consider overlapping threat roles in a larger encounter.

These are discrete paper rules, not a recommendation for a real scanner's timing.

## Exercise: replace an enemy with geometry

Build one encounter and play it several times. Remove a threat, then add a wall or reposition a resource to create a similar movement decision. Compare the two versions. Did the new geometry change behavior in the way you predicted? Was the original threat actually needed? If a player solves the situation in another legitimate way, test that approach too.


## Inspect how much of the arena is useful at the same moment

An encounter combines a ranged threat that pressures open ground with a melee threat that pursues players behind cover. Both enemy roles encourage movement. The geometry and timing determine whether their combination creates a useful decision or removes every reasonable response.

Consider a simplified arena with three cover positions and two paths between each pair. At a particular moment, one path is exposed to ranged fire and another is occupied by the pursuing enemy.

| Position or route | Question |
|---|---|
| Current cover | Can the player remain here without indefinite safety? |
| Alternate cover | Is it reachable before the threat arrives? |
| Exposed path | Is its danger readable before commitment? |
| Occupied path | Can the player pass, interrupt or redirect the threat? |

Counting cover objects is not enough. Two positions that are individually safe may be separated by a route the player cannot survive crossing. A third position may become useful only after the player changes the enemy's behavior.

Test the encounter at several representative threat configurations rather than only its initial setup. Observe whether players have a meaningful response when pressures overlap. If an apparently impossible configuration exists, determine whether the player can reasonably prevent it through earlier choices or whether it occurs without useful warning.

The objective is not to guarantee safety at every instant. A demanding encounter can intentionally punish poor positioning. Establish how the player could have anticipated or avoided the situation and whether that expectation matches what the game has taught.

See [[Game Design/AI and NPC Behavior Design/Combat AI and Tactical Positioning|tactical positioning]] and [[Game Design/Combat Design/Defense and Counterplay|counterplay]].

For comparing the demands of several authored encounters, see [[Game Design/Level and Encounter Design/Encounter and Activity Variety|Encounter and Activity Variety]].

## Give each pressure a response that can actually be executed

An encounter may contain several threats with individually readable counters, yet require the player to perform incompatible actions when their response windows overlap.

Consider a fictional maintenance yard. A player can take one action per tick: move, operate a switch or wait. The player starts at Entry, adjacent to Cover, which is adjacent to Exit. The switch at Cover opens Exit permanently. Movement and switch operation resolve before threat checks. The player cannot enter a closed exit, and reaching an open exit ends the encounter immediately.

A scanner threatens Entry on tick 1 and Cover on tick 3. The scanner is announced before the player acts. Under these rules, a successful sequence is move to Cover on tick 1, operate the switch on tick 2 and move to Exit on tick 3.

| Tick | Required action in this sequence | Result |
|---:|---|---|
| 1 | Move to Cover | Avoid the Entry sweep |
| 2 | Operate switch | Open Exit while remaining at Cover |
| 3 | Move to Exit | Finish before the Cover sweep |

Now add a second pressure that prohibits switch operation on tick 2. Assume the scanner repeats its three-tick pattern, threatening Entry on ticks 1, 4, 7 and Cover on ticks 3, 6, 9. The second pressure prohibits switch operation on every second tick of that pattern (2, 5, 8). Waiting at Entry on tick 1 fails. Operating the switch on tick 3 would leave the player at Cover during its sweep. Retreating to Entry on tick 3 is legal, but the same problem repeats when the player returns to Cover.

Each threat makes sense independently. Their combination leaves no winning sequence, even if the player understands both rules. Removing the restriction on tick 2 restores the original solution. An alternate safe location, a different action duration or another opening in the threat schedule could also restore a solution; check those changes against the intended encounter rather than reducing pressure indiscriminately.

This is a discrete paper fixture, not a real-time enemy controller. In a playable encounter, measure action duration, movement time, animation commitment, information availability and whether the player can cancel or combine actions. Establish a response budget before adjusting enemy health or damage.

Use [[Game Design/Combat Design/Attack Timing and Commitment|action commitment]] and [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|state-aware reachability]] to identify when overlapping demands remove a legal response.

## Further reading

- Christopher W. Totten, [*An Architectural Approach to Level Design*](https://www.routledge.com/Architectural-Approach-to-Level-Design-Processes-and-Experiences/Totten/p/book/9781351116305), second edition (2019).
- Robert Yang and collaborators, [*The Level Design Book*](https://book.leveldesignbook.com/), [encounter design](https://book.leveldesignbook.com/process/combat/encounter) and [layout](https://book.leveldesignbook.com/process/layout) chapters.
- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).

[[Game Design/AI and NPC Behavior Design/Combat AI and Tactical Positioning\|Combat AI and tactical positioning]] develops agents' decisions within these spaces. [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|Group coordination]] covers shared pressure and occupancy.