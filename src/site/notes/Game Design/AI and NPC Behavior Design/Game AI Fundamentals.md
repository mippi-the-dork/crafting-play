---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/game-ai-fundamentals/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on designing NPC behavior for the player experience.

A guard who always finds the player may be very good at winning. They may also be terrible at creating interesting stealth gameplay. Game AI isn't a contest to make the smartest possible opponent.

Game AI refers here to the systems that select and execute behavior for non-player agents and other game-controlled systems. An NPC (non-player character) might be an enemy, companion, merchant, animal or background resident. Not every NPC needs complex decision-making. This section isn't about generating artwork or writing dialogue with large language models.

## Start with the intended behavior

| Agent | Experience goal |
|---|---|
| Guard | Readable threat with opportunities for avoidance. |
| Companion | Useful support without taking over the player's decisions. |
| Merchant | Reliable service and believable reactions. |
| Wildlife | Recognizable movement and response to threats. |

Design behavior as something the player interacts with. What does the agent notice, what does it try to do, what information does it communicate, and how can the player respond?

### Distinguish competent behavior from useful behavior

Imagine a training robot whose job is to teach the player to recognize a warning and relocate before a pulse. The robot can select from several marked zones. An agent that always selects the player's destination at the last possible moment may be very effective at preventing escape, but it cannot teach the intended rule.

Instead, decide when the robot commits to a zone and what information it is allowed to use. In one version it selects a zone, announces it and cannot change that choice before the pulse resolves. In another version it can select a new zone if the player moves during the warning. The second version asks a different question even though the animation and nominal attack strength remain the same.

Build the first version with a simple scripted selection. Once the player-facing decision works, replace the script if the encounter genuinely needs greater variation. Use the same commitment and feedback contract in both implementations.

The sophistication of the selection system is a production decision. The predictability, variety and difficulty of the resulting activity are design decisions. A simple rule can support more interesting play than a complicated system if it creates the right relationship between information, choices and consequences. Evaluate that relationship before requesting additional architecture.

## Separate the components

A typical decision system receives information, evaluates possible actions, selects one, attempts to execute it and reports the result. These parts may be implemented together or in separate systems.

A decision to move to cover is different from finding a route there. Finding a route is different from physically following it. If an enemy never reaches cover, don't assume the decision is wrong until you check each stage.

Use [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|perception]], [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture\|decision architecture]] and [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|navigation]] to develop those layers. The [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|Gatehouse Watch]] exercise gives a small original behavior model to test.

Steve Rabin's edited [*Game AI Pro* series](https://www.gameaipro.com/) contains practitioner chapters on behavior, navigation and decision systems. It offers a range of approaches, not a single universal solution.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Design intelligence around the experience

Imagine an enemy archer standing on a balcony. It could mathematically predict where the player will move and aim at that point every time. That might be useful for testing projectile accuracy. It could also eliminate a player's ability to learn and avoid the attack.

A better gameplay contract might let the archer track the player during wind-up, commit to an aim direction before releasing the arrow and recover after the shot. The player can read the commitment and react. The archer's imperfection comes from a deliberate rule, not unreliable code.

| Design question | Archer example |
|---|---|
| What does the NPC know? | Current visible target and last confirmed location |
| What can it do? | Aim, shoot, reposition and seek protection |
| When does it commit? | Aim locks near the end of wind-up |
| What can the player do? | Break sight, dodge, close distance or interrupt |
| What if the action fails? | Recover or choose a valid alternative |

If a player runs behind a pillar just before release, decide whether the archer fires at the committed location or cancels. Both can work, but they teach different rules.

There's a difference between intelligence and the appearance of intelligence. A few consistent responses with strong animation and level context can sell a believable character. An elaborate planner that repeatedly changes its mind may not.

See [[Game Design/Combat Design/Attack Timing and Commitment\|Attack Timing and Commitment]] for the player's response windows and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] for communicating an NPC's state. Design the simplest behavior that supports those opportunities, then expand it when playtests expose a real need.

## Exercise: find the earliest incorrect result

An enemy chooses cover but stops beside a wall. Establish four observations before requesting a more sophisticated decision system: whether the enemy knows the cover exists, whether it selected the cover, whether a route was found, and whether locomotion reached the destination.

| First unexpected result | Investigate |
|---|---|
| Cover unknown | Perception or authored knowledge |
| Cover known but not selected | Decision conditions or priorities |
| Selected but unreachable | Navigation or destination eligibility |
| Route found but movement stalls | Movement execution |

This is a diagnostic sequence, not an architecture requirement. Reproduce the behavior with a simple fixture and inspect the first incorrect result. See [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging|AI debugging]].


## Distinguish a predictable rule from a predictable sequence

A fictional maintenance robot inspects one of three stations per beat. Its rule is to select the station with the highest reported need, breaking ties in alphabetical order. A station's need is reduced to zero when inspection completes. For this small fixture, inspection completes within the same beat, reports are accurate, and new needs are added before selection on the next beat.

| Beat | New need added (A, B, C) | Need before selection | Selected | Need after inspection |
|---:|---|---|---|---|
| 1 | 2, 1, 0 | 2, 1, 0 | A | 0, 1, 0 |
| 2 | 0, 0, 3 | 0, 1, 3 | C | 0, 1, 0 |
| 3 | 1, 0, 0 | 1, 1, 0 | A | 0, 1, 0 |

The robot follows a consistent rule without repeating a fixed itinerary. Changing the reported needs can alter the next selection without changing the underlying behavior. A player who can influence those needs might learn how to redirect the robot.

The tie rule also has a consequence: if A receives one new need every beat, B may remain unattended indefinitely. If eventual service is important, specify an additional requirement such as waiting priority or a maximum acceptable delay. Don't introduce randomness merely to conceal the starvation problem.

Test the expected behavior with controlled changes to the input conditions before investing in a more complicated selection system. Use [[Game Design/AI and NPC Behavior Design/Utility-Based AI|utility selection]] and [[Game Design/AI and NPC Behavior Design/NPC Routines and Schedules|NPC schedules]] to develop the alternatives.
