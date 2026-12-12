---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/trigonometry-angles-and-circles/","dg-note-properties":{}}
---

> **Status: Polished.** Apply angles, sine, cosine and tangent to gameplay geometry.

You want eight projectiles evenly spaced around a character. Think about the circle as a set of directions instead of placing each projectile by hand.

In a mathematical 2D coordinate system with +x right, +y up and angles increasing counterclockwise, a point at angle a and radius r from the origin is (r cos(a), r sin(a)). One full rotation is 360 degrees or 2π radians. To convert degrees to radians, multiply by π/180.

## Aim and distribute

For eight directions, the angular step is 360° / 8 = 45°. Use a = i × 45° for i from 0 through 7. Convert each angle to radians if the math function expects radians. Don't include a ninth direction at 360°, because it repeats the first one. A radial pattern requires a positive integer count to compute its angular step; a count of zero should produce no directions.

| Angle | Unit direction |
|---:|---|
| 0° | (1, 0) |
| 90° | (0, 1) |
| 180° | (-1, 0) |
| 270° | (0, -1) |

Use atan2(y, x) under this convention to find a heading from a nonzero displacement, preserving quadrant information. A plain atan(y/x) loses that information and has a division problem when x is zero. Check your engine's argument order and output units. A zero displacement has no defined heading, even if a particular math library returns a number.

Tangent is useful for extracting a width or height from an angle. In an ideal perspective camera, visible horizontal width at a plane perpendicular to the view, distance d from the camera, is 2d tan(FOV/2). This formula assumes d > 0 and a horizontal field of view greater than 0 and less than 180 degrees. If d = 5 meters and horizontal field of view is 90°, the width is 10 meters. It doesn't tell you whether an obstacle blocks the actual view.

Try aiming from the four quadrants and across the angle wrap boundary. A character facing 350 degrees and aiming for 10 degrees should turn 20 degrees counterclockwise, not 340 degrees clockwise. Let c be the current angle and t the target angle, both in degrees. Compute the shortest signed difference as

$$
\Delta=((t-c+180)\bmod 360)-180
$$

Use a modulo operation that produces a nonnegative remainder. If your language's remainder operator can return a negative value, normalize it using ((x % 360) + 360) % 360, where x is the angle expression inside the modulo. The reverse turn is -20 degrees. Exactly opposite directions give -180 degrees under this convention. Choose and document the tie behavior. [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|camera framing]], [[Game Design/Combat Design/Ranged Combat Design\|ranged combat]] and [[Game Design/Mathematics for Game Designers/Transforms Matrices and Rotations\|rotations]] use these relationships.

## Build a fan of projectiles without duplicating the center

An aimed attack fires five projectiles across a 60-degree arc, including both boundaries. Measured relative to the aim direction, the offsets should be -30, -15, 0, 15 and 30 degrees.

For an integer count N of projectiles including both ends of an arc of width W, with N at least 2, the offset of projectile i is -W/2 + i × W/(N - 1), for i from 0 through N - 1. If N is 1, place the shot at the center and avoid division by zero. If N is 0, create no shots. Use this fan formula for a width from zero up to but not including 360 degrees. A zero-width fan puts every shot on the same direction, which may or may not be intended.

With four projectiles, the offsets are -30, -10, 10 and 30 degrees. There is no center shot. If the design requires one, choose an odd count or define a different pattern.

A full radial pattern uses a different rule. Its first and last directions must not represent the same location on the circle. See [[Game Design/Combat Design/Ranged Combat Design\|Ranged Combat Design]] and [[Game Design/Procedural Content Design/Parameterization and Designer-Facing Controls\|Parameterization and Designer-Facing Controls]]. For tuning, show the actual shot directions in the editor instead of expecting a designer to infer them from a count and angle.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].

## Start with a triangle, not a memorized list

Imagine a character looks across a room toward a target 3 meters to the right and 4 meters ahead on a mathematical 2D plane. The distance is 5 meters. The angle measured counterclockwise from positive x is about 53.13 degrees.

$$
\cos\theta=\frac{3}{5}=0.6
$$

$$
\sin\theta=\frac{4}{5}=0.8
$$

The sine and cosine describe the two components of a unit direction. Multiplying each by distance returns the displacement. Use atan2 with the displacement components to recover the angle, following the engine's convention.

If the functions expect radians, convert degrees first.

$$
\theta_{\text{rad}}=\theta_{\text{deg}}\frac{\pi}{180}
$$

For a full ring of $N$ evenly spaced directions with $N>0$, the offset of direction $i$ is

$$
\theta_i=\frac{2\pi i}{N}
$$

Use indices 0 through N minus 1. This avoids duplicating the first direction at the end.

### Practice problem

Place six evenly spaced markers on a circle of radius 2 meters, starting at angle zero. Where is the marker at index 1?

> [!EXAMPLE]- Worked answer
> The angle is 60 degrees. Its coordinates are (2 × cos 60°, 2 × sin 60°), or approximately (1, 1.732).

The question is about placement in a fictional game, not actual projectile mechanics. Use [[Game Design/Combat Design/Ranged Combat Design\|ranged combat]] and [[Game Design/Camera Movement and Traversal Design/Camera Design Fundamentals\|camera geometry]] to connect the calculations to visual and gameplay decisions.

## Convert angular motion into travel distance

A moving hazard follows a circular path of radius 3 meters. It completes one revolution every six seconds at constant angular speed. A designer wants to estimate how quickly the hazard moves past a stationary obstacle.

Use radians for the angular relationship.

$$
\omega=\frac{2\pi}{T},\qquad s=r\theta,\qquad v=r\omega
$$

The angular speed is $\pi/3$ radians per second, or 60 degrees per second. The linear speed along the circle is $\pi$ meters per second, approximately 3.142 m/s.

| Elapsed time | Angle traveled | Arc distance |
|---:|---:|---:|
| 1 s | 60° | $\pi$ m |
| 1.5 s | 90° | $1.5\pi$ m |
| 3 s | 180° | $3\pi$ m |
| 6 s | 360° | $6\pi$ m |

The magnitude of the straight-line displacement after half a revolution is six meters, not the approximately 9.425 meters traveled along the arc.

![ After half a revolution, distance traveled along the arc is 3π meters, while displacement magnitude is 6 meters. ](/img/crafting-play/arc-displacement.svg)

After half a revolution, distance traveled along the arc is 3π meters, while displacement magnitude is 6 meters. Choose the measure that answers the question. An encounter designer investigating movement speed needs the arc distance; an interaction-radius check needs the straight-line distance between positions.

If the radius doubles while the period stays fixed, tangential speed doubles. To preserve the original tangential speed, double the period.

> [!EXAMPLE]- Practice problem
> A hazard travels around a circle with radius 2 meters at 4 m/s. How long is one revolution?
>
> The circumference is 4 pi meters. Dividing by 4 m/s gives pi seconds.

See [[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration|kinematics]] for the distinction between speed and changing velocity.
