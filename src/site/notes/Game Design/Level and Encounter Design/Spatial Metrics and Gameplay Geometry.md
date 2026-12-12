---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/spatial-metrics-and-gameplay-geometry/","dg-note-properties":{}}
---

> **Status: Polished.** Practical notes on measuring space in relation to the game's actual rules. All numerical examples are illustrative.

A two-meter doorway isn't automatically a good doorway. A character may fit through it while the camera clips the wall. Two players may need to pass each other. An enemy may be taller than the character. Measure what has to work, not just what looks right. [[Game Design/Puzzle Design/Spatial and Environmental Puzzles\|Spatial puzzles]] uses these measurements to test movement requirements and interaction relationships. Use [[Game Design/Procedural Content Design/Procedural Level and World Design\|procedural level design]] to examine why a connected room graph still needs geometry and traversal validation.

Level design metrics are the dimensions and other measurable relationships that let gameplay work reliably in a space. Treat them as a shared design contract, not a universal standard.

The [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metrics and level integration]] chapter develops the shared metrics gym. [[Game Design/Camera Movement and Traversal Design/Jump Design and Trajectories\|Jump design]] and [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum\|acceleration and braking]] provide ideal calculations to guide its fixtures.

[[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|AI navigation]] adds agent-specific movement constraints and path following to the player's geometry requirements.

## Measure the playable character

| Metric | Why it matters |
|---|---|
| Collision width and height | Minimum clear space, including crouching if supported |
| Step and slope limits | Which surfaces can be traversed without a special action |
| Movement speed and acceleration | Travel time and distance needed to stop or change direction |
| Jump envelope | Reachable distance and height at different starting speeds |
| Camera position and field of view | What is visible, especially around obstacles |
| Interaction reach | Distance and angles at which an action is available |
| AI traversal and attack reach | Whether threats can actually use the space as intended |

Don't use an asset's rendered size as a substitute for its collision bounds. Test the character, camera and any equipment that affects movement together.

## Distances have consequences

If a character travels at a constant five meters per second, crossing a twenty-meter straight corridor takes four seconds. That's an estimate. Acceleration, braking, turning, surface effects and obstructions can change the real duration.

For a simple jump model with constant gravity, no air control, starting and ending at the same height, and horizontal speed held at four meters per second, a measured airborne time of 0.8 seconds gives a horizontal range of 3.2 meters. That theoretical distance isn't a safe gap width. Collision shape, takeoff timing, landing constraints and control forgiveness affect the reachable envelope. [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat\|Spatial combat]] develops the relationship between character position, collision and apparent reach.

Build a test range with gaps and elevations in known increments. Test at low and high approach speeds. Record what most players can do reliably, as well as the physical maximum. See [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|game feel]] for input buffering and coyote time.

### Calculate a passing width before building the fixture

Suppose two agents have circular horizontal collision footprints, each 0.8 m in diameter. For both to pass side by side in a straight corridor, their combined width is 1.6 m in ideal alignment. If you require 0.1 m between them and 0.1 m from each wall, the calculated corridor width is 1.9 m.

| Requirement | Width |
|---|---:|
| Two footprints | 1.6 m |
| Separation between agents | 0.1 m |
| Wall clearance, both sides | 0.2 m |
| Total | 1.9 m |

This assumes a straight corridor, no overhanging equipment and no extra movement tolerance. It doesn't guarantee actual passing behavior. Test at an angle, during a turn and with the controller and AI avoidance settings in use. If agents won't pass, inspect navigation and collision before widening the entire level. See [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration|movement metrics]].

## Gameplay geometry

The shape of the space affects both motion and information.

- Cover blocks a defined threat or line of sight. Decorative objects don't necessarily provide it.
- A chokepoint narrows available movement or engagement options. Its effect depends on abilities and objectives.
- A sightline is a view between positions. Camera visibility and attack line of sight may use different tests.
- High ground can improve visibility or allow attacks from a different angle, but may expose the player or limit escape routes.
- A traversal gate requires a capability, item or state before the player can pass.

Check these in context. A wall that provides cover from an enemy straight ahead may expose the player to an enemy on a balcony.

## Establish a metrics gym

Build a small test map containing repeatable representative spaces. Keep it separate from finished production content.

| Fixture | Example test |
|---|---|
| Doors and corridors | Move through, turn, pass another agent and reverse. |
| Ramps, steps and ledges | Traverse at different speeds and approach angles. |
| Cover | Check standing, crouched and camera sightlines. |
| Jumps | Test reliably traversable gaps and the physical maximum under stated conditions. |
| Interactables | Approach from several angles and inspect prompts and responses. |
| Navigation | Test each relevant AI type and movement mode. |

Record the game build and parameter set. A movement tuning change may invalidate a measured jump distance, so recheck affected spaces before assuming the old metrics still hold.

A modular construction kit should use dimensions that work with the metrics. Joel Burgess and Nathan Purkeypile's 2013 presentation on building modular levels for Skyrim is useful reading on the collaboration between level design and environment art. A grid that supports asset reuse isn't automatically the correct unit of every gameplay decision.

## Exercise: prove a doorway

Build three door frames around the dimensions of your actual character, not a default engine mannequin. Test camera behavior, movement and AI. If the widest door solves a problem but ruins the sense of confinement, test a new camera position or room layout before deciding which constraint to change.

## Record a measured doorway

```
Character and movement mode:
Door opening width and height:
Collision shape and clearance rule:
Camera approach and framing:
Two-way passage requirement:
AI or other body sizes:
Successful and failed approaches:
Fixture and tuning version:
```

The relevant opening is the space available to the collision shape, not necessarily the dimensions of the rendered door mesh. Record the angle of approach if a narrow clear path is possible only under ideal alignment.


