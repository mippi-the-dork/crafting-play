---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/player-movement-fundamentals/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on movement as a set of choices rather than just a speed value.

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

## Choose how the player commands motion

Not every movement controller needs physics-like acceleration. A grid-based tactics game may accept a destination and resolve one tile at a time. A platformer may set horizontal velocity directly. A vehicle may accept steering and throttle and let its velocity respond over time.

| Model | Player commands | Design question |
|---|---|---|
| Direct velocity | Desired direction and speed | How immediate should a reversal be? |
| Acceleration | Change in speed or direction | How much motion should persist after release? |
| Facing and steering | Heading changes | Can motion and facing differ? |
| Destination | Target point or tile | Can the player cancel or replan en route? |

A movement request can be partially fulfilled rather than rejected outright. For instance, movement into a wall may resolve to motion along its surface. This does not imply that rejected input is buffered for later execution. Test sliding along both shallow and steep approach angles. The same input should remain understandable when the contact changes.

For a moving platform, suppose it travels east at 2 m/s and the character runs east relative to it at 3 m/s. Their world speed is 5 m/s while those velocities stay constant. If the jump inherits all platform velocity, the initial horizontal world speed is also 5 m/s. If it inherits none, the initial value is 3 m/s. Those are two example rules, not automatic engine behavior. The same platform can become a moving launch pad under one rule and a simple transport under another.

Use [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum\|momentum]] and [[Game Design/Camera Movement and Traversal Design/Jump Design and Trajectories\|jump trajectories]] to explore the consequences.

## Decide what full input means

A keyboard player holds forward and right. If each axis independently requests 4 m/s, the resulting diagonal speed is about 5.66 m/s. If the design calls for a maximum planar speed of 4 m/s in any direction, clamp the length of the input vector to 1 before multiplying it by speed. Don't normalize every nonzero analog input, or a slight stick movement will command full speed.

| Input (right, forward) | Requested speed after clamp |
|---|---:|
| (0, 0) | 0 m/s |
| (0, 0.5) | 2 m/s |
| (1, 0) | 4 m/s |
| (1, 1) | 4 m/s |

This assumes a linear input response after any dead zone and a horizontal movement plane. The actual displacement may be smaller because of acceleration and collision. See [[Game Design/Camera Movement and Traversal Design/Control Design for Play|control design]] for input shaping and reference frames.

### Test motion relative to the supporting surface

A character stands on a platform traveling east at 2 m/s. Their controller requests 3 m/s east relative to the platform. If the requested relative velocity is fully achieved and support motion is added once, the resulting world velocity is 5 m/s east. If the player requests 3 m/s west relative to the platform, world velocity is 1 m/s west.

| Relative request | World velocity |
|---|---|
| Stationary | 2 m/s east |
| 3 m/s east | 5 m/s east |
| 3 m/s west | 1 m/s west |

This is a translational example on a flat platform. A rotating platform introduces a position-dependent contribution. Don't treat the platform's center velocity as the velocity of every point on it.

When the character jumps, specify whether support velocity is inherited, discarded or otherwise modified. For the eastward case, inheriting the full support velocity produces 5 m/s east at launch, while discarding it produces 3 m/s east. With a one-second ideal flight and no horizontal acceleration, these produce horizontal distances of 5 and 3 m. The landing target and its motion still need to be evaluated separately.

Use the same platform in the movement gym for standing, walking, jumping, losing support and landing. Check that the character doesn't receive support motion twice on the update where they leave the platform. A moving platform can make an otherwise correct jump or stop feel inconsistent if the reference frame is unclear.

## Separate speed, facing and travel direction

In an exploration game, facing might follow travel. In an aiming mode, facing might follow the target instead. A character can move sideways at 3 m/s while looking forward. Don't reduce movement to a single speed value and a single rotation if strafing matters.

Build a lane with a right-angle turn, a steep ramp and a moving platform. Repeat the same full input from rest and at maximum speed. Record requested velocity, achieved velocity, facing, support and collision. Then repeat with a half-strength stick input. If the difference is unclear, check both the input curve and the acceleration policy before changing level dimensions.

For a 30-degree ramp, traveling 4 m along the ramp covers about 3.46 m horizontally and gains 2 m vertically. A controller that instead maintains 4 m of horizontal displacement gains about 2.31 m and travels about 4.62 m along the ramp. Both are legitimate design choices. Specify which distance is meant when a level designer asks how far the player can travel in a second.
