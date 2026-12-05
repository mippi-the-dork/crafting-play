---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/world-pacing-and-travel/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on shaping the rhythm between destinations and activities.

The player leaves a difficult encounter, crosses an open field and hears machinery before reaching the next region. Nothing has attacked them for a while, but the journey still has a role.

Pacing at world scale concerns the rhythm between travel, preparation, discovery, pressure and recovery. You can't control the sequence as tightly as in a linear encounter when players choose their own routes.

## Create useful variation

| Travel beat | Possible function |
|---|---|
| Departure | Establish goal, direction and preparation. |
| Approach | Preview destination, introduce route decisions. |
| Quiet interval | Recover attention, appreciate space or plan. |
| Interruption | Introduce an encounter or a reason to detour. |
| Arrival | Establish orientation and the next activity. |

These aren't mandatory steps. Some activities should be uninterrupted. Don't fill every stretch of road with a fight just to raise density.

## Account for player choices

If the player travels at twice the expected speed, they'll see less of the approach and may trigger several events quickly. If they explore slowly, a repeated ambient event can become tiresome. Use [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]] and [[Game Design/World Design and Environmental Systems/World Density and Content Distribution\|content distribution]] to reason about those conditions.

A world-level director can manage pressure, but avoid making every quiet moment a trigger to spawn another encounter. Protect recovery intervals and authored scenes. See [[Game Design/AI and NPC Behavior Design/AI Directors and Encounter Pacing\|AI directors]] and [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity\|spatial pacing]] for related design work.

## Test the journey at different movement speeds

A path has a 100-meter approach before a player reaches the place where an encounter begins. The route is flat and movement speed is assumed to remain constant.

| Movement speed | Time to encounter |
|---:|---:|
| 2 m/s | 50 s |
| 5 m/s | 20 s |
| 10 m/s | 10 s |

If the approach contains a 15-second radio message, the fastest player can reach the encounter before the message finishes. The slower player may have 35 seconds with no further activity after the message.

Decide which part needs to be tied to travel distance, which needs to be tied to time and which can continue during the next activity. If the message contains essential information, protect access to it without unnecessarily blocking the player's movement.

Map a route as a series of opportunities to notice, decide, recover and act. Use distance to place the opportunities, then actual play traces to judge how long they last. The same route can feel different on the return trip once the player understands it.

See [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]], [[Game Design/Narrative and Quest Design/Objective Design and Communication\|Objective Design and Communication]] and [[Game Design/AI and NPC Behavior Design/AI Directors and Encounter Pacing\|AI Directors and Encounter Pacing]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
