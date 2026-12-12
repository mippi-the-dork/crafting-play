---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/input-buffering-and-forgiving-mechanics/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on protecting player intent around narrow timing and spatial boundaries.

A player presses jump a little early and the character doesn't jump. They press again too late and fall. The player knows exactly what they want to do. The question is how strict the game should be about the timing.

Forgiving mechanics make reasonable allowances for imperfect execution. They don't need to remove the decision or intended challenge.

## Separate the timing rules

| Technique | What it does | Failure to watch for |
|---|---|---|
| Input buffer | Retains a request briefly until it becomes legal. | Stale requests trigger after the player has changed intent. |
| Coyote time | Permits a jump shortly after losing valid ground support. | Visible jumps from far beyond a ledge or unintended extra jumps. |
| Corner correction | Tries a small legal displacement around a collision edge. | Passing through blockers or changing intended routes. |
| Landing assistance | Helps resolve a near miss under documented conditions. | Snapping to a platform the player didn't intend to reach. |

Maddy Thorson discusses several of these techniques in [*Celeste & Forgiveness*](https://maddymakesgames.com/articles/celeste_and_forgiveness/index.html), including timing allowances, adjustments to the jump peak and corner handling. The appropriate thresholds depend on your game.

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

### Define what a buffered request is allowed to cross

Imagine a jump requested during landing recovery. The buffer remains valid for three ticks after submission, inclusive. The player presses at tick 10, and normal jumping becomes available at tick 13. Under this fixture, execute once on tick 13. If jumping instead becomes legal at tick 14, the request has expired.

Now introduce a mode change at tick 12. The player enters an interaction where the same physical button confirms an object selection. Do not reinterpret the queued jump as a confirm request. A buffer belongs to an intended action and an agreed context, not just a button.

There are cases where retaining the jump across the mode change is desirable. For example, a short landing animation may use a different context while still accepting the next jump. Specify the allowed handoff explicitly rather than clearing all buffers or preserving all of them. Test the old action becoming legal after the new activity ends. A request invalidated on entry must not reappear when the previous context returns.

## Preserve deliberate commitment

A precision platformer might use forgiving jump timing while still demanding accurate routes. A combat game might buffer attacks but intentionally refuse a dodge during part of a committed swing. The key is defining the action's rules and helping the player understand when their request was accepted.

Test just before, on and just after each threshold. Try held input, release, repeated presses, landing and stepping off a ledge. Test in the context of the other two Cs: assistance cannot compensate for a camera that hides the platform or an input mapping that turns the character unexpectedly.

The [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Switchback Yard]] exercise includes a small tick-based input timing model. See [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|game feel]] and [[Game Design/Combat Design/Attack Timing and Commitment\|attack timing]] for other applications.

## A boundary experiment

In a fixed tick model, an input submitted on tick 1 with an inclusive lifetime of 3 ticks remains valid through tick 4. If the action first becomes available on tick 4 it executes once. A press on tick 0 expires before tick 4. If the order of processing is reversed and eligibility is checked before reading new inputs, a press on the final legal tick might behave differently.

Write the processing order into the rule, not just a numeric buffer duration. [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|Signal Bench]] compares four versions of the same action, separating buffer lifetime and presentation delay. It is a useful test of whether a generous mechanic and a responsive-looking one are being confused.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

[[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Simulation clocks and timing]] help define what happens when several inputs or expirations share a simulation step.

## Don't confuse forgiveness with repeated execution

Imagine an attack button that can buffer the next attack during recovery. A player presses it once, then holds it until the attack ends. They should get one queued attack if that is the intended rule, not a whole combo unless holding is explicitly supported.

Think of a pending request as a small record with its action, source context, creation time and expiration. Keep the acceptance decision separate from the arrival event. If the action is accepted, consume the request as part of the same authoritative operation, even if the resulting animation later gets interrupted. A failed acceptance must not silently become a successful execution.

| Boundary case | Design decision |
|---|---|
| Pending request becomes eligible exactly at expiration boundary | Define inclusive or exclusive time comparison; handle a new press separately. |
| Two valid actions arrive together | Define priority or replacement. |
| Action denied by lack of resource | Drop it or retain until expiry, with readable feedback. |
| Controller context changes | Clear or explicitly transfer the request. |
| Pause or slow motion | Specify simulation time or real time. |

## Decide what a second press means

Suppose an action first becomes legal on tick 6, and the buffer has an inclusive lifetime of three ticks. The player presses at tick 2, releases, then presses again at tick 4.

If the latest press replaces the earlier one, the second request expires at tick 7 and executes at tick 6. If the first request is retained without replacement and the second press is discarded while that request is pending, it expires after tick 5 and neither press executes. Both rules can be implemented, but they serve different expectations.

| Input policy | Expected result |
|---|---|
| Latest press replaces | One execution at tick 6 |
| Retain first and discard subsequent presses | No execution |
| Queue both independently | First expires, second executes at tick 6 |

The last policy requires rules for multiple valid requests, consumption and any resource costs. Don't extend a request's expiry simply because the player continues holding the button unless that is the intended mechanic. See [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise|Signal Bench]].

A 100 ms window represents about six 60 Hz intervals or three 30 Hz intervals. That doesn't mean an implementation using a fixed number of rendered frames will behave consistently across both rates. Record time in a defined clock and test on different frame rates and update schedules.

Use [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|state transitions]] to define permissions and [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|the timing fixture]] to check exact boundaries. Forgiveness should hide incidental timing friction, not silently remove the commitment that makes a decision interesting.

## Preserve the target of a buffered interaction

A player presses Interact while facing a closed door during a short recovery animation. Before the request can execute, the character turns toward a nearby lever. Should the buffered request open the door or activate the lever?

| Policy | Result when facing changes |
|---|---|
| Capture target at press | Revalidate the original door |
| Resolve target at execution | Evaluate the newly faced lever |
| Cancel on target change | Reject the pending request |

The appropriate rule depends on what the input communicates. A button associated with an explicit door prompt is different from a general interaction command. Capturing the target does not grant permanent permission; the door might become locked or move out of reach before execution.

Test target destruction, range changes and replacement prompts during the buffer interval. Make the selected policy visible enough that the player can predict what their action will do.

See [[Game Design/Game UX UI and Accessibility Design/Player Interaction Design|interaction design]].
