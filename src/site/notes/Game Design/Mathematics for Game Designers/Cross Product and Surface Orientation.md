---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/cross-product-and-surface-orientation/","dg-note-properties":{}}
---

> **Status: Under Review.** Work with perpendicular vectors and sidedness.

A character walks along a wall. You need to find a direction along the wall rather than directly into it. A surface normal describes a perpendicular direction from a surface. Cross products can help construct perpendicular directions in 3D.

For a and b, the cross product a × b is perpendicular to both. Its magnitude is |a| × |b| × sin(theta), where theta is the angle between them. In the usual right-handed mathematical convention:

| Vectors | Cross product |
|---|---|
| (1, 0, 0) × (0, 1, 0) | (0, 0, 1) |
| (0, 1, 0) × (1, 0, 0) | (0, 0, -1) |
| (1, 0, 0) × (2, 0, 0) | (0, 0, 0) |

Swapping the operands reverses the resulting vector. Parallel or antiparallel vectors return zero, so there's no unique perpendicular direction to normalize from this operation. Check the engine's orientation conventions before using the sign as a gameplay rule.

## 2D side test

In a right-handed 2D diagram with +x right and +y up, the scalar ax × by - ay × bx gives the signed z component of the corresponding 3D cross product. For a forward vector (1, 0), a target vector (2, 1) gives +1, and (2, -1) gives -1. Here positive means left of forward. With screen y increasing downward, interpreting that sign visually changes.

For wall movement, projecting a displacement d onto a plane with unit normal n is d - (d · n)n, where the dot-product result scales n. This removes the component into or away from the wall. For d = (3, 4, 0) and n = (1, 0, 0), the result is (0, 4, 0).

See [[Game Design/Mathematics for Game Designers/Coordinate Systems and Reference Frames\|coordinate conventions]] and [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests\|dot products]]. Try constructing the same vectors in Immersive Linear Algebra's interactive figures.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
