---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/gameplay-debug-visualization/","dg-note-properties":{}}
---

> **Status: Under Review.** Show the gameplay rule, not just its visual effect.

An enemy appears to detect the player through a wall. Drawing a large sphere around the NPC doesn't prove what the perception system checked. The tool needs to show the actual rays, candidate targets, conditions and decision result.

A debug visualization makes hidden information visible during development. It can display navigation paths, attack volumes, trigger boundaries, collision shapes, current state or predicted movement.

## Match the overlay to the question

| Question | Useful display |
|---|---|
| Why did the hit miss? | Resolved hit volume, timestamp and collision result. |
| What can the guard sense? | Range, angle, obstruction and selected target. |
| Why can't I place this prop? | Valid placement surface, bounds and blocked rule. |
| Where will the jump land? | Predicted trajectory, model assumptions and actual landing trace. |

Label world space and local space. Include the time or simulation step for transient events. If the display is only a prediction, show the actual outcome separately. A debug drawing that uses the editor's current values instead of the values actually used in the simulation can send a developer chasing the wrong problem.

Add filtering, selection and pause or capture controls for crowded scenes. Don't draw every possible primitive every frame on a large map. Make persistent history optional, and clean up overlays when objects disappear.

See [[Game Design/Technical Game Design/Debugging Gameplay Behavior\|gameplay debugging]], [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging\|AI debugging]] and [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|vectors]] for the mathematics behind some of the spatial displays.

## Compare prediction with recorded behavior

For a jump preview, draw the modeled trajectory and the actual recorded character position as two distinguishable traces. Label each trace with its source and time. If collision stops the character early, mark the collision event instead of silently shortening the prediction to match.

| Overlay | Source |
|---|---|
| Predicted arc | Launch values, gravity and reference model assumptions. |
| Actual positions | Recorded simulation samples. |
| Collision marker | Actual resolved collision event. |
| Current character capsule | Collision shape used for the check. |

Disable debug painting temporarily if it obscures the original problem or affects performance. A tool may show accurate geometry but still mislead if it mixes timestamps. See [[Game Design/Camera Movement and Traversal Design/Jump Design and Trajectories\|jump trajectories]] and [[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration\|kinematics]] for the idealized motion model.


## A detection cone isn't a detection result

A guard's range is 5 meters and its half-angle is 45 degrees. A target at displacement (4, 3) from a guard facing (1, 0) is exactly 5 meters away. Its normalized dot product is 0.8, above the approximate cone threshold of 0.7071.

If a wall blocks the sightline, range and angle pass while obstruction fails. Drawing the cone alone doesn't communicate why the guard failed to see the target.

| Overlay detail | Example |
|---|---|
| Range test | Passed, distance 5 m, inclusive boundary. |
| Angular test | Passed, dot 0.8. |
| Obstruction | Failed, nearest blocking surface marked. |
| Awareness result | No confirmed sight under the example rules. |

Capture the values used by the actual query, including the simulation time. A screenshot drawn from a later character pose can make the trace appear wrong.

Test a target exactly at the range boundary, just outside the angle and behind a wall. See [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests\|Dot Product and Directional Tests]] and [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|AI Perception and Awareness]].

## Build a replayable view of a short-lived error

An attack occasionally hits a target outside the visible range. By the time you pause, both actors have moved. Drawing their current attack radius only shows their current positions.

Capture a short history around the hit with the attack instance ID, simulation time, source transform, target transform and result. Keep the recorded hit geometry separate from the live actor geometry so you can see which one the rules actually used.

| Display mode | Useful question |
|---|---|
| Live | What is happening now? |
| Frozen sample | What did this specific check see? |
| Timeline | What changed before the unexpected result? |
| Comparison | Does prediction match resolved behavior? |

Use a small bounded history rather than retaining every query forever. Allow selection by actor, attack or timestamp. Include an explicit legend and text labels so the result isn't encoded solely in red and green.

Unreal Engine's *Using the Gameplay Debugger* documentation shows how teams can expose gameplay data in a development view. The same approach works in a smaller custom test tool.

See [[Game Design/Technical Game Design/Debugging Gameplay Behavior\|first divergence]] and [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|simulation timing]] to establish which state to capture.

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
