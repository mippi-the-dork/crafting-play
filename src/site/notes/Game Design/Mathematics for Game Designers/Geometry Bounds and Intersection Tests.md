---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/geometry-bounds-and-intersection-tests/","dg-note-properties":{}}
---

> **Status: Polished.** Turn spatial conditions into explicit geometric rules.

A player steps into a pickup radius. The designer expects the pickup to trigger at exactly 2 meters. The engine might actually check overlap between two collision shapes, not distance between centers. Those rules produce different boundaries.

## Pick a geometric model

| Model | Example |
|---|---|
| Circle or sphere | Radial influence or broad detection range. |
| Axis-aligned box | Simple rectangular region in a specified space. |
| Ray | Directional test from an origin, extending indefinitely in one direction. |
| Segment | A finite part of a line between two points. |
| Capsule | A rounded collision shape useful for many moving characters. |

Two filled disks with center distance d and nonnegative radii r1 and r2 overlap or touch if d <= r1 + r2, assuming contact counts. For positive radii, use a strict inequality if you require positive-area overlap. A zero-radius shape is a point and has no area. Testing only the circular boundaries is a different problem. For circles at (0, 0) and (3, 4) with radii 2 and 3, distance is 5 and they touch. For a strict overlap rule they do not overlap in area.

Two axis-aligned boxes in 2D, expressed in the same coordinate frame with valid ordered bounds, overlap or touch if their intervals overlap or touch on both axes. For intervals [aMin, aMax] and [bMin, bMax], the condition is max(aMin, bMin) <= min(aMax, bMax). Check x and y separately. Rotated boxes need a different test. For positive-size boxes, use strict inequalities on both axes if contact alone should not count.

For example, let box A cover x = 0 to 3 and y = 0 to 2. Box B covers x = 2 to 4 and y = 3 to 5. The x intervals overlap from 2 to 3, but the y intervals are separated, so the boxes don't touch. Moving B down one unit gives contact along y = 2. Moving it down another unit produces an area of overlap.

A broad phase is a fast way to find possible collisions. The more detailed narrow phase resolves which candidates actually satisfy the collision rule. A broad bounding box might contain empty space, so a candidate isn't proof of a hit.

Test initial overlap, exact contact, very fast movement across a thin obstacle and disabled collision channels. Use engine collision queries where appropriate, and work with engineers on swept movement for tunneling problems. See [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat\|combat hit volumes]] and [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|camera collision]].

## A fast projectile can miss a target in an endpoint test

A projectile travels along the x-axis from (0, 0) to (10, 0) in one simulation step. A circular target is centered at (5, 0) with radius 1 meter. Neither endpoint is inside the circle, but the segment clearly crosses it.

Let $\mathbf{a}$ and $\mathbf{b}$ be the distinct endpoints and $\mathbf{c}$ the circle center. Define the dimensionless segment fraction $t$:

$$
t=\operatorname{clamp}\left(
\frac{(\mathbf{c}-\mathbf{a})\cdot(\mathbf{b}-\mathbf{a})}
{\|\mathbf{b}-\mathbf{a}\|^2},\,0,\,1\right)
$$

The closest point is $\mathbf{q}=\mathbf{a}+t(\mathbf{b}-\mathbf{a})$. Here $t=0.5$, the closest point is (5, 0), and the distance to the center is zero. The segment intersects the filled disk. The closest-point test establishes whether contact occurs, not the first point of contact. In this example, the first boundary contact is at (4, 0), corresponding to a segment fraction of 0.4, not the closest-point fraction of 0.5. If both endpoints coincide, use the point-distance test instead of dividing by zero.

For a target at (5, 2), the closest point is still (5, 0), but the distance is 2 meters and the test fails. For a target at (12, 0), the unclamped fraction is 1.2. Clamp it to 1, so the closest point is the endpoint (10, 0), again 2 meters away. An infinite-line test would incorrectly report a hit.

A segment test models a point moving along a line. If the projectile has volume, use a suitable swept shape or expand the simple static target shape by the projectile radius where that geometry permits it. For moving targets, collision timing gets more involved. Work with engineering to resolve which hit happened first, especially when a wall and a target share a step. See [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Gameplay Timing and Simulation Boundaries]] and [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat\|Hitboxes Hurtboxes and Spatial Combat]].

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].

