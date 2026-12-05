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

## Preserve a world change outside the loaded area

The player repairs a bridge while the distant mill area is unloaded. The repair must still affect which route is available when the mill is loaded.

| Situation | Required result |
|---|---|
| Both endpoints loaded | Both directions update to the repaired state. |
| Only ridge loaded | Record repair and update loaded objects as needed. |
| Mill later loads | Reconstruct its route access from the recorded fact. |
| Save after repair, then load | Same available connection as before saving. |

Don't rely on a message sent to the mill's local bridge representation if that object might not exist at the time. Engineering may choose a shared state store, a durable event or another appropriate approach. The design contract is that the repair survives and the views of the route agree.

Fast travel makes the order especially visible. If the player arrives at an area before its collision, hazardous state or required interactions are ready, they can fall through geometry or interact with the wrong version of the world. Define a readiness condition for arriving in play instead of assuming that a visible environment is sufficient.

Test immediate return, rapid repeated crossings of a loading boundary, and loading directly into each endpoint. See [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|Environmental State and Persistence]] and [[Game Design/Technical Game Design/Performance-Aware Gameplay Design\|Performance-Aware Gameplay Design]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

[[Game Design/Technical Game Design/Performance-Aware Gameplay Design\|Performance-aware design]] helps define representative loads and acceptable degradation. [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|State lifecycles]] distinguishes unloaded objects from lost state.
