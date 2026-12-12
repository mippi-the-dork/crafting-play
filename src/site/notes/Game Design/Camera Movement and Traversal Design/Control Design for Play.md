---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/control-design-for-play/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on translating player intentions into actions and movement.

Imagine holding the stick forward as a third-person camera swings around a corner. Does the character keep heading toward the door, or start running wherever the camera now faces?

That question belongs to the Controls part of [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]]. Controls are the interpretation of intent, not just an input mapping screen.

## Choose a reference frame

A reference frame establishes which direction an input means.

| Basis | Pressing forward means | Trade-off |
|---|---|---|
| World-relative | A fixed direction in the world. | Stable across camera changes, may not correspond to screen up. |
| Camera-relative | Toward the camera's defined forward direction on the movement plane. | Usually intuitive for free cameras, but camera changes may redirect held input. |
| Character-relative | In the direction the character faces. | Useful for steering or tank controls, requires deliberate turns. |
| Screen-relative | Toward the top of the screen according to a defined projection or mapping. | Useful in fixed or isometric views, may need special mapping when the view changes. |

For free movement on level ground, let the camera's horizontal forward vector be F and its right vector be R. With stick values x (right) and y (forward), requested direction is xR + yF. This assumes F and R are perpendicular, normalized directions in the movement plane. Clamp the vector magnitude if diagonal input would otherwise exceed the maximum intended strength. Preserve analog magnitude if a partial stick should produce a slower request.

If the camera can point straight down, projecting its forward vector onto the ground may produce a vector with no usable length. Choose a stable fallback basis, such as camera yaw or the last valid orientation. Games with custom gravity need a defined local up direction and movement plane.

### Calibrate direction and magnitude independently

Use a test where a player must walk along a narrow beam, stop at a marker and turn toward an adjacent platform. Set maximum requested speed to 4 m/s. After dead-zone processing, use a stick vector of (0.3, 0.4). Its length is 0.5, so a linear response requests 2 m/s while a squared response requests 1 m/s. Both retain the direction (0.6, 0.8). With world-aligned axes, the linear request has components (1.2, 1.6) m/s and the squared request has components (0.6, 0.8) m/s.

Changing the curve shouldn't rotate the requested direction. Changing the reference frame should rotate the request without changing its intended magnitude. For example, rotate the basis clockwise 90 degrees, mapping old right to negative forward and old forward to right. The linear request becomes (1.6, -1.2) m/s and its magnitude is still 2 m/s. This is a test of the request, not a prediction of achieved velocity.

Test the same task with both curves. If players overshoot at low deflection, check whether the output curve gives them enough control near center. If they steer in the wrong direction, investigate the basis or the physical mapping instead. A smaller sensitivity value can disguise a direction problem without solving it.

## Shape the response

| Control property | What it changes |
|---|---|
| Dead zone | Which small input deflections are ignored. |
| Response curve | How input strength maps to requested speed or rotation rate. |
| Sensitivity | How much look or movement request an input produces. |
| Filtering | How quickly changes in input affect the request. |
| Context | Which actions are available and how conflicts are resolved. |

A gamepad stick often represents a rotation rate while mouse motion represents an angular displacement. Applying the same time scaling to both can make one device behave incorrectly. Specify the intended mapping and let input engineering handle the device details. Specify degrees per second for a maximum stick-look rate, for example, and an appropriate angular sensitivity per unit of mouse motion.

The character doesn't necessarily reach the requested speed immediately. The character's acceleration, state and collisions still determine actual motion. Keep both requested and resolved directions available in diagnostics.

## Handle context and mode changes

If a camera cut rotates the view by 180 degrees while the player is holding forward, immediately adopting the new basis would reverse their world direction. Possible alternatives include retaining the old basis until the input returns to neutral, rotating the mapping through a defined angular transition, or keeping a world-relative scheme. Each creates different expectations and needs testing.

A lock-on state might turn a character toward a target while movement remains camera-relative or becomes target-relative. Specify what happens when the target is lost, the player exits the mode or the camera encounters a wall.

