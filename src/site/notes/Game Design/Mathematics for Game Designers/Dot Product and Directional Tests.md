---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/dot-product-and-directional-tests/","dg-note-properties":{}}
---

> **Status: Polished.** Use vector alignment to test attacks, sight and movement.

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

Total horizontal field of view here is 90 degrees, not 45. The cosine threshold method applies to half-angles from zero through 180 degrees; validate the authored angle rather than allowing cosine's periodicity to silently change the region. Check distance and line of sight separately. A 3D cone can be different from a horizontal field-of-view test because pitch affects the dot product. Specify whether to flatten the vectors onto a plane first. Normalize again after projection and handle a projected zero vector explicitly.

Decide what happens at zero displacement or if the facing vector itself has zero length. Either makes the normalized directional comparison undefined. If you calculate an angle using inverse cosine, clamp a normalized dot product to [-1, 1] to protect against small floating-point errors. Often the threshold comparison is enough.

Use [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|AI perception]], [[Game Design/Combat Design/Defense and Counterplay\|defense and counterplay]] and [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|vector normalization]] to build a test case.

## Test a directional block from the defender's perspective

A shield protects a 120-degree horizontal arc centered on the defender's facing. The half-angle is 60 degrees, giving a dot-product threshold of 0.5. Let the defender face (1, 0).

| Attack origin offset | Unit dot | Block? |
|---|---:|---|
| (4, 0) | 1 | Yes |
| (3, 4) | 0.6 | Yes |
| (0, 3) | 0 | No |
| (-2, 0) | -1 | No |

The incoming projectile's velocity can point in the opposite direction from the displacement to its origin. If your rule defines attack direction using the reverse of the projectile's velocity at impact, normalize that reversed vector before comparing it with defender facing. For a curved trajectory this is a local approach direction, not necessarily the direction to the original attacker. A hit from an explosion might use the blast center instead.

Decide whether to sample facing at the moment of impact or at the beginning of an attack. A shield can look correct in a static test and still feel broken if you sample the wrong frame during a turn. Try both directions of the same attack in [[Game Design/Combat Design/Defense and Counterplay\|Defense and Counterplay]] and log the values in [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat\|Hitboxes Hurtboxes and Spatial Combat]].

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].

For more on the mathematical definition and projection, see [Chapter 2, section 2.11 of *3D Math Primer for Graphics and Game Development*](https://gamemath.com/book/vectors.html).

## Use the dot product to measure a component

Alignment is one useful application of the dot product. It can also tell you how much of a vector points along a unit direction.

$$
\mathbf{a}\cdot\mathbf{b}=a_xb_x+a_yb_y+a_zb_z
$$

For nonzero vectors, the relationship to their angle $\theta$ is

$$
\mathbf{a}\cdot\mathbf{b}=\|\mathbf{a}\|\|\mathbf{b}\|\cos\theta
$$

If a character moves at velocity (3, 4) m/s and faces unit forward (0, 1), the forward component of velocity is 4 m/s. It isn't the character's total speed, which is 5 m/s. The dot result has speed units because only the facing direction was normalized.

This can help animation distinguish forward movement from sideways movement. It can also help a rule decide whether a character is moving toward or away from something.

## Compare a cone boundary without rounding it early

An NPC faces (1, 0) with a 60-degree half-angle. The threshold for two unit vectors is $\cos(60^\circ)=0.5$.

A target at relative position (2, 3) has length $\sqrt{13}$ and a normalized dot result of approximately 0.5547. It falls inside the angular test. A target at (1, 3) has normalized dot approximately 0.3162, outside.

> [!TIP] Test behind, at the boundary and at zero distance
> Handle nonzero normalization, exact angle boundaries and the numerical tolerance explicitly. Don't replace the actual threshold with a rounded value used in the UI.

See [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|perception]] and [[Game Design/Combat Design/Defense and Counterplay\|directional defense]] for why collision, obstruction and eligibility remain separate conditions.

## Interactive exercise: test angle and range

The guard faces right in a horizontal plane. Change target direction, half-angle, distance and maximum range. The shaded sector shows the region that satisfies both angle and range. The target marker shows the selected displacement.

At 45 degrees with a 45-degree half-angle, the normalized dot product is about 0.7071 and the angular test passes on the boundary. At 50 degrees it fails. Move an otherwise eligible target beyond the range and the combined result fails. At zero distance, this example rejects the test because the direction is undefined.

The angular comparison uses the unrounded values and a small numerical tolerance. It does not check walls, visibility or other gameplay requirements. See [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|AI perception]] and [[Game Design/Combat Design/Defense and Counterplay\|directional defense]].

```play-lab
directional-test
```

## Distinguish alignment from closing speed

Two characters face each other, but that alone does not establish whether they are getting closer. A character might move backward while facing a target.

Let $n$ be the unit direction from character A to character B. Let their velocities be $v_A$ and $v_B$, expressed in the same world frame. The instantaneous rate of change of their separation, when their positions are distinct, is:

$$
\dot r=(v_B-v_A)\cdot n
$$

Suppose A is at (0,0), B is at (10,0), and A moves east at 4 m/s.

| B velocity | Separation rate | Interpretation |
|---|---:|---|
| (0,0) | -4 m/s | Closing |
| (2,0) | -2 m/s | Closing more slowly |
| (4,0) | 0 m/s | No instantaneous radial change |
| (6,0) | 2 m/s | Separating |
| (0,3) | -4 m/s | Closing at this instant |

The final case is useful: sideways movement does not contribute to the instantaneous radial component, but it can change the direction between the characters over time.

A designer could use closing speed to investigate melee approach behavior, camera framing or a pursuit warning. A threshold based solely on facing direction would answer a different question.

At coincident positions the unit direction is undefined. Define a separate handling rule rather than normalizing a zero vector. See [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance|vectors]] and [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement|AI movement]].

## Exercise: inspect the difference between angle and distance margins

With the default target at 45 degrees and five meters, the 45-degree half-angle boundary is included and the six-meter range leaves one meter of distance margin. Move the target to 50 degrees while keeping the distance: the angular test fails even though range passes.

Set the target distance to zero. There is no meaningful direction from the origin to itself; the example policy rejects that target. The tool reports the angular margin only when the direction exists, and reports range margin separately from overall eligibility.

A positive range margin does not establish visibility or satisfy an unrelated angular requirement. Test each condition in isolation before interpreting the combined result.
