---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/player-movement-fundamentals/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on movement as a set of choices rather than just a speed value.

Movement creates time, distance and opportunity. A player deciding whether to retreat, jump a gap or cross an exposed corridor relies on an expectation of how their character moves.

Start with the intended decisions. If dodging hazards is the game, rapid direction changes may matter more than top speed. If you're driving a truck through mud, preserving momentum might be the interesting part.

## Define the basic quantities

| Quantity | Meaning | Example unit |
|---|---|---|
| Position | Where a subject is. | m or cm |
| Velocity | How quickly position changes, including direction. | m/s |
| Speed | Magnitude of velocity. | m/s |
| Acceleration | How quickly velocity changes. | m/s² |
| Turn rate | How quickly facing or another defined orientation changes. | degrees/s |
| Displacement | Change in position, including direction. | m |

Choose and document a project's units. When converting meters to centimeters, multiply distances, speeds and linear accelerations by 100 if the time unit remains seconds. Don't multiply angles by 100.

Movement can be constrained to a plane, a rail, a grid, a surface or a volume. A player's input may represent a direction, target position, steering torque or discrete tile choice. These models aren't interchangeable.

## Separate requests from results

The player holds right. A movement system resolves a requested direction, checks whether the action is allowed, updates motion and handles collisions. The result might be movement to the right, a slide along an angled wall or no movement at all. The feedback needs to make the result understandable.

On a sloped surface, decide whether speed means horizontal speed or distance traveled along the surface. The difference affects time and apparent speed. On a moving platform, decide how velocity is inherited when the player jumps or steps off.

Test at the extremes of the behavior as well as in normal play. Can the character stop at the edge of a cliff? Are narrow corners usable at top speed? Does motion feel consistent when the camera rotates? Use [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum\|acceleration and braking]], [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|locomotion states]] and [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]] to connect these choices.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].
