---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/cross-product-and-surface-orientation/","dg-note-properties":{}}
---

> **Status: Polished.** Work with perpendicular vectors and sidedness.

A character walks along a wall. You need to find a direction along the wall rather than directly into it. A surface normal describes a perpendicular direction from a surface. Cross products can help construct perpendicular directions in 3D.

For nonparallel, nonzero vectors a and b, the cross product a × b produces a nonzero vector perpendicular to both. Its magnitude is |a| × |b| × sin(theta), where theta is the angle between them. In the usual right-handed mathematical convention:

| Vectors | Cross product |
|---|---|
| (1, 0, 0) × (0, 1, 0) | (0, 0, 1) |
| (0, 1, 0) × (1, 0, 0) | (0, 0, -1) |
| (1, 0, 0) × (2, 0, 0) | (0, 0, 0) |

Swapping the operands reverses the resulting vector. Parallel or antiparallel vectors, or a zero operand, return zero, so there's no unique perpendicular direction to normalize from this operation. Check the engine's orientation conventions before using the sign as a gameplay rule.

## 2D side test

In a right-handed 2D diagram with +x right and +y up, the scalar ax × by - ay × bx gives the signed z component of the corresponding 3D cross product. For a forward vector (1, 0), a target vector (2, 1) gives +1, and (2, -1) gives -1. Here positive means left of forward. With screen y increasing downward, interpreting that sign visually changes.

For wall movement, projecting a displacement d onto a plane with unit normal n is d - (d · n)n, where the dot-product result scales n. This removes the component into or away from the wall. For d = (3, 4, 0) and n = (1, 0, 0), the result is (0, 4, 0).

See [[Game Design/Mathematics for Game Designers/Coordinate Systems and Reference Frames\|coordinate conventions]] and [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests\|dot products]]. Try constructing the same vectors in [Chapter 4 of *Immersive Linear Algebra*](https://immersivemath.com/ila/ch04_vectorproduct/ch04.html), which illustrates the cross product and its orientation.

## Construct a slope-aligned movement basis

You want an NPC to move along a ramp without trying to push directly into the ramp surface. Let the unit surface normal be (0, 0.6, 0.8), with +z up, and let the desired direction be (0, 1, 0). The dot product is 0.6. Subtract 0.6 times the normal to get the tangent displacement (0, 0.64, -0.48). Its length is 0.8.

If you want a unit travel direction along the surface, divide by 0.8 to get (0, 0.8, -0.6). If instead the goal is to retain only the tangential part of the original velocity, don't normalize it.

A surface frame can use a normalized tangent t, the normal n and a sideways direction computed from n × t. Test the cross-product order in your engine with known direction vectors.

Two edge cases matter. A requested direction parallel to the normal projects to zero, and tiny changes in surface normals across mesh triangles can make the frame flicker. Handle the first explicitly and investigate the second with [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|Gameplay Debug Visualization]]. Whether movement should respect this slope at all belongs in [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]].

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].

## Construct a direction perpendicular to a surface

The cross product takes two 3D vectors and creates a vector perpendicular to both when they are linearly independent. If either vector is zero, or the vectors are parallel or antiparallel, the result is zero and cannot define a direction. In the convention used here,

$$
\mathbf{a}\times\mathbf{b}=
\begin{pmatrix}
a_yb_z-a_zb_y\\
a_zb_x-a_xb_z\\
a_xb_y-a_yb_x
\end{pmatrix}
$$

Suppose the ground normal is (0, 0, 1), and the desired travel direction is (1, 0, 0). Normal crossed with travel gives (0, 1, 0). That is a sideways direction for this mathematical convention. Reversing the operands gives (0, -1, 0).

A designer working on wall-running, sliding or custom gravity may need a stable local frame when the surface changes. Construct a tangent by removing the component along the unit normal.

$$
\mathbf{t}=\mathbf{v}-(\mathbf{v}\cdot\mathbf{n})\mathbf{n}
$$

If the desired direction is parallel to the normal, the tangent is zero. You need a fallback such as the last valid tangent or a suitable reference axis. Project the fallback onto the current surface and check its length before normalizing; a tangent from the previous surface need not be tangent to the new one. Normalization cannot recover a direction from zero.

### Practice problem

A wall normal points along +x and the requested displacement is (2, 3, 1). What displacement lies along the wall?

> [!EXAMPLE]- Worked answer
> The normal is (1, 0, 0), and the dot product is 2. Remove (2, 0, 0) from the request, leaving (0, 3, 1). This is the projected displacement, not a unit direction.

A slope or changing gravity direction can expose problems that never appear on flat ground. Test the sign convention and degenerate cases against [[Game Design/Camera Movement and Traversal Design/Player Movement Fundamentals\|movement]] and [[Game Design/Mathematics for Game Designers/Transforms Matrices and Rotations\|transforms]].

## Measure the area represented by two directions

In a right-handed three-dimensional coordinate system, the magnitude of a cross product gives the area of the parallelogram spanned by two vectors.

$$
\lVert a\times b\rVert=\lVert a\rVert\lVert b\rVert\sin\theta
$$

A level designer defines a triangular traversal surface with points A=(0,0,0), B=(4,0,0) and C=(0,3,0), in meters. The two edge vectors are (4,0,0) and (0,3,0). Their cross product is (0,0,12), and the triangle occupies half that parallelogram's area.

$$
\text{Area}=\tfrac12\lVert(B-A)\times(C-A)\rVert=6\ \mathrm{m}^2
$$

Reversing B and C changes the normal's sign but not the area.

![ The triangle covers half of the 4 by 3 meter parallelogram. Its normal points out of the page for the stated vertex order. ](/img/crafting-play/triangle-area.svg)

The triangle covers half of the 4 by 3 meter parallelogram. Its normal points out of the page for the stated vertex order. If all three points lie on a line, the area is zero and a unit surface normal cannot be obtained from this cross product.

| Triangle | Area | Normal from the stated order |
|---|---:|---|
| A, B, C | 6 m² | +z |
| A, C, B | 6 m² | -z |
| A, B, (2,0,0) | 0 m² | Undefined |

This can help with surface sampling and procedural placement. Choosing triangles uniformly by index is not the same as choosing locations uniformly by area when the triangles have different sizes. A uniform-area sampler would select triangles with weights proportional to area and then sample uniformly within the selected triangle. Degenerate zero-area triangles receive zero weight. If every triangle has zero area, there is no surface area to sample.

See [[Game Design/Mathematics for Game Designers/Weighted Random Selection|weighted selection]] and [[Game Design/Procedural Content Design/Procedural Content Design|procedural content design]].