## Estimate the distance needed to reach a movement target

A designer builds a corridor leading to a timed traversal challenge. The challenge assumes the player can enter at their maximum running speed, but the approach is too short for the controller to reach it.

For an ideal character starting from rest with constant acceleration of 4 m/s², the time and distance needed to reach a target speed v are:

$$
t=\frac{v}{a},\qquad d=\frac{v^2}{2a}
$$

| Target speed | Time to reach it | Approach distance |
|---:|---:|---:|
| 2 m/s | 0.5 s | 0.5 m |
| 4 m/s | 1 s | 2 m |
| 6 m/s | 1.5 s | 4.5 m |
| 8 m/s | 2 s | 8 m |

An approach that is only three meters long cannot produce the assumed 6 m/s entry speed under this model. The ideal entry speed from rest is the square root of 24, approximately 4.90 m/s.

This does not mean every corridor needs a longer approach. The intended challenge may be about accelerating from a constrained position. But a level designer should not build an encounter around a movement capability that the space prevents the player from using.

Test approaches from rest, from ordinary walking speed and after a turn. If the real controller uses acceleration curves, directional limits or ground-dependent friction, measure it rather than assuming constant acceleration. Consider the camera's ability to reveal the challenge during that approach as well.

See [[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration|kinematics]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration|movement metrics]].

```play-lab
movement-approach
```

## Interactive exercise: compare exposure with a safe interval

A character crosses an uncovered straight route at constant speed. Set the distance, movement speed and the time before a hazard resumes. Compare crossing time with the available interval.

```play-lab
traversal-exposure
```

At 4 meters per second, crossing 12 meters takes three seconds. A 2.5-second interval leaves a half-second deficit. Moving cover to ten meters makes the idealized crossing fit exactly, without any allowance for acceleration or entering cover. Build a metrics fixture and measure the complete action before treating this as a safe route. The model does not calculate enemy accuracy, survival probability or player reaction.

## Measure the entire crossing, not just the exposed distance

Consider a 12 m exposed route with a safe stopping area extending another 2 m beyond it. For this paper fixture, the character starts at rest at the exposure boundary, accelerates at a constant 4 m/s² to a maximum of 6 m/s, then maintains that speed until reaching the far boundary. Braking begins at the far boundary with magnitude 10 m/s² and no response delay. All distances refer to the same point on the character; body clearance has already been reserved.

| Phase | Distance | Time |
|---|---:|---:|
| Accelerate to 6 m/s | 4.5 m | 1.5 s |
| Maintain 6 m/s to far boundary | 7.5 m | 1.25 s |
| Brake to rest beyond boundary | 1.8 m | 0.6 s |
| Total | 13.8 m | 3.35 s |

The player leaves the exposed area at 2.75 s, not the 2 s predicted by dividing the crossing distance by maximum speed. If a hazard becomes active at 2.5 s, the crossing fails its timing condition despite having enough space to stop on the far side. The stopping area has 0.2 m of unused length under the ideal assumptions.

If the character is already moving at 6 m/s when exposure begins, crossing takes 2 s instead. The same geometry can support one entry condition and fail another.

For a playable test, define where exposure begins and ends using the actual hazard and body geometry. If the player needs to stop within cover, verify that separately from reaching its entrance. Test the approach from rest, at full speed and after a reversal. Include controller response delay if braking isn't immediate.

See [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum|braking and momentum]] and [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition|camera framing]] for the separate motion and information budgets.

## Further reading

- Robert Yang and collaborators, [*The Level Design Book*](https://book.leveldesignbook.com/), [metrics](https://book.leveldesignbook.com/process/blockout/metrics) and [modular kit design](https://book.leveldesignbook.com/process/blockout/metrics/modular).
- Joel Burgess and Nathan Purkeypile, [*Skyrim's Modular Approach to Level Design*](https://www.gamedeveloper.com/design/skyrim-s-modular-approach-to-level-design) (GDC 2013).
- Christopher W. Totten, [*An Architectural Approach to Level Design*](https://www.routledge.com/Architectural-Approach-to-Level-Design-Processes-and-Experiences/Totten/p/book/9781351116305), second edition (2019).

## Reusable worksheet: Movement metrics

[Download the movement metrics worksheet (CSV)](/downloads/movement-metrics.csv).

Open it in a spreadsheet application that supports CSV formulas. Keep the original row positions, edit the labeled input values in column B, and inspect the calculated results beginning at row 9. CSV does not preserve cell styles or validation; save a copy in your preferred workbook format before adding sheets or formatting. If your import treats formulas as text, use the formula bar to activate the trusted formulas in the output rows.

Constant acceleration from rest; stopping begins at achieved entry speed.

Use the default values as a small fixture before replacing them with values from your own project. These are illustrative assumptions, not measured player data.

## Exercise: compare approach speed with exposure

The two interactive models above use different assumptions. The movement approach model starts from rest and accelerates; the exposure model assumes constant speed.

Set target speed to 6 m/s, acceleration to 4 m/s² and approach distance to 3 m. The required approach is 4.5 m, so the character enters the next segment at approximately 4.90 m/s, not 6 m/s.

Now compare a 12 m crossing at 4 m/s against a 2.5 s safe interval. Constant-speed crossing takes 3 s, exceeding the interval by 0.5 s. Try a 10 m crossing at the same speed: it exactly fills the interval.

Don't substitute the target speed from the first model into a constant-speed crossing calculation unless the character actually maintains that speed for the crossing. When acceleration continues through the exposed area, use a piecewise movement calculation or measure the playable fixture. Exact equality also leaves no tolerance for input or timing variation.
