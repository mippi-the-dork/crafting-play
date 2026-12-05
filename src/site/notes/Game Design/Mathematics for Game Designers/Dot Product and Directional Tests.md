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

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
