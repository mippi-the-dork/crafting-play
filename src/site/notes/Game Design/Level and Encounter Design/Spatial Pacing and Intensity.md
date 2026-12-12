---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/spatial-pacing-and-intensity/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on how demands and activities change across spaces and time.

Imagine a level where every room contains a fight. The first might be exciting. The sixth might be exhausting, or simply become routine. If the game never gives the player room to recover, the most demanding encounter has little contrast with everything around it. [[Game Design/Procedural Content Design/Procedural Pacing and Difficulty\|Procedural pacing]] considers how to preserve the spacing and sequence of activities when the layout changes. [[Game Design/Game UX UI and Accessibility Design/Cognitive Load and Attention\|Cognitive load]] considers which information and decisions compete during these moments.

Pacing is how activities and demands unfold over time. Spatial pacing is the part influenced by the arrangement of places, their connections, visibility, travel time and the events occurring within them.

## Break intensity into observable demands

Intensity is not a single number the level designer can accurately assign to every player. A designer can reason about what a situation demands. [[Game Design/Combat Design/Combat Encounter Pacing\|Combat encounter pacing]] examines threat frequency, action windows and recovery both during and between fights.

| Demand | Example |
|---|---|
| Execution | Precise movement during a hazard crossing |
| Attention | Monitoring several possible threats |
| Reasoning | Interpreting clues and planning a solution |
| Resource pressure | Deciding whether to spend the last fuse |
| Emotional stakes | Leaving an injured character behind |
| Uncertainty | Entering a room where the threat is not yet known |

A visually quiet room may still be demanding if the player is trying to solve a difficult puzzle. A corridor after combat might give players time to heal, read the map or anticipate the next threat.

## Plan beats, not emotional guarantees

A beat is a distinct change in what the player is doing or attending to. A rough sequence for a relay mission could look like this.

| Beat | Intended activity | Pressure |
|---|---|---|
| Approach | Orient to the station and see the relay | Low |
| Junction | Choose exposed or sheltered route | Moderate decision |
| Yard | Cross a timed hazard | High execution |
| Workshop | Recover and inspect equipment | Lower execution |
| Relay | Apply the acquired knowledge under time pressure | Higher decision |
| Exit | Verify success and leave | Release |

These labels describe design intent, not measured emotions. In play, the player might spend five minutes in a supposedly low-pressure workshop because the objective is unclear. The pace is partly authored and partly produced by the player.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences\|emotional pacing]] to explore experience goals and [[Game Design/Core Mechanics and Systems Design/Core Gameplay Loops and Progression\|gameplay loops]] to trace the activities actually happening.

## Authored and adaptive pacing

Authored pacing relies on placement, sequence, triggers and other planned conditions. Adaptive pacing uses game state to change the timing or availability of events. Many games use both.

Michael Booth's 2009 presentation *The AI Systems of Left 4 Dead* describes the game's approach to changing threat populations in response to estimated survivor intensity. The system's internal estimate is not a direct measurement of how a human feels. The relevant lesson is that the game can regulate when threats appear instead of placing every encounter at fixed points.

An adaptive system needs bounds. A recovery period that spawns threats immediately when a player opens the inventory can punish necessary management. An encounter manager must respect available spawn locations, progression and the rules for fair warning.

## Design transitions

A doorway can conceal a threat until the player crosses it. A window can preview a destination. A long climb can give time to reflect or decide, but it may become tedious on the fifth visit. Think about how transitions work on repeat play, on failure and on the return journey.

Avoid prescribing a rest beat at a universal time interval. Test how long the actual activities take, how many interruptions occur and whether the intended change in demand is noticeable.

## Measure recovery opportunity rather than empty rooms

Consider two hypothetical versions of the same route. Both require 30 seconds of active hazard crossing and 20 seconds of safe travel. The hazards don't follow the player into a safe section. The first route groups three ten-second crossings together. The second alternates the crossings with two ten-second safe sections.

| Route | Activity sequence |
|---|---|
| A | Hazard 10, hazard 10, hazard 10, safe 20 |
| B | Hazard 10, safe 10, hazard 10, safe 10, hazard 10 |

Both take 50 seconds in the planned traversal. A requires 30 continuous seconds under the hazard, while B requires at most ten. The 20 seconds of safety in A come after all three hazards. In B, the same total provides two opportunities to recover before the final hazard.

If a recovery action requires 12 uninterrupted seconds, B's individual safe sections aren't long enough. More frequent breaks aren't automatically more useful breaks. Check which actions can actually be completed during them.

These numbers describe an authored schedule with fixed durations, not measured player intensity. Use [[Game Design/Procedural Content Design/Procedural Pacing and Difficulty|procedural pacing]] to investigate the same constraint when the sequence can vary.

## Exercise: plot the real sequence

Record a playthrough of a small level. Mark activity changes, pauses, damage, retries and navigation errors against time. Compare those events with the planned beat table. Where did the player spend longer than expected? Was that time spent making interesting decisions or recovering from a problem? Choose one change that affects the transition between two beats.


