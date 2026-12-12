---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/movement-tuning-and-playtesting/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on measuring response and diagnosing combined 3Cs problems.

A playtester says the character feels clumsy. That's a useful observation, but it isn't yet a tuning instruction. Ask what the player tried to do, where it happened and what the game actually did.

## Isolate the problem

| Symptom | Try measuring |
|---|---|
| Overrunning a ledge | Requested speed, actual velocity, release time, braking distance. |
| Missing a jump | Approach speed, takeoff position, jump acceptance, landing position and visible target. |
| Moving the wrong way | Device axes, resolved direction, movement basis and camera mode. |
| Losing sight of a target | Camera pose, target position, obstruction and framing changes. |
| Feeling delayed | Input event time, action acceptance, state transition, first visible or audible response. |

A timing measurement needs a defined start and end. Input-to-simulation delay isn't the same as input-to-display delay. Logging inside the game can help diagnose some parts of the path but doesn't by itself measure total hardware and display latency.

Use [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes\|diagnosing symptoms and root causes]] to avoid confusing the player's proposed solution with the underlying problem.

## Compare controlled variants

Create two versions that differ in one important parameter where practical. Compare braking at 10 and 20 m/s² while keeping the running speed, camera and course the same. If you change braking and camera follow together, a two-version comparison cannot isolate their individual contributions. If the interaction matters, compare each change separately and both together.

Measure outcomes such as overshoots, collisions, successful landings, time to recover and the number of camera corrections. Ask players whether they could predict the behavior. A completion rate alone doesn't tell you why somebody failed.

Include a range of experience levels and supported input methods. An experienced designer who has been tuning the controller for weeks may anticipate its quirks without noticing them. Avoid assuming that expert performance represents the intended audience.

### Compare the expected stopping distance with the trace

For an ideal controller moving at 6 m/s, with constant braking from the moment the request is accepted, the two candidate braking magnitudes above predict these results.

| Braking (m/s²) | Time to stop | Distance |
|---:|---:|---:|
| 10 | 0.6 s | 1.8 m |
| 20 | 0.3 s | 0.9 m |

If input release is followed by 0.1 s of unchanged travel before braking starts, both distances increase by 0.6 m. Measure from input release, request acceptance and actual braking onset separately. Only the distance from braking onset isolates the braking portion; acceptance may precede motion response.

The figures assume no slope, external force or speed change during the delay. Use the actual velocity trace for a controller with nonlinear braking. A player may prefer the slower stop if weight and momentum are intended. Check the meaningful margin in [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration|the movement metrics chapter]] before changing the shared value.

### Distinguish repeatability from learning

In a fictional comparison, a player completes the first three attempts at a slalom in 12, 10 and 8 seconds with controller A. They then complete three attempts with controller B in 8, 7 and 7 seconds. The improvement may reflect a better controller, familiarity with the course or both.

Use matched fixtures and alternate which controller participants encounter first. Record trial order, prior experience, missed gates and correction inputs along with completion time. Give each participant the same opportunity to learn the rules before collecting the comparison.

If a test is intended to diagnose a specific movement failure, an exact repeated input trace can help isolate the controller. Human playtesting is still needed to determine whether the change improves the experience. The two methods answer different questions. Don't use a successful automated traversal as proof that the player understands the camera or enjoys the motion.

## Check the combined conditions

A fixture test is useful but insufficient for the whole game. Test rapid movement under combat pressure, slow inspection, cramped spaces, transitions, low visibility and interactions near boundaries. Include the supported camera settings and control modes.

Keep versioned tuning values with each test result and rerun relevant cases after changes. If the character's motion is better but the camera now hides the exit, the player hasn't necessarily gained anything. Compare the result against the intended experience of [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|all three Cs]].

The [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Switchback Yard]] exercise shows a controlled comparison where changing camera framing affects advance information while leaving the jump physics unchanged.

## Build a diagnostic course, not just a nice test level

Use temporary geometry with known distances and visible markers. Include a start and stop lane, slalom, narrow landing, slope, repeated direction changes and a moving obstacle. Preserve a saved baseline of the controller, camera, bindings and geometry.

| Station | Main measurement | Observe in play |
|---|---|---|
| Straight lane | Time to speed, stopping distance | Overshoot or unexpected drift |
| Slalom | Turn response and missed gates | Overcorrection |
| Near a wall | Camera recovery and collision contacts | Visibility and aiming problems |
| Ledge | Takeoff and landing position | Unreadable margin |
| Interrupted traversal | State and input handoff | Lost control or stale requests |

Capture enough repetitions to see variation across players and devices. Watch their hands or record input traces with permission when investigating control problems. Don't interpret a slower completion time by itself as worse game feel. A heavy character may be intentionally slow. Use [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|Game Feel Practice Exercise]] to isolate timing effects, and [[Game Design/Camera Movement and Traversal Design/Vehicle Handling and Game Feel\|Vehicle Handling and Game Feel]] for a vehicle-specific course.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

## Measure corrections as well as completion

Two players finish a slalom in the same time. One holds a steady line through the gates. The other repeatedly overshoots, reverses and corrects the camera before each turn. Completion time alone makes these runs look equivalent.

Collect a small set of observations tied to the problem you're testing.

| Measurement | Helps investigate |
|---|---|
| Time from accepted request to actual motion | Controller and action timing |
| Direction changes after intended turn | Overshoot or hard-to-read movement |
| Time spent adjusting camera rather than moving | Framing and assistance burden |
| Failed attempts by approach speed and angle | Usable action envelope |
| Recovery time after interruption | State transition and control handoff |

Don't interpret extra corrections automatically as bad design. A drifting game may ask the player to make them deliberately. Compare the trace with the intended activity and player explanation.

Run a short repeated test with variants A and B, then return to A. A return to baseline can expose drift or learning but does not erase carryover from earlier attempts. Change the order across participants when you can. Practice may make the second variant seem better even when the tuning isn't responsible. Keep geometry and camera settings unchanged when isolating movement. Then retest the chosen combination in the actual level.

See [[Game Design/Playtesting Iteration and Evidence/Playtesting Fundamentals\|playtesting fundamentals]] and [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|the shared specification]] for documenting what changed and what the evidence can support.
