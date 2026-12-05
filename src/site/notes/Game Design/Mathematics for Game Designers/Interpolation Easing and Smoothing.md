---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/interpolation-easing-and-smoothing/","dg-note-properties":{}}
---

> **Status: Under Review.** Control how values change between known states.

A door moves from 0 to 2 meters along its rail over one second. The halfway position could be 1 meter, but the path through time doesn't have to have constant speed.

Linear interpolation (lerp) between values a and b is a + (b - a)t. For a transition with t between 0 and 1 inclusive, the output runs from a to b. Values outside that interval extrapolate unless the implementation clamps them.

| t | Linear fraction | Smoothstep fraction 3t² - 2t³ |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0.25 | 0.25 | 0.15625 |
| 0.5 | 0.5 | 0.5 |
| 0.75 | 0.75 | 0.84375 |
| 1 | 1 | 1 |

Smoothstep starts and ends with zero slope. Applying it to the door's normalized elapsed time produces a gentle start and finish. It doesn't guarantee that the door moves at a safe speed or has correct collision.

Bars are the linear fraction. The line is smoothstep. Both start and finish at the same values, but the change is distributed differently across time.

```mermaid
xychart-beta
    title "Linear and smoothstep"
    x-axis "Normalized time" [0, 0.25, 0.5, 0.75, 1]
    y-axis "Fraction" 0 --> 1
    bar [0, 0.25, 0.5, 0.75, 1]
    line [0, 0.15625, 0.5, 0.84375, 1]
```

## A fixed duration is different from following a target

For a one-second transition, calculate t = clamp(elapsed / 1 second, 0, 1) and interpolate from a stored start to a stored end. If the target moves every frame, a follow system may instead repeatedly move a fraction of the current error. Using the same fraction per frame makes behavior depend on frame rate.

For exponential smoothing toward a fixed target with decay rate k in inverse seconds, use alpha = 1 - exp(-k × dt). Update x to lerp(x, target, alpha) with a nonnegative dt in seconds and k >= 0. With a constant target, two half-second updates have the same mathematical result as one one-second update. A changing target or collision may break equivalence.

For rotations, use an appropriate angle or quaternion interpolation method and define arc behavior. Lerp isn't a universal substitute for a motion controller. See [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|frame independence]] and [[Game Design/Camera Movement and Traversal Design/Camera Assistance and Player Control\|camera assists]].

## Tune a follow camera in seconds, not frames

For exponential smoothing, half-life is the time required to remove half the remaining error while the target stays fixed. If you want a 0.25 second half-life, use alpha = 1 - 2^(-dt / 0.25) in the lerp update. The equivalent decay constant is ln(2) / 0.25, or about 2.773 per second.

A sudden target move from 0 to 8 meters leaves this much position error:

```mermaid
xychart-beta
    title "Camera error"
    x-axis "Seconds" [0, 0.25, 0.5, 0.75, 1]
    y-axis "Error (m)" 0 --> 8
    line [8, 4, 2, 1, 0.5]
```

That curve never reaches the target exactly in finite time in the mathematical model. If the camera must settle completely, define a snap tolerance. A moving target may produce persistent lag. A shorter half-life reduces lag, but can also expose rapid changes in target position.

Try the same fixed target at 30 and 120 updates per second. Then try sudden reversals and collisions separately, since obstacle handling and a moving target change the assumptions. See [[Game Design/Camera Movement and Traversal Design/Camera Assistance and Player Control\|Camera Assistance and Player Control]] and [[Game Design/Camera Movement and Traversal Design/Motion Comfort and Accessibility\|Motion Comfort and Accessibility]].

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
