---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/world-streaming-and-simulation-boundaries/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on designing around loaded regions, changing simulation detail and transitions.

A player leaves a village, walks across the map and returns. The village might not have been fully simulated while they were away. That isn't automatically a problem. The important question is whether the game's promises remain true.

Streaming is loading and unloading portions of content as needed. Simulation detail determines which behavior is processed and at what fidelity. These are related decisions, but they're not the same.

## Agree on what happens outside the active area

| System | Possible treatment while distant |
|---|---|
| Visual props | Unload and restore from authored state. |
| NPC routine | Advance a schedule or simulate selected events. |
| Quest actor | Retain authoritative progress and necessary identity. |
| Hazard | Derive condition from state and time. |
| Unique dropped item | Persist its identity and valid location. |

The technical owners choose implementation, memory budgets and update strategy. Design specifies the behaviors that must remain consistent. Don't assume unloaded means nonexistent.

## Coordinate transition readiness

If the player can sprint, fast travel or fly into an area, check whether the arrival path can be prepared in time. Loading gates or presentation transitions may be necessary. Communicate blocked access and offer a valid recovery if arrival cannot complete.

Test rapid travel, turning back at boundaries, loading old saves and two regions changing simultaneously. Verify that NPCs, quests and environmental rules don't reset independently of their shared state. Use [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|persistence]] and [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|AI simulation budgets]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

[[Game Design/Technical Game Design/Performance-Aware Gameplay Design\|Performance-aware design]] helps define representative loads and acceptable degradation. [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|State lifecycles]] distinguishes unloaded objects from lost state.
