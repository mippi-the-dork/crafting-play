---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/movement-metrics-and-level-integration/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on establishing shared measurements that support gameplay and level production.

A level designer builds a beautiful staircase, but the character snags on the third step. The stairs were built against a reference image, not the character's step height and collision.

Build against the behavior of the playable character and camera, not just the dimensions of the asset.

## Establish a metrics sheet

| Metric | Specify | Test with |
|---|---|---|
| Standing and crouched collision | Width, height, shape and clearance. | Doorways, ceilings and stance changes. |
| Step and slope | Maximum allowed step and slope under defined surface conditions. | Fixtures above and below each boundary. |
| Running and braking | Maximum speed and stopping distances. | Corners, ledges and reversals. |
| Jump envelope | Reach by launch speed, height and heading. | Near and far landing surfaces. |
| Traversal eligibility | Ranges, angles, heights and destination requirements. | Ledges, anchors and blocked exits. |
| Camera rig | Pivot, desired offsets, FOV and fallback distance or framing. | Tight passages and changing elevations. |
| Interaction reach | Distance, angle, visibility and other eligibility. | Approaching objects from several positions. |

Use one unit convention and record the build in which the metrics were measured. If the movement controller changes, an old jump-range diagram can become misleading. Store the source values and relevant test results where level designers can discover them.

## Design for a usable envelope

An envelope is the range of reachable outcomes under stated conditions. A successful jump at maximum run speed from the exact ledge isn't evidence that every player can cross that gap. Allow room for approach variation, timing, body dimensions and landing recovery. Test with intended players rather than making an arbitrary safety factor into a universal rule.

The same goes for the camera. A room that technically allows the character to move may not provide the view needed to perform the action. Test readability at the speeds and directions people actually use.

### Treat tolerance as part of the approved metric

A corridor with a 1.4 m opening and a 0.8 m wide collision shape has 0.3 m of clearance on each side when the character is centered. If the design requires at least 0.1 m of remaining clearance on each side, the allowed lateral displacement from center is 0.2 m in either direction. This ideal calculation assumes parallel walls and no change in body width or orientation.

Use offsets of 0, 0.2 and 0.21 m as separate fixture cases. With inclusive boundaries, the first two meet the margin and the third does not, even though the third may still physically fit.

This distinction is useful in level production. Minimum collision fit answers whether the body can pass. The approved usable envelope answers whether the opening supports the intended approach without requiring more precision than planned. Record both. Check turns, slopes and camera clearance separately because the straight opening calculation cannot establish those conditions.

## Build a metrics gym

Make reusable fixtures with labels or measured dimensions. Don't require a full level to reproduce each problem.

- [ ] A row of doors with several widths and heights, plus corners and low beams.
- [ ] Ramps, steps and narrow ledges around the actual movement limits.
- [ ] Gaps with adjustable width, landing depth and elevation.
- [ ] Takeoff and stopping markers, a straight run and a reversal lane.
- [ ] Camera obstruction fixtures with a variety of wall angles, moving doors and overhead obstacles.
- [ ] Interaction targets with marked distances and approach angles.
- [ ] Traversal combinations, including interruption and recovery.

Keep a representative slice of actual content too. A fixture isolates behavior, while a level shows the combined demands of space, threats, cues and player attention.

See [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry\|spatial metrics]] for the wider geometric design, [[Game Design/Level and Encounter Design/Greyboxing and Blockouts\|greyboxing]] for early construction and [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|the 3Cs contract]] for managing shared changes.

## Work backward from the required reaction space

Suppose a player moves toward a barrier at 4 m/s, takes 0.25 s from seeing it to beginning braking, and then brakes at a constant 8 m/s². The reaction segment is 1 m and braking needs another 1 m. The ideal total is 2 m, before any geometry or collision margin. At 6 m/s, the same assumptions require 1.5 m of reaction space and 2.25 m of braking space, totaling 3.75 m.

