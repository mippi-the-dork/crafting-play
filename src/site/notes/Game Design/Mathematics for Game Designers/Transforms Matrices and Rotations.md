---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/transforms-matrices-and-rotations/","dg-note-properties":{}}
---

> **Status: Under Review.** Move between spaces and combine spatial changes.

A rotating platform has an interaction socket attached to it. When the platform rotates, the socket should move with it. A transform expresses a relationship between coordinate spaces, typically involving translation, rotation and scale.

For a simple 2D example, use column vectors, +x right, +y up, and positive angles counterclockwise. Rotate the point (2, 0) by 90 degrees with the matrix below.

```text
  0  -1
  1   0
```

Multiply the matrix by the column vector to get (0, 2). Translate it by (4, 3) to get (4, 5). Translating the original point first and then rotating around the world origin would produce (-3, 6). The order matters.

## Common representations

| Representation | Useful when |
|---|---|
| Angle | A single plane of rotation is enough. |
| Euler angles | Human-readable orientation editing around several axes. |
| Rotation matrix | Applying a linear rotation or describing basis directions. |
| Quaternion | Composing and interpolating 3D orientations. |

Euler angles depend on rotation order and can encounter gimbal lock, where parameters lose an independent rotation degree of freedom. Quaternions avoid that particular parameterization problem, but interpolation still requires care about normalization and choosing the intended arc. Prefer the engine's tested rotation operations rather than hand-writing the conversion.

An inverse transform converts in the opposite direction when it exists. A transform with zero scale along an axis can't generally be inverted. Nonuniform scale combined with rotation can introduce complications such as shear. Distinguish transforming a point from transforming a direction or a surface normal.

Reference Fletcher Dunn and Ian Parberry's *3D Math Primer for Graphics and Game Development*, chapters on matrices and orientation. Use [[Game Design/Mathematics for Game Designers/Coordinate Systems and Reference Frames\|reference frames]] and [[Game Design/Mathematics for Game Designers/Interpolation Easing and Smoothing\|interpolation]] for camera and control applications.

## Place a socket on a moving platform

A platform has a world position of (10, 4), a 90-degree counterclockwise rotation, and no scale change. A ladder attachment point sits at local (2, 1). Rotating the local point gives (-1, 2). Adding the platform translation gives the world attachment point (9, 6).

The attached ladder's local facing (1, 0) rotates to (0, 1). Don't add (10, 4) to the direction. That would turn an orientation into a position.

| Local value | World value |
|---|---|
| Attachment point (2, 1) | (9, 6) |
| Facing direction (1, 0) | (0, 1) |
| Platform origin (0, 0) | (10, 4) |

Attach the same ladder to two copies of the platform at different rotations. If one works and the other doesn't, inspect whether a local offset is being interpreted in world space or applied twice. Test detaching too, since the object may need to keep its current world transform when ownership changes.

See [[Game Design/Mathematics for Game Designers/Coordinate Systems and Reference Frames\|Coordinate Systems and Reference Frames]] and [[Game Design/Camera Movement and Traversal Design/Climbing Mantling and Vaulting\|Climbing Mantling and Vaulting]] for the design implications. Dunn and Parberry cover affine transforms in the matrices chapters of *3D Math Primer for Graphics and Game Development*.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
