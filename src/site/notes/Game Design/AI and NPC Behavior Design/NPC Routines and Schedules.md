---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/npc-routines-and-schedules/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on creating repeatable daily activity that supports gameplay and believable places.

An NPC walks to work every morning, but the player never sees the journey and only cares whether the shop is open. Simulating the entire day in detail may not be worth the cost.

## Start with observable routines

| Activity | Condition | Interruption |
|---|---|---|
| Work at mill | Work phase, station available. | Alarm, damage or urgent story event. |
| Travel to rest area | End of work phase. | Blocked route or urgent need. |
| Rest | Valid rest position. | Threat or next scheduled phase. |

Schedules specify expected activity over time. Needs or goals can modify the schedule. Decide what wins when an NPC is tired but a quest requires their presence.

## Handle absence and missed activities

If the world clock advances while a region is unloaded, the NPC may resume at an appropriate scheduled location instead of replaying every step. Preserve identity, quest state and any consequences that matter. A player returning after dark shouldn't see a character claim to have completed a task that was prevented by an alarm.

Define fallback when a workplace is destroyed or occupied. If two NPCs want the same seat, use a reservation or alternative. Don't have essential services disappear indefinitely without a recovery route.

Test transitions around time boundaries, waiting, travel and save restoration. Use [[Game Design/World Design and Environmental Systems/Time Weather and Environmental Cycles\|world cycles]], [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects\|smart objects]] and [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|simulation detail]].

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