Use [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes\|Input Design and Control Schemes]] for bindings, remapping and conflicts, and [[Game Design/Camera Movement and Traversal Design/Input Buffering and Forgiving Mechanics\|forgiving input]] for timing. Controls need to work on the supported devices and accommodate different physical needs, including alternative inputs for actions that demand simultaneous buttons or precise movements.

## Compare response curves before chasing sensitivity

Suppose normalized stick magnitude x is between 0 and 1 after dead-zone processing. A linear curve maps output to x. A squared curve maps output to x times x, giving less response near center while still reaching 1 at the edge. Direction is retained separately. Neither is universally better.

| Stick magnitude | Linear | Squared |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0.25 | 0.25 | 0.0625 |
| 0.5 | 0.5 | 0.25 |
| 0.75 | 0.75 | 0.5625 |
| 1 | 1 | 1 |

```mermaid
xychart-beta
    title "Stick response"
    x-axis "Magnitude" [0, 0.25, 0.5, 0.75, 1]
    y-axis "Normalized output" 0 --> 1
    line [0, 0.25, 0.5, 0.75, 1]
    bar [0, 0.0625, 0.25, 0.5625, 1]
```

The line is linear response, the bars are the squared response at the same input magnitudes. This isn't time smoothing. A curve changes output for an input value, while smoothing changes how output follows input over time.

Test small aiming corrections, full-speed turns and rapid reversals separately. A stick might represent angular speed, while a mouse ordinarily provides displacement over a sample interval. Don't apply the same time scaling to both without checking units. See [[Game Design/Camera Movement and Traversal Design/Vehicle Handling and Game Feel\|Vehicle Handling and Game Feel]] for an application to steering.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

[[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|Vector normalization]] and [[Game Design/Mathematics for Game Designers/Coordinate Systems and Reference Frames\|reference frames]] help distinguish input magnitude from requested world movement.

## Make the dead zone and response curve separate decisions

Use a radial dead zone of 0.20 for this fictional controller. Let r be the raw stick magnitude, capped at 1. Values at or below 0.20 produce zero. Above that boundary, remap the remaining range to 0 through 1 before applying the response curve.

$$
m=\max\left(0,\frac{r-0.2}{0.8}\right)
$$

| Raw magnitude | Remapped output | Squared output |
|---:|---:|---:|
| 0.20 | 0 | 0 |
| 0.40 | 0.25 | 0.0625 |
| 0.60 | 0.50 | 0.25 |
| 1.00 | 1 | 1 |

Keep the original direction when the remapped magnitude is positive. At zero output, request zero motion without normalizing a zero input. This example assumes an isotropic radial dead zone, not independent dead zones on the two axes. Without the remapping, the output could jump from zero to a nonzero value at the boundary.

Try the same small direction changes with both curves before adjusting the full-stick turn speed. Test drift, diagonals, a full reversal and neutral release. These parameters are starting experiments, not device standards.

## Specify what happens when the input stays held

A player holds right while a door closes and the camera cuts to the opposite side of the room. The old input may still be physically held, but the reference frame has changed. Decide which parts of the input are continuous and which require a new press.

| Input | Typical interpretation to investigate |
|---|---|
| Stick deflection | Continuous direction or rate request. |
| Button press | One action request at a defined edge. |
| Held button | Sustained action, charge or mode. |
| Release | End of hold or explicit action, depending on mechanic. |
| Toggle | Preserve a state until another request or cancel. |

Don't let a button held for one activity acquire a new meaning by accident when that activity ends. A player holding interact during a door animation shouldn't fire a weapon on return if the physical button now means fire.

For an analog stick, check diagonal magnitude. If horizontal and vertical components are both 1, their vector length is about 1.414. For a controller that caps intended movement magnitude at 1, normalize only when length exceeds 1. Don't normalize every nonzero vector or you'll discard slow analog walking. See [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|vectors]].

Camera-relative control needs a special rule for a nearly vertical camera, where projecting forward onto a horizontal movement plane may produce a near-zero vector. Use a stable yaw or other defined orthonormal basis. If retaining the previous basis across a change in gravity, project and rebuild it on the new movement plane. An independently moving [[Game Design/Camera Movement and Traversal Design/Second-Person Camera Design\|observer]] makes this separation especially important.
