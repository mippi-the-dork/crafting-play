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
