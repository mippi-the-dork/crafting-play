---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/interpolation-easing-and-smoothing/","dg-note-properties":{}}
---

> **Status: Polished.** Control how values change between known states.

A door moves from 0 to 2 meters along its rail over one second. The halfway position could be 1 meter, but the path through time doesn't have to have constant speed.

Linear interpolation (lerp) between values a and b is a + (b - a)t. For a transition with t between 0 and 1 inclusive, the output runs from a to b. Values outside that interval extrapolate unless the implementation clamps them.

| t | Linear fraction | Smoothstep fraction 3t² - 2t³ |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0.25 | 0.25 | 0.15625 |
| 0.5 | 0.5 | 0.5 |
| 0.75 | 0.75 | 0.84375 |
| 1 | 1 | 1 |

Smoothstep starts and ends with zero slope with respect to normalized time. For this two-meter, one-second transition, its midpoint speed is 3 m/s, compared with 2 m/s for linear interpolation. Applying it to the door's normalized elapsed time produces a gentle start and finish. It doesn't guarantee that the door moves at a safe speed or has correct collision.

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

For a one-second transition, calculate t = clamp(elapsed / 1 second, 0, 1) and interpolate from a stored start to a stored end. A zero-duration transition needs a separate immediate-completion rule; a negative duration is invalid. If the target moves every frame, a follow system may instead repeatedly move a fraction of the current error. Using the same fraction per frame makes behavior depend on frame rate.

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

## Compare a fixed transition with a repeated lerp

A camera needs to move from position 0 to 10 meters. A fixed-duration transition lasting one second uses normalized elapsed time and a stored starting point.

$$
x(t)=a+(b-a)t
$$

Here $t$ is a fraction from 0 to 1, not an unbounded time in seconds. At the halfway point the linear position is 5 meters.

A different rule moves halfway toward the target every update. After four updates its remaining error is 0.625 meters. Doubling the update rate removes that error much faster in real time, because the fraction is applied more often.

For a fixed target, a half-life $h$ provides a way to express that behavior in seconds.

$$
e(t)=e_0\,2^{-t/h}
$$

The remaining error $e(t)$ begins at $e_0$. Suppose the initial error is 10 meters and the half-life is 0.5 seconds.

| Elapsed seconds | Remaining error (m) |
|---:|---:|
| 0 | 10 |
| 0.5 | 5 |
| 1.0 | 2.5 |
| 1.5 | 1.25 |
| 2.0 | 0.625 |

```mermaid
xychart-beta
    title "Remaining follow error"
    x-axis "Seconds" [0,0.5,1,1.5,2]
    y-axis "Meters" 0 --> 10
    line [10,5,2.5,1.25,0.625]
```

The camera doesn't reach its target exactly in finite time under this ideal model. Define a snap tolerance if it must settle. A moving target, restrictions or collisions change the behavior. See [[Game Design/Camera Movement and Traversal Design/Camera Assistance and Player Control\|camera assistance]] and [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|collision recovery]].

## Interactive exercise: compare interpolation curves

Compare linear movement and smoothstep for a door moving from zero to two meters in one second. Change the normalized elapsed fraction to inspect the two positions.

At 0.25, linear interpolation produces 0.5 m and smoothstep produces 0.3125 m. At 0.5, both reach 1 m. At 0.75, the smoothstep position is 1.6875 m while linear is 1.5 m. Both arrive at 2 m at the end.

The graph describes position over elapsed fraction. It does not simulate collision, physical forces or following a changing target. See [[Game Design/Mathematics for Game Designers/Functions Curves and Graphs\|functions and curves]] and [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|animation and gameplay integration]].

```play-lab
interpolation
```

## Express smoothing in terms of a half-life

A camera follows a fixed target using exponential smoothing. Rather than choosing an interpolation fraction per frame, the designer specifies how long it takes to remove half of the remaining position error.

For a positive half-life $h$ and elapsed time $\Delta t$, the interpolation fraction is:

$$
\alpha=1-2^{-\Delta t/h}
$$

$$
x_{\text{new}}=x+(x_{\text{target}}-x)\alpha
$$

Suppose the target is ten meters away and the half-life is 0.5 seconds. With no target movement or collision, the remaining error behaves as follows.

| Elapsed time | Remaining error | Distance covered |
|---:|---:|---:|
| 0 s | 10 m | 0 m |
| 0.5 s | 5 m | 5 m |
| 1 s | 2.5 m | 7.5 m |
| 1.5 s | 1.25 m | 8.75 m |
| 2 s | 0.625 m | 9.375 m |

```mermaid
xychart-beta
    title "Remaining camera error"
    x-axis "Seconds" [0,0.5,1,1.5,2]
    y-axis "Meters" 0 --> 10
    line [10,5,2.5,1.25,0.625]
```

Two successive half-second updates produce the same result as one full-second update for this fixed target, apart from numerical precision. A moving target sampled at different times can still produce different trajectories.

Exponential smoothing approaches the target without mathematically reaching it in finite time. If the camera needs a definite arrival event, specify a tolerance or use a different transition contract. A zero half-life is outside this equation's domain. The Play Lab requires a strictly positive half-life and nonnegative elapsed time. If your game supports instant snapping, define it as a separate rule rather than dividing by zero.

See [[Game Design/Camera Movement and Traversal Design/Camera Design Fundamentals|camera design]] and [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence|frame independence]].

```play-lab
half-life
```

## Exercise: compare actual positions and remaining error

The interpolation exercise displays two positions along the same two-meter path. At elapsed fraction 0.25, linear interpolation reaches 0.5 m and smoothstep reaches 0.3125 m. At 0.5, both reach 1 m. At 0.75, the respective positions are 1.5 m and 1.6875 m.

Equal positions at the midpoint do not imply equal velocity. Smoothstep's derivative is 6t(1-t), which is 1.5 at the midpoint. Multiply by the path length and divide by the duration to obtain the speed along this straight path. The curves describe the progress of a fixed transition, not how a moving target is followed.

In the half-life exercise, compare 0.5-second half-life and one second elapsed against one-second half-life and two seconds elapsed. Both represent two half-lives, leaving 2.5 m of the original ten-meter error. The elapsed-half-lives readout makes that relationship explicit. See [[Game Design/Camera Movement and Traversal Design/Camera Design Fundamentals|camera design]].
