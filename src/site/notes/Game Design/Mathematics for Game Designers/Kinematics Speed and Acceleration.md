---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/kinematics-speed-and-acceleration/","dg-note-properties":{}}
---

> **Status: Polished.** Predict idealized motion before testing it in a game.

A moving platform starts at rest and speeds up to 4 meters per second in 2 seconds. If the acceleration stays constant, it accelerates at 2 meters per second squared.

Kinematics describes motion without requiring a model for the forces causing it. In one dimension with constant acceleration a, initial velocity v0 and initial position x0:

- Velocity after time t is v = v0 + at.
- Position is x = x0 + v0t + 0.5at².
- When acceleration is zero, displacement is constant velocity times time. Speed is the magnitude of velocity, so distance traveled is not necessarily the magnitude of the net displacement if the motion reverses. These equations use signed velocity and acceleration along the chosen axis, with time measured from the initial state.

For this platform starting at x0 = 0:

| Time (seconds) | Velocity (m/s) | Position (m) |
|---:|---:|---:|
| 0 | 0 | 0 |
| 1 | 2 | 1 |
| 2 | 4 | 4 |

Acceleration is a rate of change of velocity, not the same as speed. A character can be accelerating while slowing down if acceleration points opposite velocity. An object traveling around a curve can change velocity even if its speed stays constant.

## Predict a projectile

Assume a flat 2D world, +y up, no drag, no collisions and gravity of -10 m/s². Launch from (0, 0) with velocity (6, 5) m/s. At t = 0.5 seconds, position is (3, 1.25). At t = 1 second, position is (6, 0). The ideal apex is at t = 0.5 seconds.

Plot the vertical position only. At constant horizontal speed, these equally spaced time samples correspond to equally spaced horizontal positions.

| Time (s) | Height (m) |
|---:|---:|
| 0 | 0 |
| 0.25 | 0.9375 |
| 0.5 | 1.25 |
| 0.75 | 0.9375 |
| 1 | 0 |

```mermaid
xychart-beta
    title "Projectile height"
    x-axis "Seconds" [0, 0.25, 0.5, 0.75, 1]
    y-axis "Meters" 0 --> 1.5
    line [0, 0.9375, 1.25, 0.9375, 0]
```

The actual engine may integrate movement in discrete steps, use different gravity during parts of a jump or detect a collision before the theoretical endpoint. Treat the equations as a reference model. Compare them with a trace from the prototype.

[[Game Design/Camera Movement and Traversal Design/Jump Design and Trajectories\|jump design]] works backward from design targets. [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|time steps]] and [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|movement tuning]] cover the difference between predicting a motion and evaluating how it feels.

## Work backward from jump height and airtime

Suppose a designer wants a jump that rises 1.5 meters and lands back at its starting height after 0.8 seconds. Assume a single constant downward acceleration and no collision. The time to the apex is 0.4 seconds. This is half the airtime because the model uses one constant downward acceleration and returns to the starting height.

At the apex, vertical velocity is zero. With height h and time to apex T, the required gravity magnitude is 2h / T², and the launch speed is 2h / T. In this example those values are 18.75 m/s² and 7.5 m/s respectively. Gravity points down.

If horizontal speed stays at 5 m/s, the theoretical range is 4 meters. Don't build a 4-meter mandatory gap just because that's the mathematical maximum. Radius, landing clearance, acceleration before takeoff, input timing and the actual movement integration all affect usability.

Draw the target envelope in a greybox, then test the available jump from different approach speeds and input times. [[Game Design/Camera Movement and Traversal Design/Jump Design and Trajectories\|Jump Design and Trajectories]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]] are where the reference model becomes level design guidance.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].

## Predict stopping space before building the level

A character travels at speed $v_0$ along a straight path. Braking applies constant acceleration opposite the motion, with magnitude $b>0$. Use a nonnegative initial speed and stop applying this model when speed reaches zero. Under these ideal conditions, the time and distance needed to stop are

$$
t_{\text{stop}}=\frac{v_0}{b}
$$

$$
d_{\text{stop}}=\frac{v_0^2}{2b}
$$

For speed 6 m/s and braking magnitude 12 m/s², the stop takes 0.5 seconds and travels 1.5 meters.

If the player cannot begin braking until 0.2 seconds after a cue first appears, and speed stays constant during that interval, the character travels another 1.2 meters before braking begins. The total is 2.7 meters, before adding body clearance or another margin required by the design.

| Starting speed | Braking time | Braking distance |
|---:|---:|---:|
| 3 m/s | 0.25 s | 0.375 m |
| 6 m/s | 0.50 s | 1.5 m |
| 9 m/s | 0.75 s | 3.375 m |

The important difference is that braking distance increases with speed squared. A modest change to sprint speed might invalidate an existing route.

If the initial speed is zero, the stop time and distance are both zero. If braking magnitude is zero and the character is moving, this model gives no finite stopping time. It would be a mistake to divide by zero or let the braking equation reverse velocity after the stop. When evaluating a movement trace, identify the first stop rather than extending the constant acceleration indefinitely.

### Practice problem

Your fictional character travels at 8 m/s and must stop within 2 meters once braking begins. What constant braking magnitude would be required in this ideal model?

> [!EXAMPLE]- Worked answer
> Rearranging the distance equation gives braking magnitude 64 / 4 = 16 m/s². The character takes 0.5 seconds to stop. Measure the actual controller instead of assuming it'll match this estimate.

Use [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum\|momentum]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|level integration]] for the production implications.

## Include reaction time when estimating stopping distance

A vehicle moves at 12 m/s. After a warning appears, there is a delay of 0.25 seconds before braking begins. Once braking starts, the vehicle decelerates at a constant magnitude of 6 m/s² until it stops.

The distance traveled during the delay is $v\tau$. The braking distance is $v^2/(2a)$.

$$
d_{\text{total}}=v\tau+\frac{v^2}{2a}
$$

For the stated values, the reaction distance is three meters and the braking distance is twelve meters. Total stopping distance is fifteen meters, and the total elapsed time is 2.25 seconds.

| Initial speed | Delay distance | Braking distance | Total |
|---:|---:|---:|---:|
| 6 m/s | 1.5 m | 3 m | 4.5 m |
| 12 m/s | 3 m | 12 m | 15 m |
| 18 m/s | 4.5 m | 27 m | 31.5 m |

Here $v$ is nonnegative initial speed, $\tau$ is nonnegative delay in seconds, and $a$ is a strictly positive braking magnitude, not signed acceleration. The braking portion grows quadratically with speed under this model. Doubling the speed quadruples the braking distance, even though the delay distance only doubles.

This helps establish preliminary spacing for racing hazards, moving platforms and traversal warnings. It is not a claim about real-world driver reaction times. The fictional delay could represent input buffering, animation commitment or a designer-authored response delay.

Test the actual movement controller, including slopes, collision, acceleration changes and any speed-dependent braking rules. See [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration|movement metrics]] and [[Game Design/Mathematics for Game Designers/Functions Curves and Graphs|curves]].
