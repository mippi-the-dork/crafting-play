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

## Keep position, floor and exit identity separate

A mill has a ground floor, an upper loading platform and a flooded basement. A map marker at the same horizontal coordinates could refer to any of those spaces.

| Connection | Access | What to validate |
|---|---|---|
| Street to ground floor | Open door | Camera clears frame, return leads to street. |
| Ground floor to platform | Stairs | Wide enough for supported characters. |
| Ground floor to basement | Pump active | Obstruction and navigation agree. |
| Platform to street | Drop only | Safe landing, no accidental reverse route. |

Use a stable floor or space identifier in addition to a map position. If a player enters the mill through a loading transition, record which entrance was used instead of assuming the front door is the correct exit for every transition.

A vertical shortcut can be obvious to a spectator using a free camera but difficult to read at normal player height. Check the drop from the platform and the landing zone with the actual camera. If a companion can't use the drop, decide whether it follows by stairs, waits or reunites under a documented rule.

Try reaching the same objective from the upper platform and ground floor. The objective marker should not imply there's a path straight through the ceiling. See [[Game Design/Mathematics for Game Designers/Coordinate Systems and Reference Frames\|Coordinate Systems and Reference Frames]], [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|Camera Collision and Occlusion]] and [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|AI Navigation and Movement]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
