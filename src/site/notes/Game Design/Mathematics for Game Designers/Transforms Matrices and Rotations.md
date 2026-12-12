---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/transforms-matrices-and-rotations/","dg-note-properties":{}}
---

> **Status: Polished.** Move between spaces and combine spatial changes.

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

An inverse transform converts in the opposite direction when it exists. A transform with zero scale along an axis can't generally be inverted. Nonuniform scale combined with rotation can introduce complications such as shear. Distinguish transforming a point from transforming a direction or a surface normal. A displacement doesn't receive translation, but its magnitude and direction can change under scale or shear. A facing direction may instead need an orientation-only operation. A surface normal under a general invertible linear transform M is transformed by the inverse transpose of M and normalized, rather than simply multiplied by M. This matters when a surface is scaled differently along different axes. See [section 10.4.2 of Dunn and Parberry](https://gamemath.com/book/graphics.html) for the normal transformation.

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

## Compose two transformations in the right order

Imagine a socket attached to a rotating platform. For the 2D column-vector convention used in this chapter, a rotation followed by a translation can be written as

$$
\mathbf{p}_{w}=\mathbf{R}\mathbf{p}_{l}+\mathbf{t}
$$

Here $\mathbf{p}_{l}$ is the local point, $\mathbf{R}$ rotates it and $\mathbf{t}$ is the world translation. A 90-degree counterclockwise rotation has the following matrix.

$$
\mathbf{R}=
\begin{pmatrix}
0 & -1\\
1 & 0
\end{pmatrix}
$$

Let the local point be (3, 2) and the world translation be (8, 1). Rotation produces (-2, 3). Translation produces (6, 4).

To recover a local point from a world point under a pure rotation and translation, subtract the translation and apply the inverse rotation.

$$
\mathbf{p}_{l}=\mathbf{R}^{-1}(\mathbf{p}_{w}-\mathbf{t})
$$

For a pure orthonormal rotation matrix, its inverse equals its transpose. That shortcut doesn't apply to arbitrary scaled matrices. For an invertible scale followed by rotation, undo translation, then rotation, then scale, reversing the order of the forward operations.

Try scaling the local point (1, 1) by (2, 1) and rotating it by 90 degrees. With no translation, scaling then rotating gives (2, 1) then (-1, 2). Rotating then scaling gives (-1, 1) then (-2, 1). The two results differ. Specify which coordinate space a nonuniform scale belongs to before combining it with rotation.

> [!WARNING] Don't mix matrix conventions
> Some references and engine APIs use row vectors and others use column vectors. Check multiplication order before copying a formula. The same physical transformation may be written differently.

Try transforming the socket to world space and back, then rotate the platform to another angle. Fletcher Dunn and Ian Parberry discuss those conventions in [*3D Math Primer for Graphics and Game Development*](https://gamemath.com/book/), chapters 4 through 6. The book uses row-vector notation in its matrix examples, while this chapter uses column vectors. See [[Game Design/Mathematics for Game Designers/Coordinate Systems and Reference Frames\|reference frames]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|level metrics]] for related use cases.

## Transform a direction without translating it

A turret is mounted at world position (10,4). Its local forward direction is (1,0), and its orientation is a 90-degree counterclockwise rotation in a right-handed 2D plane.

Using column vectors, the homogeneous transform is:

$$
M=\begin{bmatrix}0&-1&10\\1&0&4\\0&0&1\end{bmatrix}
$$

For this affine transform, a position uses a final homogeneous component of 1, while a displacement direction uses 0. The final zero suppresses translation; it does not suppress scale in a general affine matrix.

$$
M\begin{bmatrix}2\\0\\1\end{bmatrix}
=\begin{bmatrix}10\\6\\1\end{bmatrix}
$$

$$
M\begin{bmatrix}1\\0\\0\end{bmatrix}
=\begin{bmatrix}0\\1\\0\end{bmatrix}
$$

The local position (2,0) becomes the world position (10,6). The forward direction becomes (0,1), not (10,5).

![ Rotation changes the forward direction; translation moves the origin and socket but does not add to the direction vector. ](/img/crafting-play/position-direction-transform.svg)

Rotation changes the forward direction; translation moves the origin and socket but does not add to the direction vector.

| Input | World result |
|---|---|
| Local origin (0,0) | Position (10,4) |
| Local socket (2,0) | Position (10,6) |
| Local forward (1,0) | Direction (0,1) |

Confusing the two operations can produce a direction that changes when an actor is moved even though its orientation stays fixed. This can affect interaction cones, projectile aiming and camera-relative controls.

The example uses a rigid transform with no scale. Nonuniform scale introduces additional considerations, especially when transforming surface normals. Use the engine's appropriate position, direction and normal operations rather than treating them as interchangeable.

See [[Game Design/Mathematics for Game Designers/Coordinate Systems and Reference Frames|reference frames]] and [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests|directional tests]].
