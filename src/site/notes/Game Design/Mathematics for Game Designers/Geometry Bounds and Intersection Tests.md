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

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
