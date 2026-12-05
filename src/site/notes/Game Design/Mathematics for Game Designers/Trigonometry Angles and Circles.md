---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/trigonometry-angles-and-circles/","dg-note-properties":{}}
---

> **Status: Under Review.** Apply angles, sine, cosine and tangent to gameplay geometry.

You want eight projectiles evenly spaced around a character. Think about the circle as a set of directions instead of placing each projectile by hand.

In a mathematical 2D coordinate system with +x right, +y up and angles increasing counterclockwise, a point at angle a and radius r from the origin is (r cos(a), r sin(a)). One full rotation is 360 degrees or 2π radians. To convert degrees to radians, multiply by π/180.

## Aim and distribute

For eight directions, the angular step is 360° / 8 = 45°. Use a = i × 45° for i from 0 through 7. Convert each angle to radians if the math function expects radians. Don't include a ninth direction at 360°, because it repeats the first one.

| Angle | Unit direction |
|---:|---|
| 0° | (1, 0) |
| 90° | (0, 1) |
| 180° | (-1, 0) |
| 270° | (0, -1) |

Use atan2(y, x) under this convention to find a heading from a nonzero displacement, preserving quadrant information. A plain atan(y/x) loses that information and has a division problem when x is zero. Check your engine's argument order and output units.

Tangent is useful for extracting a width or height from an angle. In an ideal perspective camera, visible horizontal width at a plane perpendicular to the view, distance d from the camera, is 2d tan(FOV/2). If d = 5 meters and horizontal field of view is 90°, the width is 10 meters. It doesn't tell you whether an obstacle blocks the actual view.

Try aiming from the four quadrants and across the angle wrap boundary. [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|camera framing]], [[Game Design/Combat Design/Ranged Combat Design\|ranged combat]] and [[Game Design/Mathematics for Game Designers/Transforms Matrices and Rotations\|rotations]] use these relationships.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
