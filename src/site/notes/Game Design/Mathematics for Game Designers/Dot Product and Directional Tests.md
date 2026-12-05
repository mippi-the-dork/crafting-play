---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/dot-product-and-directional-tests/","dg-note-properties":{}}
---

> **Status: Under Review.** Use vector alignment to test attacks, sight and movement.

A guard faces right in a 2D world. Its field of view extends 45 degrees to either side of its forward direction. How can we tell whether a target is within that angle before checking for walls?

The dot product takes two vectors and returns a scalar. In 2D, for a = (ax, ay) and b = (bx, by), a · b = ax × bx + ay × by. With normalized nonzero vectors, the result is the cosine of the angle between them.

| Direction relative to forward | Dot product |
|---|---:|
| Same direction | 1 |
| Perpendicular | 0 |
| Opposite direction | -1 |

For normalized directions, the dot product is cosine of the angle. The sample at 45 degrees is the cone boundary in the next example. Values are rounded for display.

| Angle (degrees) | Dot product |
|---:|---:|
| 0 | 1 |
| 45 | 0.7071 |
| 90 | 0 |
| 135 | -0.7071 |
| 180 | -1 |

```mermaid
xychart-beta
    title "Directional alignment"
    x-axis "Angle (degrees)" [0, 45, 90, 135, 180]
    y-axis "Dot product" -1 --> 1
    line [1, 0.7071, 0, -0.7071, -1]
```

## Test a cone

For a half-angle of 45 degrees, cos(45°) is approximately 0.7071. Use the unrounded threshold in the actual calculation. Normalize the forward vector and the displacement to the target, and check whether their dot product is at least cos(45°).

| Target direction (before normalization) | Dot with forward (1, 0) | Inside? |
|---|---:|---|
| (3, 0) | 1 | Yes |
| (3, 4) | 0.6 | No |
| (1, 1) | About 0.7071 | Yes, on boundary |
| (-3, 0) | -1 | No |

Total horizontal field of view here is 90 degrees, not 45. Check distance and line of sight separately. A 3D cone can be different from a horizontal field-of-view test because pitch affects the dot product. Specify whether to flatten the vectors onto a plane first.

Decide what happens at zero displacement. If you calculate an angle using inverse cosine, clamp a normalized dot product to [-1, 1] to protect against small floating-point errors. Often the threshold comparison is enough.

Use [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|AI perception]], [[Game Design/Combat Design/Defense and Counterplay\|defense and counterplay]] and [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|vector normalization]] to build a test case.

## Test a directional block from the defender's perspective

A shield protects a 120-degree horizontal arc centered on the defender's facing. The half-angle is 60 degrees, giving a dot-product threshold of 0.5. Let the defender face (1, 0).

| Displacement to attack origin | Normalized dot | Block eligible? |
|---|---:|---|
| (4, 0) | 1 | Yes |
| (3, 4) | 0.6 | Yes |
| (0, 3) | 0 | No |
| (-2, 0) | -1 | No |

The incoming projectile's velocity can point in the opposite direction from the displacement to its origin. If your rule uses the incoming direction, reverse that velocity before comparing it with defender facing. A hit from an explosion might use the blast center instead.

Decide whether to sample facing at the moment of impact or at the beginning of an attack. A shield can look correct in a static test and still feel broken if you sample the wrong frame during a turn. Try both directions of the same attack in [[Game Design/Combat Design/Defense and Counterplay\|Defense and Counterplay]] and log the values in [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat\|Hitboxes Hurtboxes and Spatial Combat]].

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
