---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/coordinate-systems-and-reference-frames/","dg-note-properties":{}}
---

> **Status: Polished.** Understand where a position or direction is measured.

A character walks forward while the camera rotates. Forward relative to the character might no longer be forward relative to the camera. Both directions are valid. They describe different reference frames.

A coordinate system describes positions relative to an origin and axes. A reference frame defines the origin and orientation used to interpret a value. Units and axis conventions must be stated too.

| Space | Typical question |
|---|---|
| World | Where is the object in the level? |
| Object local | Where is the weapon socket relative to the character? |
| Camera | Where is the target relative to the viewpoint? |
| Screen | Where should a marker appear on the display? |

In a 2D world with +x right and +y up, a character at (4, 2) with no rotation or scaling has a socket at local (1, 0). The socket's world position is (5, 2). If the character is rotated 90 degrees counterclockwise around its origin, that socket moves to (4, 3). The socket's local position didn't change.

![World-space socket positions before and after rotation around the character origin at (4, 2). The one-unit local x offset remains the same.](/img/crafting-play/local-world-socket.svg)

The origin stays at (4, 2). Rotation changes the world direction of the local offset, not its length. If the character also moves one unit to the right after rotating, the socket moves to (5, 3).

## State the convention

A 3D engine may use different axes for forward and up than another engine. It may use a different handedness, which describes how its axes relate to orientation. A screen coordinate system often has y increasing downward. Don't copy a rotation or movement formula without checking these differences.

A position is measured relative to an origin. A displacement or direction describes a difference or orientation without a translation offset. Translating a camera changes where it is, not which way it points. Scaling can affect a displacement's length. When you only want a facing direction, use the appropriate orientation and normalize if needed.

See [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|vectors]], [[Game Design/Mathematics for Game Designers/Transforms Matrices and Rotations\|transforms]] and [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|control design]] for camera-relative movement and reference frame choices.

## Work through camera-relative input

Suppose a top-down camera rotates 90 degrees counterclockwise from its initial alignment with the world. Its right direction is now (0, 1) and its forward direction on the ground plane is (-1, 0). If the player presses right and forward together, the raw world displacement direction is (-1, 1).

Clamp the combined input length to 1 if diagonals should have the same maximum speed as cardinal movement. The resulting unit direction is approximately (-0.707, 0.707). At 4 m/s, that's roughly (-2.828, 2.828) m/s.

| Input (right, forward) | World direction before clamping |
|---|---|
| (1, 0) | (0, 1) |
| (0, 1) | (-1, 0) |
| (1, 1) | (-1, 1) |
| (0, 0) | (0, 0) |

For a pitched 3D camera, decide how to construct an orthonormal ground-plane basis. Independently projecting and normalizing two camera axes does not necessarily leave them perpendicular. Derive the second axis from the first and the plane normal, or use a yaw-only basis. Projecting the view forward onto the ground can produce a nearly zero vector when looking straight down. Define a fallback or use camera yaw. Don't normalize every nonzero analog input, since that would turn a gentle stick tilt into full-speed movement. See [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|Control Design for Play]] and [[Game Design/Camera Movement and Traversal Design/Player Movement Fundamentals\|Player Movement Fundamentals]].

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].

## Build a world direction from a local input

Suppose a top-down camera has unit right vector $\mathbf{r}=(0,1)$ and unit forward vector $\mathbf{f}=(-1,0)$ on the movement plane. The input has right component $h$ and forward component $v$. The combined request $\mathbf{w}$ is dimensionless. Multiply the clamped request by a maximum speed to obtain a requested velocity.

$$
\mathbf{w}=h\mathbf{r}+v\mathbf{f}
$$

If the player applies 0.5 right and 0.25 forward, the requested world direction and magnitude are represented by (-0.25, 0.5). The length is approximately 0.559, so a rule that only clamps inputs above length 1 leaves this input unchanged.

At a maximum movement speed of 4 m/s, the requested velocity becomes (-1, 2) m/s. Actual movement may still depend on the character controller.

| Quantity | Space |
|---|---|
| Stick input | Input coordinates |
| Camera right and forward | World directions |
| Combined request | World displacement direction and magnitude |
| Resolved position | World coordinates |

Don't add the camera position to the movement direction. That would make the direction depend on where the camera is located.

### Practice problem

If the camera cuts to an opposite viewpoint while forward stays held, compare immediately updating the basis with retaining the old basis until the input returns to neutral.

> [!EXAMPLE]- Worked answer
> An immediate camera-relative rule reverses the requested world direction. Retaining the old basis preserves the direction until the next fresh input. Neither changes actual velocity instantly unless the movement controller permits it.

See [[Game Design/Camera Movement and Traversal Design/Second-Person Camera Design\|second-person camera]] and [[Game Design/Camera Movement and Traversal Design/3Cs Interaction Modes\|interaction modes]] for cases where the active camera and input basis should be considered separately.

## Measure velocity relative to a moving platform

A character stands on a conveyor moving east at 3 m/s. The character walks west relative to the conveyor at 2 m/s. In this simplified translating reference frame, the character moves east relative to the world at 1 m/s.

Let east be positive. All velocities use the same axes and units.

$$
v_{\text{world}}=v_{\text{platform}}+v_{\text{relative}}
$$

| Platform velocity (m/s) | Relative walking velocity (m/s) | World velocity (m/s) |
|---:|---:|---:|
| 3 | 0 | 3 |
| 3 | -2 | 1 |
| 3 | -3 | 0 |
| 3 | -5 | -2 |

The character's movement animation may use relative walking speed while a world-space navigation check uses world velocity. Feeding the world velocity directly into both systems could make a stationary character appear to walk while being carried.

This relationship applies to a purely translating frame. A rotating platform can also contribute velocity depending on the character's position relative to its rotation axis. For example, a platform rotating at one radian per second contributes two meters per second of tangential speed at a point two meters from its axis, even when its origin is stationary. Do not treat every point on a rotating platform as having identical world velocity.

Test standing still, walking with the platform, walking against it and leaving the platform. The last case requires a separate design rule: whether and how the character retains inherited velocity after detaching.

Use [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance|vectors]] to extend the example into multiple axes and [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum|momentum]] to examine the gameplay implications.
