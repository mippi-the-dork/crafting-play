---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/interiors-exteriors-and-vertical-worlds/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on connecting spaces that differ in scale, access and orientation.

A city street may connect to a shop, an underground tunnel and a rooftop. These are different spaces, but players understand them as one place if the connections make sense.

The world graph needs to represent vertical and layered relationships as well as horizontal roads. Two rooms that appear adjacent on a map may not connect if one is above the other.

## Plan thresholds

| Connection | Common issue |
|---|---|
| Street to building | Door interaction, camera transition, NPC access. |
| Stairs or elevator | Orientation, access state, interrupted movement. |
| Underground route | Map layer, return route, communication of depth. |
| Rooftop access | Character capabilities, sightlines and fallback routes. |

A physical entrance can be a continuous walk, a loading transition or an abstract selection. Each creates different expectations. If a player exits a building through a door they entered, preserve the expected return location and context.

## Keep the space understandable

Use vertical landmarks, floor identifiers and views between layers where possible. A map can show several levels, but labeling them badly may make navigation worse than no map.

Check camera collision and movement clearance at thresholds. The character may fit through a narrow entrance but the view may be obstructed. Agree which NPCs can use each link, whether companions follow and what happens when a chase crosses it.

See [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|camera obstruction]], [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metrics]] and [[Game Design/World Design and Environmental Systems/World Streaming and Simulation Boundaries\|streaming boundaries]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
