---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/movement-metrics-and-level-integration/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on establishing shared measurements that support gameplay and level production.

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

## Build a metrics gym

Make reusable fixtures with labels or measured dimensions. Don't require a full level to reproduce each problem.

- A row of doors with several widths and heights, plus corners and low beams.
- Ramps, steps and narrow ledges around the actual movement limits.
- Gaps with adjustable width, landing depth and elevation.
- Takeoff and stopping markers, a straight run and a reversal lane.
- Camera obstruction fixtures with a variety of wall angles, moving doors and overhead obstacles.
- Interaction targets with marked distances and approach angles.
- Traversal combinations, including interruption and recovery.

Keep a representative slice of actual content too. A fixture isolates behavior, while a level shows the combined demands of space, threats, cues and player attention.

See [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry\|spatial metrics]] for the wider geometric design, [[Game Design/Level and Encounter Design/Greyboxing and Blockouts\|greyboxing]] for early construction and [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|the 3Cs contract]] for managing shared changes.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

[[Game Design/World Design and Environmental Systems/World Density and Content Distribution\|World density]] and [[Game Design/World Design and Environmental Systems/World Streaming and Simulation Boundaries\|streaming boundaries]] depend on actual movement speed and route conditions.

[[Game Design/Mathematics for Game Designers/Numbers Units and Ratios\|Units and ratios]], [[Game Design/Mathematics for Game Designers/Geometry Bounds and Intersection Tests\|geometric bounds]] and [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|debug visualization]] help turn spatial targets into reproducible checks.
