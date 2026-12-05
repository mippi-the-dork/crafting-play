---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/third-person-camera-design/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on follow, orbit, shoulder and target-aware cameras.

A third-person camera lets the player see the character and nearby space. That can make movement and combat easier to read, but it introduces another moving object that needs to fit into the world.

Start with the player activities rather than picking a fixed distance behind the character.

## Common third-person arrangements

| Arrangement | Useful for | Risk |
|---|---|---|
| Orbit | Inspecting surroundings independently of facing. | Camera rotation changes movement direction if controls are camera-relative. |
| Follow | Moving along routes with less camera management. | The camera can lag behind an important turn. |
| Over-the-shoulder | Aiming and interacting at a useful scale. | Blind side, wall interference and mismatch between aim and muzzle. |
| Target-aware | Keeping character and threat in view. | Losing target, hiding other threats or moving the view too aggressively. |
| Authored zone | Showing particular spaces or events. | Control changes and disorientation at boundaries. |

These arrangements can overlap. A free orbit camera might shift to an over-the-shoulder view while aiming.

## Design the camera rig

Establish a pivot point, camera offset, desired distance, rotation limits, follow behavior and obstruction response. The pivot is the point around which the camera orbits or from which its desired offset is calculated. It doesn't need to sit at the character's exact center.

Separate the desired position from the solved position after collision. A common approach uses a collision sweep (checking a shape along the proposed path) to keep the camera outside geometry. The designer needs to define what happens when the desired distance can't be achieved, rather than prescribing a particular engine component.

A shoulder switch may reveal more around an obstruction, but it also shifts sightlines and possibly aiming. Test near walls on both sides. If the crosshair moves across the target, decide whether to preserve aim or preserve the new framing.

## Lock-on and movement

When a target is locked, the camera may frame both the character and target. The character may face the target while strafing. If the target passes behind the character, the camera and control basis may rotate rapidly. Specify how fast the camera can follow, how to cancel and what happens when the target becomes occluded or invalid.

Use [[Game Design/Combat Design/Defense and Counterplay\|defense and counterplay]] to decide which threats need to remain readable. Use [[Game Design/Camera Movement and Traversal Design/Camera Assistance and Player Control\|camera assistance]] and [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|obstruction handling]] to define how automatic behavior interacts with manual input.

Walk through narrow passages, close walls, large enemies, moving platforms and rapid reversals. A third-person camera that feels great in a test arena may fail the moment the player enters a small room.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].
