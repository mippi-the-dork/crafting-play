---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/vectors-direction-and-distance/","dg-note-properties":{}}
---

> **Status: Polished.** Use points and vectors to describe spatial gameplay.

An enemy is at (2, 1) and the player is at (5, 5), in meters. How far apart are they? Which way should the enemy turn? Subtract the two positions to get a displacement from enemy to player.

d = (5 - 2, 5 - 1) = (3, 4)

Its length is sqrt(3² + 4²) = 5 meters. Divide each component by 5 to get the unit direction (0.6, 0.8), a vector with length 1. Multiply that direction by a speed of 2 meters per second to get velocity (1.2, 1.6) meters per second.

| Operation | Meaning |
|---|---|
| B - A | Displacement from A to B. |
| A + displacement | Move a position by a displacement. |
| Length of vector | Magnitude of the displacement or velocity. |
| Normalize | Keep direction, change nonzero length to 1. |
| Scalar multiplication | Scale magnitude by the absolute value of the factor; a negative factor reverses a nonzero direction, and zero produces the zero vector. |

A zero-length displacement has no direction. If the player is exactly at the enemy's position, choose an explicit fallback rather than dividing by zero. Sometimes the correct answer is to keep the last valid facing.

## Use distance as a filter

A radial trigger with radius 5 includes the player in this example if the boundary is inclusive. You can compare squared distance (25) with squared radius (25) without calculating a square root, provided the distance and radius are nonnegative and expressed in the same units before squaring.

Distance between positions in open space isn't necessarily travel distance. Walls, height changes and blocked routes matter. [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|graph search]] addresses those cases.

[[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests\|dot products]] extends the example to facing. Fletcher Dunn and Ian Parberry's [*3D Math Primer for Graphics and Game Development*, Chapter 2: Vectors](https://gamemath.com/book/vectors.html) is useful further reading.

## Keep a moving agent from overshooting a point

An NPC at (2, 1) wants to reach (5, 5). The remaining distance is 5 meters. If it moves 2 m/s and the next update advances 3 seconds, a naive movement request covers 6 meters and overshoots.

For an unobstructed arrival rule with nonnegative speed and elapsed time, move by the lesser of remaining distance and speed × dt along the normalized direction. At zero remaining distance, request zero movement instead of normalizing the displacement. With a 3-second step, the desired displacement is (3, 4), which ends at the target. With a 0.5-second step, it is (0.6, 0.8).

Never set the NPC's position directly through walls merely because the target is nearby. This rule describes a desired movement before collision and navigation constraints are applied. If the target is moving, update the goal on the agreed schedule. A path may also require following intermediate points instead of the final straight-line direction.

See [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|AI Navigation and Movement]] and [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum\|Acceleration Deceleration and Momentum]]. Test zero distance, blocked motion and the behavior at the arrival tolerance. A target position is not the same as a confirmed arrival.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].

## Split movement into direction and magnitude

A point tells you where something is. A vector can describe how far and in which direction it moves. For two points A and B, the displacement from A to B is

$$
\mathbf{d}=\mathbf{B}-\mathbf{A}
$$

For a three-dimensional displacement $\mathbf{d}=(d_x,d_y,d_z)$, its length is

$$
\|\mathbf{d}\|=\sqrt{d_x^2+d_y^2+d_z^2}
$$

Dividing a nonzero displacement by its length gives a unit vector, written here as $\hat{\mathbf{d}}$.

$$
\hat{\mathbf{d}}=\frac{\mathbf{d}}{\|\mathbf{d}\|}
$$

Now suppose an interaction socket is at (1, 2, 3) and the character is at (4, 2, 7). Displacement from the socket to the character is (3, 0, 4). Its length is 5, so the unit direction is (0.6, 0, 0.8). Reversing the subtraction reverses the direction without changing distance.

> [!WARNING] Normalize only when appropriate
> A zero vector has no direction. Normalizing a small analog input can also throw away the magnitude that the player was using to walk slowly.

### Practice problem

A robot at (1, 1) needs to travel toward (1, 5) at 3 m/s. What displacement should it attempt in 0.5 seconds if the path is unobstructed?

> [!EXAMPLE]- Worked answer
> The displacement to the target is (0, 4), giving direction (0, 1). Travel distance is 3 × 0.5 = 1.5 meters, so the requested displacement is (0, 1.5). The new position is (1, 2.5).

See [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|controls]] and [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|AI movement]] for why direction and speed need separate handling. Fletcher Dunn and Ian Parberry's *3D Math Primer for Graphics and Game Development*, chapter 2, covers vector operations in more detail.

## Find the closest point on a finite path segment

A designer needs to determine whether a player is close enough to a straight rail to attach to it. Measuring distance to the rail's origin is insufficient because the player might be close to its far end.

Let the rail start at $A=(0,0)$ and end at $B=(6,0)$, with positions measured in meters. The player's position is $P=(4,3)$.

$$
d=B-A,\qquad
t=\operatorname{clamp}\left(\frac{(P-A)\cdot d}{d\cdot d},0,1\right)
$$

$$
Q=A+td
$$

The parameter before clamping is 24/36, or two thirds. Here $t$ is a dimensionless segment fraction, not time; the numerator and denominator both have squared-distance units. The closest point is $Q=(4,0)$, so the player is three meters from the rail.

![ The perpendicular projection of P onto the segment is Q, four meters from A and three meters from P. ](/img/crafting-play/segment-projection.svg)

The perpendicular projection of P onto the segment is Q, four meters from A and three meters from P.

| Player position | Closest rail point | Distance |
|---|---|---:|
| (4, 3) | (4, 0) | 3 m |
| (-2, 0) | (0, 0) | 2 m |
| (8, 1) | (6, 0) | $\sqrt{5}$ m |

Clamping is what turns the infinite line into a finite segment. If the rail has zero length, avoid division by zero and treat it as the point A under this model. In a numerical implementation, also define a tolerance for effectively zero-length rails in the project's distance units.

This is a geometric proximity test, not a complete attachment rule. A rail mechanic may also require compatible movement direction, clear space or a valid entry state. Use [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests|directional tests]] and [[Game Design/Mathematics for Game Designers/Geometry Bounds and Intersection Tests|intersection tests]] to specify those additional conditions.

```play-lab
vector-projection
```

## Exercise: distinguish a perpendicular projection from an endpoint

Set the rail exercise to player position (4,3). The closest point lies within the segment and the connector is perpendicular to the rail. Move the player to (8,3). The infinite-line projection would be (8,0), but the closest point on the finite rail is (6,0). The distance becomes the square root of thirteen, approximately 3.606 m.

The segment fraction and endpoint classification show when the closest point is constrained by the segment boundary. At exactly (6,3), the projection is at the endpoint without requiring clamping. At (8,3), clamping changes the projection.

For attachment design, test the endpoint as well as the middle of the rail. A distance threshold alone does not establish eligibility.
