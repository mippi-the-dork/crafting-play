---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/input-buffering-and-forgiving-mechanics/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on protecting player intent around narrow timing and spatial boundaries.

A player presses jump a little early and the character doesn't jump. They press again too late and fall. The player knows exactly what they want to do. The question is how strict the game should be about the timing.

Forgiving mechanics make reasonable allowances for imperfect execution. They don't need to remove the decision or intended challenge.

## Separate the timing rules

| Technique | What it does | Failure to watch for |
|---|---|---|
| Input buffer | Retains a request briefly until it becomes legal. | Stale requests trigger after the player has changed intent. |
| Coyote time | Permits a jump shortly after losing valid ground support. | Visible jumps from far beyond a ledge or unintended extra jumps. |
| Corner correction | Tries a small legal displacement around a collision edge. | Passing through blockers or changing intended routes. |
| Landing assistance | Helps resolve a near miss under documented conditions. | Snapping to a platform the player didn't intend to reach. |

Maddy Thorson discusses several of these techniques in *Celeste & Forgiveness*, including timing allowances, adjustments to the jump peak and corner handling. The appropriate thresholds depend on your game.

## Define the boundaries

Suppose the game allows a jump within 0.10 s after stepping off solid ground, and retains a pressed jump for up to 0.12 s before landing. These are example values, not universal defaults. Decide whether the exact boundary counts, whether release cancels a buffered request, which ground types qualify and whether a consumed request can execute more than once.

If a character jumps normally, it should not gain a second jump simply because coyote time still has time left on its timer. Consume the relevant permission when jumping. Clear requests when a context changes if the request is no longer meaningful.

Use time rather than a number of rendered frames unless frames are explicitly the game's timing unit. A 60 Hz simulation tick is not necessarily a displayed frame. Define the order of input handling, state updates and collision events for requests arriving during the same tick.

Treat each pressed request as a single operation. This simplified input buffer trace does not add a second jump or bypass the character eligibility rule.

```mermaid
flowchart TD
    A["Jump pressed"] --> B{"Jump legal now?"}
    B -->|Yes| C["Jump and consume"]
    B -->|No| D["Retain request briefly"]
    D --> E{"Expired or canceled?"}
    E -->|Yes| F["Discard"]
    E -->|No| G{"Jump now legal?"}
    G -->|Yes| C
    G -->|No| E
```

## Preserve deliberate commitment

A precision platformer might use forgiving jump timing while still demanding accurate routes. A combat game might buffer attacks but intentionally refuse a dodge during part of a committed swing. The key is defining the action's rules and helping the player understand when their request was accepted.

Test just before, on and just after each threshold. Try held input, release, repeated presses, landing and stepping off a ledge. Test in the context of the other two Cs: assistance cannot compensate for a camera that hides the platform or an input mapping that turns the character unexpectedly.

The [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practicum\|Switchback Yard]] exercise includes a small tick-based input timing model. See [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|game feel]] and [[Game Design/Combat Design/Attack Timing and Commitment\|attack timing]] for other applications.

## A boundary experiment

In a fixed tick model, an input submitted on tick 1 with an inclusive lifetime of 3 ticks remains valid through tick 4. If the action first becomes available on tick 4 it executes once. A press on tick 0 expires before tick 4. If the order of processing is reversed and eligibility is checked before reading new inputs, a press on the final legal tick might behave differently.

Write the processing order into the rule, not just a numeric buffer duration. [[Game Design/Core Mechanics and Systems Design/Game Feel Practicum\|Signal Bench]] compares four versions of the same action, separating buffer lifetime and presentation delay. It is a useful test of whether a generous mechanic and a responsive-looking one are being confused.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

[[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Simulation clocks and timing]] help define what happens when several inputs or expirations share a simulation step.
