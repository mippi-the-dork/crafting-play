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

## Plan what happens when a routine is interrupted

A shopkeeper is meant to open a shop in the morning. The player blocks the path between home and shop. Does the NPC wait, choose a different route, skip the task or move to a safe location off-screen when nobody is observing?

Define the intended experience first. A quest contact who must be available to complete an objective has different recovery needs than an optional ambient character. If the shop is closed, communicate why and when another opportunity exists. Avoid making a mandatory quest silently impossible.

Try blocking the route before the NPC leaves home, while they are traveling and after they reach the shop. Check what happens during save and reload. [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|navigation]] covers the movement rules, and [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest dependencies]] helps distinguish a missed appointment from a progression blocker.


For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
