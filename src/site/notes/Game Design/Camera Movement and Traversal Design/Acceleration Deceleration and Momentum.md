---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/acceleration-deceleration-and-momentum/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on how starting, turning and stopping affect movement feel.

Top speed tells you how fast a character can move once they're up to speed. It doesn't tell you how they feel when the player releases the stick or tries to turn before a ledge.

## Work with simple estimates

Suppose a character accelerates from rest to 4 m/s at a constant 10 m/s², on a flat unobstructed path. It takes 0.4 seconds and moves 0.8 m. If they brake from 4 m/s with the same magnitude of constant deceleration, the stopping distance is also 0.8 m.

For constant acceleration in a straight line:

- Time to reach target speed from rest = target speed / acceleration.
- Distance traveled from rest = 0.5 × acceleration × time².
- Stopping distance from speed v with constant braking magnitude b = v² / (2 × b).

Use compatible units. These are ideal continuous motion equations, not guarantees of the result from an actual game controller. Friction, damping, discrete updates, slopes, changes of control and collision may change the result.

| Starting speed | Braking magnitude | Ideal stopping distance |
|---:|---:|---:|
| 2 m/s | 10 m/s² | 0.2 m |
| 4 m/s | 10 m/s² | 0.8 m |
| 6 m/s | 10 m/s² | 1.8 m |
| 4 m/s | 20 m/s² | 0.4 m |

Doubling speed quadruples stopping distance if braking stays constant. That can affect ledge placement and how early a camera needs to reveal a hazard.

At the same braking magnitude of 10 m/s², stopping distance grows with the square of starting speed. The fourth row above uses a different braking magnitude and is not plotted.

```mermaid
xychart-beta
    title "Ideal stopping distance"
    x-axis ["2 m/s", "4 m/s", "6 m/s"]
    y-axis "Meters" 0 --> 2
    bar [0.2, 0.8, 1.8]
```

### Compare stopping policies at low speed

A constant braking magnitude and a proportional damping rule can both slow a character, but they produce different stopping behavior. Constant braking reduces speed by the same amount per second until zero. Proportional damping reduces speed by a fraction of its current value over a given interval.

For a fictional damping controller that halves speed every 0.2 s, a character starting at 4 m/s reaches 2, 1 and 0.5 m/s after 0.2, 0.4 and 0.6 s respectively. Under ideal continuous exponential damping, a positive initial speed approaches zero without reaching it in finite time. The total remaining travel distance is finite: with half-life 0.2 s and starting speed 4 m/s, it is 4 × 0.2 / ln(2), approximately 1.154 m, before any stop threshold or collision. A practical controller might use a declared stop threshold and clamp to zero.

| Time | Constant brake at 10 m/s² | Half-life 0.2 s |
|---:|---:|---:|
| 0 s | 4 m/s | 4 m/s |
| 0.2 s | 2 m/s | 2 m/s |
| 0.4 s | 0 m/s | 1 m/s |
| 0.6 s | 0 m/s | 0.5 m/s |

These controllers agree at one sample but not throughout the stop. If the player needs to balance near a ledge, the remaining low-speed motion may matter more than the initial deceleration. Test distance and time until the actual stop condition, including the final clamp.

## Choose how turns work

A character could immediately change the direction of velocity when input changes, preserve some sideways momentum or depend on character facing and steering. Test a full reversal separately from a 90-degree turn. A player may feel in control when running in a straight line but slide past every doorway.

Braking doesn't need to use the same value as acceleration. You may want a heavier start with precise stopping, or a quick start with deliberate commitment to momentum. If a dodge temporarily overrides these rules, define how normal movement resumes.

Momentum is mass times velocity in physics. Designers often use the word informally for retaining movement or speed. Be explicit about which behavior you're tuning. A moving platform can transfer velocity without simulating the full dynamics of mass.

Use [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|level integration]] to translate stopping and turning into content constraints. In [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Switchback Yard]], a higher speed changes the landing range and the view distance needed for advance warning.

## Compare time to stop and distance to stop

Under ideal constant braking magnitude 8 m/s², stopping from speed v takes v / 8 seconds and covers v squared / 16 meters. No reaction delay, surface changes or speed-dependent braking are included.

| Initial speed (m/s) | Time (s) | Distance (m) |
|---:|---:|---:|
| 2 | 0.25 | 0.25 |
| 4 | 0.5 | 1 |
| 6 | 0.75 | 2.25 |
| 8 | 1 | 4 |

