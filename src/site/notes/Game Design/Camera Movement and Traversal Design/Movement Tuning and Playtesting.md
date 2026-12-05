---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/movement-tuning-and-playtesting/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on measuring response and diagnosing combined 3Cs problems.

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

Create two versions that differ in one important parameter where practical. Compare braking at 10 and 20 m/s² while keeping the running speed, camera and course the same. If you change braking and camera follow at the same time, you won't know which contributed to the improvement.

Measure outcomes such as overshoots, collisions, successful landings, time to recover and the number of camera corrections. Ask players whether they could predict the behavior. A completion rate alone doesn't tell you why somebody failed.

Include a range of experience levels and supported input methods. An experienced designer who has been tuning the controller for weeks may anticipate its quirks without noticing them. Avoid assuming that expert performance represents the intended audience.

## Check the combined conditions

A fixture test is useful but insufficient for the whole game. Test rapid movement under combat pressure, slow inspection, cramped spaces, transitions, low visibility and interactions near boundaries. Include the supported camera settings and control modes.

Keep versioned tuning values with each test result and rerun relevant cases after changes. If the character's motion is better but the camera now hides the exit, the player hasn't necessarily gained anything. Compare the result against the intended experience of [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|all three Cs]].

The [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practicum\|Switchback Yard]] practicum shows a controlled comparison where changing camera framing affects advance information while leaving the jump physics unchanged.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].
