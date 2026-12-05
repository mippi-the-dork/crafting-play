---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-affordances-and-smart-objects/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on making world interactions usable by non-player agents.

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