```mermaid
xychart-beta
    title "Ideal braking distance"
    x-axis "Initial speed (m/s)" [2, 4, 6, 8]
    y-axis "Distance (m)" 0 --> 5
    line [0.25, 1, 2.25, 4]
```

A speed increase that seems minor in a wide movement gym may break a short ledge or make a narrow corner difficult. Check actual achieved acceleration and collision behavior with [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]]. For driving, see [[Game Design/Camera Movement and Traversal Design/Vehicle Handling and Game Feel\|Vehicle Handling and Game Feel]].

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

[[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration\|Kinematics]] and [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|time steps]] establish reference equations for testing acceleration, braking and their numerical implementation.

## A reversal isn't always a stop

Take a controller moving right at 4 m/s. The player requests full left movement. If braking uses 10 m/s² until zero and acceleration uses 20 m/s² afterward, the ideal straight-line reversal takes 0.4 s to stop and another 0.2 s to reach 4 m/s left. During braking it moves another 0.8 m right. During the new acceleration it moves 0.4 m left.

| Event | Time from reversal | Displacement from start |
|---|---:|---:|
| Request opposite direction | 0.0 s | 0 m |
| Velocity reaches zero | 0.4 s | +0.8 m |
| Full opposite speed | 0.6 s | +0.4 m |

The character is still to the right of where the reversal began at the end of this test. A player watching only the facing animation might think they've turned immediately while the body continues drifting toward the gap.

Try stopping without changing facing, then turning without stopping fully. On a two-dimensional movement plane, changing the velocity direction and reducing its magnitude are distinct operations. A controller can retain forward motion while applying sideways acceleration, which produces a curved path.

Keep a separate test for analog releases, digital reversals and movement on slopes. Work with [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|animation]] on readable anticipation and foot contact, and [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|playtesting]] on whether the overshoot supports the intended challenge.

## Separate response delay from braking

A character moving at 6 m/s receives a stop request. In this paper model, the controller continues at the same speed for 0.15 s before applying a constant braking magnitude of 10 m/s². The delay represents the controller's response after the request, not the player's reaction time.

| Distance component | Result |
|---|---:|
| Travel before braking | 0.9 m |
| Travel while braking | 1.8 m |
| Total after request | 2.7 m |
| Time after request | 0.75 s |

If the player has 2.5 m of usable floor remaining when they issue the request, the character overshoots by 0.2 m. Doubling braking magnitude reduces the braking portion to 0.9 m, but the initial 0.9 m remains. Reducing the delay instead changes the distance traveled before braking without changing the braking curve.

For a 2 m stopping budget with the original delay, only 1.1 m remains for braking. The ideal required braking magnitude is 36 / (2 × 1.1), or about 16.36 m/s². If the delay alone consumes the entire budget or more, no finite constant braking magnitude can stop a character with positive speed within that budget.

> [!tip]
> Measure from the moment the request enters the gameplay system, the moment velocity begins changing, and the moment the body stops. A single total time doesn't tell you which part of the controller needs work.

Use [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition|camera framing]] to account for the separate time the player needs to recognize a hazard and decide to act. The floor budget here already excludes body clearance and any desired edge margin.

## Interactive exercise: tune stopping distance

Adjust starting speed and braking magnitude. The graph shows ideal stopping distance for the selected braking value. The selected point corresponds to the current speed.

At 4 m/s and 10 m/s² braking, stopping takes 0.4 seconds and covers 0.8 m. Double speed to 8 m/s without changing braking. The time doubles but the distance quadruples to 3.2 m. Consider what that means for the distance between a visible hazard and a ledge.

This is constant braking on a flat unobstructed path, with no reaction delay, collision or controller-specific rules. Use [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metrics]] to check the actual level and controller.

```play-lab
stopping-distance
```

## Exercise: reserve room for a delayed braking response

Use the stopping-distance exercise with speed 6 m/s and braking 12 m/s². The ideal stopping distance is 1.5 m. If braking begins 0.2 seconds after the stop request and speed stays constant during that delay, the character travels another 1.2 m before braking.

The combined distance is 2.7 m. A 2 m floor budget therefore supports the ideal brake but not the delayed response.

Try speed 4 m/s at the same braking magnitude. Ideal braking covers about 0.67 m and the delay adds 0.8 m, for a total of about 1.47 m.

The existing tool models braking only. Add response distance separately and reserve any clearance or safety margin. Test the actual controller rather than treating the calculated limit as a guaranteed safe platform dimension.