## Account for overlapping demands at an encounter transition

A player completes a combat room and enters a traversal section. The combat encounter stops spawning enemies, but an existing enemy continues pursuing the player into the next area. The pacing plan describes the traversal section as a recovery beat. The actual player may experience both demands simultaneously.

Record the active requirements rather than assigning one intensity value to each room.

| Interval | Combat demand | Navigation demand | Recovery opportunity |
|---|---|---|---|
| Final combat exchange | High | Low | Limited |
| Exit while pursued | Active | Increasing | Limited |
| Safe traversal section | None | Moderate | Depends on traversal |
| Sheltered landing | None | Low | Available |

The table represents a proposed encounter sequence, not measured player emotion. The important question is whether the second activity begins before the previous demand ends.

If the intended experience is a clean transition, consider a pursuit boundary, an encounter resolution condition or a safe place where the player can choose to stop. If overlapping pressure is intentional, ensure the player has already learned the traversal mechanic under less demanding conditions.

Inspect the fastest and slowest legitimate exits from the combat room. A player who leaves early may carry more threats into the next section than one who clears every enemy. Check checkpoint recovery as well, because restarting mid-transition might produce a different set of active demands.

Use [[Game Design/Level and Encounter Design/Encounter Design and Composition|encounter composition]] and [[Game Design/World Design and Environmental Systems/World Pacing and Travel|world pacing]] to evaluate transitions at the appropriate scale.

## Account for the pacing cost of retrying a section

The first successful traversal of a level is only one possible pacing sequence. Players who fail may repeatedly experience the approach, anticipation and recovery content surrounding the challenge.

Consider a fictional hazard room with a 25-second approach from the checkpoint, an 8-second crossing and a 5-second reset after failure. Assume a failed attempt consumes the entire crossing duration, the player must repeat the approach, and the successful attempt has no reset cost.

| Failed attempts before success | Approach time | Crossing time | Reset time | Total time |
|---:|---:|---:|---:|---:|
| 0 | 25 s | 8 s | 0 s | 33 s |
| 1 | 50 s | 16 s | 5 s | 71 s |
| 3 | 100 s | 32 s | 15 s | 147 s |

Move the checkpoint to a safe position immediately before the crossing. Keep the initial approach and the same reset duration, but assume subsequent attempts require no repeated approach. Three failures followed by success now take 25 + 32 + 15 = 72 seconds.

The change removes 75 seconds of repeated travel without changing the hazard or its execution requirement. Whether that is desirable depends on what the approach does. It may establish a meaningful preparation decision, let players gather resources or deliberately contribute to the cost of failure. If it does none of those things, repeating it may interrupt practice without creating useful play.

Record time from failure to the next meaningful attempt, not only the total duration of a completed level. Test different failure positions and checkpoint states, including whether important preparation choices and accessibility settings are preserved.

See [[Game Design/Level and Encounter Design/Playtesting and Iterating on Levels|level playtesting]] for recording retries and [[Game Design/Core Mechanics and Systems Design/Productive Failure and Experimentation|productive failure]] for evaluating the information and costs associated with another attempt.

## Further reading

- Michael Booth, [*The AI Systems of Left 4 Dead*](https://cdn.cloudflare.steamstatic.com/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf) (AIIDE 2009).
- Christopher W. Totten, [*An Architectural Approach to Level Design*](https://www.routledge.com/Architectural-Approach-to-Level-Design-Processes-and-Experiences/Totten/p/book/9781351116305), second edition (2019).
- Robert Yang and collaborators, [*The Level Design Book*](https://book.leveldesignbook.com/), [pacing chapter](https://book.leveldesignbook.com/process/preproduction/pacing).

At a larger scale, [[Game Design/World Design and Environmental Systems/World Pacing and Travel\|world pacing]] builds rhythms between travel, discovery, encounters and recovery.

## Measure the usable recovery interval across a route

A corridor between encounters is not automatically a recovery beat. Consider a player leaving a fight at second 20, reaching the next fight at second 32, and remaining exposed to a pursuing enemy until second 25. If the player can recover only when not threatened, the usable interval is seven seconds rather than twelve.

| Event | Time |
|---|---:|
| Leave encounter | 20 s |
| Pursuit ends | 25 s |
| Next threat begins | 32 s |

If a healing action needs two uninterrupted seconds and takes no additional setup time, at most three complete heals fit in that seven-second interval. A traversal challenge occupying seconds 27 through 30 would split the usable windows into two seconds each, allowing at most two complete heals if healing and traversal are mutually exclusive.

Check the fastest legitimate route as well as the slower exploratory route. If a minimum recovery opportunity is an intended requirement, test it against the shortest supported transition and any threats that can carry over.

The calculation is a capacity bound, not a prediction of player behavior. Players may spend the interval navigating, inspecting rewards or planning instead. See [[Game Design/Combat Design/Combat Encounter Pacing|combat pacing]] and [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry|spatial metrics]].
