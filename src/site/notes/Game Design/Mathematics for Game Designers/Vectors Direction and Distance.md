---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/vectors-direction-and-distance/","dg-note-properties":{}}
---

> **Status: Under Review.** Use points and vectors to describe spatial gameplay.

An enemy is at (2, 1) and the player is at (5, 5), in meters. How far apart are they? Which way should the enemy turn? Subtract the two positions to get a displacement from enemy to player.

d = (5 - 2, 5 - 1) = (3, 4)

Its length is sqrt(3² + 4²) = 5 meters. Divide each component by 5 to get the unit direction (0.6, 0.8), a vector with length 1. Multiply that direction by a speed of 2 meters per second to get velocity (1.2, 1.6) meters per second.

| Operation | Meaning |
|---|---|
| B - A | Displacement from A to B. |
| A + displacement | Move a position by a displacement. |
| Length of vector | Magnitude of the displacement or velocity. |
| Normalize | Keep direction, change nonzero length to 1. |
| Scalar multiplication | Scale the vector's magnitude (negative factors reverse direction). |

A zero-length displacement has no direction. If the player is exactly at the enemy's position, choose an explicit fallback rather than dividing by zero. Sometimes the correct answer is to keep the last valid facing.

## Use distance as a filter

A radial trigger with radius 5 includes the player in this example if the boundary is inclusive. You can compare squared distance (25) with squared radius (25) without calculating a square root, provided both quantities are nonnegative and use the same units.

Distance between positions in open space isn't necessarily travel distance. Walls, height changes and blocked routes matter. [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|graph search]] addresses those cases.

[[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests\|dot products]] extends the example to facing. Fletcher Dunn and Ian Parberry's *3D Math Primer for Graphics and Game Development*, chapter on vectors, is useful further reading.

## Keep a moving agent from overshooting a point

An NPC at (2, 1) wants to reach (5, 5). The remaining distance is 5 meters. If it moves 2 m/s and the next update advances 3 seconds, a naive movement request covers 6 meters and overshoots.

For an unobstructed arrival rule, move by the lesser of remaining distance and speed × dt along the normalized direction. With a 3-second step, the desired displacement is (3, 4), which ends at the target. With a 0.5-second step, it is (0.6, 0.8).

Never set the NPC's position directly through walls merely because the target is nearby. This rule describes a desired movement before collision and navigation constraints are applied. If the target is moving, update the goal on the agreed schedule. A path may also require following intermediate points instead of the final straight-line direction.

See [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|AI Navigation and Movement]] and [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum\|Acceleration Deceleration and Momentum]]. Test zero distance, blocked motion and the behavior at the arrival tolerance. A target position is not the same as a confirmed arrival.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
