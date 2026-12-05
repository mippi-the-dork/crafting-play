---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/acceleration-deceleration-and-momentum/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on how starting, turning and stopping affect movement feel.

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

## Choose how turns work

A character could immediately change the direction of velocity when input changes, preserve some sideways momentum or depend on character facing and steering. Test a full reversal separately from a 90-degree turn. A player may feel in control when running in a straight line but slide past every doorway.

Braking doesn't need to use the same value as acceleration. You may want a heavier start with precise stopping, or a quick start with deliberate commitment to momentum. If a dodge temporarily overrides these rules, define how normal movement resumes.

Momentum is mass times velocity in physics. Designers often use the word informally for retaining movement or speed. Be explicit about which behavior you're tuning. A moving platform can transfer velocity without simulating the full dynamics of mass.

Use [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|level integration]] to translate stopping and turning into content constraints. In [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practicum\|Switchback Yard]], a higher speed changes the landing range and the view distance needed for advance warning.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

[[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration\|Kinematics]] and [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|time steps]] establish reference equations for testing acceleration, braking and their numerical implementation.