| Speed (m/s) | Reaction distance (m) | Braking distance (m) | Total (m) |
|---:|---:|---:|---:|
| 4 | 1 | 1 | 2 |
| 6 | 1.5 | 2.25 | 3.75 |

For approach speed $v$ in meters per second, delay $t_r$ in seconds and positive braking magnitude $a$ in meters per second squared:

$$
d_{\mathrm{total}}=vt_r+\frac{v^2}{2a}
$$

Both terms are distances in meters. For the same 0.25-second delay and braking magnitude of 8 m/s², the total at 2, 4, 6 and 8 m/s is 0.75, 2, 3.75 and 6 m respectively.

```mermaid
xychart-beta
    title "Reaction and stopping space"
    x-axis "Speed (m/s)" [2, 4, 6, 8]
    y-axis "Distance (m)" 0 --> 8
    bar [0.5, 1, 1.5, 2]
    line [0.75, 2, 3.75, 6]
```

Bars show reaction distance alone. The line shows total ideal distance including braking. It grows faster than speed under these assumptions.

These are hypothetical agreed test conditions, not measured human reaction times or real-world vehicle safety guidance. Under this model, the barrier must become recognizable no later than the point at which the remaining usable travel distance equals the required stopping distance plus any additional margin. If players still miss it, check attention, cue contrast, actual speed and the stopping rule. See [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum\|Acceleration Deceleration and Momentum]] and [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|Camera Framing and Composition]].

## Calculate a usable approach speed

Imagine the camera reveals a barrier 3 m ahead of the character's collision surface. Reserve 0.5 m of that distance as a design margin. With the same reaction delay of 0.25 s and braking magnitude of 8 m/s², the available stopping distance is 2.5 m.

At 4 m/s the ideal required space is 2 m, leaving the specified margin intact. At 5 m/s it is 1.25 + 1.5625 = 2.8125 m, exceeding the available space. Solving the stopping-distance equation for nonnegative speed gives v = sqrt((a × delay)² + 2a × available distance) - a × delay. Here that is sqrt(44) - 2, or about 4.63 m/s. It isn't a controller recommendation or a measured human limit.

Test the measured reveal distance from the collision surface rather than the camera position. If the required approach speed is higher, the team can change visibility, braking, geometry or the intended challenge. Don't simply ask the level designer to widen every room.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

[[Game Design/World Design and Environmental Systems/World Density and Content Distribution\|World density]] and [[Game Design/World Design and Environmental Systems/World Streaming and Simulation Boundaries\|streaming boundaries]] depend on actual movement speed and route conditions.

[[Game Design/Mathematics for Game Designers/Numbers Units and Ratios\|Units and ratios]], [[Game Design/Mathematics for Game Designers/Geometry Bounds and Intersection Tests\|geometric bounds]] and [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|debug visualization]] help turn spatial targets into reproducible checks.

## Distinguish minimum fit from comfortable use

A collision capsule with a diameter of 0.8 m may fit through a straight 1 m opening in ideal alignment. It has only 0.1 m of lateral clearance on either side when centered. An opening of 1.4 m leaves 0.3 m per side. These are geometric estimates for a straight, rectangular opening, not actual controller tolerances.

| Opening width | Clearance on each side at center |
|---:|---:|
| 0.8 m | 0 m |
| 1.0 m | 0.1 m |
| 1.4 m | 0.3 m |

A door you walk through slowly can have a different usable margin from a door you sprint through while escaping enemies. Build both fixtures. Include trim, door animation, corner approaches, camera obstruction and any larger playable characters.

For each metric, record a theoretical limit, a measured working range and the dimensions approved for routine content. Mark intentionally demanding spaces separately. Don't commit to a single universal doorway width for every activity.

When art replaces greybox geometry, recheck actual collision and visibility with the same fixture. Decorative meshes can reduce a previously safe camera space without touching character collision. A metrics change needs an owner and a list of affected levels, as described in [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|the production contract]].
