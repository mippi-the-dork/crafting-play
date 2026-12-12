---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/jump-design-and-trajectories/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on choosing jump height, timing, reach and landing behavior.

A jump has several jobs. It needs to move the character, feel responsive, show a readable trajectory and give the player enough information to judge where they'll land.

Start with desired height and time to apex (the highest point). These are often easier to reason about than a gravity multiplier picked at random.

[[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration\|Kinematics]] develops the equations used here, while [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|design parameter selection]] helps expose height and apex time rather than unrelated implementation values.

## Build a simple jump model

Assume a point moving upward with initial vertical velocity u, constant downward acceleration g (positive magnitude), no air resistance and a start height of zero.

The vertical position after elapsed time t is:

```text
y(t) = u*t - 0.5*g*t*t
```

For strictly positive desired height h and time to apex a, then:

```text
g = 2*h/(a*a)
u = g*a
```

For a landing at the starting height, total airborne time is 2a. At constant horizontal speed s, ideal horizontal range is s × 2a.

| Desired height | Time to apex | Downward acceleration | Launch speed | Airborne time |
|---:|---:|---:|---:|---:|
| 0.8 m | 0.4 s | 10 m/s² | 4 m/s | 0.8 s |
| 1.2 m | 0.4 s | 15 m/s² | 6 m/s | 0.8 s |
| 0.8 m | 0.5 s | 6.4 m/s² | 3.2 m/s | 1.0 s |

A landing higher or lower than takeoff changes the airborne time. Don't apply the equal-height formula to uneven terrain. The horizontal range also changes if the player can accelerate, brake or steer in the air.

For the first example in the table, height is 4t minus 5t squared. These idealized samples are in seconds and meters, with landing at the launch height.

| Time (s) | Height (m) |
|---:|---:|
| 0 | 0 |
| 0.2 | 0.6 |
| 0.4 | 0.8 |
| 0.6 | 0.6 |
| 0.8 | 0 |

```mermaid
xychart-beta
    title "Jump height"
    x-axis "Seconds" [0, 0.2, 0.4, 0.6, 0.8]
    y-axis "Meters" 0 --> 1
    line [0, 0.6, 0.8, 0.6, 0]
```

## Shape the jump for the experience

A variable-height jump may respond to releasing the button early by reducing upward speed or increasing downward acceleration. A faster fall may improve the rhythm of repeated jumps. Extra time around the apex can make landings easier to adjust. Those are different changes to the trajectory.

But a jump that is physically capable of crossing a gap isn't automatically reliable. The player needs enough room to take off and land, a clear view of the destination and a predictable response to the input.

Use a measured launch and landing envelope for the actual collision shape. Include standing jumps, running jumps, different approach angles, low ceilings, slopes and moving platforms. Check what happens when a player jumps against a wall or reaches a platform just short of the top.

See [[Game Design/Camera Movement and Traversal Design/Input Buffering and Forgiving Mechanics\|forgiving mechanics]] for input timing and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|level metrics]] for translating a jump into playable geometry. Kyle Pittman's [*Math for Game Programmers: Building A Better Jump*](https://media.gdcvault.com/gdc2016/Presentations/Pittman_Kyle_BuildingBetterJump.pdf) (GDC, 2016) is further reading on designer-facing jump parameters and variations.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

### Compare two early-release policies

Use a separate ideal point-motion example with a launch speed of 5 m/s upward and downward acceleration of 10 m/s². Holding jump produces a maximum height of 1.25 m. At 0.2 s after launch, height is 0.8 m and upward speed is 3 m/s.

If releasing jump immediately reduces upward speed to at most 1 m/s while ascending, the remaining ascent adds 0.05 m, producing an apex of 0.85 m at 0.3 s. If release instead doubles downward acceleration to 20 m/s² without changing the current velocity, the remaining ascent adds 0.225 m, producing an apex of 1.025 m at 0.35 s.

| Policy | Apex height |
|---|---:|
| Hold | 1.25 m |
| Cap upward velocity | 0.85 m |
| Increase downward acceleration | 1.025 m |

The release policies aren't interchangeable. They differ in the immediate velocity change, time to apex and subsequent trajectory. Specify whether the higher gravity persists after the apex and whether the release rule applies only during ascent. Test releases before, at and after the apex and include collision with a low ceiling.

## Design landing windows, not just maximum range

If the goal is a jump over a gap, the useful answer is a range of safe takeoff speeds and positions. A jump that lands beyond the far edge of a narrow platform has also failed.

For an ideal jump beginning at height 0 with upward speed 5 m/s and downward acceleration 10 m/s², the apex comes at 0.5 s and height is 1.25 m. At the original elevation, flight time is 1 s. If the landing surface is 0.8 m higher, solve 5t - 5t² = 0.8. The descending crossing occurs at 0.8 s (the ascending crossing occurs at 0.2 s). At constant 4 m/s horizontal speed, the ideal horizontal range to the descending crossing is 3.2 m instead of 4 m.

| Landing elevation | Descending crossing | Range at 4 m/s |
|---|---:|---:|
| Launch height | 1.0 s | 4.0 m |
| 0.8 m above launch | 0.8 s | 3.2 m |

This assumes no earlier collision or landing on other geometry. You can't use the same maximum gap number for both elevations.

Vary jump release time to test short hops separately from full jumps. Pittman's presentation discusses designer-defined trajectories and changing ascent or descent behavior. Treat the model as a starting point, then measure actual collision and movement. See [[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration\|kinematics]] and [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Switchback Yard]].

## Calculate a usable landing interval

For the raised landing example above, assume an ideal point character with no air steering. The landing surface begins 2.8 m from takeoff and ends at 3.6 m. Reserve 0.2 m at either edge as a design margin for this prototype. The desired descending contact position is therefore between 3.0 and 3.4 m.

At the descending crossing time of 0.8 s, divide each distance by that time. The ideal constant horizontal speed interval is 3.75 to 4.25 m/s, including both margin boundaries under this contract.

| Constant horizontal speed | Position at descending crossing | Result |
|---:|---:|---|
| 3.5 m/s | 2.8 m | Outside margin |
| 4.0 m/s | 3.2 m | Inside margin |
| 4.5 m/s | 3.6 m | Outside margin |

This is a point-trajectory design exercise, not a collision acceptance test. The actual character's collision dimensions, approach, edge contact, landing detection and braking after contact determine whether a landing is usable. If the target is above the apex there is no crossing at all; if it's at the apex, the crossing has zero vertical speed and may not count as a valid descending landing.

Try moving the platform farther away without changing its width. The ideal interval shifts to higher speeds, but its width remains the same at the same crossing time. This helps distinguish a jump that demands a faster approach from one that demands more precise speed control.