## Distinguish a point inside a sphere from an overlap

Suppose a pickup's influence is a sphere of radius 2 meters. A character's center is 2.4 meters from the pickup center. If the rule uses center distance alone, the character is outside. If the character is represented by a sphere of radius 0.5 meters and the rule uses overlap, it may be eligible.

For two filled spheres with centers $\mathbf{a}$ and $\mathbf{b}$ and nonnegative radii $r_a,r_b$, contact counts when

$$
\|\mathbf{b}-\mathbf{a}\|^2\leq(r_a+r_b)^2
$$

In the example, squared center distance is 5.76 and the squared sum of radii is 6.25, so the spheres overlap. A real character might use a capsule rather than a sphere. This equation doesn't describe every engine collision check.

| Center distance | Center-only radius 2 | Overlap radius sum 2.5 |
|---:|---|---|
| 1.9 m | Eligible | Eligible |
| 2.0 m | Eligible | Eligible |
| 2.4 m | Ineligible | Eligible |
| 2.5 m | Ineligible | Eligible |
| 2.6 m | Ineligible | Ineligible |

The example includes boundary contact for both rules. Write the convention in the interaction specification and verify it instead of tuning the radius until one test happens to work.

> [!TIP] Draw the shapes the game actually checks
> Show origins, bounds and contact points in a development build. The rendered mesh may not match the collision or interaction volume.

See [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat\|spatial combat]] and [[Game Design/Camera Movement and Traversal Design/Character Design for Play\|character collision]].

## Distinguish broad-phase bounds from actual contact

An area effect is represented by a circle of radius 2 meters centered at the origin. A cheap preliminary filter uses the axis-aligned square from -2 to 2 along each axis.

A point at (1.9,1.9) passes the square test. Its squared distance from the origin is 7.22, which exceeds the circle's squared radius of 4. It is not inside the circular effect.

![ The point (1.9, 1.9) is inside the bounding square but outside the circular effect. ](/img/crafting-play/circle-broad-phase.svg)

The point (1.9, 1.9) is inside the bounding square but outside the circular effect.

| Point | Square filter | Circle test |
|---|---|---|
| (0,0) | Pass | Pass |
| (2,0) | Pass | Pass |
| (1.9,1.9) | Pass | Fail |
| (2.1,0) | Fail | Fail |

The square is a conservative filter for this particular circle: every point inside the circle is also inside the square. The reverse is not true. Boundary contact is included in both tests.

```mermaid
flowchart TD
    A["Candidate point"] --> B{"Inside bounding square?"}
    B -->|No| X["Reject"]
    B -->|Yes| C{"Squared distance at most radius squared?"}
    C -->|No| X
    C -->|Yes| D["Geometric contact"]
```

The first stage can reduce the work required by more detailed checks, but the example does not establish an actual performance improvement. That depends on the runtime implementation and candidate distribution.

In a debug view, distinguish preliminary candidates from confirmed overlaps. Showing every broad-phase candidate as a hit makes the tool misleading. See [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization|debug visualization]] and [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat|spatial combat]].

## Turn a clearance requirement into a testable margin

For a straight corridor with parallel walls, a circular character of radius 0.4 m can pass through a 1.0 m opening with 0.2 m of total spare width. If centered, that is 0.1 m of clearance on each side.

$$
c=\frac{w-2r}{2}
$$

Here $w$ is opening width, $r$ is character radius and $c$ is centered clearance. Assume a nonnegative opening width and radius, and a circular cross-section moving through the straight opening. A negative result means the idealized character cannot fit. Zero means exact boundary contact, not necessarily a reliable passage in a real collision implementation.

| Opening | Centered clearance | Interpretation |
|---|---:|---|
| 0.75 m | -0.025 m | Cannot fit |
| 0.80 m | 0 m | Boundary case |
| 1.00 m | 0.10 m | Positive margin |
| 1.20 m | 0.20 m | Larger margin |

If the player needs 0.15 m of lateral tolerance on either side, the opening must be at least 1.1 m under these assumptions. The formula does not account for door thickness, turning, collision skin, animation or other agents.

Build three fixtures just below, at and just above the required width. Test both centered and offset approaches. This connects the mathematical condition to [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry|spatial metrics]] rather than treating collision dimensions as an isolated calculation.
