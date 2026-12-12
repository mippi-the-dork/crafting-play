---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-affordances-and-smart-objects/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on making world interactions usable by non-player agents.

A civilian wants to sit at a bench. It needs more than a position. It needs to know whether the bench is usable, how to approach it, what action to perform and what happens if someone else is already sitting there.

A smart object is one common name for a world object that exposes useful interaction information to agents. Specific engine implementations vary.

## Define the interaction contract

| Property | Example |
|---|---|
| Action | Sit, inspect, repair or operate. |
| Requirements | Agent type, state and access. |
| Entry | Valid approach position and orientation. |
| Occupancy | Number of available slots and reservation rule. |
| Execution | Motion, duration and state changes. |
| Exit | Completion, cancellation, interruption or object removal. |

A reservation claims a shared slot before an agent starts using it. Define when the claim expires or is released. If an agent dies during approach, the slot shouldn't remain occupied forever.

### Separate the slot from the approach

Imagine a workshop with one usable workbench slot and two possible approach points. A worker can enter from either side, but the interaction still has a capacity of one. Two approach points do not create two simultaneous users.

When an NPC selects the bench, check its role, capabilities, slot availability and the ability to reach an acceptable approach. The reservation prevents another agent from committing to the same slot while the first travels. It doesn't establish that the first agent has arrived or that its animation can safely begin.

| Event | Expected ownership |
|---|---|
| A reserves slot | A owns reservation |
| B reaches unoccupied approach | B cannot use reserved slot |
| A loses its route and cancels | Slot released |
| B obtains a new claim | B owns reservation |
| A's old arrival callback occurs | B's claim remains valid |

The last case is particularly important when asynchronous movement completes after cancellation. Treat the reservation identity as part of the action contract. A previous owner cannot release or consume another owner's claim.

Specify whether reservations expire, when they are renewed and how a waiting agent chooses an alternative. A long reservation can keep a useful object unavailable without any character visibly occupying it. Expose the owner, age and current activity in debug views. Design the policy around meaningful use of the space rather than requiring every NPC to wait indefinitely for its preferred object.

## Reuse interactions without flattening behavior

Different NPCs can use the same workstation for different reasons. Their decision system chooses it, while the object's interaction contract defines what is possible. That lets designers author new locations without adding unique decision branches for every chair or machine.

Don't equate an object being loaded with its availability. A broken station, locked room or already reserved slot may be invalid. Test simultaneous agents, cancellation and changes while moving toward the object.

Use [[Game Design/AI and NPC Behavior Design/Goal-Oriented Planning\|planning]] for actions that contribute to goals, [[Game Design/AI and NPC Behavior Design/NPC Routines and Schedules\|routines]] for everyday use and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] for shared behavior contracts.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Treat availability, reservation and use as different states

A bench has one interaction slot. Two NPCs decide to sit at the same time. The first valid claim reserves the slot. The second NPC should choose a different eligible slot or wait under a declared policy.

```mermaid
flowchart TD
    A["Available slot"] --> B["Reserved by agent"]
    B --> C{"Approach and requirements valid?"}
    C -->|Yes| D["In use"]
    C -->|No| E["Release reservation"]
    D --> F["Finish or cancel use"]
    F --> E
    E --> A
```

The return to Available assumes the object still exists and meets its availability rules. A broken bench should remain unavailable after the claim is released.

| Event | Expected outcome |
|---|---|
| Agent reserves | Other agents cannot claim that slot |
| Agent fails approach | Release claim |
| Object becomes invalid | Cancel or safely end interaction |
| Agent completes | Apply the intended effect once |
| Old cancellation arrives | Do not release a newer agent's claim |

Give each accepted reservation an identity. If A's movement request is cancelled after B has already obtained a new reservation, A's late cleanup must not free B's slot.

The agent owns the decision to use the bench. The interaction contract owns the requirements and outcome. Work with engineering and animation on entry points, alignment and interruption behavior. Verify the claim record as well as the visual animation. See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|Gameplay State Ownership and Lifecycles]] and [[Game Design/Multiplayer Design/Shared Objectives and Resources\|Shared Objectives and Resources]].

## Test contested ownership

A bench with one usable slot is a useful test fixture because two characters can see the same opportunity, even though only one can occupy it. Give each successful claim a distinct reservation identity. An actor that previously held the slot must not be able to release a newer reservation through a delayed callback.

For this exercise, only the owner can begin using or release a reservation. A reservation expires if the actor hasn't begun using the object within the permitted approach time. Active use has a separate interruption policy.

| Event | Expected slot state |
| --- | --- |
| NPC A claims | Reserved by A, claim 1 |
| NPC B attempts to claim | Reserved by A, claim 1 |
| A cancels its approach | Available |
| B claims | Reserved by B, claim 2 |
| A's delayed release arrives | Reserved by B, claim 2 |
| B fails to arrive before expiry | Available |
| A claims again | Reserved by A, claim 3 |
| Bench is destroyed | Unavailable, claim 3 invalidated |

Don't treat failure to claim as failure to find any useful activity. B may seek another bench, wait where appropriate or choose a different activity. The fallback should make sense for the character and avoid a tight loop of repeated attempts.

> [!WARNING] Discovery is not ownership
> Finding an available affordance and committing to it are separate operations. Two actors may receive the same discovery result before either has claimed the slot.

### Reservation test card

```
Object and slot:
Eligible actors:
Claim identity:
Approach timeout:
Active use interruption:
Fallback if denied:
Expected state after destruction:
Evidence of leaked ownership:
```

Run the trace with actors arriving in reversed order. Repeat it after saving and restoring a relevant world state if reservations survive a save. An animation playing on an actor isn't sufficient evidence of a valid claim. Inspect the slot owner and the actor's activity together.

See [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|group coordination]] for situations where the resource is a permission to act rather than a physical place.


## Compare reservation time with useful occupancy

A fictional service counter has one slot. Each agent takes two beats to approach it and two beats to use it. A claim acquired at the beginning of beat one reserves the slot during approach and use; it is released at the end of beat four. A second agent requests the slot at the beginning of beat two.

| Beat | Slot state | First agent | Second agent |
|---:|---|---|---|
| 1 | Reserved | Approach | Ordinary work |
| 2 | Reserved | Approach | Request denied |
| 3 | In use | Service | Ordinary work |
| 4 | In use until end | Service completes | Ordinary work |
| 5 | Reserved again | Ordinary work | Approach begins |

Only two of the first four beats involve visible service, but all four occupy the slot's claim capacity. Under identical uninterrupted demand and immediate reassignment, the slot can complete one service every four beats, not one every two.

If the approach takes four beats instead of two, the cycle becomes six beats. The visible service duration hasn't changed, but reservation throughput has. This may explain why a busy settlement has idle-looking objects and many agents unable to use them.

An alternative policy might reserve only on arrival. That can improve utilization when approach times are long, but multiple agents may travel to the same slot and discover that it has been taken. Compare wasted travel, waiting, visible congestion and service completion rather than assuming either policy is always better.

See [[Game Design/AI and NPC Behavior Design/NPC Routines and Schedules|routine scheduling]] and [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence|rates and time]].
