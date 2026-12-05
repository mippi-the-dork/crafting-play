---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/geometry-bounds-and-intersection-tests/","dg-note-properties":{}}
---

> **Status: Under Review.** Turn spatial conditions into explicit geometric rules.

A player steps into a pickup radius. The designer expects the pickup to trigger at exactly 2 meters. The engine might actually check overlap between two collision shapes, not distance between centers. Those rules produce different boundaries.

## Pick a geometric model

| Model | Example |
|---|---|
| Circle or sphere | Radial influence or broad detection range. |
| Axis-aligned box | Simple rectangular region in a specified space. |
| Ray | Directional test from an origin, extending indefinitely in one direction. |
| Segment | A finite part of a line between two points. |
| Capsule | A rounded collision shape useful for many moving characters. |

Two circles with center distance d and nonnegative radii r1 and r2 overlap or touch if d <= r1 + r2, assuming contact counts. For circles at (0, 0) and (3, 4) with radii 2 and 3, distance is 5 and they touch. For a strict overlap rule they do not overlap in area.

Two axis-aligned boxes in 2D overlap or touch if their intervals overlap or touch on both axes. For intervals [aMin, aMax] and [bMin, bMax], the condition is max(aMin, bMin) <= min(aMax, bMax). Check x and y separately. Rotated boxes need a different test.

A broad phase is a fast way to find possible collisions. The more detailed narrow phase resolves which candidates actually satisfy the collision rule. A broad bounding box might contain empty space, so a candidate isn't proof of a hit.

Test initial overlap, exact contact, very fast movement across a thin obstacle and disabled collision channels. Use engine collision queries where appropriate, and work with engineers on swept movement for tunneling problems. See [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat\|combat hit volumes]] and [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|camera collision]].

## A fast projectile can miss a target in an endpoint test

A projectile travels along the x-axis from (0, 0) to (10, 0) in one simulation step. A circular target is centered at (5, 0) with radius 1 meter. Neither endpoint is inside the circle, but the segment clearly crosses it.

For a nonzero segment from A to B, calculate t = clamp(((C - A) · (B - A)) / |B - A|², 0, 1), where C is the circle center. The closest point on the segment is A + t(B - A). Here t = 0.5, the closest point is (5, 0), and the distance to the center is zero. The segment intersects the circle.

For a target at (5, 2), the closest point is still (5, 0), but the distance is 2 meters and the test fails.

A segment test models a point moving along a line. If the projectile has volume, use a suitable swept shape or expand the simple static target shape by the projectile radius where that geometry permits it. For moving targets, collision timing gets more involved. Work with engineering to resolve which hit happened first, especially when a wall and a target share a step. See [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Gameplay Timing and Simulation Boundaries]] and [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat\|Hitboxes Hurtboxes and Spatial Combat]].

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
