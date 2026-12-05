---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/kinematics-speed-and-acceleration/","dg-note-properties":{}}
---

> **Status: Under Review.** Predict idealized motion before testing it in a game.

A moving platform starts at rest and speeds up to 4 meters per second in 2 seconds. If the acceleration stays constant, it accelerates at 2 meters per second squared.

Kinematics describes motion without requiring a model for the forces causing it. In one dimension with constant acceleration a, initial velocity v0 and initial position x0:

- Velocity after time t is v = v0 + at.
- Position is x = x0 + v0t + 0.5at².
- When acceleration is zero, displacement is constant velocity times time.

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

Suppose a designer wants a jump that rises 1.5 meters and lands back at its starting height after 0.8 seconds. Assume a single constant downward acceleration and no collision. The time to the apex is 0.4 seconds.

At the apex, vertical velocity is zero. With height h and time to apex T, the required gravity magnitude is 2h / T², and the launch speed is 2h / T. In this example those values are 18.75 m/s² and 7.5 m/s respectively. Gravity points down.

If horizontal speed stays at 5 m/s, the theoretical range is 4 meters. Don't build a 4-meter mandatory gap just because that's the mathematical maximum. Radius, landing clearance, acceleration before takeoff, input timing and the actual movement integration all affect usability.

Draw the target envelope in a greybox, then test the available jump from different approach speeds and input times. [[Game Design/Camera Movement and Traversal Design/Jump Design and Trajectories\|Jump Design and Trajectories]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]] are where the reference model becomes level design guidance.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
